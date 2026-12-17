"""Real Bambu Studio CLI slices for "The 7 Bambu Studio Settings Worth Changing".
Same setup as the infill video: P2S 0.4, 0.20mm Standard @BBL P2S (flattened), Generic PLA.
Each job slices a small test model with one setting changed, then parses plate_1.gcode into
paths/<job>.json: per layer {z, f: {feature: [[x,y,w],...] polylines}} where w is the line width
worked out from the extrusion (E per mm), plus the order objects were printed in.
Usage: python slice_settings.py [job ...]"""
import json, math, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EXE = r"C:\Program Files\Bambu Studio\bambu-studio.exe"
FIL_AREA = math.pi * (1.75 / 2) ** 2
M = os.path.join(HERE, "models"); os.makedirs(M, exist_ok=True)

def stl(name, tris):
    s = "solid m\n" + "".join("facet normal 0 0 0\nouter loop\n" + "".join(f"vertex {p[0]:.4f} {p[1]:.4f} {p[2]:.4f}\n" for p in t) + "endloop\nendfacet\n" for t in tris)
    open(os.path.join(M, name), "w").write(s + "endsolid m\n"); return os.path.join(M, name)

def prism(poly, z0, z1, holes=()):
    """Extrude a CCW outline (optionally with CW-free hole outlines) between z0 and z1 as triangles."""
    tris = []
    def ring(P, inv):
        for i in range(len(P)):
            a, b = P[i], P[(i + 1) % len(P)]
            q = [(a[0], a[1], z0), (b[0], b[1], z0), (b[0], b[1], z1), (a[0], a[1], z1)]
            if inv: q = q[::-1]
            tris.extend([(q[0], q[1], q[2]), (q[0], q[2], q[3])])
    ring(poly, False)
    for h in holes: ring(h, True)
    if not holes:
        c = (sum(p[0] for p in poly) / len(poly), sum(p[1] for p in poly) / len(poly))
        for i in range(len(poly)):
            a, b = poly[i], poly[(i + 1) % len(poly)]
            tris.append(((c[0], c[1], z1), (a[0], a[1], z1), (b[0], b[1], z1)))
            tris.append(((c[0], c[1], z0), (b[0], b[1], z0), (a[0], a[1], z0)))
    else:  # one round hole in a polygon: fan between outline and hole by angle
        h = holes[0]; n = len(h); cx = sum(p[0] for p in h) / n; cy = sum(p[1] for p in h) / n
        ang = lambda p: math.atan2(p[1] - cy, p[0] - cx)
        outer = sorted(poly, key=ang); inner = sorted(h, key=ang)
        pts = sorted([(ang(p), 0, p) for p in outer] + [(ang(p), 1, p) for p in inner])
        for z, up in ((z1, True), (z0, False)):
            for i in range(len(pts)):
                a, b = pts[i], pts[(i + 1) % len(pts)]
                o = min(outer, key=lambda p: abs((ang(p) - (a[0] + b[0]) / 2 + math.pi) % (2 * math.pi) - math.pi)) if a[1] == b[1] == 1 else None
                ii = min(inner, key=lambda p: abs((ang(p) - (a[0] + b[0]) / 2 + math.pi) % (2 * math.pi) - math.pi)) if a[1] == b[1] == 0 else None
                t = (a[2], b[2], o or ii)
                t3 = tuple((p[0], p[1], z) for p in t)
                tris.append(t3 if up else t3[::-1])
    return tris

def plate_with_hole(half, r, h, n=64):
    """Square plate (2*half across) with a round vertical hole of radius r: the square's edge is sampled at the
    same n angles as the circle (corners fall on multiples of 45 degrees), joined ring to ring."""
    inner, outer = [], []
    for i in range(n):
        a = 2 * math.pi * i / n; c, s = math.cos(a), math.sin(a); k = half / max(abs(c), abs(s))
        inner.append((r * c, r * s)); outer.append((k * c, k * s))
    tris = []
    for i in range(n):
        j = (i + 1) % n; oi, oj, ii, ij = outer[i], outer[j], inner[i], inner[j]
        tris += [((ii[0], ii[1], h), (oi[0], oi[1], h), (oj[0], oj[1], h)), ((ii[0], ii[1], h), (oj[0], oj[1], h), (ij[0], ij[1], h))]
        tris += [((ii[0], ii[1], 0), (oj[0], oj[1], 0), (oi[0], oi[1], 0)), ((ii[0], ii[1], 0), (ij[0], ij[1], 0), (oj[0], oj[1], 0))]
        tris += [((oi[0], oi[1], 0), (oj[0], oj[1], 0), (oj[0], oj[1], h)), ((oi[0], oi[1], 0), (oj[0], oj[1], h), (oi[0], oi[1], h))]
        tris += [((ii[0], ii[1], 0), (ij[0], ij[1], h), (ij[0], ij[1], 0)), ((ii[0], ii[1], 0), (ii[0], ii[1], h), (ij[0], ij[1], h))]
    return tris

def circle(cx, cy, r, n=96): return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]
def rect(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]

def models():
    m = {}
    m["cyl"] = stl("cyl.stl", prism(circle(0, 0, 15), 0, 20))
    m["box"] = stl("box.stl", prism(rect(0, 0, 40, 40), 0, 10))
    m["tall"] = stl("tall.stl", prism(rect(0, 0, 40, 40), 0, 16))
    # thin ribs 0.5 .. 1.6 mm wide, 30 mm long, on a 2 mm base: where Classic and Arachne differ
    t = prism(rect(0, 0, 44, 34), 0, 2)
    for i, w in enumerate([0.5, 0.7, 0.9, 1.1, 1.3, 1.6]):
        x = 3 + i * 7; t += prism(rect(x, 2, x + w, 32), 2, 8)
    m["ribs"] = stl("ribs.stl", t)
    # a 40 x 40 x 5 plate with three vertical round holes (3, 5, 8 mm) and a sideways 5 mm hole is not easy
    # to mesh by hand, so the plate gets one 8 mm hole; the sideways case is a drawing in the video.
    m["hole"] = stl("hole.stl", plate_with_hole(20, 4, 5))
    for i in range(4): m[f"cube{i}"] = stl(f"cube{i}.stl", prism(rect(0, 0, 10, 10), 0, 8))
    return m

def parse(gc):
    layers = []; cur = None; feat = ""; x = y = 0.0; z = 0.2; lh = 0.2; obj = None; order = []
    for ln in open(gc, encoding="utf8", errors="ignore"):
        if ln.startswith("; FEATURE:"): feat = ln.split(":", 1)[1].strip(); continue
        if ln.startswith("; LAYER_HEIGHT:"): lh = float(ln.split(":")[1]); continue
        if ln.startswith("; Z_HEIGHT:"):
            z = float(ln.split(":")[1]); cur = {"z": z, "f": {}}; layers.append(cur); continue
        if ln.startswith("; start printing object") or ln.startswith("; printing object"):
            mm = re.search(r"id:\s*(\d+)", ln); obj = int(mm.group(1)) if mm else obj
            if cur is not None: order.append([len(layers) - 1, obj])
            continue
        if not ln.startswith(("G1", "G0", "G2", "G3")): continue
        g = dict((k, float(v)) for k, v in re.findall(r"([XYE])(-?[\d.]+)", ln.split(";")[0]))
        nx, ny = g.get("X", x), g.get("Y", y); e = g.get("E", 0)
        if cur is not None and e > 0 and ln.startswith("G1") and feat:
            L = math.hypot(nx - x, ny - y)
            w = round(e * FIL_AREA / (L * lh), 3) if L > 1e-6 else 0
            P = cur["f"].setdefault(feat, [])
            if P and P[-1][-1][:2] == [round(x, 3), round(y, 3)]: P[-1].append([round(nx, 3), round(ny, 3), w])
            else: P.append([[round(x, 3), round(y, 3), w], [round(nx, 3), round(ny, 3), w]])
        x, y = nx, ny
    return layers, order

JOBS = {  # job: (model keys, process overrides)
    "seam_aligned": (["cyl"], {"seam_position": "aligned"}),
    "seam_back": (["cyl"], {"seam_position": "back"}),
    "seam_random": (["cyl"], {"seam_position": "random"}),
    "seam_nearest": (["cyl"], {"seam_position": "nearest"}),
    "scarf": (["cyl"], {"seam_slope_type": "external", "override_filament_scarf_seam_setting": "1"}),
    "fuzzy": (["cyl"], {"fuzzy_skin": "external"}),
    "iron_off": (["box"], {}),
    "iron_top": (["box"], {"ironing_type": "top"}),
    "top5": (["tall"], {"sparse_infill_density": "10%"}),
    "top7": (["tall"], {"sparse_infill_density": "10%", "top_shell_layers": "7", "top_shell_thickness": "0"}),
    "classic": (["ribs"], {"wall_generator": "classic"}),
    "arachne": (["ribs"], {"wall_generator": "arachne"}),
    "hole0": (["hole"], {"xy_hole_compensation": "0"}),
    "hole1": (["hole"], {"xy_hole_compensation": "0.1"}),
    "bylayer": (["cube0", "cube1", "cube2", "cube3"], {"print_sequence": "by layer"}),
    "byobject": (["cube0", "cube1", "cube2", "cube3"], {"print_sequence": "by object"}),
    "ef0": (["box"], {"elefant_foot_compensation": "0"}),
    "ef15": (["box"], {"elefant_foot_compensation": "0.15"}),
}

if __name__ == "__main__":
    md = models(); base = json.load(open(os.path.join(HERE, "process.json"), encoding="utf8"))
    os.makedirs(os.path.join(HERE, "paths"), exist_ok=True)
    for job in (sys.argv[1:] or JOBS):
        keys, over = JOBS[job]; d = dict(base); d.update(over)
        pj = os.path.join(HERE, "process_tmp.json"); json.dump(d, open(pj, "w", encoding="utf8"))
        out = os.path.join(HERE, "out", job); os.makedirs(out, exist_ok=True)
        gc = os.path.join(out, "plate_1.gcode")
        if os.path.exists(gc): os.remove(gc)
        r = subprocess.run([EXE, "--arrange", "1", "--slice", "0", "--load-settings", os.path.join(HERE, "machine.json") + ";" + pj,
                            "--load-filaments", os.path.join(HERE, "filament.json"), "--outputdir", out, "--export-3mf", f"{job}.3mf"] + [md[k] for k in keys],
                           capture_output=True)
        if r.returncode != 0 or not os.path.exists(gc): print(f"FAIL {job} exit {r.returncode}", flush=True); continue
        L, order = parse(gc)
        feats = sorted({f for l in L for f in l["f"]})
        json.dump({"job": job, "settings": over, "slicer": "Bambu Studio CLI", "printer": "P2S 0.4, 0.20mm Standard, Generic PLA", "layers": L, "order": order},
                  open(os.path.join(HERE, "paths", f"{job}.json"), "w"))
        print(f"OK {job}: {len(L)} layers, features {feats}, order rows {len(order)}", flush=True)
