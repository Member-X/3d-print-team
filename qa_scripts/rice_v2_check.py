import sys, math, warnings, numpy as np, trimesh
warnings.filterwarnings('ignore')
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union

path = sys.argv[1]
YS = 39.75  # print y = -use y + YS ; print z = 3 - use z
m = trimesh.load(path, force='mesh')
print('== mesh', path)
print('watertight', m.is_watertight, 'winding consistent', m.is_winding_consistent, 'volume mm3 %.1f' % m.volume,
      'faces', len(m.faces), 'bodies', len(m.split(only_watertight=False)))
print('euler', m.euler_number)
print('bbox min', m.bounds[0].round(3), 'max', m.bounds[1].round(3), 'extents', m.extents.round(3))
print('weight PETG 1.27 g/cc solid: %.1f g' % (m.volume / 1000 * 1.27))
for dens, nm in ((1.04, 'PLA-ish'), ):
    pass


def usev(v):
    v = np.array(v, float).copy()
    return np.c_[v[:, 0], YS - v[:, 1], 3.0 - v[:, 2]]


def section_use(zu):
    """cross-section at use-pose z -> shapely geometry in use-pose (x, y)"""
    s = m.section(plane_origin=[0, 0, 3.0 - zu], plane_normal=[0, 0, 1])
    if s is None:
        return None
    s2, T = s.to_planar()
    polys = []
    for q in s2.polygons_full:
        ext = trimesh.transform_points(np.c_[np.array(q.exterior.coords), np.zeros(len(q.exterior.coords))], T)[:, :2]
        ints = []
        for i in q.interiors:
            a = np.array(i.coords)
            ints.append(trimesh.transform_points(np.c_[a, np.zeros(len(a))], T)[:, :2])
        ext = np.c_[ext[:, 0], YS - ext[:, 1]]
        ints = [np.c_[a[:, 0], YS - a[:, 1]] for a in ints]
        polys.append(Polygon(ext, ints))
    return unary_union(polys)


def ray_z(x, yu):
    """vertical ray at use (x, y): list of use-z of surface crossings, sorted high to low"""
    yp = YS - yu
    loc, _, _ = m.ray.intersects_location([[x, yp, -5.0]], [[0, 0, 1]])
    return sorted([3.0 - z for z in loc[:, 2]], reverse=True)


print('\n== skirt (use z = -2.5, section) ')
g = section_use(-2.5)
pts = []
for gg in (g.geoms if hasattr(g, 'geoms') else [g]):
    pts.extend(list(gg.exterior.coords))
    for i in gg.interiors:
        pts.extend(list(i.coords))
pts = np.array(pts)
r = np.hypot(pts[:, 0], pts[:, 1])
# outer radius: max, inner radius: values below 82.5
print('radius max (outer) %.3f ; inner arc min %.3f ; y range %.3f..%.3f ; x range %.2f..%.2f' % (
    r.max(), r[r > 80].min() if (r > 80).any() else -1, pts[:, 1].min(), pts[:, 1].max(), pts[:, 0].min(), pts[:, 0].max()))
# dam is also present at this z (|x|<=~82): isolate skirt points by y>3
sp = pts[pts[:, 1] > 3]
rs = np.hypot(sp[:, 0], sp[:, 1])
print('skirt-only (y>3) radius: min %.3f max %.3f -> thickness %.3f' % (rs.min(), rs.max(), rs.max() - rs.min()))
# radial scan at several angles
for ang in (20, 45, 90, 135, 160):
    a = math.radians(ang)
    zs = []
    d = np.array([math.cos(a), math.sin(a)])
    # ray in section: intersect line with polygon
    from shapely.geometry import LineString
    ln = LineString([(0, 0), (100 * d[0], 100 * d[1])])
    it = g.intersection(ln)
    segs = list(it.geoms) if hasattr(it, 'geoms') else [it]
    print('  angle %3d: solid from r=%s' % (ang, ', '.join('%.3f-%.3f' % (np.hypot(*s.coords[0]), np.hypot(*s.coords[-1])) for s in segs if not s.is_empty and s.length > 0.01)))

print('\n== skirt height / foot (ray at angle 90 -> x=0, y=82.5)')
print('ray z crossings at (0, 82.5):', np.round(ray_z(0, 82.5), 3))
print('skirt/ plate lowest z at (0,82.7) etc:', np.round(ray_z(0, 83.4), 3), np.round(ray_z(0, 81.6), 3))
print('foot bottom by x scan, z min among rays at r=82.5:')
for a in (10, 45, 90, 135, 170):
    x, y = 82.5 * math.cos(math.radians(a)), 82.5 * math.sin(math.radians(a))
    print('  angle', a, np.round(ray_z(x, y), 3))

print('\n== thicknesses (ray crossings, use z)')
for nm, (x, y) in dict(field_centre=(0, 40), field_near_hole_free=(0.1, 20.2), border_arc=(0, 80.5), border_flat=(30, 2.5),
                       border_flat_y4=(30, 4.5), tab_plus=(85, 15), tab_minus=(-85, 15), tab_end_plus=(105, 15),
                       dimple_centre_plus=(92.5, 8), dimple_centre_minus=(-92.5, 8), tab_next_to_dimple=(92.5, 14),
                       hang_hole=(102.5, 8), minus_tab_hang_pos=(-102.5, 8), dam=(0, 1), dam_y2_5=(0, 2.5)).items():
    print('  %-22s (%.1f, %.1f): %s' % (nm, x, y, np.round(ray_z(x, y), 3)))

print('\n== dam: sections at use z = -5.0, -7, -9.9, -3 ')
for zu in (-3.0, -4.0, -5.0, -7.0, -9.9):
    s = section_use(zu)
    if s is None or s.is_empty:
        print('  z', zu, 'empty'); continue
    b = s.bounds
    # dam piece: portion with y<2.1
    d = None
    for gg in (s.geoms if hasattr(s, 'geoms') else [s]):
        pass
    from shapely.geometry import box
    dd = s.intersection(box(-120, -0.01, 120, 2.0))
    bb = dd.bounds
    print('  z %.1f: dam-strip(y<2) x %.2f..%.2f, y %.3f..%.3f, area %.1f' % (zu, bb[0], bb[2], bb[1], bb[3], dd.area))
zmin_use = 3.0 - m.bounds[1][2]
print('  lowest use-z (dam bottom) = %.3f ; highest use-z (plate top) = %.3f' % (zmin_use, 3.0 - m.bounds[0][2]))
# dam thickness at z=-9.9 via rays horizontally in y direction
for xq in (0, 50, 75):
    loc, _, _ = m.ray.intersects_location([[xq, YS - (-1.0), 3.0 + 9.9]], [[0, -1, 0]])
    print('  dam y-crossings at x=%d z=-9.9:' % xq, np.round(sorted([YS - y for y in loc[:, 1]]), 3))

print('\n== holes: sections ')
exp = {0.65: 1.8 + 0.2 * 0.05, 1.5: 1.8 + 0.2 * 0.9, 2.5: 1.8 + 0.2 * 1.9, 2.8: 2.2 + 2 * 0.2, 2.95: 2.2 + 2 * 0.35, 2.99: 2.2 + 2 * 0.39}
for zu in (0.65, 1.5, 2.5, 2.8, 2.95, 2.99):
    s = section_use(zu)
    ints = []
    for gg in (s.geoms if hasattr(s, 'geoms') else [s]):
        for i in gg.interiors:
            ints.append(Polygon(i))
    # hex holes: area small and within field; exclude hang hole and dimple (those are at x>85 or area big)
    hx = [p for p in ints if abs(p.centroid.x) < 76 and p.area < 20]
    areas = np.array([p.area for p in hx])
    af = np.sqrt(areas * 2 / math.sqrt(3))
    print('  z %.2f: interior holes total %d, hex-field holes %d, af mean %.3f min %.3f max %.3f (expected %.3f)' % (
        zu, len(ints), len(hx), af.mean(), af.min(), af.max(), exp[zu]))
    others = [p for p in ints if p not in hx]
    for p in others:
        print('      other opening: centroid (%.1f, %.1f) area %.2f eq-dia %.3f' % (p.centroid.x, p.centroid.y, p.area, 2 * math.sqrt(p.area / math.pi)))

print('\n== hole positions: min distance centre to border/dam/tab-root/hang/dimple, min wall between holes')
s = section_use(1.5)
hx = []
for gg in (s.geoms if hasattr(s, 'geoms') else [s]):
    for i in gg.interiors:
        p = Polygon(i)
        if abs(p.centroid.x) < 76 and p.area < 20:
            hx.append(p)
cs = np.array([[p.centroid.x, p.centroid.y] for p in hx])
print('  hole count', len(hx), ' max r %.2f  min y %.2f' % (np.hypot(cs[:, 0], cs[:, 1]).max(), cs[:, 1].min()))
print('  mouth chamfer check at z=3.0-0.01: ', end='')
s3 = section_use(2.995)
n3 = sum(1 for gg in (s3.geoms if hasattr(s3, 'geoms') else [s3]) for i in gg.interiors if abs(Polygon(i).centroid.x) < 76 and Polygon(i).area < 20)
print(n3, 'holes at mouth; mean af %.3f' % np.mean([math.sqrt(Polygon(i).area * 2 / math.sqrt(3)) for gg in (s3.geoms if hasattr(s3, 'geoms') else [s3]) for i in gg.interiors if abs(Polygon(i).centroid.x) < 76 and Polygon(i).area < 20]))
# min wall between neighbouring holes at mouth
from shapely.strtree import STRtree
polys3 = [Polygon(i) for gg in (s3.geoms if hasattr(s3, 'geoms') else [s3]) for i in gg.interiors if abs(Polygon(i).centroid.x) < 76 and Polygon(i).area < 20]
mind = 1e9
for i, p in enumerate(polys3):
    for q in polys3[i + 1:]:
        if p.centroid.distance(q.centroid) < 6:
            mind = min(mind, p.distance(q))
print('  min wall between hole mouths (at z=2.995): %.3f mm' % mind)
# min distance hole(z=0.65 footprint) to border-step radius 77.5 and flat step y=5
s_b = section_use(0.65)
print('  bottom holes: max centre radius %.2f ; farthest hex vertex radius ~ %.2f' % (np.hypot(cs[:, 0], cs[:, 1]).max(), max(np.hypot(*np.array(p.exterior.coords).T).max() for p in hx)))

print('\n== overhangs (print pose, normals pointing down)')
n = m.face_normals; a = m.area_faces; zc = m.triangles_center[:, 2]
above = zc > 0.01
for thr, lab in ((-0.7071, '>45 deg'), (-0.72, '>44 deg (excl. exact 45)'), (-0.9, '>25 deg from horizontal... near-flat'), (-0.99, 'flat down')):
    sel = (n[:, 2] < thr) & above
    print('  down-facing %s above bed: area %.2f mm2 (%d tris)' % (lab, a[sel].sum(), sel.sum()))
sel = (n[:, 2] < -0.99) & above
if sel.any():
    zs = np.round(zc[sel], 2)
    for zz in np.unique(zs):
        print('     flat-down tris at print z=%.2f use z=%.2f: area %.2f' % (zz, 3 - zz, a[sel][zs == zz].sum()))
sel = (n[:, 2] < -0.7071) & (n[:, 2] >= -0.99) & above
if sel.any():
    zs = np.round(zc[sel], 1)
    for zz in np.unique(zs):
        print('     sloped >45 tris at print z=%.1f: area %.2f' % (zz, a[sel][zs == zz].sum()))
bed = a[(n[:, 2] < -0.99) & (zc < 0.01)].sum()
print('  bed contact area %.1f mm2' % bed)

print('\n== fillet radii checks')
# vertical rays through filleted top outline: z crossing near edges
for nm, (x, y) in dict(tab_end_edge_105=(107.2, 8), flat_edge_top=(0, 0.3), arc_edge=(0, 83.2)).items():
    print('  %s: %s' % (nm, np.round(ray_z(x, y), 3)))
