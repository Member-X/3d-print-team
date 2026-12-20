# Aquarium basketball hoop (6 in)

A fish tank decoration, 152.4 mm from the bottom of the base to the top of the backboard.
Sizes were estimated from reference photos; nothing was measured.

![preview](preview.png)

## Parts (in `stl/`, already in print orientation)

| File | Colour | Size (mm) | Colour change |
|---|---|---|---|
| `1_backboard.stl` | white, orange lines | 88 x 55 x 6.6 | switch to orange at 6.0 mm |
| `2_rim_and_net.stl` | orange rim, white net | 36 x 40 x 29 | switch to white at 2.5 mm |
| `3_pole.stl` | black | 123 x 9 x 7 | none |
| `4_base.stl` | black | 70 round x 12 | none |

With an AMS, load the two `__` files of a part together as one object with multiple parts
instead of changing filament by height.

## Print settings

- PETG (PLA softens and breaks down over time under water). 0.2 mm layers, 0.4 mm nozzle.
- Base and pole: 100% infill, so no trapped air makes the hoop float.
- Backboard: 4 walls, 100% infill.
- Rim and net: no supports, add a 5 mm brim, slow the outer wall to about 30 mm/s.
- No supports on any part.

## Assembly

1. Press the pole into the square socket in the base.
2. Press the top of the pole into the channel on the back of the backboard.
3. Press the rim tab into the slot on the front of the backboard.
4. If a joint is loose, use a dab of cyanoacrylate (super glue) gel and let it cure fully,
   then rinse, before it goes in the tank.

Bury the base under the gravel. File or sand any sharp bits on the net, since
long-finned fish such as bettas tear easily.

## Changing sizes

Edit the numbers at the top of `build_hoop.py` and run it with Python 3.12
(needs `trimesh`, `manifold3d`, `numpy`, `Pillow`). Fit clearance is `CLEAR` (0.15 mm per side).

## SolidCraft version (`solidcraft/`)

The same hoop rebuilt in SolidCraft: `hoop.sc` (open in SolidCraft, with the feature timeline),
`hoop.step` for other CAD programs, and print-ready STLs in `solidcraft/stl/` with the same names
and settings as above. To remake those STLs after an edit, export each body (Board, Border,
Square, Rim, Net, Pole, Base) as STL and run `solidcraft/make_print_files.py <that folder>`.
