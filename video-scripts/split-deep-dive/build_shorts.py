"""Build the three Split deep dive Shorts (1080x1920) from the Long's narration-synced clips (animation-studio/public/split)
and each Short's own voiceover. Adapted from shaped-boxes-lids/build_shorts.py. A shot starts at its sentence in the Short
and plays the Long's clip from the moment that showed the same step (a phrase in the Long's held .srt). 4:5 crop
(cx = crop's left edge on the 1920-wide clip) over a blurred copy, spoken captions, a yellow label, end card. No music.
python build_shorts.py [colour|lid|stretch]
Shot options (dict, last item): hold, speed, zoom + cy, fit (x0, width: show a wider strip, letterboxed), credit.
Z crops the top 900 px of the frame, which leaves out the Long's own caption (some were worded for the Long)."""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/split"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
SLUG = "split-deep-dive"
def safe(n): return re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
def srt(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.splitlines(); g = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
        out.append((g[0], g[1], " ".join(L[2:])))
    return out
LONG = srt(os.path.join(D, f"{SLUG}-voiceover-held.srt"))
SEC = {safe(n): s for n, s, *_ in json.load(open(os.path.join(D, f"{SLUG}-voiceover-held.sections.json")))["sections"]}
def at(sec, phrase, lead=0.4):
    for a, b, t in LONG:
        if a >= SEC[sec] - 0.1 and phrase.lower() in t.lower():
            i = t.lower().index(phrase.lower()); return max(0, a + (b - a) * i / max(1, len(t)) - SEC[sec] - lead)
    raise SystemExit(f"phrase not in the Long: {sec} / {phrase}")
PK, ST, CO = "PICK_FACE_A_LID_FROM_ANY_BOX", "STRETCH_MAKE_A_DOWNLOAD_BIGGER", "BY_COLOUR_A_DIE_WITH_PAINTED_DOTS"
FIT = {"fit": (300, 1620)}          # model + the open panel
Z = {"zoom": 1.2, "cy": 450}        # top 900 px, no Long caption
BOX, BOXR, DIE, DIER, JAR = 348, 368, 328, 290, 148
CREDIT = {"zoom": 1.2, "cy": 450, "credit": "Storage jar by WebLabor · MakerWorld (CC BY-NC)"}
J = {
 "colour": ("short", "sd-colour-short", "No_AMS_Painted_Dots_Short", [
   (0.0, CO, (CO, "Print the die in one color", 0.0), DIER, "2 COLORS, NO AMS", Z),
   (2.0, CO, (CO, "But this die has dots"), DIE, "DOTS ON ALL 6 SIDES", Z),
   (5.39, CO, (CO, "The die is one body"), DIE, "ONE BODY", Z),
   (7.69, CO, (CO, "I used Paint"), DIE, "PAINT · CIRCLE", Z),
   (10.94, CO, (CO, "Now Split, mode By colour"), DIE, "SPLIT · BY COLOUR", FIT),
   (13.69, CO, (CO, "The color with the most area"), DIE, "MOST AREA = MAIN PART", FIT),
   (18.58, CO, (CO, "Leave Depth at zero"), DIE, "DEPTH: 0", FIT),
   (22.78, CO, (CO, "Click Split by colour"), DIE, "ONE WHITE PART, MANY DOTS", FIT),
   (29.45, CO, (CO, "Print the die in one color"), DIER, "DIE + DOTS: 2 PRINTS", Z),
   (32.19, CO, (CO, "This is great if you don't have"), DIER, "NO COLOR SWAPS MID-PRINT", Z),
   (38.22, CO, (CO, "The pockets are cut to the exact size"), DIER, "TEST ONE DOT FIRST", Z),
   (43.89, CO, (CO, "Print the die in one color", -1.0), DIER, "+ 3 MORE SPLIT JOBS", Z)]),
 "lid": ("short2-lid", "sd-lid-short", "Lid_From_Hollow_Box_Short", [
   (0.0, PK, (PK, "Pick face works on a sloped face", 0.0), BOXR, "A LID, NO MEASURING", Z),
   (3.71, PK, (PK, "This box is hollow and closed"), BOX, "CLOSED · 3 MM WALLS", Z),
   (6.91, PK, (PK, "Click Pick face"), BOX, "SPLIT → PICK FACE", FIT),
   (11.35, PK, (PK, "A blue plane under the pointer"), BOX, "PLANE JUMPS ONTO THE FACE", FIT),
   (13.59, PK, (PK, "Now a new field shows up"), BOX, "NEW FIELD: FROM FACE", FIT),
   (16.62, PK, (PK, "It's how far the plane sits"), BOX, "DISTANCE FROM THE FACE", FIT),
   (19.23, PK, (PK, "I type minus fifteen"), BOX, "FROM FACE: -15", FIT),
   (21.23, PK, (PK, "The plane drops fifteen"), BOX, "15 MM BELOW THE TOP", FIT),
   (23.88, PK, (PK, "A lid that just sits there"), BOX, "CONNECTORS: LIP", FIT),
   (28.17, PK, (PK, "It's made for hollow parts"), BOX, "MADE FOR HOLLOW PARTS", FIT),
   (30.17, PK, (PK, "A ring stands up"), BOX, "RING + RECESS", FIT),
   (34.16, PK, (PK, "Split model, and the box"), BOX, "SPLIT MODEL", FIT),
   (37.31, PK, (PK, "Pick face works on a sloped face", -1.0), BOXR, "+ 3 MORE SPLIT JOBS", Z)]),
 "stretch": ("short3-stretch", "sd-stretch-short", "Stretch_STL_Taller_Short", [
   (0.0, ST, (ST, "The jar is now a hundred tall", -1.0), JAR, "+40 MM, THREAD UNCHANGED", Z),
   (5.43, ST, (ST, "This storage jar by WebLabor"), JAR, "STORAGE JAR · Ø80 × 60", CREDIT),
   (10.78, ST, (ST, "I want it taller"), JAR, "JUST AN STL", CREDIT),
   (12.78, ST, (ST, "I pick Z, so the plane", 1.8), JAR, "MODE: STRETCH", FIT),
   (15.74, ST, (ST, "I pick Z, so the plane"), JAR, "Z · HALFWAY UP", FIT),
   (20.83, ST, (ST, "Longer by forty, and Stretch"), JAR, "LONGER BY 40", FIT),
   (22.96, ST, (ST, "The jar is now a hundred tall"), JAR, "60 → 100 MM", Z),
   (24.96, ST, (ST, "The grooves just got longer"), JAR, "THREAD UNCHANGED", {"zoom": 2.2, "cy": 480}),
   (30.98, ST, (ST, "I pick Z, so the plane", -1.0), JAR, "STRAIGHT WALL: OK", FIT),
   (34.41, ST, (ST, "Put the plane through a curve"), JAR, "CURVE: SHAPE CHANGES", Z),
   (40.26, ST, (ST, "Stretch needs a closed mesh"), JAR, "CLOSED MESH NEEDED", Z),
   (43.79, ST, (ST, "The walls and floor along that column", 0.0), 348, "+ A BOX AND A GRIP"),
   (46.4, ST, (ST, "The smooth ring now runs", 0.0), 358, "+ A BOX AND A GRIP", Z)]),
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
    parts, labels, creds = [], [], []
    for i, (t0, src, a, cx, lab, *ex) in enumerate(shots):
        o_ = ex[0] if ex else {}
        t1 = shots[i + 1][0] if i + 1 < len(shots) else dur; d = t1 - t0
        if isinstance(a, tuple): a = at(a[0], a[1], *(a[2:] or ()))
        sp = o_.get("speed", 1.0); z = o_.get("zoom", 1.0)
        oy = 285
        if o_.get("fit"):
            x0, w = o_["fit"]; hh = round(1080 * 1080 / w / 2) * 2; oy = 285 + (1350 - hh) // 2
            fg = f"[b]crop={w}:1080:{x0}:0,scale=1080:{hh}[fg]"
        elif z != 1.0:
            w, h = round(864 / z), round(1080 / z); cy = o_.get("cy", 540); y = max(0, min(1080 - h, cy - h // 2))
            fg = f"[b]crop={w}:{h}:{cx + (864 - w) // 2}:{y},scale=1080:1350[fg]"
        else: fg = f"[b]crop=864:1080:{cx}:0,scale=1080:1350[fg]"
        vf = (f"[0:v]setpts=PTS/{sp},fps=30,split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12[bg];"
              f"{fg};[bg][fg]overlay=0:{oy},format=yuv420p,tpad=stop_mode=clone:stop_duration=60")
        o = os.path.join(T, f"s{i}.mp4"); parts.append(o)
        hold = o_.get("hold")
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.2f}"] + (["-t", f"{hold:.2f}"] if hold else []) + ["-i", os.path.join(PUB, src + ".mp4"), "-filter_complex", vf, "-t", f"{d:.3f}", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "19", o])
        if lab: labels.append((t0, min(t1, dur - 4.0), lab))
        if o_.get("credit"): creds.append((t0, t1, o_["credit"]))
    open(os.path.join(T, "list.txt"), "w").write("".join(f"file '{p}'\n" for p in parts))
    caps = []
    for g0, g1, text in srt(os.path.join(P, base + "-voiceover.srt")):
        lines = wrap(text); groups = ["\n".join(lines[k:k + 2]) for k in range(0, len(lines), 2)]; tot = sum(len(x) for x in groups); s0 = g0
        for gr in groups: e = s0 + (g1 - g0) * len(gr) / tot; caps.append((s0, e, gr)); s0 = e
    filt = []
    for k, (a, b, txt) in enumerate(caps):
        p = os.path.join(T, f"c{k}.txt"); open(p, "w", encoding="utf8").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=58:fontcolor=white:borderw=5:bordercolor=black:text_align=C:line_spacing=6:x=(w-text_w)/2:y=1700-text_h/2:enable='between(t,{a:.2f},{b:.2f})'")
    for k, (a, b, txt) in enumerate(creds):
        p = os.path.join(T, f"r{k}.txt"); open(p, "w", encoding="utf8").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=30:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=10:x=(w-text_w)/2:y=1500:enable='between(t,{a:.2f},{b:.2f})'")
    labels.append((dur - 4.0, dur, "FULL VIDEO ON THE CHANNEL"))
    for k, (a, b, txt) in enumerate(labels):
        p = os.path.join(T, f"l{k}.txt"); open(p, "w", encoding="utf8").write("\n".join(wrap(txt, 28)))
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=62:fontcolor=0xFFD23F:borderw=6:bordercolor=black:text_align=C:line_spacing=12:x=(w-text_w)/2:y=70:enable='between(t,{a:.2f},{b:.2f})'")
    out = os.path.join(P, outname + ".mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(T, "list.txt"), "-i", vo, "-vf", ",".join(filt), "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-af", "apad,loudnorm=I=-14:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.2f}", "-movflags", "+faststart", out])
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "fps=1,scale=240:-1,drawtext=fontfile='" + FONT + "':text='%{pts\\:hms}':x=4:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.8,tile=8x8", "-frames:v", "1", os.path.join(T, "sheet.png")])
    print("SHORT_OK", out, f"{dur:.1f}s")
