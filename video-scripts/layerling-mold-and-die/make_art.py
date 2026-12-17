"""Thumbnail (1280x720) for the Mold & die Long and 1080x1920 covers for its three Shorts, from frames of the Long's clips."""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/molddie"))
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); NAVY = (19, 32, 59); CREAM = (250, 247, 240)
T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
def frame(clip, t):
    out = os.path.join(T, f"{clip}_{t}.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", os.path.join(PUB, clip + ".mp4"), "-frames:v", "1", out], check=True)
    return Image.open(out).convert("RGB")
def text(d, xy, s, size, fill=(255, 255, 255), anchor="la", stroke=10):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
def tile(im, box, w, h):
    c = im.crop(box); c.thumbnail((w - 16, h - 16)); t = Image.new("RGB", (w, h), CREAM); t.paste(c, ((w - c.width) // 2, (h - c.height) // 2)); return t
# Long thumbnail: navy text panel on the left, four finished molds in a 2x2 grid on the right
th = Image.new("RGB", (1280, 720), NAVY)
grid = [("WHERE_IT_IS", 16.5, (560, 250, 1360, 890)), ("CANDLES_AND_TRICKY_SHAPES", 17.0, (600, 260, 1300, 890)),
        ("SILICONE_POUR_BOX_AND_SKIN_MOLD", 17.0, (560, 270, 1360, 890)), ("STAMP_AND_DIE", 33.5, (420, 250, 1460, 890))]
for k, (clip, t, box) in enumerate(grid):
    th.paste(tile(frame(clip, t), box, 405, 355), (465 + (k % 2) * 410, 5 + (k // 2) * 360))
d = ImageDraw.Draw(th)
text(d, (30, 60), "7", 250, YEL, stroke=12); text(d, (190, 95), "MOLDS", 92, YEL); text(d, (190, 195), "& PRESSES", 52)
text(d, (30, 360), "1 FREE", 118); text(d, (30, 500), "TOOL", 118, YEL)
th.save(os.path.join(D, "Mold_And_Die_Thumbnail.png")); th.save(os.path.join(D, "Mold_And_Die_Thumbnail.jpg"), quality=92)
# Short covers: 4:5 crop over blurred fill + cover text
def cover(clip, t, cx, lines, out):
    f = frame(clip, t)
    bg = f.resize((int(1920 * 1920 / 1080), 1920)).crop((0, 0, 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
    fg = f.crop((cx, 0, cx + 864, 1080)).resize((1080, 1350)); bg.paste(fg, (0, 285)); d = ImageDraw.Draw(bg)
    y = 120
    for s, size, col in lines: text(d, (540, y), s, size, col, anchor="ma", stroke=12); y += int(size * 1.15)
    bg.save(out, quality=92)
cover("WHERE_IT_IS", 19.5, 560, [("A FEW CLICKS =", 100, (255, 255, 255)), ("A MOLD", 160, YEL)], os.path.join(D, "short", "Two_Part_Mold_Short_Cover.jpg"))
cover("CANDLES_AND_TRICKY_SHAPES", 17.0, 540, [("PRINT A", 110, (255, 255, 255)), ("CANDLE MOLD", 130, YEL)], os.path.join(D, "short2-candle", "Candle_Mold_Short_Cover.jpg"))
cover("STAMP_AND_DIE", 33.5, 480, [("PRINT A", 110, (255, 255, 255)), ("LEATHER STAMP", 116, YEL)], os.path.join(D, "short3-stamp", "Stamp_And_Die_Short_Cover.jpg"))
print("ART_OK")
