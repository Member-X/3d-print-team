"""Build the three joining-parts Shorts (1080x1920) from the Long's narration-synced clips (animation-studio/public/joinparts)
and each Short's own voiceover. A shot starts at a sentence in the Short (phrase) and plays the Long's clip from the moment that
showed the same step (a phrase in the Long's held .srt, plus an offset). Crop: AUTO centres the 4:5 window on the part
(objbox.py), PANEL shows the right-hand settings panel. python build_shorts.py [dovetail|threads|lip]"""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/joinparts"))
OBJBOX = os.path.abspath(os.path.join(D, "../../layerling-recorder/objbox.py"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
def safe(n): return re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
def srt(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.splitlines(); g = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
        out.append((g[0], g[1], " ".join(L[2:])))
    return out
LONG = srt(os.path.join(D, "joining-printed-parts-voiceover-held.srt"))
SEC = {safe(n): s for n, s, *_ in json.load(open(os.path.join(D, "joining-printed-parts-voiceover-held.sections.json")))["sections"]}
def at(sec, phrase, off=0.0, lead=0.4):
    for a, b, t in LONG:
        if a >= SEC[sec] - 0.1 and phrase.lower() in t.lower():
            i = t.lower().index(phrase.lower()); return max(0, a + (b - a) * i / max(1, len(t)) - SEC[sec] - lead + off)
    raise SystemExit(f"phrase not in the Long: {sec} / {phrase}")
def sat(P, base, phrase):
    for a, b, t in srt(os.path.join(P, base + "-voiceover.srt")):
        if t.lower().startswith(phrase.lower()): return max(0.0, a - 0.15)
    raise SystemExit(f"phrase not in the Short: {base} / {phrase}")
AUTO, PANEL = -1, 1056
def autocx(src, t):
    f = os.path.join(D, "_bx.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", os.path.join(PUB, src + ".mp4"), "-frames:v", "1", f])
    bb = json.loads(subprocess.run(["python", OBJBOX, f, "80", "130", "1440", "1020"], capture_output=True, text=True).stdout.strip() or "null")
    return 528 if not bb else int(min(1056, max(0, (bb[0] + bb[2]) / 2 - 432)))
H, DV, LP, TH = "HOOK", "DOVETAIL", "A_LIP_FOR_HOLLOW_PARTS", "PRINTED_THREADS"
# (Short phrase or seconds, clip, start in the clip (section, Long phrase, offset), crop, label)
J = {
 "dovetail": ("short", "jp-dovetail-short", "Dovetail_Short", [
   (0.0, H, (H, "So this desk organizer"), AUTO, "300 mm PART · 256 mm BED"),
   ("A quick split", H, (H, "A couple of clicks"), AUTO, ""),
   ("In Layerling, select", DV, (DV, "Same split", -1.0), PANEL, ""),
   ("A tongue", DV, (DV, "A tongue"), AUTO, ""),
   ("The arrows", DV, (DV, "The arrows"), AUTO, ""),
   ("Once it's in", DV, (DV, "Once it's in"), AUTO, "CAN'T PULL STRAIGHT APART"),
   ("It starts at six", DV, (DV, "Width is six"), PANEL, "WIDTH 6 · DEPTH 4 · 15°"),
   ("Leave Automatic", DV, (DV, "For printing"), PANEL, "AUTOMATIC DIRECTION"),
   ("It can still slide", DV, (DV, "Then the tongue runs up"), AUTO, "ADD A DROP OF GLUE"),
   ("The full video", H, (H, "A couple of clicks", 2.0), AUTO, "")]),
 "threads": ("short2-threads", "jp-threads-short", "Printed_Screw_Short", [
   (0.0, TH, (TH, "Now, a screw printed standing up"), AUTO, "LAYERS ACROSS THE SCREW"),
   ("In Layerling, this M12", TH, (TH, "Here's an M12"), AUTO, ""),
   ("A new nut starts", TH, (TH, "A new nut starts"), PANEL, "START: 0.4 · 0"),
   ("Layerling's guide", TH, (TH, "Layerling's guide"), PANEL, "TRY 0.2–0.3 · 0.2"),
   ("Then print a short test", TH, (TH, "Print a short test"), AUTO, "PRINT A TEST PAIR"),
   ("Now select the bolt", TH, (TH, "Select the screw"), AUTO, ""),
   ("It cuts the screw", TH, (TH, "It cuts the screw"), AUTO, ""),
   ("The layers run along", TH, (TH, "That way the layers"), AUTO, "LAYERS ALONG THE SCREW"),
   ("Centering pins", TH, (TH, "Centering pins"), AUTO, "CENTERING PINS"),
   ("The full video", TH, (TH, "Centering pins", 3.0), AUTO, "")]),
 "lip": ("short3-lip", "jp-lip-short", "Hollow_Part_Lip_Short", [
   (0.0, LP, (LP, "So what about something hollow"), AUTO, "300 mm · HOLLOW"),
   ("In Layerling, select it", LP, (LP, "It's three hundred"), AUTO, ""),
   ("Then set Connectors", LP, (LP, "For that, there's Lip"), PANEL, "CONNECTORS: LIP"),
   ("It turns the inner", LP, (LP, "It turns the inner"), AUTO, ""),
   ("You just push", LP, (LP, "You just push", 10.5), AUTO, "THE LIP RING"),
   ("The wall needs", LP, (LP, "The wall does need"), AUTO, "WALL ≥ 1.8 mm"),
   ("If it's too thin", LP, (LP, "If it's too thin"), AUTO, ""),
   ("A lip lines things up", LP, (LP, "A lip lines things up"), AUTO, "HAS TO STAY? GLUE IT"),
   ("The full video", LP, (LP, "You just push", 10.5), AUTO, "")]),
}
def run(c):
    r = subprocess.run(c, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-1500:]); sys.exit(1)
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
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", vo], capture_output=True, text=True).stdout) + 1.0
    parts, labels = [], []
    shots = [(sat(P, base, s0) if isinstance(s0, str) else s0, sc, a, cx, lab) for s0, sc, a, cx, lab in shots]
    for i, (t0, src, a, cx, lab) in enumerate(shots):
        t1 = shots[i + 1][0] if i + 1 < len(shots) else dur; d = t1 - t0
        if isinstance(a, tuple): a = at(a[0], a[1], *(a[2:] or ()))
        if cx == AUTO: cx = autocx(src, a + min(1.0, d / 2))
        o = os.path.join(T, f"s{i}.mp4"); parts.append(o)
        if src == "PHOTO":
            img = os.path.join(D, "assets", "tools-on-letter.jpg"); n = int(d * 30)
            vf = (f"[0:v]scale=1080:-2,split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12[bg];"
                  f"[b]zoompan=z='1+0.10*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1080x814:fps=30[fg];[bg][fg]overlay=0:553,format=yuv420p")
            run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", img, "-filter_complex", vf, "-t", f"{d:.3f}", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "19", o])
        else:
            vf = (f"[0:v]fps=30,split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12[bg];"
                  f"[b]crop=864:1080:{cx}:0,scale=1080:1350[fg];[bg][fg]overlay=0:285,format=yuv420p,tpad=stop_mode=clone:stop_duration=60")
            run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.2f}", "-i", os.path.join(PUB, src + ".mp4"), "-filter_complex", vf, "-t", f"{d:.3f}", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "19", o])
        if lab: labels.append((t0, t1, lab))
    open(os.path.join(T, "list.txt"), "w").write("".join(f"file '{p}'\n" for p in parts))
    caps = []
    for g0, g1, text in srt(os.path.join(P, base + "-voiceover.srt")):
        lines = wrap(text); groups = ["\n".join(lines[k:k + 2]) for k in range(0, len(lines), 2)]; tot = sum(len(x) for x in groups); s0 = g0
        for gr in groups: e = s0 + (g1 - g0) * len(gr) / tot; caps.append((s0, e, gr)); s0 = e
    filt = []
    for k, (a, b, txt) in enumerate(caps):
        p = os.path.join(T, f"c{k}.txt"); open(p, "w", encoding="utf8").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':fontsize=58:fontcolor=white:borderw=5:bordercolor=black:text_align=C:line_spacing=6:x=(w-text_w)/2:y=1700-text_h/2:enable='between(t,{a:.2f},{b:.2f})'")
    labels.append((dur - 4.0, dur, "FULL VIDEO ON THE CHANNEL"))
    for k, (a, b, txt) in enumerate(labels):
        p = os.path.join(T, f"l{k}.txt"); open(p, "w", encoding="utf8").write("\n".join(wrap(txt, 28)))
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':fontsize=62:fontcolor=0xFFD23F:borderw=6:bordercolor=black:text_align=C:line_spacing=12:x=(w-text_w)/2:y=70:enable='between(t,{a:.2f},{b:.2f})'")
    out = os.path.join(P, outname + ".mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(T, "list.txt"), "-i", vo, "-vf", ",".join(filt), "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-af", "apad,loudnorm=I=-14:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.2f}", "-movflags", "+faststart", out])
    run(["ffmpeg", "-v", "error", "-y", "-ss", "1.5", "-i", out, "-frames:v", "1", "-q:v", "2", os.path.join(P, outname + "_Cover.jpg")])
    print("SHORT_OK", out, f"{dur:.1f}s")
