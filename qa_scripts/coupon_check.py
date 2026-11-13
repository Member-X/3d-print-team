import sys, json, numpy as np, trimesh
m = trimesh.load(sys.argv[1], force='mesh')
print('faces', len(m.faces), 'watertight', m.is_watertight, 'winding', m.is_winding_consistent, 'volume', round(m.volume,1))
print('bounds', m.bounds.round(3).tolist(), 'extents', m.extents.round(3).tolist())
parts = m.split(only_watertight=False)
print('bodies', len(parts))
rows = []
for p in parts:
    b = p.bounds
    rows.append((p.centroid[0], p.centroid[1], p, b))
rows.sort(key=lambda r: (-round(r[1] / 40), r[0]))
for cx, cy, p, b in rows:
    z = p.vertices[:, 2]
    # layer-thickness histogram: z levels with large horizontal face area
    n = p.face_normals
    up = n[:, 2] > 0.99
    dn = n[:, 2] < -0.99
    def lv(mask):
        d = {}
        for a, f in zip(p.area_faces[mask], p.triangles_center[mask][:, 2]):
            d[round(f, 2)] = d.get(round(f, 2), 0) + a
        return {k: round(v, 1) for k, v in sorted(d.items()) if v > 3}
    print('--- body c=(%.1f,%.1f) ext=%s zrange=%.2f..%.2f wt=%s vol=%.0f' % (cx, cy, p.extents.round(1).tolist(), b[0][2], b[1][2], p.is_watertight, p.volume))
    print('  up-facing levels (z:area):', lv(up))
    print('  down-facing levels (z:area):', lv(dn))
    # overhang: face normals pointing down with angle >45 from vertical (nz < -cos45) excluding bed face
    ov = (n[:, 2] < -0.7071) & (p.triangles_center[:, 2] > b[0][2] + 0.05)
    print('  overhang area >45deg above bed: %.1f mm2' % p.area_faces[ov].sum())
    # bed contact area
    bed = dn & (p.triangles_center[:, 2] < b[0][2] + 0.02)
    print('  bed contact area %.1f mm2' % p.area_faces[bed].sum())
# gaps between bodies
bs = [r[3] for r in rows]
mind = 1e9
for i in range(len(bs)):
    for j in range(i + 1, len(bs)):
        dx = max(bs[i][0][0] - bs[j][1][0], bs[j][0][0] - bs[i][1][0], 0)
        dy = max(bs[i][0][1] - bs[j][1][1], bs[j][0][1] - bs[i][1][1], 0)
        d = (dx * dx + dy * dy) ** .5
        mind = min(mind, d)
print('min bbox gap between bodies', round(mind, 2))
