# Rice Strainer v2 FIT COUPON (v2 build) - verdict

Date 2026-10-24. File: `outputs/rice_strainer/rice_strainer_v2_fit_coupon_v2.stl`. Details in `tests.md`. Earlier Lip Ornament files preserved in `tests_lip_ornament.md` and `verdict_lip_ornament.md`.

## VERDICT: PASS for printability. HOLD on the ESTIMATED pot dimensions before trusting the fit answer.

### Printability: PASS (measured)
- Watertight, consistent winding, 8 bodies, 217.16 x 105.73 x 9.00 mm, lowest point Z 0, 11.75 mm minimum gap. Fits the 256 mm bed with room.
- Heights match the spec (skirt 3.0 to 6.0 mm plus 3.0 mm plate): 6.0, 7.0, 7.5 x3, 8.0, 9.0 mm.
- Plate 2.4 mm, border and tab 3.0 mm, skirt about 2.0 mm. Flat bed face on every piece. No supports needed.
- Strip: 32 holes at exactly 1.6 / 1.8 / 2.0 / 2.2 mm inlet (bed mouth 2.0 to 2.6). Webs 1.9 to 2.3 mm. End margin 1.4 mm (was 0.825 mm in the first build). No holes touch the labels.
- Letters cut into the part (floor at 0.6 mm), as intended.

### Not measured
Slicer run (first layer, seams); digit stroke width and label-to-hole gap on the strip; split of the overhang area between letters, dimple and fillet; stress at the tab root fillets.

### Block that still applies (routes to the Planner, not the coder)
`R_riser`, `R_rim_out`, `R_ledge_in` and `h_step` are still ESTIMATED. The coupon is the right tool for `h_step` (heights 3 to 6 mm bracket it). It is a weak tool for skirt clearance: the ladder spans only 0.3 to 0.9 mm while the riser radius is uncertain by about +/-2 mm, so if the estimate is off, A, B and C may all fail the same way and tell you only that. Before relying on it, either get the top-down ruler-across-the-pot photo or get the boss's written acceptance of that risk. Neither is on file.

### Specific fixes (none block printing the coupon)
1. Optional: add clearance 0.0 and 1.5 mm pieces at 4.5 mm height, or take the diameter photo first. This is the most valuable change.
2. The spec's 0.4 mm chamfer on the hole top mouth is not modeled (plain taper). Ignore for the coupon; add it in the full part.
3. Print the strip first on its own (2.4 mm tall, a few minutes) to confirm the 4.5 mm digits are legible before committing to the full plate; if they are not, enlarge the labels to 5 mm and widen the strip by about 4 mm.
4. PETG only. Do not substitute PLA.

### Coder's two questions
- Engrave letters A to G on the pieces: YES, and the v2 build did this well (6 mm bold, 0.6 mm deep, correct cut direction). The clearance and height for each letter are fixed in the spec table, so the labels carry no information that is lost.
- Enlarge the strip: YES, and the v2 52 x 22 mm strip works (hole end margin 1.4 mm, labels in a margin row). The only open point is digit stroke width, which I could not measure; see fix 3.

### Tool note
Bash worked for the python runs. One shell edit command was denied and I rewrote the script with Write instead.
