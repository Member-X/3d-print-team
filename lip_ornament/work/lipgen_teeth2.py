# Natural tooth anatomy (v2, per teeth_reference.png + brief.md notes), in the MOUTH_FRAME.
# s along the 6-deg-tilted bite line, t up. qmm = distance from the incisal reference toward the gum (mm).
import numpy as np, math
from lipgen_teeth import uv_to_st, st_to_uv, TILT, C, S, U0, V0

MID_S = 40.5                     # midline (r2: gap between upper central incisors at u ~ 70.3)
FRONT_UPPER = -24.6              # labial crest Y of upper centrals (front = -Y)
FRONT_LOWER = -23.2
ARCH_K = 0.0012                  # plan-view arch: recession (mm) = ARCH_K*(s-MID)^2 + ARCH_R*max(s-55,0)^2
ARCH_R = 0.004
ARCH_L = 0.006                   # extra recession at the left end (near the narrow wedge)

# t_e: incisal reference (cusp tip / lowest edge point for upper, highest for lower). Hc: crown height.
TEETH = [
    # lower (jaw L): crown runs DOWN from t_e
    dict(name="LW1", jaw="L", kind="premolar", s0=-1.0, s1=5.2,  t_e=-2.8, Hc=7.5,  col="white"),
    dict(name="LW2", jaw="L", kind="premolar", s0=5.2,  s1=11.5, t_e=-2.2, Hc=8.5,  col="white"),
    dict(name="G1",  jaw="L", kind="canine",   s0=11.5, s1=22.5, t_e=0.00, Hc=12.0, col="gold"),
    dict(name="G2",  jaw="L", kind="lateral",  s0=22.5, s1=31.0, t_e=-0.20, Hc=11.2, col="gold"),
    dict(name="G3",  jaw="L", kind="central",  s0=31.0, s1=40.5, t_e=-0.10, Hc=11.0, col="gold"),
    dict(name="G4",  jaw="L", kind="central",  s0=40.5, s1=50.0, t_e=-0.15, Hc=11.3, col="gold"),
    dict(name="G5",  jaw="L", kind="lateral",  s0=50.0, s1=58.0, t_e=-0.25, Hc=10.8, col="gold"),
    dict(name="G6",  jaw="L", kind="canine",   s0=58.0, s1=67.8, t_e=0.00, Hc=10.6, col="gold"),
    # upper (jaw U): crown runs UP from t_e
    dict(name="U1", jaw="U", kind="canine",  s0=2.0,  s1=15.0, t_e=-1.6, Hc=18.0, col="white"),
    dict(name="U2", jaw="U", kind="lateral", s0=15.0, s1=26.0, t_e=-0.7, Hc=17.0, col="white"),
    dict(name="U3", jaw="U", kind="central", s0=26.0, s1=40.5, t_e=-1.5, Hc=19.5, col="white"),
    dict(name="U4", jaw="U", kind="central", s0=40.5, s1=54.5, t_e=-1.4, Hc=21.0, col="white"),
    dict(name="U5", jaw="U", kind="lateral", s0=54.5, s1=63.5, t_e=-0.6, Hc=21.5, col="white"),
    dict(name="U6", jaw="U", kind="canine",  s0=63.5, s1=72.0, t_e=-1.7, Hc=21.0, col="white"),
]

TAPER = {'central': 0.26, 'lateral': 0.30, 'canine': 0.34, 'premolar': 0.24}
R_MES = {'central': 0.8, 'lateral': 1.2, 'canine': 1.4, 'premolar': 1.6}   # incisal corner radius, mesial
R_DIS = {'central': 1.8, 'lateral': 2.6, 'canine': 2.0, 'premolar': 1.8}   # incisal corner radius, distal

def front_y(jaw, s):
    base = FRONT_UPPER if jaw == 'U' else FRONT_LOWER
    return (base + ARCH_K * (s - MID_S) ** 2 + ARCH_R * np.maximum(s - 55.0, 0) ** 2
            + (ARCH_L * np.maximum(25.0 - s, 0) ** 2 if jaw == 'U' else 0.0))

def smax(a, b, k):
    h = np.clip(0.5 - 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h + k * h * (1 - h)

def _local(T, s, t):
    sc = 0.5 * (T['s0'] + T['s1']); hw0 = 0.5 * (T['s1'] - T['s0'])
    msign = 1.0 if MID_S > sc else -1.0          # + toward the midline (mesial)
    a = (s - sc) / hw0
    qmm = (T['t_e'] - t) if T['jaw'] == 'L' else (t - T['t_e'])
    return sc, hw0, msign, a, qmm

def incisal_offset(T, a, hw0, msign):
    """Edge height above the incisal reference (mm) across the width: curved incisor edges, pointed canines,
    rounded premolar cusps."""
    k = T['kind']
    if k == 'canine':
        a_tip = 0.12 * msign
        return 0.42 * hw0 * np.abs(a - a_tip)
    if k == 'premolar':
        return 0.55 * hw0 * a * a
    return (0.45 if k == 'central' else 0.65) * a * a

def footprint(T, s, t, overlap=0.0):
    sc, hw0, msign, a, qmm = _local(T, s, t)
    Hc = T['Hc']; qn = np.clip(qmm / Hc, 0, 1)
    ramp = np.clip((qn - 0.3) / 0.7, 0, 1); ramp = ramp * ramp * (3 - 2 * ramp)
    hw = hw0 * (1 - TAPER[T['kind']] * ramp) + overlap
    d_side = np.abs(s - sc) - hw
    d_inc = incisal_offset(T, np.clip(a, -1.3, 1.3), hw0, msign) - qmm
    d_cer = qmm - Hc * (1 - 0.18 * np.clip(a, -1, 1) ** 2)
    r_inc = np.where(a * msign > 0, R_MES[T['kind']], R_DIS[T['kind']])
    d = smax(d_side, d_inc, r_inc)
    d = smax(d, d_cer, min(2.0, 0.5 * hw0))
    return d

def bulge(T, s, t):
    sc, hw0, msign, a, qmm = _local(T, s, t)
    Hc = T['Hc']; qn = np.clip(qmm / Hc, 0, 1); ac = np.clip(a, -1, 1)
    A_w = 0.24 * hw0 + 0.2
    w = A_w * (1 - ac * ac) ** 1.5
    h = 0.10 * Hc * np.sin(np.pi * (0.12 + 0.88 * qn))
    roll = -0.6 * np.clip(1 - qn / 0.12, 0, 1)                 # incisal edge rolls back slightly
    k = T['kind']
    lob = 0.0
    if k in ('central', 'lateral'):
        g = np.exp(-((np.abs(ac) - 0.33) / 0.11) ** 2)
        lob = -0.18 * g * np.clip(1 - 0.75 * qn, 0, 1)          # two soft developmental depressions
    elif k == 'canine':
        lob = 0.35 * np.exp(-((ac - 0.12 * msign) / 0.22) ** 2) * np.clip(1 - 0.6 * qn, 0, 1)
    elif k == 'premolar':
        lob = 0.25 * np.exp(-(ac / 0.3) ** 2) * np.clip(1 - 0.6 * qn, 0, 1)
    lean = 0.12 * np.clip(qmm, 0, None)                        # face leans forward at the edge
    return w + h + roll + lob - lean

def upper_edge_t(s):
    """Lowest t of the upper teeth at each s (their incisal edge), for the bite split."""
    out = np.full(s.shape, 99.0)
    for T in TEETH:
        if T['jaw'] != 'U': continue
        sc, hw0, msign, a, _ = _local(T, s, np.zeros_like(s))
        inside = np.abs(a) <= 1.0
        e = T['t_e'] + incisal_offset(T, a, hw0, msign)
        out = np.where(inside, np.minimum(out, e), out)
    return out
