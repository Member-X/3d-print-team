"""Writes timeline.ts for BoxDivLong from the recorded clips (video-scripts/shaped-boxes-lids/footage) and the held
voiceover. Demo clips with <clip>.marks.json are time-warped so each step lands on its words. Run after recording or
re-voicing."""
import json, os, re, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "layerling-updates-jan"
PROJ = f"H:/ClaudeStuff/3d-print-team/video-scripts/{SLUG}/"
PUB = "H:/ClaudeStuff/3d-print-team/animation-studio/public/lupjan/"
os.makedirs(PUB, exist_ok=True)
safe = lambda n: re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
dur = lambda f: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip())
sj = json.load(open(PROJ + f"{SLUG}-voiceover-held.sections.json"))
sj0 = json.load(open(PROJ + f"{SLUG}-voiceover.sections.json"))
secs = [[safe(n), n, s, e] for n, s, e in sj["sections"]]
slot = {k: (secs[i + 1][2] if i + 1 < len(secs) else sj["total"]) - s for i, (k, n, s, e) in enumerate(secs)}

def relax(pts, cap=1.9, late=1.2, early=0.8):
    """Let a mark land up to `late` s after (or `early` s before) its words when that keeps a stretch under `cap` x."""
    pts = [list(p) for p in pts]
    for _ in range(3):
        for i in range(1, len(pts)):
            (a0, t0), (a1, t1) = pts[i - 1], pts[i]
            if (a1 - a0) / max(0.05, t1 - t0) <= cap: continue
            need = (a1 - a0) / cap - (t1 - t0)
            if i + 1 < len(pts):  # push this mark later, if the next stretch can take it
                a2, t2 = pts[i + 1]; room = max(0.0, (t2 - t1) - (a2 - a1) / cap)
                d = min(need, late, room); pts[i][1] += d; need -= d
            if need > 0 and i - 1 > 0:  # pull the previous mark earlier
                am, tm = pts[i - 2]; room = max(0.0, (t0 - tm) - (a0 - am) / cap)
                d = min(need, early, room); pts[i - 1][1] -= d
    return [tuple(p) for p in pts]

def warp(src, dst, marks, slot):
    """Piecewise speed: each stretch between two narration marks is sped up or slowed so every step lands on its
    words; the clip then ends at the section's length (the held seconds = the result on screen)."""
    L = dur(src); pts = [(0.0, 0.0)]
    for m in marks:
        a, t = m["actual"], m["target"]
        if a > pts[-1][0] + 0.15 and t > pts[-1][1] + 0.15: pts.append((a, t))
    if L > pts[-1][0] + 0.15 and slot > pts[-1][1] + 0.15: pts.append((L, slot))
    pts = relax(pts)
    parts, labels, out = [], [], 0.0
    for i in range(len(pts) - 1):
        (a0, t0), (a1, t1) = pts[i], pts[i + 1]
        src_len = a1 - a0
        want = t1 - out
        d = min(max(want, src_len / 8.0), src_len * 2.5)
        sp = src_len / d; out += d
        parts.append(f"[0:v]trim=start={a0:.3f}:end={a1:.3f},setpts=(PTS-STARTPTS)/{sp:.4f}[s{i}]"); labels.append(f"[s{i}]")
    fc = ";".join(parts) + ";" + "".join(labels) + f"concat=n={len(labels)}:v=1:a=0,fps=30,tpad=stop_mode=clone:stop_duration=4[v]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-filter_complex", fc, "-map", "[v]", "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", dst], check=True)

clips, speed = {}, {}
for f in os.listdir(PROJ + "footage"):
    if not f.endswith(".mp4") or ".failed" in f: continue
    k = safe(f[:-4]); src = PROJ + "footage/" + f; dst = PUB + k + ".mp4"
    mk = PROJ + "footage/" + f[:-4] + ".marks.json"
    if k in slot and os.path.exists(mk):
        s0 = next(x[1] for x in sj0["sections"] if safe(x[0]) == k); ps = sj.get("pauses", [])
        # marks run ~0.2 s ahead of the .srt, so a pause just before the words still counts
        marks = [dict(m, target=m["target"] + sum(p for at, p in ps if s0 < at <= s0 + m["target"] + 0.35)) for m in json.load(open(mk))["marks"]]
        warp(src, dst, marks, slot[k]); clips[k] = round(dur(dst) - 4.0, 2)
        # fastest stretch, for the review (over ~1.6x reads as rushed)
        pts = relax([(0.0, 0.0)] + [(m["actual"], m["target"]) for m in marks])
        speed[k] = round(max([(b[0] - a[0]) / max(0.05, b[1] - a[1]) for a, b in zip(pts, pts[1:]) if b[1] - a[1] > 0.3] or [1]), 2)
    else:
        shutil.copyfile(src, dst); clips[k] = round(dur(dst), 2)
shutil.copyfile(PROJ + f"{SLUG}-voiceover-held.wav", PUB + "voice.wav")

_srt = []
for _b in open(PROJ + f"{SLUG}-voiceover-held.srt", encoding="utf8").read().strip().split("\n\n"):
    _L = _b.split("\n"); _g = list(map(int, re.findall(r"[0-9]+", _L[1]))); _srt.append((_g[0]*3600+_g[1]*60+_g[2]+_g[3]/1000, " ".join(_L[2:])))
def at(phrase, after=0.0):
    """Absolute time (s) of the first subtitle line containing phrase, at or after `after`."""
    for t, txt in _srt:
        if phrase.lower() in txt.lower() and t >= after - 0.1: return round(t, 2)
    raise SystemExit(f"phrase not found: {phrase}")

T = {  # overlay times (absolute s)
  "free": at("You can make every one"), "c_drawers": at("First come drawers"), "c_roofs": at("Then model house roofs"), "c_end": at("At the end, I'll tell you"),
  "like": at("If this is giving you ideas"), "think": at("Think of it for"), "setting": at("The setting that matters"),
  "fitvid": at("I've got a short video"), "weight": at("The weight pulls"), "has": at("Layerling has them in"), "spacer": at("A spacer near the bottom"), "build": at("You can also build a cleat"),
  "saved": at("Send it to a friend"), "which": at("So which would I try"), "comment": at("Which of these would you make"), "earlier": at("My earlier update video"), "outro": at("If this helped"),
}
lt = {"total": sj["total"], "sections": secs, "clipDur": clips, "t": T}
open(os.path.join(HERE, "timeline.ts"), "w", encoding="utf8").write("// generated by gen_timeline.py\nexport const LJ = " + json.dumps(lt, ensure_ascii=False) + " as const;\n")
for k, n, s, e in secs: print(f"{k:24s} slot {slot[k]:6.1f}  clip {clips.get(k, '-')}  fastest x{speed.get(k, '-')}")
