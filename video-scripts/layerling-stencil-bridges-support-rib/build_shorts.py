"""Build the three Stencil bridges + Support rib Shorts (1080x1920) from the Long's narration-synced clips
(animation-studio/public/stencilrib), the credited Pexels clips, the real hook print, and each Short's own voiceover.
A shot starts at its sentence in the Short and plays the Long's clip from the moment that showed the same step (a phrase
in the Long's held .srt). 4:5 crop (cx = crop's left edge on the 1920-wide clip) over a blurred copy, spoken captions in
two-line chunks, a yellow label, end card. python build_shorts.py [bridges|rib|use]
Shot options (dict, last item): credit, hold (s of source to play, then freeze), speed, zoom + cy (crop a smaller
window centered at cy and scale it up), tall (source is a vertical clip: fill the panel)."""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/stencilrib"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
SLUG = "layerling-stencil-bridges-support-rib"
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
HK, WL, WH, ST, BX, PU = "HOOK", "WHY_LETTERS_FALL_OUT", "WHERE_IT_IS_AND_FIRST_RUN", "THE_SETTINGS", "THEY_RE_JUST_BOXES", "PRINTING_AND_USING_A_STENCIL"
WT, MR, OS, PR, PO = "WHY_TILT_A_PART", "MAKING_A_RIB", "THE_OTHER_SETTINGS", "PRINTING_AND_REMOVING_THE_RIB", "THE_PAYOFF"
LIVE = "live-hook-print"
C1 = "Video: RDNE Stock project / Pexels"; C2 = "Video: cottonbro studio / Pexels"; C3 = "Video: Mikhail Nilov / Pexels"
MID = 528
WLF = {"fit": (330, 1260)}; TOP = {"fit": (230, 1120)}
# (start in the Short (s), clip, start in the clip (s or (section, phrase[, lead])), cx, label[, options])
J = {
 "bridges": ("short", "sr-bridges-short", "Stencil_Bridges_Short", [
   (0.0, WL, (WL, "When you cut a letter"), MID, "THE MIDDLES FALL OUT", WLF),
   (5.52, HK, (HK, "A few clicks in Layerling"), MID, "HERE'S THE FIX"),
   (7.52, WH, (WH, "Now select the plate"), MID, "STENCIL BRIDGES", TOP),
   (14.78, WH, (WH, "Layerling looks at the plate"), MID, "SEEN FROM ABOVE", {"fit": (150, 1650)}),
   (18.45, WH, (WH, "For BOOK, that's four"), MID, "4 ISLANDS", TOP),
   (20.57, WH, (WH, "Click Create"), MID, "2 BRIDGES EACH · 8 IN ALL", {"fit": (150, 1650)}),
   (25.54, WH, (WH, "Short bridges print cleaner"), MID, "CHECK EVERY MIDDLE"),
   (28.72, ST, (ST, "Width is how wide"), MID, "1.5 MM WIDE", TOP),
   (33.24, ST, (ST, "Thinner bridges hide better"), MID, "THINNER HIDES · TOO THIN SNAPS", TOP),
   (37.2, BX, (BX, "Every bridge is a plain box"), MID, "JUST BOXES"),
   (41.92, LIVE, 5.0, 470, "FULL VIDEO: THE SUPPORT RIB", {"zoom": 1.5, "cy": 330}),
   (45.86, PO, (PO, "And for the stencil"), MID, "")]),
 "rib": ("short2-rib", "sr-rib-short", "Support_Rib_Short", [
   (0.0, LIVE, 1.5, 470, "THE REAL PRINT · 2 MM WIDE BASE", {"zoom": 1.5, "cy": 330, "speed": 2.0}),
   (5.29, WT, (WT, "Tilt it over"), MID, "~45° FROM UPRIGHT"),
   (12.14, WT, (WT, "The catch is"), MID, "ONE NARROW EDGE"),
   (14.42, WT, (WT, "As it gets taller"), MID, "BRIM HELPS · IT CAN STILL TIP"),
   (18.71, MR, (MR, "Select the tilted part"), MID, "SUPPORT RIB"),
   (25.06, MR, (MR, "Layerling builds a thin triangle"), MID, "TRIANGLE · OVAL FOOT"),
   (30.0, "rib-slice-preview", 6.5, MID, "1-LAYER BRIDGES EVERY 3 MM", {"fit": (960, 960)}),
   (34.22, PO, (PO, "If the part leans toward it"), MID, "LEANS IN: THE SLOPE CATCHES IT"),
   (37.2, PO, (PO, "If it tips away"), MID, "TIPS AWAY: THE BRIDGES HOLD IT"),
   (39.54, MR, (MR, "Before you click Create"), MID, "MATCH NOZZLE · LAYER · FIRST LAYER", {"fit": (500, 1420)}),
   (43.2, PR, (PR, "If the rest of the model"), MID, "FIXED LAYERS · AUTO SUPPORTS OFF"),
   (46.84, PR, (PR, "When it's done, let it cool"), MID, "LET IT COOL · SAFETY GLASSES"),
   (50.56, HK, (HK, "Cut the word BOOK", 0.0), MID, "FULL VIDEO: STENCIL BRIDGES"),
   (52.9, LIVE, 8.5, 470, "", {"zoom": 1.5, "cy": 330})]),
 "use": ("short3-using", "sr-use-short", "Print_A_Stencil_Short", [
   (0.0, "ref/pexels-7605595-sponge-letter-stencil", 0.0, 528, "PAINT · SPRAY · SUGAR", {"credit": C1}),
   (2.6, "ref/pexels-6949645-sugar-dust-cake", 2.0, 528, "PAINT · SPRAY · SUGAR", {"credit": C3}),
   (4.76, "ref/pexels-7605604-sponge-stencil-closeup", 2.0, 528, "CLEAN EDGES", {"credit": C1}),
   (6.88, PU, 0.0, MID, "PRINT IT FLAT"),
   (8.88, PU, (PU, "For a flat stencil"), MID, "TRY ~1 MM THICK · TEST IT"),
   (12.31, ST, (ST, "A bridge at full height"), MID, "THINNER HUGS THE SURFACE"),
   (16.29, ST, (ST, "Width is how wide"), MID, "PLA: STIFF, STRAIGHT LETTERS", TOP),
   (19.09, PU, (PU, "PETG bends"), MID, "PETG: BENDS FOR CURVES"),
   (23.84, "ref/pexels-7605595-sponge-letter-stencil", 3.0, 528, "BED SIDE DOWN · TAPE IT FLAT", {"credit": C1}),
   (27.41, "ref/pexels-7605604-sponge-stencil-closeup", 0.0, 528, "LITTLE PAINT · DAB STRAIGHT DOWN", {"credit": C1}),
   (29.9, "ref/pexels-7116944-spray-cut", 0.5, 0, "LIGHT COATS · VENTILATE · FOLLOW THE CAN", {"credit": C2, "tall": True}),
   (35.93, "ref/pexels-6949512-sugar-sift-closeup", 16.0, 528, "SUGAR TOUCHES THE STENCIL", {"credit": C3}),
   (38.4, "ref/pexels-6949512-sugar-sift-closeup", 18.5, 528, "FOOD-GRADE FILAMENT · STAINLESS NOZZLE · FOOD ONLY", {"credit": C3}),
   (45.2, "ref/pexels-6949645-sugar-dust-cake", 6.0, 528, "NOT SURE? BUY A CAKE STENCIL", {"credit": C3}),
   (48.04, WL, (WL, "When you cut a letter"), MID, "FULL VIDEO: KEEP THE MIDDLES", WLF),
   (52.29, PO, (PO, "And for the stencil"), MID, "")]),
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
        if o_.get("tall"): fg = "[b]scale=1080:-2,crop=1080:1350[fg]"
        elif o_.get("fit"):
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
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':fontsize=58:fontcolor=white:borderw=5:bordercolor=black:text_align=C:line_spacing=6:x=(w-text_w)/2:y=1700-text_h/2:enable='between(t,{a:.2f},{b:.2f})'")
    for k, (a, b, txt) in enumerate(creds):
        p = os.path.join(T, f"r{k}.txt"); open(p, "w", encoding="utf8").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':fontsize=30:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=10:x=40:y=305:enable='between(t,{a:.2f},{b:.2f})'")
    labels.append((dur - 4.0, dur, "FULL VIDEO ON THE CHANNEL"))
    for k, (a, b, txt) in enumerate(labels):
        p = os.path.join(T, f"l{k}.txt"); open(p, "w", encoding="utf8").write("\n".join(wrap(txt, 28)))
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':fontsize=62:fontcolor=0xFFD23F:borderw=6:bordercolor=black:text_align=C:line_spacing=12:x=(w-text_w)/2:y=70:enable='between(t,{a:.2f},{b:.2f})'")
    out = os.path.join(P, outname + ".mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(T, "list.txt"), "-i", vo, "-vf", ",".join(filt), "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-af", "apad,loudnorm=I=-14:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.2f}", "-movflags", "+faststart", out])
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "fps=1,scale=240:-1,drawtext=fontfile='" + FONT + "':text='%{pts\\:hms}':x=4:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.8,tile=8x8", "-frames:v", "1", os.path.join(T, "sheet.png")])
    print("SHORT_OK", out, f"{dur:.1f}s")
