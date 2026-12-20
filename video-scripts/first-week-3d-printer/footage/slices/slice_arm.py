"""Real Bambu Studio CLI slices of our own test part for the first-week video: a 12 mm post with an arm sticking out near
the top, so the arm's first layer starts in midair. Sliced twice (supports off / on, P2S 0.4, 0.20 mm Standard, Generic PLA)
and every layer's extrusion paths are written to <name>.json (model paths vs support paths) for Remotion."""
import json, os, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); EXE = r"C:\Program Files\Bambu Studio\bambu-studio.exe"
PROF = "H:/ClaudeStuff/3d-print-team/video-scripts/infill-patterns-truth/slices/"

def boxes_stl(path, boxes):
    s = "solid arm\n"
    for (x0, y0, z0, x1, y1, z1) in boxes:
        v = [(a, b, c) for a in (x0, x1) for b in (y0, y1) for c in (z0, z1)]
        for q in [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]:
            for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3])):
                s += "facet normal 0 0 0\nouter loop\n" + "".join(f"vertex {v[i][0]} {v[i][1]} {v[i][2]}\n" for i in t) + "endloop\nendfacet\n"
    open(path, "w").write(s + "endsolid arm\n")

# one closed solid: post 12x12x30 plus an arm 28 mm long, 8 mm thick, from z=22 to 30 (no overlap, shared face at x=12)
STL = os.path.join(HERE, "test-arm.stl")
boxes_stl(STL, [(0, 0, 0, 12, 12, 30), (12, 0, 22, 40, 12, 30)])

def parse(gc):
    layers = []; cur = None; feat = ""; x = y = 0.0
    for ln in open(gc, encoding="utf8", errors="ignore"):
        if ln.startswith("; FEATURE:"): feat = ln.split(":", 1)[1].strip(); continue
        if ln.startswith("; Z_HEIGHT:"): cur = {"z": float(ln.split(":")[1]), "model": [], "support": []}; layers.append(cur); continue
        if not ln.startswith(("G1", "G0", "G2", "G3")): continue
        m = dict((k, float(v)) for k, v in re.findall(r"([XYE])(-?[\d.]+)", ln.split(";")[0]))
        nx, ny = m.get("X", x), m.get("Y", y)
        if cur is not None and m.get("E", 0) > 0 and ln.startswith("G1") and feat not in ("Prime tower", "Skirt", "Brim", ""):
            key = "support" if "support" in feat.lower() else "model"
            L = cur[key]; a, b = [round(x, 2), round(y, 2)], [round(nx, 2), round(ny, 2)]
            if L and L[-1][-1] == a: L[-1].append(b)
            else: L.append([a, b])
        x, y = nx, ny
    return [l for l in layers if l["model"] or l["support"]]

base = json.load(open(PROF + "process.json", encoding="utf8"))
for name, sup in [("supports-off", "0"), ("supports-on", "1")]:
    d = dict(base); d["enable_support"] = sup; d["support_type"] = "normal(auto)"
    pj = os.path.join(HERE, f"process_{name}.json"); json.dump(d, open(pj, "w", encoding="utf8"))
    out = os.path.join(HERE, "out", name); os.makedirs(out, exist_ok=True)
    r = subprocess.run([EXE, "--arrange", "1", "--slice", "0", "--load-settings", PROF + "machine.json;" + pj, "--load-filaments", PROF + "filament.json",
                        "--outputdir", out, "--export-3mf", f"{name}.3mf", STL], capture_output=True)
    gc = os.path.join(out, "plate_1.gcode")
    if r.returncode != 0 or not os.path.exists(gc): print(f"FAIL {name} exit {r.returncode}"); continue
    L = parse(gc)
    json.dump({"name": name, "slicer": "Bambu Studio CLI", "printer": "P2S 0.4", "layers": L}, open(os.path.join(HERE, f"{name}.json"), "w"))
    print(f"OK {name}: {len(L)} layers, support layers {sum(1 for l in L if l['support'])}", flush=True)
