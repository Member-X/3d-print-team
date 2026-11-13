# Lip ornament generator, stage 1: 2D design fields.
# Design frame: u right (mm from left tip), v down (mm from top of lips).
# Blender frame: X = u - 57.15, Z = 91.4 - v, Y = -w (front of ornament faces -Y). Seam plane Y = 0.
import numpy as np, os, math

WORK = r"H:\ClaudeStuff\3d-print-team\lip_ornament\work"
NS = None  # set by caller to a persistent dict

P = dict(
    W=114.3, H=91.4, D=48.3, seam_from_back=16.1,
    band=4.0,                 # straight band each side of the seam
    upper_front=28.0, lower_front=32.2,
    hm_window=20.0,          # depth (from seam) where the lips plunge at the window edge
    ledge_t=2.4,
    mouth_tilt_deg=6.0,       # clockwise (down to the right)
    bite_u0=30.0, bite_v0=50.6,
    vs2=0.25,                 # 2D grid spacing
    u_cap=62.0,               # cap axis position (54 % W) - refined by balance calc
    v_np=2.0,                 # near peak under the cap (v from the top)
)

def r2_curves():
    outline = np.load(os.path.join(WORK, "r2_outline.npy"))
    mfill = np.load(os.path.join(WORK, "r2_mouthfill.npy"))
    x0, x1, y0, y1 = 129, 1235, 189, 1020
    s = P['W'] / (x1 - x0 + 1)
    k = P['H'] / ((y1 - y0 + 1) * s)
    cols = np.arange(x0, x1 + 1)
    top = np.array([np.nonzero(outline[:, c])[0].min() for c in cols], float)
    bot = np.array([np.nonzero(outline[:, c])[0].max() for c in cols], float)
    u = (cols - x0 + 0.5) * s
    vt = (top - y0) * s * k
    vb = (bot - y0 + 1) * s * k
    mc = np.nonzero(mfill.any(0))[0]
    mcols = np.arange(mc.min(), mc.max() + 1)
    mt = np.array([np.nonzero(mfill[:, c])[0].min() for c in mcols], float)
    mb = np.array([np.nonzero(mfill[:, c])[0].max() for c in mcols], float)
    mu = (mcols - x0 + 0.5) * s
    return u, vt, vb, mu, (mt - y0) * s * k, (mb - y0 + 1) * s * k

def gsmooth(y, sigma_samples, periodic=False):
    n = int(sigma_samples * 4) + 1
    x = np.arange(-n, n + 1)
    kern = np.exp(-0.5 * (x / sigma_samples) ** 2); kern /= kern.sum()
    if periodic:
        yp = np.concatenate([y[-n:], y, y[:n]])
    else:
        yp = np.concatenate([np.full(n, y[0]), y, np.full(n, y[-1])])
    return np.convolve(yp, kern, mode='same')[n:-n]

def hermite_fill(u, v, ua, ub):
    """Replace v on [ua,ub] by a cubic Hermite using value+slope at the ends."""
    ia = np.searchsorted(u, ua); ib = np.searchsorted(u, ub)
    d = 15
    sa = (v[ia] - v[ia - d]) / (u[ia] - u[ia - d]); sb = (v[ib + d] - v[ib]) / (u[ib + d] - u[ib])
    t = (u[ia:ib] - u[ia]) / (u[ib] - u[ia]); L = u[ib] - u[ia]
    h00 = 2*t**3 - 3*t**2 + 1; h10 = t**3 - 2*t**2 + t; h01 = -2*t**3 + 3*t**2; h11 = t**3 - t**2
    v = v.copy(); v[ia:ib] = h00*v[ia] + h10*L*sa + h01*v[ib] + h11*L*sb
    return v

def resample_closed(pts, step):
    d = np.linalg.norm(np.diff(np.vstack([pts, pts[:1]]), axis=0), axis=1)
    cs = np.concatenate([[0], np.cumsum(d)])
    n = int(cs[-1] / step)
    t = np.linspace(0, cs[-1], n, endpoint=False)
    closed = np.vstack([pts, pts[:1]])
    return np.stack([np.interp(t, cs, closed[:, 0]), np.interp(t, cs, closed[:, 1])], 1)

def build_outline():
    u, vt, vb, mu, mt, mb = r2_curves()
    # cap occupies about u 47..71 in r2: fill the hidden top contour smoothly
    vt = hermite_fill(u, vt, 45.5, 72.5)
    vt = gsmooth(vt, 8); vb = gsmooth(vb, 8)
    # near-side peak under the cap (spec 2.1 "near peak ... v 1.8"); hidden mostly by the cap skirt
    hump = P['v_np'] + 0.045 * (u - P['u_cap']) ** 2
    vt = np.minimum(vt, hump)
    vt = gsmooth(vt, 10)
    top = np.stack([u, vt], 1); bot = np.stack([u[::-1], vb[::-1]], 1)
    poly = np.vstack([top, bot])
    poly = resample_closed(poly, 0.2)
    poly = np.stack([gsmooth(poly[:, 0], 6, True), gsmooth(poly[:, 1], 6, True)], 1)
    # normalise exactly to W x H bounding box
    poly[:, 0] = (poly[:, 0] - poly[:, 0].min()) / np.ptp(poly[:, 0]) * P['W']
    poly[:, 1] = (poly[:, 1] - poly[:, 1].min()) / np.ptp(poly[:, 1]) * P['H']
    return poly, (mu, mt, mb)

def tip_radius(poly):
    i = np.argmin(poly[:, 0]); n = len(poly)
    res = []
    for k in (5, 10, 15):
        a, b, c = poly[(i - k) % n], poly[i], poly[(i + k) % n]
        A = np.linalg.norm(b - c); B = np.linalg.norm(a - c); C = np.linalg.norm(a - b)
        area = abs((b[0]-a[0])*(c[1]-a[1]) - (c[0]-a[0])*(b[1]-a[1])) / 2
        res.append(A * B * C / (4 * area))
    return res

def seg_dist(gx, gy, poly, closed=True):
    """Unsigned distance from grid points to polyline segments (chunked brute force)."""
    a = poly; b = np.roll(poly, -1, 0) if closed else poly[1:]
    if not closed: a = poly[:-1]
    P2 = np.stack([gx.ravel(), gy.ravel()], 1).astype(np.float32)
    out = np.full(len(P2), 1e9, np.float32)
    ab = (b - a).astype(np.float32); ab2 = (ab ** 2).sum(1) + 1e-12
    for i in range(0, len(a), 64):
        A = a[i:i+64].astype(np.float32); AB = ab[i:i+64]; AB2 = ab2[i:i+64]
        for j in range(0, len(P2), 200000):
            p = P2[j:j+200000]
            ap = p[:, None, :] - A[None]
            t = np.clip((ap * AB[None]).sum(2) / AB2[None], 0, 1)
            d = np.sqrt(((ap - t[..., None] * AB[None]) ** 2).sum(2)).min(1)
            out[j:j+200000] = np.minimum(out[j:j+200000], d)
    return out.reshape(gx.shape)

def inside_poly(gx, gy, poly):
    x = gx.ravel(); y = gy.ravel(); ins = np.zeros(len(x), bool)
    xa, ya = poly[:, 0], poly[:, 1]; xb, yb = np.roll(xa, -1), np.roll(ya, -1)
    for i in range(len(poly)):
        c = ((ya[i] > y) != (yb[i] > y))
        xi = (xb[i] - xa[i]) * (y - ya[i]) / (yb[i] - ya[i] + 1e-12) + xa[i]
        ins ^= c & (x < xi)
    return ins.reshape(gx.shape)

def build_window(mouthr2, T):
    mu, mt, mb = mouthr2
    mt_s = gsmooth(mt, 10); mb_s = gsmooth(mb, 10)
    us = np.arange(12.3, 103.6, 0.2)
    r2top = np.interp(us, mu, mt_s); r2bot = np.interp(us, mu, mb_s)
    def edge_need(jaw, which, margin):
        pts = []
        for t in T.TEETH:
            if t['jaw'] != jaw: continue
            lo, hi = T.crown_extent(t)
            ss = np.linspace(t['s0'], t['s1'], 40)
            u, v = T.st_to_uv(ss, np.full_like(ss, hi if which == 'top' else lo)); pts.append(np.stack([u, v], 1))
        p = np.vstack(pts); p = p[np.argsort(p[:, 0])]
        return np.interp(us, p[:, 0], p[:, 1] + margin, left=-1e9, right=-1e9)
    vtop = np.maximum(r2top, edge_need('U', 'top', 1.2))
    vbot = np.maximum(r2bot, edge_need('L', 'bot', 1.0))
    vbot = np.where(us > 97, np.minimum(vbot, r2bot + (vbot - r2bot) * np.clip((103.6 - us) / 6.6, 0, 1) ** 0.5), vbot)
    vtop = np.minimum(vtop, vbot)
    wp = np.vstack([np.stack([us, vtop], 1), np.stack([us[::-1], vbot[::-1]], 1)])
    wp = resample_closed(wp, 0.2)
    wp = np.stack([gsmooth(wp[:, 0], 8, True), gsmooth(wp[:, 1], 8, True)], 1)
    info = dict(top_lowering=float((vtop - r2top).max()), bot_lowering=float((vbot - r2bot).max()))
    return wp, info, (us, vtop, vbot)

def grid2d():
    vs = P['vs2']
    X = np.arange(-61.25, 61.25 + 1e-6, vs); Z = np.arange(-4.0, 95.5 + 1e-6, vs)
    GX, GZ = np.meshgrid(X, Z, indexing='ij')
    return X, Z, GX + 57.15, 91.4 - GZ   # u, v grids indexed [ix, iz]

def build_fields(poly, wp, edges):
    X, Z, gu, gv = grid2d()
    ins = inside_poly(gu, gv, poly)
    sdO = seg_dist(gu, gv, poly) * np.where(ins, -1, 1)
    insW = inside_poly(gu, gv, wp)
    sdW = seg_dist(gu, gv, wp) * np.where(insW, -1, 1)
    # crease capsule from near the tip to the window apex
    ia = np.argmin(wp[:, 0]); apex = wp[ia]
    a = np.array([4.0, 61.0]); b = apex
    ab = b - a; tt = np.clip(((gu - a[0]) * ab[0] + (gv - a[1]) * ab[1]) / (ab @ ab), 0, 1)
    dC = np.hypot(gu - (a[0] + tt * ab[0]), gv - (a[1] + tt * ab[1])) - 0.6
    slot = np.minimum(sdW, dC)
    h = P['vs2']
    phib = solve_poisson(sdO < 0, np.zeros_like(sdO), 1.0, h)
    lips_free = (sdO < 0) & (slot > 0)
    phiL = solve_poisson(lips_free, np.zeros_like(sdO), 1.0, h)
    hm_crease = 4.0 + (P['hm_window'] - 4.0) * np.clip((gu - 2.0) / (apex[0] - 2.0), 0, 1)
    fixed = np.where(sdO >= 0, P['band'], np.where(sdW <= 0, P['hm_window'], hm_crease))
    base = solve_poisson(lips_free, fixed, 0.0, h)
    # upper / lower lip membership from the mouth midline
    us, vtop, vbot = edges
    mid_u = list(np.linspace(2.0, apex[0], 20)) + list(us[(us > apex[0] + 0.5) & (us < 103)]) + [108.0, 114.3, 120]
    mid_v = list(np.linspace(61.0, apex[1], 20)) + list(0.5 * (vtop + vbot)[(us > apex[0] + 0.5) & (us < 103)])
    mid_v += [mid_v[-1] - 3.0, 42.0, 40.0]
    vmid = np.interp(gu, np.array(mid_u), np.array(mid_v))
    wU = 0.5 * (1 + np.tanh((vmid - gv) / 4.0))
    return dict(X=X, Z=Z, gu=gu, gv=gv, sdO=sdO, sdW=sdW, dC=dC, slot=slot, phib=phib, phiL=phiL, base=base, wU=wU,
                apex=apex)

def fit_front(F):
    phi = np.maximum(F['phiL'], 0); sq = np.sqrt(phi); base = F['base']; wU = F['wU']
    up = (wU > 0.5) & (F['sdO'] < 0); lo = (wU <= 0.5) & (F['sdO'] < 0)
    AU, AL = 10.0, 10.0
    for _ in range(6):
        A = wU * AU + (1 - wU) * AL
        Sf = base + A * sq
        mU = Sf[up].max(); mL = Sf[lo].max()
        iu = np.argmax(np.where(up, Sf, -1)); il = np.argmax(np.where(lo, Sf, -1))
        AU *= (P['upper_front'] - base.ravel()[iu]) / (mU - base.ravel()[iu])
        AL *= (P['lower_front'] - base.ravel()[il]) / (mL - base.ravel()[il])
    A = wU * AU + (1 - wU) * AL
    Sf = np.where(F['sdO'] < 0, base + A * sq, 0.0)
    F['A'] = A; F['Sf'] = Sf; F['AU'] = AU; F['AL'] = AL
    phib = np.maximum(F['phib'], 0); F['phib_n'] = phib / phib.max()
    return F

def solve_poisson(free, fixed_val, rhs, h, iters=(4000, 1500, 600, 300)):
    """Coarse-to-fine Jacobi. free: bool mask of unknowns. fixed_val: values on non-free cells."""
    levels = len(iters)
    def down(a, f):
        return a[::f, ::f]
    sol = None
    for L in range(levels - 1, -1, -1):
        f = 2 ** L
        fr = down(free, f).copy(); fv = down(fixed_val, f); hh = h * f
        fr[0, :] = fr[-1, :] = False; fr[:, 0] = fr[:, -1] = False
        if sol is None:
            x = np.where(fr, fv.max(), fv).astype(np.float64)
        else:
            up = np.repeat(np.repeat(sol, 2, 0), 2, 1)[:fr.shape[0], :fr.shape[1]]
            if up.shape != fr.shape:
                pad = np.zeros(fr.shape); pad[:up.shape[0], :up.shape[1]] = up; up = pad
            x = np.where(fr, up, fv)
        for it in range(iters[L]):
            nb = np.zeros_like(x)
            nb[1:-1, 1:-1] = x[:-2, 1:-1] + x[2:, 1:-1] + x[1:-1, :-2] + x[1:-1, 2:]
            xn = (nb + rhs * hh * hh) / 4.0
            x = np.where(fr, 0.2 * x + 0.8 * xn, fv)
        sol = x
    return sol
