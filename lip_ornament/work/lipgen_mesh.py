# Stage 2 helpers: dense implicit field <-> openvdb <-> Blender mesh.
import numpy as np, openvdb as vdb, bpy, bmesh

def field_to_polys(F, vs, origin, iso=0.0, adapt=0.0):
    """F indexed [ix,iy,iz]; world = origin + idx*vs. Returns points, tris, quads (world)."""
    g = vdb.FloatGrid(background=float(np.abs(F).max() + 1))
    g.copyFromArray(F.astype(np.float32), ijk=(0, 0, 0), tolerance=0)
    g.transform = vdb.createLinearTransform(voxelSize=1.0)
    pts, tris, quads = g.convertToPolygons(isovalue=iso, adaptivity=adapt)
    pts = pts * vs + np.asarray(origin)[None]
    return pts, tris, quads

def make_object(name, pts, tris, quads, coll=None, flip=False):
    me = bpy.data.meshes.new(name)
    faces = [list(f) for f in quads] + [list(f) for f in tris]
    if flip:
        faces = [f[::-1] for f in faces]
    me.from_pydata(pts.tolist(), [], faces)
    me.validate(); me.update()
    if name in bpy.data.objects:
        old = bpy.data.objects[name]; bpy.data.objects.remove(old, do_unlink=True)
    ob = bpy.data.objects.new(name, me)
    (coll or bpy.context.scene.collection).objects.link(ob)
    return ob

def signed_volume(ob):
    bm = bmesh.new(); bm.from_mesh(ob.data); v = bm.calc_volume(signed=True); bm.free(); return v

def fix_orientation(ob):
    if signed_volume(ob) < 0:
        me = ob.data
        bm = bmesh.new(); bm.from_mesh(me)
        for f in bm.faces: f.normal_flip()
        bm.to_mesh(me); bm.free(); me.update()
    return signed_volume(ob)

def mesh_stats(ob):
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.transform(ob.matrix_world)
    nm = sum(1 for e in bm.edges if not e.is_manifold)
    bd = sum(1 for e in bm.edges if e.is_boundary)
    vol = bm.calc_volume(signed=True)
    # connected pieces
    seen = set(); pieces = 0
    for v in bm.verts:
        if v.index in seen: continue
        pieces += 1; stack = [v]; seen.add(v.index)
        while stack:
            x = stack.pop()
            for e in x.link_edges:
                o = e.other_vert(x)
                if o.index not in seen: seen.add(o.index); stack.append(o)
    co = np.array([v.co[:] for v in bm.verts])
    bb = (co.min(0).round(3).tolist(), co.max(0).round(3).tolist()) if len(co) else None
    out = dict(verts=len(bm.verts), faces=len(bm.faces), nonmanifold=nm, boundary=bd, volume=round(vol, 1),
               pieces=pieces, bbox=bb)
    bm.free(); return out

def volume_centroid(ob):
    pts, tri = mesh_arrays(ob)
    a = pts[tri[:, 0]]; b = pts[tri[:, 1]]; c = pts[tri[:, 2]]
    v = np.einsum('ij,ij->i', a, np.cross(b, c)) / 6.0
    V = v.sum()
    cen = ((a + b + c) * v[:, None]).sum(0) / (4.0 * V)
    return float(V), cen

def drop_small_pieces(ob, min_verts=100):
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table()
    seen = set(); kill = []
    for v in bm.verts:
        if v.index in seen: continue
        comp = [v]; seen.add(v.index); i = 0
        while i < len(comp):
            x = comp[i]; i += 1
            for e in x.link_edges:
                o = e.other_vert(x)
                if o.index not in seen: seen.add(o.index); comp.append(o)
        if len(comp) < min_verts: kill.extend(comp)
    n = len(kill)
    if kill: bmesh.ops.delete(bm, geom=kill, context='VERTS')
    bm.to_mesh(ob.data); bm.free(); ob.data.update()
    return n

def mesh_arrays(ob):
    me = ob.data
    pts = np.empty(len(me.vertices) * 3, np.float64); me.vertices.foreach_get('co', pts); pts = pts.reshape(-1, 3)
    M = np.array(ob.matrix_world); pts = pts @ M[:3, :3].T + M[:3, 3]
    me.calc_loop_triangles()
    tri = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('vertices', tri)
    return pts, tri.reshape(-1, 3)

def levelset_dense(ob, vs, origin, shape, half_width_mm=6.0):
    """Exact signed distance (narrow band, clamped to +/-half_width) of a closed mesh on a dense grid."""
    pts, tri = mesh_arrays(ob)
    p_idx = (pts - np.asarray(origin)[None]) / vs
    hw = half_width_mm / vs
    ls = vdb.FloatGrid.createLevelSetFromPolygons(p_idx.astype(np.float32), triangles=tri.astype(np.uint32),
                                                  transform=vdb.createLinearTransform(voxelSize=1.0), halfWidth=hw)
    D = np.zeros(shape, np.float32)
    ls.copyToArray(D, ijk=(0, 0, 0))
    return D * vs   # index units -> mm
