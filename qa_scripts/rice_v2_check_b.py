"""rice_v2_check_b.py - fixed copy of rice_v2_check.py (the original crashes in ray_z when a probe ray
hits nothing, e.g. a probe that lands inside a hex hole). Changes vs the original are marked 'CHG'.
Run:  python -I rice_v2_check_b.py <path to rice_strainer_v2.stl>
Print pose: print y = -use y + 39.75 ; print z = 3 - use z.
"""
import sys, math, warnings, numpy as np, trimesh
warnings.filterwarnings('ignore')
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union

path = sys.argv[1]
YS = 39.75
m = trimesh.load(path, force='mesh')
print('== mesh', path)
print('watertight', m.is_watertight, 'winding consistent', m.is_winding_consistent, 'volume mm3 %.1f' % m.volume,
      'faces', len(m.faces), 'bodies', len(m.split(only_watertight=False)))
print('euler', m.euler_number, '-> genus (through-holes) if one closed body:', (2 - m.euler_number) // 2,
      '(expect 447 hex + 1 hang hole = 448)')
print('bbox min', m.bounds[0].round(3), 'max', m.bounds[1].round(3), 'extents', m.extents.round(3))
print('weight PETG 1.27 g/cc solid: %.1f g' % (m.volume / 1000 * 1.27))


def section_use(zu):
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
    yp = YS - yu
    loc, _, _ = m.ray.intersects_location([[x, yp, -5.0]], [[0, 0, 1]])
    loc = np.asarray(loc).reshape(-1, 3)          # CHG: empty-hit guard
    return sorted([3.0 - z for z in loc[:, 2]], reverse=True)


def geoms(g):
    return list(g.geoms) if hasattr(g, 'geoms') else [g]


print('\n== skirt (use z = -2.5, section)')
g = section_use(-2.5)
pts = []
for gg in geoms(g):
    pts.extend(list(gg.exterior.coords))
    for i in gg.interiors:
        pts.extend(list(i.coords))
pts = np.array(pts)
r = np.hypot(pts[:, 0], pts[:, 1])
sp = pts[pts[:, 1] > 3]
rs = np.hypot(sp[:, 0], sp[:, 1])
print('radius max (outer) %.3f ; skirt-only (y>3) radius min %.3f max %.3f -> thickness %.3f' % (r.max(), rs.min(), rs.max(), rs.max() - rs.min()))
for ang in (20, 45, 90, 135, 160):
    a = math.radians(ang)
    ln = LineString([(0, 0), (100 * math.cos(a), 100 * math.sin(a))])
    it = g.intersection(ln)
    segs = geoms(it)
    print('  angle %3d: solid from r=%s' % (ang, ', '.join('%.3f-%.3f' % (np.hypot(*s.coords[0]), np.hypot(*s.coords[-1])) for s in segs if not s.is_empty and s.length > 0.01)))

print('\n== skirt foot (ray crossings, use z)')
for a in (10, 45, 90, 135, 170):
    x, y = 82.5 * math.cos(math.radians(a)), 82.5 * math.sin(math.radians(a))
    print('  angle', a, np.round(ray_z(x, y), 3))

print('\n== thicknesses (ray crossings, use z; empty list = probe fell in a hole or off the part)')
probes = dict(field_a=(0.1, 20.2), field_b=(1.0, 30.0), border_arc=(0, 80.5), border_flat=(30, 2.5), border_flat_y4=(30, 4.5),
              tab_plus=(85, 15), tab_minus=(-85, 15), tab_end_plus=(105, 15), dimple_plus=(92.5, 8), dimple_minus=(-92.5, 8),
              tab_next_to_dimple=(92.5, 14), hang_hole_plus=(102.5, 8), minus_tab_at_hang_pos=(-102.5, 8), dam_y1=(0, 1), dam_y2_5=(0, 2.5))
for nm, (x, y) in probes.items():
    print('  %-24s (%.1f, %.1f): %s' % (nm, x, y, np.round(ray_z(x, y), 3)))

print('\n== dam sections (use z). x extent of the dam strip (y<2). KEY TEST: pot ledge solid is at r > R_ledge_in (79.5, +/-1.5) for z < -4.5')
for zu in (-4.0, -4.6, -5.0, -5.5, -6.0, -6.5, -7.0, -9.9):
    s = section_use(zu)
    if s is None or s.is_empty:
        print('  z %.1f empty' % zu); continue
    dd = s.intersection(box(-120, -0.01, 120, 2.0))
    if dd.is_empty:
        print('  z %.1f: no dam' % zu); continue
    bb = dd.bounds
    print('  z %.1f: dam-strip x %.2f..%.2f (half-length %.2f)  -> interferes with ledge solid if half-length > 79.5' % (zu, bb[0], bb[2], max(abs(bb[0]), abs(bb[2]))))
print('  lowest use-z (dam bottom) = %.3f ; highest use-z (plate top) = %.3f' % (3.0 - m.bounds[1][2], 3.0 - m.bounds[0][2]))
for xq in (0, 50, 75):
    loc, _, _ = m.ray.intersects_location([[xq, YS + 1.0, 3.0 + 9.9]], [[0, -1, 0]])   # CHG: guard, start outside the dam face
    loc = np.asarray(loc).reshape(-1, 3)
    print('  dam y-crossings at x=%d z=-9.9:' % xq, np.round(sorted([YS - y for y in loc[:, 1]]), 3))

print('\n== holes: sections')
exp = {0.65: 1.8 + 0.2 * 0.05, 1.5: 1.8 + 0.2 * 0.9, 2.5: 1.8 + 0.2 * 1.9, 2.8: 2.2 + 2 * 0.2, 2.95: 2.2 + 2 * 0.35, 2.99: 2.2 + 2 * 0.39}
for zu in (0.65, 1.5, 2.5, 2.8, 2.95, 2.99):
    s = section_use(zu)
    ints = [Polygon(i) for gg in geoms(s) for i in gg.interiors]
    hx = [p for p in ints if abs(p.centroid.x) < 76 and p.area < 20]
    af = np.sqrt(np.array([p.area for p in hx]) * 2 / math.sqrt(3))
    print('  z %.2f: interior holes %d, hex-field holes %d, af mean %.3f min %.3f max %.3f (expected %.3f)' % (zu, len(ints), len(hx), af.mean(), af.min(), af.max(), exp[zu]))
    for p in ints:
        if p not in hx:
            print('      other opening: centroid (%.1f, %.1f) area %.2f eq-dia %.3f' % (p.centroid.x, p.centroid.y, p.area, 2 * math.sqrt(p.area / math.pi)))

print('\n== hole positions and webs')
s = section_use(1.5)
hx = [Polygon(i) for gg in geoms(s) for i in gg.interiors if abs(Polygon(i).centroid.x) < 76 and Polygon(i).area < 20]
cs = np.array([[p.centroid.x, p.centroid.y] for p in hx])
print('  hole count', len(hx), ' max centre r %.2f  min centre y %.2f' % (np.hypot(cs[:, 0], cs[:, 1]).max(), cs[:, 1].min()))
s3 = section_use(2.995)
polys3 = [Polygon(i) for gg in geoms(s3) for i in gg.interiors if abs(Polygon(i).centroid.x) < 76 and Polygon(i).area < 20]
print('  holes at mouth (z=2.995):', len(polys3), ' mean af %.3f' % np.mean([math.sqrt(p.area * 2 / math.sqrt(3)) for p in polys3]))
mind = 1e9
for i, p in enumerate(polys3):
    for q in polys3[i + 1:]:
        if p.centroid.distance(q.centroid) < 6:
            mind = min(mind, p.distance(q))
print('  min web between hole mouths: %.3f mm' % mind)
mind = 1e9
for i, p in enumerate(hx):
    for q in hx[i + 1:]:
        if p.centroid.distance(q.centroid) < 6:
            mind = min(mind, p.distance(q))
print('  min web between holes at z=1.5: %.3f mm' % mind)
# distance from every hole (mouth) to the border arc ring (r>=77.5), flat border (y<=5), dam, hang hole, dimple
far = max(max(np.hypot(*np.array(p.exterior.coords).T)) for p in polys3)
print('  farthest mouth vertex radius %.2f (border starts r 77.5)' % far)
print('  nearest mouth vertex y %.2f (flat border ends y 5)' % min(np.array(p.exterior.coords)[:, 1].min() for p in polys3))

print('\n== overhangs (print pose)')
n = m.face_normals; a = m.area_faces; zc = m.triangles_center[:, 2]
above = zc > 0.01
for thr, lab in ((-0.7071, '>45 deg'), (-0.72, '>44 deg'), (-0.9, 'steeper than 25 deg from flat'), (-0.99, 'flat down')):
    sel = (n[:, 2] < thr) & above
    print('  down-facing %s above bed: area %.2f mm2 (%d tris)' % (lab, a[sel].sum(), sel.sum()))
sel = (n[:, 2] < -0.99) & above
for zz in np.unique(np.round(zc[sel], 2)):
    print('     flat-down tris at print z=%.2f: area %.2f' % (zz, a[sel][np.round(zc[sel], 2) == zz].sum()))
sel = (n[:, 2] < -0.7071) & (n[:, 2] >= -0.99) & above
for zz in np.unique(np.round(zc[sel], 1)):
    print('     sloped >45 tris at print z=%.1f: area %.2f' % (zz, a[sel][np.round(zc[sel], 1) == zz].sum()))
print('  bed contact area %.1f mm2' % a[(n[:, 2] < -0.99) & (zc < 0.01)].sum())

print('\n== fillet probes')
for nm, (x, y) in dict(tab_end_edge=(107.2, 8), flat_edge_top=(0, 0.3), arc_edge=(0, 83.2)).items():
    print('  %s: %s' % (nm, np.round(ray_z(x, y), 3)))
