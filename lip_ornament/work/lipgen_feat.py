# Exact mechanical features (pegs, sockets, diamond socket/peg) and MANIFOLD booleans.
import bpy, bmesh, math, numpy as np

FIT = dict(  # all clearances ESTIMATED [conv], spec section 5; change here and rebuild
    shell_peg_d=3.0, shell_peg_h=3.0, shell_sock_d=3.30, shell_sock_depth=3.6, shell_peg_chamfer=0.3,
    ins_peg_d=3.0, ins_peg_h=3.0, ins_sock_d=3.10, ins_sock_depth=3.6, ins_peg_chamfer=0.4, ins_sock_chamfer=0.3,
    sock_mouth_chamfer=0.3,
    cap_flats=6.0, cap_sock_flats=6.3, cap_trunc_flat=1.0, cap_peg_len=12.0, cap_sock_depth=13.0,
)

def revolve_y(name, profile, cx, cz, seg=72):
    """profile: list of (r, y) from one axis end to the other (first and last r = 0). Axis along +Y at (cx, cz)."""
    bm = bmesh.new()
    rings = []
    for (r, y) in profile:
        if r <= 1e-9:
            rings.append([bm.verts.new((cx, y, cz))])
        else:
            rings.append([bm.verts.new((cx + r * math.cos(2 * math.pi * i / seg), y, cz + r * math.sin(2 * math.pi * i / seg)))
                          for i in range(seg)])
    for a, b in zip(rings[:-1], rings[1:]):
        if len(a) == 1:
            for i in range(seg): bm.faces.new((a[0], b[(i + 1) % seg], b[i]))
        elif len(b) == 1:
            for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[0]))
        else:
            for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    return me

def peg_profile(r, y0, y1, ch):
    return [(0, y0), (r, y0), (r, y1 - ch), (r - ch, y1), (0, y1)]

def socket_profile(r, y_mouth, depth, ch, direction=+1):
    """Blind hole opening at y_mouth, going 'depth' in +Y (direction=+1) or -Y. Extends 0.3 beyond the mouth."""
    d = direction
    return [(0, y_mouth - d * 0.3), (r + ch + 0.3, y_mouth - d * 0.3), (r + ch, y_mouth), (r, y_mouth + d * ch),
            (r, y_mouth + d * depth), (0, y_mouth + d * depth)]

def diamond_poly(flats, trunc_flat, extra=0.0):
    """Truncated diamond in the XY plane, vertices on +-X, +-Y. Returns CCW polygon (list of (x,y))."""
    h = flats / math.sqrt(2) + extra * math.sqrt(2)     # |x|+|y| <= h
    c = flats / math.sqrt(2) - trunc_flat / 2 + extra    # |x| <= c, |y| <= c (truncation flats)
    e = h - c
    return [(c, -e), (c, e), (e, c), (-e, c), (-c, e), (-c, -e), (-e, -c), (e, -c)]

def prism_z(name, poly, cx, cy, z0, z1):
    bm = bmesh.new()
    lo = [bm.verts.new((cx + x, cy + y, z0)) for x, y in poly]
    hi = [bm.verts.new((cx + x, cy + y, z1)) for x, y in poly]
    n = len(poly)
    bm.faces.new(lo[::-1]); bm.faces.new(hi)
    for i in range(n):
        bm.faces.new((lo[i], lo[(i + 1) % n], hi[(i + 1) % n], hi[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    return me

def join_meshes(name, meshes, coll):
    bm = bmesh.new()
    for me in meshes:
        bm.from_mesh(me)
    out = bpy.data.meshes.new(name); bm.to_mesh(out); bm.free()
    for me in meshes: bpy.data.meshes.remove(me)
    if name in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[name], do_unlink=True)
    ob = bpy.data.objects.new(name, out); coll.objects.link(ob)
    return ob

def boolean(target, cutter, op, new_name, coll, solver='MANIFOLD'):
    """Returns a NEW object = target (op) cutter, evaluated with the given solver. Target is left untouched."""
    md = target.modifiers.new("tmp_bool", 'BOOLEAN')
    md.operation = op; md.solver = solver; md.object = cutter
    dg = bpy.context.evaluated_depsgraph_get()
    ev = target.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev, preserve_all_data_layers=True, depsgraph=dg)
    target.modifiers.remove(md)
    if new_name in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[new_name], do_unlink=True)
    ob = bpy.data.objects.new(new_name, me); coll.objects.link(ob)
    ob.matrix_world = target.matrix_world.copy()
    return ob
