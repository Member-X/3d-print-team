"""Thumbnail (1280x720) for the Long: the user's real photo of three Benchys on the plate, words across the empty plate below."""
import os
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.expanduser("~/Downloads/Benchy.jpg")
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63)
img = Image.open(SRC).convert("RGB")
th = img.crop((200, 60, 3832, 2103)).resize((1280, 720), Image.LANCZOS)
# darken the lower part (empty plate) so the words read
shade = Image.new("L", (1280, 720), 0); sd = ImageDraw.Draw(shade)
for y in range(380, 720):
    sd.line([(0, y), (1280, y)], fill=int(min(190, (y - 380) * 1.1)))
th = Image.composite(Image.new("RGB", (1280, 720), (8, 10, 18)), th, shade)
d = ImageDraw.Draw(th)
def centered(y, s, size, fill, stroke):
    f = ImageFont.truetype(B, size); w = d.textlength(s, font=f)
    d.text(((1280 - w) / 2, y), s, font=f, fill=fill, stroke_width=stroke, stroke_fill=(0, 0, 0))
centered(440, "NEW 3D PRINTER?", 112, (255, 255, 255), 10)
centered(585, "WHAT TO PRINT NEXT", 88, YEL, 9)
th.save(os.path.join(D, "First_Week_Thumbnail.png")); th.save(os.path.join(D, "First_Week_Thumbnail.jpg"), quality=92)
print("ART_OK")
