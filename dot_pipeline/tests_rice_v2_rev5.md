# Rice Strainer v2 (Option A twin tabs), FULL PART - test results

Date 2026-10-25. Spec: `specs.md` revision 5. File: `outputs/rice_strainer/rice_strainer_v2.stl` (print pose). Coder script read in full: `build_rice_strainer_fusion_v2.py`; coder log: `qa_scripts/build_rice_strainer_v2_log.txt`. Previous coupon v3 results are in `tests_coupon_v3.md`.
Printer assumptions: Bambu P2S, 0.4 mm nozzle, PETG, 0.16 mm layers, no supports.
Tags: MEASURED = computed from the STL this pass. DERIVED = arithmetic on spec, script or measured numbers. NOT MEASURED = not checked.

## Tool status (read this first)
- `qa_scripts/rice_v2_check.py` ran under `python -I` and gave the mesh-integrity, bbox and skirt results below, then CRASHED at the thickness probes (the original `ray_z` fails when a probe ray hits nothing, e.g. a probe landing in a hex hole).
- I wrote a fixed copy, `qa_scripts/rice_v2_check_b.py` (empty-hit guard, plus new checks: dam-versus-ledge section, hole webs, genus, bed contact, overhangs). The Bash tool was then DENIED when I tried to run it. I did not work around the denial. Everything the script would have measured after the skirt block is marked NOT MEASURED, or DERIVED where I could work it out from the spec and the coder script.
- Slicer: Bambu Studio is installed (`C:\Program Files\Bambu Studio\bambu-studio.exe`) but I could not run it (same denial). Slicer checks: NOT RUN.
- To finish: approve Bash for `python -I rice_v2_check_b.py <stl>` and a Bambu Studio slice, or run them by hand.

## 0. Gate: ESTIMATED dimensions that mate with the pot

| Dimension | Spec value | Tag | Status |
|---|---|---|---|
| `R_riser` (skirt seats against it) | 84.0 +/-1.0 | MEASURED-BY-FIT (coupon C0.3 snug, C0.6 best) | Strongest we have. Short 43 mm arc only, not a full 180 degree skirt |
| `R_ledge_in` (ledge opening; drives the foot bearing AND the dam) | 79.5 +/-1.5 | DERIVED/ESTIMATED, tested by nothing | OPEN. Directly causes finding F1 below |
| `h_step` (ledge depth below rim) | 4.5 +/-1.5 | ESTIMATED (H4.5 pieces were best readings) | OPEN, mild support |
| Ledge width, rim ring width | 4.5 | ESTIMATED | OPEN |
| Pot wall 10 to 15 mm below ledge | unknown | UNKNOWN | OPEN, affects the dam |

There is no manufacturer drawing, no caliper reading and no written boss acceptance of the risk in the files (a coordinator message is not acceptance). Spec section 8 says the first full print IS the fit test; that is a Planner statement, not boss acceptance. To close the gate, ask the boss for ONE of: (a) a ruler or caliper photo of the ledge opening diameter and the depth from rim top down to the ledge, or (b) a one-line written "I accept the risk, print on estimates". Those two numbers would turn F1 below from a probable collision into a known one.

## T1 Mesh integrity: PASS (MEASURED)

| Check | Result | Expected |
|---|---|---|
| Watertight / winding consistent | True / True | yes |
| Bodies | 1 | 1 |
| Volume | 32,145.0 mm3 | coder 32,158.4 (diff 13 mm3, 0.04 percent, tessellation) |
| Weight, solid PETG at 1.27 g/cc | 40.8 g | spec 40 g (36 to 47) |
| Faces | 27,246 | n/a |
| Euler number | -894 -> 448 through-holes | 447 hex + 1 hang hole = 448. Exact match (DERIVED from Euler), so no hex hole merged, lost or doubled |
| Bounding box (print pose) | X -107.485..107.485 (214.97), Y -43.75..43.75 (87.5), Z 0..13.00 | 215 x 87.5 x 13. The 0.015 mm short in X is the tessellated tab end arc |
| Lowest point | Z = 0 | Z = 0 |

## T2 Bed fit on 256 x 256: PASS (MEASURED)
214.97 x 87.5 x 13.0. Spare: 20.5 mm each side in X, 84 mm each side in Y. Y-centred pose (coder choice) puts the part on the middle of the plate, fine for a P2S.

## T3 Skirt, plate, border, tabs, dam, hole sizes

MEASURED (script ran this far):
- Skirt outer radius: max 83.500. PASS (spec 83.5).
- Skirt radial thickness at the centreline (angle 90): solid from r 81.500 to 83.470 = 1.97 mm (outer 0.03 short is the chord of the tessellated arc). At 20 / 45 / 135 / 160 degrees: 81.477 to 83.49. PASS (spec 2.0, 81.5 to 83.5).
- Skirt foot bottom: ray at five angles (10, 45, 90, 135, 170 deg) shows solid from use-z +3.0 (plate top) to -4.497..-4.499. Skirt height 4.5 below rim plane. PASS.
- Fillets present: at 0.1 mm in from the skirt outer edge the top is at z 2.427 and the foot bottom at -3.927. A 1.0 mm round predicts 2.436 and -3.936. So the 1.0 mm top-outline and 1.0 mm foot fillets are real. PASS. At 0.1 mm in from the inner edge the foot is sharp (3.0, -4.5), as the script intended (outer edge only).
- Foot flat bearing width after the fillet: about 1.0 mm (r 81.5 to 82.5). DERIVED. Fine on a ledge at least 4 mm wide.

DERIVED from the script and log (STL not probed because of the crash):
- Plate field 2.4 mm (use z 0.6 to 3.0), border 3.0, tab 3.0: sketched and extruded at those values in the script. NOT MEASURED in the STL.
- Dam 2.0 x 10.0, y 0..2: log shows dam bbox y 0.00..2.00, z -10.00..0.30. OK. Dam ends at |x| 82.5, buried inside the 81.5 to 83.5 skirt wall: confirmed by reading the profile in the script. OK.
- Hang hole 5.0 at (102.5, 8): one cut, +X only. Genus 448 agrees. -X tab has none by construction.
- Hex hole count 447 (log) and genus 448 (MEASURED). PASS.

NOT MEASURED: hex hole size profile (1.8 to 2.2 to 3.0 mouth), mouth chamfer present on every hole (the tool in the script includes it, 20 faces, so it is expected), dimple depth, tab thickness probes, dam section widths. Re-run `rice_v2_check_b.py`.

Hole geometry by arithmetic (DERIVED): hex across-flats 1.8 at the rice face, 2.2 at 0.4 mm below the mouth, 3.0 at the mouth. Circumradius 1.04 / 1.27 / 1.73. Nearest hole to border arc: centre r <= 75 plus 1.73 = 76.73, border starts r 77.5, margin 0.77 mm. Nearest hole to flat border (ends y 5): centre y >= 8 minus 1.73 = 6.27, margin 1.27 mm. Nearest to tab root: 14 mm centre exclusion. No hole touches the dam (y 0..2), the border or the hang hole. PASS (DERIVED; confirm with `rice_v2_check_b.py` hole block).
Open drain area at the narrow end: 447 x 0.866 x 1.8^2 = 1,254 mm2 (spec 1,250). PASS.

## F1 FAIL (DERIVED, high confidence): dam chamfer starts at x = 81.5, which is outside the ledge opening. The strainer will sit about 2 mm high.

From the script (profile `prof`) and spec section 3 item 3: the dam bottom is at ledge level (z -4.5) from |x| 82.5 to 81.5, then drops along a 45 degree line to z -10.0 at |x| 76.0. The pot ledge opening radius is `R_ledge_in` 79.5 (ESTIMATED). Below ledge level the pot is solid from r = 79.5 outwards (that is what a ledge is).
- At |x| = 79.5 the dam material reaches down to z = -4.5 - (81.5 - 79.5) = -6.5. At |x| = 80.5 it reaches -5.5. So a triangle about 2.0 mm wide and 2.0 mm deep, at each end of the dam, sits inside the pot's ledge material.
- Effect: the dam's sloped end rests on the inner corner of the ledge. The strainer cannot go down the last 2.0 mm (nominal). Skirt foot floats about 2 mm above the ledge; the tabs float about 2 mm above the rim. Checklist item 1 (seats flat, paper test) fails. It also invalidates the skirt-gap check, because the skirt is not at depth.
- Sensitivity: if `R_ledge_in` is 81.0 the lift is 0.5 mm; if 78.0 it is 3.5 mm. Any wall taper below the ledge makes it worse.
- Cause: the planner put the chamfer start at the skirt inner radius (81.5), not inside the ledge opening. The coder built exactly what the spec said. Traces to the ESTIMATED `R_ledge_in` and to spec section 3 item 3: ROUTE TO THE PLANNER, not a modelling bug.
- Fix (small): start the chamfer well inside the ledge opening: `xc` = 77.0 (R_ledge_in low bound 78.0 minus 1.0), chamfer to x = 71.5 at z -10.0, `dam_low_len` 143.0. For |x| between 77.0 and 82.5 the dam bottom stays at -4.5 (ledge level, sits on the ledge, harmless). Rice still held by 143 mm of full-height lip.
- Also needed: confirm with a ruler that the pot wall just below the ledge is not narrower than 78 (risk R4).

## T4 Bed contact, overhangs, bridging (geometry reasoning; slicer NOT RUN, script block NOT MEASURED)

- Bed face: the whole thumb face (plate top, tab tops) is flat at Z 0. DERIVED bed contact about 8,500 mm2 (half disc 10,950 + tabs about 1,210 - hex mouths 447 x 7.8 = 3,480 - dimples and hang hole about 120). Adhesion area is large. PASS.
- Bed-edge 1.0 mm fillet: first layer is inset about 0.46 mm at the outline, then steps out about 0.19, 0.12 mm per layer. This is a tiny overhang next to the bed, fully supported by the layer below. Acts like built-in elephant-foot relief. PASS. It also means the Bambu "elephant foot compensation" can be left at 0 to 0.1.
- Skirt, border, dam, tabs: vertical walls growing from the plate. No overhang. The skirt-top 1.0 mm round and dam 0.8 mm rounds taper inward as they go up, which is fine. PASS.
- Hole walls: 5.7 degree inward lean over 2.0 mm, no overhang problem. Mouth chamfer: exactly 45 degrees (0.4 across 0.4). Exactly at the usual limit; PETG handles 45 degrees; the 6 hex corners of the chamfer may droop 0.1 mm. Cosmetic. PASS (marginal).
- Dimple (hand side, so at the bed in print pose): a spherical dish 0.8 deep, rim wall about 20 degrees above horizontal. Each 0.16 mm layer must bridge about 0.43 mm sideways, roughly one line width. Marginal; expect slight roughness or fuzz on the dimple, which is a thumb surface. Does not affect fit. If the first print is rough, use 0.6 mm depth. Same geometry as the coupon the boss already printed.
- Dam: a 2.0 mm wall, 10 mm tall, 152 mm long, standing free in print pose (print z 3 to 13). 5 lines thick, no overhang. It is the tallest, thinnest feature. It may ripple or wobble in the upper layers. Not a failure.
- 447 holes means many travel moves. PETG stringing across hole mouths is the likeliest cosmetic issue.
- Supports: none needed. Overhang area >45 degrees: NOT MEASURED (expected: dimples about 100 mm2 plus hole chamfers at exactly 45).

## T5 Hex holes versus round, hole webs (DERIVED)

- Orientation as built: hex vertices point at the six neighbours (vertices at 0, 60, ... degrees, grid pitch 4.5 along X and at 60 degrees). So every web is a vertex-to-vertex neck: 4.5 - 2 x circumradius = 2.42 mm at the 1.8 narrow end, 1.96 at 2.2, and only 1.04 mm at the 3.0 mouth. The 1.04 mm necks are sharp slivers in the first 0.4 mm of print (2.5 lines). Printable, not pretty.
- Better orientation (optional, one-line change in the hex sketch, rotate 30 degrees so flats face the neighbours, honeycomb style): webs become 4.5 - af = 2.7 / 2.3 / 1.5 mm, even and stronger, same hole count and same open area. Recommended but not blocking.
- Hex versus round: inscribed circle of the hex equals the round hole of the same size (1.8), so hex holds back the same grain, with about 10 percent more open area (hex 2.81 mm2 versus round 2.54). Printability with a 0.4 nozzle: a 1.8 mm hex is about 4.5 line widths across; corners will round slightly (inner radius at least 0.2 mm), and PETG bulge will shrink the as-printed hole by roughly 0.1 to 0.2 mm (ESTIMATED). Expect real narrow-end size 1.6 to 1.7 mm across flats, still well below the 2.5 mm grain width, drain area about 20 percent less than modelled. Round would print marginally truer, but hex is acceptable. Keep hex; do not switch for printability. Hole strip result (1.6/1.8/2.0/2.2) is still not reported by the boss, so 1.8 is provisional (ESTIMATED, spec R5).
- No shrink compensation on holes (coder choice): acceptable. FDM holes shrink, which here only reduces drain area a little and increases grain retention. Do not enlarge them. Starch clogging is the real risk, not size.
- Grain retention note: rice grain is about 7 x 2.5 mm; grain thickness is likely 1.8 to 2.0, so an end-on grain approaches the 1.8 hole. Whole grains standing end-on can wedge in. Test with real rice (checklist 5).

## T6 Fit test (the real question)

Fit and clearance, against pot data (spec 4a). All pot values carry the tags in section 0.

| Item | Part | Pot | Gap / result | Verdict |
|---|---|---|---|---|
| Skirt vs riser wall | R_out 83.5 (MEASURED) | R_riser 84.0 +/-1.0 (MEASURED-BY-FIT) | 0.5 nominal; 0 to 1.5 over the +/-1.0 range. PETG shrink 0.2 to 0.5 percent (ESTIMATED) takes 0.15 to 0.4 mm off the printed radius, so printed gap 0.65 to 0.9 nominal | PASS, on the loose side. Full 180 degree arc, ovality and warp untested |
| Foot vs ledge | foot r 81.5..83.5, flat bearing 81.5..82.5 | ledge r 79.5..84.0 | fully on the ledge; 2 mm to spare inward | PASS if R_ledge_in <= 81.0 |
| Tab vs rim | flat underside z 0, x 75.5..107.5, y -4..20 | rim ring r 84..88.5, bead/groove unknown | bears on about 4.5 mm of rim; overhangs outward about 19 mm | PASS on paper; R2 (bead rocking) open |
| Plate border vs rim | border underside at z 0, r 77.5..83.5 | ledge is 4.5 mm below | clears | PASS |
| Dam vs ledge opening | chamfer starts x 81.5 | ledge opening r 79.5 | INTERFERENCE 2.0 mm | FAIL (F1) |
| Dam vs pot wall below ledge | dam bottom x 76, z -10 | wall radius about 79.5 or less if tapered | 3.5 mm to spare at the bottom (UNKNOWN taper) | PASS conditional |
| Skirt vs pot lug/handle at 0/180 degrees | skirt ends flush at y 0 | unknown | NOT MEASURED | open |
| Tab overhang vs cooker body | 19 mm beyond rim | unknown | NOT MEASURED | open |

Hardware mounting hardware check: the pot has no screws or bosses at the ledge; the only "hidden" feature to clear is the ledge corner, which is exactly where F1 collides.

## T7 Load, sag and thumb pressure (DERIVED hand calculation, NOT simulated)

- Spec acceptance: sag under 2 mm with 500 g (5 N), load about 10 N.
- Plate treated as a circular plate, simply supported, radius 77, t 2.4, E 1,800 MPa (printed PETG, in-plane): D = 2,300 N mm. Solid-plate deflection at 10 N uniform over the half disc: about 1.0 mm for a full disc support, less for the half disc stiffened by the 10 mm deep dam rib along the flat edge. Perforation (ligament efficiency (4.5 - 2.2) / 4.5 = 0.51) roughly doubles that: about 1 to 2 mm at 10 N, 0.5 to 1 mm at 5 N. Within the 2 mm limit at the 5 N acceptance load, marginal at 10 N. Factor-of-two uncertainty. PASS (low confidence). A real 500 g press test will settle it.
- Dam: bending from a 3 N rice surge on a 152 x 2 mm rib is well under 1 MPa. PASS.
- Tab: 10 N pinch at 15 mm lever is 150 N mm over a 24 x 3 mm section (36 mm3) is 4 MPa; a sharp 270 degree corner (Kt about 2 to 3) gives 8 to 12 MPa. PETG yield about 45 to 50 MPa. Load is along the layers because the tab prints flat. PASS.
- The sharp re-entrant corner where the plate flat edge meets the tab inner edge (x 75.5, y 0) is NOT filleted (only the arc-side corner has the 5 mm round). It is a stress riser, low stress, but also a hand snag. Recommend a 1 to 2 mm vertical-edge fillet. Not blocking.
- Thumb retention: untested (spec R3).

## T8 Drop test (DERIVED, not simulated)

40 g part, table-height drop (about 0.8 m, 0.3 J), onto tile.
- Flat or tab-first: 3.0 mm tab, 5 mm root round on the arc side. PETG deflects rather than cracks. PASS.
- Skirt-edge or dam-edge first: 2.0 mm wall (5 lines). Energy spread along a 152 to 262 mm edge. PASS in PETG. The skirt and dam are vertical walls grown layer by layer in print pose, so a sideways hit loads layer bonds in tension; interlayer strength of PETG (about 25 to 30 MPa) is far above the calculated stress. PASS.
- Hex webs 1.04 mm at the mouth: first thing to chip if the part is dropped face down on a hard corner. Dishwasher use not intended.
- Worst realistic spot: the sharp re-entrant tab corner (T7), plus the 2.0 mm skirt-top edge if wedged in the pot. No crack expected.

## T9 Material check

- PETG is the right call. Reason: ductile (does not snap at the 2.0 mm skirt or tab root), glass transition about 80 C (rinse water and hot pot are safe), low water uptake.
- PLA would be the failure: brittle at the 2.0 mm skirt and the tab roots, glass transition 55 to 60 C (warps in hot rinse or a hot car), creeps under thumb load. Do not print this in PLA.
- ABS or ASA (P2S can print both) would also work and tolerate hotter water, but they warp more on a 215 mm part and add fume and styrene concerns for a food-contact item. Not recommended over PETG.
- Food safety: FDM is not certified food-safe (spec R7). Rinse and dry; hang by the hang hole.

## T10 Use-case edge cases

- Cable management / humidity: not applicable. Water and starch exposure: PETG fine. Hang hole 5.0 mm with 2.5 mm ring to the tab end (about 6 lines). PASS.
- 6.3 mm unperforated band along the dam (y 0 to 6.3): a little water will sit there while the pot tilts. Cosmetic.
- Tab overhang 19 mm beyond rim could foul a cooker lug; check 6 of the checklist.
- Print-time estimate: NOT MEASURED. About 32 cm3; expect roughly 1.5 to 3 hours (ESTIMATED).

## T11 Coder-flagged choices, one by one

| Choice | Verdict |
|---|---|
| Hexagonal holes | Keep. Rotate 30 degrees to honeycomb for even webs (optional). Round is not needed |
| 5 mm fillet only at arc junction | Acceptable. Add 1 to 2 mm at the re-entrant corner at (+/-75.5, 0) (optional, cheap) |
| 0.8 mm dam-edge fillets (leaving 0.4 mm flat on a 2.0 wall) | Fine. The dam tip is one line wide at the very top of the print; cosmetic |
| Dam ends buried in skirt | Good idea, confirmed in the script. But see F1: the chamfer start is wrong |
| Y-centred print pose | Fine. Bed fit PASS |
| No shrink compensation on holes | Acceptable (T5) |

## Not measured (list)
Everything after the skirt block of `rice_v2_check.py` (thickness probes, dam sections, hole sections and sizes, mouth chamfer, hole positions in the mesh, overhang areas, bed contact area); slicer run (support and adhesion preview); tab and dimple dimensions; stress by simulation.
