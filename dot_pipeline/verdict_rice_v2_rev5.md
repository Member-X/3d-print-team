# Rice Strainer v2 (Option A twin tabs), FULL PART - verdict

Date 2026-10-25. File: `outputs/rice_strainer/rice_strainer_v2.stl`. Spec: revision 5. Details in `tests.md`. Previous coupon v3 verdict in `verdict_coupon_v3.md`.

## VERDICT

- Printability on the P2S in PETG, no supports: PASS (partly measured, slicer not run).
- Fit to the Aroma ARC-914SBD: FAIL on ONE item (F1), otherwise PASS on paper. Not a go yet. Fix F1 first, then GO.
- Mating-dimension gate: OPEN. `R_ledge_in` 79.5 +/-1.5 and `h_step` 4.5 +/-1.5 are ESTIMATED and untested; no written boss acceptance on file. F1 traces to `R_ledge_in` and a spec number, so it routes to the Planner.

## What I measured (MEASURED from the STL)
- Watertight, one body, consistent winding. Volume 32,145 mm3 (coder 32,158), 40.8 g solid PETG.
- Size 214.97 x 87.5 x 13.0, lowest point Z 0. Fits the 256 bed with 20 mm to spare in X.
- Through-hole count 448 from the Euler number = 447 hex + 1 hang hole. Exactly right.
- Skirt outer radius 83.5, about 2.0 mm thick, foot 4.5 mm below the rim plane, 1.0 mm round on the outer top and foot edges present.

## What I could not measure
The check script crashed at the thickness probes. I wrote a fixed copy (`qa_scripts/rice_v2_check_b.py`), then Bash was denied; I did not work around it. NOT MEASURED: plate/border/tab thicknesses in the mesh, dam and hole sections, the 0.4 mm mouth chamfer in the mesh, overhang areas, bed contact. Slicer (Bambu Studio is installed): NOT RUN. These came from the spec and coder script instead (DERIVED) and are marked so.

## Issues, with fixes

### F1 (blocking, fit): dam ends collide with the pot ledge, strainer sits about 2 mm high
The dam bottom starts its 45 degree drop at x = 81.5, but the ledge opening is only r 79.5. For 2 mm either side the dam hangs below ledge level into solid pot. Result: the dam rests on the ledge corner, the foot and tabs float about 2 mm (0.5 to 3.5 mm over the tolerance), the paper test fails, and the gap check is meaningless. Not a modelling error: the spec dimension caused it.
Fix (Planner then Coder): start the chamfer at x = 77.0 (z -4.5), end at x = 71.5 (z -10.0); `dam_low_len` 152 to 143. Dam stays at ledge height everywhere it is over the ledge. Tag: depends on ESTIMATED `R_ledge_in`; a ruler reading of the ledge opening diameter would confirm.

### Optional improvements (not blocking)
1. Rotate the hex holes 30 degrees (flats face neighbours): webs change from 1.04 / 1.96 / 2.42 mm (vertex-to-vertex necks) to 1.5 / 2.3 / 2.7 mm. Same hole count and open area. Hex versus round: keep hex.
2. Add a 1 to 2 mm fillet at the sharp inside corner where the plate flat edge meets each tab (x +/-75.5, y 0). Low stress, but it is a crack starter and a hand snag.
3. Dimple 0.8 mm bridges marginally (about one line width per layer). If rough, use 0.6 mm. Cosmetic.
4. Sag under 5 to 10 N is estimated at 0.5 to 2 mm (hand calculation, factor of two). Press-test with 500 g.

### Reported, no change needed
- Skirt clearance 0.5 (printed gap about 0.65 to 0.9 after PETG shrink): safe, slightly loose side.
- Hole size 1.8 to 2.2 holds back the 2.5 mm grain; real holes print about 0.1 to 0.2 mm smaller. Hole strip result from the boss is still missing (provisional).
- No hole compensation, Y-centred pose, 0.8 dam fillets, dam ends buried in the skirt: all acceptable.
- PETG correct; PLA would be brittle at the 2.0 mm skirt and tab roots and softens near 55 to 60 C.

## Print-settings recommendation (ESTIMATED, not sliced)
- Material: PETG (Bambu generic PETG profile), dried first (about 65 C for 6 to 8 h). Not PLA.
- Orientation: as supplied, thumb face down on the plate; skirt and dam point up. No supports.
- Plate: smooth PEI with a thin glue-stick layer (also protects the PEI from PETG). Bed about 70 C, nozzle per profile (about 250 to 255 C).
- Layer height 0.16 mm (first layer 0.2). Line width default 0.42.
- Perimeters: 5 walls (the skirt and dam are 2.0 mm = about 5 lines, the plate webs are 2 to 2.7 mm). Arachne walls on.
- Top and bottom shells: 5 layers each. The 2.4 mm plate is then almost solid.
- Infill: 15 percent gyroid (only the border, tabs and skirt base see any).
- Brim: 3 mm outer brim for the first print as insurance against corner lift on a 215 mm PETG part. Remove if the corners stay down. Elephant-foot compensation 0.1 mm or off (the bed edge already has a 1.0 mm round).
- Seam: back or aligned, away from the thumb dimples. Detect overhang walls on. Moderate speeds (outer wall about 60 to 100 mm/s).
- Stringing: 447 holes means many travel moves. Keep retraction on, check the first layers for strings in the holes, and trim with a hobby knife.
- Estimated: about 40 g, 1.5 to 3 h (ESTIMATED, not sliced).

## First-print go / no-go checklist for the boss
Before printing:
1. Fix F1 (dam chamfer start 77.0). Do not print the current STL expecting a clean seat.
2. If possible, send a ruler or caliper photo: the ledge opening diameter (expect about 159) and the depth from rim top to ledge (expect about 4.5). If you cannot, write one line accepting the risk that these two numbers are estimates.
3. Filament dry; PEI clean with glue stick; check the slicer preview for any gap in the 5 mm hang-hole ring and in the holes.

After printing (each is go / no-go):
1. Seats flat: drops in without force, no rocking. Paper test: no sheet slides under the tabs (rim) or the foot (ledge). No-go: wedges (print again at skirt_clearance 0.7), sits high (dam not fixed, or ledge opening smaller than 79.5), rocks (h_step wrong).
2. Even gap: skirt-to-wall gap about the same left, centre and right. No-go under 0.2 mm (binding) or over 1.0 mm anywhere.
3. Sag: put 500 g on the plate; sag under 2 mm; no cracks around the holes or tabs.
4. Thumb hold while tilting: empty pot first, then with water. No-go means a retention revision, not a dimension fix.
5. Dam and holes with real rice: 2 cups then 3 cups of wet rice. Dam keeps rice back; water drains at a sensible rate; no whole grain wedged in a hole (end-on grains); hole mouths have the small chamfer.
6. Hang hole clears a hook. Tabs do not foul a pot lug or the cooker body.
7. Report: photo of the part on the pot with a ruler, and whether the gap was even. That upgrades `R_riser` to a full-skirt result.

## Tool note
Bash worked for one python run (`rice_v2_check.py`), which crashed on an empty ray hit. The fixed copy `rice_v2_check_b.py` was written with Write; running it was denied and I did not retry by other means.
