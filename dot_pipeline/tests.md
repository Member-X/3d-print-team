# Rice Strainer v2 rev 6 (Option A twin tabs), FULL PART - test results

Date 2026-10-25. Spec: `specs.md` revision 6. File: `outputs/rice_strainer/rice_strainer_v2.stl` (print pose, rebuilt by the Coder). Previous (rev 5 STL) results are backed up in `tests_rice_v2_rev5.md`; coupon v3 in `tests_coupon_v3.md`.
Printer assumptions: Bambu P2S, 0.4 mm nozzle, PETG, 0.16 mm layers, no supports.
Tags: MEASURED = computed from this STL by me this pass. DERIVED = arithmetic on measured or spec numbers. NOT RUN / NOT MEASURED = not checked.
Method: `python -I` with trimesh + shapely. Scripts in `H:\ClaudeStuff\3d-print-team\qa_scripts\`: `rice_v2_check_b.py` (full check, ran to completion) and `rice_v2_probe_fillets.py` (new: tab-root fillet and dam-below-ledge column probes, ran to completion). Both run independently of the Coder's numbers.
Tool status: Bash worked for both python runs. A Bambu Studio CLI slice attempt (P2S profile, 0.16 mm, PETG) was DENIED; I did not work around it. SLICER: NOT RUN.

## 0. Gate: ESTIMATED dimensions that mate with the pot (checked first)

| Dimension | Value | Tag | Status |
|---|---|---|---|
| `R_riser` | 84.0 +/-1.0 | MEASURED-BY-FIT (43 mm arc pieces) | Best we have; full 180 degree arc untested |
| `R_ledge_in` (ledge opening) | 79.5 +/-1.5 | ESTIMATED/DERIVED, tested by nothing | OPEN. F1 margin and foot bearing depend on it |
| `h_step` (rim top to ledge) | 4.5 +/-1.5 | ESTIMATED (H4.5 coupon pieces were best) | OPEN |
| Ledge width, rim ring | 4.5 | ESTIMATED | OPEN |
| Pot wall below ledge | assumed >= R 79 | UNKNOWN | OPEN. Dam bottom is at 71.5, so it clears even a wall at R 74 |

Gate result: NOT CLOSED. No manufacturer drawing, no ruler or caliper reading, and no written boss acceptance on file. Messages from the coordinator or Planner are not acceptance. The first print may go ahead only after the boss sends EITHER the two ruler readings (ledge opening diameter, expect about 159; rim-to-ledge depth, expect about 4.5) OR one written line accepting the estimate risk (for example "print on the estimates"). Any fit failure traced to these values routes to the Planner, not to the Coder.

## T1 Mesh integrity: PASS (MEASURED)

| Check | Result | Expected |
|---|---|---|
| Watertight / winding consistent | True / True | yes |
| Bodies | 1 | 1 |
| Volume, weight (1.27 g/cc solid) | 32,053.0 mm3, 40.7 g | Coder 32,053, 40.7 g; spec about 40 g |
| Faces | 27,486 | n/a |
| Euler number | -894 -> 448 through-holes | 447 hex + 1 hang hole. Exact |
| Bounding box | X +/-107.485 (214.97), Y +/-43.75 (87.5), Z 0 to 13.00 | 215 x 87.5 x 13; 0.015 short in X is tessellation of the tab end arc |
| Lowest point | Z = 0 | Z = 0 |

## T2 Bed fit on 256 x 256: PASS (MEASURED)
214.97 x 87.5 x 13.0; 20.5 mm spare each side in X, 84 mm in Y. Y-centred pose is fine on the P2S.

## T3 Features against spec rev 6 (MEASURED unless marked)

| Feature | Measured | Spec | Result |
|---|---|---|---|
| Skirt outer radius | 83.500 max | 83.5 | PASS |
| Skirt radial thickness | 81.500 to 83.470 at 90 deg; 81.473 to 83.490 at 20 / 160 deg (about 2.0, minus tessellation chord) | 2.0 (81.5 to 83.5) | PASS |
| Skirt height / foot depth | foot bottom -4.497 to -4.499 at 5 angles | 4.5 | PASS |
| Plate field | solid use-z 0.6 to 3.0 = 2.4 | 2.4 | PASS |
| Border (arc and flat) | solid 0 to 3.0 = 3.0 | 3.0 | PASS |
| Tab | solid 0 to 3.0 = 3.0 (at x 85, y 15), both tabs | 3.0 | PASS |
| Thumb dimple | top at 2.21 at centre, both tabs = 0.79 deep | 0.8 | PASS |
| Hang hole | open (no material) at (102.5, 8) on +X; solid at (-102.5, 8) | +X only, 5.0 | PASS. Eq. diameter 4.99 at every section |
| Dam thickness / depth | y 0.415 to 1.585 at z -9.9 (0.8 mm edge fillets leave a 1.17 mm tip at 0.1 mm above the bottom), bottom at -10.0 | 2.0 x 10.0 | PASS |
| Dam to plate junction | column at y 2.5 reaches -0.134 (1.0 mm fillet at the dam/plate junction) | 1.0 fillet | PASS |
| Fillets, skirt top and foot | at 0.1 mm in from the edge: top 2.427, foot -3.927 (1.0 mm round predicts 2.436 / -3.936); inner foot edge sharp | 1.0 outer | PASS |
| Tab end top round | at 0.2 mm in from tab end: top 2.585 to 2.709 | 1.0 | PASS |

## F1 re-test (blocking item from rev 5): PASS (MEASURED)

Dam half-length by section (x extent of the dam strip, y < 2), against the ledge plane z = -4.5:

| Use z | Dam x extent | Meaning |
|---|---|---|
| -4.0 | +/-83.37 | above ledge level, buried in the skirt, harmless |
| -4.6 | +/-76.90 | 0.1 below ledge level: material only inside |x| 76.9 |
| -5.0 | +/-76.50 | |
| -6.0 | +/-75.50 | |
| -7.0 | +/-74.50 | |
| -9.9 | +/-71.60 | bottom |

Column probe at y = 1: for |x| >= 77.1 the dam bottom is at -4.5 exactly (x = 77.1, 78, 79.5, 80.5, 81.5, 82.4 all -4.5). Chamfer is 45 degrees (x 76.9 -> -4.6, 76.0 -> -5.5, 74.0 -> -7.5, 72.0 -> -9.5, 71.5 -> -10.0).
Result: NO dam material below the ledge plane outside |x| <= 77.0. Clearance to the nominal opening (79.5) is 2.5 mm, to the worst-case opening (78.0) is 1.0 mm. If the real opening is below 78.0 the dam would still touch (risk R4, open). F1 is fixed in the STL. The result is only as good as the ESTIMATED `R_ledge_in`.

## T4 Tab-root fillet: PASS (MEASURED by probe, size consistent with 1.5 mm)

Inside corner where the plate flat edge meets the tab inner edge at (+/-75.5, 0), empty quadrant x < 75.5, y < 0. A 1.5 mm fillet has its centre at (74.0, -1.5), so material appears at (75.2, -0.2), (75.3, -0.3), (75.0, -0.05) and not at (74.5, -0.2) or (73.0, -0.2).
Result: (75.2, -0.2) solid; (75.3, -0.3) solid; (75.35, -0.1) solid; (75.0, -0.05) solid; (74.5, -0.2) empty; (73.0, -0.2) empty; identical on the -X tab. Consistent with a 1.5 mm vertical-edge fillet, both sides. The fillet runs through the full tab thickness (solid column to z 0). Radius is bracketed (1.0 to about 2.0) rather than measured to 0.1 mm.
Arc-side 5 mm fillet at (+/-81.07, 20): (82.5, 20.3) solid, (83.5, 21.0) empty, (86.0, 20.3) empty, both sides. PASS.

## T5 Holes (MEASURED): PASS

| Section (use z) | Hex across flats | Expected |
|---|---|---|
| 0.65 (rice face) | 1.810, all 447 identical | 1.81 |
| 1.50 | 1.980 | 1.98 |
| 2.50 | 2.180 | 2.18 |
| 2.80 | 2.600 | 2.60 |
| 2.95 | 2.900 | 2.90 |
| 2.99 (mouth) | 2.980 | 2.98 (3.0 at z 3.0) |

- Count 447 hex holes at every section; the extra openings are only the hang hole (4.99) and the two dimples. The 0.4 mm x 45 degree mouth chamfer is present on every hole (mouth 2.98 vs 2.18 at 0.5 mm down).
- Hex rotation: webs between holes are now 1.510 mm at the mouth and 2.520 mm at mid-depth (rev 5 had 1.04 at the mouth). Honeycomb flats facing neighbours. Even and stronger. PASS.
- Position: max hole centre radius 74.97 (limit 75); farthest mouth vertex radius 76.68 vs border start 77.5 (0.82 mm margin, border not broken); nearest mouth vertex y 6.27 vs flat border end 5.0 (1.27 mm); min centre y 8.00. No hole touches the dam, dimple or hang hole.
- Drain area at the narrow end: 447 x 0.866 x 1.81^2 = 1,268 mm2 (DERIVED; spec 1,250). Expect about 20 percent less after PETG bulge (ESTIMATED).
- Hex vs round for a 0.4 nozzle: keep hex. A 1.81 hex is about 4.5 line widths across, prints cleanly, corners round slightly. Inscribed size equals a round hole of the same size, so it holds back the same grain with about 10 percent more open area. Round is not needed.

## T6 Overhangs, bridging, bed adhesion (MEASURED geometry; slicer NOT RUN)

- Bed contact: 8,004 mm2 flat at Z 0 (the whole thumb face). Excellent adhesion area. PASS.
- Down-facing area counts (print pose, above the bed): normal steeper than 45 degrees: 2,731 mm2; excluding exactly-45: 418 mm2 (n_z < -0.72); steeper than 64 degrees from vertical: 326 mm2; flat-down above bed: 57.7 mm2.
- Where it is: the sloped faces sit in print-z buckets 0.0 to 0.7 mm only. Nothing steeper than 45 degrees exists above z 0.8. Reading by source:
  - About 2,300 mm2 of the 2,731 is the 447 hole mouth chamfers, which are exactly 45 degrees (0.4 across, 0.4 deep) and are counted by floating-point rounding. Each hole is 0.4 mm tall at 45 degrees: layers step in by 0.16 mm each (under half a line width). Normal for PETG; PASS.
  - The remaining 418 mm2 beyond 45 degrees is the 1.0 mm bed-edge round (the first layer is inset about 0.46 mm, then 0.19 / 0.12 / 0.08 mm steps; each layer is supported by the one below) and the two dimple dishes (ceilings at z about 0.8). PASS.
  - Flat-down 57.7 mm2: 44.2 mm2 is at z 0.01 (bed-level tessellation, not an overhang) and 13.5 mm2 at z 0.71 to 0.79 is the two dimple domes' ceilings: a 0.8 mm tall bridge of about 7 mm, in PETG. Acceptable, may fuzz slightly. Cosmetic (thumb surface).
- Hole chamfer 0.4 mm and 1.0 mm bed fillets: both fine for the P2S. Neither needs supports. The 1.0 mm bed fillet acts as elephant-foot relief, so set elephant-foot compensation to 0 (or 0.1 at most).
- Skirt, border, dam, tabs: vertical walls growing upward, no overhang. The dam (2.0 x 10.0, 143 mm full depth, 152 mm total length at ledge level) stands free from print z 3 to 13. Five lines thick, may ripple at the top. Not a failure.
- Supports: none needed anywhere. Bed adhesion PASS. Slicer preview: NOT RUN.

## T7 Fit and clearance (against pot data in section 0)

| Item | Part | Pot | Result |
|---|---|---|---|
| Skirt vs riser wall | R 83.5 (MEASURED) | 84.0 +/-1.0 | 0.5 nominal, 0 to 1.5 over tolerance. After PETG shrink (0.2 to 0.5 percent, ESTIMATED) printed gap about 0.65 to 0.9. PASS, on the loose side |
| Foot vs ledge | foot r 81.5 to 83.5, flat bearing 81.5 to 82.5 | ledge 79.5 to 84.0 | on the ledge; PASS if opening <= 81.0 |
| Tab vs rim | flat underside z 0 | rim ring r 84 to 88.5 | bears on about 4.5 mm; bead/groove rocking (R2) open |
| Plate border vs rim | underside z 0, r 77.5 to 83.5 | ledge 4.5 below | clears. PASS |
| Dam vs ledge opening | nothing below ledge plane for |x| > 77.0 | opening 79.5 +/-1.5 | PASS (1.0 mm margin at the worst case) |
| Dam vs wall below ledge | dam x 71.5 at the bottom, 76.9 at z -4.6 | wall assumed >= R 79 | 2 to 7.5 mm to spare. PASS conditional on the unknown wall |
| Lug/handle at tabs, cooker body | tab overhang about 19 mm | unknown | NOT MEASURED |
| Mounting hardware / screws | none on this pot's ledge | n/a | the only hidden feature is the ledge corner, now clear |

## T8 Load, drop, material (DERIVED, not simulated; unchanged from rev 5 except where noted)

- Sag: hand calculation 0.5 to 1 mm at 5 N, 1 to 2 mm at 10 N, factor-of-two uncertainty. PASS (low confidence); press-test with 500 g.
- Tab: 10 N pinch gives about 4 MPa nominal, and the 270 degree corner is now filleted 1.5 mm (stress concentration falls from Kt about 2 to 3 to about 1.5), so about 6 MPa. PETG yield is 45 to 50 MPa. PASS. This removes the rev 5 crack-starter and hand snag.
- Drop (0.8 m, 40 g, 0.3 J onto tile): tab, skirt and dam edges survive in PETG; interlayer strength far above calculated stress; widest webs now 1.5 mm at the mouth, so face-down hard-corner chipping is less likely than in rev 5. PASS.
- Material: PETG is right (ductile at the 2.0 mm skirt, Tg about 80 C for hot rinse water). PLA would be the failure: brittle at the skirt and tab roots, Tg 55 to 60 C, creeps. ABS or ASA would work but warp more on a 215 mm part and are worse for food-contact. Do not use PLA.
- Food safety: FDM is not certified food-safe (R7). Rinse, dry, hang on the hang hole.

## T9 Coder-flagged choices (final)

| Choice | Verdict |
|---|---|
| Hex holes, rotated 30 deg | Keep, confirmed |
| 5 mm fillet at the arc junction + 1.5 mm at the plate/tab inside corner | Both present, PASS |
| 0.8 mm dam edge fillets | Fine; 1.17 mm tip at the bottom |
| Dam ends buried in the skirt | Fine (dam x +/-83.37 at z -4.0 sits inside r 81.5 to 83.5) |
| Y-centred print pose | Fine |
| No shrink compensation on holes | Acceptable; do not enlarge |

## Remaining risks / not measured
- GATE: `R_ledge_in`, `h_step`, ledge width ESTIMATED; no written boss acceptance. (Blocks the first print until closed.)
- Full 180 degree skirt on an oval pot, PETG warp (R1b), rim bead/groove rocking (R2), thumb retention (R3), pot wall below the ledge (R4), hole strip result and end-on grains (R5), dimple bridge roughness (R6), food safety (R7).
- NOT RUN: slicer preview (support, seam, stringing, print time). NOT MEASURED: stress by simulation, tab overhang vs cooker lugs, print time (about 1.5 to 3 h ESTIMATED).
