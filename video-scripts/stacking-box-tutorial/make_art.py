"""Thumbnail (1280x720) for the Long and 1080x1920 covers for the three Shorts, from frames of the Long's clips."""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/stackbox"))
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63)
def frame(clip, t, out):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", os.path.join(PUB, clip + ".mp4"), "-frames:v", "1", out], check=True); return Image.open(out).convert("RGB")
def text(d, xy, s, size, fill=(255, 255, 255), anchor="la", stroke=10):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
# Long thumbnail: exploded stack (lid, box B, box A) on the right, words on the left
im = frame("HOOK", 12.5, os.path.join(T, "hook.png"))
im = im.crop((60, 120, 1440, 120 + 776)).resize((1280, 720))
th = Image.new("RGB", (1280, 720), (250, 246, 236)); th.paste(im, (230, 0))
d = ImageDraw.Draw(th); d.rectangle((220, 0, 290, 80), fill=(250, 246, 236)); d.rectangle((760, 0, 1280, 8), fill=(250, 246, 236))
text(d, (40, 70), "STACKABLE", 118, YEL); text(d, (40, 200), "BOXES", 150, YEL)
text(d, (40, 380), "+ LID", 92); text(d, (40, 490), "+ CLIPS", 92)
text(d, (40, 640), "FREE CAD", 62, (255, 255, 255), stroke=8)
th.save(os.path.join(D, "Stackable_Boxes_Thumbnail.png")); th.save(os.path.join(D, "Stackable_Boxes_Thumbnail.jpg"), quality=92)
# Short covers: 4:5 crop over blurred fill + cover text
def cover(clip, t, cx, lines, out):
    f = frame(clip, t, os.path.join(T, os.path.basename(out) + ".png"))
    bg = f.resize((int(1920 * 1920 / 1080), 1920)).crop((0, 0, 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
    fg = f.crop((cx, 0, cx + 864, 1080)).resize((1080, 1350)); bg.paste(fg, (0, 285)); d = ImageDraw.Draw(bg)
    y = 120
    for s, size, col in lines: text(d, (540, y), s, size, col, anchor="ma", stroke=12); y += int(size * 1.15)
    bg.save(out, quality=92)
cover("STACK_THEM_UP", 12.0, 420, [("ONE CLICK =", 110, (255, 255, 255)), ("STACKABLE", 140, YEL)], os.path.join(D, "short", "Stackable_Box_Short_Cover.jpg"))
cover("THE_SECOND_BOX", 34.0, 328, [("6 COMPARTMENTS", 104, YEL), ("NO DRAWING", 110, (255, 255, 255))], os.path.join(D, "short2-dividers", "Six_Compartments_Short_Cover.jpg"))
cover("OUTRO", 2.0, 553, [("CLIP THE", 120, (255, 255, 255)), ("STACK", 160, YEL)], os.path.join(D, "short3-clips", "Clip_Stacked_Boxes_Short_Cover.jpg"))
print("ART_OK")
