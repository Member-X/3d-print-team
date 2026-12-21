"""1080x1920 covers for the three Shorts: cover text on top, the Short's own key picture below (no captions)."""
import os, subprocess
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__)); T = os.path.join(D, "build_art"); os.makedirs(T, exist_ok=True)
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); WHITE = (255, 255, 255)
def frame(mp4, t):
    out = os.path.join(T, os.path.basename(mp4) + f"_{t}.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", mp4, "-frames:v", "1", out], check=True)
    return Image.open(out).convert("RGB")
def cover(mp4, t, box, lines, out, maxw=1000, top=470):
    f = frame(os.path.join(D, mp4), t); bg = Image.new("RGB", (1080, 1920), f.getpixel((8, 1900)))
    r = f.crop(box); s = min(maxw / r.width, 1300 / r.height); r = r.resize((int(r.width * s), int(r.height * s)), Image.LANCZOS)
    bg.paste(r, ((1080 - r.width) // 2, top + (1300 - r.height) // 2)); d = ImageDraw.Draw(bg); y = 140
    for txt, size, col in lines:
        d.text((540, y), txt, font=ImageFont.truetype(B, size), fill=col, anchor="ma", stroke_width=12, stroke_fill=(0, 0, 0)); y += int(size * 1.18)
    bg.save(os.path.join(D, out), quality=92)
cover("short/Where_To_Find_Models_Short.mp4", 48.5, (30, 465, 1050, 1275), [("4 SITES FOR", 120, WHITE), ("FREE MODELS", 128, YEL)], "short/Where_To_Find_Models_Short_Cover.jpg")
cover("short2-checks/Four_Checks_Before_You_Print_Short.mp4", 45.0, (180, 420, 900, 1230), [("CHECK THESE 4", 118, WHITE), ("BEFORE YOU PRINT", 100, YEL)], "short2-checks/Four_Checks_Before_You_Print_Short_Cover.jpg", maxw=860)
cover("short3-first-layer/Watch_The_First_Layer_Short.mp4", 16.0, (120, 160, 960, 1300), [("READ YOUR", 130, WHITE), ("FIRST LAYER", 136, YEL)], "short3-first-layer/Watch_The_First_Layer_Short_Cover.jpg", top=560)
print("COVERS_OK")
