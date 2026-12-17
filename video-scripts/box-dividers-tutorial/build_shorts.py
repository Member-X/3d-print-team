"""Build the three Box dividers Shorts (1080x1920) from the Long's narration-synced clips (animation-studio/public/boxdiv)
and each Short's own voiceover. A shot starts at its sentence in the Short and plays the Long's clip from the moment that
showed the same step (a phrase in the Long's held .srt). 4:5 crop (cx = crop's left edge on the 1920-wide clip) over a
blurred copy, spoken captions, a yellow label, end card. No music. python build_shorts.py [scoops|battery|usb]
Shot options (dict, last item): hold, speed, zoom + cy, fit (x0, width: show a wider strip, letterboxed)."""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/boxdiv"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
SLUG = "box-dividers-tutorial"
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
HK, TB, BB, US = "HOOK", "THE_TOY_BOX", "THE_BATTERY_BOX", "THE_USB_STAND"
MID, M = 528, 430          # MID: model centered (no panel); M: model left of an open panel
FIT = {"fit": (400, 1520)}  # model + the open panel
WIDE = {"fit": (250, 1300)}  # a box with its lid laid out beside it
# (start in the Short (s), clip, start in the clip (s or (section, phrase[, lead])), cx, label[, options])
J = {
 "scoops": ("short", "bd-scoops-short", "Toy_Box_Scoops_Short", [
   (0.0, TB, (TB, "Now a piece slides up"), M, "NO MORE STUCK PIECES"),
   (2.84, HK, (HK, "Five boxes"), MID, "ONE CLICK"),
   (5.9, TB, (TB, "The box is a hundred"), M, "180 × 120 × 50 MM"),
   (9.93, TB, (TB, "Even grid", 2.2), M, "BOX EXTRAS → DIVIDERS", FIT),
   (12.99, TB, (TB, "Even grid", 0.0), M, "EVEN GRID · 2 AND 1", FIT),
   (16.1, TB, (TB, "That's six compartments"), M, "6 COMPARTMENTS"),
   (18.1, TB, (TB, "So I click fifty percent"), M, "HEIGHT 50 %", FIT),
   (21.6, TB, (TB, "Toy boxes get dropped"), M, "2 MM THICK", FIT),
   (24.95, TB, (TB, "Each compartment on the box"), M, "TAP THE HAND"),
   (27.34, TB, (TB, "Tap it, and the floor"), M, "SCOOP AT THE FRONT"),
   (30.11, TB, (TB, "I want them everywhere"), M, "SCOOP IN EVERY COMPARTMENT", FIT),
   (33.15, TB, (TB, "The dividers get cut down", 0.0), MID, "FULL VIDEO: SLIDE-IN LID + 4 MORE BOXES", WIDE),
   (37.1, TB, (TB, "Now a piece slides up"), M, "")]),
 "battery": ("short2-battery", "bd-battery-short", "Battery_Lids_Short", [
   (0.0, BB, (BB, "Now you open just", 1.5), MID, "ONE LID PER BATTERY", WIDE),
   (3.75, BB, (BB, "They'll stand up", 0.5), M, "65 MM TALL"),
   (7.73, BB, (BB, "And each lane needs"), M, "BY HAND · REMOVE ALL WALLS", FIT),
   (13.3, BB, (BB, "Thirty-two millimeters"), M, "AA 32 · AAA 24 · 9 V 30 MM", FIT),
   (17.3, BB, (BB, "Thirty for the nine"), M, "TAPE THE 9 V TERMINALS"),
   (21.36, BB, (BB, "Flush dividers this time"), M, "FLUSH DIVIDERS", FIT),
   (24.61, BB, (BB, "In the Lid panel I pick Push"), M, "PUSH IN", FIT),
   (26.6, BB, (BB, "under Split the lid"), M, "ONE PER COMPARTMENT", FIT),
   (29.23, BB, (BB, "I add a hinge"), M, "HINGE · BACK · OUTSIDE", FIT),
   (31.62, BB, (BB, "I set the pin to three"), M, "3 MM PIN · PRINT THE PIN TOO", FIT),
   (37.68, BB, (BB, "And because these dividers reach"), M, "LABELS NEED FULL-HEIGHT DIVIDERS", FIT),
   (41.21, BB, (BB, "Under Labels for the compartments"), M, "OUTSIDE · TYPE THE NAMES", FIT),
   (45.06, BB, (BB, "Now you open just", 1.0), MID, "CUT IN · THE LIDS PRINT FLAT", WIDE),
   (47.06, HK, (HK, "A battery box with its own"), MID, "FULL VIDEO: 4 MORE BOXES"),
   (49.11, BB, (BB, "Now you open just"), MID, "", WIDE)]),
 "usb": ("short3-usb", "bd-usb-short", "USB_Slots_Short", [
   (0.0, US, (US, "Eight slots, in two rows"), MID, "SIZED TO FIT"),
   (3.8, US, (US, "My stick is about", 1.5), MID, "MEASURE YOUR STICK"),
   (5.8, US, (US, "My stick is about", 0.0), MID, "45 × 18 × 8 MM"),
   (9.22, US, (US, "I make a box the size"), MID, "A STAND-IN BOX"),
   (11.8, US, (US, "I stand the stick on its end"), MID, "STOOD ON END"),
   (14.57, US, (US, "open Hollow on the stand again"), M, "BOX EXTRAS → SHAPED POCKET", FIT),
   (18.0, US, (US, "I pick the stick as the part"), M, "PICK THE STICK", FIT),
   (21.14, US, (US, "Layerling fills the box"), M, "FILLS IT · CUTS THE OUTLINE"),
   (24.47, US, (US, "Layerling adds point three", 0.0), MID, "+0.3 MM PLAY, AUTOMATIC"),
   (28.13, US, (US, "That's too deep"), M, "STARTS AT THE FLOOR", FIT),
   (30.3, US, (US, "So I set Depth"), M, "DEPTH OF THE LAST POCKET: 20 MM", FIT),
   (35.0, US, (US, "Then I move the stand-in over"), MID, "MOVE IT · NEXT POCKET"),
   (38.79, US, (US, "Before you export, delete", -4.5), MID, "DELETE THE STAND-INS", WIDE),
   (40.6, US, (US, "Still, test one slot", 0.0), MID, "TEST ONE SLOT FIRST"),
   (42.4, HK, (HK, "A stand with a slot"), MID, "FULL VIDEO: 4 MORE BOXES"),
   (44.57, US, (US, "Eight slots"), MID, "")]),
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
