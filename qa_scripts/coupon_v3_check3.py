import sys, warnings, math, numpy as np, trimesh
warnings.filterwarnings('ignore')
from shapely.geometry import Polygon, Point, box
from shapely.ops import unary_union
from shapely import affinity

m = trimesh.load(sys.argv[1], force='mesh')
parts = m.split(only_watertight=False)
parts = sorted(parts, key=lambda p: (-round(p.centroid[1] / 30), p.centroid[0]))
names = list('ABCDEFGHI') + ['STRIP']
# order check: strip is the one with ext 52
order = []
sect = [p for p in parts if abs(p.extents[0] - 52) > 1]
strip = [p for p in parts if abs(p.extents[0] - 52) <= 1][0]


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


# 1. per body stats: bed contact, overhang area (faces with normal pointing down steeper than 45 deg, z>0.01)
print('== per body: bed contact area, down-facing >45deg area above bed, bbox, volume')
for nm, p in zip(names[:9], sect):
    n = p.face_normals
    a = p.area_faces
    zc = p.triangles_center[:, 2]
    bed = a[(n[:, 2] < -0.99) & (zc < 0.01)].sum()
    ov = a[(n[:, 2] < -0.7071) & (zc >= 0.01)].sum()
    print('%s ext %s vol %.0f bed %.0f mm2 overhang(>45) %.1f mm2' % (nm, p.extents.round(2), p.volume, bed, ov))
n = strip.face_normals; a = strip.area_faces; zc = strip.triangles_center[:, 2]
print('STRIP vol %.0f bed %.0f overhang %.1f' % (strip.volume, a[(n[:, 2] < -0.99) & (zc < 0.01)].sum(), a[(n[:, 2] < -0.7071) & (zc >= 0.01)].sum()))

# 2. letters: z=0.3 section interiors that are not dimple. read as seen from below (use-pose top view)
print('== letters')
for nm, p in zip(names[:9], sect):
    s = solid(p, 0.3)
    s_hi = solid(p, 0.9)
    cx = p.centroid[0]
    # letter region = difference between z=0.9 and z=0.3 sections inside the plate, away from dimple
    diff = s_hi.difference(s).buffer(0)
    pieces = [g for g in geoms_of(diff) if g.area > 3]
    # letter has smaller bbox height ~6 ; dimple ~ 7x5.6 at z0.3.  pick by position: the letter is the one with larger y (inner, toward arc centre) in print pose
    # depth: find z where letter area vanishes
    cand = []
    for g in pieces:
        cand.append(g)
    # select letter (centroid with y > p.centroid y? tab points to -y in print pose, so dimple has lowest y)
    cand.sort(key=lambda g: g.centroid.y)
    let = cand[-1] if cand else None
    dim = cand[0] if cand else None
    # depth of letter
    zs = np.arange(0.1, 1.0, 0.05)
    def area_at(z, ref):
        sz = solid(p, z)
        return ref.buffer(0.0).intersection(sz).area
    ref = let.convex_hull
    depth_let = None
    for z in zs:
        full = ref.area - area_at(z, ref)
        # fraction of hull that is air; letter shrinks to zero when z passes the floor
    airs = [(z, ref.difference(solid(p, z)).area) for z in zs]
    # letter floor: z where air area drops to ~0 (hull interior may be air due to concavity; compare to z=0.95)
    base_air = ref.difference(solid(p, 0.95)).area
    fl = [z for z, ar in airs if ar - base_air > 0.5]
    depth_let = max(fl) + 0.025 if fl else 0
    # narrowest stroke: erode the letter region until it vanishes
    let_s = let
    w = None
    for r in np.arange(0.05, 1.5, 0.025):
        if let_s.buffer(-r).is_empty:
            w = 2 * r
            break
    # dimple depth
    air_d = [(z, dim.convex_hull.difference(solid(p, z)).area) for z in np.arange(0.0, 1.2, 0.05)]
    base_d = dim.convex_hull.difference(solid(p, 1.15)).area
    fd = [z for z, ar in air_d if ar - base_d > 0.3]
    depth_d = max(fd) + 0.025 if fd else 0
    bb = let.bounds
    print('%s letter bbox %.2f x %.2f (w x h) depth ~%.2f mm, narrowest stroke (ero) ~%.2f mm; dimple depth ~%.2f surface dia %.1f x %.1f'
          % (nm, bb[2] - bb[0], bb[3] - bb[1], depth_let, w if w else -1, depth_d,
             solid(p, 0.02).difference(solid(p, 0.02)).area,
             0))
    # ASCII render viewed from below: screen right = +x, screen up = -y (print pose)
    res = 0.5
    xs = np.arange(bb[0] - 0.5, bb[2] + 0.5, res)
    ys = np.arange(bb[3] + 0.5, bb[1] - 0.5, -res)  # print y high first -> screen: up is -y, so top row = lowest y... flip below
    rows = []
    for y in np.arange(bb[1] - 0.5, bb[3] + 0.5, res):  # top row = smallest y (screen up = -y)
        rows.append(''.join('#' if let.contains(Point(x, y)) else '.' for x in xs))
    print('\n'.join(rows))
    print()

# 3. fit simulation: can a sector skirt with R_out > R_riser still be placed in the pot?
print('== sector drop-in simulation (foot footprint at z=4.5..)')
for nm, p in zip(names[:9], sect):
    zmid = 3.0 + 0.75
    foot = solid(p, zmid)  # skirt only (z>3 is skirt in print pose)
    # centre of circle for the piece: fit via bounds not needed; test by translation search in annulus
    Rout = {'A': 84, 'B': 85.5, 'C': 87, 'D': 88.5, 'E': 90, 'F': 85.5, 'G': 85.5, 'H': 85.5, 'I': 85.5}[nm]
    # the arc centre in print pose lies at x=p.centroid[0]? use circle fit from earlier: centre x = tab centre x; y found from outer points
    pts = np.array(foot.exterior.coords) if foot.geom_type == 'Polygon' else np.vstack([np.array(g.exterior.coords) for g in geoms_of(foot)])
    cx = (pts[:, 0].min() + pts[:, 0].max()) / 2
    # outer arc centre: y such that all outer points at Rout; take centre y from the max distance fit
    # skirt is concave toward +y (print), so centre is at larger y
    ymax = pts[:, 1].max()
    # points on outer arc satisfy (x-cx)^2+(y-cy)^2=Rout^2 ; end points (min y of outer?) use two extreme x pts
    ends = pts[np.argsort(pts[:, 0])]
    # solve cy from the extreme-x point on the outer arc
    xe = pts[:, 0].max()
    ye = pts[pts[:, 0] > xe - 1e-3][:, 1].min() if False else None
    # simple: cy from the outer vertex with max |x-cx|, choose the lowest-y one
    cand = pts[np.abs(pts[:, 0] - xe) < 0.3]
    ye = cand[:, 1].mean()
    dx = xe - cx
    cy = ye + math.sqrt(max(Rout ** 2 - dx ** 2, 0)) * (1 if True else -1)
    # try both signs, choose that gives centre distance of points to Rout
    best = None
    for sgn in (1, -1):
        c = np.array([cx, ye + sgn * math.sqrt(max(Rout ** 2 - dx ** 2, 0))])
        dist = np.hypot(pts[:, 0] - c[0], pts[:, 1] - c[1])
        err = np.abs(dist.max() - Rout)
        if best is None or err < best[0]:
            best = (err, c)
    c0 = best[1]
    res_line = []
    for Rr in (84, 86, 87, 88.5, 90):
        Rl = Rr - 4.7
        ann = Point(0, 0).buffer(Rr, 128).difference(Point(0, 0).buffer(Rl, 128))
        ok = False
        # place piece so that its arc centre is at (0, -t)... piece arc centre relative to pot centre: pot centre = c0 + (0, off) along axis, and small x offset
        fp = foot
        for ty in np.arange(-12, 12, 0.1):
            pc = np.array([c0[0], c0[1] + ty])  # pot centre location in piece coords
            fa = affinity.translate(fp, -pc[0], -pc[1])
            if ann.contains(fa.buffer(-0.0)):
                ok = True
                break
        res_line.append('R_riser %.1f -> %s' % (Rr, 'FITS (offset %.1f mm along axis)' % ty if ok else 'no fit'))
    print(nm, 'R_out %.1f' % Rout, '; '.join(res_line))
