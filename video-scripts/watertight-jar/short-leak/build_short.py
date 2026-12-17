"""Build the jar leak Short (1080x1920, 30 fps) from the real clips + the Ryan voiceover.
Each shot: the landscape clip cropped to 4:5 in the middle, over a blurred, zoomed copy of itself.
Then one pass adds the voiceover, the spoken-word captions (from the .srt) and the big labels."""
import os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(HERE, "..", "Footage")
B = os.path.join(F, "blue-jar"); J = os.path.join(F, "jars-2026-12-03")
TMP = os.path.join(HERE, "build"); os.makedirs(TMP, exist_ok=True)
VO = os.path.join(HERE, "jar-leak-test-short-voiceover.wav")
SRT = os.path.join(HERE, "jar-leak-test-short-voiceover.srt")
OUT = os.path.join(HERE, "jar-leak-test-short.mp4")
FONT = "C\\:/Windows/Fonts/arialbd.ttf"

# (start in the Short, end, source, source in-point, speed) - speed < 1 slows the clip down
SHOTS = [
    (0.0, 5.7, os.path.join(F, "PXL_20261203_205855432.mp4"), 6.5, 1.0),   # cold open: wringing the towel
    (5.7, 7.7, os.path.join(B, "blue-fill-cropped.mp4"), 0.0, 1.0),        # rewind to the fill
    (7.7, 9.9, os.path.join(B, "PXL_20261202_014708470.mp4"), 0.4, 1.0),   # no gasket: flip
    (9.9, 17.5, os.path.join(B, "PXL_20261202_022240043.mp4"), 0.0, 1.0),  # no gasket: lift, soaked
    (17.5, 19.5, os.path.join(B, "blue-fill-cropped.mp4"), 1.8, 1.0),      # the thread
    (19.5, 27.1, os.path.join(J, "PXL_20261203_181923436.mp4"), 4.5, 1.0), # gasket cap off the plate
    (27.1, 28.5, os.path.join(J, "PXL_20261203_182212722.mp4"), 26.5, 1.0),# upside down on the towel
    (28.5, 32.0, os.path.join(J, "PXL_20261203_182341532.mp4"), 0.5, 1.0), # 1-minute lift: dry
    (32.0, 37.0, os.path.join(F, "PXL_20261203_205855432.mp4"), 0.0, 1.0), # 2.5-hour lift: soaked
    (37.0, 45.8, os.path.join(F, "PXL_20261203_213238362.mp4"), 0.0, 1.0), # ring after the test
    (45.8, 52.2, os.path.join(F, "PXL_20261203_213238362.mp4"), 2.0, 0.5), # ring, slowed
    (52.2, 56.6, os.path.join(B, "PXL_20261202_022240043.mp4"), 2.0, 1.0), # test over the sink
    (56.6, 62.0, os.path.join(J, "PXL_20261203_181923436.mp4"), 5.0, 0.5), # end card background
]
LABELS = [  # (start, end, text, size) big label near the top
    (9.9, 17.5, "NO GASKET · 35 MIN", 78),
    (17.5, 19.5, "POSSIBLE LEAK PATH", 78),
    (19.5, 27.1, "TPU RING PRINTED\nINTO THE CAP", 72),
    (28.5, 32.0, "1 MINUTE: DRY", 90),
    (32.0, 37.0, "ABOUT 2.5 HOURS: SOAKED", 66),
    (40.6, 45.8, "NO MARK ON THE RING", 78),
    (45.8, 52.2, "TPU FOR AMS · 68D\nTOO STIFF FOR THIS SEAL?", 70),
    (52.2, 56.6, "TEST FOR HOURS,\nOVER THE SINK", 72),
    (56.6, 62.0, "NEXT: SOFTER TPU", 90),
]

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-1500:]); sys.exit(1)

parts = []
for i, (s, e, src, inp, speed) in enumerate(SHOTS):
    d = e - s; need = d * speed
    out = os.path.join(TMP, f"shot{i:02d}.mp4"); parts.append(out)
    vf = (f"[0:v]setpts=(PTS-STARTPTS)/{speed},fps=30,split[a][b];"
          "[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.15[bg];"
          "[b]crop=ih*4/5:ih,scale=1080:1350[fg];[bg][fg]overlay=0:285,format=yuv420p")
    run(["ffmpeg", "-v", "error", "-y", "-ss", str(inp), "-t", f"{need + 0.2:.3f}", "-i", src,
         "-filter_complex", vf + ",tpad=stop_mode=clone:stop_duration=2", "-t", f"{d:.3f}", "-an",
         "-c:v", "libx264", "-preset", "fast", "-crf", "18", out])
    print("shot", i, f"{d:.1f}s")

lst = os.path.join(TMP, "list.txt")
open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))

# captions: the spoken sentences from the .srt, bottom third
caps = []
for blk in open(SRT, encoding="utf8").read().strip().split("\n\n"):
    ln = blk.splitlines()
    t = re.findall(r"(\d+):(\d+):(\d+),(\d+)", ln[1])
    a, b = [int(h) * 3600 + int(m) * 60 + int(x) + int(ms) / 1000 for h, m, x, ms in t]
    caps.append((a, b, " ".join(ln[2:])))

def wrap(txt, n=30):
    words, lines, cur = txt.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 > n and cur: lines.append(cur); cur = w
        else: cur = (cur + " " + w).strip()
    return "\n".join(lines + [cur])

filters = []
# long sentences: show two lines at a time, each chunk timed by its share of the letters
chunks = []
for a, b, txt in caps:
    lines = wrap(txt).split("\n")
    groups = ["\n".join(lines[i:i + 2]) for i in range(0, len(lines), 2)]
    total = sum(len(g) for g in groups); t = a
    for g in groups:
        d = (b - a) * len(g) / total; chunks.append((t, t + d, g)); t += d
for k, (a, b, txt) in enumerate(chunks):
    p = os.path.join(TMP, f"cap{k:02d}.txt"); open(p, "w", encoding="utf8").write(txt)
    pp = p.replace("\\", "/").replace(":", "\\:")
    filters.append(f"drawtext=fontfile='{FONT}':textfile='{pp}':fontsize=60:fontcolor=white:borderw=5:bordercolor=black:text_align=C"
                   f":line_spacing=6:x=(w-text_w)/2:y=1660-text_h/2:enable='between(t,{a:.2f},{b:.2f})'")
for k, (a, b, txt, size) in enumerate(LABELS):
    p = os.path.join(TMP, f"lab{k:02d}.txt"); open(p, "w", encoding="utf8").write(txt)
    pp = p.replace("\\", "/").replace(":", "\\:")
    filters.append(f"drawtext=fontfile='{FONT}':textfile='{pp}':fontsize={size}:fontcolor=0xFFD23F:borderw=6:bordercolor=black:text_align=C"
                   f":line_spacing=14:x=(w-text_w)/2:y=150:enable='between(t,{a:.2f},{b:.2f})'")
run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-i", VO,
     "-vf", ",".join(filters), "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
     "-c:a", "aac", "-b:a", "192k", "-af", "apad=pad_dur=0.6", "-shortest", "-movflags", "+faststart", OUT])
print("SHORT_OK", OUT)
