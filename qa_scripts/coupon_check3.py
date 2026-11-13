import sys, warnings, numpy as np, trimesh
warnings.filterwarnings('ignore')
from shapely.geometry import Polygon
from shapely.ops import unary_union
m = trimesh.load(sys.argv[1], force='mesh')
parts = m.split(only_watertight=False)

def geoms_of(g):
    return list(g.geoms) if hasattr(g, 'geoms') else [g]

def solid(p, z):
    s = p.section(plane_origin=[0, 0, z], plane_normal=[0, 0, 1])
    s2, T = s.to_planar()
    out = []
    for q in s2.polygons_full:
        pts = np.array(q.exterior.coords)
        w = trimesh.transform_points(np.c_[pts, np.zeros(len(pts))], T)[:, :2]
        ints = []
        for i in q.interiors:
            a = np.array(i.coords)
            ints.append(trimesh.transform_points(np.c_[a, np.zeros(len(a))], T)[:, :2])
        out.append(Polygon(w, ints))
    return unary_union(out)

for p in parts:
    st = abs(p.extents[0] - 52) < 1
    a = solid(p, 0.3)
    b = solid(p, 0.9)
    letters = b.difference(a).buffer(0)
    gs = [g for g in geoms_of(letters) if g.area > 0.3]
    if not gs:
        print('body', p.extents.round(1), 'NO LETTER RECESS FOUND')
        continue
    tot = unary_union(gs)
    sw = 2 * tot.area / tot.length
    edge = min(g.exterior.distance(tot) for g in geoms_of(b))
    d_holes = None
    if st:
        z = solid(p, 2.35)
        h = [Polygon(i) for g in geoms_of(z) for i in g.interiors]
        d_holes = min(tot.distance(x) for x in h)
    bb = np.array(tot.bounds)
    print('body ext', p.extents.round(1), 'letter recess area %.1f mm2, bbox %s, approx stroke width %.2f mm, dist to outer edge %.2f, dist to holes %s'
          % (tot.area, np.round(bb[2:] - bb[:2], 1), sw, edge, None if d_holes is None else round(d_holes, 2)))
    for r in (0.2, 0.3, 0.4):
        print('    letters survive %.1f mm inward offset: %s' % (r, 'yes' if tot.buffer(-r).area > 0 else 'NO'))
