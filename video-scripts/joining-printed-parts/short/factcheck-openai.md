# Fact-check: Too Big for Your Printer? Dovetail It

## 1. Overall verdict

The Short's dovetail explanation and numerical defaults are broadly supported, and its promise of eight additional joining methods matches companion.md. Fix the incomplete cutting workflow, and distinguish geometric interlocking from tighter fit, guaranteed printability, and proof that the organizer cannot fit uncut. The review finds **1 MUST FIX, 4 SHOULD FIX, and 1 OPTIONAL** issue; actual dimensions, printed fit, and successful support-free printing remain unverified.

Scope: All narration and visual directions in script.md were reviewed on December 8, 2026. Setup headers were excluded. Companion.md was checked only for coverage and consistency, without searching for the published video or fact-checking its other claims. Evidence below is official documentation unless otherwise identified; no forum or issue report is used as proof. No slicer, printer, experiment, or live Layerling workflow was run.

## 2. Findings ordered by severity

### 1. The stated steps do not complete the required cut

**Quote:** “Two clicks fix that.” / “In Layerling, select the part, click Split, and set Connectors to Dovetail.”

**Grade: MUST FIX. Label: OBSERVED FACT; INTERPRETATION. Evidence: official documentation.**

Layerling initially uses a horizontal cutting plane; applying the operation requires Split model or Enter. For an organizer lying lengthwise on the bed, a horizontal cut leaves its length unchanged. The Short omits both the necessary plane orientation and the commit step. Its exact click count is unsupported, even before arranging or printing the pieces. The companion includes a commit step in DOWEL PINS and refers back to that workflow in DOVETAIL, so the standalone Short loses necessary context.

**Replacement:** “A quick split fixes that.” Then: “Select it and click Split. Cut across its length, choose Dovetail under Connectors, then click Split model.”

**Visual correction:** Show the plane crossing the long dimension near the middle, then the commit action and resulting separate pieces. Do not end the instructions on a preview.

Source: [Layerling, Splitting](https://layerling.com/guide/solids-and-holes.html).

### 2. A wider dovetail is not automatically a tighter-fitting joint

**Quote:** “A bigger angle makes a wider top, and it holds tighter.”

**Grade: SHOULD FIX. Label: CALCULATION; INTERPRETATION; HYPOTHESIS for improved physical holding performance. Evidence: official documentation, not a comparative strength study.**

The wider-top statement is correct at fixed width and depth. Layerling's guide itself describes a firmer hold, so the script has documentary support. However, “tighter” can mean less looseness, harder sliding, or greater failure load, which are different outcomes. The guide does not provide a controlled comparison establishing those outcomes for this print. Prusa documents fit dependence on geometry, orientation, calibration, settings, and material. Improved measured holding performance for this organizer is **UNVERIFIABLE** from the supplied material.

**Replacement:** “A bigger angle makes a wider top. Check the fit before printing.”

**Visual correction:** A changing outline can demonstrate widening. It cannot demonstrate increased holding force or reduced play.

Sources: [Layerling, dovetail settings](https://layerling.com/guide/solids-and-holes.html); [Prusa, Tolerances and design iteration](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

Companion consistency: The published script repeats the same wording. This is a shared ambiguity, not a contradiction introduced by the Short.

### 3. Automatic direction does not certify the entire print

**Quote:** “Leave Automatic direction on, and both halves print flat on their bottoms with no supports.”

**Grade: SHOULD FIX. Label: OBSERVED FACT; INTERPRETATION. Evidence: official documentation.**

Automatic direction aligns tongues vertically on upright cuts. It is not a whole-model printability certificate. Layerling separately provides orientation and overhang checks. Without the model, slicer preview, or print footage, support-free success for both complete halves is **UNVERIFIABLE**. The sentence can be valid for the demonstrated organizer, but the current causal wording makes a broader promise than the setting establishes.

**Replacement:** “Leave Automatic direction on for this upright cut. Check both halves in your slicer before printing.”

**Visual correction:** Show the actual bottom-down arrangement and inspect both halves for overhangs. An animation of parts sitting on a plate establishes placement, not print success.

Sources: [Layerling, dovetail direction](https://layerling.com/guide/solids-and-holes.html); [Layerling, Laying the part right and Finding overhangs](https://layerling.com/guide/printing.html).

Companion consistency: The full script makes the same support-free claim and adds a solid-face warning. Its description alone does not verify the Short's proposed demonstration.

### 4. Length versus bed width establishes overhang in one orientation

**Quote:** “This organizer is three hundred millimeters long. My printer bed is two fifty-six.” / HOOK visual: organizer hanging over both ends.

**Grade: SHOULD FIX. Label: CALCULATION; INTERPRETATION. Evidence: supplied script plus manufacturer documentation for an example bed size.**

The comparison correctly explains the illustrated axis-aligned overhang. It does not establish that splitting is necessary in every orientation: a sufficiently narrow 300 mm part can fit diagonally on a 256 × 256 mm square. The organizer's width, height, and actual printer are unspecified. The 256 mm size is plausible, for example for a P1S, but that does not identify the narrator's machine. Both personal measurements remain **UNVERIFIABLE** without the model and printer evidence.

**Replacement:** “This organizer is three hundred millimeters long. It overhangs my two fifty-six millimeter bed this way.”

**Visual correction:** Keep the overhang shot and labels, but make the chosen orientation clear. If the intended claim is that no orientation fits, demonstrate that separately.

Source: [Bambu Lab P1S official specifications, build volume](https://cdn1.bambulab.com/documentation/quick-start-59b0cefdc0fc4/P1S/English%20version-Quick%20Start%20Guide%20for%20P1S.pdf). Geometry is independently calculated in section 4. The companion uses the same dimensions, so there is no numerical mismatch.

### 5. The Short omits the practical fit check

**Section:** SETTINGS and the closing assembly demonstration.

**Grade: SHOULD FIX. Label: OBSERVED FACT; INTERPRETATION. Evidence: official documentation.**

The companion introduces clearance and Layerling's fit test; the Short gives only the joint's shape settings. Layerling's FAQ confirms that its fit-test result supplies a starting clearance for dovetails. Prusa recommends test prints and adjustment rather than assuming nominal geometry guarantees assembly. This omission matters because the Short presents a reproducible solution for viewers printing their own parts.

**Replacement/insertion:** “Check the fit before printing.” This is already included in finding 2's replacement; do not add it twice.

**Visual correction:** Add “TEST THE FIT FIRST” during SETTINGS. A small sample of the actual joint is more directly relevant than merely showing the halves overlap in CAD.

Sources: [Layerling FAQ, parts fitting together](https://layerling.com/guide/faq.html); [Prusa, Tolerances and Iterations of your design](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 6. Clarify the dimension references on the numbers card

**Quote:** “It starts at six millimeters wide, four deep, and a fifteen degree flank angle.” / “WIDTH 6 mm · DEPTH 4 mm · ANGLE 15°”.

**Grade: OPTIONAL. Label: OBSERVED FACT; INTERPRETATION. Evidence: official documentation.**

The values are correct defaults. Width means the tongue's root; depth means projection; flank angle is measured from the cut-face normal. The abbreviated card is not numerically wrong, but could put the 6 mm dimension on the wider tip or measure 15° from the wrong reference. “Top” means the trapezoid's wide end, not necessarily the highest point in the printing orientation.

**Replacement:** “It starts six millimeters wide at the base, four deep, with a fifteen degree flank angle.”

**Visual correction:** Label “BASE WIDTH 6 mm”; place the depth arrow normal to the cut; draw the angle against that same reference. Retain the spoken defaults only when the recorded fields match them.

Source: [Layerling, dovetail dimensions](https://layerling.com/guide/solids-and-holes.html).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| Layerling; Split; Connectors; Dovetail; Automatic direction | **OBSERVED FACT:** names match the documentation. Workflow omissions are finding 1. | [Official Layerling documentation](https://layerling.com/guide/solids-and-holes.html) |
| Widening tongue, matching groove, slide arrows | **OBSERVED FACT:** documented geometry and preview behavior. | [Official Layerling documentation](https://layerling.com/guide/solids-and-holes.html) |
| “You can't pull the halves straight apart”; they can slide back out | **OBSERVED FACT / INTERPRETATION:** correct geometric description across the cut versus along the tongue, not an unlimited strength claim. The nearby slide-back explanation makes “lock” acceptable. | [Official Layerling documentation](https://layerling.com/guide/solids-and-holes.html) |
| 6 mm, 4 mm, 15° in narration and graphic | **OBSERVED FACT:** matching defaults; no discrepancy with companion DOVETAIL. | [Official Layerling documentation](https://layerling.com/guide/solids-and-holes.html); supplied companion.md |
| Add glue to prevent unwanted separation | **OBSERVED FACT / INTERPRETATION:** suitable adhesive can bond printed parts. A single drop's adequacy for this specimen is not demonstrated. | [Prusa manufacturer's guide with reported adhesive tests](https://blog.prusa3d.com/the-great-guide-to-gluing-and-assembling-3d-prints_44908/) |
| “The full video has eight more ways” | **OBSERVED FACT; CALCULATION:** eight other chapters cover dowels, lip, magnets, inserts, screw and nut, threads, snap-fit, and Hirth joint. | Supplied companion.md, original local script evidence; 9 − 1 = 8. No web search for the video. |
| Hook labels; final slide-together shot; full-video end card | **INTERPRETATION:** planned visuals agree with their narration. Dimensions and actual assembly need evidence; footage and the destination link were not supplied. | Supplied script.md and companion.md; limitations below. |

**Safety review — INTERPRETATION:** No explicit unsafe procedure is prescribed in the Short. The glue instruction is reasonable; if filmed, use a suitable product according to its label. Prusa's manufacturer-authored article notes ventilation and skin-contact concerns. That article is a practical guide with reported tests, not a formal safety standard or independent peer-reviewed study. No extra spoken safety finding is warranted from the generic drop-of-glue instruction alone. [Source](https://blog.prusa3d.com/the-great-guide-to-gluing-and-assembling-3d-prints_44908/).

**Temperature check — OBSERVED FACT, supplied text:** The Short contains no temperatures, so Fahrenheit-first formatting is not applicable. Temperatures elsewhere in companion.md fall outside this review.

## 4. Calculations rechecked

All items below are **CALCULATION**, independently recomputed. These are checks of the supplied numbers and ideal geometry, not measurements of a physical print.

| Check | Arithmetic | Conclusion |
|---|---|---|
| Axis-aligned overrun | 300 − 256 = **44 mm**; centered overhang = 44 ÷ 2 = **22 mm per end** | HOOK visual is consistent if centered and parallel to a bed edge. |
| Center cut | 300 ÷ 2 = **150 mm**; tongue-bearing envelope along that axis can be 150 + 4 = **154 mm** | Each half is shorter than 256 mm on that axis. Other dimensions, positioning, and print margins remain unchecked. Do not label both complete envelopes “150 mm” without accounting for the tongue. |
| Square bed diagonal | √(256² + 256²) = √131,072 = **362.04 mm** | A 300 mm length alone does not prove non-fit. The diagonal is not the maximum length of an arbitrary-width object. |
| Explicit diagonal counterexample | A hypothetical 300 × 50 mm rectangle at 45° spans (300 + 50) ÷ √2 = **247.49 mm** in each bed axis | It fits an ideal 256 mm square before margins. This is an example, not the organizer's measured width. |
| Width limit at 45° | (300 + W) ÷ √2 ≤ 256, hence W ≤ 256√2 − 300 = **62.04 mm** | Sufficient geometric condition for that orientation, not proof about all orientations or the real machine. |
| Dovetail top width | With root width b = 6, projection d = 4, and flank angle α = 15°: b + 2d tan α = 6 + 8 × 0.267949 = **8.144 mm** | Ideal unchamfered cross-section. The 6 mm label belongs at the root. |
| Larger angle example | At 30°: 6 + 8 × 0.577350 = **10.619 mm** | Wider top established; holding force and friction are not calculated by this equation. |
| Angle reference | 90° − 15° = **75°** | The acute flank angle to the cut-face line is 75°, when the flank is 15° from its normal. |
| Additional methods | 9 total − 1 dovetail = **8** | Closing promise matches the companion chapters. |

Inputs: supplied script.md and companion.md; the [Layerling dimension definitions](https://layerling.com/guide/solids-and-holes.html); [Bambu's example square build-volume specification](https://cdn1.bambulab.com/documentation/quick-start-59b0cefdc0fc4/P1S/English%20version-Quick%20Start%20Guide%20for%20P1S.pdf). The Short gives no explicit arithmetic beyond these implied relationships.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT about the evidence gap; status UNVERIFIABLE:** The organizer's actual dimensions and the narrator's printer. Show model dimensions and the selected printer, plus measurements if claiming physical rather than nominal sizes.
- **INTERPRETATION; status UNVERIFIABLE:** Whether this organizer fits uncut in another orientation, whether sufficient material exists around the joint, and whether the resulting halves fit the usable print area. Supply the actual geometry and slicer layout. The companion's solid-face warning is relevant context, but not proof about an unseen model.
- **INTERPRETATION; status UNVERIFIABLE:** The saved settings and generated geometry in the recording. Documentation verifies intended behavior, not the specific session, displayed values, or successful execution.
- **HYPOTHESIS; status UNVERIFIABLE:** Successful printing with no supports and successful assembly. A CAD animation can show intended motion; real printed halves are needed to show this specimen actually fits. A slicer preview helps assess support needs but is not a completed print.
- **HYPOTHESIS; status UNVERIFIABLE:** Increased holding force at larger flank angles. A useful comparison must define the outcome, separate sliding force from cross-cut failure load, control other variables, and test multiple specimens. Simply sliding one pair together does not measure strength or establish an angle trend.
- **HYPOTHESIS; status UNVERIFIABLE:** Whether one drop of the chosen glue prevents unwanted sliding for the intended use. That depends on the actual adhesive, preparation, cure, specimen, and load. No adhesive or load test was performed here.

These limitations are not additional graded findings. The companion coverage is verified from its supplied text; the end-card link and actual published footage were not checked.
