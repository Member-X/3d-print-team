import sys, warnings, math, numpy as np, trimesh, itertools
warnings.filterwarnings('ignore')
from shapely.geometry import Polygon, box, Point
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


foot = []
parts = sorted(parts, key=lambda p: (-round(p.centroid[1] / 30), p.centroid[0]))
for p in parts:
    foot.append(unary_union([solid(p, z) for z in (1.5, 4.0)]).convex_hull if False else solid(p, 0.5).convex_hull)
    if abs(p.extents[0] - 52) < 1:
        print('STRIP ext', p.extents.round(2))
        s = solid(p, 1.5)
        hs = [Polygon(i) for g in geoms_of(s) for i in g.interiors]
        for lo, hi in ((-26, -13), (-13, 0), (0, 13), (13, 26)):
            cx0 = p.centroid[0]
            d = [2 * math.sqrt(h.area / math.pi) for h in hs if lo < h.centroid.x - cx0 < hi]
            print('  field x %d..%d: %d holes, mid-height dia %.2f..%.2f' % (lo, hi, len(d), min(d), max(d)))
        # bed side (outlet) and inlet diameters measured very close to faces
        for z in (0.05, 2.35):
            s = solid(p, z)
            hs = [Polygon(i) for g in geoms_of(s) for i in g.interiors]
            hs = [h for h in hs if 2.0 < h.area < 6.0 and h.bounds[3] - h.bounds[1] < 3.0]
            d = sorted(set(round(2 * math.sqrt(h.area / math.pi), 2) for h in hs))
            print('  z=%.2f round holes (area 2..6 mm2): n=%d dia %s' % (z, len(hs), d))
        # label recess to nearest hole
        base = solid(p, 0.3)
        lab = [Polygon(i) for g in geoms_of(base) for i in g.interiors if Polygon(i).area < 1.0 or True]
        z15 = solid(p, 0.3)
        # label recesses = interiors at z=0.3 which are NOT round hole-sized at mid; approximate via those with y>centroid+4
        cy = p.centroid[1]
        labs = [h for h in lab if h.centroid.y > cy + 4.5]
        holes = [h for h in lab if h.centroid.y <= cy + 4.5]
        if labs and holes:
            print('  label recess count %d (height %.2f), min distance label-to-hole %.2f mm, label to plate edge %.2f mm'
                  % (len(labs), max(h.bounds[3] - h.bounds[1] for h in labs),
                     min(a.distance(b) for a in labs for b in holes),
                     min(a.distance(box(*p.bounds[0][:2], *p.bounds[1][:2]).exterior) for a in labs)))
        continue
    # sector piece
    xs = solid(p, 4.0)
    xmin, xmax = xs.bounds[0], xs.bounds[2]
    cx0 = (xmin + xmax) / 2
    Ro = (xmax - xmin) / 2 / math.sin(math.radians(15))
    line = solid(p, 4.0).intersection(box(cx0 - 0.05, -500, cx0 + 0.05, 500))
    t = line.bounds[3] - line.bounds[1]
    print('piece at x=%.1f: skirt R_out (from corner half-width) %.2f, radial thickness on centreline %.2f, skirt z top %.2f'
          % (p.centroid[0], Ro, t, p.bounds[1][2]))
# gaps
mn = 1e9
for (i, a), (j, b) in itertools.combinations(enumerate(foot), 2):
    mn = min(mn, a.distance(b))
print('min footprint gap between bodies %.2f mm' % mn)
