"""Thumbnail (1280x720) for the Stencil bridges + Support rib Long and 1080x1920 covers for its three Shorts, from frames
of the Long's clips, the real hook print and a credited Pexels clip."""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/stencilrib"))
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); NAVY = (19, 32, 59); CREAM = (250, 247, 240); GREEN = (80, 220, 140)
T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
def frame(clip, t):
    out = os.path.join(T, f"{clip.replace('/', '_')}_{t}.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", os.path.join(PUB, clip + ".mp4"), "-frames:v", "1", out], check=True)
    return Image.open(out).convert("RGB")
def text(d, xy, s, size, fill=(255, 255, 255), anchor="la", stroke=10):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
def fit(im, box, w, h, bg=CREAM):
    c = im.crop(box); c = c.resize((w, round(c.height * w / c.width))) if c.width / c.height > w / h else c.resize((round(c.width * h / c.height), h))
    t = Image.new("RGB", (w, h), bg); t.paste(c, ((w - c.width) // 2, (h - c.height) // 2)); return t
book = frame("THE_PAYOFF", 24.0)          # bridged BOOK stencil, 3/4 view
hook = frame("live-hook-print", 12.0)     # the real printed hook on the bed
# Long thumbnail: text panel on the left, BOOK stencil on top right, the real printed hook below it
th = Image.new("RGB", (1280, 720), NAVY)
th.paste(fit(book, (300, 220, 1620, 900), 760, 352), (515, 4))
th.paste(fit(hook, (560, 110, 1380, 640), 760, 356, (20, 20, 20)), (515, 362))
d = ImageDraw.Draw(th)
text(d, (30, 70), "KEEP", 120, YEL); text(d, (30, 195), "THE", 120, YEL); text(d, (30, 320), "MIDDLES", 104, YEL)
text(d, (30, 470), "+ A RIB", 96); text(d, (30, 580), "FOR TILTS", 80, GREEN)
th.save(os.path.join(D, "Stencil_Rib_Thumbnail.png")); th.save(os.path.join(D, "Stencil_Rib_Thumbnail.jpg"), quality=92)
# Short covers: picture in a 1080x1350 panel at y=285 over a blurred fill, cover text on top
def cover(im, box, lines, out):
    bg = im.resize((int(1920 * 1920 / 1080), 1920)).crop((0, 0, 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
    bg = Image.eval(bg, lambda v: int(v * 0.85))
    c = im.crop(box); w = 1080; h = min(1350, round(c.height * w / c.width)); c = c.resize((w, h)) if h < 1350 else c.resize((round(c.width * 1350 / c.height), 1350))
    bg.paste(c, ((1080 - c.width) // 2, 285 + (1350 - c.height) // 2)); d = ImageDraw.Draw(bg)
    y = 90
    for s, size, col in lines: text(d, (540, y), s, size, col, anchor="ma", stroke=12); y += int(size * 1.12)
    bg.save(out, quality=92)
cover(frame("THE_SETTINGS", 5.0), (300, 420, 1300, 890), [("KEEP THE", 130, (255, 255, 255)), ("MIDDLES", 150, YEL)], os.path.join(D, "short", "Stencil_Bridges_Short_Cover.jpg"))
cover(hook, (620, 90, 1220, 840), [("HELP IT", 130, (255, 255, 255)), ("STAND UP", 150, YEL)], os.path.join(D, "short2-rib", "Support_Rib_Short_Cover.jpg"))
cover(book, (400, 240, 1500, 940), [("PRINT YOUR OWN", 104, (255, 255, 255)), ("STENCIL", 160, YEL)], os.path.join(D, "short3-using", "Print_A_Stencil_Short_Cover.jpg"))
print("ART_OK")
