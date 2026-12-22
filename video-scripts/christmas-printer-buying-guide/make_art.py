"""Thumbnail (1280x720) for the Long: the user's own tool photos (calipers, cutters/scraper/deburr, spare hot ends) on the left, BUY THESE 6 FIRST on the right."""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = os.path.dirname(os.path.abspath(__file__))
PUB = "H:/ClaudeStuff/3d-print-team/animation-studio/public/xmasguide/"
B = "C:/Windows/Fonts/arialbd.ttf"; YEL = (255, 210, 63); WHITE = (255, 255, 255); BG = (19, 32, 59)
th = Image.new("RGB", (1280, 720), BG)
def card(name, w, angle, xy, crop=None):
    im = Image.open(PUB + name).convert("RGB")
    if crop: im = im.crop(crop)
    im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
    fr = Image.new("RGB", (im.width + 16, im.height + 16), WHITE); fr.paste(im, (8, 8))
    fr = fr.convert("RGBA").rotate(angle, expand=True, resample=Image.BICUBIC)
    sh = Image.new("RGBA", fr.size, (0, 0, 0, 0)); sh.paste((0, 0, 0, 150), mask=fr.split()[3]); sh = sh.filter(ImageFilter.GaussianBlur(10))
    th.paste(sh, (xy[0] + 10, xy[1] + 14), sh); th.paste(fr, xy, fr)
card("hotends.jpg", 470, 6, (20, 370))
card("tools-cut-scrape-deburr.jpg", 470, -5, (40, 150))
card("calipers.jpg", 620, 3, (-10, 20))
d = ImageDraw.Draw(th)
def line(y, s, size, fill, x=970):
    f = ImageFont.truetype(B, size); d.text((x, y), s, font=f, fill=fill, anchor="ma", stroke_width=10, stroke_fill=(0, 0, 0))
line(70, "NEW", 92, WHITE); line(170, "PRINTER?", 92, WHITE)
line(320, "BUY", 130, YEL); line(455, "THESE 6", 118, YEL); line(580, "FIRST", 118, YEL)
th.save(os.path.join(D, "Christmas_Buying_Guide_Thumbnail.png")); th.save(os.path.join(D, "Christmas_Buying_Guide_Thumbnail.jpg"), quality=92)
print("ART_OK")
