"""Thumbnail (1280x720) for the Long and 1080x1920 covers for the three Shorts, from frames of the Long's clips."""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/boxdiv"))
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); BG = (250, 246, 236)
T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
def frame(clip, t, name):
    out = os.path.join(T, name + ".png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", os.path.join(PUB, clip + ".mp4"), "-frames:v", "1", out], check=True); return Image.open(out).convert("RGB")
def text(d, xy, s, size, fill=(255, 255, 255), anchor="la", stroke=10):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
# Long thumbnail: four finished boxes in a 2x2 grid on the right, words on the left
th = Image.new("RGB", (1280, 720), BG)
tiles = [("HOOK", 1.5, (600, 250, 1300, 880)), ("THE_BATTERY_BOX", 88, (440, 240, 1140, 870)),
         ("THE_USB_STAND", 62, (400, 200, 1100, 830)), ("HOOK", 17, (610, 240, 1310, 870))]
for k, (clip, t, box) in enumerate(tiles):
    th.paste(frame(clip, t, f"thumb{k}").crop(box).resize((400, 360)), (480 + 400 * (k % 2), 360 * (k // 2)))
d = ImageDraw.Draw(th)
text(d, (36, 60), "5 REAL", 96); text(d, (36, 190), "BOX", 150, YEL); text(d, (36, 360), "DIVIDERS", 92, YEL)
text(d, (36, 560), "FREE CAD", 66, stroke=8)
th.save(os.path.join(D, "Box_Dividers_Thumbnail.png")); th.save(os.path.join(D, "Box_Dividers_Thumbnail.jpg"), quality=92)
# Short covers: 4:5 crop over blurred fill + cover text
def cover(clip, t, cx, lines, out):
    f = frame(clip, t, os.path.basename(out)[:-4])
    bg = f.resize((int(1920 * 1920 / 1080), 1920)).crop((0, 0, 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
    fg = f.crop((cx, 0, cx + 864, 1080)).resize((1080, 1350)); bg.paste(fg, (0, 285)); d = ImageDraw.Draw(bg)
    y = 90
    for s, size, col in lines: text(d, (540, y), s, size, col, anchor="ma", stroke=12); y += int(size * 1.12)
    bg.save(out, quality=92)
cover("THE_TOY_BOX", 59, 290, [("NO MORE", 110, (255, 255, 255)), ("STUCK PIECES", 112, YEL)], os.path.join(D, "short", "Toy_Box_Scoops_Short_Cover.jpg"))
cover("THE_BATTERY_BOX", 91.8, 360, [("ONE LID PER", 110, (255, 255, 255)), ("BATTERY", 140, YEL)], os.path.join(D, "short2-battery", "Battery_Lids_Short_Cover.jpg"))
cover("THE_USB_STAND", 68, 400, [("A SLOT FOR", 110, (255, 255, 255)), ("EVERY STICK", 118, YEL)], os.path.join(D, "short3-usb", "USB_Slots_Short_Cover.jpg"))
print("ART_OK")
