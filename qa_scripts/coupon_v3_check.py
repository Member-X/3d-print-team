import sys, warnings, numpy as np, trimesh
warnings.filterwarnings('ignore')
from shapely.geometry import Polygon
from shapely.ops import unary_union

path = sys.argv[1]
m = trimesh.load(path, force='mesh')
print('whole mesh: watertight', m.is_watertight, 'winding consistent', m.is_winding_consistent,
      'volume %.1f' % m.volume, 'faces', len(m.faces))
print('bbox min', m.bounds[0].round(3), 'max', m.bounds[1].round(3), 'size', m.extents.round(2))
parts = m.split(only_watertight=False)
print('bodies:', len(parts))


def geoms_of(g):
    return list(g.geoms) if hasattr(g, 'geoms') else [g]


def solid(p, z):
    s = p.section(plane_origin=[0, 0, z], plane_normal=[0, 0, 1])
    if s is None:
        return Polygon()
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


def fit_circle(pts):
    A = np.c_[2 * pts[:, 0], 2 * pts[:, 1], np.ones(len(pts))]
    b = (pts ** 2).sum(1)
    c = np.linalg.lstsq(A, b, rcond=None)[0]
    return c[:2], np.sqrt(c[2] + c[0] ** 2 + c[1] ** 2)


def letter_info(p, tot_name):
    pass


parts = sorted(parts, key=lambda p: (-round(p.centroid[1] / 30), p.centroid[0]))
for p in parts:
    ext = p.extents
    print('\n--- body centroid (%.1f, %.1f) ext %s z %.2f..%.2f watertight %s vol %.1f'
          % (p.centroid[0], p.centroid[1], ext.round(1), p.bounds[0][2], p.bounds[1][2], p.is_watertight, p.volume))
    strip = abs(ext[0] - 52) < 1 and abs(ext[1] - 22) < 1
    if strip:
        print('  strip: plate thickness (z max) %.2f' % p.bounds[1][2])
        for z, nm in ((0.3, 'bed-side/outlet'), (1.5, 'mid'), (2.3, 'inlet side')):
            s = solid(p, z)
            hs = [Polygon(i) for g in geoms_of(s) for i in g.interiors]
            d = [2 * np.sqrt(h.area / np.pi) for h in hs]
            print('  z=%.1f %s: holes %d, equiv dia: ' % (z, nm, len(hs)) +
                  ', '.join('%.2f' % x for x in sorted(set(round(x, 1) for x in d))))
            # per-field min/max
            if z == 0.3:
                byx = {}
                for h in hs:
                    if h.area > 0.5:
                        byx.setdefault(round((h.centroid.x - p.bounds[0][0]) / 13.0), []).append(2 * np.sqrt(h.area / np.pi))
                for k in sorted(byx):
                    print('    field %d: n=%d dia %.2f..%.2f' % (k, len(byx[k]), min(byx[k]), max(byx[k])))
        # letters: recess present at z=0.3, gone at z=0.8
        a = solid(p, 0.3); b = solid(p, 0.8)
        let = b.difference(a).buffer(0)
        print('  label recess area at z=0.3 vs z=0.8: %.1f mm2' % let.area)
        for z in (0.5, 0.55, 0.65, 0.7):
            print('   z=%.2f solid area %.2f' % (z, solid(p, z).area))
        gs = [g for g in geoms_of(let) if g.area > 0.3]
        for g in gs:
            bb = g.bounds
            print('   letter blob bbox h=%.2f w=%.2f' % (bb[3] - bb[1], bb[2] - bb[0]))
        continue
    zmax = p.bounds[1][2]
    # skirt: section above border top (z=3.0 print pose), straight part of the skirt
    zs = 3.0 + 1.5
    s = solid(p, zs)
    pts = np.vstack([np.array(g.exterior.coords) for g in geoms_of(s)])
    cx0 = p.centroid[0]
    # parabola split into outer (lower y) and inner (upper y) arcs, then circle fit with centre x known
    X = (pts[:, 0] - cx0) ** 2
    co = np.polyfit(X, pts[:, 1], 1)
    res = pts[:, 1] - np.polyval(co, X)
    def fit_cx(q):
        A = np.c_[2 * q[:, 1], np.ones(len(q))]
        bb_ = (q[:, 0] - cx0) ** 2 + q[:, 1] ** 2
        sol = np.linalg.lstsq(A, bb_, rcond=None)[0]
        cy = sol[0]
        r = np.sqrt(sol[1] + cy ** 2)
        return cy, r
    cyo, ro = fit_cx(pts[res < 0])
    cyi, ri = fit_cx(pts[res > 0])
    c = np.array([cx0, cyo])
    print('  skirt section at z=%.1f: R_out %.2f (centre y %.2f)  R_in %.2f (centre y %.2f) thickness %.2f ; height above border top = %.2f (zmax %.2f)'
          % (zs, ro, cyo, ri, cyi, ro - ri, zmax - 3.0, zmax))
    # border / field thickness
    for z in (0.3, 2.3, 2.5, 2.9, 3.05):
        s = solid(p, z)
        print('  z=%.2f solid area %.1f' % (z, s.area))
    # field thickness: smallest z where inner field region is empty. probe point at radius 70 on centreline
    from shapely.geometry import Point
    cl = c[0]
    probe = Point(cl, c[1] - 70.0)
    th = [z for z in np.arange(0.05, 3.2, 0.05) if solid(p, z).contains(probe)]
    # engraving makes probe maybe in letter; use a probe off the letter
    probe2 = Point(cl + 8.0, c[1] - 72.0)
    th2 = [z for z in np.arange(0.05, 3.2, 0.05) if solid(p, z).contains(probe2)]
    print('  field plate thickness at probe off-letter: %.2f..%.2f' % (min(th2), max(th2)) if th2 else '  no field probe')
    # border thickness at r=Ro-3
    pb = Point(cl + 10.0, c[1] - (ro - 3.0) * 0.99)
    thb = [z for z in np.arange(0.05, 3.2, 0.05) if solid(p, z).contains(pb)]
    print('  border probe z range %.2f..%.2f' % (min(thb), max(thb)) if thb else '  border probe empty')
    # letter recess: interior holes in the z=0.3 section (excluding the dimple), gone by z=0.65
    s3 = solid(p, 0.3); s65 = solid(p, 0.65); s55 = solid(p, 0.55)
    for g in geoms_of(s3):
        for i in g.interiors:
            h = Polygon(i)
            bb = h.bounds
            if h.area < 1:
                continue
            still65 = s65.contains(h.representative_point())
            still55 = s55.contains(h.representative_point())
            print('  interior recess z=0.3: bbox %.1f x %.1f (x,y) area %.1f at (%.1f,%.1f); material at z=0.55: %s, at z=0.65: %s'
                  % (bb[2] - bb[0], bb[3] - bb[1], h.area, h.centroid.x, h.centroid.y, still55, still65))
    # dimple on tab: holes (interiors) in the z=0.3 section
    s = solid(p, 0.3)
    hs = [Polygon(i) for g in geoms_of(s) for i in g.interiors]
    for h in hs:
        bb = h.bounds
        if h.area > 20:
            print('  dimple-like recess at z=0.3: bbox %.1f x %.1f (x,y) area %.1f centre (%.1f,%.1f)'
                  % (bb[2] - bb[0], bb[3] - bb[1], h.area, h.centroid.x, h.centroid.y))
    for z in (0.02, 0.1):
        sd = solid(p, z)
        for g in geoms_of(sd):
            for i in g.interiors:
                h = Polygon(i)
                if h.area > 20:
                    bb = h.bounds
                    print('  recess at z=%.2f: bbox %.2f x %.2f area %.1f' % (z, bb[2]-bb[0], bb[3]-bb[1], h.area))
    for z in (0.7, 0.78, 0.85):
        s = solid(p, z)
        n = sum(1 for g in geoms_of(s) for i in g.interiors if Polygon(i).area > 20)
        print('  z=%.2f: dimple-size interior holes %d' % (z, n))
    # tab thickness / footprint check : tab extends full 3.0
    print('  tab/dimple distance from outer arc centre: n/a')
    print('  tab centre x %.2f vs circle centre x %.2f' % (p.centroid[0], c[0]))
    # bed-side rounding presence: area at z=0.02 vs z=0.5
    print('  bed-side rounding: solid area z=0.02 %.1f, z=0.5 %.1f, z=0.95 %.1f' % (solid(p, 0.02).area, solid(p, 0.5).area, solid(p, 0.95).area))
