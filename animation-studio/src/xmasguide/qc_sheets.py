"""QC sheets for XmasGuide: one frame near the end of each beat (all text is in by then) + mid-frames of each Stacks moment.
usage: python qc_sheets.py <render.mp4> <outdir>"""
import json, os, re, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
T = open(os.path.join(here, "timeline_long.ts"), encoding="utf8").read()
SENT = json.loads(re.search(r"SENT: \[number, number\]\[\] = (\[.*?\]);", T).group(1)); DUR = float(re.search(r"DURATION = ([\d.]+)", T).group(1))
X = open(os.path.join(here, "XmasGuide.tsx"), encoding="utf8").read()
beats = [int(m) for m in re.findall(r"^  \[(\d+), \(", X, re.M)]
stacks = [(int(a), float(b), float(c)) for a, b, c in re.findall(r"^  \[(\d+), '\w+', ([\d.]+), '\w+', ([\d.]+)\],", X, re.M)]
starts = [0 if b == 0 else SENT[b][0] - 0.1 for b in beats] + [DUR]
times = [(f"b{b:03d}", starts[k] + 0.95 * (starts[k + 1] - starts[k])) for k, b in enumerate(beats)]
times += [(f"stk{i:03d}_{j}", SENT[i][0] + off + d * j / 4) for i, d, off in stacks for j in (1, 2, 3)]
fr = os.path.join(out, "frames"); os.makedirs(fr, exist_ok=True)
for name, t in times:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", src, "-frames:v", "1", "-vf", "scale=480:-1", os.path.join(fr, f"{name}.png")], check=True)
names = sorted(os.listdir(fr)); n = 0
for g in range(0, len(names), 16):
    grp = names[g:g + 16]; lst = os.path.join(out, f"l{n}.txt")
    open(lst, "w").write("".join(f"file 'frames/{x}'\nduration 1\n" for x in grp))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-i", lst, "-vf", "tile=4x4", "-frames:v", "1", os.path.join(out, f"sheet{n:02d}.jpg")], check=True)
    print(f"sheet{n:02d}", grp[0], "..", grp[-1]); n += 1

