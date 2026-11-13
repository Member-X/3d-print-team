import sys, numpy as np, trimesh
from shapely.geometry import Polygon
from shapely.ops import unary_union
m = trimesh.load(sys.argv[1], force='mesh')
parts = sorted(m.split(only_watertight=False), key=lambda p: (-round(p.centroid[1] / 40), p.centroid[0]))
names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'S']

def sec(p, z):
    s = p.section(plane_origin=[0, 0, z], plane_normal=[0, 0, 1])
    if s is None:
        return None
    pl, _ = s.to_2D()[0].to_planar() if False else (None, None)
    polys = []
    try:
        s2, T = s.to_planar()
        polys = list(s2.polygons_full)
        # to_planar may translate; keep as is, only used for areas/diameters
    except Exception as e:
        print('section fail', e)
    return polys

# strip
S = parts[-1] if parts[-1].extents[0] > 50 else [p for p in parts if abs(p.extents[0] - 52) < 1][0]
print('STRIP extents', S.extents.round(2))
for z, lab in [(0.05, 'bed layer (outlet side, use-top)'), (0.5, 'mid-outlet'), (1.5, 'mid'), (2.35, 'inlet side (top layer)')]:
    polys = sec(S, z)
    outer = max(polys, key=lambda q: q.area)
    holes = [Polygon(i) for i in outer.interiors]
    ds = sorted(round(2 * (h.area / np.pi) ** .5, 2) for h in holes)
    print(lab, 'z=%.2f' % z, 'n_inner_loops', len(holes), 'equiv dia', ds)
# hole sizes by field at bed (z=0.05) and z=2.35 and minimum web
for z in (0.05, 2.35):
    polys = sec(S, z)
    outer = max(polys, key=lambda q: q.area)
    holes = [Polygon(i) for i in outer.interiors]
    # separate labels (letters have interiors in 4,6,8,0? digits 0,8,6,... small) vs holes by area/position
    big = [h for h in holes if h.area > 1.5]
    small = [h for h in holes if h.area <= 1.5]
    print('z', z, 'loops area>1.5:', len(big), 'small loops (letter counters):', len(small))
    cs = sorted([(round(h.centroid.x, 1), round(h.centroid.y, 1), round(2 * (h.area / np.pi) ** .5, 2)) for h in big])
    print(cs)
    # min web between holes and to edge
    u = unary_union(big)
    d = 1e9
    for i in range(len(big)):
        for j in range(i + 1, len(big)):
            d = min(d, big[i].distance(big[j]))
    edge = min(outer.exterior.distance(h) for h in big)
    print('  min web between holes %.2f mm, min hole-to-outer-edge %.2f mm' % (d, edge))
    # letters: min distance letters/holes to plate edge
    print('  outer polygon bounds', np.round(outer.bounds, 2))
    # label stroke widths: letter region = area at z=0.3 differs; approximated below
# letters: cross-section at z=0.3 minus section at z=0.7 area = letter recess area
for nm, p in zip(names, parts):
    pass
# pieces
for p in parts:
    if abs(p.extents[0] - 52) < 1:
        continue
    zmax = p.bounds[1][1] and p.bounds[1][2]
    # skirt thickness: section 1 mm below skirt tip region (print z = 3.0+1)
    polys = sec(p, 3.6)
    # in print pose z=3.0 is plate underside (use z=0); skirt rises from there
    areas = sorted([q.area for q in polys], reverse=True)
    outer = polys[0]
    w = outer.area / (outer.length / 2)  # crude strip width = area/(len/2)
    print('piece zmax %.1f: section at z=3.6 loops %d area %.1f perimeter %.1f -> skirt width ~ %.2f' % (p.bounds[1][2], len(polys), outer.area, outer.length, 2 * outer.area / outer.length))
    # border/field thickness: area of section at z=2.7 (border + tab + skirt) vs z=2.1
    for z in (0.3, 0.9, 2.1, 2.7, 3.3):
        ps = sec(p, z)
        print('   z=%.1f area %.0f loops %d' % (z, sum(q.area for q in ps), len(ps)))
    break
