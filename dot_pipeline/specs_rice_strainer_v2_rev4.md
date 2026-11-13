# Spec: Rice-Washing Strainer, Option A "twin finger tabs" (drop-in on the pot's inner ledge)

Spec revision 4 (the "rev 3 + top-down ruler photo" update), 2026-10-24. SPEC ONLY. No geometry has been made. Workflow: Fusion (3d-coder), parametric, prismatic part. **Next step: build the radius-and-height FIT COUPON v3 (section 8) first, not the full part.**

Earlier copies kept in `H:\ClaudeStuff\3d-print-team\dot_pipeline\`: `specs_rice_strainer_v1.md` (rev 1), `specs_rice_strainer_v2_rev2.md` (rev 2), `specs_rice_strainer_v2_rev3.md` (the file as it stood before this update).

Style reference only: `H:\ClaudeStuff\agents-hq-local\data\uploads\esk3ynwd-Rice_Strainer.stl` (175 x 89 x 5 mm). Chosen concept images: `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\concept\concept-v1-optionA-twin-tabs.png` and `concept-v1-inuse-optionA.png`.

Pot ruler photos used (all in `H:\ClaudeStuff\agents-hq-local\data\uploads\`): six radial-strip photos from rev 3 (`ldi380sz`, `fsm6d8bd`, `l32d1nik`, `bbbt57y4`, `zb2m0f6w`, `5uq6xfik`) plus, new in rev 4, `oimypyrq-PXL_20261024_174023381.MP.jpg` (top-down, full-width ruler) and `co17r3xc-PXL_20261024_174045257.MP.jpg` (model sticker).

## 0. Provenance legend and headline

- `MEASURED`: read from a ruler-in-frame photo of the real pot or a boss strip measurement, with the stated tolerance. I read photos by eye (no pixel software), so tolerances are honest, not tight.
- `DERIVED`: arithmetic on other numbers; inherits the worst tolerance of its inputs.
- `ESTIMATED`: convention, hand calculation, or a reading too coarse to call measured.
- `OWNER-STATED / LABEL`: read from the product sticker.

Headline of revision 4:
1. The sticker confirms the pot belongs to an **Aroma ARC-914SBD** (8-cup cooked / 4-cup uncooked, 120 V 350 W). LABEL. This removes any doubt about which cooker this is.
2. The new top-down photo gives the **rim outer diameter as about 183 mm +/-6 (MEASURED, tolerance includes parallax)**, larger than the old estimate of 177. Everything keyed to the rim moves outward by about 3 mm in radius.
3. **It does not support the 200 mm "inner pot" claim** from the parts seller (pgservice.cc) for this pot, and it does not quite reach the boss's by-eye 185 to 195 either (see 4a).
4. The mating dimensions (riser, ledge opening, step height) are **still not measured directly**. The radius uncertainty (+/-3 mm) is bigger than the old clearance ladder (0.3 to 0.9 mm) could cover, so the coupon changes (section 8).

Design decisions that differ from the concept renders (Coder follows this spec, not the renders):
1. Dam hangs down into the pot on the rice side; thumb dimples are on the outer top face.
2. Plate sits proud of the rim (cap-style) so it prints support-free. See section 5.

Boss decisions (carried from rev 3): test thumb pressure only, NO rim hook; hang hole in one tab only (+X); NO through-spout and NO pour notch; arc skirt is a continuous, uncut ring.

## 1. Printer constraints (up front)

| Item | Value | Tag |
|---|---|---|
| Printer | Bambu P2S, enclosed | boss |
| Build volume | 256 x 256 x 256 mm. Full part 221 x 90.5 x 13 mm, no splitting (**changed** from 215 x 87.5) | VERIFIED (user printer notes); part size DERIVED |
| Nozzle | 0.4 mm | boss |
| Min wall under load | 2 x nozzle = 0.8 mm floor. Design minimums: 1.2 mm anywhere, 2.0 mm skirt and dam, 2.4 mm plate | ESTIMATED (convention) |
| Min clean vertical hole | about 1.5 mm; design uses 1.8 mm | ESTIMATED (convention) |
| Material | PETG | boss |
| Supports | None | boss |

## 2. Use, and what it means

Boss rinses rice in the pot, sets the strainer on the inner ledge (pot upright), tilts the pot to drain the water, then sets the pot down, lifts the strainer off and pours the rice out.

- Flat edge runs across the pot opening; curved edge follows the ledge; the two tabs sit at the ends of the flat edge, over the rim top.
- **Nothing locks the strainer on.** The ledge stops it falling in and the skirt stops sideways slide only. Only thumb pressure on a tab holds it when tilted. Intentional for the first test. If thumb pressure is not secure, that is a new revision, not a Coder change.
- Weight target about 43 g (DERIVED: 40 g scaled by plate area, 86.5/83.5 squared).

### Capacity: 2 to 3 US cups

Boss says one US cup is about 180 ml dry. Grain about 7 x 2.5 mm (VERIFIED earlier, +/-0.5 mm).

Water-line marks (photos `5uq6xfik`, `zb2m0f6w`): about 0.2 L at 35 mm, 0.4 L at 50 mm, 0.6 L at 60 mm, 0.8 L at 70 mm above the floor. MEASURED, +/-8 mm.

| Quantity | 2 cups | 3 cups | Tag |
|---|---|---|---|
| Wet rice bulk volume | about 380 ml | about 570 ml | ESTIMATED (5 percent swell) |
| Rice pile top above floor | about 48 mm | about 58 mm | DERIVED from MEASURED marks. **Unchanged** by rev 4 |
| Free water at start (covers rice by about 2 cm) | about 0.5 to 0.6 L | about 0.5 to 0.6 L | ESTIMATED. Unchanged |
| Headroom from pile top to rim top (depth 105 mm) | about 57 mm | about 47 mm | DERIVED. Unchanged |

Why these did not change: the pile depths come straight from the water marks inside the pot, which do not depend on the rim diameter. A bigger rim only matters if the pot interior is bigger than assumed; the marks suggest it is not (weak cross-check: 0.6 L to 0.8 L over about 10 mm implies roughly 160 mm diameter, but with +/-8 mm mark error that is only a consistency check, and it argues against a 200 mm interior, which would need a 0.2 L step of only 6 mm). Pour rule and 3-cup maximum stand. A 10 mm dam is a surge lip, not a container.

Load about 10 N (ESTIMATED, pessimistic); sag acceptance under 2 mm with 500 g. Drain open area about 1,300 mm2 (DERIVED, area-scaled from 1,250).

## 3. Features (use pose, recomputed for rev 4)

Use-pose coordinates: origin at the centre of the pot opening on the flat-edge line. **X** along the flat edge (the +X tab carries the hang hole). **Y** from the flat edge toward the arc (plate in Y >= 0). **Z** up; rim top plane Z = 0; plate top face Z = +3.0. All values below are ESTIMATED unless marked, and they follow `R_riser` (section 4b).

1. **Half-disc plate**: circle radius `R_plate` (**86.5**, was 83.5) clipped to Y >= 0. Field 2.4 mm thick (Z +0.6 to +3.0). Border 3.0 mm thick (Z 0 to +3.0); width 6.0 along the arc (r **80.5 to 86.5**) and 5.0 along the flat edge (Y 0 to 5).
2. **Arc skirt**, continuous: radial thickness 2.0, outer radius 86.5, inner radius **84.5**, from Z 0 down to Z -`skirt_h` (default 4.5 = `h_step`). 1.0 mm fillet on the foot's outer bottom edge. Full 180 degrees, flush with Y = 0.
3. **Dam** on the flat edge, rice side: thickness 2.0, Y 0 to 2.0, hanging from Z 0 to Z -10.0. For |X| between 84.5 and 86.5 it ends at ledge level Z = -`h_step`; from |X| = 84.5 inward to |X| = **79.0** the bottom edge drops along a 45 degree chamfer to Z -10.0; stays at Z -10.0 for |X| <= 79.0 (`dam_low_len` **158**, was 152). Check: 79.0 is under `R_ledge_in` (82.3) by 3.3 mm, but the pot's inner wall 10 to 15 mm below the ledge is still UNKNOWN; if it is under 79 mm radius the dam hits the wall (risk R4). 1.0 mm fillets at lower edge and plate junction.
4. **Two tabs**, 3.0 mm thick (Z 0 to +3.0), top flush with the plate. Stadium shape (+X shown, mirror for -X): rectangle X **78.5 to 98.5**, Y -4 to +20, plus a semicircle radius 12 centred at (**98.5**, 8); outer end X = **110.5**. Tab shifted +3.0 from rev 3 so it still overhangs the rim outer edge (R 91.5) by about 19 mm. 5 mm fillet at the plate border. Flat underside at Z 0.
5. **Thumb dimple** on each tab top: oval 9 x 7 mm (long axis X), 0.8 mm deep, centre (+/-**95.5**, 8).
6. **Hang hole**, +X tab only: 5.0 mm diameter, through along Z, centre (**105.5**, 8). Ring to tab end 2.5 mm.
7. **Perforation**: hex grid, 4.5 mm pitch, rows along X. Inlet (rice side, Z +0.6 face) 1.8 mm, outlet (top face) 2.2 mm with 0.4 x 45 degree top chamfer. Allowed centres: r <= **78** (was 75), Y >= 8, at least 14 mm from each tab-root point (+/-**86**, 8). Nothing may intersect the dam, dimple or hang hole.
8. **Fillets**: 1.0 mm on every outside edge touching the pot or a hand, 0.5 mm minimum elsewhere.
9. No pour notch, spout, rim hook, gasket or ribs.

## 4. Dimensions and pot measurements

### 4a. The new top-down photo (`oimypyrq`), how I read it, and what it says

Reading of the ruler: the long ruler runs vertically. **Left edge = cm/mm scale, numbers 45 at the top descending to 11 near the bottom** (counts down the page, so it is numbered from the far end). **Right edge = inch scale, numbers 1 at the top increasing to 13** (the one I could read most cleanly). I did not confuse them: the two scales agree with each other.
- Inch scale: label 1 at about y = 60 px, label 13 at about y = 875 px, so about 67.9 px per inch = 26.7 px per cm (in the viewer image, 525 px wide).
- Left cm labels: about 45 at y 15 to about 11 at y 915 gives 26.5 px per cm. Agreement within 1 percent; use 26.6 px per cm. (Frame is about 19.7 cm wide at the ruler.)
- Rim outer edge: vertical extent y about 207 to 690 = 483 px = 18.2 cm; horizontal extent x about 35 to 515 = 480 px = 18.0 cm. The ruler is only about 1.2 cm off the pot centre, so chord loss is under 1 percent (negligible).
- Parallax correction: the ruler top is above the rim plane (ruler thickness plus the rim bead, assume 2 to 5 mm), and the camera is only about 26 cm above (inferred from the 19.7 cm frame width at a typical phone main-lens field of view, ESTIMATED). Objects lower than the ruler plane look smaller, so the rim is bigger than the ruler-scale reading by about 1 to 2 percent: **+1 to +4 mm** on the diameter.
- Result: **D_rim_out about 183 mm** (18.0 to 18.2 cm measured, plus about 2.5 mm parallax). Tolerance **+/-6 mm on diameter (+/-3 mm on radius)**: edge-picking by eye +/-3 mm, ruler scale +/-3 mm, parallax +/-1.5 mm, combined in quadrature, rounded up. Tag MEASURED (with that honest tolerance), not "tight".

Comparison table:

| Quantity | Old (rev 3) | Rev 4 | Tag and basis |
|---|---|---|---|
| Rim outer diameter | 177 (ESTIMATED +/-4) | **183 +/-6** | MEASURED, `oimypyrq`. +6 mm, just outside the old tolerance. Boss's by-eye guess 185 to 195 is above my reading (upper end of my range is 189); not confirmed, please re-check (section 10) |
| Rim outer radius `R_rim_out` | 88.5 | **91.5 +/-3** | DERIVED from the line above |
| Rim outer to ledge inner edge | 9.2 +/-1 | 9.2 +/-1 | MEASURED (boss strips; still stands) |
| Ledge opening radius `R_ledge_in` | 79.5 | **82.3 +/-3** (diameter 164.6) | DERIVED: 91.5 - 9.2. The relative 9.2 is good to +/-1; the +/-3 comes entirely from the rim radius, so a better rim diameter tightens it directly |
| Rim top ring width (bead plus groove) | 4.5 | 4.5 | ESTIMATED. The photo shows bands at roughly 0, 4 and 9 mm in from the outer edge on the left side, consistent with a split near 4 to 5 mm, but not resolvable by eye |
| Riser radius `R_riser` | 84.0 | **87.0 +/-3** (diameter 174) | DERIVED: 91.5 - 4.5. Only as good as the ring-width estimate and rim radius. **The single most important unknown** |
| Ledge radial width | 4.5 | **4.7** | DERIVED: 87.0 - 82.3. ESTIMATED to +/-2 |
| Step height `h_step` | 4.5 +/-1.5 | 4.5 +/-1.5 | ESTIMATED. Not helped by a top-down photo |
| Pot depth | 105 +/-5 | 105 +/-5 | MEASURED. Unchanged |
| Pot interior at 10 to 15 mm below ledge | unknown | unknown | UNKNOWN. Drives the dam trim |
| Model | assumed | **Aroma ARC-914SBD, 8 cup cooked / 4 cup uncooked, 120 V 350 W** | LABEL (`co17r3xc`) |

**Seller claim "inner pot O20cm" (pgservice.cc) for ARC-914SBD**: NOT supported. A 200 mm inner diameter cannot be inside a 183 +/-6 mm outer rim; even the top of my range (189) is 11 mm short, and the top-down photo shows the dark inner wall clearly inside the rim. The claim may describe a different dimension (outer body, a different pot, or a typo), and I have not independently checked that listing in this revision. Do not use 200 anywhere. Parts-seller numbers stay ESTIMATED-at-best.

### 4b. Parameter table for the Coder

| Parameter | Value (mm) | Tag | Old |
|---|---|---|---|
| `R_rim_out` | 91.5 (+/-3) | DERIVED from MEASURED photo | 88.5 |
| `R_riser` | 87.0 (+/-3) | DERIVED/ESTIMATED | 84.0 |
| `R_ledge_in` | 82.3 (+/-3) | DERIVED | 79.5 |
| `h_step` | 4.5 (+/-1.5) | ESTIMATED | 4.5 |
| `skirt_clearance` | 0.5 default; coupon decides | ESTIMATED | 0.5 |
| `R_plate` = `R_riser` - `skirt_clearance` | 86.5 | DERIVED | 83.5 |
| `skirt_t`, `skirt_h` | 2.0, = `h_step` (4.5) | ESTIMATED | same |
| `plate_t`, `border_t` | 2.4 (Z +0.6 to +3.0), 3.0 | ESTIMATED | same |
| `border_w_arc` / `border_w_flat` | 6.0 / 5.0 | ESTIMATED | same |
| `tab_t` | 3.0 | ESTIMATED | same |
| `tab_x_in`, `tab_x_end`, `tab_y_lo`, `tab_y_hi`, `tab_end_r` | 78.5, 110.5, -4, +20, 12 (round end centre (98.5, 8)) | ESTIMATED | 75.5, 107.5 |
| `dam_t`, `dam_h`, `dam_low_len` | 2.0, 10.0, **158.0** | ESTIMATED | 152.0 |
| `hole_in`, `hole_out`, `hole_pitch` | 1.8, 2.2, 4.5 | ESTIMATED; grain width 2.5 VERIFIED | same |
| `hole_field_r` | 78 | ESTIMATED | 75 |
| `dimple` | 9 x 7 x 0.8, centre (+/-95.5, 8) | ESTIMATED | +/-92.5 |
| `hang_hole_d`, centre | 5.0, (105.5, 8), +X tab only | ESTIMATED | 102.5 |
| `fillet_std`, `fillet_min` | 1.0, 0.5 | ESTIMATED | same |
| `pot_depth` (reference) | 105 | MEASURED | same |

Overall bounding box in use pose: X -110.5 to +110.5 (221.0), Y -4 to +86.5 (90.5), Z -10.0 to +3.0 (13.0). DERIVED. Weight about 43 g (38 to 50), ESTIMATED.

Plain statement of what changed: every radius tied to the rim grew by 3.0 mm (rim 88.5 to 91.5, riser 84 to 87, ledge 79.5 to 82.3, plate 83.5 to 86.5), tabs and dimple and hang hole moved out 3.0 mm, dam low section 152 to 158, hole field 75 to 78, bounding box 215 x 87.5 to 221 x 90.5. Unchanged: depth, step height, pile depths, water volumes, all thicknesses, hole sizes, dam height.

### 4c. Seating logic

- Skirt foot spans R 84.5 to 86.5 on a ledge spanning R 82.3 to 87.0: foot fully on the ledge with 2.2 mm to spare inward, if nominal values hold. Tabs rest on the rim ring (R 87.0 to 91.5) and overhang the outer edge by about 19 mm.
- Uncertainty is asymmetric: **a skirt too small just rattles (still functions, because it only stops sliding); a skirt too large will not drop in.** That is why the coupon ladder starts low and climbs.
- If `h_step` is wrong, either foot or tabs carry the load and the other floats. The coupon finds it.
- Rim bead and groove: the flat tab underside may touch only the bead (R2).

## 5. Print orientation

- **Bed-facing face: the plate's use-time top face** (Z +3.0, with tab tops, dimples, hang-hole mouth). Part prints upside down relative to use.
- Transform from use pose: rotate 180 degrees about X, shift so the lowest point is Z = 0: `(x, y, z)` becomes `(x, -y, 3.0 - z)`. Skirt, dam, border grow upward as vertical walls; no overhangs; no supports. Holes taper narrow-up (2.2 mm mouth at the bed).
- Dimple bridges over 0.8 mm; if rough use 0.6 mm depth. Elephant-foot compensation 0.1 to 0.15 mm. Smooth PEI plus glue stick. 5 mm brim only if corners lift.
- STL: millimetres, Z up, lowest point Z = 0, centred in X, no mirrored text.

## 6. Material and food safety

PETG (boss decision): copes with warm rinse water, tough at the thin skirt and tab roots. FDM is not certified food-safe (layer lines hold starch, additive and brass-nozzle caveats). Exposure is brief. Mitigations: hardened or stainless nozzle if available, plain reputable PETG, wash promptly, dry fully, hang by the hang hole, no coating. 1.0 mm fillet on the skirt foot protects the nonstick; rinse grit off the ledge first.

## 7. Edge cases

1. **Ledge or step not as estimated** (main risk): plate rocks, tabs float, or skirt wedges. Mitigation: named parameters and the coupon.
2. **Rim bead or groove interferes with the flat tab underside**: tab rocks. Coupon shows it; a revision may add an underside relief groove.
3. **More than 3 cups, or tilting too early or steep**: rice rides over the 10 mm dam. Pour rule in section 2.
4. **Thumb slips** (retention is by thumb only): dimple and large tabs; wet starchy hands worsen it. Not testable in CAD.
5. **Pot has a lug, spout or handle at a tab position**: tabs foul it.
6. **Starch clogging 1.8 mm holes**: tapered holes flush more easily.
7. **PETG moisture or warp**: dry filament, brim if needed.
8. **Radius off by more than the coupon ladder covers**: if every coupon piece rattles, or none drops in, the top-down photo reading was wrong; re-measure (section 10).

## 8. Fit-test coupon v3 (build this first; the already-built coupon_v2 is only partly usable)

### 8a. Is coupon_v2 still usable?

coupon_v2 uses `R_out = 84 - clearance`, so pieces A, B, C have outer radii 83.7, 83.4, 83.1. Against the new nominal `R_riser` 87.0 they are 3.3 to 3.9 mm small, and their skirt foot (R_out - 2.0, so inner radius about 81.1 to 81.7) starts inside the new nominal `R_ledge_in` of 82.3, so only about 1.4 to 1.0 mm of the 2.0 mm foot would sit on the ledge (and none at all if the true `R_ledge_in` is toward 85).
- **Still useful for**: (a) `h_step`, by seeing whether the tab lies flat on the rim while the foot touches the ledge, only if the foot lands on the ledge; (b) tab versus bead rocking (the tab spans R_out - 8 to R_out + 24, about 75 to 108, which covers the rim ring either way); (c) the hole strip, unchanged.
- **Not useful for**: the clearance reading. The 0.3, 0.6, 0.9 mm differences are tiny against a 3 to 4 mm gap, so "slides in and out without rattling" tells nothing. Do not take `skirt_clearance` from coupon_v2.
- Verdict: **do not discard, print the height pieces and hole strip results as-is if already printed, but reprint the radius pieces (about 55 g total if you reprint everything, about 1.5 hours).** Nothing already built is dangerous, just not informative for clearance.

### 8b. Does the sector radius need to shift?

Yes. Shift `R_riser` nominal from 84.0 to 87.0 and key sector pieces by absolute `R_out`, not clearance, because the +/-3 mm radius uncertainty is 4 to 10 times larger than the old clearance step (0.3 to 0.9 mm). A clearance-only ladder of 0.0/0.3/0.6/0.9/1.5 around 87.0 would cover only R_out 85.5 to 87.0, which fails if the true `R_riser` is anywhere in 84.0 to 85.4 (all pieces rattle by too much to be conclusive) or above 88.5 (all fit, no clearance information at the top).

### 8c. Coupon v3

Files, all in `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\`: `rice_strainer_v2_fit_coupon_v3.stl` (print pose, all pieces separate), `rice_strainer_v2_fit_coupon_v3.f3d` (parametric), optional `..._v3_usepose.stl`.

Sector piece (30 degrees, same construction as before): sector in use-pose axes centred on +Y (angle 75 to 105 degrees from +X), r = 64 to `R_out`; border 3.0 thick over the outer 6 mm, field 2.4 thick (Z +0.6 to +3.0) inside; arc skirt 2.0 thick, outer radius `R_out`, height per piece, hanging from Z 0; one stadium tab on the radial centre line spanning r = `R_out` - 8 to `R_out` + 24 (end radius 12, 24 mm wide, Z 0 to +3.0, flat underside), thumb dimple 9 mm out from `R_out`. No holes. 1.0 mm fillets. Engrave on the top (bed) face at r about 70, 3.5 mm tall, 0.4 mm deep, reading correctly from use-pose top: `R<R_out> H<height>`, for example `R85.5 H4.5`.

| Label | `R_out` | Implied clearance vs 87.0 | Skirt height | Tests |
|---|---|---|---|---|
| A | 84.0 | 3.0 | 4.5 | very loose; fits unless `R_riser` < 84 |
| B | 85.5 | 1.5 | 4.5 | loose; also the radius for the height ladder |
| C | 87.0 | 0.0 | 4.5 | nominal; fits only if `R_riser` >= 87.0 |
| D | 88.5 | -1.5 | 4.5 | fits only if `R_riser` >= 88.5 |
| E | 90.0 | -3.0 | 4.5 | upper bound; fits only if `R_riser` >= 90 |
| F | 85.5 | 1.5 | 3.0 | foot floats if `h_step` >= 3.5 |
| G | 85.5 | 1.5 | 4.0 | |
| H | 85.5 | 1.5 | 5.0 | |
| I | 85.5 | 1.5 | 6.0 | tab lifts off the rim |
| J | hole strip, as before | | | grain hold test |

Reading rule for A to E: the largest piece that drops into the ledge without forcing gives a lower bound for `R_riser` (that `R_out` + about 0.3); the next piece up that will not drop gives an upper bound. That brackets `R_riser` to +/-0.75 mm. Then set `skirt_clearance` 0.5 and `R_plate` = bracket centre - 0.5. Also check the foot sits on the ledge: a foot that sits in the opening (not on the ledge) means `R_ledge_in` is larger than 82.3.
Reading rule for F to I: same as rev 3 (tab flat on rim and foot on ledge, both with a sheet of paper test, report letters that sit without rocking).

**Fine ladder alternative.** If the boss gets a verified `R_riser` to +/-1 mm before printing (section 10), replace A to E with five pieces keyed by clearance 0.0, 0.3, 0.6, 0.9, 1.5 around that value (`R_out` = `R_riser` - clearance); heights as in F to I at the 1.5 clearance. Do not use the fine ladder on the unverified 87.0.

Hole strip (piece J): 44 x 18 x 2.4 mm plate (Z +0.6 to +3.0), four fields 11 mm wide, tapered hex holes at 4.5 mm pitch, inlet 1.6, 1.8, 2.0, 2.2 mm (outlet = inlet + 0.4, same chamfer), two columns by four rows per field, 1.0 mm border; engrave `1.6`, `1.8`, `2.0`, `2.2` above each field. Pick the largest size that holds whole grain.

Layout (print pose): 4 columns by 3 rows, pitch 55 mm in X and 60 mm in Y, at least 8 mm between bodies. Row 1 A, B, C, D; row 2 E, F, G, H; row 3 I, J. Longest sector piece about 50 mm radially (64 to 114) by up to 47 mm wide, so the group is about 215 x 160 mm, inside the 256 mm bed. Cost about 55 g PETG and 1.5 hours (ESTIMATED).

## 9. Full-part build (after the coupon)

Files: `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2.stl` (print pose) and `rice_strainer_v2.f3d` (parametric, every parameter in 4b named exactly as listed). Do not build until coupon results return, unless the boss says build now with estimates; if so, flag R1.

## 10. Measurements still wanted (priority order)

1. **Second top-down ruler photo, done more carefully** (retires parallax and the by-eye edge reading): rest the ruler flat ON the rim so it touches both rim tops (it then lies in the rim plane, zero parallax; use a straight edge or the ruler's 0 mark at one outer rim edge), camera directly above its centre (phone parallel to the rim, as far up as you can with the whole rim and the full ruler in frame, then zoom, not move closer), ruler passing through the pot centre. Read both outer rim edges on the cm/mm scale. Take it twice, 90 degrees apart (pot may not be round). This would cut rim diameter to about +/-1 mm and `R_ledge_in` to +/-1.5.
2. **Caliper or ruler-edge-on measurements of the ledge and riser** (these are the mating numbers): with the ruler lying across the rim top and a second ruler or caliper depth rod standing on the ledge, read (a) riser inner diameter at the ledge level (use caliper jaws inside the riser, across the diameter), (b) ledge inner opening diameter (jaws across the opening), (c) `h_step` (depth rod from rim top to ledge). Even one caliper reading of riser diameter beats everything above.
3. **Split of the 9.2 mm** between rim ring and ledge (top-down close-up, ruler touching the rim).
4. Pot interior diameter 10 to 15 mm below the ledge (dam trim).
5. Anything at the rim where the tabs will sit (lug, spout, handle).
6. Optional: manufacturer drawing or Aroma support reply for ARC-914SBD pot dimensions (would make these VERIFIED); the seller claim of 200 mm is in conflict with the photo and should not be used.

## 11. Risks and questions

Risks:
- R1 Mating dimensions `R_riser`, `R_ledge_in`, ledge width, `h_step` still not directly measured, and the radius moved 3 mm in this revision. Highest risk; coupon v3 brackets the radius and height.
- R1b New: the boss's by-eye 185 to 195 mm, my 183 +/-6 mm, and the seller's 200 mm for the "inner pot" do not agree; the photo is the only evidence with a scale in frame, but it was read by eye and carries parallax.
- R2 Rim top is beaded with a groove; flat tab underside may rock.
- R3 Retention by thumb only (boss decision); untested.
- R4 Dam height, tab size and the 158 mm dam trim untested with a real pour; pot interior below the ledge unknown.
- R5 Hole size versus grain thickness (strip tests it).
- R6 Dimple bridging may print rough (cosmetic).
- R7 FDM food safety.

Questions for the boss:
1. **Slicer settings (required):** layer height and infill? Proposal if no preference: PETG, 0.16 mm layers, 4 to 6 perimeters, 15 to 20 percent gyroid infill, elephant-foot compensation 0.1 to 0.15 mm, smooth PEI with glue stick, no supports.
2. Can you take the second top-down photo (ruler resting ON the rim, camera directly above) and, if possible, one caliper reading of the riser inner diameter (section 10 items 1 and 2)? Which of the previously built coupon pieces have you printed, and did any sit on the ledge?
3. Does the model sticker (Aroma ARC-914SBD) match the pot used in all the earlier photos?
4. Hang hole on the +X tab (right when the flat edge faces you)? Default yes.

## 12. Revision history

- Revision 1 (2026-10-24): critique and improvement spec for v1; `specs_rice_strainer_v1.md`.
- Revision 2 (2026-10-24): Option A twin tabs, ledge-seating skirt; `specs_rice_strainer_v2_rev2.md`.
- Revision 3 (2026-10-24): boss answers plus six radial ruler photos; preserved at `specs_rice_strainer_v2_rev3.md`. Rim 177, riser 168, ledge 159, `h_step` 4.5, 7-piece coupon with clearance ladder.
- Revision 4 (2026-10-24): top-down full-width ruler photo and model sticker.
  - Measured: rim outer diameter 183 +/-6 mm (was ESTIMATED 177 +/-4). Model confirmed as Aroma ARC-914SBD.
  - Changed: `R_rim_out` 88.5 to 91.5; `R_riser` 84.0 to 87.0; `R_ledge_in` 79.5 to 82.3; ledge width 4.5 to 4.7; `R_plate` 83.5 to 86.5; skirt 81.5-83.5 to 84.5-86.5; tabs, dimple, hang hole moved out 3.0 mm; `dam_low_len` 152 to 158; hole field radius 75 to 78; bounding box 215 x 87.5 to 221 x 90.5; weight 40 to 43 g.
  - Unchanged: `h_step`, pot depth, pile depths and water volumes, thicknesses, hole sizes, dam height 10, rim bead and groove, 9.2 mm strip.
  - Seller claim "inner pot O20cm" rejected as inconsistent with the photo.
  - Coupon: redesigned from clearance-keyed (3 clearances, 4 heights) to radius-keyed (5 `R_out` values 84.0 to 90.0 plus 4 heights at 85.5 plus hole strip, 10 pieces); coupon_v2 only partly usable (section 8a).
  - Why: the +/-3 mm radius uncertainty dwarfs the old 0.3 to 0.9 mm clearance steps.
