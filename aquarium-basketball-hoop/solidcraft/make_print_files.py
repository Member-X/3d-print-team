"""Turn SolidCraft's per-body STL exports into print-ready files.

    python make_print_files.py <folder with Board.stl, Border.stl, ...>
Needs trimesh, manifold3d, numpy (Python 3.12).
"""
import sys
from pathlib import Path

import manifold3d as m3d
import numpy as np
import trimesh

src, out = Path(sys.argv[1]), Path(__file__).parent / "stl"
out.mkdir(exist_ok=True)

# name: (rotation into print orientation, {colour: bodies})
PRINTS = {
    "1_backboard": ((-90, 0, 0), {"white": ["Board"], "orange": ["Border", "Square"]}),
    "2_rim_and_net": ((180, 0, 0), {"orange": ["Rim"], "white": ["Net"]}),
    "3_pole": ((90, 0, 0), {"black": ["Pole"]}),
    "4_base": ((0, 0, 0), {"black": ["Base"]}),
}


def load(name):
    t = trimesh.load(src / f"{name}.stl")
    assert t.is_watertight, f"{name} is not watertight"
    return m3d.Manifold(m3d.Mesh(np.array(t.vertices, np.float32),
                                 np.array(t.faces, np.uint32)))


def save(m, path):
    g = m.to_mesh()
    t = trimesh.Trimesh(np.array(g.vert_properties)[:, :3], np.array(g.tri_verts))
    t.export(path)
    return t


def add(parts):
    return m3d.Manifold.batch_boolean(parts, m3d.OpType.Add)


for name, (rot, colours) in PRINTS.items():
    groups = {c: add([load(b) for b in bodies]).rotate(rot) for c, bodies in colours.items()}
    whole = add(list(groups.values()))
    x0, y0, z0, x1, y1, z1 = whole.bounding_box()
    shift = (-(x0 + x1) / 2, -(y0 + y1) / 2, -z0)
    mesh = save(whole.translate(shift), out / f"{name}.stl")
    if len(groups) > 1:
        for c, part in groups.items():
            save(part.translate(shift), out / f"{name}__{c}.stl")
    print(f"{name}: {np.round(mesh.extents, 1)} mm, watertight={mesh.is_watertight}, "
          f"pieces={len(whole.decompose())}")
