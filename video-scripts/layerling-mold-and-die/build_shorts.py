"""Build the three Mold & die Shorts (1080x1920) from the Long's narration-synced clips (animation-studio/public/stackbox)
and each Short's own voiceover. A shot starts at its sentence in the Short and plays the Long's clip from the moment that
showed the same step (a phrase in the Long's held .srt). 4:5 crop (cx = crop's left edge on the 1920-wide clip) over a blurred
copy, spoken captions in two-line chunks, a yellow label, end card. python build_shorts.py [mold|candle|stamp]"""
import os, re, json, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/molddie"))
FONT = "C\\:/Windows/Fonts/arialbd.ttf"
def safe(n): return re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
def srt(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.splitlines(); g = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
        out.append((g[0], g[1], " ".join(L[2:])))
    return out
LONG = srt(os.path.join(D, "layerling-mold-and-die-voiceover-held.srt"))
SEC = {safe(n): s for n, s, *_ in json.load(open(os.path.join(D, "layerling-mold-and-die-voiceover-held.sections.json")))["sections"]}
def at(sec, phrase, lead=0.4):
    for a, b, t in LONG:
        if a >= SEC[sec] - 0.1 and phrase.lower() in t.lower():
            i = t.lower().index(phrase.lower()); return max(0, a + (b - a) * i / max(1, len(t)) - SEC[sec] - lead)
    raise SystemExit(f"phrase not in the Long: {sec} / {phrase}")
WH, TP, KY, PR, HT, CA, SD, HK = "WHERE_IT_IS", "THE_TWO_PART_MOLD", "KEYS_SPRUE_AND_VENTS", "PRINTING_AND_CLAMPING", "HEAT_AND_WHAT_TO_PRINT_IT_IN", "CANDLES_AND_TRICKY_SHAPES", "STAMP_AND_DIE", "HOOK"
PANEL, MID, WIDE = 1056, 328, 553
CR = "Video: Vlada Karpovich / Pexels"
# (start in the Short (s), clip, start in the clip (s or (section, phrase[, lead])), cx, label[, credit])
J = {
 "mold": ("short", "md-mold-short", "Two_Part_Mold_Short", [
   (0.0, WH, (WH, "Your master stays", -4.2), 560, "TWO-PART MOLD"),
   (4.97, WH, (WH, "then click the button"), 700, "MOLD & DIE"),
   (7.8, WH, (WH, "you choose what to make"), PANEL, "TWO-PART MOLD"),
   (10.52, TP, (TP, "It also checks the way"), 1000, "UNDERCUT CHECK"),
   (17.37, TP, (TP, "An undercut is any spot", -1.5), MID, "UNDERCUT = THE CAST HOOKS IN"),
   (20.44, KY, (KY, "Those cones are keys"), 900, "KEYS · ONE SMALLER"),
   (25.57, KY, (KY, "That's the sprue"), 900, "SPRUE · VENTS"),
   (30.46, PR, 0.5, 540, "3+ WALLS · RELEASE AGENT"),
   (36.94, HK, 4.0, WIDE, "6 MORE IN THE FULL VIDEO"),
   (40.9, WH, (WH, "So you can try one kind"), 560, "")]),
 "candle": ("short2-candle", "md-candle-short", "Candle_Mold_Short", [
   (0.0, CA, (CA, "There's even a notch", -1.5), 560, "CANDLE MOLD", None, 2.8),
   (3.6, "ref/candle", 0.0, 600, "", CR),
   (5.6, CA, (CA, "Turn the candle upside down"), 400, "UPSIDE DOWN"),
   (10.45, CA, (CA, "pick a sideways opening", -1.5), 1000, "SIDEWAYS OPENING"),
   (13.21, CA, (CA, "Then set Poured"), 1000, "THROUGH THE SEAM"),
   (15.63, CA, (CA, "The sprue now sits"), 400, "WICK HOLE"),
   (19.78, CA, (CA, "There's even a notch", -1.5), 560, "NOTCH FOR THE WICK ROD", None, 2.8),
   (22.93, CA, (CA, "Print this one in PETG", 1.4), 560, "CLAMP · SEAL THE WICK", None, 2.0),
   (25.92, HT, (HT, "PLA starts to soften"), 600, "PLA SOFTENS ~140°F / 60°C"),
   (32.8, HT, (HT, "For those, Layerling suggests"), 600, "ASA · PETG IF POURED COOLER"),
   (38.28, "ref/candle", 1.0, 600, "TEST THE MOLD FIRST", CR),
   (41.9, HK, 4.0, WIDE, "6 MORE IN THE FULL VIDEO"),
   (45.88, CA, (CA, "There's even a notch", -1.5), 560, "", None, 2.8)]),
 "stamp": ("short3-stamp", "md-stamp-short", "Stamp_And_Die_Short", [
   (0.0, SD, (SD, "Form or emboss presses"), 380, "STAMP + DIE"),
   (4.66, SD, (SD, "Cut is different"), 1000, "FORM OR CUT"),
   (6.66, SD, 0.5, 700, "STAMP & DIE"),
   (10.24, SD, (SD, "The gap around the stamp"), 400, "GAP PER SIDE = SHEET"),
   (17.03, SD, (SD, "so the sheet has room"), 400, "ROUNDED EDGE"),
   (20.01, SD, (SD, "You set the sheet's thickness", 2.0), 520, "DAMP VEG-TAN LEATHER"),
   (23.9, SD, (SD, "Cut is different"), 1000, "CUT"),
   (27.92, SD, (SD, "and only about seven", -2.5), 520, "0.07 mm PER SIDE"),
   (33.39, SD, (SD, "If part of your outline"), 600, "DIE OPEN BELOW"),
   (36.46, SD, (SD, "Guide pins line up"), 520, "GUIDE PINS"),
   (39.09, SD, (SD, "Test on a scrap first"), 520, "TEST ON SCRAP · KEEP FINGERS CLEAR"),
   (41.09, HK, 4.0, WIDE, "6 MORE IN THE FULL VIDEO"),
   (44.02, SD, (SD, "If part of your outline", -1.0), 520, "")]),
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
    creds = []
    for i, (t0, src, a, cx, lab, *ex) in enumerate(shots):
        cr = [ex[0]] if ex and ex[0] else []; hold = ex[1] if len(ex) > 1 else None
        t1 = shots[i + 1][0] if i + 1 < len(shots) else dur; d = t1 - t0
        if isinstance(a, tuple): a = at(a[0], a[1], *(a[2:] or ()))
        o = os.path.join(T, f"s{i}.mp4"); parts.append(o)
        vf = (f"[0:v]fps=30,split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.12[bg];"
              f"[b]crop=864:1080:{cx}:0,scale=1080:1350[fg];[bg][fg]overlay=0:285,format=yuv420p,tpad=stop_mode=clone:stop_duration=60")
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.2f}"] + (["-t", f"{hold:.2f}"] if hold else []) + ["-i", os.path.join(PUB, src + ".mp4"), "-filter_complex", vf, "-t", f"{d:.3f}", "-an", "-c:v", "libx264", "-preset", "fast", "-crf", "19", o])
        if lab: labels.append((t0, min(t1, dur - 4.0), lab))
        if cr: creds.append((t0, t1, cr[0]))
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
    # review sheet: one frame a second, 6 x 8
    run(["ffmpeg", "-v", "error", "-y", "-i", out, "-vf", "fps=1,scale=240:-1,drawtext=fontfile='" + FONT + "':text='%{pts\\:hms}':x=4:y=h-26:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.8,tile=8x6", "-frames:v", "1", os.path.join(T, "sheet.png")])
    print("SHORT_OK", out, f"{dur:.1f}s")
