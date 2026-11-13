# Rice Strainer v2 rev 6 (Option A twin tabs), FULL PART - verdict

Date 2026-10-25. File: `outputs/rice_strainer/rice_strainer_v2.stl` (print pose). Spec: revision 6. Details in `tests.md`. Previous rev 5 verdict in `verdict_rice_v2_rev5.md`.

## VERDICT

- Printability on the P2S, PETG, no supports: PASS (MEASURED geometry; slicer NOT RUN).
- Fit to the Aroma ARC-914SBD: PASS on paper. The rev 5 blocking defect (F1, dam hanging into the ledge) is FIXED and verified in the STL.
- Gate on ESTIMATED mating dimensions: NOT CLOSED. `R_ledge_in` 79.5 +/-1.5, `h_step` 4.5 +/-1.5 and ledge width are estimates; no written boss acceptance is on file (agent messages do not count).
- **First print: CONDITIONAL GO.** Go as soon as the boss sends either (a) two ruler readings (ledge opening diameter, expect about 159 mm; rim-to-ledge depth, expect about 4.5 mm) or (b) one written line accepting the estimate risk, for example "print on the estimates". Until then it is a hold, not a no-go on the design. Any fit failure traced to those estimates goes back to the Planner, not the Coder.

## Verified this pass (all MEASURED from the STL)
- Watertight, 1 body, 214.97 x 87.5 x 13.0 mm, lowest Z 0, 32,053 mm3 = 40.7 g solid. Fits the bed with 20 mm to spare in X.
- 448 through-holes from the Euler number = 447 hex + 1 hang hole. Hang hole in the +X tab only.
- Skirt R 83.5, about 2.0 thick, foot 4.5 deep. Plate field 2.4, border 3.0, tabs 3.0, dimples 0.79 deep, dam 2.0 x 10.0.
- F1 fix: nothing of the dam lies below the ledge plane (z -4.5) outside |x| <= 77.0. Dam half-length is 76.9 at z -4.6, 71.6 at the bottom; at |x| >= 77.1 the dam bottom is exactly -4.5. 45 degree slope. Margin to the nominal opening 2.5 mm, to the worst-case opening 78.0 it is 1.0 mm.
- Tab-root inside corner at (+/-75.5, 0): filleted, consistent with 1.5 mm, through the full tab thickness, both tabs. 5 mm arc-side fillet also present.
- Holes rotated 30 degrees: webs 1.51 mm at the mouth, 2.52 mm mid-depth. Hole sizes 1.81 / 1.98 / 2.18 / 2.60 / 2.90 / 2.98 at z 0.65 / 1.5 / 2.5 / 2.8 / 2.95 / 2.99. The 0.4 mm mouth chamfer is on every hole. Hole centres r <= 74.97; mouth vertices reach r 76.68 (border starts 77.5), nearest y 6.27 (flat border ends 5.0). Nothing touches the border, dam, dimple or hang hole.

## Overhang and bridging picture
- Bed contact 8,004 mm2, one flat face. Adhesion is not a concern.
- 2,731 mm2 faces are at or past 45 degrees, all within the first 0.8 mm of print height. About 2,300 mm2 of that is the 447 hole chamfers at exactly 45 degrees (0.16 mm step per layer, under half a line width). Only about 418 mm2 is steeper than 45 degrees: the 1.0 mm bed-edge round and the dimple dishes. Flat-down 57.7 mm2: 44 mm2 is bed-level tessellation, 13.5 mm2 is the dimple ceilings (0.8 mm tall, about 7 mm wide bridges).
- The 0.4 mm hole chamfer and the 1.0 mm bed fillet are both fine for the P2S in PETG. No supports. The bed fillet doubles as elephant-foot relief.

## Issues remaining (none blocking the design)
1. Gate (above): get the two ruler readings or the written acceptance.
2. R4: if the real ledge opening is below 78.0 the dam still touches the ledge corner. The ruler reading settles it.
3. Dimple ceiling is a 0.8 mm bridge; may fuzz. Cosmetic. Use 0.6 mm depth if it bothers anyone.
4. Slicer not run (the CLI attempt was denied): seam, stringing across 447 holes and print time are unchecked. Look at the Bambu Studio preview before starting.
5. Sag (0.5 to 2 mm, hand estimate) and thumb retention are untested until the physical print.

## Print-settings recommendation (ESTIMATED, not sliced)
- PETG (Bambu Generic or PETG Basic profile), dried first (about 65 C, 6 to 8 h). Not PLA.
- Orientation: as supplied, thumb face down. No supports.
- Plate: smooth PEI with a thin glue-stick layer. Bed about 70 C, nozzle per profile (about 250 to 255 C).
- 0.16 mm layers (0.2 first layer), default line width 0.42.
- 5 walls, Arachne walls on, 5 top and 5 bottom layers, 15 percent gyroid infill (almost nothing to fill: the skirt and dam are about 5 lines, the plate webs 2.5 mm).
- Brim: 3 mm outer brim for this first print (corner lift insurance on a 215 mm PETG part). Skip it if the corners are staying flat. Elephant-foot compensation 0 (the 1.0 mm round already relieves it).
- Seam at the back or aligned, away from the dimples. Detect overhang walls on. Outer wall about 60 to 100 mm/s.
- Stringing: keep retraction on, inspect the first layers, trim strings with a knife.
- About 40 g and 1.5 to 3 h (ESTIMATED).

## First-print go / no-go checklist for the boss
Before printing (all required):
1. Confirm the file is the rev 6 STL (dam chamfer starts at |x| 77.0, `dam_low_len` 143). Do not print the old one.
2. Send the ledge opening diameter (expect about 159) and the depth from rim top to ledge (expect about 4.5), OR write one line accepting the estimate risk. Without one of these the print is on hold.
3. PETG dry, PEI clean with glue stick, preview shows the hang hole ring and the 447 holes complete.

After printing (each is go / no-go):
1. Seats flat: drops in without force, no rocking. Paper test: no sheet slides under the tabs (rim) or the foot (ledge). No-go: wedges (reprint at clearance 0.7); sits high (measure the ledge opening; the dam may be touching, or the opening is smaller than 78); rocks (h_step wrong).
2. Even gap: skirt to riser wall about the same left, centre and right. No-go under 0.2 mm (binding) or over 1.0 mm anywhere. Photograph with a ruler.
3. Sag: 500 g on the plate gives under 2 mm; no cracks around the holes or tab roots.
4. Thumb hold while tilting: empty pot, then with water. No-go is a retention revision, not a dimension fix.
5. Rice test: 2 cups then 3 cups of wet rice. Dam keeps the rice back; water drains at a sensible rate; no whole grain stuck end-on in a hole; the small chamfer is visible on the hole mouths.
6. Hang hole clears a hook. Tabs do not foul a lug or the cooker body.
7. Report back with a photo of the part on the pot with a ruler in frame and whether the gap was even. That upgrades the riser radius to a full-skirt result.

## Tool note
Bash worked for `rice_v2_check_b.py` and `rice_v2_probe_fillets.py`. A Bambu Studio command-line slice attempt was denied; I stopped there. To get the slicer check, approve a Bambu Studio CLI run or open the STL in Bambu Studio with the settings above and look at the preview.
