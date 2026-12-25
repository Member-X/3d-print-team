# F1 lily pad + lotus holders. Units are mm. Run headless:
#   blender --background --factory-startup --python build.py
import bpy, bmesh, math, os, json, traceback
from mathutils import Vector
from mathutils.bvhtree import BVHTree

OUT = os.path.dirname(os.path.abspath(__file__))

# Seats (inner size). Tube caps measured 45 mm round; Amber base 61 x 37.
# Lotion base NOT measured yet: assumed the same as Amber.
BOTTLE_SEAT = (65.5, 41.5)
TUBE_SEAT = (47.0, 47.0)
SPACING = 85.0                  # seat centre to seat centre
TRAY_A, TRAY_B = 118.0, 80.0    # tray half-axes
FLOOR, RIM_Z, SEAT_Z = 5.0, 10.0, 11.0
RING_OUT, RING_IN, RING_MID = (93.0, 53.0), (83.0, 43.0), (89.5, 49.5)
RING_Z0, RING_Z1, FIT = 3.5, 7.0, 0.25


def obj_from(name, verts, faces):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    return o


def oval(a, b, n=160, power=2.0, cx=0.0):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        c, s = math.cos(t), math.sin(t)
        pts.append((cx + a * math.copysign(abs(c) ** (2 / power), c),
                    b * math.copysign(abs(s) ** (2 / power), s)))
    return pts


def prism(name, pts, z0, z1):
    n = len(pts)
    v = [(x, y, z0) for x, y in pts] + [(x, y, z1) for x, y in pts]
    f = [list(range(n)), list(range(n, 2 * n))]
    f += [[i, (i + 1) % n, (i + 1) % n + n, i + n] for i in range(n)]
    return obj_from(name, v, f)


def ring(name, outer, inner, z0, z1):
    n = len(outer)
    v = [(x, y, z) for z in (z0, z1) for loop in (outer, inner) for x, y in loop]
    f = []
    for i in range(n):
        j = (i + 1) % n
        ob, ib, ot, it = 0, n, 2 * n, 3 * n
        f += [[ob + i, ob + j, ot + j, ot + i], [ib + i, ib + j, it + j, it + i],
              [ot + i, ot + j, it + j, it + i], [ob + i, ob + j, ib + j, ib + i]]
    return obj_from(name, v, f)


def boolean(base, other, op):
    m = base.modifiers.new("b", "BOOLEAN")
    m.operation, m.object, m.solver = op, other, "MANIFOLD"
    bpy.context.view_layer.objects.active = base
    bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.data.objects.remove(other, do_unlink=True)


def seat_shape(size, cx, grow=0.0):
    power = 2.0 if size[0] == size[1] else 2.6
    return oval(size[0] / 2 + grow, size[1] / 2 + grow, power=power, cx=cx)


def tray(name, size):
    t = prism(name, oval(TRAY_A, TRAY_B), 0, FLOOR)
    boolean(t, ring("rim", oval(TRAY_A, TRAY_B), oval(TRAY_A - 4, TRAY_B - 4), FLOOR - 0.2, RIM_Z), "UNION")
    # leaf veins
    for k in range(11):
        a = math.radians(k * 360 / 11 + 90)
        end = Vector(((TRAY_A - 3) * math.cos(a), (TRAY_B - 3) * math.sin(a)))
        side = Vector((-end.y, end.x)).normalized()
        pts = [tuple(side * 1.4), tuple(end + side * 0.6), tuple(end - side * 0.6), tuple(-side * 1.4)]
        boolean(t, prism("vein", pts, FLOOR - 0.2 - k * 0.003, FLOOR + 0.6 + k * 0.003), "UNION")
    for i, cx in enumerate((-SPACING / 2, SPACING / 2)):
        boolean(t, prism("collar", seat_shape(size, cx, 3.0), FLOOR - 0.3 - i * 0.01, SEAT_Z), "UNION")
    for cx in (-SPACING / 2, SPACING / 2):
        boolean(t, prism("hole", seat_shape(size, cx), FLOOR, 30), "DIFFERENCE")
    groove = ring("groove", oval(RING_OUT[0] + FIT, RING_OUT[1] + FIT),
                  oval(RING_IN[0] - FIT, RING_IN[1] - FIT), RING_Z0, 30)
    boolean(t, groove, "DIFFERENCE")
    return t


def petal(idx, theta, height, half_w, lean, z0, radial):
    a, b = RING_MID[0] + radial, RING_MID[1] + radial
    p = Vector((a * math.cos(theta), b * math.sin(theta), 0))
    n = Vector((math.cos(theta) / a, math.sin(theta) / b, 0)).normalized()
    tan = Vector((-n.y, n.x, 0))
    reach = height * math.tan(math.radians(lean))
    NU, NV = 14, 26
    verts = []
    for side in (1, -1):
        for j in range(NV + 1):
            v = j / NV
            w = max(0.6, half_w * max(0.0, math.sin(math.pi * (0.27 + 0.73 * v))) ** 0.85)
            thick = 2.6 - 1.4 * v
            out = reach * (v - 0.3 * v * v)
            for i in range(NU + 1):
                u = -1 + 2 * i / NU
                cup = -0.22 * w * u * u
                edge = 1 - 0.45 * u * u
                pt = p + tan * (u * w) + n * (out + cup + side * thick * edge / 2)
                verts.append((pt.x, pt.y, z0 + height * v))
    row, half = NU + 1, (NU + 1) * (NV + 1)
    faces = []
    for base in (0, half):
        for j in range(NV):
            for i in range(NU):
                k = base + j * row + i
                faces.append([k, k + 1, k + row + 1, k + row])
    border = [i for i in range(NU + 1)] + [j * row + NU for j in range(1, NV + 1)] \
        + [NV * row + i for i in range(NU - 1, -1, -1)] + [j * row for j in range(NV - 1, 0, -1)]
    for i in range(len(border)):
        q, r = border[i], border[(i + 1) % len(border)]
        faces.append([q, r, r + half, q + half])
    return obj_from("petal%d" % idx, verts, faces)


def arc_angles(count, offset):
    a, b = RING_MID
    ts = [2 * math.pi * i / 2000 for i in range(2001)]
    acc = [0.0]
    for t0, t1 in zip(ts, ts[1:]):
        acc.append(acc[-1] + math.hypot(a * (math.cos(t1) - math.cos(t0)), b * (math.sin(t1) - math.sin(t0))))
    start = acc[1500]  # front centre
    out = []
    for k in range(count):
        s = (start + (k + offset) * acc[-1] / count) % acc[-1]
        out.append(ts[next(i for i, x in enumerate(acc) if x >= s)])
    return out


def lotus():
    r = ring("lotus_ring", oval(*RING_OUT), oval(*RING_IN), RING_Z0, RING_Z1)
    n = 0
    # inner tall layer, then short outer layer staggered between
    for count, offset, scale, lean, radial in ((14, 0.0, 1.0, 22, -0.5), (14, 0.5, 0.6, 36, 1.8)):
        for theta in arc_angles(count, offset):
            backness = (math.sin(theta) + 1) / 2          # 0 front, 1 back
            height = (26 + 46 * backness ** 1.3) * scale
            n += 1
            z0 = RING_Z0 + 0.004 * (n % 7)
            boolean(r, petal(n, theta, height, 18.0, lean, z0, radial), "UNION")
    # keep petal roots inside the ring footprint up to the top of the tray veins, so the ring seats flat
    boolean(r, ring("trim_out", oval(200, 140), oval(*RING_OUT), 0, 5.75), "DIFFERENCE")
    boolean(r, prism("trim_in", oval(*RING_IN), 0, 5.75), "DIFFERENCE")
    return r


def check(o):
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bad = sum(1 for e in bm.edges if not e.is_manifold)
    seen, shells = set(), 0
    for v in bm.verts:
        if v in seen:
            continue
        shells += 1
        stack = [v]
        seen.add(v)
        while stack:
            x = stack.pop()
            for e in x.link_edges:
                y = e.other_vert(x)
                if y not in seen:
                    seen.add(y)
                    stack.append(y)
    vol = bm.calc_volume()
    bm.normal_update()
    total = sum(f.calc_area() for f in bm.faces)
    zmin = min(v.co.z for v in bm.verts)
    steep = sum(f.calc_area() for f in bm.faces
                if f.normal.z < -math.cos(math.radians(40)) and f.calc_center_median().z > zmin + 0.5)
    bm.free()
    d = o.dimensions
    return {"non_manifold_edges": bad, "shells": shells, "size_mm": [round(x, 1) for x in d],
            "volume_cm3": round(vol / 1000, 1), "overhang_over_50deg_pct": round(100 * steep / total, 2)}


def export(o, name):
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.ops.wm.stl_export(filepath=os.path.join(OUT, name + ".stl"), export_selected_objects=True)


def mat(name, rgb, rough=0.55):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    s = m.node_tree.nodes["Principled BSDF"]
    s.inputs["Base Color"].default_value = (*rgb, 1)
    s.inputs["Roughness"].default_value = rough
    m.diffuse_color = (*rgb, 1)
    return m


def paint(o, m):
    o.data.materials.clear()
    o.data.materials.append(m)


def proxy(name, sections, cx, m):
    """Stand-in item: list of (z, width, depth, power)."""
    n = 96
    verts = []
    for z, w, d, pw in sections:
        verts += [(x, y, z) for x, y in oval(w / 2, d / 2, n, pw, cx)]
    faces = [list(range(n)), list(range(len(verts) - n, len(verts)))]
    for s in range(len(sections) - 1):
        for i in range(n):
            a, j = s * n + i, s * n + (i + 1) % n
            faces.append([a, j, j + n, a + n])
    o = obj_from(name, verts, faces)
    paint(o, m)
    return o


def bottle(cx, m, h):
    z = FLOOR
    return proxy("bottle", [(z, 55, 31, 2.6), (z + 2, 60, 36, 2.6), (z + 6, 63.5, 39, 2.6), (z + 12, 65, 40, 2.6),
                            (z + h * .68, 65, 40, 2.6), (z + h * .78, 36, 30, 2), (z + h * .84, 34, 34, 2),
                            (z + h, 37, 37, 2)], cx, m)


def tube(cx, m):
    z = FLOOR
    return proxy("tube", [(z, 43, 43, 2), (z + 2, 45, 45, 2), (z + 26, 46, 46, 2), (z + 28, 49, 46, 2),
                          (z + 110, 62, 36, 2.2), (z + 190, 70, 4, 4)], cx, m)


def tree(o):
    return BVHTree.FromObject(o, bpy.context.evaluated_depsgraph_get())


def look(cam, pos, target):
    cam.location = pos
    cam.rotation_euler = (Vector(target) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    report = {}
    tb = tray("tray_bottles", BOTTLE_SEAT)
    tt = tray("tray_tubes", TUBE_SEAT)
    lr = lotus()
    ft = prism("fit_test", oval(80, 30, power=4, cx=0), 0, 2)
    for i, (size, cx) in enumerate(((BOTTLE_SEAT, -30), (TUBE_SEAT, 42))):
        boolean(ft, prism("c", seat_shape(size, cx, 3.0), 1.8 - i * 0.01, 8), "UNION")
    for size, cx in ((BOTTLE_SEAT, -30), (TUBE_SEAT, 42)):
        boolean(ft, prism("h", seat_shape(size, cx), 2, 30), "DIFFERENCE")
    for o in (tb, tt, lr, ft):
        report[o.name] = check(o)
        export(o, o.name)

    sage, white = mat("sage", (0.25, 0.36, 0.22)), mat("white", (0.85, 0.8, 0.78))
    paint(tb, sage); paint(tt, sage); paint(lr, white); ft.hide_render = True
    black, amber = mat("black", (0.012, 0.012, 0.015), 0.25), mat("amber", (0.75, 0.2, 0.02), 0.25)
    pink, gold = mat("pink", (0.7, 0.35, 0.42), 0.3), mat("gold", (0.6, 0.4, 0.1), 0.3)
    items = {"bottles": [bottle(-SPACING / 2, black, 155), bottle(SPACING / 2, amber, 170)],
             "tubes": [tube(-SPACING / 2, pink), tube(SPACING / 2, gold)]}
    for key, t in (("bottles", tb), ("tubes", tt)):
        lt = tree(lr)
        report["overlap_" + key] = {"items_vs_lotus": sum(len(lt.overlap(tree(i))) for i in items[key])}

    lr2 = lr.copy(); bpy.context.collection.objects.link(lr2)
    for o in [tb, lr] + items["bottles"]:
        o.location.x -= 140
    for o in [tt, lr2] + items["tubes"]:
        o.location.x += 140

    sc = bpy.context.scene
    floor = prism("counter", [(-900, -500), (900, -500), (900, 500), (-900, 500)], -5, -0.05)
    paint(floor, mat("counter", (0.55, 0.52, 0.48), 0.4))
    sc.world = bpy.data.worlds.new("w")
    sc.world.use_nodes = True
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.8, 0.8, 0.85, 1)
    bg.inputs["Strength"].default_value = 0.45
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    sun.data.energy, sun.data.angle = 2.2, 0.2
    sun.rotation_euler = (math.radians(42), math.radians(-30), 0)
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.lens, cam.data.clip_end = 70, 6000
    sc.collection.objects.link(cam)
    sc.camera = cam
    sc.render.engine = "BLENDER_EEVEE"
    sc.render.resolution_x, sc.render.resolution_y = 1600, 900
    for name, pos, target in (("preview_front", (0, -1150, 430), (0, 0, 75)),
                              ("preview_top", (0, -420, 1050), (0, 0, 0))):
        look(cam, pos, target)
        sc.render.filepath = os.path.join(OUT, name + ".png")
        bpy.ops.render.render(write_still=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "bath_holders.blend"))
    return report


try:
    result = main()
except Exception:
    result = {"error": traceback.format_exc()}
with open(os.path.join(OUT, "build_report.json"), "w") as f:
    json.dump(result, f, indent=1)
