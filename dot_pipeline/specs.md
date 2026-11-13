# Spec: Rice-Washing Strainer, Option A "twin finger tabs" (drop-in on the pot's inner ledge)

Spec revision 6, 2026-10-25. SPEC ONLY. Workflow: Fusion (3d-coder), parametric, prismatic part. **Next step: the Coder PATCHES the existing rev 5 build (`rice_strainer_v2.*`) with the rev 6 changes listed in section 0A, then the boss prints it.** No further fit coupon is needed. The first full print is the fit test (section 8 checklist), subject to the gate in section 0B.

Revision 6 is driven by the Tester's blocking fit defect F1 (dam chamfer hung into the solid pot below the ledge) plus the Tester's optional improvements and print settings. Earlier copies in `H:\ClaudeStuff\3d-print-team\dot_pipeline\`: `specs_rice_strainer_v1.md` (rev 1), `specs_rice_strainer_v2_rev2.md`, `specs_rice_strainer_v2_rev3.md`, `specs_rice_strainer_v2_rev4.md` (withdrawn values), `specs_rice_strainer_v2_rev5.md` (the file as it stood before this update).

Style reference only: `H:\ClaudeStuff\agents-hq-local\data\uploads\esk3ynwd-Rice_Strainer.stl` (175 x 89 x 5 mm). Concept images (design intent only; this spec wins on any difference): `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\concept\concept-v1-optionA-twin-tabs.png`, `concept-v1-inuse-optionA.png`.

## 0A. Rev 6 change list (Coder: this is the patch)

| # | Change | Rev 5 | Rev 6 |
|---|---|---|---|
| 1 | **Dam chamfer start (fixes F1)** | 45 deg chamfer starts at \|x\| 81.5 | starts at \|x\| **77.0** (z -4.5), ends at \|x\| **71.5** (z -10.0) |
| 2 | `dam_low_len` (full-depth flat) | 152.0 | **143.0** (= 2 x 71.5) |
| 3 | Dam bottom between \|x\| 77.0 and its buried end (82.5, inside skirt) | chamfer | flat at ledge level z -4.5 |
| 4 | Hex hole orientation | vertices point along grid axes (vertex-to-vertex webs 1.04 / 1.96 / 2.42) | rotate every hex **30 deg** about Z so flats face the neighbours (webs 1.5 / 2.3 / 2.7) |
| 5 | Inside corner plate meets tab at (+/-75.5, 0) | sharp | vertical-edge fillet `tab_root_fillet` = **1.5** (fits, see section 3 item 4); use 1.0 if 1.5 fails |
| 6 | Unchanged | | `R_plate` 83.5, skirt 81.5 to 83.5, clearance 0.5, hole sizes 1.8 / 2.2 / 0.4 chamfer, hole pitch 4.5 and centres, 0.8 dam edge fillets, dam 2.0 x 10.0 in the middle, tabs, dimples, hang hole, bounding box 215.0 x 87.5 x 13.0 |

Dam geometry check (use pose, all in mm):
- Dam bottom profile along +X (mirror for -X): z = -4.5 from the buried end |x| 82.5 in to |x| 77.0; then z = -4.5 - (77.0 - |x|) down to z = -10.0 at |x| 71.5 (drop 5.5 over run 5.5, exactly 45 deg); z = -10.0 for |x| <= 71.5. Total flat length 2 x 71.5 = 143.0.
- Clearance to the ledge opening: the chamfer start (77.0) is 2.5 inside nominal `R_ledge_in` 79.5 and **1.0 inside the worst case 78.0** (79.5 - 1.5). Even with the opening at 78.0, nothing of the dam lies below ledge level outside the opening. (Dam is at Y 0 to 2, so true radius at the chamfer start is sqrt(77.0^2 + 2.0^2) = 77.03, no meaningful change.)
- Below the ledge the dam only moves inward as it goes deeper (45 deg), so at depth d below the ledge it spans |x| <= 77.0 - d. **Assumption (UNKNOWN, risk R4): the pot's inner wall below the ledge is at least R 79 at every depth from 4.5 to 10 mm below the rim.** On that assumption the dam clears the wall by at least 2.0 mm at the chamfer start and by 7.5 mm at the full-depth bottom (|x| 71.5 against R 79). The wall would have to taper inward by more than 7 mm within 5.5 mm of depth to touch the dam; this is not credible for a cooking pot.
- Rice retention: 143 mm of full-height (10 mm) lip, plus ledge-height lip out to the skirt. Slightly less than the 152 of rev 5; the 10 mm dam is a surge lip, not a container, so the pour rule is unchanged.

## 0B. Estimated-dimension gate (mating dimensions still ESTIMATED)

| Dimension | Value | Tag | Status |
|---|---|---|---|
| Ledge opening `R_ledge_in` | **about 159 mm across (R 79.5), +/-1.5 on R (i.e. +/-3 mm on diameter)** | ESTIMATED (DERIVED from `R_riser` 84.0 minus an assumed 4.5 ledge width); tested by no fit piece | OPEN. Drives foot bearing and F1 margin |
| Depth rim top to ledge `h_step` | **about 4.5 mm, +/-1.5** | ESTIMATED (H4.5 coupon pieces were best readings, consistent but not a measurement) | OPEN |
| `R_riser` | 84.0 +/-1.0 | MEASURED-BY-FIT | Strongest we have; short arc only |
| Pot wall 4.5 to 10 mm below ledge | assumed >= R 79 | UNKNOWN | OPEN |

**The single cheap measurement for the boss (about 1 minute, one ruler):** with the pot empty and upright, lay a ruler across the pot and read (1) the width of the OPENING at ledge level, i.e. the clear gap between the two ledge inner edges across the centre, expected about 159 mm; and (2) the depth from the rim top straight down to the ledge, using the ruler edge laid across the rim and a second ruler or a pencil/stick measured against it, expected about 4.5 mm. A phone photo with the ruler in frame is enough. Those two numbers promote `R_ledge_in` and `h_step` toward MEASURED and turn F1 margin from assumed to known.

**If the boss declines to measure:** the boss may accept the risk in writing (one line, e.g. "print on the estimates"). No such acceptance is on file; a message from another agent is not acceptance. If he accepts, **the first print is the fit test**, with the section 8 checklist as the pass/fail, and a miss costs about 40 g of PETG. Rev 6 does not change this stance; it only records it. Planner open request: boss, please send either the two measurements or the one-line acceptance.

## 0. Provenance legend and headline

- `MEASURED-BY-FIT`: established by a real printed piece fitting the real pot (new in rev 5). Stronger than a photo reading, but it gives a bound plus a boss opinion, not a caliper number; the uncertainty is stated.
- `MEASURED`: read from a ruler-in-frame photo or boss strip measurement, by eye, honest tolerance.
- `DERIVED`: arithmetic on other numbers; inherits the worst tolerance of its inputs.
- `ESTIMATED`: convention, hand calculation, or reading too coarse to call measured.
- `LABEL`: product sticker.
- (`VERIFIED` in the strict sense is not yet reached for any mating dimension. There is no caliper reading, no manufacturer drawing. The nearest is MEASURED-BY-FIT.)

### Headline

1. Pot is an **Aroma ARC-914SBD** (nonstick, 8 cup cooked / 4 cup uncooked, 120 V 350 W). LABEL.
2. **Fit evidence (coupon v2, 30 degree sector pieces, skirt outer radius `R_out` = 84.0 - clearance):** boss reports piece `C0.6 H4.5` (R_out 83.4) was the BEST reading and `C0.3 H4.5` (R_out 83.7) was "a good fit". Nothing reported yet for C0.9 (R_out 83.1), the other heights, or whether the gap was even along the arc. No ruler diameter given.
3. This empirically supports the ORIGINAL riser estimate (`R_riser` about 84.0, 168 mm across) and `h_step` about 4.5 mm, and **contradicts rev 4's photo-derived `R_riser` 87.0**, which would have left a 3.3 to 3.9 mm gap that nobody would call "a good fit". Rev 4 numbers are withdrawn.
4. Working value: **`R_riser` = 84.0 +/- 1.0 mm, tag MEASURED-BY-FIT.** Honest reasoning:
   - A piece fitting snugly gives a LOWER bound only: the riser radius is >= 83.4 to 83.7 (a short arc dropping in cannot be larger than the hole).
   - It could in principle exclude less than it seems: a 30 degree arc (about 43 mm long) can slide off-centre inside a larger circle and still look snug on one side. So the fit alone cannot rule out a larger riser.
   - What makes 84.0 +/- 1.0 the best working value: the LARGEST piece (C0.3, R_out 83.7) fit snugly, and the boss called the 0.6 piece best (i.e. a small, even-looking gap). Had the true radius been 85 or more, the 0.3 piece would have rattled visibly and not been called a good fit. It also agrees with the earlier independent estimate (rim ring split from the 9.2 mm strip) at 84.0.
   - The +/-1.0 is a judgement, not a statistic.
5. **Still uncertain** (do not treat as known): (a) ovality or a lug/flat in the real pot, since only one 43 mm arc position was tried; (b) whether a full 180 degree skirt (about 170 mm of arc length) behaves like a 43 mm arc (see 4d); (c) the ledge opening `R_ledge_in` and the pot's inner wall below the ledge, which no fit piece tested; (d) which exact position on the circumference the piece was tried at; (e) the 9.2 mm strip and `h_step` 4.5 are unchanged and still +/-1 and +/-1.5 (the H4.5 pieces being the best readings is a good sign for `h_step`, but only the boss's heights ladder would confirm it).

Boss decisions (all kept): twin finger tabs, thumb dimples, hang hole in the +X tab only, 10 mm rice dam, NO spout and NO pour notch, NO rim hook, continuous (uncut) arc skirt, 1.8 to 2.2 mm tapered hex holes (pending hole-strip result), 2.4 mm plate, PETG, P2S, 0.4 nozzle, no supports, thumb face down when printing.

Design decisions that differ from the concept renders (Coder follows this spec, not the renders):
1. Dam hangs down into the pot on the rice side; thumb dimples are on the outer top face.
2. Plate sits proud of the rim (cap-style) so it prints support-free (section 5).

## 1. Printer constraints (up front)

| Item | Value | Tag |
|---|---|---|
| Printer | Bambu P2S, enclosed | boss |
| Build volume | 256 x 256 x 256 mm. Full part 215.0 x 87.5 x 13.0 mm, no splitting | VERIFIED (user printer notes); part size DERIVED |
| Nozzle | 0.4 mm | boss |
| Min wall under load | 2 x nozzle = 0.8 mm floor. Design minimums: 1.2 mm anywhere, 2.0 mm skirt and dam, 2.4 mm plate | ESTIMATED (convention) |
| Min clean vertical hole | about 1.5 mm; design uses 1.8 mm | ESTIMATED (convention) |
| Material | PETG | boss |
| Supports | None | boss |

## 2. Use, and what it means

Boss rinses rice in the pot, sets the strainer on the inner ledge (pot upright), tilts the pot to drain the water, sets the pot down, lifts the strainer off and pours the rice out.

- Flat edge runs across the pot opening; curved edge follows the ledge; the two tabs sit at the ends of the flat edge, over the rim top.
- **Nothing locks the strainer on.** The ledge stops it falling in; the skirt stops sideways slide only. Only thumb pressure on a tab holds it when tilted. If thumb pressure is not secure, that is a new revision, not a Coder change.
- Weight target about 40 g (ESTIMATED, range 36 to 47; the 43 g of rev 4 is withdrawn).

### Capacity: 2 to 3 US cups

One US cup about 180 ml dry (boss). Grain about 7 x 2.5 mm (VERIFIED earlier, +/-0.5 mm). Water-line marks, `5uq6xfik`, `zb2m0f6w`: about 0.2 L at 35 mm, 0.4 L at 50 mm, 0.6 L at 60 mm, 0.8 L at 70 mm above floor (MEASURED, +/-8 mm).

| Quantity | 2 cups | 3 cups | Tag |
|---|---|---|---|
| Wet rice bulk volume | about 380 ml | about 570 ml | ESTIMATED (5 percent swell) |
| Rice pile top above floor | about 48 mm | about 58 mm | DERIVED from MEASURED marks |
| Free water at start (covers rice by about 2 cm) | about 0.5 to 0.6 L | about 0.5 to 0.6 L | ESTIMATED |
| Headroom from pile top to rim top (depth 105 mm) | about 57 mm | about 47 mm | DERIVED |

Pour rule: pour water at 30 to 45 degrees first, then tilt further. 3-cup maximum. A 10 mm dam is a surge lip, not a container. Load about 10 N (ESTIMATED, pessimistic); sag acceptance under 2 mm with 500 g. Drain open area about 1,250 mm2 (DERIVED).

## 3. Features (use pose, final numbers for rev 5)

Use-pose coordinates: origin at the centre of the pot opening on the flat-edge line. **X** along the flat edge (+X tab carries the hang hole). **Y** from the flat edge toward the arc (plate in Y >= 0). **Z** up; rim top plane Z = 0; plate top face Z = +3.0. All values ESTIMATED (design choices) unless marked; they follow `R_riser` (4b).

1. **Half-disc plate**: circle radius `R_plate` = **83.5** clipped to Y >= 0. Field 2.4 mm thick (Z +0.6 to +3.0). Border 3.0 mm thick (Z 0 to +3.0): width 6.0 along the arc (r 77.5 to 83.5) and 5.0 along the flat edge (Y 0 to 5).
2. **Arc skirt**, continuous, uncut: radial thickness 2.0, outer radius **83.5**, inner radius **81.5**, from Z 0 down to Z -`skirt_h` (**4.5** = `h_step`). 1.0 mm fillet on the foot's outer bottom edge. Full 180 degrees, ends flush with Y = 0. Arc length about 262 mm at mid-wall (82.5 x pi), diameter span 167 mm.
3. **Dam** on the flat edge, rice side: thickness 2.0, Y 0 to 2.0, hanging from Z 0 to Z -10.0 (`dam_h` 10.0). **Rev 6 profile:** from the buried outer end (|X| 82.5, inside the skirt wall) inward to |X| = **77.0** the bottom edge is at ledge level Z = -`h_step` (-4.5); from |X| = 77.0 inward to |X| = **71.5** it drops along a 45 degree chamfer to Z -10.0; Z -10.0 for |X| <= **71.5** (`dam_low_len` = **143.0**). 77.0 is 2.5 mm inside nominal `R_ledge_in` 79.5 and 1.0 mm inside the worst case 78.0 (section 0A). The pot wall below the ledge is UNKNOWN, assumed >= R 79 (risk R4). 0.8 mm fillets on the dam edges kept; 1.0 mm fillet at the plate junction.
4. **Two tabs**, 3.0 mm thick (Z 0 to +3.0), top flush with the plate. Stadium shape (+X shown, mirror for -X): rectangle X **75.5 to 95.5**, Y -4 to +20, plus a semicircle radius 12 centred at (**95.5**, 8); outer end X = **107.5**. 5 mm fillet where tab meets plate border. **Rev 6: 1.5 mm vertical-edge fillet (`tab_root_fillet`) at the inside corner where the plate flat edge (Y = 0) meets the tab inner edge (X = +/-75.5), at (+/-75.5, 0), through the full 3.0 mm thickness.** It adds material only in the empty pocket X 74.0 to 75.5, Y -1.5 to 0 (over the pot opening, radius under 77, clear of the rim, dam, holes and dimple), so it fits; use 1.0 mm if 1.5 fails in Fusion. Flat underside at Z 0. Overhang past the rim outer edge (R 88.5): about 19 mm.
5. **Thumb dimple** on each tab top: oval 9 x 7 mm (long axis X), 0.8 mm deep spherical dish, centre (+/-**92.5**, 8).
6. **Hang hole**, +X tab only: 5.0 mm diameter, through along Z, centre (**102.5**, 8). Ring to tab end 2.5 mm.
7. **Perforation**: hex grid, 4.5 mm centre pitch, one grid axis along X (grid and hole centres unchanged from rev 5). **Rev 6: each hexagonal hole is rotated 30 degrees about Z so the hole FLATS face the six neighbours (honeycomb), instead of vertices pointing at them.** Webs between holes become 4.5 minus across-flats = 2.7 mm at the 1.8 bore, 2.3 mm at 2.2, 1.5 mm at the 3.0 mouth (rev 5 had 2.42 / 1.96 / 1.04). Hole count, across-flats sizes and open area are unchanged; the centre exclusions below still use the circumradius (1.73 at the mouth) and remain valid. Allowed hole centres: r <= **75**, Y >= 8, and at least 14 mm from each tab-root point (+/-83, 8). No hole may intersect the dam, dimple or hang hole, or break the border. **Hole profile (explicit, to remove the earlier ambiguity; sizes are across-flats of the hexagon):** bore 1.8 mm at the rice-side face (Z +0.6), widening linearly to 2.2 mm at Z +2.6, then a **0.4 mm x 45 degree chamfer** widening the mouth from 2.2 to 3.0 mm at the top face (Z +3.0). The chamfer was missing from the last model and is an acceptance item (section 8). Hole sizes `hole_in` (1.8) and `hole_out` (2.2) are parameters because the hole-strip result is not yet in.
8. **Fillets**: 1.0 mm on every outside edge touching the pot or a hand, 0.5 mm minimum elsewhere.
9. No pour notch, spout, rim hook, gasket or ribs.

## 4. Dimensions and pot measurements

### 4a. Mating dimensions (the high-risk items)

| Quantity | Rev 5 value | Tag and basis | Rev 4 (withdrawn) |
|---|---|---|---|
| Riser radius `R_riser` (inner wall at ledge level) | **84.0 +/- 1.0** (diameter 168) | MEASURED-BY-FIT: coupon v2 C0.3 (R_out 83.7) good fit, C0.6 (83.4) best; lower bound 83.4 to 83.7 | 87.0 |
| Step height `h_step` | **4.5 +/- 1.5** | ESTIMATED; the H4.5 pieces being the best readings is consistent, other heights not reported | 4.5 |
| Ledge opening radius `R_ledge_in` | **79.5 +/- 1.5** (diameter 159) | DERIVED: `R_riser` - 4.5 ledge width. Not tested by any fit piece | 82.3 |
| Ledge radial width | 4.5 +/- 1.5 | DERIVED/ESTIMATED | 4.7 |
| Rim ring (bead plus groove) width | 4.5 | ESTIMATED; cannot be resolved by eye | 4.5 |
| Rim outer radius `R_rim_out` | **88.5 +/- 2** (diameter 177) | DERIVED: `R_riser` + 4.5; cross-check below | 91.5 |
| Rim outer to ledge inner edge | 9.2 +/- 1 | MEASURED (boss strips, `bbbt57y4`, `ldi380sz`) | 9.2 |
| Pot depth | 105 +/- 5 | MEASURED | 105 |
| Pot interior 10 to 15 mm below ledge | unknown | UNKNOWN; drives dam trim | unknown |
| Model | Aroma ARC-914SBD | LABEL (`co17r3xc`) | same |

Consistency check: 88.5 - 79.5 = 9.0, against the measured 9.2 +/- 1 strip. Agrees.

### 4b. Top-down photo `oimypyrq`: where the discrepancy came from (brief)

Rev 4 read the rim outer diameter off the top-down photo as 183 +/-6 mm (18.0 to 18.2 cm at 26.6 px per cm, plus a parallax allowance). The fit result implies about 177 to 180 mm (riser 168 plus the rim ring 2 x 4.5 to 6). That is inside the stated +/-6 tolerance, at the low end, so the photo does not strictly contradict the fit; it just was read at its high end. The likely cause is edge-picking: I took the outer edge by eye, and a rounded rim shoulder, the outer shell or the shadow beside it will each add a few mm. My parallax correction (+1 to +4 mm) also pushed the number up; it was the right direction if the ruler was above the rim plane, but the fit result shows it should not have been applied on top of a generous edge reading. The 9.2 mm strip is a relative measure and was unaffected. The real error was chaining: rim 183 minus an ESTIMATED ring width 4.5 gave 87.0 for the riser, a mating dimension derived from a coarse photo reading. Lesson recorded: do not derive a mating dimension from a chain of eye readings. The fit result outranks it. The rim outer edge matters little for the part (only the tab overhang and a sanity check), so 88.5 is kept, with +/-2.

### 4c. Parameter table for the Coder (all named parameters)

| Parameter | Value (mm) | Tag |
|---|---|---|
| `R_riser` | 84.0 (+/-1.0) | MEASURED-BY-FIT |
| `R_rim_out` | 88.5 (+/-2) | DERIVED |
| `R_ledge_in` | 79.5 (+/-1.5) | DERIVED |
| `h_step` | 4.5 (+/-1.5) | ESTIMATED |
| `skirt_clearance` | **0.5** | ESTIMATED (recommendation, see 4d) |
| `R_plate` = `R_riser` - `skirt_clearance` | **83.5** | DERIVED |
| `skirt_t`, `skirt_h` | 2.0, 4.5 (= `h_step`) | ESTIMATED; `skirt_h` 4.5 is boss-confirmed best height |
| `plate_t`, `border_t` | 2.4 (Z +0.6 to +3.0), 3.0 | ESTIMATED |
| `border_w_arc` / `border_w_flat` | 6.0 / 5.0 | ESTIMATED |
| `tab_t` | 3.0 | ESTIMATED |
| `tab_x_in`, `tab_x_end`, `tab_y_lo`, `tab_y_hi`, `tab_end_r` | 75.5, 107.5, -4, +20, 12 (round end centre (95.5, 8)) | ESTIMATED |
| `dam_t`, `dam_h`, `dam_low_len` | 2.0, 10.0, **143.0** (rev 5: 152.0) | ESTIMATED |
| `dam_chamfer_x0`, `dam_chamfer_x1` | **77.0** (z -4.5), **71.5** (z -10.0); 45 deg; `dam_low_len` = 2 x `dam_chamfer_x1` | ESTIMATED; start 1.0 inside worst-case `R_ledge_in` 78.0 |
| `hole_rot` | **30 deg** about Z (flats face neighbours) | ESTIMATED |
| `tab_root_fillet` | **1.5** (vertical edge at (+/-75.5, 0)) | ESTIMATED |
| `dam_edge_fillet` | 0.8 (kept) | ESTIMATED |
| `hole_in`, `hole_out`, `hole_chamfer`, `hole_pitch` | 1.8, 2.2, 0.4 x 45 deg, 4.5 | ESTIMATED (pending hole strip); grain width 2.5 VERIFIED |
| `hole_field_r` | 75 | ESTIMATED |
| `dimple` | 9 x 7 x 0.8 deep, centre (+/-92.5, 8) | ESTIMATED |
| `hang_hole_d`, centre | 5.0, (102.5, 8), +X tab only | ESTIMATED |
| `fillet_std`, `fillet_min` | 1.0, 0.5 | ESTIMATED |
| `pot_depth` (reference only) | 105 | MEASURED |

Overall bounding box in use pose: X -107.5 to +107.5 (215.0), Y -4 to +83.5 (87.5), Z -10.0 to +3.0 (13.0). DERIVED. Weight about 40 g (36 to 47), ESTIMATED.

Plain statement of what changed from rev 4: `R_riser` 87.0 to 84.0, `R_rim_out` 91.5 to 88.5, `R_ledge_in` 82.3 to 79.5, `R_plate` 86.5 to 83.5, skirt 84.5-86.5 to 81.5-83.5, tabs/dimple/hang hole back in 3.0 mm, `dam_low_len` 158 to 152, hole field 78 to 75, box 221 x 90.5 to 215 x 87.5, weight 43 to 40 g. These are exactly the rev 3 values; the new knowledge is that they are now supported by a physical fit rather than only an estimate.

### 4d. Skirt clearance for the full half-circle: recommend 0.5 mm

**Recommended: `skirt_clearance` = 0.5, so skirt outer radius `R_out` = `R_plate` = 83.5 (diameter 167.0).**

Evidence: 0.3 (R_out 83.7) was snug, 0.6 (83.4) was best, on a 43 mm arc. 0.5 sits between them, 0.1 mm from the boss's best.

Why a full half-circle needs a bit more than a short arc:
1. A 43 mm arc only has to match the pot over a short span, and can slide a little to find the pot's local curvature. A 170 mm skirt spans the whole diameter, so any ovality, flat spot or lug in the pot, and any printed-circle error, accumulate across it (a 0.3 mm roundness error that a short arc ignores can pin a long one).
2. A long thin (2.0 mm) PETG wall bends: print warp, cooling shrink and elephant-foot flare all pull the ends of a 180 degree arc in or out by a few tenths of a mm. A 43 mm arc is stiff and barely moves.
3. Only one 43 mm location was tested, so ovality is untested.
4. Failure is asymmetric (4c seating logic): too small only rattles (the skirt just stops sliding), too big does not drop in. A bit more clearance is cheap, too little ruins the print.

Counter-argument kept in view: 0.5 may still be a little tight if the pot is noticeably oval. If so, the first print will show it (section 8 check 2) and the one-parameter fix is below.

Options (single parameter `skirt_clearance`; `R_plate` follows):

| Option | Clearance | `R_out` | When |
|---|---|---|---|
| Loose fallback | 0.7 | 83.3 | full skirt binds or pinches at 0.5 (print again) |
| **Default** | **0.5** | **83.5** | first print |
| Insert-fit (optional, snugger) | 0.3 | 83.7 | only if the 0.5 print rattles by more than about 1 mm total, or you want the strainer to hold in place against the ledge walls while tilted. Matches the coupon piece that fit snugly; the risk is binding on ovality or warp, and needing a sanding pass or a reprint. Not recommended for first print |

Clearance changes only the radial gap; thumb-pressure retention, the main limitation, is unchanged by it.

### 4e. Seating logic (rev 5)

- Foot spans R 81.5 to 83.5 on a ledge spanning R 79.5 to 84.0: fully on the ledge, 2.0 mm to spare inward if the ledge is at least 4 mm wide. If `R_ledge_in` is actually 81 (still inside the +/-1.5), the foot has only 0.5 mm of bearing and would sit partly over the opening, which would show up as a rocking foot or a foot that drops in; treat as check 1.
- Tabs rest on the rim ring (R 84.0 to 88.5) and overhang by about 19 mm.
- If `h_step` is wrong, the foot or the tabs carry the load and the other floats; the paper-test in section 8 reveals it.
- Rim bead and groove: the flat tab underside may touch only the bead (R2).
- Dam (rev 6): below ledge level the dam exists only for |X| <= 77.0, inside the ledge opening even at the worst-case R 78.0. It never rests on the ledge corner, so the foot and tabs are the only load bearers. Dam bottom at ledge level between |X| 77.0 and 82.5 hangs over open air or lies at most flush with the ledge surface, which is harmless.

## 5. Print orientation

- **Bed-facing face: the plate's use-time top face** (Z +3.0, with tab tops, dimples, hang-hole mouth). Thumb face down. Part prints upside down relative to use.
- Transform from use pose: rotate 180 degrees about X, shift so the lowest point is Z = 0: `(x, y, z)` becomes `(x, -y, 3.0 - z)`. Skirt, dam, border grow upward as vertical walls; no overhangs; no supports. Holes: 3.0 mm chamfered mouth at the bed, narrowing upward to 1.8 mm; no overhang.
- Dimple bridges over 0.8 mm; if rough use 0.6 mm. Elephant-foot compensation 0.1 to 0.15 mm (it also shifts the skirt radius at the bed layers; note the skirt is at the TOP of the print, so its foot radius is not affected, only the plate face). Smooth PEI plus glue stick. 5 mm brim only if corners lift.
- STL: millimetres, Z up, lowest point Z = 0, centred in X, no mirrored text.

### Print settings (rev 6, from the Tester; ESTIMATED, not sliced; answers the slicer-settings question)

| Setting | Value |
|---|---|
| Material | PETG (Bambu generic PETG), dried first (about 65 C for 6 to 8 h). Not PLA |
| Plate | Smooth PEI plus a thin glue-stick layer |
| Temperatures | Bed 70 C; nozzle 250 to 255 C |
| Layer height | 0.16 mm (first layer 0.2); line width default 0.42 |
| Walls | 5 (Arachne on); skirt and dam are 2.0 mm, about 5 lines |
| Top / bottom shells | 5 / 5 layers (the 2.4 mm plate is nearly solid) |
| Infill | 15 percent gyroid |
| Brim | 3 mm outer brim on the FIRST print as insurance against corner lift on a 215 mm part; remove if corners stay down |
| Supports | None |
| Elephant-foot compensation | 0 to 0.1 mm (the bed edge already has a 1.0 mm round) |
| Other | Seam back or aligned, away from the dimples; detect overhang walls on; outer wall about 60 to 100 mm/s; retraction on (447 holes, watch for strings) |
| Expected | About 40 g, 1.5 to 3 h |

## 6. Material and food safety

PETG (boss decision): copes with warm rinse water, tough at the thin skirt and tab roots. FDM is not certified food-safe (layer lines hold starch, additive and brass-nozzle caveats). Exposure is brief. Mitigations: hardened or stainless nozzle if available, plain reputable PETG, wash promptly, dry fully, hang by the hang hole, no coating. The 1.0 mm skirt-foot fillet protects the nonstick; rinse grit off the ledge first. The pot is nonstick: do not slide the skirt along the coating.

## 7. Edge cases

1. **Real pot not round, or has a lug/flat at the skirt** (new emphasis): full 180 degree skirt binds or will not drop in though the short arc did. Mitigation: 0.5 clearance; fallback 0.7; named parameter.
2. **Ledge opening or step not as estimated**: plate rocks, tabs float, foot sits over the opening. Mitigation: named parameters; checklist.
3. **Rim bead or groove interferes with the flat tab underside**: tab rocks. A later revision may add an underside relief groove.
4. **More than 3 cups, or tilting too early or steep**: rice rides over the 10 mm dam. Pour rule.
5. **Thumb slips** (retention by thumb only): dimple and large tabs; wet starchy hands worsen it.
6. **Starch clogging holes**: tapered holes with a mouth chamfer flush more easily.
7. **PETG warp or moisture**: warps the long skirt (see 4d); dry filament, brim if needed.
8. **Pot has a lug, spout or handle at a tab position**: tabs foul it.

## 8. Do we need another coupon? Go/no-go checklist for the first full print

**No further coupon is needed; build the full part now and treat the first print as the fit test.** Reasons: the radius is bracketed physically (lower bound 83.4 to 83.7, best 83.4) and a second coupon could only tighten +/-1.0 by a mm or so; the cost of a miss on the full part (about 40 g PETG) is nearly the same as a coupon; and the tester's dumbbell-gauge idea (checking a full diameter span) is exactly what the full skirt does. The only things a coupon could still retire are ovality and the full-span behaviour, which the full print also reveals.

**Before printing (rev 6):**
1. Confirm the STL is the rev 6 patch (dam chamfer starts at |x| 77.0, `dam_low_len` 143.0). Do not print the rev 5 STL expecting a clean seat.
2. Send the ruler measurement of the ledge opening (about 159) and rim-to-ledge depth (about 4.5), or write one line accepting the estimate risk (section 0B). If accepted, this print is the fit test.
3. Filament dried; smooth PEI clean with glue stick; settings as in section 5; in the slicer preview check the 5 mm hang-hole ring and the holes for gaps.

**After printing:** report with a photo of the part on the pot with a ruler in frame, and whether the gap was even (upgrades `R_riser` to a full-skirt result). Also add to check 1 below: the dam must not rest on the ledge corner; if the strainer still sits high, measure the ledge opening and send it.

Checks for the boss on the first full print (each result is go or no-go):

1. **Seats flat on the ledge**: drops in without force, no rocking. Paper test: a sheet slides under neither the tab (rim) nor the foot (ledge). If the tab floats and the foot touches, the skirt is too tall (`h_step` smaller); if the foot floats and the tabs touch, too short. No-go: wedges or will not drop in (use 0.7 clearance) or sits visibly low (`R_ledge_in` smaller than 79.5).
2. **Even gap around the arc**: gap between skirt and riser wall roughly the same on the left, centre and right. Photograph with the ruler. No-go: gap under 0.2 mm anywhere (binding) or more than 1.0 mm anywhere (loose, uneven).
3. **Thumb pressure holds it while tilting**: tilt the empty pot to the pour angle with one thumb on a tab; strainer stays seated. Then with water. No-go: strainer rides up or slides: that is a retention revision (R3), not a dimension bug.
4. **Dam holds 2 to 3 cups**: pour at 30 to 45 degrees with 2 cups, then 3 cups of wet rice; dam keeps rice back; dam does not touch the pot wall below the ledge when seating (check 1 also catches this: R4).
5. **Holes**: water drains at a reasonable rate; whole grains do not pass; the 0.4 mm top chamfer is present on every hole (acceptance item; inspect by eye).
6. **Hang hole** clears a hook; **tabs** do not foul any lug or handle.

## 9. Full-part build

Files (all in `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\`):
- `rice_strainer_v2.stl` (print pose, section 5; the print file)
- `rice_strainer_v2.f3d` (parametric Fusion source, every parameter in 4c named exactly as listed)
- `rice_strainer_v2_usepose.stl` (optional, same part in use pose, for visual checking)
- Optional script: `build_rice_strainer_fusion_v2.py` (same folder, mirrors the existing `build_coupon_fusion_v2.py` conventions: millimetres, use-pose axes, Z-up, same named parameters).

Build conventions: the same as the coupon v2 script (use-pose axes, rim top at Z = 0, +Y toward the arc, +X tab carries the hang hole); do not change the axis convention. Verify after build: bounding box 215.0 x 87.5 x 13.0 use pose (X +/-107.5, Y -4 to 83.5, Z -10 to +3), single solid body, lowest STL point Z = 0 in print pose, skirt outer radius 83.5, inner 81.5, hole count (447 hex + 1 hang hole, genus 448) and the chamfer present. **Rev 6 acceptance:** (a) no dam material below Z -4.5 for |x| > 77.0; (b) dam bottom Z -10.0 for |x| <= 71.5, flat length 143.0; (c) hex flats face the neighbours (web at the 3.0 mm mouth 1.5 mm); (d) 1.5 mm (or 1.0) fillet present at both inside corners (+/-75.5, 0); (e) hole centres unchanged, no hole breaks the border or dam. Tester should re-run `rice_v2_check_b.py` for the dam-versus-ledge section and the hole webs.

The old coupon files (`rice_strainer_v2_fit_coupon*`) are retired; do not build coupon v3.

## 10. Remaining unknowns (priority order, none blocks the first print)

1. Hole-strip result: the boss has not reported it. If the hole strip from coupon v2 is printed, report which of 1.6/1.8/2.0/2.2 holds whole grain; until then 1.8 / 2.2 is provisional.
2. Results for C0.9 and the other skirt heights (3.0, 4.0, 5.0, 6.0): confirms `h_step` and shows whether the gap is even.
3. A ruler or caliper diameter of the riser at ledge level (anything to +/-1 mm would upgrade `R_riser` toward VERIFIED), and the ledge opening diameter.
4. Pot interior 10 to 15 mm below the ledge (dam trim) and anything at the rim where the tabs sit.
5. Optional: manufacturer drawing for the ARC-914SBD pot (would make these VERIFIED). The seller's "inner pot 200 mm" claim stays rejected.

## 11. Risks and questions

Risks:
- R1 Mating dimensions are MEASURED-BY-FIT only (`R_riser`) or ESTIMATED (`R_ledge_in`, `h_step`, ledge width). Highest risk; the first full print is the test.
- R1b Full 180 degree skirt versus a 43 mm test arc: ovality, warp, lug.
- R2 Rim top bead and groove may rock the flat tab underside.
- R3 Retention by thumb only (boss decision); untested.
- R4 Dam 143 mm full-depth flat against an unknown pot wall below the ledge (assumed >= R 79); dam height untested with a real pour. F1 (dam resting on the ledge corner) is fixed in rev 6 on the assumption `R_ledge_in` >= 78.0; if the real opening is smaller than 78.0, the dam still collides.
- R5 Hole size versus grain (hole strip result pending).
- R6 Dimple bridging may print rough (cosmetic).
- R7 FDM food safety.

Questions for the boss:
1. **Slicer settings (required):** the section 5 table is the proposal (PETG dried, 0.16 mm layers, 5 walls, 5 top / 5 bottom, 15 percent gyroid, bed 70, nozzle 250 to 255, 3 mm brim first print). Please confirm or change layer height and infill.
1b. **Gate (rev 6):** please send the ruler reading across the ledge OPENING (expect about 159 mm) and the depth from rim top to ledge (expect about 4.5 mm), or one line accepting the estimate risk (section 0B).
2. Hole-strip result (1.6/1.8/2.0/2.2 mm)?
3. Any report on C0.9 and the heights 3.0/4.0/5.0/6.0, and was the gap even along the arc?
4. If easy: ruler or caliper reading across the riser at the ledge (inner diameter) and across the ledge opening.
5. Hang hole on the +X tab (right when the flat edge faces you)? Default yes.
6. Is the 0.5 mm full-skirt clearance acceptable, or do you prefer the snugger 0.3 insert-fit?

## 12. Revision history

- Revision 1 (2026-10-24): critique and improvement spec for v1; `specs_rice_strainer_v1.md`.
- Revision 2 (2026-10-24): Option A twin tabs, ledge-seating skirt; `specs_rice_strainer_v2_rev2.md`.
- Revision 3 (2026-10-24): boss answers plus six radial ruler photos; `specs_rice_strainer_v2_rev3.md`. Rim 177, riser 168, ledge 159, `h_step` 4.5.
- Revision 4 (2026-10-24): top-down ruler photo and sticker; `specs_rice_strainer_v2_rev4.md`. Rim 183, riser 174 (R 87.0), ledge 164.6, coupon v3 radius ladder.
- Revision 5 (2026-10-25): PHYSICAL FIT RESULT. Boss printed coupon v2 and fitted it to the real pot: `C0.6 H4.5` best, `C0.3 H4.5` good fit.
  - Changed: `R_riser` 87.0 to 84.0 (MEASURED-BY-FIT, +/-1.0); `R_rim_out` 91.5 to 88.5; `R_ledge_in` 82.3 to 79.5; `R_plate` 86.5 to 83.5; skirt 84.5-86.5 to 81.5-83.5; tabs/dimple/hang hole back in by 3.0 mm; `dam_low_len` 158 to 152; hole field radius 78 to 75; bounding box 221 x 90.5 to 215 x 87.5; weight 43 to 40 g.
  - Why: a 3 mm-oversized riser would have left a 3 to 4 mm gap that the boss would not call a good fit; the rev 4 photo reading was a chain of eye readings (rim 183, minus an estimated ring 4.5) that over-read.
  - Added: `skirt_clearance` recommendation 0.5 for the full half-circle (fallback 0.7, insert-fit option 0.3), explicit hole profile with the 0.4 x 45 degree top chamfer, go/no-go checklist for the first full print, explicit file list and build conventions.
  - Removed: coupon v3 and the radius ladder; the 'next step is a coupon' instruction; the dumbbell-gauge idea.
  - Still uncertain: ovality or lug in the real pot, full-skirt behaviour, ledge opening and inner wall below the ledge, hole strip result.
- Revision 6 (2026-10-25): Tester's full-part report (`tests.md`, `verdict.md`); `specs_rice_strainer_v2_rev5.md` is the copy of rev 5.
  - Changed (F1, blocking): dam 45 degree chamfer start moved from |x| 81.5 to **77.0** and end from 76.0 to **71.5** (z -4.5 to -10.0); `dam_low_len` 152.0 to **143.0**. Why: the chamfer started outside the ledge opening (`R_ledge_in` 79.5, ESTIMATED), so about 2 mm at each end hung into solid pot, the strainer would sit 0.5 to 3.5 mm high and the foot and tabs would float. 77.0 is 1.0 mm inside the worst-case opening 78.0.
  - Changed (optional improvements adopted): hex holes rotated 30 degrees (webs 1.5 / 2.3 / 2.7 instead of 1.04 / 1.96 / 2.42); 1.5 mm fillet at the plate-to-tab inside corners (+/-75.5, 0).
  - Added: print settings table and first-print checklist (section 5, section 8), estimated-dimension gate with the single cheap ruler measurement (section 0B), rev 6 patch table and dam geometry check (section 0A), rev 6 acceptance items (section 9).
  - Kept: hex holes, 0.8 mm dam edge fillets, clearance 0.5 (skirt outer 83.5), everything else.
  - Still open: `R_ledge_in`, `h_step`, pot wall below ledge (assumed >= R 79), hole strip result, no written boss acceptance of the estimate risk on file.
