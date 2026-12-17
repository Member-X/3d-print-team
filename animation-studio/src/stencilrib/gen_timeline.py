"""Writes timeline.ts for StencilRibLong from the recorded clips (video-scripts/layerling-stencil-bridges-support-rib/footage) and the
held voiceover. Demo clips with <clip>.marks.json are time-warped so each step lands on its words. Reference clips
(Pexels / Wikimedia) are cut to 1920x1080 segments and placed on the phrase they illustrate. Run after recording
or re-voicing."""
import json, os, re, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "layerling-stencil-bridges-support-rib"
PROJ = f"H:/ClaudeStuff/3d-print-team/video-scripts/{SLUG}/"
PUB = "H:/ClaudeStuff/3d-print-team/animation-studio/public/stencilrib/"
REF = PROJ + "footage/reference/"
os.makedirs(PUB + "ref", exist_ok=True)
safe = lambda n: re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
dur = lambda f: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip())
sj = json.load(open(PROJ + f"{SLUG}-voiceover-held.sections.json"))
sj0 = json.load(open(PROJ + f"{SLUG}-voiceover.sections.json"))
secs = [[safe(n), n, s, e] for n, s, e in sj["sections"]]
slot = {k: (secs[i + 1][2] if i + 1 < len(secs) else sj["total"]) - s for i, (k, n, s, e) in enumerate(secs)}

def warp(src, dst, marks, slot):
    """Piecewise speed: each stretch between two narration marks is sped up or slowed so every step lands on its
    words; the clip then ends at the section's length (the last 3.5 s = the result held on screen)."""
    L = dur(src); pts = [(0.0, 0.0)]
    for m in marks:
        a, t = m["actual"], m["target"]
        if a > pts[-1][0] + 0.15 and t > pts[-1][1] + 0.15: pts.append((a, t))
    if L > pts[-1][0] + 0.15 and slot > pts[-1][1] + 0.15: pts.append((L, slot))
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

clips = {}
for f in os.listdir(PROJ + "footage"):
    if not f.endswith(".mp4") or ".failed" in f: continue
    k = safe(f[:-4]); src = PROJ + "footage/" + f; dst = PUB + k + ".mp4"
    mk = PROJ + "footage/" + f[:-4] + ".marks.json"
    if k in slot and os.path.exists(mk):
        s0 = next(x[1] for x in sj0["sections"] if safe(x[0]) == k); ps = sj.get("pauses", [])
        marks = [dict(m, target=m["target"] + sum(p for at, p in ps if s0 < at <= s0 + m["target"] + 1e-6)) for m in json.load(open(mk))["marks"]]
        warp(src, dst, marks, slot[k]); clips[k] = round(dur(dst) - 4.0, 2)
    else:
        shutil.copyfile(src, dst); clips[k] = round(dur(dst), 2)
shutil.copyfile(PROJ + f"{SLUG}-voiceover-held.wav", PUB + "voice.wav")
shutil.copyfile(PROJ + "footage/live/video_2026-12-16_05-35-14.mp4", PUB + "live-hook-print.mp4")  # the real v2 hook print (timelapse, 12.2 s)

_srt = []
for _b in open(PROJ + f"{SLUG}-voiceover-held.srt", encoding="utf8").read().strip().split("\n\n"):
    _L = _b.split("\n"); _g = list(map(int, re.findall(r"[0-9]+", _L[1]))); _srt.append((_g[0]*3600+_g[1]*60+_g[2]+_g[3]/1000, " ".join(_L[2:])))
def at(phrase, after=0.0):
    """Absolute time (s) of the first subtitle line containing phrase, at or after `after`."""
    for t, txt in _srt:
        if phrase.lower() in txt.lower() and t >= after - 0.1: return round(t, 2)
    raise SystemExit(f"phrase not found: {phrase}")
def nxt(t):
    """Start of the subtitle line after the one starting at t."""
    return round(next(s for s, _ in _srt if s > t + 0.05), 2)

T = {  # overlay times (absolute s)
  "title": at("Both of these live"), "secondhalf": at("And in the second half"), "free": at("Layerling is free"),
  "islands": at("People call them islands"), "fonts": at("Stencil fonts get around"),
  "nozzle": at("With a normal point four"), "bedside": at("Lay the stencil bed side down"),
  "flat": at("Print the stencil flat"), "thick": at("For a flat stencil"), "pla": at("PLA is stiff"),
  "paint": at("When you paint"), "spray": at("With spray paint"), "sugar": at("Stencils aren't only for paint"),
  "foodsafe": at("The food-safe video"), "ribintro": at("OK, that's stencils"),
  "fortyfive": at("overhangs drop under"), "slicer": at("You could let the slicer"),
  "fixed": at("Use a fixed layer height"), "range": at("The face has to lean"), "onbed": at("And the part has to sit on the bed"),
  "supportsoff": at("If the rest of the model"), "preview": at("In the slice preview"), "missing": at("If one's missing"),
  "remove": at("When it's done, let it cool"), "petg": at("A tougher filament"), "blade": at("For any nubs"),
  "ribshape": at("One more thing so you"), "payoffq": at("So how does a rib"), "aim": at("The aim is a tilted"), "stencilend": at("And for the stencil, keep"),
  "next": at("Next in the Split and Shape"), "comment": at("What word would you make"), "like": at("If this helped"),
}
REFS = []
lt = {"total": sj["total"], "sections": secs, "clipDur": clips, "refs": REFS, "credit": {}, "t": T}
open(os.path.join(HERE, "timeline.ts"), "w", encoding="utf8").write("// generated by gen_timeline.py\nexport const SR = " + json.dumps(lt, ensure_ascii=False) + " as const;\n")
for k, n, s, e in secs: print(f"{k:32s} slot {slot[k]:6.1f}  clip {clips.get(k, '-')}")
