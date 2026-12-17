# Fact-check: Draw Half a Vase, Get the Whole Thing

## 1. Overall verdict

The sketch workflow is supported by Layerling's official documentation, and the supplied companion script contains both promised thin-wall methods. One demonstration needs correcting: Print check on the solid shape cannot demonstrate the interior neck overhang that appears after hollowing. Clarify that the Short first makes a solid vase shape; the remaining claims need no factual rewrite.

Reviewed on December 5, 2026. Scope: every factual statement in the Short's narration and every proposed visual, with the companion used only for coverage and consistency. Setup headers were excluded from the claim audit. Evidence below is official documentation and the supplied scripts, not an independently run CAD or printing test; no forum or issue reports were needed.

## 2. Findings, ordered by severity

### 1. The support warning and the demonstrated model do not match

**Script:** TIP: “Where the side comes back in steeper than about forty-five degrees from upright, it may need supports.” Visual: “Finish revolve; Print check.” HOW closes the profile across the top and down the axis.

**Grade: MUST FIX**  
**Label: INTERPRETATION**, based on documented behavior and the geometry specified in the script. Evidence type: official documentation, plus the supplied narration and visual directions.

**Why:** The inward neck of this solid CAD body has an upward-facing outside surface. Its narrowing cross-sections sit within the larger cross-sections below. There is no inner neck surface yet. Once the body is hollow, the inside of that narrowing neck can overhang the cavity. An outward-widening section can also create an exterior overhang.

Layerling documents Print check's overhang result as a check of the modeled surfaces at the configured angle. Checking the solid shape therefore cannot establish the hollow vase's interior support requirements. The Short never says to hollow before this check. This is a mismatch in the proposed demonstration, not a claim that I observed incorrect software output.

The number itself is reasonable: “about” and “may” already convey a rule of thumb. Manufacturer documentation uses angles from vertical and identifies printer, cooling and material dependence. No extra hedge is needed on that point.

**Replacement narration, similar length:**

> Keep the slopes gentle. Once it's hollow, walls leaning more than about forty-five degrees from upright may need supports, including inside the neck.

**Replacement visual direction:**

> Cut to the hollow vase from THIN WALLS, labeled “AFTER HOLLOWING.” Run Print check and show the relevant interior surface if it's flagged.

Use a view into the opening or a section view if needed. Any angle graphic must measure from a vertical reference to the local wall slope. Do not draw the support warning on the solid model's upward-facing outer neck. If the recorded model produces no warning, do not fabricate one.

**Sources:** [Layerling: Finding overhangs and Checking the print](https://layerling.com/guide/printing.html); [Layerling: Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html); [Raise3D: Maximum overhang angle and printing conditions](https://www.raise3d.com/academy/print-support-how-to-set-them-up-in-ideamaker/); [Raise3D: Angle measured from vertical](https://www.raise3d.com/academy/when-and-how-to-use-3d-printed-support-structures/).

**Companion consistency:** The same neck warning and pre-hollowing check appear in the companion's REVOLVE section. That repetition does not resolve the Short's demonstration mismatch. Its later THIN WALLS section supplies the appropriate hollow model; no changes to the published companion are requested here.

### 2. State that the first result is solid

**Script:** HOW: “The 3D preview shows the whole vase as you draw.” CLOSE: “The full video shows two ways to give it thin walls.” HOOK visual: “Finished green vase (REVOLVE clip end).”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**, grounded in the specified closed profile and the companion's explicit explanation. Evidence type: supplied scripts and official hollowing documentation.

**Why:** The steps create a filled body with a closed top, not an open vessel. The ending hints at a later wall operation, but a beginner could read “give it thin walls” as merely reducing existing walls. The companion removes this ambiguity explicitly: “Right now that vase is solid all the way through.” Preserve that distinction in the Short's handoff.

**Replacement CLOSE, about the same length:**

> It's solid for now. The full video shows two ways to hollow it. Like, share and subscribe.

**Visual adjustment:** Keep the REVOLVE-end body visibly capped. If the hook instead uses an open vase from later footage, mark that as the eventual result rather than the immediate output of closing the profile.

**Sources:** [Layerling: Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html); local [companion.md](companion.md), THIN WALLS opening and its two method descriptions. The companion is supplied evidence, not a web source or an independently verified published video.

## 3. Claims that check out

All rows labeled OBSERVED FACT describe source evidence, not personal observation of the app.

| Claim or visual | Label and result | Evidence |
|---|---|---|
| HOOK: draw half to obtain the whole vase shape | OBSERVED FACT: valid for the demonstrated revolved form. It does not mean rotating only half a turn. | [Official sketch documentation](https://layerling.com/guide/sketches.html), Revolving |
| “Open Sketch and choose Revolve sketch” | OBSERVED FACT: both names and the navigation match. | [Official sketch documentation](https://layerling.com/guide/sketches.html), Starting a sketch |
| Central axis, profile on its left, lengthwise half-view analogy | OBSERVED FACT: matches the documented half-cross-section arrangement. | [Official sketch documentation](https://layerling.com/guide/sketches.html), Revolving |
| Line along the ground, Smooth Curve for the side, Line back to close | OBSERVED FACT: tools can continue one chain; the ground reference and closure are documented. Waist, belly and neck are chosen geometry, not guaranteed dimensions. | [Official sketch documentation](https://layerling.com/guide/sketches.html), Drawing and Revolving |
| Live 3D preview, plus HOW's line/curve/preview visual | OBSERVED FACT: the preview is documented. Exact footage remains uninspected. | [Official sketch documentation](https://layerling.com/guide/sketches.html), Revolving |
| “Finish revolve” and “Print check” | OBSERVED FACT: correct command names; the latter includes overhang checks. | [Sketch guide](https://layerling.com/guide/sketches.html); [Printing guide](https://layerling.com/guide/printing.html) |
| About 45° from upright “may need supports” | OBSERVED FACT: defensible FDM guidance, not a universal failure boundary. Finding 1 addresses which surface is being checked. | [Raise3D documentation](https://www.raise3d.com/academy/when-and-how-to-use-3d-printed-support-structures/); [Prusa manufacturer documentation](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135?product=core-one) |
| Full video shows two ways to make thin walls | OBSERVED FACT: THIN WALLS includes Hollow and an open sketch built with Stroke. The promise is fulfilled in the supplied text. | Local [companion.md](companion.md), THIN WALLS |

**INTERPRETATION, script comparison:** The Short and companion agree on the profile side, tool names, shape sequence and 45° reference. No numerical contradiction appears. The hook's green color and the end card's actual destination cannot be checked from text. “Like, share and subscribe” is a call to action, not a factual claim. The title and “DRAW HALF” cover text agree with the demonstrated modeling idea.

**INTERPRETATION, scope and safety:** No additional unsupported universal or misleading product comparison needs flagging. No unsafe action is instructed. No temperatures appear, so Fahrenheit-first formatting requires no changes. Thin-wall creation is already promised in the companion; a longer hollowing tutorial or unrelated safety warnings are unnecessary in this Short.

## 4. Calculations rechecked

**CALCULATION: Angle reference.** Let θ be the local wall angle from upright and α the acute angle from the horizontal build plate. Then α = 90° − θ. At the stated threshold, α = 90° − 45° = 45°. For θ > 45°, α < 45°. The two references happen to give the same number at 45°, but the inequality reverses. PrusaSlicer's support threshold explicitly uses the horizontal plane: [official Support material documentation](https://help.prusa3d.com/article/support-material_1698).

**CALCULATION: Geometric slope.** For a locally straight profile segment, |radial change| / vertical rise = tan(θ). At 45°, tan(45°) = 1, so radial change equals vertical rise. I independently evaluated the tangent numerically. This geometric ratio does not calculate print success: no layer height, extrusion width, material or printer configuration is supplied.

**CALCULATION: Meaning of “half.”** A full revolution is 2 × 180° = 360°. The drawing is half of an axial cross-section; the resulting round body uses a full turn. The Short states no revolution angle, so this is a consistency check, not a requested numerical correction.

There are no other arithmetic claims, dimensions, unit conversions or temperature conversions in the Short. The companion's unrelated dimensions were not recalculated because it is outside the requested fact-check scope.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT status: UNVERIFIABLE for this exact recording.** No footage, project or screenshots were supplied. The finished green body, actual button labels in the recorded build, curve continuity, closure and preview updates need inspection. Current documentation supports the workflow but does not independently authenticate the specified 1.191.0 recording.
- **HYPOTHESIS: UNVERIFIABLE print outcome.** The final hollow neck may require supports. Establishing its actual behavior needs the final geometry, chosen settings and a physical print. A CAD warning identifies geometry at a selected threshold; it does not measure the printer's successful overhang limit. [Layerling documentation](https://layerling.com/guide/printing.html), [Prusa documentation](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135?product=core-one).
- **OBSERVED FACT status: UNVERIFIABLE asset details.** The end card's working link and the published video's actual edit were not supplied. The two-method promise is verified against companion.md only, as requested; I did not search for the full video.

No slicer, printer, CAD experiment or physical test was run for this review.
