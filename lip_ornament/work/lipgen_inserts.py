# Stage 4: teeth inserts (upper, lower+grill) as implicit fields in the MOUTH_FRAME.
import numpy as np
import lipgen_teeth as T
import lipgen_2d as L

INS = dict(
    vs=0.15, X0=-49.5, X1=52.5, Z0=14.0, Z1=67.0, Y0=-27.5, Y_lr=-17.6, flange_t=4.0,
    window_clear=0.25, flange_off=4.0, t_split=0.175, split_gap=0.2,
    flange_x_min=-40.15,     # flange trimmed at the left apex (u >= 17), where the lip tip is solid
    gum_band=1.6,
    edge_r=1.0, overlap=0.6, face_ref=2.4, crease_depth=0.25, crease_sigma=0.30, gum_flush=0.45, gum_deep=2.6, sulcus=0.5, sulcus_w=0.45,
    peg_boss_r=3.6, s_colour_split=-1.4,
)

def iround(a, b, r):
    """rounded intersection of two SDFs"""
    ua = np.maximum(r + a, 0); ub = np.maximum(r + b, 0)
    return np.minimum(-r, np.maximum(a, b)) + np.sqrt(ua * ua + ub * ub)

def grid():
    vs = INS['vs']
    X = np.arange(INS['X0'], INS['X1'] + 1e-6, vs)
    Y = np.arange(INS['Y0'], INS['Y_lr'] + INS['flange_t'] + 0.2 + 1e-6, vs)
    Z = np.arange(INS['Z0'], INS['Z1'] + 1e-6, vs)
    return X, Y, Z

def prep2d(window_poly):
    X, Y, Z = grid()
    GX, GZ = np.meshgrid(X, Z, indexing='ij')
    gu = GX + 57.15; gv = 91.4 - GZ
    ins = L.inside_poly(gu, gv, window_poly)
    sdW = (L.seg_dist(gu, gv, window_poly) * np.where(ins, -1, 1)).astype(np.float32)
    s, t = T.uv_to_st(gu, gv)
    teeth = []
    jaws = {}
    for jaw in ('U', 'L'):
        th = sorted([x for x in T.TEETH if x['jaw'] == jaw], key=lambda x: x['s0'])
        bnd = [0.5 * (a['s1'] + b['s0']) for a, b in zip(th[:-1], th[1:])]   # flush boundaries (old gap centres)
        ext = []
        for k, x in enumerate(th):
            e = dict(x)
            e['s0'] = bnd[k - 1] if k > 0 else x['s0']
            e['s1'] = bnd[k] if k < len(th) - 1 else x['s1']
            ext.append(e)
        # owner = nearest tooth along s (Voronoi), face from the owner, crease along every boundary
        owner = np.searchsorted(np.array(bnd), s)
        yface = np.zeros(s.shape, np.float32); fp_union = np.full(s.shape, 1e3, np.float32)
        for k, e in enumerate(ext):
            ov = dict(e); ov['s0'] = e['s0'] - (INS['overlap'] if k > 0 else 0); ov['s1'] = e['s1'] + (INS['overlap'] if k < len(ext) - 1 else 0)
            fp = T.footprint_sd(ov, s, t).astype(np.float32)
            fp_union = np.minimum(fp_union, fp)
            yf = T.front_y(e, s) + INS['face_ref'] - T.labial_bulge(e, s, t)
            yface = np.where(owner == k, yf, yface)
            teeth.append(dict(T=x if False else th[k], ext=e, fp=fp))
        crease = np.zeros(s.shape, np.float32)
        for b in bnd:
            crease += INS['crease_depth'] * np.exp(-((s - b) / INS['crease_sigma']) ** 2)
        jaws[jaw] = dict(fp=fp_union, yface=(yface + crease).astype(np.float32), bnd=bnd, ext=ext)
    return dict(X=X, Y=Y, Z=Z, s=s.astype(np.float32), t=t.astype(np.float32), sdW=sdW, teeth=teeth, jaws=jaws)

def cervical_line(jaw, s):
    """Scalloped gum line (t) for a jaw, as a function of s: follows each crown's cervical end, and between
    neighbouring teeth drops toward the incisal edge (interdental papilla)."""
    th = [x for x in T.TEETH if x['jaw'] == jaw]
    th.sort(key=lambda x: x['s0'])
    out = np.full(s.shape, np.nan, np.float32)
    # piecewise: inside tooth k: cervical arc; between teeth: papilla tip
    pts_s = []; pts_t = []
    for x in th:
        lo, hi = T.crown_extent(x); H = hi - lo
        sc = 0.5 * (x['s0'] + x['s1']); hw = 0.5 * (x['s1'] - x['s0'])
        ss = np.linspace(x['s0'], x['s1'], 25)
        a = (ss - sc) / hw
        if jaw == 'U':
            cerv = hi - 1.0 - 0.30 * H * (np.abs(a) ** 2.2)   # arc: highest mid-tooth, lower at the sides
        else:
            cerv = lo + 1.0 + 0.30 * H * (np.abs(a) ** 2.2)
        pts_s += list(ss); pts_t += list(cerv)
    pts_s = np.array(pts_s); pts_t = np.array(pts_t)
    o = np.argsort(pts_s)
    return np.interp(s, pts_s[o], pts_t[o]).astype(np.float32)

def insert_field(P2, jaw, peg_xz):
    """Return dense field [ix,iy,iz] (negative inside) for the upper ('U') or lower ('L') insert."""
    X, Y, Z = P2['X'], P2['Y'], P2['Z']
    s, t, sdW = P2['s'], P2['t'], P2['sdW']
    I = INS
    J = P2['jaws'][jaw]
    sgn = 1.0 if jaw == 'U' else -1.0
    # jaw side half-plane (2D SDF, negative on the jaw's side)
    side = (sgn * ((I['t_split']) - t) + I['split_gap'] / 2).astype(np.float32)
    # gum zone (2D): beyond the scalloped cervical line, within the tooth span
    cl = cervical_line(jaw, s)
    # narrow gum strip along the scalloped gum line; beyond it the mouth stays open (dark interior)
    gum_zone = np.maximum(sgn * (cl - t), sgn * (t - cl) - I['gum_band']).astype(np.float32)
    th = J['ext']
    s_lo = min(x['s0'] for x in th) - 0.5; s_hi = max(x['s1'] for x in th) + 0.5
    gum_zone = np.maximum(gum_zone, np.maximum(s_lo - s, s - s_hi))
    fp_min = J['fp']
    ygum = (T.FRONT_Y_UPPER if jaw == 'U' else T.FRONT_Y_LOWER) + T.ARCH_K * (s - T.MID_S) ** 2
    ygum = ygum + I['gum_flush'] + 1.2 + I['sulcus'] * np.exp(-(np.maximum(fp_min, 0) / I['sulcus_w']) ** 2)
    ygum = ygum.astype(np.float32)
    # covered region in the window (teeth or gum) and flange outline
    covered = np.minimum(fp_min, gum_zone)
    flange2d = np.maximum(np.maximum(sdW - I['flange_off'], np.minimum(-sdW - I['window_clear'], covered)), side)
    flange2d = np.maximum(flange2d, (I['flange_x_min'] - X[:, None]).astype(np.float32))
    for (px, pz) in peg_xz:
        flange2d = np.minimum(flange2d, np.sqrt((X[:, None] - px) ** 2 + (Z[None, :] - pz) ** 2) - I['peg_boss_r'])
    clip = np.maximum(sdW + I['window_clear'], side)       # front part must sit inside window - clearance
    out = np.empty((len(X), len(Y), len(Z)), np.float32)
    Yf0 = I['Y_lr']; Yf1 = I['Y_lr'] + I['flange_t']
    for j, y in enumerate(Y):
        if y < Yf0:
            f = iround(J['fp'], J['yface'] - y, I['edge_r'])
            g = iround(gum_zone, ygum - y, 0.6)
            f = np.minimum(f, g)
            f = np.maximum(f, clip)
        else:
            f = np.full(s.shape, 1e3, np.float32)
        # flange slab
        fl = np.maximum(flange2d, np.maximum(Yf0 - y, y - Yf1))
        out[:, j, :] = np.minimum(f, fl)
    return out
