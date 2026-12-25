# One tray for all four items, in two layouts. Reuses the shapes in build.py. Units mm. Run headless:
#   blender --background --factory-startup --python build_combined.py
import os, json, math, traceback
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "build.py")).read().split("\ntry:\n    result = main()")[0]
exec(compile(src, os.path.join(HERE, "build.py"), "exec"))

B, T = BOTTLE_SEAT, TUBE_SEAT
LAYOUTS = {
    # tubes front and back (offset sideways so both show), bottles in the middle; back seat on a 40 mm pedestal
    "diamond": dict(tray=(125.0, 114.0), ring_out=(110.0, 92.0), ring_in=(100.0, 82.0), mid=(106.5, 88.5),
                    petals=19, seats=[("b", -66, 0), ("b", 66, 0), ("t", -25, 45, 40), ("t", 12, -45)]),
    # seats are (kind, x, y); tubes are taller, so they go at the back of the two-row layout
    "two_rows": dict(tray=(124.0, 110.0), ring_out=(104.0, 88.0), ring_in=(94.0, 78.0), mid=(100.5, 84.5),
                     petals=18, seats=[("b", -42.5, -30), ("b", 42.5, -30), ("t", -42.5, 33), ("t", 42.5, 33)]),
    "one_row": dict(tray=(210.0, 80.0), ring_out=(185.0, 53.0), ring_in=(175.0, 43.0), mid=(181.5, 49.5),
                    petals=25, seats=[("b", -127.5, 0), ("b", -42.5, 0), ("t", 42.5, 0), ("t", 127.5, 0)]),
}


def seat(name, size, x, y, z0, z1, grow=0.0):
    return prism(name, [(px, py + y) for px, py in seat_shape(size, x, grow)], z0, z1)


def combined_tray(name, c):
    a, b = c["tray"]
    t = prism(name, oval(a, b), 0, FLOOR)
    boolean(t, ring("rim", oval(a, b), oval(a - 4, b - 4), FLOOR - 0.2, RIM_Z), "UNION")
    for i, (k, x, y, *lift) in enumerate(c["seats"]):
        up = lift[0] if lift else 0
        boolean(t, seat("collar", B if k == "b" else T, x, y, FLOOR - 0.3 - i * 0.01, SEAT_Z + up, 3.0), "UNION")
    for k, x, y, *lift in c["seats"]:
        up = lift[0] if lift else 0
        boolean(t, seat("hole", B if k == "b" else T, x, y, FLOOR + up, 80), "DIFFERENCE")
    o, i = c["ring_out"], c["ring_in"]
    boolean(t, ring("groove", oval(o[0] + FIT, o[1] + FIT), oval(i[0] - FIT, i[1] - FIT), RING_Z0, 30), "DIFFERENCE")
    return t


def combined_lotus(c):
    r = ring("lotus", oval(*c["ring_out"]), oval(*c["ring_in"]), RING_Z0, RING_Z1)
    n = 0
    for offset, scale, lean, radial in ((0.0, 1.0, 22, -0.5), (0.5, 0.6, 36, 1.8)):
        for theta in arc_angles(c["petals"], offset):
            backness = (math.sin(theta) + 1) / 2
            n += 1
            boolean(r, petal(n, theta, (26 + 46 * backness ** 1.3) * scale, 18.0, lean,
                             RING_Z0 + 0.004 * (n % 7), radial), "UNION")
    boolean(r, ring("trim_out", oval(300, 200), oval(*c["ring_out"]), 0, 5.75), "DIFFERENCE")
    boolean(r, prism("trim_in", oval(*c["ring_in"]), 0, 5.75), "DIFFERENCE")
    return r


def overlap_mm3(x, y):
    a = x.copy(); a.data = x.data.copy(); bpy.context.collection.objects.link(a)
    b = y.copy(); b.data = y.data.copy(); bpy.context.collection.objects.link(b)
    boolean(a, b, "INTERSECT")
    bm = bmesh.new(); bm.from_mesh(a.data)
    v = abs(bm.calc_volume()) if bm.verts else 0.0
    bm.free(); bpy.data.objects.remove(a, do_unlink=True)
    return round(v, 2)


def run(name, c):
    global RING_MID
    RING_MID = c["mid"]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    t, l = combined_tray(name + "_tray", c), combined_lotus(c)
    rep = {"tray": check(t), "lotus": check(l), "ring_vs_tray_mm3": overlap_mm3(t, l)}
    export(t, name + "_tray"); export(l, name + "_lotus")
    paint(t, mat("sage", (0.25, 0.36, 0.22))); paint(l, mat("white", (0.85, 0.8, 0.78)))
    cols = [mat("black", (0.012, 0.012, 0.015), 0.25), mat("amber", (0.75, 0.2, 0.02), 0.25),
            mat("pink", (0.7, 0.35, 0.42), 0.3), mat("gold", (0.6, 0.4, 0.1), 0.3)]
    items = []
    for i, (k, x, y, *lift) in enumerate(c["seats"]):
        o = bottle(x, cols[i], 155 if i == 0 else 170) if k == "b" else tube(x, cols[i])
        o.location.y = y
        o.location.z = lift[0] if lift else 0
        items.append(o)
    bpy.context.view_layer.update()
    lt = BVHTree.FromObject(l, bpy.context.evaluated_depsgraph_get())
    hits = 0
    for o in items:
        vs = [o.matrix_world @ v.co for v in o.data.vertices]
        hits += len(lt.overlap(BVHTree.FromPolygons(vs, [list(p.vertices) for p in o.data.polygons])))
    rep["items_vs_lotus"] = hits
    bpy.context.view_layer.update()
    for o in items:
        o.data.transform(o.matrix_world); o.matrix_world.identity()
    rep["items_vs_items_mm3"] = sum(overlap_mm3(a, b) for i, a in enumerate(items) for b in items[i + 1:])
    rep["items_vs_tray_mm3"] = [overlap_mm3(t, o) for o in items]

    sc = bpy.context.scene
    floor = prism("counter", [(-900, -500), (900, -500), (900, 500), (-900, 500)], -5, -0.05)
    paint(floor, mat("counter", (0.55, 0.52, 0.48), 0.4))
    sc.world = bpy.data.worlds.new("w"); sc.world.use_nodes = True
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.8, 0.8, 0.85, 1); bg.inputs["Strength"].default_value = 0.45
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    sun.data.energy, sun.data.angle = 2.2, 0.2
    sun.rotation_euler = (math.radians(42), math.radians(-30), 0)
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.lens, cam.data.clip_end = 70, 6000
    sc.collection.objects.link(cam); sc.camera = cam
    sc.render.engine = "BLENDER_EEVEE"
    sc.render.resolution_x, sc.render.resolution_y = 1600, 900
    look(cam, (0, -1150, 560), (0, 0, 100))
    sc.render.filepath = os.path.join(HERE, name + "_preview.png")
    bpy.ops.render.render(write_still=True)
    look(cam, (420, -900, 940), (0, 0, 90))
    sc.render.filepath = os.path.join(HERE, name + "_angle.png")
    bpy.ops.render.render(write_still=True)
    return rep


try:
    result = {n: run(n, c) for n, c in LAYOUTS.items()}
except Exception:
    result = {"error": traceback.format_exc()}
with open(os.path.join(HERE, "combined_report.json"), "w") as f:
    json.dump(result, f, indent=1)
