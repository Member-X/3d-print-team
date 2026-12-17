"""Slice a test dome (30 mm cylinder + hemisphere) and a 40x40x20 block on P2S 0.4, Generic PLA,
0.20mm Standard with ONLY layer_height changed. Prints Bambu's time + filament estimate per height."""
import json, os, re, subprocess, math, sys
HERE = os.path.dirname(os.path.abspath(__file__))
EXE = r"C:\Program Files\Bambu Studio\bambu-studio.exe"


def stl(name, tris):
    s = "solid m\n"
    for t in tris:
        s += "facet normal 0 0 0\nouter loop\n" + "".join(f"vertex {a} {b} {c}\n" for a, b, c in t) + "endloop\nendfacet\n"
    open(os.path.join(HERE, name), "w").write(s + "endsolid m\n")


def dome(R=15, H=15, n=96, m=48):
    def P(th, z, r):
        return (round(r * math.cos(th), 4), round(r * math.sin(th), 4), round(z, 4))
    rings = [(0, R), (H, R)] + [(H + R * math.sin(math.pi / 2 * k / m), R * math.cos(math.pi / 2 * k / m)) for k in range(1, m + 1)]
    T = []
    for i in range(n):
        a, b = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n
        T.append((P(0, 0, 0), P(b, 0, R), P(a, 0, R)))
        for (z0, r0), (z1, r1) in zip(rings, rings[1:]):
            p00, p01, p10, p11 = P(a, z0, r0), P(b, z0, r0), P(a, z1, r1), P(b, z1, r1)
            if r1 > 1e-6:
                T.append((p00, p01, p11))
                T.append((p00, p11, p10))
            else:
                T.append((p00, p01, (0, 0, round(z1, 4))))
    return T


def box(x, y, z):
    v = [(a, b, c) for a in (0, x) for b in (0, y) for c in (0, z)]
    T = []
    for q in [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]:
        T += [tuple(v[i] for i in (q[0], q[1], q[2])), tuple(v[i] for i in (q[0], q[2], q[3]))]
    return T


stl("dome.stl", dome())
stl("block.stl", box(40, 40, 20))
base = json.load(open(os.path.join(HERE, "process.json"), encoding="utf8"))
res = []
for model in sys.argv[1:] or ["dome", "block"]:
    for lh in ["0.08", "0.12", "0.16", "0.2", "0.24", "0.28"]:
        d = dict(base)
        d["layer_height"] = lh
        pj = os.path.join(HERE, "process_tmp.json")
        json.dump(d, open(pj, "w", encoding="utf8"))
        out = os.path.join(HERE, "out", f"{model}_{lh}")
        os.makedirs(out, exist_ok=True)
        r = subprocess.run([EXE, "--arrange", "1", "--slice", "0", "--load-settings",
                            os.path.join(HERE, "machine.json") + ";" + pj, "--load-filaments",
                            os.path.join(HERE, "filament.json"), "--outputdir", out, "--export-3mf",
                            f"{model}.3mf", os.path.join(HERE, f"{model}.stl")], capture_output=True)
        gc = os.path.join(out, "plate_1.gcode")
        if r.returncode or not os.path.exists(gc):
            print("FAIL", model, lh, r.returncode)
            continue
        txt = open(gc, encoding="utf8", errors="ignore").read()
        t = re.search(r"total estimated time: ([^;\n]+)", txt) or re.search(r"model printing time: ([^;\n]+)", txt)
        g = re.search(r"total filament weight \[g\] : ([\d.]+)", txt)
        nl = len(re.findall(r"^; Z_HEIGHT:", txt, re.M))
        row = {"model": model, "layer": lh, "time": t.group(1).strip() if t else None,
               "grams": g.group(1) if g else None, "layers": nl}
        res.append(row)
        print(row, flush=True)
json.dump(res, open(os.path.join(HERE, "times.json"), "w"), indent=1)
