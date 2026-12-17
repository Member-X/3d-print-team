# Fact-check: A Slot for Every USB Stick

## 1. Overall verdict

The Short's main workflow, automatic clearance, 20 mm depth calculation, and promise of four other organizers are supported. Correct the initial pocket-depth statement, describe the rectangular stand-in as matching size rather than reproducing every drive's shape, and show the click that commits the pocket settings. The supplied visual directions agree with the companion script, but actual measurements, recorded interface behavior, and printed fit remain unverified.

Reviewed on December 16, 2026. Scope: every narration sentence and visual direction in `script.md`; `companion.md` was used only to compare content and promises, without searching for the published video or auditing its unrelated claims. Setup headers were excluded. Evidence is official documentation and inspected source code, plus the supplied scripts for internal comparisons; no forum reports or studies were needed. Source inspection is not an executed software or printing test. The public v1.203.0 tag and current public source were inspected; neither establishes the exact behavior of the companion's local build suffix `-243`.

## 2. Findings ordered by severity

### 1. Initial requested depth is not necessarily the cavity's actual depth

**Script:** “The pocket starts as deep as the stick is tall.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code, with a CALCULATION below.**

The creation code initializes the requested depth from the part's height, but the geometry cuts only the filling and preserves the box floor. The displayed depth is also capped at the available interior height. The companion's stand is 30 mm tall, so it cannot contain a 45 mm deep pocket; with its inherited 2 mm floor, the initial cavity reaches about 28 mm. The guide's shorthand about part height describes the requested depth, not an unlimited physical cut. The Short repeats the companion's wording, so this is not a contradiction between the two scripts.

**Replacement:** “This pocket starts down at the box floor.”

Keep the next sentence setting 20 mm. For the visual, show the actual starting value and then 20 mm; do not depict a 45 mm cavity in this stand.

**Sources:** [v1.203.0 pocket creation, `addShellPocket`](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/components/LayerlingEditor.tsx#L18262), [floor-preserving geometry](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/lib/cadShellGrid.ts#L359), [depth display limit](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/components/workplane/ShellPanel.tsx#L690). Stand dimensions and floor assumption: `companion.md`, THE USB STAND and THE DIVIDER SETTINGS.

### 2. A rectangular proxy matches dimensions, not every stick's actual shape

**Script:** “A USB stand where every slot is the shape of the stick that goes in it.” Also: “Layerling fills the box and cuts the stick's outline into it.” Visual label: “SHAPED TO FIT.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official documentation and source code.**

The chosen digital part supplies its outline viewed from above. Here that part is a box, so the result is a rectangular pocket with clearance, not a reproduction of a curved or irregular USB housing. The approach is appropriate for a rectangular stick, but the hook promises more than this demonstration establishes. The companion's opening describes slots as “sized” for the drives, which is more accurate. Reusing an unchanged stand-in also repeats the same size; different drives need their own measurements.

**Replacement hook:** “A USB stand where every slot is sized for the stick that goes in it.”

**Replacement explanation:** “Layerling fills the box and cuts the stand-in's outline into it.”

**Replacement visual label:** “SIZED TO FIT.” Keep the closing “a slot for every stick” as a summary of the intended organizer, not a claim of universal compatibility.

**Sources:** [official Shaped pocket explanation](https://layerling.com/guide/edges-and-hollowing.html), [outline capture in pocket creation](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/components/LayerlingEditor.tsx#L18262).

### 3. Show the commit step before moving on to export

**Section:** HOW visual: “Shaped pocket panel, part picked, pocket appears. Depth of the last pocket 20 mm. Stand-in moved, next pocket.” CLOSE: “Delete the stand-ins before you export…”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official documentation and source code.**

Adding a pocket and adjusting depth update the Hollow tool's settings and preview. The panel has a separate commit button, labeled **Hollow**, which is absent from both the narration and visual directions. The documentation explicitly distinguishes previewing from applying the operation. Include this action before leaving the tool; otherwise the sequence omits the step that preserves the shown result. This can be fixed visually without adding narration time.

**Replacement visual direction:** “After setting the pockets, click Hollow to keep them. Then delete the stand-ins and export.”

If a spoken cue is preferred, replace the first close sentence with: “Click Hollow, delete the stand-ins, then export and test one slot first.” Show the commit whenever the recorded workflow leaves the tool to reposition a part.

**Sources:** [official Hollow workflow and preview explanation](https://layerling.com/guide/edges-and-hollowing.html), [panel commit handler](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/components/workplane/ShellPanel.tsx#L1035), [English button label](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/lib/messages.en.ts#L1482).

### 4. Clarify that the allowance is per side

**Script:** “It even adds point three millimeters of play around the pocket by itself.”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: source code.**

The stated amount is correct. The code expands the outline outward by 0.3 mm, making the clearance 0.3 mm per side, rather than adding only 0.3 mm to the total width. “Around” is defensible spoken shorthand, but “on each side” removes a possible sizing ambiguity at similar length. This is nominal CAD clearance, not a measured gap in the print.

**Replacement:** “It even adds point three millimeters of play on each side by itself.”

**Sources:** [automatic 0.3 mm allowance](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/components/LayerlingEditor.tsx#L18285), [outline offset implementation](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/lib/shellWalls.ts#L419).

## 3. Claims that check out

| Claim or visual | Label and evidence | Result |
|---|---|---|
| “Measure your stick first”; make a same-size box as a stand-in | OBSERVED FACT: [official pocket documentation](https://layerling.com/guide/edges-and-hollowing.html); INTERPRETATION: sizing workflow | Appropriate for a rectangular proxy. The narrator's particular measurement still needs physical evidence. |
| “45 x 18 x 8 mm” visual versus spoken dimensions | OBSERVED FACT: supplied scripts | Identical in both scripts. Stand it with 45 mm vertical and 18 × 8 mm across the opening. No dimension-order contradiction. |
| Hollow → Box extras → Shaped pocket; “Shaped pocket for this part”; “Depth of the last pocket” | OBSERVED FACT: [current English UI strings](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/lib/messages.en.ts), [panel source](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellPanel.tsx) | Names and placement are supported. Reopen Hollow on the stand, as the companion specifies. Actual footage must show its installed version. |
| The box is filled and the selected outline is cut into it | OBSERVED FACT: [official documentation](https://layerling.com/guide/edges-and-hollowing.html) | Correct for the digital stand-in's top-view outline. “Filled” describes CAD geometry, not a requirement to use 100% slicer infill. |
| Automatic 0.3 mm play | OBSERVED FACT: source code linked in finding 4 | Correct, per side. No extra manual allowance is required to reproduce this nominal design. |
| Set depth to 20 mm; more than half of a 45 mm stick remains exposed | CALCULATION | Correct when the stick seats fully in the pocket and the filling reaches the rim. See arithmetic below. |
| Move the stand-in, make another pocket, set its depth again | OBSERVED FACT: [creation code](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/components/LayerlingEditor.tsx#L18262), [last-pocket control](https://github.com/henmedia/layerling/blob/1802dc5fb9cdda3c2623df0bf7da9f31d0a9fbe7/apps/web/src/components/workplane/ShellPanel.tsx#L690) | Each addition gets a new initial depth; the adjustment targets only the last pocket. Earlier pockets store their own outlines and depths. |
| Delete stand-ins before export | OBSERVED FACT: [official export documentation](https://layerling.com/guide/files-and-saving.html) | Valid precaution. Export uses the selection when present, otherwise the design; deleting proxies prevents their accidental inclusion. The Short does not claim deletion is the only option. |
| “Test one slot first” | INTERPRETATION supported by [official fit-test guidance](https://layerling.com/guide/printing.html) | Sensible. Print the representative slot and try the actual stick; a digital drop-in cannot establish physical fit. |
| Hook: eight slots in two rows, plus thin SD slots; close reuses the insertion shot | OBSERVED FACT: supplied scripts | Matches THE USB STAND in `companion.md`. No SD dimensions are asserted in the Short. Actual slot count, appearance, and insertion footage remain unverified. |
| “The full video has four more boxes”; end card directs viewers to it | OBSERVED FACT: `companion.md`; CALCULATION | The other chapters cover a toy box, card box, battery box, and desk tray. Five organizers minus the USB stand equals four. Publication and the live end-card destination were not independently checked. |

No temperatures or angle values appear in the Short, so Fahrenheit-first formatting and angle-reference consistency are not applicable. No specific unsafe action is prescribed. There is no supported reason to add an unrelated safety warning or broader product comparison. The stand's physical fit is the material limitation, already addressed by the test-slot advice.

## 4. Calculations rechecked

- **CALCULATION: exposed stick.** 45 mm − 20 mm = **25 mm exposed**. Half the stick is 45 ÷ 2 = 22.5 mm; 25 > 22.5. Exposed fraction = 25 ÷ 45 × 100 = **55.56%**, so “more than half” is correct. Measure from the pocket opening to its floor, with the stick fully seated and upright.
- **CALCULATION: available initial depth.** Using the companion's 30 mm stand and inherited 2 mm floor, 30 − 2 = **28 mm** available. Actual initial cavity depth = min(45, 28) = **28 mm**, not 45 mm. Initial exposure would be 45 − 28 = **17 mm**. At the selected 20 mm depth, the pocket bottom lies 30 − 20 = **10 mm above the stand's underside**. The 2 mm floor assumption must match the model shown.
- **CALCULATION: nominal pocket opening.** For an upright 18 × 8 mm rectangular proxy, 18 + 0.3 + 0.3 = **18.6 mm**, and 8 + 0.3 + 0.3 = **8.6 mm**. These are CAD dimensions before printing, assuming the pocket is fully inside the stand and clear of existing walls. Do not add 0.3 mm to depth: the cited allowance is an outline offset.
- **CALCULATION: visual and companion counts.** Eight USB slots in two equal rows means 8 ÷ 2 = **4 per row**, plus the separate SD slots. Five companion organizers − one USB stand = **four other organizers**. The Short does not specify an SD-slot count, so no total slot count can be calculated.

These arithmetic checks were recomputed independently. No conversions, temperature calculations, or angle calculations are present in the Short.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS / UNVERIFIABLE from supplied material:** “Mine's about forty-five by eighteen by eight millimeters.” No identified drive, measurement image, or physical sample was supplied. Show its measurements; do not treat matching text in the companion as independent proof.
- **HYPOTHESIS / UNVERIFIABLE:** the pictured stick drops freely into the printed slot, seats 20 mm deep, and leaves an easy grip. Test the actual stick in a printed slot made with the intended material, orientation, and settings. Its nominal 25 mm exposure is a calculation, not evidence that it seats correctly.
- **HYPOTHESIS / UNVERIFIABLE:** all eight slots and the SD slots fit their intended contents. One successful insertion establishes only that demonstrated pairing. It does not measure the 0.3 mm allowance or establish fit for different devices.
- **HYPOTHESIS / UNVERIFIABLE:** the planned hook and close shots show a finished physical stand. Only visual directions were supplied. If the insertion is a CAD animation, it demonstrates placement, not printed clearance. Reusing the same shot is consistent, but supplies no second test.
- **HYPOTHESIS / UNVERIFIABLE:** the exact local build follows the public source in every detail, and the final export contains only the stand. Verify the recorded UI, committed model, and exported geometry. Source inspection supports intended behavior; no Layerling session, slicer, printer, or experiment was run for this review.

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
