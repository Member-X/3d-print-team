"""1080x1920 cover for the stocking gift box Short: lid lifted off (hook frame) under the cover text."""
import subprocess, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
SHORT = "H:/ClaudeStuff/3d-print-team/video-scripts/stocking-gift-box/short"
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63)
tmp = os.path.join(os.environ["TEMP"], "sg_cover_frame.png")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.3", "-i", f"{SHORT}/footage/SG_MAIN.mp4", "-frames:v", "1", tmp], check=True)
f = Image.open(tmp).convert("RGB")
k = f.width / 1080                                       # footage scale (CSS px -> frame px)
cx, cy, w = int(548 * k), int(980 * k), int(700 * k)     # model centre in the hook (CSS px), 4:5 crop
fg = f.crop((cx - w // 2, cy - w * 5 // 8, cx + w // 2, cy + w * 5 // 8)).resize((1080, 1350))
bg = fg.resize((1536, 1920)).crop((228, 0, 1308, 1920)).filter(ImageFilter.GaussianBlur(40))
bg.paste(fg, (0, 400))
d = ImageDraw.Draw(bg)
def text(xy, s, size, fill):
    d.text(xy, s, font=ImageFont.truetype(B, size), fill=fill, anchor="ma", stroke_width=12, stroke_fill=(0, 0, 0))
text((540, 90), "STOCKING", 150, (255, 255, 255))
text((540, 250), "GIFT BOX", 150, YEL)
text((540, 1790), "FREE CAD", 80, (255, 255, 255))
bg.save(f"{SHORT}/Stocking_Gift_Box_Short_Cover.jpg", quality=92)
print("COVER_OK")
