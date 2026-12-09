"""Build the three stacking-box Shorts (1080x1920) from the Long's narration-synced clips (animation-studio/public/stackbox)
and each Short's own voiceover. A shot starts at its sentence in the Short and plays the Long's clip from the moment that
showed the same step (a phrase in the Long's held .srt). 4:5 crop (cx = crop's left edge on the 1920-wide clip) over a blurred
copy, spoken captions in two-line chunks, a yellow label, end card. python build_shorts.py [foot|dividers|clips]"""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/stackbox"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
def safe(n): return re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
def srt(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.splitlines(); g = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
        out.append((g[0], g[1], " ".join(L[2:])))
    return out
LONG = srt(os.path.join(D, "stacking-box-tutorial-voiceover-held.srt"))
SEC = {safe(n): s for n, s, *_ in json.load(open(os.path.join(D, "stacking-box-tutorial-voiceover-held.sections.json")))["sections"]}
def at(sec, phrase, lead=0.4):
    for a, b, t in LONG:
        if a >= SEC[sec] - 0.1 and phrase.lower() in t.lower():
            i = t.lower().index(phrase.lower()); return max(0, a + (b - a) * i / max(1, len(t)) - SEC[sec] - lead)
    raise SystemExit(f"phrase not in the Long: {sec} / {phrase}")
HK, FB, FT, DV, B2, ST, LD, SC, CP = "HOOK", "THE_FIRST_BOX", "THE_STACKING_FOOT", "DIVIDERS", "THE_SECOND_BOX", "STACK_THEM_UP", "THE_LID", "THE_SIDE_CLIPS", "CHECK_AND_PRINT"
PANEL, MID, WIDE, LEFT, SCV = 1056, 328, 553, 0, 370
# (start in the Short (s), clip, start in the clip (s or (section, phrase[, lead])), cx, label)
J = {
 "foot": ("short", "sb-foot-short", "Stackable_Box_Short", [
   (0.0, ST, (ST, "Forty-five minus", 0.0), WIDE, "STACKABLE"),
   (5.07, FB, (FB, "Now, with the box selected"), MID, "HOLLOW"),
   (8.0, FT, (FT, "Next, I click Stackable"), PANEL, "STACKABLE"),
   (10.0, FT, (FT, "That turns the bottom"), MID, ""),
   (15.45, FT, (FT, "Foot height"), PANEL, "4 mm FOOT"),
   (17.83, FT, (FT, "Watch the preview", -0.3), MID, "45°"),
   (20.0, FT, (FT, "That slope is there"), MID, "NO SUPPORTS"),
   (23.87, DV, (DV, "now I click Hollow"), MID, ""),
   (25.87, ST, (ST, "If I cut through"), MID, "0.25 mm PER SIDE"),
   (29.06, ST, (ST, "If I cut through", -3.2), 600, "ELEPHANT FOOT COMPENSATION"),
   (35.76, "OUTRO", 0, WIDE, "")]),
 "dividers": ("short2-dividers", "sb-dividers-short", "Six_Compartments_Short", [
   (0.0, B2, (B2, "Click Hollow, and we've got"), MID, "6 COMPARTMENTS"),
   (4.25, B2, (B2, "Hollow, two millimeter wall"), PANEL, ""),
   (7.0, DV, (DV, "A little higher up"), PANEL, "DIVIDERS"),
   (9.0, DV, (DV, "On Even grid"), PANEL, "EVEN GRID"),
   (11.88, B2, (B2, "Two dividers across"), MID, "2 ACROSS · 1 ALONG"),
   (15.12, DV, (DV, "They're one point two"), PANEL, "1.2 mm"),
   (17.81, DV, (DV, "switch to By hand", 0.0), PANEL, "BY HAND"),
   (21.2, DV, (DV, "Then you click to add"), MID, ""),
   (25.19, DV, (DV, "Because this box is stackable"), 450, "STOPS BELOW THE RIM"),
   (28.67, LD, (LD, "Type, Push in"), PANEL, "PUSH IN LID"),
   (32.0, LD, (LD, "And because the dividers stop"), 200, "PLUG STOPS ABOVE THE DIVIDERS"),
   (35.96, LD, (LD, "By the way", 0.0), MID, ""),
   (38.93, "OUTRO", 0, WIDE, "")]),
 "clips": ("short3-clips", "sb-clips-short", "Clip_Stacked_Boxes_Short", [
   (0.0, "OUTRO", 0, WIDE, "SIDE CLIPS"),
   (3.8, SC, (SC, "Now here's the small trick"), SCV, "ONE CATCH"),
   (5.8, SC, (SC, "In the shape library", -2.0), LEFT, "LATCH"),
   (10.09, SC, (SC, "Pins and clip"), PANEL, "PINS AND CLIP"),
   (12.8, SC, (SC, "The seam between"), SCV, "SEAM BETWEEN THE PINS"),
   (15.43, SC, (SC, "Pin spacing"), PANEL, "24 mm"),
   (18.23, SC, (SC, "The Latch shape is made"), SCV, ""),
   (23.02, SC, (SC, "Our orange box prints"), SCV, "TOP PIN HANGS IN THE AIR"),
   (26.4, SC, (SC, "Separate Parts splits"), SCV, "SEPARATE PARTS"),
   (29.0, SC, (SC, "I delete the top pin"), SCV, "COPY · MOVE UP 24 mm"),
   (31.92, SC, (SC, "Then I group"), SCV, "GROUP EACH PIN"),
   (33.92, "OUTRO", 6, WIDE, ""),
   (35.92, CP, (CP, "If the boxes are full"), WIDE, "CARRY FROM UNDERNEATH"),
   (39.06, "OUTRO", 10, WIDE, "")]),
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
    for i, (t0, src, a, cx, lab) in enumerate(shots):
        t1 = shots[i + 1][0] if i + 1 < len(shots) else dur; d = t1 - t0
        if isinstance(a, tuple): a = at(a[0], a[1], *(a[2:] or ()))
        o = os.path.join(T, f"s{i}.mp4"); parts.append(o)
        vf = (f"[0:v]fps=30,split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12[bg];"
              f"[b]crop=864:1080:{cx}:0,scale=1080:1350[fg];[bg][fg]overlay=0:285,format=yuv420p,tpad=stop_mode=clone:stop_duration=60")
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.2f}", "-i", os.path.join(PUB, src + ".mp4"), "-filter_complex", vf, "-t", f"{d:.3f}", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "19", o])
        if lab: labels.append((t0, min(t1, dur - 4.0), lab))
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
    # review sheet: one frame a second, 6 x 8
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "fps=1,scale=240:-1,drawtext=fontfile='" + FONT + "':text='%{pts\\:hms}':x=4:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.8,tile=8x6", "-frames:v", "1", os.path.join(T, "sheet.png")])
    print("SHORT_OK", out, f"{dur:.1f}s")
