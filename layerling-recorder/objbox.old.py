"""Bounding box of the coloured model in a Layerling screenshot (grid, text and thin lines removed). Prints JSON."""
import sys, json, numpy as np
from PIL import Image
im = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(np.int16)
x0, y0, x1, y1 = map(int, sys.argv[2:6])          # region to search
a = im[y0:y1, x0:x1]
mx, mn = a.max(2), a.min(2)
m = ((mx - mn) > 70) & (mx > 60)                  # strongly coloured pixels
R, G, B = a[..., 0], a[..., 1], a[..., 2]
m &= ~((R >= G) & (G >= B) & (G > 0.62 * R))      # drop the gold build plate, its grid and the design-name text
for _ in range(4):                                # erode: drop grid lines, axis lines, text
    m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
from scipy import ndimage
lab, n = ndimage.label(m)
if n:                                             # keep blobs of real size (drops leftover axis and grid bits)
    sz = ndimage.sum(m, lab, range(1, n + 1)); keep = [i + 1 for i, v in enumerate(sz) if v >= max(400, 0.08 * sz.max())]
    m = np.isin(lab, keep)
ys, xs = np.nonzero(m)
if len(xs) < 50: print(json.dumps(None)); sys.exit()
print(json.dumps([int(xs.min()) + x0 - 4, int(ys.min()) + y0 - 4, int(xs.max()) + x0 + 4, int(ys.max()) + y0 + 4]))
