"""Writes timeline.ts for MoldDieLong from the recorded clips (video-scripts/layerling-mold-and-die/footage) and the
held voiceover. Demo clips with <clip>.marks.json are time-warped so each step lands on its words. Reference clips
(Pexels / Wikimedia) are cut to 1920x1080 segments and placed on the phrase they illustrate. Run after recording
or re-voicing."""
import json, os, re, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = "layerling-mold-and-die"
PROJ = f"H:/ClaudeStuff/3d-print-team/video-scripts/{SLUG}/"
PUB = "H:/ClaudeStuff/3d-print-team/animation-studio/public/molddie/"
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

# reference segments: (id, file, start in source, portrait?)
SEG = {
  "resin":    ("pexels-7253483-resin-pour-mixture.mp4", 8.0, False, "Video: Thirdman / Pexels"),
  "candle":   ("pexels-6748984-wax-pour-mold.mp4", 2.4, False, "Video: Vlada Karpovich / Pexels"),
  "concrete": ("pexels-4026127-concrete-cast-object.mp4", 1.0, False, "Video: Sefa Kırlı / Pexels"),
  "scale":    ("pexels-7253364-resin-mixing-stick.mp4", 3.0, True, "Video: Thirdman / Pexels"),
  "gloves":   ("pexels-7253492-resin-pour-mold.mp4", 0.5, True, "Video: Thirdman / Pexels"),
  "slippour": ("pexels-9736345-slip-pour-mold.mp4", 10.0, False, "Video: KoolShooters / Pexels"),
  "slipdrain":("pexels-9736359-slip-drain-excess.mp4", 11.0, False, "Video: KoolShooters / Pexels"),
  "silicone": ("wikimedia-silicone-mold-resin-cast-figure.jpg", 0, None, "Photo: Alessio, CC BY 2.0, via Wikimedia Commons, cropped"),
}
h0 = at("Resin, candles"); h1 = at("One free tool")
cand = at("Making candles"); sil = at("Silicone can, because"); pot = at("Want to cast a concrete")
slip = at("The plaster soaks the water"); glov = at("When you mix resin"); mix = at("Then the panel works out")
REFS = [  # [id, at, dur]
  ["resin", h0, 1.8], ["candle", h0 + 1.8, 1.7], ["concrete", h0 + 3.5, h1 - h0 - 3.5],
  ["scale", mix, nxt(mix) - mix],
  ["gloves", glov, nxt(nxt(glov)) - glov - 0.3],
  ["candle", cand, nxt(cand) - cand],
  ["silicone", sil, nxt(sil) - sil],
  ["concrete", pot, nxt(pot) - pot],
  ["slippour", slip, 2.5], ["slipdrain", slip + 2.5, nxt(slip) - slip - 2.5],
]
need = {}
for rid, t, d in REFS: need[rid] = max(need.get(rid, 0), d + 0.5)
for rid, (fn, s, portrait, _) in SEG.items():
    if rid not in need: continue
    src, dst = REF + fn, PUB + f"ref/{rid}.mp4"
    if portrait is None:   # still photo: fit to width over a blurred copy, slow push in
        vf = ("[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.08[bg];"
              "[0:v]scale=1920:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p,"
              "zoompan=z='min(zoom+0.0007,1.08)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=30[v]")
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-t", f"{need[rid]:.2f}", "-i", src, "-filter_complex", vf, "-map", "[v]", "-t", f"{need[rid]:.2f}"]
    elif portrait:         # tall clip: centered over a blurred, darkened fill
        vf = ("[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=30:3,eq=brightness=-0.1[bg];"
              "[0:v]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,fps=30,format=yuv420p[v]")
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-ss", str(s), "-t", f"{need[rid]:.2f}", "-i", src, "-filter_complex", vf, "-map", "[v]"]
    else:
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-ss", str(s), "-t", f"{need[rid]:.2f}", "-i", src, "-vf", "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30,format=yuv420p"]
    subprocess.run(cmd + ["-an", "-c:v", "libx264", "-crf", "19", dst], check=True)

T = {  # overlay times (absolute s)
  "title": h1, "where": at("It's called Mold and die"), "version": at("version one point two"),
  "seven": at("By the end you'll know"),
  "undercut": at("An undercut is any spot"), "walls": at("at least three walls"),
  "estimates": at("those are estimates"), "volume": at("Some resins list a ratio by volume"),
  "safety": glov, "heatEnd": at("One warning pops up"),
  "pla": at("PLA starts to soften"), "layers": at("every layer line"), "test": at("Test a small patch"),
  "tear": at("Thinner saves silicone"), "cure": at("some printed parts stop silicone", 0) if False else at("Before you pour, seal"),
  "slipShrink": at("Slip starts with the mold"),
  "scrap": at("Test on a scrap"),
  "pick": [at("If it has a flat side"), at("A rigid cast with no big"), at("A candle goes upside down"), at("Lots of detail or undercuts"),
           at("Pots and planters"), at("Pots and planters") + 1.9, at("Pots and planters") + 3.7, at("whichever you pick")],
  "next": at("Next in this series"), "comment": at("What would you cast first"),
  "like": at("If this helped"),
}
lt = {"total": sj["total"], "sections": secs, "clipDur": clips, "refs": REFS,
      "credit": {k: v[3] for k, v in SEG.items()}, "t": T}
open(os.path.join(HERE, "timeline.ts"), "w", encoding="utf8").write("// generated by gen_timeline.py\nexport const MD = " + json.dumps(lt, ensure_ascii=False) + " as const;\n")
for k, n, s, e in secs: print(f"{k:32s} slot {slot[k]:6.1f}  clip {clips.get(k, '-')}")
print("refs", REFS)
