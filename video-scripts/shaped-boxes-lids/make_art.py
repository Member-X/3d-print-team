"""Thumbnail (1280x720) for the Long and 1080x1920 covers for the three Shorts, from frames of the Long's clips."""
import os, re, json, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/shaped"))
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); BG = (250, 246, 236)
T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
SLUG = "shaped-boxes-lids"
safe = lambda n: re.sub(r"[^A-Za-z0-9]+", "_", n).strip("_")
LONG = []
for b in open(os.path.join(D, f"{SLUG}-voiceover-held.srt"), encoding="utf8").read().strip().split("\n\n"):
    L = b.splitlines(); g = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h, m, s, ms in re.findall(r"(\d+):(\d+):(\d+),(\d+)", L[1])]
    LONG.append((g[0], g[1], " ".join(L[2:])))
SEC = {safe(n): s for n, s, *_ in json.load(open(os.path.join(D, f"{SLUG}-voiceover-held.sections.json")))["sections"]}
def at(sec, phrase, after=0.0):
    for a, b, t in LONG:
        if a >= SEC[sec] - 0.1 and phrase.lower() in t.lower(): return a - SEC[sec] + after
    raise SystemExit("phrase not found: " + phrase)
def frame(clip, t, name):
    out = os.path.join(T, name + ".png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", os.path.join(PUB, clip + ".mp4"), "-frames:v", "1", out], check=True); return Image.open(out).convert("RGB")
def text(d, xy, s, size, fill=(255, 255, 255), anchor="la", stroke=10):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
# Long thumbnail: all six boxes large on the right, words on the left
th = Image.new("RGB", (1280, 720), BG)
th.paste(frame("HOOK", 22, "thumb").crop((515, 100, 1425, 1010)).resize((720, 720)), (560, 0))
ImageDraw.Draw(th).rectangle((560 + 150, 670, 560 + 230, 720), fill=BG)  # mouse pointer
ImageDraw.Draw(th).rectangle((560, 0, 1280, 22), fill=BG)  # edge of the toolbar
d = ImageDraw.Draw(th)
text(d, (36, 60), "6 SHAPED", 100); text(d, (36, 200), "BOXES", 150, YEL); text(d, (36, 380), "+ LIDS", 120, YEL)
text(d, (36, 590), "FREE CAD", 66, stroke=8)
th.save(os.path.join(D, "Shaped_Boxes_Thumbnail.png")); th.save(os.path.join(D, "Shaped_Boxes_Thumbnail.jpg"), quality=92)
# Short covers: 4:5 crop over blurred fill + cover text
def cover(clip, t, cx, lines, out):
    f = frame(clip, t, os.path.basename(out)[:-4])
    bg = f.resize((int(1920 * 1920 / 1080), 1920)).crop((0, 0, 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
    fg = f.crop((cx, 0, cx + 864, 1080)).resize((1080, 1350)); bg.paste(fg, (0, 285)); d = ImageDraw.Draw(bg)
    y = 90
    for s, size, col in lines: text(d, (540, y), s, size, col, anchor="ma", stroke=12); y += int(size * 1.12)
    bg.save(out, quality=92)
cover("THE_HEART_BOX", at("THE_HEART_BOX", "You can type any names", 6.0), 380, [("HIS AND", 120, (255, 255, 255)), ("HERS", 150, YEL)], os.path.join(D, "short", "Heart_His_Hers_Short_Cover.jpg"))
cover("THE_ROUND_TWIST_BOX", at("THE_ROUND_TWIST_BOX", "It puts lugs", 1.5), 420, [("TWIST TO", 120, (255, 255, 255)), ("LOCK", 160, YEL)], os.path.join(D, "short2-round", "Twist_Lock_Box_Short_Cover.jpg"))
cover("THE_TRIANGLE_BOX", at("THE_TRIANGLE_BOX", "That's three lids", 0.5), 440, [("3 LIDS", 150, YEL), ("1 BOX", 120, (255, 255, 255))], os.path.join(D, "short3-triangle", "Triangle_Three_Lids_Short_Cover.jpg"))
print("ART_OK")
