# Stage 3: shells in exact-distance space.
import numpy as np

SH = dict(
    wall_front=2.4, wall_back=2.1, flange_w=5.0, flange_d=5.0,
    chamfer=0.3,
    tongue_c=2.5, tongue_w=1.6, tongue_h=3.0, groove_w=1.9, groove_d=3.3,
    tongue_x_start=-47.15,          # tongue stops ~6 mm short of the tip radius (u = 10)
    neck_r=11.0, cap_sink=1.0,
    cap_boss_half=7.0, cap_boss_len=16.5,
    peg_inset=6.0, peg_boss_r=4.1, peg_boss_len=6.0,
    Y_lr=-17.6,                    # ledge rear face (insert flange front face)
    ledge_w=4.5, ledge_peg_boss_r=3.6,
)

def blur3(D, sig_vox):
    n = int(3 * sig_vox) + 1
    k = np.exp(-0.5 * (np.arange(-n, n + 1) / sig_vox) ** 2); k /= k.sum()
    out = D
    for ax in range(3):
        acc = np.zeros_like(out)
        pad = [(0, 0)] * 3; pad[ax] = (n, n)
        P = np.pad(out, pad, mode='edge')
        for i, w in enumerate(k):
            sl = [slice(None)] * 3; sl[ax] = slice(i, i + out.shape[ax])
            acc += w * P[tuple(sl)]
        out = acc
    return out

def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)

def smax(a, b, k):
    return -smin(-a, -b, k)

def axes(G):
    vs = G['vs']; o = G['origin']; nx, ny, nz = G['shape']
    return o[0] + np.arange(nx) * vs, o[1] + np.arange(ny) * vs, o[2] + np.arange(nz) * vs

def outer_mods(D, G, cap):
    """Pedestal (neck) under the cap skirt + 1 mm spot-face. Returns D3 (no chamfer)."""
    Xa, Ya, Za = axes(G)
    X = Xa[:, None, None]; Y = Ya[None, :, None]; Z = Za[None, None, :]
    r = np.sqrt((X - cap['X']) ** 2 + Y ** 2)
    Zs = cap['Z_seat']
    neck = np.maximum(np.maximum(r - SH['neck_r'], Z - (Zs + 0.5)), (Zs - 12.0) - Z)
    D2 = smin(D, neck.astype(np.float32), 2.5)
    cup = np.maximum(r - SH['neck_r'] - 0.0, Zs - Z)     # cylinder above the seat plane
    D3 = smax(D2, -cup.astype(np.float32), 0.6)
    return D3.astype(np.float32)

def peg_positions(F, specs):
    """specs: list of (u, side) where side in 'top','bot','tip','right_top'. Returns (X,Z) inset by peg_inset."""
    sdO = F['sdO']; X = F['X']; Z = F['Z']
    out = []
    for (u, v_hint) in specs:
        ix = np.argmin(np.abs(X - (u - 57.15)))
        col = sdO[ix]
        target = -SH['peg_inset']
        zc = 91.4 - v_hint
        cand = np.nonzero(np.abs(col - target) < 0.2)[0]
        if len(cand) == 0:
            iz = np.argmin(np.abs(Z - zc)); out.append((float(X[ix]), float(Z[iz]))); continue
        iz = cand[np.argmin(np.abs(Z[cand] - zc))]
        out.append((float(X[ix]), float(Z[iz])))
    return out

def shell_fields(D3, G, F2, cap, pegs, ledge_pegs, sdW3):
    """Return (front_field, back_field) dense arrays. sdW3: 2D window SDF on the shell (X,Z) grid."""
    Xa, Ya, Za = axes(G)
    X2 = Xa[:, None]; Z2 = Za[None, :]
    nx, ny, nz = D3.shape
    Ff = np.empty_like(D3); Fb = np.empty_like(D3)
    s = SH
    capx = cap['X']; Zs = cap['Z_seat']
    for j, Y in enumerate(Ya):
        d = D3[:, j, :]
        # ---------- outer halves with seam chamfer
        ch = max(0.0, s['chamfer'] - abs(Y))
        fo = np.maximum(d + ch, Y)
        bo = np.maximum(d + ch, -Y)
        # ---------- cavities
        gf = np.maximum(d + s['wall_front'], np.minimum(d + s['flange_w'], Y + s['flange_d'] + 0.001))
        gb = np.maximum(d + s['wall_back'], np.minimum(d + s['flange_w'], s['flange_d'] + 0.001 - Y))
        # cap boss (solid)
        boss = np.maximum(np.maximum(np.abs(X2 - capx) - s['cap_boss_half'], abs(Y) - s['cap_boss_half']),
                          (Zs - s['cap_boss_len']) - Z2)
        gf = np.maximum(gf, -boss); gb = np.maximum(gb, -boss)
        # shell peg bosses
        for (px, pz) in pegs:
            rr = np.sqrt((X2 - px) ** 2 + (Z2 - pz) ** 2) - s['peg_boss_r']
            if -s['peg_boss_len'] <= Y <= 0.5:
                gf = np.maximum(gf, -rr)
            if -0.5 <= Y <= s['peg_boss_len']:
                gb = np.maximum(gb, -rr)
        # ledge ring (front only) for Y < Y_lr, with local bosses under the insert pegs
        if s['Y_lr'] - 3.0 <= Y < s['Y_lr']:
            ring = sdW3 - s['ledge_w']
            for (px, pz) in ledge_pegs:
                ring = np.minimum(ring, np.sqrt((X2 - px) ** 2 + (Z2 - pz) ** 2) - s['ledge_peg_boss_r'])
            gf = np.maximum(gf, -ring)
        sf = np.maximum(fo, -gf)
        # window through-cut (front)
        if Y < s['Y_lr']:
            sf = np.maximum(sf, -sdW3)
        sb = np.maximum(bo, -gb)
        # ---------- tongue (front) and groove (back)
        lat = np.abs(d + s['tongue_c'])
        excl_cap = np.minimum(8.5 - np.abs(X2 - capx), Z2 - (Zs - 20.0))
        if -0.5 <= Y <= s['tongue_h'] + 0.5:
            t = np.maximum(np.maximum(lat - s['tongue_w'] / 2, Y - s['tongue_h']), -Y - 0.5)
            t = np.maximum(t, ((Y - s['tongue_h']) + (lat - s['tongue_w'] / 2) + 0.3) / 1.41421)
            t = np.maximum(t, s['tongue_x_start'] - X2)
            t = np.maximum(t, excl_cap)
            sf = np.minimum(sf, t)
        if -1.0 <= Y <= s['groove_d'] + 0.5:
            gr = np.maximum(np.maximum(lat - s['groove_w'] / 2 - max(0.0, 0.3 - Y), Y - s['groove_d']), -Y - 1.0)
            gr = np.maximum(gr, (s['tongue_x_start'] - 0.5) - X2)
            gr = np.maximum(gr, np.minimum(9.0 - np.abs(X2 - capx), Z2 - (Zs - 20.5)))
            sb = np.maximum(sb, -gr)
        Ff[:, j, :] = sf; Fb[:, j, :] = sb
    return Ff, Fb
