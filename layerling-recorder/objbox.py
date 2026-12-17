"""Bounding box of the coloured model in a Layerling screenshot (grid, text and thin lines removed). Prints JSON.
Orange/gold model faces look like the gold build-plate grid in colour, so gold pixels count only where they form
big solid areas (box faces); thin grid lines and the design-name lettering are eroded away."""
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage
im = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(np.int16)
x0, y0, x1, y1 = map(int, sys.argv[2:6])
a = im[y0:y1, x0:x1]
mx, mn = a.max(2), a.min(2)
col = ((mx - mn) > 70) & (mx > 60)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
gold = col & (R >= G) & (G >= B) & (G > 0.62 * R)
m = col & ~gold
m = ndimage.binary_erosion(m, iterations=4)
g = ndimage.binary_erosion(gold, iterations=12)                  # only solid gold areas (faces) survive
g = ndimage.binary_dilation(g, iterations=12) & gold
m = m | g
lab, n = ndimage.label(m)
if n:
    sz = ndimage.sum(m, lab, range(1, n + 1)); keep = [i + 1 for i, v in enumerate(sz) if v >= max(400, 0.04 * sz.max())]
    m = np.isin(lab, keep)
ys, xs = np.nonzero(m)
if len(xs) < 50: print(json.dumps(None)); sys.exit()
print(json.dumps([int(xs.min()) + x0 - 4, int(ys.min()) + y0 - 4, int(xs.max()) + x0 + 4, int(ys.max()) + y0 + 4]))
