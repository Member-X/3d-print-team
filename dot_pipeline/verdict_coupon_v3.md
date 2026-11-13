# Rice Strainer FIT COUPON v3 - verdict

Date 2026-10-24. File: `outputs/rice_strainer/rice_strainer_v2_fit_coupon_v3.stl`. Details in `tests.md`. Previous coupon v2 verdict in `verdict_coupon_v2.md`.

## VERDICT

- Printability: PASS. Prints as modelled on the P2S, no supports.
- Fit-test design for radius (pieces A to E): FAIL. As designed, A to E cannot tell the boss the riser radius. Routes to the Planner (spec section 8c), not to the coder: the coder built what the spec asked.
- Height ladder (F to I) and hole strip: PASS, usable.
- Gate on ESTIMATED pot dimensions: still open (no written boss acceptance on file), and made worse by the radius-design flaw.

Recommendation: print F, G, H, I and the strip now if the boss wants something on the printer (about 20 g, short job). Do NOT print A to E expecting a radius answer.

## Printability results (all MEASURED from the STL)
- Watertight, consistent winding, 10 bodies, 220.2 x 177.18 x 9.00 mm, lowest point Z 0, 12.67 mm minimum gap, 18 mm spare each side on a 256 bed.
- Skirt outer radii exactly 84.0 / 85.5 / 87.0 / 88.5 / 90.0 (A to E) and 85.5 (F to I); skirt thickness 2.00 mm; skirt heights 4.5 (A to E), 3.0 / 4.0 / 5.0 / 6.0 (F to I). All match the key.
- Plate field 2.4 mm, border and tab 3.0 mm. One flat bed face per body, 1,160 to 1,430 mm2. Overhang area about 110 to 124 mm2 per piece (dimple dish, letter pockets, rounded skirt top): short bridges, no supports.
- Letters A to I: 6 mm, open pockets about 0.6 mm deep, strokes about 1.2 mm (3 nozzle lines), read correctly (not mirrored) when the part is viewed from the bed side.
- Strip: 52 x 22 x 2.4, 32 holes, inlets 1.6 / 1.8 / 2.0 / 2.2 (bed mouth 2.0 to 2.6), linear taper, no overhang; webs 1.9 to 2.3 mm (derived); label to hole 1.95 mm; label to edge 1.23 mm.

## Why A to E fail as a radius gauge (the one real problem)
Each piece has a 30 degree skirt arc, about 43 mm long. A short arc nests inside a bigger circle by shifting toward the pot centre. In a simulation using the STL footprints and the ledge annulus (width 4.7), every piece A to E fits every riser radius from 84 to 90 (E in an 84 riser: shifted about 8.6 mm, touching at the two skirt ends only). So nothing "will not drop in", and the spec's reading rule ("largest that drops in is the lower bound, the next that will not is the upper bound") has no upper bound. The boss would read "R_riser at least 90", the Planner would size the real 180 degree skirt at about 89.5, and the real part would not seat. This is an ESTIMATED-dimension and spec-design failure; send it back to the Planner.

## Specific fixes (route to Planner, then Coder)
1. Replace A to E with long-arc or opposed-arc gauges: two 20 to 30 degree skirt arcs on opposite sides of a diameter (centre to centre 2 x R_out), joined by a 12 x 2.4 mm bar, tab flat on the rim at each end. This fits only if R_out <= R_riser (within about 0.2 mm). About 180 x 35 mm each; 6 to 7 fit on one 256 mm plate (pitch about 34 mm), F to I plus strip on a second plate.
2. Widen the radius range: R_out about 82.5 to 91.5 in 1.5 mm steps (7 gauges). The current 84 to 90 equals the stated tolerance with zero margin, and the real range is wider (ring width +/-2 mm gives 83.4 to 90.6, the boss's own 185 to 195 mm rim diameter guess puts R_riser at 88 to 93).
3. Height ladder: keep 3.0 / 4.0 / 5.0 / 6.0 plus B at 4.5 (that gives 0.5 mm steps around nominal), and consider 2.0 and 7.0 for margin. Note F to I are sector pieces and so seat in almost any pot: they hide a too-small riser, so read them only for height.
4. Faster and better: one caliper reading of the riser inner diameter (or the ruler-on-rim photo, spec section 10). It retires the radius and ledge-width unknowns directly and makes the ladder unnecessary. A written boss acceptance is also needed if A to E are printed anyway.
5. Keep `coupon_v3_key.txt` with the plate (the pieces carry only a letter). Photograph the plate next to the key.
6. Minor: dimple dish is shallow (about 0.8 to 0.9 mm over about 9 mm) and may print rough; use 0.6 mm depth if so. Chamfer on strip hole mouth not modelled (ignore).
7. PETG only. Not PLA.

## Not measured
Slicer run (the Bash tool was denied before the last strip script, and I did not work around it); strip glyph stroke width; split of overhang area by source; stress at tab root fillets; .step/.3mf/.f3d contents (STL only).

## If the boss prints the plate anyway, how to read it
See the final summary message for the guide (also summarised in tests.md T7 and T8).

## Tool note
Bash worked for three python runs, then was denied for the fourth (`coupon_v3_check4.py`). I did not retry by other means.
