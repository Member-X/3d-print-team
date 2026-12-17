"""Check that each slice really shows its setting, and print the numbers the video quotes."""
import json, math, os, statistics as st
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "paths")
J = lambda n: json.load(open(os.path.join(P, n + ".json")))
def feat(l, name): return l["f"].get(name, [])

# seams: start point of each layer's outer wall loop, as an angle round the cylinder
for job in ["seam_aligned", "seam_back", "seam_nearest", "seam_random", "scarf"]:
    d = J(job); angs = []
    for l in d["layers"][5:95]:
        ow = feat(l, "Outer wall")
        if not ow: continue
        pts = [p for seg in ow for p in seg]; cx = st.mean(p[0] for p in pts); cy = st.mean(p[1] for p in pts)
        s = ow[0][0]; angs.append(round(math.degrees(math.atan2(s[1] - cy, s[0] - cx))))
    print(job, "seam angle spread (stdev deg):", round(st.pstdev(angs)), "first few:", angs[:6])
for job in ["iron_off", "iron_top"]:
    d = J(job); n = sum(len(feat(l, "Ironing")) for l in d["layers"]); print(job, "ironing polylines:", n)
for job in ["top5", "top7"]:
    d = J(job); solid = [i for i, l in enumerate(d["layers"]) if (feat(l, "Internal solid infill") or feat(l, "Top surface")) and i > 10]
    print(job, "solid layers at the top:", len(solid))
for job in ["classic", "arachne"]:
    d = J(job); l = d["layers"][20]; ws = [round(p[2], 2) for f in ("Outer wall", "Inner wall", "Gap infill") for seg in feat(l, f) for p in seg[1:]]
    print(job, "layer 20 line widths:", sorted(set(ws))[:12], "... gap-infill lines:", len(feat(l, "Gap infill")))
for job in ["hole0", "hole1"]:
    d = J(job); l = d["layers"][12]
    rs = [math.hypot(p[0] - c[0], p[1] - c[1]) for c in [(st.mean(p[0] for seg in feat(l, "Outer wall") for p in seg), st.mean(p[1] for seg in feat(l, "Outer wall") for p in seg))] for seg in feat(l, "Outer wall") for p in seg]
    print(job, "smallest wall radius (hole edge, centre of line):", round(min(rs), 3))
for job in ["fuzzy", "seam_aligned"]:
    d = J(job); l = d["layers"][50]; pts = [p for seg in feat(l, "Outer wall") for p in seg]
    cx = st.mean(p[0] for p in pts); cy = st.mean(p[1] for p in pts); rs = [math.hypot(p[0] - cx, p[1] - cy) for p in pts]
    print(job, "outer wall points", len(pts), "radius min/max", round(min(rs), 2), round(max(rs), 2))
for job in ["ef0", "ef15"]:
    d = J(job)
    def span(l): xs = [p[0] for seg in feat(l, "Outer wall") for p in seg]; return round(max(xs) - min(xs), 3)
    print(job, "outer wall width layer1 / layer5:", span(d["layers"][0]), span(d["layers"][4]))
for job in ["bylayer", "byobject"]:
    d = J(job); print(job, "first 10 (layer, object):", d["order"][:10])
