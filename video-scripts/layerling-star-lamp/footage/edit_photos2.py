"""Clean up the assembly photos (footage/_video/photos2) for the moon lamp video.
Each photo: crop out the clutter (printer top, logo knob), gentle white balance + contrast + sharpen,
then make a 1920x1080 frame (photo centred on a soft blurred copy of itself) and a 1080x1920 Short frame."""
import os
from PIL import Image, ImageOps, ImageFilter, ImageEnhance, ImageStat

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "_video", "photos2")
OUT = os.path.join(HERE, "photos2-edited")
os.makedirs(OUT, exist_ok=True)

# (file, name, crop box as fractions x0,y0,x1,y1, mode) ; mode "day" = neutral white balance, "lit" = keep the warm glow
SHOTS = [
    ("PXL_20261124_225413805.MP.jpg", "01-plug-at-drop-hole", (0, 0, 1, 0.84), "day"),
    ("PXL_20261124_225416474.MP.jpg", "02-plug-going-down", (0, 0, 1, 0.84), "day"),
    ("PXL_20261124_225417738.jpg", "03-plug-through", (0, 0, 1, 0.84), "day"),
    ("PXL_20261124_225446826.MP.jpg", "04-button-box-going-in", (0, 0, 1, 0.88), "day"),
    ("PXL_20261124_225506806.MP.jpg", "05-button-box-through", (0, 0, 1, 0.82), "day"),
    ("PXL_20261124_225533940.MP.jpg", "06-light-going-in", (0, 0, 1, 0.86), "day"),
    ("PXL_20261124_225601530.MP.jpg", "07-light-seated", (0, 0.05, 1, 0.82), "day"),
    ("PXL_20261124_225609088.MP.jpg", "08-shade-on", (0.12, 0, 1, 0.63), "day"),
    ("PXL_20261124_225631354.MP.jpg", "09-lamp-lit", (0.12, 0, 1, 0.65), "lit"),
    ("PXL_20261124_225702556.MP.jpg", "10-lamp-lit-dark", (0.32, 0, 1, 0.80), "lit"),
]


def grade(im, mode):
    if mode == "day":
        # partial gray-world white balance: pull the warm/grey cast toward neutral
        r, g, b = ImageStat.Stat(im).mean
        m = (r + g + b) / 3
        f = [1 + 0.6 * (m / c - 1) for c in (r, g, b)]
        ch = [c.point(lambda v, k=k: min(255, int(v * k))) for c, k in zip(im.split(), f)]
        im = Image.merge("RGB", ch)
        im = ImageOps.autocontrast(im, cutoff=(0.5, 0.3))
        im = ImageEnhance.Brightness(im).enhance(1.04)
        im = ImageEnhance.Color(im).enhance(1.05)
    else:
        im = ImageOps.autocontrast(im, cutoff=(0.3, 0.05))
        im = ImageEnhance.Contrast(im).enhance(1.06)
        im = ImageEnhance.Color(im).enhance(1.08)
    return im.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=3))


def frame(photo, W, H):
    bg = ImageOps.fit(photo, (W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(40))
    bg = ImageEnhance.Brightness(bg).enhance(0.55)
    p = photo.copy()
    p.thumbnail((W, H), Image.LANCZOS)
    if p.size[0] < W * 0.97 and p.size[1] < H * 0.97:  # small crop: scale up to fill one side
        s = min(W / photo.width, H / photo.height)
        p = photo.resize((int(photo.width * s), int(photo.height * s)), Image.LANCZOS)
    # soft shadow behind the photo
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    x, y = (W - p.width) // 2, (H - p.height) // 2
    box = Image.new("RGBA", p.size, (0, 0, 0, 150))
    sh.paste(box, (x + 10, y + 14))
    sh = sh.filter(ImageFilter.GaussianBlur(18))
    out = bg.convert("RGBA")
    out.alpha_composite(sh)
    out.paste(p, (x, y))
    return out.convert("RGB")


# tighter crops for the 16:9 frames (less empty wall, bigger subject)
WIDE = {"01": (0, 0.22, 1, 0.84), "02": (0, 0.22, 1, 0.84), "03": (0, 0.22, 1, 0.84), "04": (0, 0.25, 1, 0.88),
        "05": (0, 0.25, 1, 0.82), "06": (0, 0.2, 1, 0.86), "07": (0, 0.3, 1, 0.82)}
for f, name, box, mode in SHOTS:
    src = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f))).convert("RGB")
    w, h = src.size

    def cut(b):
        return grade(src.crop((int(b[0] * w), int(b[1] * h), int(b[2] * w), int(b[3] * h))), mode)
    im = cut(box)
    im.save(os.path.join(OUT, f"{name}-photo.jpg"), quality=92)
    frame(cut(WIDE.get(name[:2], box)), 1920, 1080).save(os.path.join(OUT, f"{name}-16x9.jpg"), quality=92)
    frame(im, 1080, 1920).save(os.path.join(OUT, f"{name}-9x16.jpg"), quality=92)
    print("ok", name, im.size)
