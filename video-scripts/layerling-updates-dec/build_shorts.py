"""Build the three Layerling-updates Shorts (1080x1920) from the Long's narration-synced clips (animation-studio/public/lupdec)
and each Short's own voiceover. A shot starts at its sentence in the Short and plays the Long's clip from the moment that
showed the same step (a phrase in the Long's .srt). 4:5 crop (cx = crop's left edge on the 1920-wide clip) over a blurred
copy, spoken captions in two-line chunks, a yellow label, end card. python build_shorts.py [tray|hooks|voronoi]"""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/lupdec"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
def safe(n): return re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
def srt(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.splitlines(); g = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
        out.append((g[0], g[1], " ".join(L[2:])))
    return out
LONG = srt(os.path.join(D, "layerling-updates-dec-voiceover.srt"))
SEC = {safe(n): s for n, s, *_ in json.load(open(os.path.join(D, "layerling-updates-dec-voiceover.sections.json")))["sections"]}
def at(sec, phrase, lead=0.4):
    for a, b, t in LONG:
        if a >= SEC[sec] - 0.1 and phrase.lower() in t.lower():
            i = t.lower().index(phrase.lower()); return max(0, a + (b - a) * i / max(1, len(t)) - SEC[sec] - lead)
    raise SystemExit(f"phrase not in the Long: {sec} / {phrase}")
TR, ST, HS, BD, BF, VO = "A_TRAY_FOR_EVERY_TOOL", "TOOL_INSERT_SETTINGS", "THE_NEW_HOOK_STYLES", "A_BOARD_TO_SHOW_THEM_OFF", "BEFORE_YOU_PRINT_A_HOOK", "OPEN_WALLS_WITH_VORONOI_CELLS"
PG = "PEGBOARD_PARTS"
PANEL, MID = 1056, 470
# (start in the Short (s), clip, start in the clip (s or (section, phrase)), cx, label)
J = {
 "tray": ("short", "lupdec-tool-tray-short", "Tool_Tray_Short", [
   (0.0, "SHOW_TRAY", 0, 528, "PHOTO → TOOL TRAY"),
   (4.3, "PHOTO", 0, 0, ""),
   (13.0, TR, (TR, "Choose the photo", 1.2), PANEL, ""),
   (19.5, TR, (TR, "traces each tool"), PANEL, ""),
   (22.0, TR, (TR, "Check the outlines", -2.6), 528, ""),
   (24.0, TR, (TR, "pliers sat too close"), 640, "TWO TOOLS = ONE POCKET"),
   (28.0, TR, (TR, "I removed the deburring", 0.2), PANEL, "TOOL EDITED OUT"),
   (30.6, ST, (ST, "Depth sets how deep"), PANEL, ""),
   (34.4, ST, (ST, "Then click in the picture", -2.2), 470, "GRIP RECESS"),
   (37.7, ST, (ST, "click Make insert"), PANEL, ""),
   (39.7, ST, (ST, "measure one tool", 0.0), 380, "PRINT A TEST POCKET"),
   (43.8, "SHOW_TRAY", 7, 528, "")]),
 "hooks": ("short2-hooks", "lupdec-hooks-short", "Pegboard_Hooks_Short", [
   (0.0, "SHOW_BOARD", 0, 440, "5 NEW HOOKS"),
   (3.7, "SHOW_BOARD", 4, 440, "FITS IKEA SKÅDIS"),
   (6.7, PG, (PG, "Hook style", 2.6), 520, ""),
   (8.7, HS, (HS, "J hook is", -1.0), 470, "J HOOK"),
   (10.7, HS, (HS, "Double hook", -2.4), 470, "DOUBLE HOOK"),
   (12.2, HS, (HS, "Fork is", -2.2), 470, "FORK"),
   (13.6, HS, (HS, "Shelf is", -2.0), 470, "SHELF"),
   (14.7, HS, (HS, "Pin rack is", -1.0), 470, "PIN RACK"),
   (15.9, HS, (HS, "Arm length"), PANEL, "LENGTH · TIP · FORK GAP"),
   (19.3, HS, (HS, "Round edges"), PANEL, "ROUND EDGES"),
   (23.7, BD, (BD, "Drag in a Nordic Board"), 520, ""),
   (26.4, BD, (BD, "how many slots"), PANEL, ""),
   (29.4, BD, (BD, "A J hook"), 440, ""),
   (32.5, BF, (BF, "Room in the slot"), PANEL, "ROOM IN THE SLOT"),
   (37.6, BF, (BF, "The lips"), 440, "CHECK SUPPORTS"),
   (41.2, "SHOW_BOARD", 10, 440, "")]),
 "voronoi": ("short3-voronoi", "lupdec-voronoi-short", "Voronoi_Lamp_Short", [
   (0.0, "SHOW_LAMP", 0, 528, "CYLINDER → SHADE"),
   (5.6, VO, (VO, "add a cylinder"), MID, ""),
   (7.9, VO, (VO, "button for Voronoi cells", 1.0), PANEL, "VORONOI CELLS"),
   (11.4, VO, (VO, "Turn it on"), MID, ""),
   (14.8, VO, (VO, "Cell size"), PANEL, "CELL SIZE · WEB"),
   (19.8, VO, (VO, "Another layout"), MID, ""),
   (22.8, VO, (VO, "The bottom it stands on", 1.0), PANEL, ""),
   (24.4, VO, (VO, "solid rim"), MID, ""),
   (29.7, "SHOW_LAMP", 4, 528, "PRINT A TEST RING"),
   (34.8, VO, (VO, "becomes a mesh", 1.0), MID, "CUT THE CELLS LAST"),
   (41.1, "SHOW_LAMP", 8, 528, "SMALL LED ONLY"),
   (45.8, "SHOW_LAMP", 1, 528, "")]),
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
