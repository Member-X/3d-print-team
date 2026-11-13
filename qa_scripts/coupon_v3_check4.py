import sys, warnings, math, numpy as np, trimesh
warnings.filterwarnings('ignore')
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union

m = trimesh.load(sys.argv[1], force='mesh')
parts = m.split(only_watertight=False)
strip = [p for p in parts if abs(p.extents[0] - 52) < 1][0]
print('strip ext', strip.extents.round(2), 'bounds', strip.bounds.round(2))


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


b = strip.bounds
outer = box_ = Polygon([(b[0][0], b[0][1]), (b[1][0], b[0][1]), (b[1][0], b[1][1]), (b[0][0], b[1][1])])
# plain hole sections
for z in (0.05, 0.3, 1.5, 2.35):
    s = solid(strip, z)
    ints = [Polygon(i) for g in geoms_of(s) for i in g.interiors]
    holes = [h for h in ints if 1.5 < h.area < 6 and (h.bounds[3] - h.bounds[1]) < 3.0 and abs((h.bounds[3]-h.bounds[1])-(h.bounds[2]-h.bounds[0]))<0.3]
    others = [h for h in ints if h not in holes]
    # web = min distance between holes
    md = min(a.distance(c) for i, a in enumerate(holes) for c in holes[i + 1:])
    edge = min(h.distance(s.exterior if s.geom_type == 'Polygon' else unary_union([g.exterior for g in geoms_of(s)])) for h in holes)
    print('z=%.2f round holes %d, other recesses %d, min web hole-to-hole %.2f, min hole-to-outer-edge %.2f'
          % (z, len(holes), len(others), md, edge))
    if z == 0.3 and others:
        # letters/labels
        lab = unary_union(others)
        print('  label recess bbox', [round(v, 2) for v in lab.bounds],
              'label-to-hole min gap %.2f' % min(lab.distance(h) for h in holes),
              'label-to-edge min %.2f' % lab.distance(s.exterior if s.geom_type == 'Polygon' else unary_union([g.exterior for g in geoms_of(s)])))
        for g in sorted(geoms_of(lab), key=lambda g: g.bounds[0]):
            bb = g.bounds
            print('   glyph part x %.1f..%.1f y %.1f..%.1f area %.1f' % (bb[0], bb[2], bb[1], bb[3], g.area))
        # label depth
        lh = lab.buffer(0)
        for zz in (0.4, 0.5, 0.55, 0.6, 0.65, 0.7):
            sol = solid(strip, zz)
            print('   z=%.2f label area still air %.1f of %.1f' % (zz, lh.difference(sol).area, lh.area))
        # narrowest stroke: erode until glyph area drops; report width of widest stroke and thinnest by morphological opening
        for w in (0.4, 0.6, 0.8, 1.0, 1.2):
            op = lab.buffer(-w / 2).buffer(w / 2)
            print('   opening with %.1f mm element keeps %.0f %% of label area' % (w, 100 * op.area / lab.area))
        # ASCII from below: x right, -y up
        res = 0.4
        lb = lab.bounds
        for y in np.arange(lb[1] - 0.4, lb[3] + 0.4, res):
            print(''.join('#' if lab.contains(Point(x, y)) else '.' for x in np.arange(lb[0] - 0.4, lb[2] + 0.4, res)))
