# Fact check: A Hinge You Just Click Together

## 1. Overall verdict

The Short's factual claims are supported by Layerling's official guide and version 1.191.0 source, including the 0.3 mm slot difference and three-millimeter pin recommendation. Its narration and planned visuals are internally consistent, and the promised hinge coverage is present in companion.md. No MUST FIX or SHOULD FIX findings were identified; one OPTIONAL addition would help viewers distinguish the documented design from the fit of their own print.

Scope: Reviewed every narration sentence and all four visual directions. Ignored the setup header as instructed. Used companion.md only to check coverage and consistency, without researching the published video or independently fact-checking the companion. Web research and versioned source inspection were completed on December 4, 2026. No printer, slicer, CAD application, or repository tests were run.

## 2. Findings ordered by severity

### 1. OPTIONAL: Include a brief test-print reminder

**Script line:** PUTTING IT ON: “Layerling recommends a pin of at least three millimeters across.”

**Label:** INTERPRETATION, based on OBSERVED FACT from official documentation and manufacturer technical guidance.

**Why:** The existing sentence is correct and can stay. The Short supplies an assembly procedure but omits the companion's useful advice to try one print first. Layerling's guide recommends a small test box because fit depends on the printer. Formlabs also identifies material, tolerances, and print orientation as relevant to snap-fit performance. A short reminder would make the Short more useful on its own without implying that the documented mechanism is wrong.

**Replacement wording:** “Layerling recommends at least three millimeters across. Test one print first.”

This is approximately the original sentence's length. Alternatively, keep the narration and add the caption “TEST ONE PRINT FIRST.”

**Sources:** [Layerling user guide, “A lid for an open body”](https://layerling.com/guide/edges-and-hollowing.html), official documentation; [Formlabs, “How to Design and 3D Print Snap-Fit Joints”](https://formlabs.com/blog/designing-3d-printed-snap-fit-enclosures/), manufacturer technical guidance published as a blog, not a study of this hinge. The companion's WHICH ONE section independently confirms that this advice is already part of the full video's script.

**Finding totals:** 0 MUST FIX, 0 SHOULD FIX, 1 OPTIONAL.

## 3. Claims that check out

“Checks out” means the evidence supports the stated design or recommendation, not that a physical sample was tested.

| Script claim or visual | Label and evidence type | Result and source |
|---|---|---|
| HOOK: The hinge clicks together, without a separate pin or cut filament. | OBSERVED FACT, official documentation and source code | Supported as the intended assembly. The pin belongs to the body; separate pin generation is suppressed. [Guide](https://layerling.com/guide/edges-and-hollowing.html); [implementation, lines 4432–4436 and 5184–5185](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L4432). |
| HOW IT WORKS: Lid → Hinge → Hinge type → Outside → Snap-in hinge. | OBSERVED FACT, UI source code | All names match the English catalog. The checkbox is displayed for Outside. [Labels, lines 1062–1075](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/messages.en.ts#L1062); [panel, lines 876–889](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/components/workplane/LidPanel.tsx#L876). |
| The pin is printed on the box's knuckles; the lid's knuckles become open clips. | OBSERVED FACT, source code | The body receives a continuous pin and alternate lid knuckles receive slots. Calling the knuckles the rings around the pin is an adequate plain-English explanation. [Geometry, lines 4410–4436](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L4410). |
| Each slot is 0.3 mm narrower than the pin, with a sloped lead-in. | OBSERVED FACT, source code; CALCULATION | Confirmed throughout the permitted pin-diameter range. The difference is across the whole slot, not per side. [Constants, lines 447–453](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L447); [slot construction, lines 4415–4422](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L4415). Arithmetic below. |
| Pressing spreads the clip until the pin enters the round seat. | INTERPRETATION of source geometry and manufacturer guidance | Correct explanation of the intended snap action. The narrow throat leads into the pin bore; “round part” remains reasonable even with the optional teardrop bore profile. This does not establish insertion force or freedom from cracking. [Implementation](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L4410); [snap-fit guidance](https://formlabs.com/blog/designing-3d-printed-snap-fit-enclosures/). |
| PUTTING IT ON: Hold upright, lower onto the pin, press; remove upright by pulling up. | OBSERVED FACT, official documentation and source code | Matches the documented procedure. In the geometry, the clip openings face down when the lid is upright. [Guide](https://layerling.com/guide/edges-and-hollowing.html); [implementation comments and geometry](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L4410). |
| Closed, it is “designed not to pull off.” | OBSERVED FACT, source code describing design intent | Appropriately qualified already. Repository test code checks geometric obstruction to lifting the closed lid, not retention force. [Test source, closed-lid obstruction and upright insertion checks](https://github.com/henmedia/layerling/blob/v1.191.0/tests/e2e/lidHingeSnap.e2e.ts#L80). These tests were read, not executed. |
| Layerling recommends a pin at least 3 mm across. | OBSERVED FACT, official documentation and UI source | Correct attribution and diameter, not radius. The guide explains that the pin bridges between body knuckles. [Guide](https://layerling.com/guide/edges-and-hollowing.html); [UI hint](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/messages.en.ts#L1071). |
| CLOSE: This is a new lid feature covered in the full video. | OBSERVED FACT, release documentation and supplied companion text | Version 1.191.0 lists the feature. Companion.md's A HINGE THAT CLICKS ON section covers the controls, construction, dimensions, attachment, removal, and closed retention. No contradictions found. [Versioned changelog](https://github.com/henmedia/layerling/blob/v1.191.0/docs/CHANGELOG.md#L9); companion.md, A HINGE THAT CLICKS ON. |
| VISUALS: Rear hinge view; Lid controls and knuckle close-up; HOLD UPRIGHT · PRESS · CLICK; full-video end card. | INTERPRETATION of the visual directions against narration and sources | All four directions agree with the text. The rear view suits the default back hinge, and the assembly caption matches the documented sequence. The end card's content promise is supported by the companion. Actual frames and the working end-card destination were not supplied. [Default hinge side](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L315); [guide](https://layerling.com/guide/edges-and-hollowing.html); companion.md. |

The call to like, share, and subscribe is not a factual claim. No unsupported frequency claims, misleading comparisons, or conflicting units were found. There are no temperatures in the Short, so the Fahrenheit-first requirement does not apply. No specific unsafe action is prescribed; “press until it clicks” follows the documented procedure and does not instruct viewers to apply excessive force.

## 4. Calculations rechecked

**CALCULATION, based on versioned source code:** Let pin diameter be D and the narrow slot width be W, both in millimeters. The implementation uses half-width = max(0.4, D − 0.3) ÷ 2, so W = max(0.4, D − 0.3). The allowed diameter range is 1–8 mm. [Limits](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L392); [formula](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L4415).

- At the recommended 3 mm diameter: W = max(0.4, 3.0 − 0.3) = 2.7 mm. Difference = 3.0 − 2.7 = **0.3 mm**.
- At the minimum permitted diameter: W = max(0.4, 1.0 − 0.3) = 0.7 mm. The minimum-opening safeguard does not change the stated difference.
- At the maximum: W = max(0.4, 8.0 − 0.3) = 7.7 mm. Again, the difference is 0.3 mm.
- An ideal symmetric widening would split 0.3 mm between two sides: 0.3 ÷ 2 = **0.15 mm per side**. This is a geometric illustration, not a measured displacement or a calculation of strain or force.

**CALCULATION, source geometry and companion consistency:** The lead-in increases its two cross-sectional coordinates by equal amounts: angle = arctan(Δ/Δ) = arctan(1) = **45°** relative to the straight slot direction. This agrees with the companion's 45-degree visual. The Short only says “sloped” and supplies no competing angle. “Upright” refers to the lid standing approximately 90° from its closed position on a level box; it is a different angle from the lead-in. [Slot polygon](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L4415); [upright test setup](https://github.com/henmedia/layerling/blob/v1.191.0/tests/e2e/lidHingeSnap.e2e.ts).

The Short contains no other numerical derivations, load estimates, or temperature conversions.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE for the intended printed sample:** It will attach and detach cleanly, produce an audible click, and avoid cracking. Documentation and CAD geometry establish the intended mechanism, not these outcomes for a particular printer, filament, or print orientation. [Manufacturer guidance on these variables](https://formlabs.com/blog/designing-3d-printed-snap-fit-enclosures/).
- **HYPOTHESIS; UNVERIFIABLE for the intended printed sample:** Its retention force, usable life, and resistance to repeated removal. The script makes no numerical strength or durability claim, so none needs adding or correcting. A physical attachment demonstration would establish one successful assembly; a force measurement and repeated-cycle testing would be needed for stronger claims.
- **INTERPRETATION, evidence limitation:** CAD footage can show the controls, nominal dimensions, slot orientation, and intended motion. It cannot measure elastic deformation, bridging quality, insertion force, or real retention. The repository's intersection tests inspect geometry, not material deformation. [Test source](https://github.com/henmedia/layerling/blob/v1.191.0/tests/e2e/lidHingeSnap.e2e.ts).
- **INTERPRETATION; UNVERIFIABLE from the supplied files:** The final clips' actual labels, selected pin diameter, and animation directions. The planned visuals are consistent, but no footage was supplied. If showing the recommended setup, display Pin diameter at 3 mm or above: the versioned default is 1.75 mm, and the Snap-in checkbox itself only changes the snap option. [Defaults](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/lidTool.ts#L315); [checkbox handler](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/components/workplane/LidPanel.tsx#L879).

No forum or issue report was needed as evidence. References to discussion numbers inside official source comments were not treated as independent validation.
