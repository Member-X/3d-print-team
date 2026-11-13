# Teeth inserts v2 (natural anatomy, flush neighbours, overbite contact between the two inserts).
import numpy as np, math
import lipgen_teeth2 as T2
import lipgen_2d as L

INS = dict(
    vs=0.15, X0=-49.5, X1=52.5, Z0=14.0, Z1=67.0, Y0=-28.0, Y_lr=-17.6, flange_t=4.0,
    window_clear=0.25, flange_off=4.0, flange_x_min=-40.15,
    overlap=0.35, face_ref=2.5, crease_depth=0.25, crease_sigma=0.30, edge_r=0.9,
    gum_band=1.6, gum_recess=0.6, sulcus=0.35, sulcus_w=0.4,
    Ycut=-21.5, bite_t=0.1, bite_gap_y=0.07, bite_gap_t=0.1,
    fl_split_U=0.15, fl_split_L=0.05,
    peg_boss_r=3.6, s_colour_split=11.5, ring_in=0.15, peg_sdw=2.6,
)

def iround(a, b, r):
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
    s, t = T2.uv_to_st(gu, gv)
    # upper crowns reach 1.5 mm under the lip edge at their centre (window top, in mouth-frame t)
    ws, wt = T2.uv_to_st(window_poly[:, 0], window_poly[:, 1])
    for x in T2.TEETH:
        sc = 0.5 * (x['s0'] + x['s1'])
        sel = np.abs(ws - sc) < 1.0
        if not sel.any(): continue
        if x['jaw'] == 'U':
            x['Hc'] = max(x['Hc'], float(wt[sel].max()) + 1.5 - x['t_e'])
        else:   # lower crowns tuck 1.5 mm under the lower lip edge (as in teeth_reference.png)
            x['Hc'] = max(x['Hc'], x['t_e'] - float(wt[sel].min()) + 1.5)
    jaws = {}
    for jaw in ('U', 'L'):
        th = sorted([x for x in T2.TEETH if x['jaw'] == jaw], key=lambda x: x['s0'])
        bnd = [x['s1'] for x in th[:-1]]
        owner = np.searchsorted(np.array(bnd), s)
        fp = np.full(s.shape, 1e3, np.float32); yface = np.zeros(s.shape, np.float32)
        gz = np.full(s.shape, 1e3, np.float32); qown = np.zeros(s.shape, np.float32)
        for k, x in enumerate(th):
            fpk = T2.footprint(x, s, t, overlap=INS['overlap']).astype(np.float32)
            fp = np.minimum(fp, fpk)
            yf = T2.front_y(jaw, s) + INS['face_ref'] - T2.bulge(x, s, t)
            yface = np.where(owner == k, yf, yface)
            sc, hw0, msign, a, qmm = T2._local(x, s, t)
            clq = x['Hc'] * (1 - 0.55 * np.clip(np.abs(a), 0, 1) ** 2.5)     # scalloped gum line, papilla
            gz = np.where(owner == k, clq - qmm, gz)
        # smooth outer limit of the gum band (continuous across teeth)
        cs = [0.5 * (x['s0'] + x['s1']) for x in th]
        if jaw == 'L':
            lim = [x['t_e'] - x['Hc'] - INS['gum_band'] for x in th]
            gz = np.maximum(gz, np.interp(s, cs, lim) - t)
        else:
            lim = [x['t_e'] + x['Hc'] + INS['gum_band'] for x in th]
            gz = np.maximum(gz, t - np.interp(s, cs, lim))
        crease = np.zeros(s.shape, np.float32)
        for b in bnd:
            crease += INS['crease_depth'] * np.exp(-((s - b) / INS['crease_sigma']) ** 2)
        s_lo = th[0]['s0'] - 0.3; s_hi = th[-1]['s1'] + 0.3
        gz = np.maximum(gz, np.maximum(s_lo - s, s - s_hi))
        # gum surface: just behind the local tooth surface, with a sulcus ditch at the tooth margin
        ygum = yface + INS['gum_recess'] + INS['sulcus'] * np.exp(-(np.maximum(fp, 0) / INS['sulcus_w']) ** 2)
        jaws[jaw] = dict(fp=fp, yface=(yface + crease).astype(np.float32), gz=gz.astype(np.float32),
                         ygum=ygum.astype(np.float32), bnd=bnd, th=th)
    t_ov = T2.upper_edge_t(s).astype(np.float32)
    return dict(X=X, Y=Y, Z=Z, s=s.astype(np.float32), t=t.astype(np.float32), sdW=sdW, jaws=jaws, t_ov=t_ov)

def insert_field(P2, jaw, peg_xz):
    X, Y, Z = P2['X'], P2['Y'], P2['Z']
    s, t, sdW = P2['s'], P2['t'], P2['sdW']
    I = INS; J = P2['jaws'][jaw]
    clip = sdW + I['window_clear']
    covered = np.minimum(J['fp'], J['gz'])
    if jaw == 'U':
        fl_side = I['fl_split_U'] - t
    else:
        fl_side = t - I['fl_split_L']
    # flange: ring hidden behind the ledge (sdW >= ring_in) plus the teeth/gum footprint inside the window
    ring = np.maximum(sdW - I['flange_off'], I['ring_in'] - sdW)
    inner = np.maximum(covered, -sdW - I['window_clear'])
    flange2d = np.maximum(np.minimum(ring, inner), fl_side)
    xcut = (I['flange_x_min'] - X[:, None]).astype(np.float32)
    flange2d = np.maximum(flange2d, xcut)
    for (px, pz) in peg_xz:
        disc = np.sqrt((X[:, None] - px) ** 2 + (Z[None, :] - pz) ** 2) - I['peg_boss_r']
        flange2d = np.minimum(flange2d, np.maximum(disc, I['ring_in'] - sdW))
    out = np.empty((len(X), len(Y), len(Z)), np.float32)
    Yf0 = I['Y_lr']; Yf1 = I['Y_lr'] + I['flange_t']
    r2 = 1 / math.sqrt(2)
    for j, y in enumerate(Y):
        if y < Yf0:
            f = iround(J['fp'], J['yface'] - y, I['edge_r'])
            f = np.minimum(f, iround(J['gz'], J['ygum'] - y, 0.5))
            f = np.maximum(f, clip)
            ysplit = I['Ycut'] - (I['bite_t'] - t)                    # 45-degree stepped bite surface
            if jaw == 'U':
                allowed = np.minimum(I['bite_t'] - t, (y - ysplit) * r2)
            else:
                allowed = np.maximum(t - 0.0, np.minimum((ysplit + I['bite_gap_y'] - y) * r2,
                                                         t - (P2['t_ov'] - I['bite_gap_t'])))
            f = np.maximum(f, allowed)
        else:
            f = np.full(s.shape, 1e3, np.float32)
        fl = np.maximum(flange2d, np.maximum(Yf0 - y, y - Yf1))
        out[:, j, :] = np.minimum(f, fl)
    return out
