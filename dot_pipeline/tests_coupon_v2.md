# Rice Strainer v2 FIT COUPON (v2 build) - test results

Date 2026-10-24. Spec: specs.md revision 3. File tested: `outputs/rice_strainer/rice_strainer_v2_fit_coupon_v2.stl` (only the STL; .f3d/.step/.3mf not opened). Build script `build_coupon_fusion_v2.py` read.
Method: trimesh 4.6 + shapely, run with `python -I`. Scripts kept outside the output folder: `H:\ClaudeStuff\3d-print-team\qa_scripts\coupon_check.py`, `coupon_check2.py`, `coupon_check3.py`.
Bash worked for the python runs this pass (it was denied once on a shell sed edit, which I did not work around).
Printer assumptions: Bambu P2S, 0.4 mm nozzle, PETG, 0.16 mm layers, no supports. Previous (Lip Ornament) results are preserved in `tests_lip_ornament.md`.

Tags: MEASURED = from the STL. DERIVED = arithmetic on measured or script numbers. NOT MEASURED = not checked.

## 0. Gate: ESTIMATED dimensions that mate with the pot (BLOCK, read first)

Spec rev 3 still tags these ESTIMATED: `R_riser` 84, `R_rim_out` 88.5, `R_ledge_in` 79.5, `h_step` 4.5. Only rim-to-ledge 9.2 mm and depth 105 mm are MEASURED.
- The coupon exists to retire `h_step` and clearance, and it is well suited to that (see T6). Printing it on estimates is the intended use and costs about 40 g.
- BUT the clearance ladder (R_out = 84 minus 0.3 / 0.6 / 0.9 = 83.7 / 83.4 / 83.1) only covers a 0.6 mm window. The riser radius is uncertain by about +/-2 mm (spec: +/-4 mm on diameter). If the real riser radius is below about 83.7 none of A, B, C seats; if above about 84.5 all rattle. The coupon would then show only that the guess was wrong, not by how much.
- Needed before the Planner relies on the result: either the top-down ruler-across-the-pot photo (spec section 10 item 1) or the boss's own written acceptance that the first coupon may waste a print. No such acceptance is on file; a coordinator message is not the boss's acceptance. NOT RESOLVED.
- Any fit failure of this kind routes to the Planner as an ESTIMATED-dimension problem, not a modeling fix.

## T1 Mesh integrity: PASS (MEASURED)

| Check | Result |
|---|---|
| Faces | 38,762 |
| Watertight / winding consistent | yes / yes |
| Bodies | 8 (7 sector pieces + 1 strip), each watertight |
| Bounding box | 217.163 x 105.731 x 9.000 mm (coder: about 217.2 x 105.7 x 9.0) |
| Lowest point | Z = 0 |
| Total volume | 29,660 mm3 (about 36.8 g at PETG 1.27 g/cm3 solid; real mass lower with infill) |

Per-body size (MEASURED):

| Piece | Clearance / skirt height (spec) | Body Z height | Body X x Y | Volume mm3 |
|---|---|---|---|---|
| A | 0.3 / 4.5 | 7.5 | 43.3 x 45.9 | 3922 |
| B | 0.6 / 4.5 | 7.5 | 43.2 x 45.6 | 3886 |
| C | 0.9 / 4.5 | 7.5 | 43.0 x 45.3 | 3857 |
| D | 0.6 / 3.0 | 6.0 | 43.2 x 45.6 | 3758 |
| E | 0.6 / 4.0 | 7.0 | 43.2 x 45.6 | 3845 |
| F | 0.6 / 5.0 | 8.0 | 43.2 x 45.6 | 3934 |
| G | 0.6 / 6.0 | 9.0 | 43.2 x 45.6 | 4017 |
| Strip | n/a | 2.4 | 52.0 x 22.0 | 2441 |

Body height = 3.0 (plate in print pose) + skirt height, so skirt heights are consistent with the spec for all seven (Z = 6.0 to 9.0). Piece identity (letter to body) was inferred from layout order and Z heights; the engraved letters themselves were not read.
Minimum gap between bodies (bounding boxes): 11.75 mm (spec: at least 8). PASS.
Clearance differences between A, B, C show in body width (43.3 / 43.2 / 43.0 mm) as expected from the radius change.

## T2 Fit on the P2S bed: PASS (MEASURED)
217.2 x 105.7 mm on a 256 x 256 mm bed: about 19 mm spare each side in X and 75 mm in Y. Tallest piece 9.0 mm. Layout is centred.

## T3 Thicknesses (MEASURED from planar sections; thickness of the skirt is a crude area/perimeter estimate)

| Feature | Spec | Measured |
|---|---|---|
| Plate field | 2.4 mm | up-facing level at Z 2.4 (field), 2.4 mm. PASS |
| Border / tab | 3.0 mm | up-facing level at Z 3.0 (flat tab underside, border). PASS |
| Skirt radial thickness | 2.0 mm | about 1.9 mm (area/perimeter estimate at one section; true value 2.0 within estimate error). Above the 0.8 mm floor. PASS |
| Tab underside | flat | one large flat face at the top of the print pose, area about 735 mm2 per piece. PASS |

## T4 Hole strip (MEASURED from sections of the strip)

- Holes: 32, as expected (8 per field x 4 fields).
- Inlet (use-pose underside, print Z 2.35): 1.60 / 1.80 / 2.00 / 2.20 mm exactly, 8 holes each. PASS
- Bed-face mouth (print Z 0.05): 1.99 / 2.19 / 2.39 / 2.59 mm. Spec said 2.0 / 2.2 / 2.4 / 2.6. PASS
- Holes taper evenly from bed mouth to inlet and narrow upward in print pose: no overhang. PASS
- The spec's 0.4 x 45 degree chamfer on the top mouth is NOT modeled; the hole is a plain taper (0.2 mm per side over 2.4 mm). This does not affect what the strip tests. Minor.
- Web between holes at the inlet: 2.29 mm. At the bed mouth: 4.5 minus 2.6 = 1.9 mm (DERIVED, matches the coder's flag). Both are well above 2 perimeters (0.8 mm). PASS
- Hole to strip outer edge at the inlet: 1.40 mm minimum (the old 0.825 mm end margin flagged by the coder is gone in the 52 x 22 strip). PASS
- Labels: coder's 4.5 mm bold digits, 0.6 mm deep (script: engrave at 4.5 mm, depth 0.6, box 12 mm). The recess floor is at Z 0.6, so the cut goes into the part, not above it (the cut direction is correct). 59.8 mm2 of down-facing letter floor at Z 0.6 on the strip. The label to strip edge margin is about 0.83 mm (MEASURED). Label to nearest hole gap (DERIVED from the script: label row centre 7.9 mm above strip centre, top hole row about 4.5 mm above, so about 1 mm of clear space): not confirmed by section. My attempt to measure it by differencing sections was contaminated by the hole taper and gave a meaningless 0.12 mm, so label-to-hole spacing is NOT MEASURED.
- Digit stroke width: NOT MEASURED (section differencing failed, see above). Bold 4.5 mm digits normally have strokes of about 0.6 to 0.8 mm. That is 1.5 to 2 lines of a 0.4 mm nozzle, so legible but at the practical limit. Check on the first print.

## T5 Overhangs, bridging, bed adhesion (MEASURED geometry; no slicer run)

- Bed contact: about 1,130 to 1,160 mm2 per sector piece and 950 mm2 for the strip, all one flat face at Z = 0 (the use-pose top, per spec section 5). PASS
- Faces steeper than 45 degrees overhang above the bed: about 90 to 98 mm2 per sector piece, 59.8 mm2 on the strip. These are the letter-floor ceilings, the dimple dish (a down-facing spherical cap open at the bed), and the rounded 1.0 mm skirt-foot fillet at the very top of the print. Individually each is short bridging (letters under about 1 mm strokes, dimple 0.8 mm deep) or a small round, so no supports are required. I did not split the 90 mm2 into its three sources, so that split is NOT MEASURED.
- Skirt, border and tab walls are vertical. No unsupported spans above the bed except the features above. PASS
- Dimple bridging (spec R6): cosmetic only; the 0.6 mm fallback depth stays available.
- Slicer (Bambu Studio) was NOT RUN, so first-layer and seam behaviour are NOT MEASURED.

## T6 Will the coupon answer the fit questions? (design review against spec and script)

| Question | Does the coupon answer it? |
|---|---|
| `h_step` | Yes. Skirt heights 3.0 / 4.0 / 4.5 / 5.0 / 6.0 bracket 4.5 +/-1.5. Resolution 0.5 to 1.0 mm. A tab that lies flat while the foot sits on the ledge identifies the height; paper-gauge gap reads the residual. |
| Skirt clearance | Partly. 0.3 / 0.6 / 0.9 mm only finds the best of three, and is blind if `R_riser` is off by more than about 1 mm (see gate). Suggest one more pair at 0.0 and 1.5 mm, or the diameter photo first. |
| Rim bead vs flat tab underside (R2) | Yes. Tab underside is flat at Z 0 and the tab runs over the rim (R 84 to 88.5 plus overhang). |
| Hole size vs rice | Yes. Four inlet sizes, 32 holes, readable labels. |
| Ledge inner edge (79.5) | No. Nothing on the coupon touches it; the plate field starts at R 64 and sits above the pot with 0.6 mm underside clearance. The skirt inner wall (R about 81.4) clears it by about 1.9 mm. Not an issue for the part, just not tested. |
| Curvature | Only a 30 degree arc; pot ovality or a lug at the tab position is not tested (spec edge case 5). |
| Letter legibility | Sector pieces: 6 mm bold single letters A to G, 0.6 mm deep. Good. |

Sanity against the measured pot numbers: tab starts at R about 75.4 and the border sits above the ledge; skirt foot R 81.4 to 83.4 spans the ledge R 79.5 to 84. Depth 105 mm and rim-to-ledge 9.2 mm do not conflict with anything on the coupon (the coupon is 9 mm tall at most, far below the 105 mm depth, and sits within the 9.2 mm rim-to-ledge width plus tab overhang).

## T7 Drop, load and material
Not applicable in the usual sense: the coupon is a test piece. Stress points are the 5 mm concave fillets at the tab root and the 2.0 mm skirt. 3.0 mm thick tab and 2.0 mm skirt in PETG are adequate for hand fitting and dropping onto a table. Fillet and tab geometry were not stress-simulated: NOT MEASURED. PETG is the right choice here (tougher than PLA at the 2.0 mm skirt, and the same material as the final part, so fit data transfers). Do not substitute PLA.
