"""Aquarium basketball hoop, 6 in (152.4 mm) from bottom of base to top of backboard.

Run with Python 3.12 (needs trimesh, manifold3d, numpy, Pillow):
    python build_hoop.py
Writes print-ready STLs to stl/, checks them, and renders preview.png.

Assembly frame: X = width, Y = depth (front is -Y), Z = up.
"""
from pathlib import Path

import manifold3d as m3d
import numpy as np
import trimesh
from manifold3d import CrossSection, Manifold
from PIL import Image, ImageDraw

HERE = Path(__file__).parent
STL = HERE / "stl"

# ---- main sizes (mm) ----
HEIGHT = 152.4
BOARD_W, BOARD_H, BOARD_T = 88.0, 55.0, 6.0
BOARD_Z = HEIGHT - BOARD_H          # bottom edge of backboard
LINE_W, LINE_H = 1.4, 0.6           # raised orange lines
POLE_W, POLE_D = 9.0, 7.0
CLEAR = 0.15                        # fit clearance per side
CHANNEL_DEPTH, CHANNEL_LEN = 2.5, 28.0
POLE_Y = BOARD_T - CHANNEL_DEPTH + POLE_D / 2
BASE_D, BASE_T = 70.0, 4.0
BOSS_D, BOSS_H, SOCKET_Z = 17.0, 12.0, 2.0
RIM_R, RIM_W, RIM_T = 18.0, 2.4, 2.5
RIM_GAP = 2.0                       # board face to back of rim
RIM_TOP = BOARD_Z + 8.0
TAB_W, TAB_DEPTH = 8.0, 2.4
NET_LEN, STRANDS, STRAND_R = 26.0, 12, 0.85


def box(x0, x1, y0, y1, z0, z1):
    return Manifold.cube((x1 - x0, y1 - y0, z1 - z0)).translate((x0, y0, z0))


def rounded_rect(w, h, r):
    return CrossSection.square((w - 2 * r, h - 2 * r), True).offset(
        r, m3d.JoinType.Round, circular_segments=48)


def upright(section, y0, y1):
    """Extrude an XZ outline (drawn in XY) so it spans y0..y1."""
    return Manifold.extrude(section, y1 - y0).rotate((90, 0, 0)).translate((0, y1, 0))


# ---- backboard ----
def backboard():
    zc = BOARD_Z + BOARD_H / 2
    body = upright(rounded_rect(BOARD_W, BOARD_H, 2.0), 0, BOARD_T).translate((0, 0, zc))
    # pole channel in the back, open at the bottom
    body -= box(-POLE_W / 2 - CLEAR, POLE_W / 2 + CLEAR,
                BOARD_T - CHANNEL_DEPTH - CLEAR, BOARD_T + 1,
                BOARD_Z - 1, BOARD_Z + CHANNEL_LEN + CLEAR)
    # pocket in the front for the rim tab
    body -= box(-TAB_W / 2 - CLEAR, TAB_W / 2 + CLEAR, -1, TAB_DEPTH + CLEAR,
                RIM_TOP - RIM_T - CLEAR, RIM_TOP + CLEAR)

    outer = rounded_rect(BOARD_W - 3.0, BOARD_H - 3.0, 1.2)
    border = outer - outer.offset(-LINE_W, m3d.JoinType.Miter)
    lines = upright(border, -LINE_H, 0).translate((0, 0, zc))
    sq_w, sq_h = 29.0, 23.0
    sq = CrossSection.square((sq_w, sq_h), True)
    hole = CrossSection.square((sq_w - 2 * LINE_W, sq_h - 2 * LINE_W), True)
    lines += upright(sq - hole, -LINE_H, 0).translate((0, 0, RIM_TOP + 0.3 + sq_h / 2))
    return body, lines


# ---- rim and net ----
def rim_and_net():
    cy = -(RIM_R + RIM_GAP)
    z0 = RIM_TOP - RIM_T
    ring = Manifold.cylinder(RIM_T, RIM_R, RIM_R, 96) - Manifold.cylinder(
        RIM_T + 2, RIM_R - RIM_W, RIM_R - RIM_W, 96).translate((0, 0, -1))
    rim = ring.translate((0, cy, z0))
    neck = box(-TAB_W / 2, TAB_W / 2, cy + RIM_R - 1.0, TAB_DEPTH, z0, RIM_TOP)
    neck -= Manifold.cylinder(RIM_T + 2, RIM_R - RIM_W, RIM_R - RIM_W, 96).translate(
        (0, cy, z0 - 1))
    rim += neck

    def radius(t):                       # flares at the top, straight at the bottom
        return 10.5 + (RIM_R - RIM_W / 2 - 10.5) * (1 - t) ** 2

    ball = Manifold.sphere(STRAND_R, 16)
    top = z0 + RIM_T / 2

    def rod(a, b):
        return Manifold.batch_hull([ball.translate(tuple(a)), ball.translate(tuple(b))])

    def point(angle, t):
        r = radius(t)
        return (r * np.cos(angle), cy + r * np.sin(angle), top - t * (NET_LEN + RIM_T / 2))

    angles = [2 * np.pi * i / STRANDS for i in range(STRANDS)]
    parts = []
    for a in angles:
        ts = np.linspace(0, 1, 15)
        parts += [rod(point(a, s), point(a, e)) for s, e in zip(ts[:-1], ts[1:])]
    for t in (0.5, 0.78):                # two hoops that tie the strands together
        steps = [2 * np.pi * i / 48 for i in range(49)]
        parts += [rod(point(s, t), point(e, t)) for s, e in zip(steps[:-1], steps[1:])]
    net = Manifold.batch_boolean(parts, m3d.OpType.Add)

    # colour split at the underside of the rim
    net_white = net.trim_by_plane((0, 0, -1), -z0)
    rim_orange = rim + net.trim_by_plane((0, 0, 1), z0)
    return rim_orange, net_white


# ---- pole and base ----
def pole():
    sec = rounded_rect(POLE_W, POLE_D, 0.8)
    top = BOARD_Z + CHANNEL_LEN
    return Manifold.extrude(sec, top - SOCKET_Z).translate((0, POLE_Y, SOCKET_Z))


def base():
    disc = Manifold.cylinder(BASE_T - 1.0, BASE_D / 2, BASE_D / 2, 128)
    disc += Manifold.cylinder(1.0, BASE_D / 2, BASE_D / 2 - 1.0, 128).translate(
        (0, 0, BASE_T - 1.0))
    disc += Manifold.cylinder(BOSS_H, BOSS_D / 2, BOSS_D / 2 - 0.8, 64)
    body = disc.translate((0, POLE_Y, 0))
    body -= box(-POLE_W / 2 - CLEAR, POLE_W / 2 + CLEAR,
                POLE_Y - POLE_D / 2 - CLEAR, POLE_Y + POLE_D / 2 + CLEAR,
                SOCKET_Z, BOSS_H + 1)
    return body


def to_mesh(m):
    g = m.to_mesh()
    return trimesh.Trimesh(np.array(g.vert_properties)[:, :3], np.array(g.tri_verts))


# ---- preview renderer (painter's algorithm, no GPU needed) ----
def render(items, azim, elev, size=900):
    a, e = np.radians(azim), np.radians(elev)
    fwd = np.array([np.sin(a) * np.cos(e), np.cos(a) * np.cos(e), -np.sin(e)])
    right = np.array([np.cos(a), -np.sin(a), 0])
    up = np.cross(right, fwd)
    tris, cols = [], []
    light = np.array([-0.4, -0.7, 0.6]) / np.linalg.norm([-0.4, -0.7, 0.6])
    for mesh, colour in items:
        v, f = trimesh.remesh.subdivide_to_size(mesh.vertices, mesh.faces, 3.0)
        t = v[f]
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
        keep = n @ fwd < 0
        shade = 0.45 + 0.55 * np.clip(n[keep] @ light, 0, 1)
        tris.append(t[keep])
        cols.append(np.clip(np.outer(shade, colour), 0, 255))
    t, c = np.concatenate(tris), np.concatenate(cols).astype(int)
    centre = np.array([0, 0, HEIGHT / 2])
    s = 2 * size * 0.92 / (HEIGHT * 1.05)          # drawn at 2x, then shrunk
    px = (t - centre) @ right * s + size
    py = size - (t - centre) @ up * s
    order = np.argsort(-(t.mean(axis=1) @ fwd))
    img = Image.new("RGB", (2 * size, 2 * size), (150, 185, 200))
    d = ImageDraw.Draw(img)
    for i in order:
        d.polygon(list(zip(px[i], py[i])), fill=tuple(c[i]))
    return img.resize((size, size), Image.LANCZOS)


def main():
    STL.mkdir(exist_ok=True)
    board, lines = backboard()
    rim, net = rim_and_net()
    parts = {"backboard_white": board, "backboard_lines_orange": lines,
             "rim_orange": rim, "net_white": net,
             "pole_black": pole(), "base_black": base()}

    # print orientation: (rotation, parts that share one coordinate frame)
    prints = {
        "1_backboard": ((-90, 0, 0), ["backboard_white", "backboard_lines_orange"]),
        "2_rim_and_net": ((180, 0, 0), ["rim_orange", "net_white"]),
        "3_pole": ((90, 0, 0), ["pole_black"]),
        "4_base": ((0, 0, 0), ["base_black"]),
    }
    for name, (rot, members) in prints.items():
        turned = {m: parts[m].rotate(rot) for m in members}
        whole = Manifold.batch_boolean(list(turned.values()),
                                       m3d.OpType.Add)
        x0, y0, z0, x1, y1, z1 = whole.bounding_box()
        shift = (-(x0 + x1) / 2, -(y0 + y1) / 2, -z0)
        to_mesh(whole.translate(shift)).export(STL / f"{name}.stl")
        if len(members) > 1:
            for m in members:
                to_mesh(turned[m].translate(shift)).export(STL / f"{name}__{m}.stl")
        mesh = trimesh.load(STL / f"{name}.stl")
        print(f"{name}: size {np.round(mesh.extents, 1)} mm, watertight={mesh.is_watertight}, "
              f"bodies={len(whole.decompose())}, "
              f"solid PETG {mesh.volume * 1.27 / 1000:.1f} g")

    groups = {"board": board + lines, "rim": rim + net,
              "pole": parts["pole_black"], "base": parts["base_black"]}
    names = list(groups)
    for i, a in enumerate(names):
        for b in names[i + 1:]:
            v = (groups[a] ^ groups[b]).volume()
            if v > 0.01:
                print(f"OVERLAP {a}/{b}: {v:.2f} mm3")
    lo = min(g.bounding_box()[2] for g in groups.values())
    hi = max(g.bounding_box()[5] for g in groups.values())
    print(f"assembled height {hi - lo:.1f} mm = {(hi - lo) / 25.4:.2f} in")

    colours = {"backboard_white": (238, 238, 232), "backboard_lines_orange": (240, 150, 20),
               "rim_orange": (240, 140, 15), "net_white": (240, 240, 240),
               "pole_black": (45, 45, 48), "base_black": (45, 45, 48)}
    items = [(to_mesh(parts[k]), np.array(v)) for k, v in colours.items()]
    views = [render(items, 0, 8), render(items, 32, 18), render(items, 145, 22)]
    sheet = Image.new("RGB", (2700, 900))
    for i, v in enumerate(views):
        sheet.paste(v, (i * 900, 0))
    sheet.save(HERE / "preview.png")


if __name__ == "__main__":
    main()
