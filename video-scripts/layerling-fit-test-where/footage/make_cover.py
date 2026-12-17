import sys, subprocess
from PIL import Image, ImageDraw, ImageFont
D = sys.argv[1]; B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); NAVY = (19, 32, 59)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "8.3", "-i", f"{D}/footage/FW_MAIN.mp4", "-frames:v", "1", f"{D}/footage/cover_src.png"], check=True)
f = Image.open(f"{D}/footage/cover_src.png").convert("RGB")
fg = f.crop((520, 0, 1080, 700)).resize((1080, 1350), Image.LANCZOS)
bg = Image.new("RGB", (1080, 1920), NAVY); bg.paste(fg, (0, 500)); d = ImageDraw.Draw(bg)
def text(xy, s, size, fill):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor="ma", stroke_width=12, stroke_fill=(0, 0, 0))
text((540, 110), "WHERE'S THE", 120, (255, 255, 255)); text((540, 250), "FIT TEST?", 150, YEL)
bg.save(f"{D}/Fit_Test_Where_Short_Cover.jpg", quality=92); print("COVER_OK")
