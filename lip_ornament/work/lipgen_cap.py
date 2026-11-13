# Cap: gold fluted crown + printed loop + truncated-diamond peg. Local frame: z = 0 at the seat plane, axis +Z.
import numpy as np, math

CAP = dict(
    skirt_r=11.0, crown_h=14.5, waist_r=9.0, total_h=25.0,
    ring_R=5.0, ring_r=1.5,                 # ring OD 13, ID 7, 3 mm round section
    flutes=12, flute_w=1.4, flute_d=0.9, flute_z0=1.2, flute_z1=10.5,
    bead_z=11.6, bead_r=0.6,
    vs=0.1,
)

def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)

def r_profile(z):
    c = CAP
    r = np.where(z < 2.0, c['skirt_r'],
        np.where(z < 11.0, c['skirt_r'] + (c['waist_r'] - c['skirt_r']) * (z - 2.0) / 9.0,
                 c['waist_r'] * np.sqrt(np.clip(1 - ((z - 11.0) / (c['crown_h'] - 11.0)) ** 2, 0, 1))))
    return r

def cap_field():
    c = CAP; vs = c['vs']
    X = np.arange(-12.5, 12.5 + 1e-6, vs); Y = np.arange(-12.5, 12.5 + 1e-6, vs); Z = np.arange(-1.0, 26.0 + 1e-6, vs)
    out = np.empty((len(X), len(Y), len(Z)), np.float32)
    GX, GY = np.meshgrid(X, Y, indexing='ij')
    r = np.sqrt(GX ** 2 + GY ** 2); th = np.arctan2(GY, GX)
    pitch = 2 * math.pi / c['flutes']
    ang = (th + pitch / 2) % pitch - pitch / 2          # flute centred on the +X axis and every 30 deg
    zc = c['total_h'] - c['ring_R'] - c['ring_r']       # ring centre height (top of loop = total_h)
    for k, z in enumerate(Z):
        rp = float(r_profile(np.array(z)))
        crown = np.maximum(r - rp, -z) if z <= c['crown_h'] else np.full(r.shape, 10.0)
        crown = np.maximum(crown, z - c['crown_h'])
        if c['flute_z0'] <= z <= c['flute_z1']:
            darc = np.abs(ang) * r
            # rounded-end flutes (fade over 0.8 mm at both ends)
            fade = min(1.0, (z - c['flute_z0']) / 0.8, (c['flute_z1'] - z) / 0.8)
            cut = np.maximum(darc - c['flute_w'] / 2 * fade, (rp - c['flute_d'] * fade) - r)
            crown = np.maximum(crown, -cut)
        # decorative bead ring just above the flutes
        bead = np.sqrt((r - float(r_profile(np.array(c['bead_z'])))) ** 2 + (z - c['bead_z']) ** 2) - c['bead_r']
        crown = smin(crown, bead, 0.3)
        neck = np.maximum(r - 3.0, np.maximum(c['crown_h'] - 1.5 - z, z - (zc - c['ring_R'] + 0.8)))
        f = smin(crown, neck, 1.0)
        q = np.sqrt(np.sqrt(GX ** 2 + (z - zc) ** 2) ** 2) if False else None
        ring = np.sqrt((np.sqrt(GX ** 2 + (z - zc) ** 2) - c['ring_R']) ** 2 + GY ** 2) - c['ring_r']
        f = smin(f, ring, 2.0)
        out[:, :, k] = f
    return out, (X[0], Y[0], Z[0]), vs
