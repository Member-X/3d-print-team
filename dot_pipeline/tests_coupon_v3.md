# Rice Strainer FIT COUPON v3 - test results

Date 2026-10-24. Spec: specs.md revision 4 (coupon v3, section 8c). File tested: `outputs/rice_strainer/rice_strainer_v2_fit_coupon_v3.stl` (STL only; .step/.3mf/.f3d not opened; `coupon_v3_key.txt` and `build_coupon_fusion_v3.py` not re-audited line by line).
Method: trimesh + shapely under `python -I`. Scripts (outside the output folder) in `H:\ClaudeStuff\3d-print-team\qa_scripts\`: `coupon_v3_check.py`, `coupon_v3_check2.py` (existing, reused), `coupon_v3_check3.py` (new: overhangs, letters, drop-in simulation). `coupon_v3_check4.py` (strip webs and label strokes) was written but the Bash tool was DENIED before it could run, and I did not work around the denial, so its items are marked NOT RE-MEASURED.
Printer assumptions: Bambu P2S, 0.4 mm nozzle, PETG, 0.16 mm layers, no supports. Previous coupon v2 results preserved in `tests_coupon_v2.md`; Lip Ornament in `tests_lip_ornament.md`.
Tags: MEASURED = from the STL this pass. DERIVED = arithmetic. NOT MEASURED = not checked.

## 0. Gate: ESTIMATED dimensions that mate with the pot

Still ESTIMATED or DERIVED-with-large-tolerance in rev 4: `R_riser` 87.0 +/-3, `R_ledge_in` 82.3 +/-3, `h_step` 4.5 +/-1.5, ring width 4.5, ledge width 4.7. `R_rim_out` 91.5 +/-3 is MEASURED by eye with parallax. Boss's own by-eye guess (185 to 195 mm rim diameter) disagrees with the spec reading (183).
- The coupon is the vehicle meant to retire these, so printing it on estimates is the intended use. No written boss acceptance of the risk is on file (a coordinator message is not acceptance). Status: NOT RESOLVED, but see T6: the A to E radius pieces cannot retire R_riser at all, so the gate is not closed by printing this plate.
- Any radius result from A to E traces to the ESTIMATED radius and the coupon design, so it routes to the Planner, not the coder.

## T1 Mesh integrity: PASS (MEASURED)

| Check | Result |
|---|---|
| Watertight / winding consistent | yes / yes |
| Faces, volume | 45,682 faces, 40,441 mm3 (about 51 g solid PETG; spec estimate about 55 g) |
| Bodies | 10, each watertight (9 sector pieces + 1 strip). Coder said 10: matches |
| Bounding box | 220.2 x 177.18 x 9.00 mm (X -110.1..110.1, Y -88.59..88.59). Coder: 220.2 x 177.2 x 9.0: matches |
| Lowest point | Z = 0. Matches spec section 5 |
| Min footprint gap between bodies | 12.67 mm (spec needs 8). PASS |

Bodies and heights (MEASURED, letters read from the mesh): A..E Z 7.5; F 6.0; G 7.0; H 8.0; I 9.0; strip 2.4. All equal 3.0 (plate in print pose) plus skirt height 4.5 / 4.5 / 4.5 / 4.5 / 4.5 / 3.0 / 4.0 / 5.0 / 6.0. Matches the key.

## T2 Bed fit on 256 x 256: PASS (MEASURED)
220.2 x 177.2 mm: 17.9 mm spare each side in X, 39 mm each side in Y. Tallest piece 9.0 mm.

## T3 Skirt radii, thickness, plate (MEASURED)

| Piece | Spec R_out | Measured R_out (corner half-width) | Radial thickness on centreline | Skirt height above border |
|---|---|---|---|---|
| A | 84.0 | 84.00 | 2.00 | 4.5 |
| B | 85.5 | 85.50 | 2.00 | 4.5 |
| C | 87.0 | 87.00 | 2.00 | 4.5 |
| D | 88.5 | 88.50 | 2.01 | 4.5 |
| E | 90.0 | 90.00 | 2.00 | 4.5 |
| F | 85.5 | 85.50 | 2.00 | 3.0 |
| G | 85.5 | 85.50 | 2.00 | 4.0 |
| H | 85.5 | 85.50 | 2.00 | 5.0 |
| I | 85.5 | 85.50 | 2.00 | 6.0 |

- Plate field: solid from bed to Z 2.40 (probe off-letter), i.e. 2.4 mm. Border: solid to Z 2.95 to 3.0, i.e. 3.0 mm (borders and tabs). PASS
- Tab underside (use-pose) flat at print Z 3.0: area 87 to 93 mm2 at Z 3.05 is the skirt only, so the tab is flush at 3.0. PASS
- Bed-side edge rounding present: footprint at Z 0.02 is about 5 percent smaller than at Z 0.5, consistent with the 1.0 mm fillets. Fine.
- Skirt 2.0 mm is 5 lines at 0.4 mm. PASS against the 0.8 mm floor.

## T4 Bed contact, overhangs, bridging (MEASURED geometry; slicer NOT RUN)

| Piece | Bed contact mm2 | Down-facing > 45 deg faces above bed mm2 |
|---|---|---|
| A | 1164 | 118 |
| B | 1226 | 124 |
| C | 1299 | 119 |
| D | 1363 | 121 |
| E | 1434 | 121 |
| F | 1234 | 116 |
| G | 1228 | 122 |
| H | 1229 | 119 |
| I | 1239 | 110 |
| Strip | 951 | 60 |

- Every body has one flat, large face on the bed (about 1,160 to 1,430 mm2 for sector pieces). Matches spec print orientation. Adhesion PASS. A 5 mm brim only if corners lift (the sharp sector corners are the likeliest spot).
- The 110 to 124 mm2 of overhang area per sector piece is the dimple dish, the letter pocket ceilings, and the rounded skirt-top fillet. I did not split it by source (NOT MEASURED). Dimple dish: bed-side opening about 6.9 x 8.9 mm, depth about 0.8 to 0.9 mm (rough; the spec asked for 0.8). Shallow cap (about 22 degree wall at the rim) steps in about 0.4 mm per 0.16 mm layer at its edge, i.e. one full line width of overhang per layer: marginal and may print rough or stringy; cosmetic, does not affect fit. If rough, use 0.6 mm depth (spec R6). Letter pockets bridge only about 1.2 mm. PASS, no supports needed.
- Skirt and border walls are vertical (print Z up). No unsupported spans elsewhere. PASS
- Slicer not run: first-layer, seam, and the dimple bridge quality are NOT MEASURED.

## T5 Letters (MEASURED, rendered from the section at Z 0.3 and viewed from below)

- One letter per sector piece, 6.0 mm tall (4.1 to 6.0 mm wide; I is a bare 1.2 x 6.0 mm bar), cut into the part: open pocket from the bed up to about Z 0.63 (0.6 mm spec; about 4 layers at 0.16). Open recesses: YES, open at the bed face.
- Reading direction: viewed from beneath the bed face (which is how the boss sees the use-pose top after flipping the part), A B C D E F G H I all read correctly, none mirrored. PASS. (Seen from above in a slicer preview they will appear mirrored; that is expected for bed-face engraving.)
- Stroke width: the recess strokes are about 1.2 mm (the I bar is 1.21 mm), i.e. 3 lines of 0.4 mm. Comfortably above the nozzle width. (My erosion test reported 1.25 to 1.45 mm, which is the widest part of a stroke at curves; the 1.21 mm bar is the representative stroke.) PASS
- The key says 6 mm single letters; spec 8c said engrave `R85.5 H4.5` at 3.5 mm. The coder deviated to single letters plus a key file. Not a fault, but the boss must keep `coupon_v3_key.txt` with the plate, or write it on the bag. Recommend the boss photograph the plate next to the key.
- Letter pocket to border or dimple clearance: letters sit at about r 70, dimple at the tab; no overlap seen. PASS.

## T6 Hole strip (partly re-measured this pass; webs and label strokes NOT RE-MEASURED)

- 52.0 x 22.0 x 2.4 mm. 32 holes, 8 per field, 4 fields. MEASURED.
- Inlet (print Z 2.35): 1.60 / 1.80 / 2.00 / 2.20 mm, 8 each. Bed mouth (Z 0.05): 1.99 / 2.19 / 2.39 / 2.59 mm. Mid-height 1.75 / 1.95 / 2.14 / 2.34 mm: linear taper, narrower upward in print pose, no overhang. PASS
- Webs: DERIVED from the 4.5 mm pitch: 2.3 mm at the inlet, 1.9 mm at the bed mouth, well above 0.8 mm. (v2 build measured the same; layout unchanged.)
- Label to nearest hole: 1.95 mm (MEASURED by `coupon_v3_check2.py`). Label to plate edge: 1.23 mm (MEASURED). PASS
- Label glyph stroke width on the strip: NOT RE-MEASURED (check4 denied). v2 notes bold 4.5 mm digits are about 0.6 to 0.8 mm strokes: legible but at 1.5 to 2 lines. Print the strip first or read the labels under a light.
- 0.4 x 45 degree top chamfer not modelled (plain taper). Does not affect what the strip tests.
- Spec said "pick the largest size that holds whole grain": grain is 7 x 2.5 mm; a 2.2 inlet (2.6 bed mouth) is above the 2.5 mm grain width, so the strip will show clearly that 2.2 loses grain if the grain turns on edge. Good test.

## T7 Fit test, the real question: does A to E bracket R_riser? FAIL (design flaw, MEASURED by simulation)

Each sector piece has only a 30 degree arc skirt (chord about 43 mm). I placed each skirt footprint (from the STL, section at print Z 3.75) into a pot ledge annulus (outer R = R_riser, inner R = R_riser minus 4.7, the spec ledge width) and searched for any sliding position along the piece axis.

Result: every piece A to E fits every R_riser from 84 to 90 (even E, R_out 90.0, in an 84.0 riser, by sitting shifted about 8.6 mm toward the pot centre, resting on the ledge, touching the wall only at the two skirt ends). Reason: a short arc has a tiny sagitta (about 3 mm), so it nests inside a larger circle by shifting inward. The cost: the piece sits off-centre, with contact at two points, and the gap at its middle is only about 0.035 x the radius excess, i.e. under 0.3 mm.
- Consequence for the reading rule in spec 8c ("largest piece that drops in without forcing gives a lower bound; the next one that will not drop gives an upper bound"): there is no piece that will not drop in. The boss will see A to E all "drop in", the rule will say R_riser >= 90, the Planner will then set R_plate about 89.5, and the real part is a 180 degree arc (half-disc), which will NOT seat in the pot. This failure traces to the coupon design in the spec (section 8c, 30 degree sector), not to a modelling error: the coder built exactly what the spec asked. Route to the Planner.
- The only usable radius signal from this plate is how the piece sits (centred with a uniform gap, or touching at two ends and gapping in the middle, or rocking), which is subtle, judged by eye, and not what the spec describes. It cannot give the +/-0.75 mm bracket the spec claims.
- Side benefit: because the sectors are so tolerant, F to I (R_out 85.5) will seat in almost any pot in range, so the height ladder (F to I) stays useful across the whole 84 to 90 uncertainty. The same tolerance makes F to I hide a too-small riser. Mention it when reading results (see boss guide).
- What would work instead: a skirt that is a long arc, or two arcs on opposite sides of a diameter joined by a bridge bar (a dumbbell gauge): two 20 to 30 degree skirt arcs 2 x R_out apart, joined by a 12 mm wide, 2.4 mm thick bar, with a tab flat on the rim at each end. Such a gauge fits only if R_out <= R_riser (within about 0.2 mm), so "largest that drops in" really is a bound. Six or seven of them, each about 180 x 35 mm, stack on a 256 mm bed (pitch about 34 mm): it needs one plate for gauges and a second plate for F to I plus the strip. Alternatively, ask the boss for one caliper reading of the riser inner diameter, which beats the whole ladder (spec 10 item 2).

## T8 Does the 84 to 90 ladder and the 3 to 6 height ladder bracket the pot uncertainty? (MEASURED/DERIVED against spec numbers)

Pot data in spec: R_rim_out 91.5 +/-3; riser 87.0 +/-3; ledge opening 82.3 +/-3; step height 4.5 +/-1.5; rim-to-ledge strip 9.2 +/-1 measured.
- Radius, nominal range 84 to 90: the ladder spans exactly 87 +/-3 with zero spare at both ends. If R_riser were 84.0, A has zero clearance; if 90.0, E has zero clearance and nothing above exists. Not a bracket, a coin flip at the edges.
- But 87 +/-3 understates the real range. R_riser = R_rim_out minus ring width (4.5, ESTIMATED to +/-2): combined tolerance is about +/-3.6 (quadrature), i.e. 83.4 to 90.6. The ring width could be 2 to 8 mm (bead plus groove), giving 80 to 93 at the extremes.
- The boss's own by-eye rim diameter of 185 to 195 would put R_rim_out at 92.5 to 97.5 and R_riser at 88 to 93: half of that is above the top of the ladder. The ladder cannot see it.
- Ledge width: ladder is keyed by R_out only. Whether the 2.0 mm foot actually lands on the ledge depends on R_ledge_in, which the coupon does not test directly. The foot inner edge is R_out minus 2.0 (82.0 to 88.0 for A..E). If the ledge opening is at the high end of 82.3 +/-3 (85.3), A's foot (82.0 to 84.0) falls into the opening and bridges nothing; the tab then carries it and the height ladder reads wrong. Spec 8c mentions this ("a foot that sits in the opening"), but nothing quantifies it.
- Step height 4.5 +/-1.5 (3.0 to 6.0): the F to I ladder (3.0 / 4.0 / 5.0 / 6.0) covers the range exactly, again with zero spare at the ends. If h_step is 2.5 or 6.5 the right answer is outside the ladder and every piece fails the same way. Resolution 1.0 mm steps (4.0, 5.0 are the useful ones around 4.5 with 4.5 itself being on piece A to E; but those are on different radii so heights cannot be compared across pieces). Add a 4.5 mm piece at 85.5 (B already is 85.5 / 4.5; so G=4.0, B=4.5, H=5.0 gives 0.5 mm steps around nominal. Good) and 2.0 and 7.0 for margin if material is cheap.
- Rim-to-ledge strip 9.2 +/-1 is the only tight number; it sets ring width plus ledge width = 9.2 and the coupon does not exploit it. A single caliper reading of ring width (rim top flat) would pin the whole set.

What is missing from the coupon altogether:
1. A 180 degree (or opposed pair) arc to test radius (T7). Most important.
2. Ledge opening / foot-on-ledge test with a plain way to read it (e.g. foot of 4 mm wide on one piece).
3. Pot interior diameter 10 to 15 mm below the ledge for the dam (R4): not testable on this plate.
4. Lug/handle/spout at the tab positions (edge case 5), pot ovality: only a 30 degree patch is tested.
5. Hang hole, thumb retention, dam height: not testable; later revisions.
6. Letters carry R and H numbers only through the key file (see T5).

## T9 Structural, drop, material (coupon is a gauge, not a customer product)
- Drop: tab roots (5 mm fillet), 2.0 mm skirt, 3.0 mm tab in PETG: survive a table-height drop; PLA would be the brittle failure here (thin 2.0 mm skirt wall and tab root crack under hand handling). Keep PETG, same as final part so fit data transfers. Not stress-simulated: NOT MEASURED.
- Load: nothing is loaded in the gauge role.
- Do not print in PLA: dimensional creep and brittleness; the fit data would not transfer.
- Dimensions are as-modelled. Real print shrink and elephant foot (spec says compensate 0.1 to 0.15 mm) are not applied in the STL: the printed skirt may measure 0.1 to 0.2 mm off. Fine for 1.5 mm ladder steps, not for a 0.3 mm one. Print all pieces in one job at the same temperature and note any warping (PETG sector pieces can curl at the sharp corners).
