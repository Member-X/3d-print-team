# Spec: Rice-Washing Strainer, Option A "twin finger tabs" (drop-in on the pot's inner ledge)

(PRESERVED COPY of spec revision 2, saved 2026-10-24 before revision 3. Superseded by `specs.md`.)

Spec revision 2, 2026-10-24. SPEC ONLY. No geometry has been made. Workflow: Fusion (3d-coder), parametric, prismatic part. The earlier spec (revision 1) is preserved verbatim at `H:\ClaudeStuff\3d-print-team\dot_pipeline\specs_rice_strainer_v1.md`. Earlier specs for other parts: `specs_lip_ornament.md`, `specs_cat_planter.md`.

Style reference only: `H:\ClaudeStuff\agents-hq-local\data\uploads\esk3ynwd-Rice_Strainer.stl` (175 x 89 x 5 mm, MEASURED). Chosen concept: `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\concept\concept-v1-optionA-twin-tabs.png` and `concept-v1-inuse-optionA.png`.

## 0. Provenance legend and the headline

- `VERIFIED`: from a ruler-in-frame photo of the real object, or a manufacturer drawing, or a caliper reading, with the stated tolerance.
- `ESTIMATED`: convention, hand calculation, or a reading off a photo that is too coarse to call verified. Not independently confirmed.
- Arithmetic is marked "(derived)" and is only as good as its inputs.

Headline: **the pot's inner ledge is the one mating surface, and its diameter and step height are still ESTIMATED.** The photos have a ruler in frame, which beats a generic web number, but the ledge is a few millimetres wide and is not resolvable in them. Treat sections 4 and 10 as a named risk, and print the fit coupon (section 9) before the full part.

Two design decisions differ from the concept renders and from revision 1; the Coder must follow this spec, not the render:
1. **Face assignment.** Both renders show the dam and the thumb dimples on the same face. In real use they are on opposite faces: the dam hangs down into the pot (it faces the rice), and the thumb dimples are on the outer face your thumb touches.
2. **Plate sits proud of the rim** (cap-style) instead of flush with the ledge. Reason: it is the only way to print the plate with no supports given tabs that sit on the rim top. See section 6.

## 1. Printer constraints (stated up front)

| Item | Value | Tag |
|---|---|---|
| Printer | Bambu P2S, enclosed | boss decision |
| Build volume | 256 x 256 x 256 mm. Part is about 215 x 89 x 13 mm, flat, no splitting | VERIFIED (user printer notes) |
| Nozzle | 0.4 mm | boss decision |
| Min wall or boss under load | 2 x nozzle = 0.8 mm floor. Design minimums: 1.2 mm anywhere, 2.0 mm for the skirt and dam, 2.4 mm plate | ESTIMATED (convention) |
| Min hole width that prints cleanly (vertical axis) | about 1.5 mm; design uses 1.8 mm | ESTIMATED (convention) |
| Material | PETG | boss decision |
| Supports | None | boss decision |
| Dropped from revision 1 | TPU gasket, rim-lock skirt, radial ribs | boss decision (ribs dropped by this spec, see section 3) |

## 2. How it is used, and what that means (plain language)

Use: boss rinses rice in the pot, sets the strainer on the pot's inner ledge (pot upright), tilts the pot to pour the water out, then lifts the strainer off. One hand holds the strainer; the other holds the pot.

What this means for the design:
- The flat edge runs across the middle of the pot opening. The curved edge follows the pot's inner ledge. The two tabs sit at the ends of the flat edge and lie over the rim top, outside the ledge.
- **Nothing locks the strainer on.** The ledge only supports the strainer against being pushed down into the pot. When the pot is tilted, the rice and water push the strainer outward, away from the ledge, and the ledge does not resist that. Your hand does: thumb on a tab dimple, pressing the tab onto the rim. The drop-in curved edge stops sideways slide only. If, after the coupon, one-tab pinching does not feel secure, the fix is a small hook on the underside of one tab that catches the outside edge of the rim. That is similar to the "rim-lock" the boss dropped, so it is not in this spec unless the boss asks for it (question 3 in section 11).
- Weight matters because it is held up at arm's length: target about 40 g (derived, see section 4), versus about 65 to 70 g for v1.

### Capacity: 2 to 3 US cups

Numbers: boss says one cup is about 180 ml dry (boss-stated). Grain is about 7 mm long x 2.5 mm wide (VERIFIED, ruler photos `4fydaeon...` and `pdrtljsm...`, plus or minus 0.5 mm; grain thickness is not visible, ESTIMATED 1.7 to 2.0 mm). It is a long, slender grain.

| Quantity | 2 cups | 3 cups | Tag |
|---|---|---|---|
| Dry rice volume | 360 ml | 540 ml | boss-stated x cups |
| Rinsed, wet rice volume | about 380 ml | about 570 ml | ESTIMATED (about 5 percent swell) |
| Rice mass | about 300 g | about 450 g | ESTIMATED (about 150 g per 180 ml) |
| Water at start of pour (covering the rice by about 2 cm) | about 0.8 to 1.0 L | about 1.0 to 1.3 L | ESTIMATED |
| Pile depth in the pot | about 3 cm | about 4.5 to 5 cm | ESTIMATED: the pot is bowl-shaped, about 100 mm floor and about 166 mm at the top (from the top-view photo), so I assumed about 120 mm average width in the lower pot, area about 11,000 mm2. A straight 170 mm cylinder would give only about 1.6 and 2.4 cm. |

What happens at tilt, in plain words: the water leaves through the holes first. The rice slumps toward the low side and leans against the strainer. A pot tilted past about 60 degrees pushes the rice pile up toward the flat edge, so the dam is a safety lip against a surge, not a container: a 10 mm dam cannot hold a 3 cm to 5 cm pile. For 3 cups in this pot the rice stays below the pot mouth up to a fairly steep tilt, but I do not know the pot depth (ESTIMATED; section 8 asks for it). Practical rule for the boss: pour most of the water out at 30 to 45 degrees, then tilt further.

Load and stiffness: design load on the plate = about 1 kg of wet rice plus water leaning on it = about 10 N (ESTIMATED, deliberately pessimistic). Hand calculation (ESTIMATED): the plate field sags about 0.3 mm as a simple strip, and the dam acts as a stiff edge beam, so overall sag is about 0.3 to 1 mm. Requirement: under 2 mm sag in a physical test with 500 g of rice. Rice weight is therefore not what sizes the plate; handling, hot water and being dropped are. Hence a 3.0 mm border and 10 mm dam stiffen it, and I dropped the radial ribs (they would also have to sit on the rice side and catch grains).

Drain speed (derived): open area about 1,250 mm2, a 2 cm head of water, orifice coefficient about 0.6, gives about 0.5 L per second with every hole clear. Rice covering holes cuts that by several times, so the pour is limited by tilt and rice, not by the holes.

## 3. Features (Option A, applied to the real use)

Use coordinates: Z up, use-time top face up. Rim top plane = Z 0. "Underside" means the face towards the pot interior (the rice side).

1. **Half-disc plate**, 2.4 mm thick, with a stiffer rounded border (3.0 mm thick, 6 mm wide on the arc, 5 mm wide on the flat edge). Plate top face is flat and is flush with the top of the tabs. Plate underside is at Z +0.6; border underside is at Z 0.
2. **Curved edge drop-in skirt** (replaces revision 1's rim lock): a 2.0 mm thick vertical wall under the arc, `skirt_h` = `h_step` (4.0 mm) tall, outer radius = ledge riser radius minus 0.5 mm clearance. Its foot rests on the ledge. 1.0 mm fillet on the foot's outer bottom edge so it cannot scratch the nonstick. It also seals the arc so no grain escapes between plate and pot.
3. **Low rounded dam** on the flat edge, underside, hanging into the pot: 1.8 mm thick, 10 mm tall below the border underside, rounded top edge (1.0 mm fillet), 1.0 mm fillet where it meets the plate. Length: full chord down to ledge depth, then trimmed to 152 mm below the ledge so it clears the pot wall that slopes inward beneath the ledge. A gap of about 4 mm at each end of the lower dam is possible; a few grains may sneak through there (ESTIMATED, acceptable for rinsing).
4. **Two ear tabs**, one at each end of the flat edge, in the plate plane, top-flush with the plate. 24 mm wide, 3.0 mm thick, fully rounded outer end (radius 12 mm), root fillet 5 mm to the plate border. The inboard 8 mm overlaps the plate. Underside is at Z 0, so it rests on the rim top.
5. **Thumb dimple** on the top face of each tab: oval 9 x 7 mm, 0.8 mm deep, smooth spherical dish, centre 9 mm out from the plate outline.
6. **Hang hole (optional, one tab only):** 5 mm through hole, centre 19 mm out from the plate outline, leaving 2.5 mm ring to the tab end. Boss said optional; default to include, easy to omit.
7. **Pour notch**: small shallow scoop in the top face of the arc border at the arc midpoint: 12 mm wide, 8 mm long, 1.0 mm deep, rounded. It is an index mark and drip channel only. It is deliberately not a through cut, because a through notch in the skirt would let grains escape. If the boss wants a real spout cut, say so.
8. **Perforation**, kept from revision 1: hex grid, 4.5 mm pitch, tapered holes 1.8 mm at the rice side (underside) widening to 2.2 mm at the top face, 0.4 mm x 45 degree chamfer on the top-face mouth. Solid borders: 6 mm on the arc, 5 mm on the flat edge, 10 mm radius around each tab root. Hole field limited to radius 77.5 mm from the disc centre.
9. **Rounded edges**: 1.0 mm on every outside edge touching the pot or a hand, minimum 0.5 mm anywhere.

## 4. Dimensions table

All pot-derived values are named parameters in the model so a measured value drops in.

| Parameter | Value | Tag |
|---|---|---|
| `R_riser` (radius of the ledge's vertical riser wall, i.e. pot inner radius at rim top above the ledge) | 84.0 mm (D 168) | ESTIMATED: photo `5crfnfvx` top view, ruler in frame, about 25 px per cm, inner wall at rim top reads 166 mm, boss says about 170, plus or minus 4 mm |
| `D_rim_outer` | 177 mm | ESTIMATED: same photo, plus or minus 4 mm |
| `D_ledge_open` (opening diameter inside the ledge) | 160 mm | ESTIMATED: not resolvable in photos, plus or minus 5 mm |
| `h_step` (rim top down to ledge) | 4.0 mm | ESTIMATED: photo `d4nd9xkf` rim close-up, about 70 px per cm on the cm scale, the rim shows two bands of roughly 3 mm each viewed obliquely, so 3 to 4 mm, plus or minus 2 mm |
| Ledge radial width | about 4 mm (derived from 168 and 160) | ESTIMATED |
| Rim top ring width | about 4.5 mm (derived from 177 and 168) | ESTIMATED |
| `skirt_clearance` | 0.5 mm | ESTIMATED |
| Plate outline radius = skirt outer radius | `R_riser - skirt_clearance` = 83.5 mm | ESTIMATED (follows `R_riser`) |
| Skirt thickness / height | 2.0 mm / `h_step` (4.0 mm). Foot lands on the ledge if ledge width is at least 3 mm | ESTIMATED |
| Plate thickness | 2.4 mm | ESTIMATED (convention), carried from revision 1 |
| Border thickness | 3.0 mm (underside at Z 0) | ESTIMATED |
| Tab thickness | 3.0 mm | ESTIMATED |
| Tab size | 24 wide x 24 long beyond plate outline, tab centreline 8 mm toward the arc side of the flat edge line, so tabs sit at the corners as in the concept | ESTIMATED |
| Tab overhang beyond the rim outer edge | about 19 mm (derived: 83.5 + 24 = 107.5 vs rim outer radius 88.5) | ESTIMATED |
| Dam | 1.8 mm thick, 10 mm tall below border underside, 152 mm long below ledge depth | ESTIMATED |
| Hole inlet / outlet | 1.8 mm / 2.2 mm, about 4.8 degree draft, 4.5 mm hex pitch | ESTIMATED (convention), carried from revision 1. Grain width 2.5 mm is VERIFIED so the 1.8 mm inlet blocks whole grain with about 0.7 mm margin; broken grain passes |
| Open area | about 14.5 percent of the perforated field (derived), about 1,250 mm2 or about 11 percent of the whole plate | ESTIMATED (derived) |
| Hole count | about 490 | ESTIMATED (derived) |
| Dimple | 9 x 7 mm, 0.8 mm deep | ESTIMATED |
| Hang hole | 5 mm dia | ESTIMATED |
| Edge fillets | 1.0 mm (0.5 mm minimum) | ESTIMATED, carried from revision 1 |
| Overall bounding box | about 215 (across tabs) x 89 (Y) x 13 (Z) mm. Y runs from about -4 at the tab edge to 84.4 at the arc. Z = 3.0 plate-top-to-underside plus 10 mm dam | ESTIMATED (derived). Width across tabs grows from v1's 175 mm, which the boss accepted |
| Weight | about 40 g in PETG (range about 36 to 47 g), about 40 percent lighter than v1 | ESTIMATED (derived: about 32 cm3 x 1.27 g/cm3). Revision 1's "under 35 g" target was not consistent with its own features and is withdrawn |

## 5. How it seats on the pot (geometry the Coder must honour)

- The skirt is the locating feature: its outer wall nests inside the ledge riser (clearance 0.5 mm) and its 2.0 mm foot sits on the ledge. The tabs rest on the rim top ring. The plate field hovers about 0.6 mm above the rim plane and about 4.6 mm above the ledge, over the open pot.
- Over-constraint note: if `h_step` is wrong, either the skirt foot or the tabs will carry the load and the other will float. That is acceptable if the part does not rock. The coupon decides, and `skirt_h` tracks `h_step`.
- The dam sits inside the pot opening, entirely below Z 0 and inside the ledge opening, so it must clear radius `D_ledge_open / 2` minus about 4 mm at its lower end (that is why it is trimmed to 152 mm).
- Tab undersides are flat and rest on the rim top. If the pot rim top turns out to be beaded or domed rather than flat (the photos suggest a raised bead on the outer rim), tab underside shape needs revision.

## 6. Print orientation

- **Bed-facing face: the plate's use-time top face** (the face your thumb touches, including the tab tops and dimples). Print upside down relative to use, Z up.
- Why: skirt, dam and border thickening hang down in use, so they grow upward in print as simple vertical walls with no overhangs and no supports. Tab top and plate top are the same plane, so one flat bed contact. Holes are vertical.
- This is why the plate sits proud (top flush with tab top): any tab or plate region that sits higher in use than the plate top would have to print below the bed. A drop-in plate at ledge level with joggled tabs cannot be printed support-free with the dam on the pot side.
- Hole taper: the 2.2 mm outlet mouth and its 0.4 mm chamfer are at the bed, widening downward to the bed, so there is no overhang. Elephant foot narrows the bed-layer mouth by about 0.1 mm; use compensation.
- Dimple and pour notch are shallow pockets open to the bed face. They print as low-slope bridging over a 0.8 to 1.0 mm gap, so their floors will be slightly rough. If they print badly, drop the dimple depth to 0.6 mm or omit it; function does not depend on them.
- Smooth PEI gives the smoothest top face. PETG sticks very strongly to smooth PEI: use a thin glue-stick layer as a release agent. 5 mm brim only if corners lift (half disc of 215 mm width in PETG, moderate warp risk).
- Part height 13 mm; no splitting.

## 7. Material and food-safety

- **PETG** (boss decision): handles warm rinse water and hand-wash better than PLA, tougher at the thin skirt and tab roots. PLA would warp above about 55 to 60 degrees C.
- FDM prints are not certified food-safe: layer lines harbour starch and bacteria, colourants and additives are not guaranteed food grade, and a brass nozzle can carry trace lead. Exposure here is short (raw rice and rinse water for a minute or two, never held hot). Mitigations: hardened or stainless nozzle if possible, uncoloured or reputable PETG, hand-wash right after use (starch dries hard), dry fully, hang it up by the hang hole. No sealer or epoxy coat (would flake and close the holes).
- Nonstick pot: skirt foot has a 1.0 mm fillet and 0.5 mm clearance; hard PETG on a coated ledge can scratch if grit is trapped. Rinse the ledge before seating the strainer.

## 8. Edge cases

1. **Ledge is not as estimated** (different diameter, step shallower or deeper, or narrower than 3 mm so the foot straddles the ledge edge). Symptoms: the plate wobbles, the tabs float above the rim, or the skirt wedges and will not release. Mitigation: named parameters, the fit coupon (section 9), and measurements in section 10.
2. **More than 3 cups, or tilting too steeply or too early.** The pile rides over the dam and rice escapes. Mitigation: 10 mm dam, plain-language pour rule in section 2, state a 3 cup maximum on the printed spec sheet. Optional: raise the dam to 12 mm after a real pour test.
3. **Strainer pushed out by rice and water because the thumb is not pressing the tab.** This is the main use risk, not a print risk. Mitigation: thumb dimple, 24 x 24 mm tabs that overhang the rim by about 19 mm, and the optional tab hook (question 3).
4. Extra: **Wet, starchy hands.** Dimple and 24 mm wide tab help. Keep the tab top smooth rather than textured so it washes clean.
5. Extra: **Starch clogging the 1.8 mm holes.** Tapered holes flush more easily; a toothbrush works. Fine or broken grain still passes.
6. Extra: **Pot has a pour spout, handle or lug at a tab position.** Tabs foul it; check measurement 8.
7. Extra: **PETG moisture or warp.** Dry filament; brim if needed.

## 9. Fit-test coupon (do this before the full part)

Print time under about 45 minutes, about 20 g of PETG. File: `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2_fit_coupon.stl`, one plate with six separate pieces plus a hole strip.

- Each piece is a 45 degree arc slice of the plate (border, skirt, 24 mm wide tab at the arc midpoint with the same underside and top as the real part), printed in the same pose as the real part.
- Pieces A, B, C: skirt clearance 0.3, 0.6, 0.9 mm (outline radius from `R_riser`), skirt height 4.0 mm. Engrave the value on the top face of the tab.
- Pieces D, E, F: clearance 0.6 mm, skirt height 3.0, 4.0, 5.0 mm. Engrave the value.
- Hole strip 40 x 15 mm, three fields of tapered holes at 1.6, 1.8, 2.0 mm inlet, 4.5 mm pitch, to test against real rice.
- What the boss does: seat each piece on the pot, watch whether the tab lies flat on the rim top and the foot lands on the ledge, try it tilted, then try pouring a handful of rice on the hole strip. Report which letters work, plus the wobble and how easy it is to lift out with a wet hand. This also tells us the true `h_step` without further measurements.

## 10. Measurements the boss still needs to give (ruler or calipers, ruler-in-frame photos preferred)

Highest priority, these mate with the pot:
1. **Ledge diameter**: the opening inside the ledge (where the flat ledge ends and the wall goes down), in mm, across two directions 90 degrees apart.
2. **Ledge riser diameter**: pot inner diameter at the rim top, above the step, in mm, across two directions.
3. **Step height** `h_step`: rim top down to the ledge, in mm. Lay a straight edge across the rim and measure down to the ledge, side-on photo with the ruler touching.
4. **Ledge radial width** in mm (riser wall to where the ledge ends).
5. **Rim outer diameter** and **rim top ring width**, plus whether the rim top is flat or has a raised bead.
6. **Pot inner diameter 10 mm below the ledge** (dam clearance).

Lower priority:
7. Pot depth (rim top to floor) and floor diameter, for the pile depth estimate.
8. Anything at the rim at the likely tab positions (spout, handle, lug, sensor).
9. Which side you pour toward and roughly how steeply you tilt.
10. How hard the nonstick is already scratched.

## 11. Risks (named) and questions back to the requester

Risks:
- R1 **ESTIMATED mating dimensions** that decide whether the part fits: `R_riser` (84 mm), `D_ledge_open` (160 mm), `h_step` (4 mm), ledge width (4 mm), `D_rim_outer` (177 mm). Highest risk; a part built on these may look right and not seat. Mitigated by section 10 and the coupon. The ledge diameter and step height were not measurable from the photos.
- R2 Strainer retention relies on the boss's thumb (section 2). Not testable in CAD.
- R3 Dam height 10 mm and tab size are untested with a real pour.
- R4 Hole size vs real grain: grain length and width are VERIFIED, grain thickness is not; the coupon hole strip tests it.
- R5 Dimple and notch bridging may print rough; cosmetic.
- R6 Open area and drain speed are derived, not measured.
- R7 FDM food safety (section 7).

Questions:
1. **Slicer settings (required):** layer height and infill? Proposal if you have no preference: PETG, 0.16 mm layers, 4 to 6 perimeters (the 2.4 mm plate is almost all perimeters), 15 to 20 percent gyroid infill (barely matters), elephant-foot compensation 0.1 to 0.15 mm, smooth PEI with glue-stick release layer, no supports, 5 mm brim only if corners lift.
2. Can you send the section 10 measurements, or print the coupon first and report the working letters?
3. If a one-tab pinch is not secure after the coupon, do you want a small hook on the underside of one tab that catches the outside rim edge? (It is not in this spec.)
4. Hang hole in one tab: keep or omit? Pour notch: keep as an index scoop only, or do you want a through spout (which will leak some grains)?

## 12. Deliverables for the Coder

- `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2.stl` (print pose per section 6).
- `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2_fit_coupon.stl` (section 9).
- Parametric Fusion source alongside, with every value in section 4 as a named parameter, especially `R_riser`, `D_ledge_open`, `h_step`, `skirt_clearance`.
- Do not model the final plate until the coupon result or section 10 measurements are in, unless the boss says build now with the estimates (then build and flag R1).

## 13. Revision history

- Revision 1 (2026-10-24): critique and improvement spec for v1; now at `specs_rice_strainer_v1.md`.
- Revision 2 (2026-10-24): boss chose Option A twin tabs; usage changed from held-across-the-pot to seated on the pot's inner ledge and held by one hand while tilting.
  - Kept: 1.8 to 2.2 mm tapered hex holes, 4.5 mm pitch, 2.4 mm plate, 1.0 mm fillets.
  - Changed: rim-lock skirt becomes a drop-in ledge-seating skirt; tabs shortened to 24 mm and made ear-shaped with thumb dimples; dam 8 mm raised to 10 mm; plate now sits proud (cap style) for support-free printing; border 4.0 mm reduced to 3.0 mm to save weight and match tab flush.
  - Removed: TPU gasket (boss), radial ribs (they would sit on the rice side), the old "under 35 g" weight target (did not match its own features; now about 40 g).
  - Added: capacity section for 2 to 3 cups, pot photo readings with tolerances, retention risk, coupon redesigned around ledge seating, pour notch.
