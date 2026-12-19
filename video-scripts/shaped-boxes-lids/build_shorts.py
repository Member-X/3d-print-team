"""Build the three Shaped boxes Shorts (1080x1920) from the Long's narration-synced clips (animation-studio/public/shaped)
and each Short's own voiceover. A shot starts at its sentence in the Short and plays the Long's clip from the moment that
showed the same step (a phrase in the Long's held .srt). 4:5 crop (cx = crop's left edge on the 1920-wide clip) over a
blurred copy, spoken captions, a yellow label, end card. No music. python build_shorts.py [heart|round|tri]
Shot options (dict, last item): hold, speed, zoom + cy, fit (x0, width: show a wider strip, letterboxed)."""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/shaped"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
SLUG = "shaped-boxes-lids"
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
HE, RO, TR = "THE_HEART_BOX", "THE_ROUND_TWIST_BOX", "THE_TRIANGLE_BOX"
MID, M = 528, 400           # MID: model centered (no panel); M: model left of an open panel
FIT = {"fit": (300, 1620)}  # model + the open panel
# (start in the Short (s), clip, start in the clip (s or (section, phrase[, lead])), cx, label[, options])
J = {
 "heart": ("short", "sb-heart-short", "Heart_His_Hers_Short", [
   (0.0, HE, (HE, "They're cut into the top", 0.0), 380, "HIS AND HERS"),
   (4.79, HE, (HE, "Now a heart"), M, "LIBRARY: HEART"),
   (7.8, HE, (HE, "I make it a hundred and forty"), M, "140 × 130 × 40 · WALLS 2.4", FIT),
   (14.5, HE, (HE, "Even grid does that"), M, "EVEN GRID · 1 ACROSS", FIT),
   (18.83, HE, (HE, "I set the height to Flush"), M, "HEIGHT: FLUSH", FIT),
   (21.64, HE, (HE, "So the lid is Push in"), M, "PUSH IN + MAGNETS", FIT),
   (24.95, HE, (HE, "Layerling puts four magnet", -1.8), 420, "6 × 2 MM MAGNETS"),
   (29.46, HE, (HE, "When you fit them"), 420, "PAIRS PULL TOGETHER"),
   (35.2, HE, (HE, "Then labels"), M, "LABELS: OUTSIDE", FIT),
   (37.2, HE, (HE, "I pick Outside"), M, "TYPE HIS / HERS", FIT),
   (39.9, HE, (HE, "They're cut into the top"), 380, "CUT IN · PRINTS FLAT"),
   (42.73, HE, (HE, "They're cut into the top", -1.0), 380, "+ 5 MORE SHAPES")]),
 "round": ("short2-round", "sb-round-short", "Twist_Lock_Box_Short", [
   (0.0, RO, (RO, "That's why this box has no divider"), 420, "TWIST, CLICK, SHAKE"),
   (4.16, RO, (RO, "A Cylinder"), M, "CYLINDER 100 × 60", FIT),
   (9.23, RO, (RO, "Screw on is a cap"), M, "SCREW ON · SCREW IN", FIT),
   (14.49, RO, (RO, "And Bayonet is a twist lock"), M, "BAYONET: A TWIST LOCK", FIT),
   (16.5, RO, (RO, "It puts lugs"), 420, "3 LUGS · L SLOTS"),
   (22.29, RO, (RO, "Push the cap down"), 420, "PUSH, TURN, CLICK"),
   (25.0, RO, (RO, "The lugs and slots slope"), M, "NO SUPPORTS NEEDED", FIT),
   (32.24, RO, (RO, "Then one more option, Flip-top"), M, "FLIP-TOP · 20 MM", FIT),
   (35.5, RO, (RO, "A thin strip at the back"), MID, "CAP: PETG OR PP"),
   (41.03, RO, (RO, "In PLA, that strip"), MID, "PLA CAN CRACK"),
   (43.03, RO, (RO, "That's why this box has no divider"), 420, "+ 5 MORE SHAPES")]),
 "tri": ("short3-triangle", "sb-triangle-short", "Triangle_Three_Lids_Short", [
   (0.0, TR, (TR, "That's three lids", 0.0), 440, "3 LIDS, ONE PER CORNER"),
   (3.94, TR, (TR, "It's a Polygon"), M, "POLYGON · SIDES 3", FIT),
   (11.82, TR, (TR, "Here, an even grid"), M, "EVEN GRID: SLIVERS", FIT),
   (14.61, TR, (TR, "So, By hand"), M, "BY HAND", FIT),
   (17.39, TR, (TR, "One wall runs"), M, "DRAG ONE END", FIT),
   (23.74, TR, (TR, "Now there's one section"), M, "1 PER CORNER · FLUSH", FIT),
   (26.34, TR, (TR, "Split the lid does that"), M, "SPLIT THE LID: ROWS ONLY", FIT),
   (29.58, TR, (TR, "So I make one Push in lid"), 440, "SPLIT DOWN THE MIDDLE", {"zoom": 1.6, "cy": 560}),
   (33.71, TR, (TR, "So I make one Push in lid", -3.0), 440, "THEN EACH HALF"),
   (36.73, TR, (TR, "The front section comes out"), 440, "GROUP THE FRONT PIECES"),
   (39.29, TR, (TR, "The front section comes out", -2.0), 440, "ONE HALF AT A TIME"),
   (42.21, TR, (TR, "That's three lids"), 440, "WHEN ROWS WON'T DO"),
   (45.42, TR, (TR, "That's three lids", -1.0), 440, "+ 5 MORE BOXES")]),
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
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=58:fontcolor=white:borderw=5:bordercolor=black:text_align=C:line_spacing=6:x=(w-text_w)/2:y=1700-text_h/2:enable='between(t,{a:.2f},{b:.2f})'")
    for k, (a, b, txt) in enumerate(creds):
        p = os.path.join(T, f"r{k}.txt"); open(p, "w", encoding="utf8").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=30:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=10:x=40:y=305:enable='between(t,{a:.2f},{b:.2f})'")
    labels.append((dur - 4.0, dur, "FULL VIDEO ON THE CHANNEL"))
    for k, (a, b, txt) in enumerate(labels):
        p = os.path.join(T, f"l{k}.txt"); open(p, "w", encoding="utf8").write("\n".join(wrap(txt, 28)))
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=62:fontcolor=0xFFD23F:borderw=6:bordercolor=black:text_align=C:line_spacing=12:x=(w-text_w)/2:y=70:enable='between(t,{a:.2f},{b:.2f})'")
    out = os.path.join(P, outname + ".mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(T, "list.txt"), "-i", vo, "-vf", ",".join(filt), "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-af", "apad,loudnorm=I=-14:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.2f}", "-movflags", "+faststart", out])
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "fps=1,scale=240:-1,drawtext=fontfile='" + FONT + "':text='%{pts\\:hms}':x=4:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.8,tile=8x8", "-frames:v", "1", os.path.join(T, "sheet.png")])
    print("SHORT_OK", out, f"{dur:.1f}s")
