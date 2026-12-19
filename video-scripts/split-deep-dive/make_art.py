"""Thumbnail (1280x720) for the Long: the four Split results from the outro, 2 x 2 on the right, words on the left."""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__))
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); BG = (250, 246, 236)
T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
def frame(t, name):
    out = os.path.join(T, name + ".png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", os.path.join(D, "Split_Tool_Long.mp4"), "-frames:v", "1", out], check=True)
    return Image.open(out).convert("RGB")
def text(d, xy, s, size, fill=(255, 255, 255), stroke=10):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))
# (time in the outro, crop box in the 1920x1080 frame); the result labels sit below y 890
TILES = [(664.5, (475, 250, 1095, 870)), (670.5, (610, 200, 1310, 900)), (673.5, (530, 125, 1430, 1025)), (676.5, (440, 130, 1140, 830))]
th = Image.new("RGB", (1280, 720), BG)
for k, (t, box) in enumerate(TILES):
    f = frame(t, f"tile{k}"); ImageDraw.Draw(f).rectangle((560, 885, 840, 980), fill=BG)  # result label
    th.paste(f.crop(box).resize((350, 350)), (565 + (k % 2) * 360, 5 + (k // 2) * 360))
d = ImageDraw.Draw(th)
text(d, (36, 70), "SPLIT IT", 112); text(d, (36, 220), "4 WAYS", 140, YEL)
text(d, (36, 420), "CUT · FIT", 72, stroke=8); text(d, (36, 510), "STRETCH · COLOR", 52, stroke=7)
text(d, (36, 620), "FREE CAD", 60, stroke=8)
th.save(os.path.join(D, "Split_Tool_Thumbnail.png")); th.save(os.path.join(D, "Split_Tool_Thumbnail.jpg"), quality=92)
print("ART_OK")
