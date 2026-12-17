# Fact-check: Clip Two Stacked Boxes Together

## 1. Overall verdict

The Short's core latch explanation agrees with Layerling's official documentation, and its instructions and 24 mm spacing match the supplied companion. Two points should be tightened: lifting is presented as a demonstrated result, and the promised clean overhang view is broader than the evidence establishes. There are **0 MUST FIX, 2 SHOULD FIX and 0 OPTIONAL findings**; the remaining uncertainty concerns the actual model, footage and printed performance.

Scope: reviewed every narration sentence and visual direction in script.md, excluding setup headers. Compared companion.md only for coverage and consistency, without independently fact-checking it or searching for the published video. Sources below are official documentation accessed on December 9, 2026; no source code, studies, forums or issue reports were used. Documentation establishes intended behavior, not successful reproduction of this particular build.

## 2. Findings ordered by severity

### 1. Lifting performance needs evidence or a short qualification

**Script:** HOOK: “Two clips link these stacked boxes, so the bottom one comes along when you lift.” Visual: stacked boxes with both side clips closed.

**Grade: SHOULD FIX. Label: HYPOTHESIS** for this particular printed stack's lifting performance; **INTERPRETATION** for the resulting safety concern.

**Why:** A closed CAD assembly establishes the intended connection, but does not establish retention under load. The supplied material contains no physical lifting test, load, material specification for the tested clips, or measured retention. Prusa's manufacturer documentation confirms that fit depends on printing conditions, that strength depends on orientation, and that designs require test prints. This does not prove these clips fail; it leaves the promised lifting result **UNVERIFIABLE** from the supplied evidence. The companion's CHECK AND PRINT chapter also tells viewers to carry heavy contents from underneath until they know how well the clips hold. Omitting that condition makes the Short more confident than its companion.

**Replacement narration, replacing the whole hook:** “Two clips link these stacked boxes. Test their grip before lifting. But there's one catch with the pins.”

**Visual adjustment:** Keep the closed-stack shot. If showing a lift, use a real tested print and state its load; support heavy contents underneath until tested.

**Source:** [Prusa: Modeling with 3D printing in mind](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), especially Tolerances, Iterations of your design, and Orientation on the print bed. Evidence: **manufacturer documentation**. Local comparison: companion.md, CHECK AND PRINT @8:20.

### 2. Scope the overhang result to the repaired pin supports

**Script:** THE CATCH visual: “Overhang shown red on the upper pin. … Overhang view now clean.”

**Grade: SHOULD FIX. Label: INTERPRETATION**, based on **OBSERVED FACT** from official documentation.

**Why:** The repair addresses the inverted upper supports. It does not establish that the entire assembled stack has no highlighted faces. Layerling's overhang display depends on orientation and the selected angle threshold; even faces inside another body may remain hatched. A clean display also does not measure printed strength or snap fit. The separate clips print on their sides, so the assembled position is not their printing position. The whole-scene “clean” result is **UNVERIFIABLE** without inspecting the actual model and settings, rather than demonstrably false.

**Replacement visual direction:** “Zoom in on the repaired upper supports. Keep the same overhang threshold. Show the actual result.”

**Replacement on-screen label:** “UPPER SUPPORTS REORIENTED”

Keep the narration unchanged. If the shot is meant to establish print readiness, show the boxes upright and the separate clips on their sides. That also matches the companion's CHECK AND PRINT chapter.

**Sources:** [Layerling: Preparing for 3D printing](https://layerling.com/guide/printing.html), Finding overhangs; [Layerling: Breaking edges and hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html), latch clip printing orientation. Evidence: **official documentation**.

## 3. Claims that check out

| Script claim or visual | Label and assessment | Evidence |
| --- | --- | --- |
| HOOK: two side clips; “SIDE CLIPS” labels | **OBSERVED FACT:** the companion specifies left and right clips. The labels describe their function correctly. Actual footage remains unseen. | Supplied companion.md, THE SIDE CLIPS @7:10; local script evidence only. |
| HOW: shape called Latch; “Pins and clip”; “Pin spacing” | **OBSERVED FACT:** these names are documented. “Pins and clip” is the Part choice. | [Official Latch documentation](https://layerling.com/guide/threads-and-mechanics.html). |
| HOW: seam between the pins | **OBSERVED FACT:** documented placement puts one pin on each mating part. | [Official Latch documentation](https://layerling.com/guide/threads-and-mechanics.html). |
| HOW: “I set Pin spacing to twenty-four millimeters”; visual “24” | **OBSERVED FACT:** matches the companion's value and the later “24 mm” label. This verifies script consistency, not the recorded setting. | Supplied companion.md, THE SIDE CLIPS @7:10. |
| THE CATCH: upper pin intended for an upside-down lid | **OBSERVED FACT:** the guide explicitly describes inverted upper cheeks. “Hang in the air” is reasonable shorthand for the unsupported underside during upright printing. | [Official Latch documentation](https://layerling.com/guide/threads-and-mechanics.html). |
| THE CATCH: Separate Parts, delete upper pin, copy lower pin, move up 24 mm | **OBSERVED FACT:** separation into pins and clip is documented. **INTERPRETATION:** replacing the inverted part with a translated lower copy supplies the intended orientation. The companion uses the same method. | [Official Latch documentation](https://layerling.com/guide/threads-and-mechanics.html); companion.md, THE SIDE CLIPS @7:10. |
| THE CATCH: group each pin with its box | **OBSERVED FACT:** grouping pins with their respective parts is documented. The clip remains separate. | [Official Latch documentation](https://layerling.com/guide/threads-and-mechanics.html). |
| CLOSE: clips swing down and click over lower pins | **OBSERVED FACT:** documented latch operation pivots on the upper pin and snaps onto the lower one. The proposed animation depicts that mechanism correctly; physical success remains untested. | [Official lid-latch documentation](https://layerling.com/guide/edges-and-hollowing.html); companion.md, CHECK AND PRINT @8:20. |
| CLOSE: full build on the channel; matching end card | **OBSERVED FACT:** the supplied companion covers the boxes, lid, side clips, pin repair and print preparation. Publication status is accepted from the user's instruction. | Supplied companion.md, THE FIRST BOX through CHECK AND PRINT. No web search for the companion. |

**INTERPRETATION:** No contradictory dimensions, false product categories, incorrect setting names, unsupported frequency claims, or angle-reference conflicts were found in the Short. There are no temperatures, so Fahrenheit-first formatting is not applicable. The companion's upright stacking lid does not contradict the Short's explanation of the standalone Latch shape's inverted upper supports: those are different configurations.

## 4. Calculations rechecked

**CALCULATION: vertical displacement.** Let the lower pin's axis be at height z. Copying it upward by 24 mm places the new axis at z + 24 mm. Separation = (z + 24 mm) − z = **24 mm**. With an arbitrary zero reference: 0 + 24 = 24; 24 − 0 = 24 mm. This agrees with the stated spacing and visual label. It is a relative move, not an instruction to set the copy's absolute Elevation to 24 mm.

**CALCULATION: component count.** Two side latches × two pins each = **four pin assemblies**, plus two clips. This agrees with one latch on each side in the companion; repeat the demonstrated repair for both sides.

**INTERPRETATION:** The seam must lie between the two axes, but the script does not require it to bisect their spacing. Pin spacing alone cannot establish clearance between the supports, clip and box rims. There are no other calculations, conversions or numerical performance claims in the Short.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** the printed clips retain the lower box during lifting. A physical test must identify the contents/load and print conditions. One successful lift establishes that instance, not a general load rating or long-term durability.
- **HYPOTHESIS — UNVERIFIABLE:** the modified pins and clips print successfully, snap together, swing freely and withstand repeated use. CAD animation cannot demonstrate material flexibility or retention. [Prusa's documentation](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) supports testing fit and geometry through physical iterations.
- **INTERPRETATION — UNVERIFIABLE from the supplied files:** the actual model uses 24 mm spacing, the copy moves by precisely that amount, both pin supports join their walls, and the overhang display changes as described. A model inspection or genuine screen recording can verify these without a physical print; the text alone cannot.

No slicer, printer, CAD model or physical experiment was run for this review. The supplied visual lines were assessed as production instructions, not as footage already observed.
