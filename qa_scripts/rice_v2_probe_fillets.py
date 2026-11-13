"""Probe the tab-root fillets and the dam-below-ledge test on rice_strainer_v2.stl (print pose).
python -I rice_v2_probe_fillets.py <stl>
print y = -use y + 39.75 ; print z = 3 - use z.  Ray goes up from below, so empty list = no material in the column.
"""
import sys, math, warnings, numpy as np, trimesh
warnings.filterwarnings('ignore')
YS = 39.75
m = trimesh.load(sys.argv[1], force='mesh')


def col(x, yu):
    loc, _, _ = m.ray.intersects_location([[x, YS - yu, -5.0]], [[0, 0, 1]])
    loc = np.asarray(loc).reshape(-1, 3)
    return sorted([round(3.0 - z, 3) for z in loc[:, 2]], reverse=True)


print('Inside corner at (75.5, 0): plate flat edge meets tab inner edge. Empty quadrant is x<75.5, y<0.')
print('Unfilleted corner: all probes below are empty. A 1.5 mm fillet (centre 74.0,-1.5) fills (75.2,-0.2) and (75.3,-0.3) but not (74.5,-0.2).')
for p in ((75.2, -0.2), (75.3, -0.3), (75.35, -0.1), (74.5, -0.2), (73.0, -0.2), (75.0, -0.05)):
    print('  +X', p, col(*p), '   -X', (-p[0], p[1]), col(-p[0], p[1]))
print('\nArc-side 5 mm fillet near (81.07, 20): probes (82.5,20.3) should be filled, (86,20.3) empty')
for p in ((82.5, 20.3), (83.5, 21.0), (86.0, 20.3)):
    print('  +X', p, col(*p), '   -X', (-p[0], p[1]), col(-p[0], p[1]))
print('\nDam below the ledge plane (use z < -4.5): column at y=1 for |x| 70..83')
for x in (70, 71.5, 72, 74, 76, 76.9, 77.1, 78, 79.5, 80.5, 81.5, 82.4):
    print('  x=%5.1f' % x, col(x, 1.0), ' x=%5.1f' % -x, col(-x, 1.0))
