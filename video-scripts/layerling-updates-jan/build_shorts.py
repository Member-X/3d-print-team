"""Build the three January Layerling Shorts (1080x1920) from the Long's narration-synced clips
(animation-studio/public/lupjan) and each Short's own voiceover. A shot starts at its sentence in the Short and plays a
Long clip from a given second. Each shot is a crop of the 1920x1080 screen that leaves out the ribbon, toolbar and the
recorder's own labels, over a blurred copy, with spoken captions, a yellow step label and an end card. No music.
python build_shorts.py [drawer|bearing|chain]"""
import os, re, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/lupjan"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
# crops: x, y, width, height on the 1920x1080 clip (width/height >= 0.8 so it fits the middle of the frame)
MID, LEFT, WIDE = (540, 140, 840, 740), (360, 140, 840, 740), (360, 150, 1200, 720)
SMALL = (680, 280, 560, 500)                     # the little bearing in the HOOK clip
PANEL = (1550, 250, 370, 460)                    # the settings panel, for choices
LOW = (1550, 540, 370, 460)                      # lower down the same panel
OUT = (460, 140, 880, 740)                       # the drawer pulled out
CL = (360, 140, 800, 740)
HK, DR, FR, BE, CH = "HOOK", "DRAWERS_THAT_RUN_ON_RAILS", "FRONTS_AND_HANDLES", "A_BEARING_THAT_PRINTS_ASSEMBLED", "A_CABLE_CHAIN_IN_ONE_PIECE"
# (start in the Short (s), clip, start in the clip (s), crop, label)
J = {
 "drawer": ("short", "lupjan-drawer-short", "Drawer_On_Rails_Short", [
   (0.0, FR, 24.1, OUT, "A DRAWER ON ITS OWN RAILS"), (3.4, DR, 5.1, CL, "FREE IN LAYERLING"),
   (6.9, DR, 5.6, CL, "HOLLOW TOOL"), (9.1, DR, 6.6, LEFT, "FRONT OPEN, TOP CLOSED"),
   (11.1, DR, 11.2, PANEL, "BOX EXTRAS: LOOSE TRAY, NO DIVIDERS"), (15.2, DR, 15.4, LEFT, "THE TRAY IS YOUR DRAWER"),
   (17.2, DR, 22.4, PANEL, "PICK YOUR RAILS"), (19.2, DR, 24.9, LEFT, "STRIPS UNDER THE DRAWER"),
   (21.5, DR, 29.5, LEFT, "OR SLOPED SIDE RAILS"), (23.9, DR, 32.0, WIDE, "NO SUPPORTS NEEDED"),
   (26.7, FR, 7.0, PANEL, "FRONT: FLAT, BEVELED, FRAMED"), (29.9, FR, 11.0, WIDE, "KNOB, BAR, BOW, CUP, NOTCH"), (31.6, FR, 14.2, WIDE, "KNOB, BAR, BOW, CUP, NOTCH"), (33.3, FR, 16.8, WIDE, "KNOB, BAR, BOW, CUP, NOTCH"),
   (35.0, FR, 20.3, LEFT, "CLICK HOLLOW"), (37.8, FR, 23.3, OUT, "CHECK THE FIT"),
   (41.2, DR, 42.6, LEFT, "CHECK THE ROOF IN YOUR SLICER"), (44.0, FR, 23.6, OUT, "YOUR DRAWER, ON RAILS"), (47.5, FR, 23.4, OUT, "")]),
 "bearing": ("short2-bearing", "lupjan-bearing-short", "Print_In_Place_Bearing_Short", [
   (0.0, BE, 42.5, MID, "PRINTS IN ONE GO (TURN IS SIMULATED)"), (3.6, BE, 42.5, MID, "INNER RING RECOLORED TO SHOW IT"), (6.8, BE, 22.9, MID, "FREE IN LAYERLING"),
   (10.8, BE, 12.2, WIDE, "CUT IT OPEN"), (12.6, BE, 13.8, WIDE, "RIDGE + GROOVE"),
   (18.2, BE, 18.8, WIDE, "45° SLOPES: NO SUPPORTS"), (22.3, BE, 22.9, MID, "NO BRIM. CHECK FIRST LAYER"),
   (26.0, BE, 27.7, LEFT, "608 SIZE: 8 / 22 / 7 mm"), (32.5, BE, 47.8, LOW, "CLEARANCE: THE GAP"),
   (35.5, BE, 50.1, LOW, "FIRST TRY: 0.4 mm"), (38.5, BE, 65.0, LEFT, "STUCK: A LITTLE MORE"),
   (42.5, BE, 65.6, LEFT, "RATTLES: A LITTLE LESS"), (45.3, BE, 39.9, LEFT, "PLAIN BEARING, NO BALLS"),
   (51.8, BE, 42.5, MID, "GIVE IT A SPIN (SIMULATED)"), (54.9, BE, 42.5, MID, "")]),
 "chain": ("short3-chain", "lupjan-chain-short", "Cable_Chain_Short", [
   (0.0, CH, 4.0, MID, "PRINTS ALREADY LINKED"), (2.9, CH, 51.4, MID, "FREE IN LAYERLING"),
   (6.7, CH, 8.3, MID, "LAID OUT IN A SPIRAL"), (10.8, CH, 14.0, CL, "TWO SIZES, UP TO 1.5 m"),
   (15.9, CH, 19.5, MID, "A BEAK: BENDS ONE WAY"), (20.5, CH, 51.3, MID, "CHECK TRAVEL + CABLE BEND"),
   (23.6, CH, 23.6, CL, "WINDOWS: LIGHTER"), (26.0, CH, 26.3, MID, "END PIECES, SLIDING DOORS"),
   (30.3, CH, 30.1, CL, "PETG RECOMMENDED"), (35.5, CH, 54.4, MID, "LINKS: NO SUPPORTS"),
   (37.5, CH, 35.7, CL, "PAINT SUPPORTS: END BRACKETS"), (40.5, CH, 39.7, CL, "ENDS OFF: UNDER LAST LINK"),
   (44.0, CH, 52.4, MID, "COMES OFF LINKED")]),
}
def srt(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.splitlines(); g = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
        out.append((g[0], g[1], " ".join(L[2:])))
    return out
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
    for i, (t0, src, a, (x, y, w, h), lab) in enumerate(shots):
        t1 = shots[i + 1][0] if i + 1 < len(shots) else dur; d = t1 - t0
        hh = round(1080 * h / w / 2) * 2; oy = 285 + (1350 - hh) // 2
        vf = (f"[0:v]fps=30,split[a][b];[a]crop={w}:{h}:{x}:{y},scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12[bg];"
              f"[b]crop={w}:{h}:{x}:{y},scale=1080:{hh}:flags=lanczos[fg];[bg][fg]overlay=0:{oy},format=yuv420p,tpad=stop_mode=clone:stop_duration=60")
        o = os.path.join(T, f"s{i}.mp4"); parts.append(o)
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.2f}", "-i", os.path.join(PUB, src + ".mp4"), "-filter_complex", vf, "-t", f"{d:.3f}", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "19", o])
        labels.append((t0, min(t1, dur - 4.0), lab))
    open(os.path.join(T, "list.txt"), "w").write("".join(f"file '{p}'\n" for p in parts))
    caps = []
    for g0, g1, text in srt(os.path.join(P, base + "-voiceover.srt")):
        lines = wrap(text); groups = ["\n".join(lines[k:k + 2]) for k in range(0, len(lines), 2)]; tot = sum(len(g) for g in groups); s0 = g0
        for gr in groups: e = s0 + (g1 - g0) * len(gr) / tot; caps.append((s0, e, gr)); s0 = e
    filt = []
    for k, (a, b, txt) in enumerate(caps):
        p = os.path.join(T, f"c{k}.txt"); open(p, "w", encoding="utf8", newline="\n").write(txt)
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=58:fontcolor=white:borderw=5:bordercolor=black:text_align=C:line_spacing=6:x=(w-text_w)/2:y=1700-text_h/2:enable='between(t,{a:.2f},{b:.2f})'")
    labels.append((dur - 4.0, dur, "FULL VIDEO ON THE CHANNEL"))
    for k, (a, b, txt) in enumerate(labels):
        if b <= a: continue
        p = os.path.join(T, f"l{k}.txt"); open(p, "w", encoding="utf8", newline="\n").write("\n".join(wrap(txt, 26)))
        filt.append(f"drawtext=fontfile='{FONT}':textfile='{esc(p)}':expansion=none:fontsize=62:fontcolor=0xFFD23F:borderw=6:bordercolor=black:text_align=C:line_spacing=12:x=(w-text_w)/2:y=90:enable='between(t,{a:.2f},{b:.2f})'")
    out = os.path.join(P, outname + ".mp4")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(T, "list.txt"), "-i", vo, "-vf", ",".join(filt), "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-af", "apad,loudnorm=I=-14:TP=-2:LRA=11", "-c:a", "aac", "-b:a", "192k", "-t", f"{dur:.2f}", "-movflags", "+faststart", out])
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "fps=1/2,scale=270:-1,drawtext=fontfile='" + FONT + "':text='%{pts\\:hms}':x=4:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.8,tile=7x4", "-frames:v", "1", os.path.join(T, "sheet.png")])
    print("SHORT_OK", out, f"{dur:.1f}s")
