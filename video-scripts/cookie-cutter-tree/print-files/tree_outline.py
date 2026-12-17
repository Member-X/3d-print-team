"""Original whimsical, droopy Christmas tree outline for the cookie cutter (about 56 x 89 mm).
Wavy, slightly leaning tiers; a tall top that tapers as it climbs and flops over to the LEFT, with a round ornament at its tip; a short trunk.
v2 2026-11-24: the top tapers more and leans the opposite way (user request).
v3 2026-11-25: ornament fully round underneath; the neck tapers more near the tip (user request).
Writes tree.svg (mm units), tree_preview.png and tree_points.json."""
import json, math, os
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))

def quad(p0, p1, p2, n=14):
    return [((1-t)**2*p0[0]+2*(1-t)*t*p1[0]+t*t*p2[0], (1-t)**2*p0[1]+2*(1-t)*t*p1[1]+t*t*p2[1]) for t in [i/n for i in range(1, n+1)]]

def arc(c, r, a0, a1, n=28):
    return [(c[0]+r*math.cos(math.radians(a0+(a1-a0)*i/n)), c[1]+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(1, n+1)]

BALL, R = (10.5, 18), 5.5
P = [(25, 95)]
P += [(25, 87)]
# bottom tier, left half: a droopy scalloped hem then up the side
P += quad((25, 87), (14, 90), (3, 86))
P += quad((3, 86), (9, 77), (15, 67))
P += quad((15, 67), (11, 68), (8, 64))        # tier 2 hem, left
P += quad((8, 64), (14, 55), (19, 46))
P += quad((19, 46), (15, 47), (13, 43))       # tier 3 hem, left
P += quad((13, 43), (19, 36), (24, 29))
# the top: a neck that follows a curved centre line, tapering from 10 mm at the tree to a thin tip,
# ending in a fully round ornament (v3: round underneath, thinner near the tip)
C0, C1, C2 = (29, 30), (31, 3), (BALL[0] + 2.5, BALL[1] - 2.5)
def neck_side(sign, n=60):
    out = []
    for i in range(n + 1):
        t = i / n
        x = (1-t)**2*C0[0] + 2*(1-t)*t*C1[0] + t*t*C2[0]
        y = (1-t)**2*C0[1] + 2*(1-t)*t*C1[1] + t*t*C2[1]
        tx = 2*(1-t)*(C1[0]-C0[0]) + 2*t*(C2[0]-C1[0])
        ty = 2*(1-t)*(C1[1]-C0[1]) + 2*t*(C2[1]-C1[1])
        L = math.hypot(tx, ty)
        w = NECK_BASE - (NECK_BASE - NECK_TIP) * t ** 0.6
        nx, ny = -ty / L, tx / L
        q = (x + sign * nx * w / 2, y + sign * ny * w / 2)
        if math.hypot(q[0]-BALL[0], q[1]-BALL[1]) < R:
            break
        out.append(q)
    return out
NECK_BASE, NECK_TIP = 10, 5
inner = neck_side(+1)
outer = neck_side(-1)
if inner[0][0] > outer[0][0]:
    inner, outer = outer, inner
P += inner
ang = lambda q: math.degrees(math.atan2(q[1]-BALL[1], q[0]-BALL[0]))
a_in, a_out = ang(inner[-1]), ang(outer[-1])
while a_out < a_in: a_out += 360
P += arc(BALL, R, a_in, a_out, 40)
P += outer[::-1][:-1]
P += [(34, 29)]
# right side going down, tiers lean a little to the right
P += quad((34, 29), (40, 36), (46, 42))
P += quad((46, 42), (43, 46), (40, 46))
P += quad((40, 46), (46, 56), (53, 63))
P += quad((53, 63), (49, 67), (45, 67))
P += quad((45, 67), (52, 77), (59, 85))
P += quad((59, 85), (46, 90), (34, 87))
P += [(34, 95)]

d = 'M ' + ' L '.join(f'{x:.2f} {y:.2f}' for x, y in P) + ' Z'
xs, ys = [p[0] for p in P], [p[1] for p in P]
W, H = max(xs) - min(xs), max(ys) - min(ys)
open(os.path.join(HERE, 'tree.svg'), 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W+4:.1f}mm" height="{H+4:.1f}mm" viewBox="{min(xs)-2:.2f} {min(ys)-2:.2f} {W+4:.2f} {H+4:.2f}"><path d="{d}" fill="#1f7a3a"/></svg>')
s = 8
im = Image.new('RGB', (int((W + 10) * s), int((H + 10) * s)), 'white')
ImageDraw.Draw(im).polygon([((x - min(xs) + 5) * s, (y - min(ys) + 5) * s) for x, y in P], fill='#2e8b3e', outline='black')
im.save(os.path.join(HERE, 'tree_preview.png'))
json.dump([[round(x, 2), round(y, 2)] for x, y in P], open(os.path.join(HERE, 'tree_points.json'), 'w'))
# narrowest part of the neck: shortest distance from the inner edge to the outer edge above the top tier
top = [p for p in P if p[1] < 29]
i0 = next(i for i, p in enumerate(P) if p == (24, 29)) if (24, 29) in P else 0
print(f'size {W:.1f} x {H:.1f} mm, {len(P)} points')
