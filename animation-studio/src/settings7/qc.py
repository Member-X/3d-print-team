"""QC: one frame at 80% of each beat of Settings7.tsx from out/s7-qc.mp4, tiled 4x4 into out/s7qc/sheet_N.png."""
import json, os, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
src = open(os.path.join(HERE, "Settings7.tsx"), encoding="utf8").read()
keys = [int(k) for k in re.findall(r"^\s*\[(\d+),", src, re.M)]
tl = open(os.path.join(HERE, "timeline.ts"), encoding="utf8").read()
sent = json.loads(re.search(r"SENT: \[number, number\]\[\] = (\[.*?\]);", tl).group(1)); dur = float(re.search(r"DURATION = ([\d.]+)", tl).group(1))
starts = [0 if k == 0 else sent[k][0] - 0.1 for k in keys]; ends = starts[1:] + [dur]
out = os.path.join(ROOT, "out", "s7qc"); os.makedirs(out, exist_ok=True)
vid = os.path.join(ROOT, "out", "s7-qc.mp4")
for i, (a, b) in enumerate(zip(starts, ends)):
    t = a + (b - a) * 0.8
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", vid, "-frames:v", "1", "-vf", "scale=480:-1", os.path.join(out, f"{i:03d}.png")])
n = len(keys)
for s in range(0, n, 16):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "1", "-start_number", str(s), "-i", os.path.join(out, "%03d.png"), "-vf", "tile=4x4", "-frames:v", "1", os.path.join(out, f"sheet_{s // 16}.png")])
print(n, "beats,", (n + 15) // 16, "sheets; keys of each sheet:", [keys[s:s + 16][0] for s in range(0, n, 16)])
