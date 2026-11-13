# Spec: Rice-Washing Strainer, Option A "twin finger tabs" (drop-in on the pot's inner ledge)

Spec revision 3, 2026-10-24. SPEC ONLY. No geometry has been made. Workflow: Fusion (3d-coder), parametric, prismatic part. **Next step: build the FIT COUPON (section 9) first, not the full part.**

Earlier copies kept: revision 1 at `H:\ClaudeStuff\3d-print-team\dot_pipeline\specs_rice_strainer_v1.md`, revision 2 at `H:\ClaudeStuff\3d-print-team\dot_pipeline\specs_rice_strainer_v2_rev2.md`.

Style reference only: `H:\ClaudeStuff\agents-hq-local\data\uploads\esk3ynwd-Rice_Strainer.stl` (175 x 89 x 5 mm). Chosen concept images: `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\concept\concept-v1-optionA-twin-tabs.png` and `concept-v1-inuse-optionA.png`.

Pot ruler photos used for revision 3 (all in `H:\ClaudeStuff\agents-hq-local\data\uploads\`): `ldi380sz-...163725941.MP.jpg`, `fsm6d8bd-...163715030.MP.jpg`, `l32d1nik-...163706319.jpg`, `bbbt57y4-...163643929.MP.jpg`, `zb2m0f6w-...163620949.MP.jpg`, `5uq6xfik-...163551812.MP.jpg`.

## 0. Provenance legend and headline

- `MEASURED`: read from a ruler-in-frame photo of the real pot (counts as VERIFIED), with the stated tolerance. I read the photos by eye, not by pixel software, so tolerances are honest, not tight.
- `ESTIMATED`: convention, hand calculation, or a photo reading too coarse to call measured. "(derived)" means arithmetic on other numbers.
- Ruler reading note: the steel ruler has a cm/mm scale (numbers 1, 2, 3... along the upper or left edge) and an 18-inch scale numbered backwards (18, 17, 16...) on the other edge. I read only the cm/mm scale. The inch scale agrees with it where I cross-checked (see pot depth).

Headline: revision 3 turns three things into measurements (total rim-plus-ledge width, pot depth, water-line heights). **The two numbers that decide whether the part seats are still ESTIMATED: the ledge step height `h_step` and the riser and ledge diameters.** The new photos show widths across the rim, not full diameters, and the step height cannot be separated from the camera angle. The coupon is built to find `h_step` and clearance directly.

Design decisions that differ from the concept renders (Coder follows this spec, not the renders):
1. Dam hangs down into the pot on the rice side; thumb dimples are on the outer top face.
2. Plate sits proud of the rim (cap-style) so it prints support-free. See section 6.

Boss decisions applied in revision 3:
1. Test thumb pressure only first. NO rim hook anywhere in this spec.
2. Hang hole stays, in one tab only.
3. NO through-spout, and the pour notch is DROPPED entirely. Usage: strainer sits on the inner ledge while the water drains off, then the pot is poured out. Arc skirt is a continuous, uncut ring.

## 1. Printer constraints (up front)

| Item | Value | Tag |
|---|---|---|
| Printer | Bambu P2S, enclosed | boss |
| Build volume | 256 x 256 x 256 mm. Full part 215 x 87.5 x 13 mm, no splitting | VERIFIED (user printer notes) |
| Nozzle | 0.4 mm | boss |
| Min wall under load | 2 x nozzle = 0.8 mm floor. Design minimums: 1.2 mm anywhere, 2.0 mm skirt and dam, 2.4 mm plate | ESTIMATED (convention) |
| Min clean vertical hole | about 1.5 mm; design uses 1.8 mm | ESTIMATED (convention) |
| Material | PETG | boss |
| Supports | None | boss |

## 2. Use, and what it means

Boss rinses rice in the pot, sets the strainer on the inner ledge (pot upright), tilts the pot to drain the water, then sets the pot down, lifts the strainer off and pours the rice out.

- Flat edge runs across the pot opening; curved edge follows the ledge; the two tabs sit at the ends of the flat edge, over the rim top.
- **Nothing locks the strainer on.** The ledge stops it falling in and the skirt stops sideways slide only. When tilted, rice and water push it outward and only thumb pressure on a tab holds it. This is intentional for the first test (boss decision 1). If the coupon-stage and full-part test show thumb pressure alone is not secure, that is a new revision, not a change the Coder should make.
- Weight target about 40 g.

### Capacity: 2 to 3 US cups (updated with the water-line readings)

Boss says one US cup is about 180 ml dry. Grain about 7 x 2.5 mm (VERIFIED earlier, +/-0.5 mm); grain thickness ESTIMATED 1.7 to 2.0 mm.

Water-line marks read in photos `5uq6xfik` and `zb2m0f6w` (ruler held upright from the floor): approximately 0.2 L at 35 mm, 0.4 L at 50 mm, 0.6 L at 60 mm, 0.8 L at 70 mm above the floor. MEASURED but rough, +/-8 mm, because the marks are on the far wall and the ruler is in front.

| Quantity | 2 cups | 3 cups | Tag |
|---|---|---|---|
| Wet rice bulk volume | about 380 ml | about 570 ml | ESTIMATED (5 percent swell) |
| Rice mass | about 300 g | about 450 g | ESTIMATED |
| Rice pile top above floor (read off the 0.4 and 0.6 L marks) | about 48 mm | about 58 mm | ESTIMATED from MEASURED marks. **Changed**: was about 30 mm and 45 to 50 mm |
| Free water at start (covering rice by about 2 cm) | about 0.5 to 0.6 L | about 0.5 to 0.6 L | ESTIMATED (derived). **Changed**: was 0.8 to 1.3 L, which would have overflowed this pot |
| Headroom from pile top to rim top (depth 105 mm) | about 57 mm | about 47 mm | ESTIMATED (derived) |

Plain words: a 10 mm dam is a surge lip, not a container. With 47 mm of headroom at 3 cups, rice stays in the pot through a fairly steep tilt, but the strainer is what holds it back, so pour water at 30 to 45 degrees first, then tilt further. State a 3-cup maximum.

Load: about 10 N (about 1 kg of rice and water leaning on it, ESTIMATED, pessimistic). Estimated sag 0.3 to 1 mm; acceptance test under 2 mm sag with 500 g of rice. Drain: open area about 1,250 mm2 (derived) so holes are not the limit; rice covering them and tilt are.

## 3. Features

Use-pose coordinates (the model's native frame): origin at the centre of the pot opening on the flat-edge line. **X** runs along the flat edge from tab to tab (the +X tab carries the hang hole). **Y** runs from the flat edge toward the arc (the plate lies in Y >= 0). **Z** is up in use; the rim top plane is Z = 0; plate top face at Z = +3.0.

1. **Half-disc plate**: outline = circle of radius `R_plate` (83.5) clipped to Y >= 0. Plate field 2.4 mm thick: Z +0.6 to +3.0. Border (rim of the plate) 3.0 mm thick: Z 0 to +3.0; border width 6.0 mm along the arc (r 77.5 to 83.5) and 5.0 mm along the flat edge (Y 0 to 5).
2. **Arc skirt** (continuous, no notch): vertical wall under the arc, radial thickness 2.0, outer radius `R_plate` 83.5, inner radius 81.5, from Z 0 down to Z -`skirt_h` (default 4.5 = `h_step`). 1.0 mm fillet on the foot's outer bottom edge. Runs the full 180 degrees, ends flush with Y = 0.
3. **Dam** on the flat edge, rice side: thickness 2.0 (**changed** from 1.8 to meet the 2.0 mm wall minimum), occupying Y 0 to 2.0, hanging from Z 0 down to Z -10.0. Between X = +/-83.5 the dam goes down to ledge level Z = -`h_step`; from |X| = 81.5 inward to |X| = 76.0 its bottom edge drops along a 45 degree chamfer to Z -10.0, and stays at Z -10.0 for |X| <= 76.0 (152 mm lower length, `dam_low_len`). 1.0 mm fillet on the lower edge and 1.0 mm fillet at the plate junction.
4. **Two tabs**, one at each end of the flat edge, 3.0 mm thick (Z 0 to +3.0), top flush with the plate. Stadium shape per tab (shown for +X, mirror for -X): rectangle X from 75.5 to 95.5, Y from -4 to +20, plus a semicircle of radius 12 centred at (95.5, 8) so the outer end is at X = 107.5. The inner 8 mm overlaps the plate. 5 mm fillet where the tab meets the plate border. Underside flat at Z 0.
5. **Thumb dimple** on the top face of each tab: oval 9 x 7 mm (long axis along X), 0.8 mm deep spherical dish, centre (+/-92.5, 8).
6. **Hang hole** in the **+X tab only**: 5.0 mm diameter, through, centre (102.5, 8), axis along Z. Ring to tab end 2.5 mm.
7. **Perforation**: hex grid, 4.5 mm pitch, rows along X. Hole inlet (rice side, Z +0.6 face) 1.8 mm, outlet (top face, Z +3.0) 2.2 mm, with a 0.4 x 45 degree chamfer on the top mouth. Allowed hole centres: r <= 75 from the origin, Y >= 8, and at least 14 mm from each tab-root point (+/-83, 8). **Changed**: pitch and sizes unchanged; keep-out edges re-stated so no hole breaks the border. No holes may intersect the dam, the dimple or the hang hole.
8. **Fillets**: 1.0 mm on every outside edge that touches the pot or a hand, 0.5 mm minimum elsewhere.
9. **No pour notch, no spout, no rim hook, no gasket, no ribs.**

## 4. Dimensions and pot measurements

### 4a. What the six photos give, and what changed

| Quantity | Revision 2 | Revision 3 | Tag and basis |
|---|---|---|---|
| Rim outer to ledge inner edge, total radial width | about 8.5 (derived) | **9.2 mm, +/-1** | MEASURED. `bbbt57y4`: ruler end sits at the ledge inner edge, rim outer edge reads about 9.4 mm (103 px per cm). `ldi380sz`: same width reads about 9.0 mm (about 62 px per cm). The two agree. Caveat: the ruler end was placed by eye at the ledge edge |
| Rim outer diameter `D_rim_outer` | 177 | 177 (unchanged) | ESTIMATED, +/-4. The new photos are radial strips, not diameters |
| Riser diameter (inner wall at the rim top, above the ledge) | 168 | 168 (unchanged) | ESTIMATED, +/-4 |
| Ledge opening diameter `D_ledge_open` | 160 | **159** | ESTIMATED (derived): rim outer R 88.5 minus 9.2 = 79.3, rounded to R 79.5. Only as good as `D_rim_outer` |
| Ledge radial width | about 4 | **4.5** | ESTIMATED (derived: R 84.0 - R 79.5) |
| Rim top ring width | about 4.5 | 4.5 (unchanged) | ESTIMATED (derived: R 88.5 - R 84.0). The split of the 9.2 total between ring and ledge cannot be seen in the photos; I kept 4.5 and put the surplus on the ledge |
| Step height `h_step` (rim top down to ledge) | 4.0 | **4.5** | ESTIMATED, +/-1.5. `l32d1nik` (ruler stood on the rim, side-on) suggests about 4 to 5 mm but the far rim edge and camera tilt cannot be separated, so this is a centre for the coupon ladder, not a measurement. `fsm6d8bd` (no ruler) shows two shoulders consistent with a step of that size |
| Pot depth, rim top to floor | not known | **105 mm, +/-5** | MEASURED. `5uq6xfik` and `zb2m0f6w`: ruler foot on the floor, rim top reads between 10 and 11 on the cm scale (about 10.5). Cross-check on the inch scale: about 4.2 in = 107 mm. Floor-corner fillet makes the centre slightly deeper |
| Rim top shape | assumed flat | **has a raised outer bead and a groove, NOT flat** | MEASURED (visual, `fsm6d8bd`, `bbbt57y4`): three bands across the rim: outer bead, groove, ledge. New risk, see section 11 R2 |
| Pot inner diameter 10 mm below the ledge | not known | still unknown | ESTIMATED, drives the dam trim (152 mm) |

Numbers that changed from my earlier estimates: ledge opening 160 to 159; ledge width 4 to 4.5; step height 4.0 to 4.5; dam thickness 1.8 to 2.0 (spec consistency); pile depth and water volume (section 2); bounding box Y (87.5 not 89); coupon size and weight (section 9). Pot depth, total rim-plus-ledge width and rim bead are new measured items. Unchanged: `R_riser` 84, `D_rim_outer` 177.

### 4b. Parameter table for the Coder (all named parameters)

| Parameter | Value (mm) | Tag |
|---|---|---|
| `R_riser` | 84.0 | ESTIMATED |
| `R_rim_out` | 88.5 | ESTIMATED |
| `R_ledge_in` | 79.5 | ESTIMATED (derived) |
| `h_step` | 4.5 | ESTIMATED |
| `skirt_clearance` | 0.5 | ESTIMATED (coupon decides) |
| `R_plate` = `R_riser` - `skirt_clearance` | 83.5 | ESTIMATED (follows `R_riser`) |
| `skirt_t` | 2.0 | ESTIMATED (convention) |
| `skirt_h` | = `h_step` (4.5) | ESTIMATED |
| `plate_t` | 2.4 (Z +0.6 to +3.0) | ESTIMATED (convention) |
| `border_t` | 3.0 (Z 0 to +3.0) | ESTIMATED |
| `border_w_arc` / `border_w_flat` | 6.0 / 5.0 | ESTIMATED |
| `tab_t` | 3.0 | ESTIMATED |
| `tab_x_in`, `tab_x_end`, `tab_y_lo`, `tab_y_hi`, `tab_end_r` | 75.5, 107.5, -4, +20, 12 (round end centre X 95.5, Y 8) | ESTIMATED |
| `dam_t`, `dam_h`, `dam_low_len` | 2.0, 10.0, 152.0 | ESTIMATED |
| `hole_in`, `hole_out`, `hole_pitch` | 1.8, 2.2, 4.5 | ESTIMATED (convention); grain width 2.5 mm VERIFIED, so 1.8 gives 0.7 mm margin |
| `dimple` | 9 x 7 x 0.8 deep, centre (+/-92.5, 8) | ESTIMATED |
| `hang_hole_d`, centre | 5.0, (102.5, 8), +X tab only | ESTIMATED |
| `fillet_std`, `fillet_min` | 1.0, 0.5 | ESTIMATED |
| `pot_depth` (reference only, not modelled) | 105 | MEASURED |

Overall bounding box in use pose: X -107.5 to +107.5 (215.0), Y -4 to +83.5 (87.5), Z -10.0 to +3.0 (13.0). ESTIMATED (derived). Weight about 40 g (range 36 to 47), ESTIMATED.

### 4c. Seating logic

- Skirt foot spans R 81.5 to 83.5 on a ledge spanning R 79.5 to 84.0: foot fully on the ledge with 2.0 mm to spare inward, if the ledge is at least 4 mm wide. Tabs rest on the rim top at R 84 to 88.5 and overhang the rim outer edge by about 19 mm.
- If `h_step` is wrong, either the foot or the tabs carry the load and the other floats. The coupon finds the right value.
- Because the rim has a bead and groove, the flat tab underside may touch only the bead. The coupon tabs use the same flat underside so the boss will see it (R2).

## 5. Print orientation

- **Bed-facing face: the plate's use-time top face** (Z +3.0, including tab tops, dimples and the hang-hole mouth). Part prints upside down relative to use.
- Print-pose transform from the use pose: rotate 180 degrees about the X axis, then shift so the lowest point is at Z = 0: `(x, y, z)` becomes `(x, -y, 3.0 - z)`. Skirt, dam and border then grow upward as plain vertical walls, no overhangs, no supports. Holes are vertical and taper narrow-up (the 2.2 mm mouth is at the bed): no overhang.
- Dimple is a dish open to the bed face; its closing layers bridge at a shallow angle over 0.8 mm. If it prints rough, set depth to 0.6 mm. Function does not depend on it.
- Elephant foot narrows bed-layer hole mouths by about 0.1 mm; use compensation. Smooth PEI plus thin glue stick release layer for PETG. 5 mm brim only if corners lift.
- STL conventions: millimetres, Z up, lowest point at Z = 0, part centred in X, no mirrored text.

## 6. Material and food safety

PETG (boss decision): copes with warm rinse water, tougher at the thin skirt and tab roots. FDM is not certified food-safe (layer lines hold starch, additives not guaranteed, brass nozzle may carry trace lead). Exposure is brief. Mitigations: hardened or stainless nozzle if available, plain reputable PETG, wash promptly, dry fully, hang up by the hang hole, no sealer or coating. Skirt foot has a 1.0 mm fillet to protect the nonstick; rinse grit off the ledge first.

## 7. Edge cases

1. **Ledge or step not as estimated** (the main risk): plate rocks, tabs float, or the skirt wedges. Mitigation: named parameters and the coupon.
2. **Rim bead or groove interferes with the flat tab underside**: tab rocks on the bead. Mitigation: coupon will show it; revision may add an underside relief groove.
3. **More than 3 cups, or tilting too early or steep**: rice rides over the 10 mm dam. Mitigation: pour rule in section 2, 3-cup maximum.
4. **Strainer pushed out because the thumb slips** (retention is by thumb only by design): dimple and large tabs; wet, starchy hands make it worse. Not testable in CAD.
5. **Pot has a lug, spout or handle at a tab position**: tabs foul it.
6. **Starch clogging 1.8 mm holes**: tapered holes flush more easily; toothbrush.
7. **PETG moisture or warp**: dry filament, brim if needed.

## 8. Fit-test coupon (build this first)

Purpose: find the real `h_step`, the best skirt clearance, whether the flat tab underside sits on the bead, and whether the 1.8 mm holes hold real rice.

Files, all in `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\`:
- `rice_strainer_v2_fit_coupon.stl` (print pose, one plate, all pieces separate)
- `rice_strainer_v2_fit_coupon.f3d` (parametric Fusion source)
- `rice_strainer_v2_fit_coupon_usepose.stl` optional, one piece in use pose for visual checking

Coupon piece (30 degree sector, replaces the old 45 degree slice): a sector of the plate in use-pose axes, centred on the +Y radial line (angle 75 to 105 degrees measured from +X), radial extent r = 64 to `R_out`, where `R_out = R_riser - clearance`. Contents: border 3.0 thick over the outer 6 mm (r `R_out`-6 to `R_out`) and plate field 2.4 thick (Z +0.6 to +3.0) from r 64 to `R_out`-6, arc skirt (2.0 thick, outer radius `R_out`, height as per piece) hanging from Z 0, and one tab on the radial centre line: same stadium shape as the real tab rotated to the radial line, spanning from r = `R_out` - 8 to r = `R_out` + 24 (round end radius 12), 24 mm wide, Z 0 to +3.0, flat underside at Z 0, with a thumb dimple 9 mm out from `R_out`. No holes in the sectors. 1.0 mm fillets as in the real part. Engrave text on the top face (the bed face) at r about 70, 3.5 mm tall, 0.4 mm deep, reading correctly from the use-pose top: `C<clearance> H<height>`, for example `C0.6 H4.5`.

Pieces (7), clearance = `skirt_clearance`, height = `skirt_h`:

| Label | Clearance | Skirt height | Tests |
|---|---|---|---|
| A | 0.3 | 4.5 | tight fit |
| B | 0.6 | 4.5 | baseline |
| C | 0.9 | 4.5 | loose fit |
| D | 0.6 | 3.0 | skirt shorter than step: foot floats if `h_step` >= 3.5 |
| E | 0.6 | 4.0 | |
| F | 0.6 | 5.0 | |
| G | 0.6 | 6.0 | skirt taller than step: tab lifts off the rim |

How to read them (for the boss): the right height has the tab lying flat on the rim top AND the skirt foot on the ledge at once (slide a sheet of paper under the tab and under the foot; both should be about 0). If the tab floats, the skirt is too tall by roughly that gap; if the foot floats, too short. Report the letters that sit without rocking, and which clearance slides in and out easily without rattling. Please also photograph one working piece from the side with the ruler touching.

Hole strip: 44 x 18 x 2.4 mm plate (Z +0.6 to +3.0), four fields each 11 mm wide with tapered hex holes at 4.5 mm pitch: inlet 1.6, 1.8, 2.0, 2.2 mm (outlet = inlet + 0.4, same chamfer rule), two columns by four rows per field, 1.0 mm border. Engrave `1.6`, `1.8`, `2.0`, `2.2` above each field on the use-pose top face. Boss pours a spoonful of rinsed rice over it and shakes; pick the largest size that holds whole grain.

Layout on the plate (print pose): 4 columns by 2 rows, pitch 55 mm in X and 60 mm in Y. Row 1: A, B, C, D. Row 2: E, F, G, hole strip. Sector pieces are about 45 mm wide by 48 mm deep, so the whole group is about 210 x 108 mm, well inside the 256 mm bed. Each piece is a separate body with at least 8 mm gap.

Estimated cost (derived): about 40 g of PETG and about 1 hour. **Changed**: revision 2 said 20 g and 45 minutes for 45 degree slices; the extra pieces for the height ladder outweigh the smaller sectors.

## 9. Full-part build (after the coupon)

Files:
- `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2.stl` (print pose, section 5)
- `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2.f3d` (parametric, every parameter in 4b named exactly as listed)

Do not build the full part until the coupon results come back, unless the boss says build now with estimates; if so, flag R1.

## 10. Measurements still wanted (ruler-in-frame photos, in priority order)

1. **Full diameters from the top**: lay the 18-inch ruler lengthways across the pot at the rim top, photograph straight down so both rim edges and the ruler scale are readable: gives rim outer diameter and riser diameter. Repeat with the ruler resting on the ledge (or a photo looking across, both ledge edges visible) for ledge opening diameter. Two directions 90 degrees apart if possible.
2. **Step height**: lay the ruler as a straight edge across the rim, and photograph side-on with a second ruler or caliper standing on the ledge touching the underside of the straight edge. The coupon answers this too.
3. **Split of the 9.2 mm total**: rim top ring width versus ledge width, from a top-down close-up with the ruler touching the rim.
4. Pot inner diameter 10 mm below the ledge (dam trim).
5. Anything at the rim where the tabs will sit.

## 11. Risks and questions

Risks:
- R1 Mating dimensions still ESTIMATED: `R_riser`, `D_rim_outer`, `R_ledge_in`, ledge width, `h_step`. Highest risk; the coupon is designed to retire it.
- R2 Rim top is beaded with a groove, not flat. Flat tab underside may rock on the bead.
- R3 Retention depends on thumb pressure only (boss decision); untested.
- R4 Dam height 10 mm, tab size and the 152 mm dam trim are untested with a real pour.
- R5 Hole size versus real grain thickness (coupon strip tests it).
- R6 Dimple bridging may print rough (cosmetic).
- R7 FDM food safety (section 6).

Questions for the boss:
1. **Slicer settings (required):** layer height and infill? Proposal if no preference: PETG, 0.16 mm layers, 4 to 6 perimeters (the 2.4 mm plate is almost all perimeters), 15 to 20 percent gyroid infill, elephant-foot compensation 0.1 to 0.15 mm, smooth PEI with glue-stick release, no supports.
2. Can you send the full-diameter photos in section 10 item 1 (one top-down ruler-across-the-pot shot would settle `R_riser` and `D_rim_outer`)? They retire the largest remaining guesses before the full part, though not before the coupon.
3. Do you want the hang hole on the +X tab (right when the straight edge faces you and the arc points away)? Default is yes.

## 12. Revision history

- Revision 1 (2026-10-24): critique and improvement spec for v1; preserved at `specs_rice_strainer_v1.md`.
- Revision 2 (2026-10-24): Option A twin tabs, ledge-seating skirt; preserved at `specs_rice_strainer_v2_rev2.md`.
- Revision 3 (2026-10-24): boss answers plus six new pot ruler photos.
  - Boss: no rim hook (test thumb pressure only); hang hole kept in one tab (+X); no through-spout and pour notch dropped; continuous skirt.
  - Measured: total rim-plus-ledge width 9.2 mm; pot depth 105 mm; water-line heights; rim has a raised bead and groove.
  - Changed from estimates: ledge opening 160 to 159; ledge width 4.0 to 4.5; `h_step` 4.0 to 4.5 (still ESTIMATED); dam thickness 1.8 to 2.0; bounding box Y 89 to 87.5; pile depth 30 and 45 to 50 mm to 48 and 58 mm; start water volume 0.8 to 1.3 L to 0.5 to 0.6 L; coupon redesigned (30 degree sectors, 7 pieces, skirt heights 3.0 to 6.0, hole strip 1.6 to 2.2 mm, about 40 g).
  - Why the water volume was corrected: the old figure exceeded the pot's rim capacity (about 1.5 L, derived from the marks and 105 mm depth), so it could not be right.
  - Unchanged: `R_riser` 84, `D_rim_outer` 177, plate/border/tab thicknesses, hole sizes and pitch.
  - Added: coordinate and orientation conventions, explicit dimensions and file names for the full part and the coupon.
