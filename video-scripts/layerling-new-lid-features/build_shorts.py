"""Build the three lid Shorts (1080x1920) from the Long's real Layerling clips + each Short's voiceover.
Each shot: a 4:5 crop of the 16:9 clip (cx = crop's left edge, 1920-wide source) over a blurred copy, spoken captions
from the .srt in two-line chunks, a yellow label, and an end card. python build_shorts.py [hook|draw|hinge]"""
import os, re, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); F = os.path.join(D, "footage")
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
J = {
 "hook": ("short", "newlids-hook-clasp-short", "Hook_Clasp_Short", [
   ("HOOK CLASPS.mp4", 0.5, 24, 380, "HOOK CLASP"), ("LINEUP.mp4", 22, 99, 520, "")]),
 "draw": ("short2-draw-latch", "newlids-draw-latch-short", "Draw_Latch_Short", [
   ("DRAW LATCHES.mp4", 0.5, 6, 380, "DRAW LATCH"), ("DRAW LATCHES.mp4", 6.5, 34, 380, "OVER CENTRE = STAYS SHUT"), ("LINEUP.mp4", 30, 99, 520, "")]),
 "hinge": ("short3-snap-hinge", "newlids-snap-hinge-short", "Snap_In_Hinge_Short", [
   ("A HINGE THAT CLICKS ON.mp4", 0.5, 40, 420, "SNAP-IN HINGE"), ("LINEUP.mp4", 5, 99, 520, "")]),
}
def run(c):
    r = subprocess.run(c, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-1200:]); sys.exit(1)
def esc(p): return p.replace("\\", "/").replace(":", "\\:")
def wrap(t, n=30):
    out, cur = [], ""
    for w in t.split():
        if len(cur) + len(w) + 1 > n and cur: out.append(cur); cur = w
        else: cur = (cur + " " + w).strip()
    return out + [cur]
for key in (sys.argv[1:] or J):
    sub, base, outname, shots = J[key]; P = os.path.join(D, sub); T = os.path.join(P, "build"); os.makedirs(T, exist_ok=True)
    vo = os.path.join(P, base + "-voiceover.wav")
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", vo], capture_output=True, text=True).stdout) + 0.8
    parts, t, labels = [], 0.0, []
    for i, (src, a, d, cx, lab) in enumerate(shots):
        d = min(d, dur - t)
        if d <= 0.05: break
        o = os.path.join(T, f"s{i}.mp4"); parts.append(o)
        vf = (f"[0:v]fps=30,split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12[bg];"
              f"[b]crop=864:1080:{cx}:0,scale=1080:1350[fg];[bg][fg]overlay=0:285,format=yuv420p,tpad=stop_mode=clone:stop_duration=60")
        run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-i", os.path.join(F, src), "-filter_complex", vf, "-t", f"{d:.3f}", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "19", o])
        if lab: labels.append((t, t + d, lab))
        t += d
    open(os.path.join(T, "list.txt"), "w").write("".join(f"file '{p}'\n" for p in parts))
    caps = []
    for blk in open(os.path.join(P, base + "-voiceover.srt"), encoding="utf8").read().strip().split("\n\n"):
        L = blk.splitlines(); g = [int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
        lines = wrap(" ".join(L[2:])); groups = ["\n".join(lines[k:k + 2]) for k in range(0, len(lines), 2)]; tot = sum(len(x) for x in groups); s0 = g[0]
        for gr in groups: e = s0 + (g[1] - g[0]) * len(gr) / tot; caps.append((s0, e, gr)); s0 = e
    filt = []
    for k, (a, b, txt) in enumerate(caps):
        p = os.path.join(T, f"c{k}.txt"); open(p, "w", encoding="utf8").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':fontsize=58:fontcolor=white:borderw=5:bordercolor=black:text_align=C:line_spacing=6:x=(w-text_w)/2:y=1700-text_h/2:enable='between(t,{a:.2f},{b:.2f})'")
    labels.append((dur - 4.5, dur, "FULL VIDEO ON THE CHANNEL\nLIKE · SHARE · SUBSCRIBE"))
    for k, (a, b, txt) in enumerate(labels):
        p = os.path.join(T, f"l{k}.txt"); open(p, "w", encoding="utf8").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':fontsize=70:fontcolor=0xFFD23F:borderw=6:bordercolor=black:text_align=C:line_spacing=12:x=(w-text_w)/2:y=140:enable='between(t,{a:.2f},{b:.2f})'")
    out = os.path.join(P, outname + ".mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(T, "list.txt"), "-i", vo, "-vf", ",".join(filt), "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-af", "apad,loudnorm=I=-14:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.2f}", "-movflags", "+faststart", out])
    run(["ffmpeg", "-v", "error", "-y", "-ss", "2.0", "-i", out, "-frames:v", "1", "-q:v", "2", os.path.join(P, outname.replace("_Short", "_Short_Cover") + ".jpg")])
    print("SHORT_OK", out, f"{dur:.1f}s")
