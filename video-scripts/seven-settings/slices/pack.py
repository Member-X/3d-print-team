"""Pack the real slices into animation-studio/src/settings7/slices.json (mm, centred on each part)."""
import json, math, os, statistics as st
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, "paths")
OUT = "H:/ClaudeStuff/3d-print-team/animation-studio/src/settings7/slices.json"
J = lambda n: json.load(open(os.path.join(P, n + ".json")))
R = lambda v: round(v, 2)
def feat(l, n): return l["f"].get(n, [])
def centre(segs):
    xs = [p[0] for s in segs for p in s]; ys = [p[1] for s in segs for p in s]
    return (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
def shift(segs, c, keepw=False):
    return [[[R(p[0] - c[0]), R(p[1] - c[1])] + ([round(p[2], 2)] if keepw else []) for p in s] for s in segs]  # +y = back of the plate; s7kit draws -y so the back is up
data = {}

# 1 seams: per layer, the seam (first point of the outer wall loop) as angle in degrees; plus one top-down loop
for job in ["seam_aligned", "seam_back", "seam_nearest", "seam_random", "scarf"]:
    d = J(job); seams = []
    for l in d["layers"]:
        ow = feat(l, "Outer wall")
        if not ow: continue
        c = centre(ow); s = ow[0][0]; seams.append([R(l["z"]), round(math.degrees(math.atan2(s[1] - c[1], s[0] - c[0])), 1)])
    l = d["layers"][50]; c = centre(feat(l, "Outer wall"))
    data[job] = {"seams": seams, "loop": shift(feat(l, "Outer wall"), c), "inner": shift(feat(l, "Inner wall"), c)}

# 2 ironing: top layer's top surface lines and the ironing pass
d = J("iron_top"); top = [l for l in d["layers"] if feat(l, "Top surface")][-1]; c = (20 + 108, 20 + 108)
c = centre(feat(top, "Outer wall"))
data["iron"] = {"top": shift(feat(top, "Top surface"), c), "iron": shift(feat(top, "Ironing"), c), "wall": shift(feat(top, "Outer wall") + feat(top, "Inner wall"), c)}

# 3 top shell layers: the top 10 layers of the 10% block, features per layer
for job in ["top5", "top7"]:
    d = J(job); L = d["layers"][-10:]; c = centre(feat(L[0], "Outer wall")); rows = []
    for l in L:
        rows.append({k: shift(v, c) for k, v in l["f"].items() if k in ("Sparse infill", "Internal solid infill", "Top surface", "Bridge", "Inner wall", "Outer wall")})
    data[job] = rows

# 4 wall generator: one layer of the ribs with line widths
for job in ["classic", "arachne"]:
    d = J(job); l = d["layers"][20]; c = centre(feat(l, "Outer wall"))
    data[job] = {k: shift(feat(l, k), c, True) for k in ("Outer wall", "Inner wall", "Gap infill")}

# 5 hole compensation: the hole's loops (small bounding box) at mid height
for job in ["hole0", "hole1"]:
    d = J(job); l = d["layers"][12]; c = centre(feat(l, "Outer wall"))  # the square plate is symmetric: its centre is the hole's
    near = lambda s: all(math.hypot(p[0] - c[0], p[1] - c[1]) < 7 for p in s)
    segs = [s for k in ("Outer wall", "Inner wall") for s in feat(l, k) if near(s)]
    outer = [s for s in feat(l, "Outer wall") if near(s)]
    xs = [p[0] for s in outer for p in s]
    data[job] = {"loops": shift(segs, c), "holeLine": R(max(xs) - min(xs))}

# 6 fuzzy skin: outer wall at mid height, fuzzy and plain
for job, key in [("fuzzy", "fuzzy"), ("seam_aligned", "plain")]:
    d = J(job); l = d["layers"][50]; c = centre(feat(l, "Outer wall")); data[key] = shift(feat(l, "Outer wall"), c)

# 7 print sequence: the 4 cubes' first-layer outlines and the (layer, object) order
d = J("bylayer"); l0 = d["layers"][0]; loops = feat(l0, "Outer wall"); ids = [o for z, o in d["order"] if z == 0]
allp = [p for s in loops for p in s]; C0 = ((min(p[0] for p in allp) + max(p[0] for p in allp)) / 2, (min(p[1] for p in allp) + max(p[1] for p in allp)) / 2)
data["cubes"] = {str(i): shift([s], C0)[0] for i, s in zip(ids, loops)}
data["bylayer"] = d["order"]; data["byobject"] = J("byobject")["order"]

# bonus: elephant foot, a corner of layer 1 vs layer 5
for job in ["ef0", "ef15"]:
    d = J(job); c = centre(feat(d["layers"][4], "Outer wall"))
    data[job] = {"l1": shift(feat(d["layers"][0], "Outer wall"), c), "l5": shift(feat(d["layers"][4], "Outer wall"), c)}

os.makedirs(os.path.dirname(OUT), exist_ok=True); json.dump(data, open(OUT, "w"), separators=(",", ":"))
print("wrote", OUT, os.path.getsize(OUT) // 1024, "KB;", "hole lines:", data["hole0"]["holeLine"], data["hole1"]["holeLine"])
