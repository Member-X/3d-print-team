"""1080x1920 covers for the three Split deep dive Shorts, from frames of the Long's clips (animation-studio/public/split).
The 4:5 crop takes the top 900 px of the frame so the Long's own caption stays out."""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.abspath(os.path.join(D, "../../animation-studio/public/split"))
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); WH = (255, 255, 255)
T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
def frame(clip, t, name):
    out = os.path.join(T, name + ".png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", os.path.join(PUB, clip + ".mp4"), "-frames:v", "1", out], check=True)
    return Image.open(out).convert("RGB")
def text(d, xy, s, size, fill, stroke=12):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor="ma", stroke_width=stroke, stroke_fill=(0, 0, 0))
def cover(clip, t, x0, lines, out):
    f = frame(clip, t, os.path.basename(out)[:-4])
    bg = f.resize((int(1920 * 1920 / 1080), 1920)).crop((0, 0, 1080, 1920)).filter(ImageFilter.GaussianBlur(40))
    bg.paste(f.crop((x0, 0, x0 + 720, 900)).resize((1080, 1350)), (0, 285)); d = ImageDraw.Draw(bg)
    y = 50
    for s, size, col in lines: text(d, (540, y), s, size, col); y += int(size * 1.1)
    bg.save(out, quality=92)
cover("BY_COLOUR_A_DIE_WITH_PAINTED_DOTS", 51.5, 362, [("NO AMS?", 120, WH), ("NO PROBLEM", 110, YEL)], os.path.join(D, "short", "No_AMS_Painted_Dots_Short_Cover.jpg"))
cover("PICK_FACE_A_LID_FROM_ANY_BOX", 59.4, 440, [("A LID,", 120, WH), ("NO MEASURING", 100, YEL)], os.path.join(D, "short2-lid", "Lid_From_Hollow_Box_Short_Cover.jpg"))
cover("STRETCH_MAKE_A_DOWNLOAD_BIGGER", 78.0, 220, [("+40 MM", 130, YEL), ("SAME THREAD", 100, WH)], os.path.join(D, "short3-stretch", "Stretch_STL_Taller_Short_Cover.jpg"))
print("COVERS_OK")
