# Tooth layout and tooth SDFs, in the MOUTH_FRAME.
# Mouth frame (2D, front view): s along the bite line (tilted 6 deg clockwise, i.e. descending to the right),
# t perpendicular, positive = up. Origin at (u0, v0) on the bite line.
import numpy as np, math

TILT = math.radians(6.0)
C, S = math.cos(TILT), math.sin(TILT)
U0, V0 = 30.0, 48.1

def uv_to_st(u, v):
    return (u - U0) * C + (v - V0) * S, (u - U0) * S - (v - V0) * C

def st_to_uv(s, t):
    return U0 + s * C + t * S, V0 + s * S - t * C

# jaw, kind, s0, s1, t_incisal, crown height H, colour, front depth offset (mm, + = further back)
# Lower: incisal edge at top (t_inc), crown runs DOWN to t_inc - H. Upper: incisal at bottom, runs UP.
TEETH = [
    # lower white premolar-like small teeth (left end)
    dict(name="LW1", jaw="L", kind="premolar", s0=-9.5, s1=-6.0, t_inc=-4.2, H=6.0, col="white"),
    dict(name="LW2", jaw="L", kind="premolar", s0=-5.2, s1=-1.8, t_inc=-3.6, H=6.5, col="white"),
    # lower gold grill: canine, lateral, central, central, lateral, canine
    dict(name="G1", jaw="L", kind="canine",  s0=-1.0, s1=10.6, t_inc=-0.55, H=11.4, col="gold"),
    dict(name="G2", jaw="L", kind="lateral", s0=11.4, s1=22.4, t_inc=-0.25, H=11.8, col="gold"),
    dict(name="G3", jaw="L", kind="central", s0=23.2, s1=34.4, t_inc=-0.05, H=12.4, col="gold"),
    dict(name="G4", jaw="L", kind="central", s0=35.2, s1=46.2, t_inc=-0.10, H=12.2, col="gold"),
    dict(name="G5", jaw="L", kind="lateral", s0=47.0, s1=57.4, t_inc=-0.30, H=11.0, col="gold"),
    dict(name="G6", jaw="L", kind="canine",  s0=58.2, s1=67.8, t_inc=-0.65, H=9.8, col="gold"),
    # upper white: canine, lateral, central | central, lateral, canine (midline at r2 u = 70.3)
    dict(name="U1", jaw="U", kind="canine",  s0=-0.5, s1=9.1,  t_inc=0.90, H=15.0, col="white"),
    dict(name="U2", jaw="U", kind="lateral", s0=9.9,  s1=22.2, t_inc=0.75, H=18.0, col="white"),
    dict(name="U3", jaw="U", kind="central", s0=23.0, s1=40.1, t_inc=0.40, H=21.5, col="white"),
    dict(name="U4", jaw="U", kind="central", s0=40.9, s1=57.4, t_inc=0.45, H=24.0, col="white"),
    dict(name="U5", jaw="U", kind="lateral", s0=58.2, s1=64.9, t_inc=0.80, H=24.0, col="white"),
    dict(name="U6", jaw="U", kind="canine",  s0=65.7, s1=71.4, t_inc=1.00, H=22.0, col="white"),
]
MID_S = 40.5          # upper midline (between U3 and U4)
FRONT_Y_UPPER = -23.0 # labial face crest, Y (front = -Y), at the midline
FRONT_Y_LOWER = -22.5
ARCH_K = 0.0012     # recession of the arch: extra depth (mm) = ARCH_K * (s - MID_S)^2

def crown_extent(T):
    """(t_lo, t_hi) of the crown."""
    if T['jaw'] == 'L':
        return T['t_inc'] - T['H'], T['t_inc']
    return T['t_inc'], T['t_inc'] + T['H']

def front_y(T, s):
    base = FRONT_Y_LOWER if T['jaw'] == 'L' else FRONT_Y_UPPER
    return base + ARCH_K * (s - MID_S) ** 2

def footprint_sd(T, s, t):
    """2D signed distance (approx) of the crown outline in (s,t): rounded trapezoid.
    Wide at the incisal edge, slight taper toward the gum (cervical) end, flattened incisal edge with
    softly rounded corners, rounder cervical end. Canines get a low central cusp on the incisal edge."""
    sc = 0.5 * (T['s0'] + T['s1']); hw = 0.5 * (T['s1'] - T['s0'])
    t_lo, t_hi = crown_extent(T)
    H = t_hi - t_lo
    # q = 0 at incisal edge, 1 at cervical end
    q = (t_hi - t) / H if T['jaw'] == 'L' else (t - t_lo) / H
    taper = {'central': 0.05, 'lateral': 0.06, 'canine': 0.07, 'premolar': 0.05}[T['kind']]
    hw_q = hw * (1.0 - taper * np.clip(q, 0, 1) ** 1.5)
    dx = np.abs(s - sc) - hw_q
    # incisal edge line (with canine cusp / premolar dome)
    a = np.clip((s - sc) / hw, -1.5, 1.5)
    if T['kind'] == 'canine':
        cusp = 0.9 * np.clip(1 - np.abs(a), 0, 1) ** 1.3        # mild pointed cusp
    elif T['kind'] == 'premolar':
        cusp = 0.8 * np.clip(1 - a * a, 0, 1)
    else:
        cusp = 0.15 * np.clip(1 - a * a, 0, 1)                    # nearly flat incisal edge
    if T['jaw'] == 'L':
        dy_inc = t - (t_hi - 0.9 + cusp)       # >0 above the incisal edge
        dy_cer = t_lo - t
    else:
        dy_inc = (t_lo + 0.9 - cusp) - t
        dy_cer = t - t_hi
    # rounded corners: incisal corner radius small, cervical radius large
    r_inc = {'central': 1.1, 'lateral': 1.5, 'canine': 2.2, 'premolar': 1.6}[T['kind']]
    r_cer = min(hw * 0.4, 2.0)
    d_inc = _round_corner(dx, dy_inc, r_inc)
    d_cer = _round_corner(dx, dy_cer, r_cer)
    near_inc = (q < 0.5)
    return np.where(near_inc, d_inc, d_cer)

def _round_corner(dx, dy, r):
    # signed distance of a box corner rounded by r (dx, dy are per-axis signed distances)
    ox = dx + r; oy = dy + r
    outside = np.sqrt(np.maximum(ox, 0) ** 2 + np.maximum(oy, 0) ** 2)
    inside = np.minimum(np.maximum(ox, oy), 0)
    return outside + inside - r

def labial_bulge(T, s, t):
    """How far (mm) the labial face stands proud of the crown's reference plane at (s,t).
    Convex across the width (mesio-distal), convex along the height with the crest in the cervical third,
    a flattened incisal edge that rolls back slightly, and two shallow vertical developmental grooves
    (three-lobe look) that fade toward the gum."""
    sc = 0.5 * (T['s0'] + T['s1']); hw = 0.5 * (T['s1'] - T['s0'])
    t_lo, t_hi = crown_extent(T)
    H = t_hi - t_lo
    a = np.clip((s - sc) / hw, -1.2, 1.2)
    q = np.clip((t_hi - t) / H if T['jaw'] == 'L' else (t - t_lo) / H, 0, 1)   # 0 incisal .. 1 cervical
    # convex across the width, scaled to size; zero slope at the tooth edges so flush neighbours meet smoothly
    width_curve = (0.4 + 0.20 * hw) * np.clip(1 - a * a, 0, None) ** 1.5
    height_curve = 1.2 * np.sin(np.pi * np.clip(0.15 + 0.85 * q, 0, 1)) - 0.5 * np.clip(0.18 - q, 0, None) / 0.18
    lobes = 0.0
    if T['kind'] in ('central', 'lateral'):
        g = np.exp(-((np.abs(a) - 0.36) / 0.10) ** 2)               # two grooves at +/-36 % half-width
        lobes = -0.16 * g * np.clip(1.1 - q, 0, 1)                     # fade toward the gum
    elif T['kind'] == 'canine':
        lobes = 0.30 * np.exp(-(a / 0.25) ** 2) * np.clip(1.0 - 0.6 * q, 0, 1)  # central vertical ridge
    return width_curve + height_curve + lobes
