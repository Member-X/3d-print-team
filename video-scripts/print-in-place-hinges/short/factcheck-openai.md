# Fact-check: Why Print-in-Place Joints Don't Weld Shut

## 1. Overall verdict

The Short has a sound core explanation, but its claims about almost instant cooling and guaranteed empty gaps need correction. Six findings follow: **2 MUST FIX, 4 SHOULD FIX, 0 OPTIONAL**. The companion script contains all three promised builds, and the Short largely agrees with it, although the clearance graphic needs the measurement direction explained in the companion.

Scope: All narration and visual directions in script.md were reviewed; setup headers were excluded. Companion.md was used only to check coverage and consistency, not independently fact-checked. Web sources were consulted on November 16, 2026; evidence below is official documentation unless stated otherwise. No slicer, printer, thermal experiment or physical joint test was run. Source-code retrieval was unsuccessful, so no implementation claim is presented as source-code verified. Reader comments on documentation pages were not used as evidence.

## 2. Findings ordered by severity

### 1. Cooling is not an almost instantaneous, one-time safeguard

**Quote, THE MOMENT:** “Each line of hot filament sets almost as soon as it's laid down, so the gap only has to survive that moment.”

**Grade: MUST FIX. Label: INTERPRETATION, based on OBSERVED FACT from manufacturer documentation.**

Prusa explains that insufficiently cooled layers can be distorted by subsequent deposition. Its slicer adjusts fan speed and slows short layers to allow cooling. This supports cooling as part of the explanation, but not the claimed universal timescale. The gap must remain open as the joint is built, not merely survive one moment. The actual setting time for this model is **UNVERIFIABLE** from the supplied scripts.

**Replacement:** “Third, cooling. Each line needs time to firm up before the next layer arrives. Good cooling helps the plastic hold its shape beside the gap.”

**Visual correction:** Keep the orange-to-solid animation as a schematic. Show cooling over time and successive layers; do not suggest a measured, instantaneous transition.

**Companion consistency:** The same assertion appears in PAYOFF. Its presence there does not independently substantiate the Short's claim; no change to the published companion is requested here.

**Source:** [Prusa, Cooling](https://help.prusa3d.com/article/cooling_127569), opening explanation and cooling thresholds. Evidence: manufacturer documentation, not a measured cooling study of these joints.

### 2. Supports off does not guarantee an empty gap

**Quote, THE MOMENT:** “Print it flat with supports off, and nothing fills it in.” Visual: “SUPPORTS OFF” check.

**Grade: MUST FIX. Label: INTERPRETATION, based on OBSERVED FACT from manufacturer documentation.**

Turning supports off removes one source of unwanted material. It does not prevent first-layer spreading or stringing, which the Short itself acknowledges immediately afterward. Prusa documents first-layer widening and brims as separate first-layer additions. A brim can connect adjacent link bases, depending on its settings. The Short drops the companion's brim warning and turns a useful instruction into a guarantee.

**Replacement:** “Print these links flat, with supports and brim off. Check the sliced gaps before printing.”

**Visual correction:** Use “SUPPORTS + BRIM OFF” and “CHECK GAPS.” Show a first-layer preview without connections between links. This preview can reveal planned extrusion, but cannot guarantee the physical gap will survive printing.

**Companion consistency:** TRICK 3 and PRINT TIPS both specify supports and brim off. TRICK 3 also warns about elephant's foot. The replacement preserves that guidance without repeating the companion's broader payoff guarantee.

**Sources:** [Prusa, Elephant foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487); [Prusa, Skirt and Brim](https://help.prusa3d.com/article/skirt-and-brim_133969); [Prusa, Stringing and oozing](https://help.prusa3d.com/article/stringing-and-oozing_1805). Evidence: manufacturer documentation. The application to these neighboring link bases is an inference.

### 3. “Never touch” confuses designed separation with a guaranteed printed result

**Quote, THE GAP:** “First, the two parts never touch.”

**Grade: SHOULD FIX. Label: INTERPRETATION, based on OBSERVED FACT from documentation.**

The model contains clearance between bodies; that does not establish that every actual extrusion remains separate. The later strands crossing the gap already qualify this absolute. Layerling recommends a small joint test to establish whether a clearance works on the user's printer. Describe the design intent plainly, without guaranteeing the outcome or implying that moving joint surfaces can never contact.

**Replacement:** “First, the parts are designed with space between them.”

**Visual correction:** The highlighted air gap is appropriate as a CAD illustration. Keep it distinct from any claimed physical result.

**Companion consistency:** TRICK 1 explicitly says that too little clearance can fuse the parts. The revised sentence fits that explanation.

**Source:** [Layerling, Threads, gears and other parts, Flexi joints](https://layerling.com/guide/threads-and-mechanics.html). Evidence: developer documentation, not independent print testing.

### 4. Specify how the 0.4 mm clearance is measured

**Quotes, THE GAP:** “Layerling's flexi joints start at zero point four.” Visual: “Knuckle cross-section diagram; the gap ring glows; ‘0.4 MM EACH SIDE’.”

**Grade: SHOULD FIX. Label: INTERPRETATION and CALCULATION.**

The default value is supported by Layerling's printing guide. However, the proposed label does not establish whether the dimension runs horizontally or perpendicular to the sloping faces. The companion's SEE THE JOINT explicitly says the clearance is across the sloped faces, not straight out sideways. Its setup notes give radial clearance as clearance × √2. A horizontal 0.4 mm dimension would therefore conflict with the companion's stated geometry. No finished graphic was supplied, so an actual incorrectly oriented arrow has not been observed.

**Replacement:** “Layerling starts at zero point four, measured across the sloping faces.”

**Visual correction:** Label “0.4 MM ACROSS SLOPING FACES,” with dimension arrows perpendicular to those faces. Do not use a horizontal 0.4 mm radial arrow. See the independent arithmetic below.

**Sources:** [Layerling, Preparing for 3D printing](https://layerling.com/guide/printing.html), Your printer's play, confirms the 0.4 mm default. Evidence: developer documentation. Measurement-direction evidence: supplied companion.md, SEE THE JOINT and setup notes, which are script documentation, not independently inspected source code. No public source confirming the exact normal-offset implementation was successfully retrieved; that implementation remains **UNVERIFIABLE in this review**.

### 5. The cone shape helps prevent sagging; it does not eliminate it

**Quote, THE SHAPE:** “Each layer mostly rests on the one below, so nothing droops into the gap.”

**Grade: SHOULD FIX. Label: INTERPRETATION and CALCULATION, informed by manufacturer documentation.**

A 45° slope provides layer overlap, but “mostly” depends on layer height and extrusion width. The angle alone does not establish the supported fraction. Nor does overlap guarantee zero droop: Prusa's overhang guidance explicitly depends on nozzle and settings. The Short does not specify those parameters.

**Replacement:** “Each layer overlaps the one below, which helps keep the plastic out of the gap.”

**Visual correction:** Keep the layer buildup and 45° marker. Draw the angle from a clearly marked vertical line, matching “from straight up.” Show partial overlap, not complete support beneath every extrusion.

**Companion consistency:** TRICK 2 uses the same vertical reference and acknowledges that overhang performance depends on printer and cooling. The Short's double-cone description and retained middle agree with it.

**Sources:** [Prusa, Modeling with 3D printing in mind](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), Overhangs and support material; [Prusa, Cooling](https://help.prusa3d.com/article/cooling_127569). Evidence: manufacturer documentation. The overlap arithmetic below is an idealized geometric calculation, not a print measurement.

### 6. Gentle freeing is reasonable, but the resistance is not necessarily just strands

**Quote, FREE IT:** “That's why you bend each joint gently at first. You're snapping strands, not breaking the joint.”

**Grade: SHOULD FIX. Label: INTERPRETATION, based on OBSERVED FACT from documentation.**

Stringing can produce thin connections, but it does not identify the cause of every stuck joint. First-layer interference is another documented possibility. The narration cannot promise that bending only breaks strands. Add the companion's cooldown condition and a short stopping condition, particularly after telling viewers the plastic sets almost immediately.

**Replacement for FREE IT:** “Thin strands can cross the gap. Once it's cool, gently work each joint to break light strands. If it won't move, don't force it.”

**Visual correction:** Show light strand breakage as an example, with “LET COOL” and “DON'T FORCE IT.” Avoid showing vigorous bending or tools prying a fused joint.

**Companion consistency:** TRICK 3 already tells viewers to cool the print, work gently, and avoid forcing a stuck joint with tools. This is a safety-relevant omission, not a claim that the Short explicitly instructs knife use.

**Sources:** [Prusa, Stringing and oozing](https://help.prusa3d.com/article/stringing-and-oozing_1805); [Prusa, Elephant foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487); [Prusa, Flexible steel sheets, Removing prints](https://help.prusa3d.com/article/flexible-steel-sheets-guidepost_2195). Evidence: manufacturer documentation. The last source advises cooling before removal from its steel sheets; it is not a joint-strength test.

## 3. Claims that check out

| Script section and claim | Assessment and evidence |
| --- | --- |
| HOOK: a filament printer builds layers, and a joint can be printed already assembled | **OBSERVED FACT, documentation.** Supported for the filament-printing context established by the Short. [Prusa modeling guide](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) and [Layerling Flexi joints guide](https://layerling.com/guide/threads-and-mechanics.html). “Already moves” is a hook, not evidence that the depicted CAD fish has been printed. |
| THE GAP: clearance is on the scale of a few tenths of a millimeter | **OBSERVED FACT, documentation.** Reasonable design guidance, not a measured prevalence statistic or universal optimum. Layerling gives 0.2–0.4 mm general fitting guidance; its print-in-place default is 0.4 mm. [Layerling printing guide](https://layerling.com/guide/printing.html). No extra hedge is needed on the scale itself. |
| THE SHAPE: a wider-middle upright knuckle, 45° slopes and a wrapping socket retain the joint | **OBSERVED FACT, developer documentation.** The documented geometry supports this explanation of the sideways flexi joint. [Layerling Flexi joints guide](https://layerling.com/guide/threads-and-mechanics.html). Blocked arrows illustrate geometric retention, not tested pullout strength. |
| THE MOMENT: these links are intended to print flat without supports | **OBSERVED FACT, developer documentation.** Correct for the described design and orientation. [Layerling Flexi joints guide](https://layerling.com/guide/threads-and-mechanics.html). The guarantee following this instruction is finding 2. |
| FREE IT: thin strands can cross spaces between printed parts | **OBSERVED FACT, manufacturer documentation.** Stringing is a documented extrusion defect. [Prusa stringing guide](https://help.prusa3d.com/article/stringing-and-oozing_1805). The particular illustrated strands remain hypothetical. |
| CLOSE: Layerling is free and runs in a browser | **OBSERVED FACT, developer documentation.** Explicitly stated on [Layerling's support page](https://layerling.com/support.html?lang=en). Checked as a current product claim. |
| CLOSE: the full video builds a flexi fish, folding keychain and cone hinge | **OBSERVED FACT, supplied script documentation only.** companion.md contains DRAW THE FISH, FLEXI JOINTS, MAKE LINKS, FOLDING KEYCHAIN, FOLD SETTINGS and THE HINGE SHAPE. The latter switches the Hinge style to With cones. This verifies promised coverage, not the published edit or physical print performance. No web search for the companion was performed. |
| HOOK/CLOSE visuals: preview fish and three model types | **INTERPRETATION from supplied scripts.** “LAYERLING PREVIEW” accurately distinguishes the proposed animation from a print demonstration. All three model types occur in the companion. Actual footage was not supplied. Like/share/subscribe contains no checkable factual claim. |

## 4. Calculations rechecked

**CALCULATION: clearance direction.** Using the companion's stated 0.4 mm perpendicular separation between parallel 45° cone faces:

- Horizontal separation = 0.4 ÷ cos(45°) = 0.4 ÷ 0.70710678 = **0.565685 mm**, approximately **0.57 mm**.
- Conversely, a horizontal separation of 0.4 mm gives perpendicular separation = 0.4 × cos(45°) = **0.282843 mm**, approximately **0.28 mm**.
- These are local straight-face relationships, not a claim about every edge or apex of the generated mesh. The arithmetic independently confirms why dimension-arrow direction matters; it does not independently verify Layerling's implementation.

**CALCULATION: slope and layer overlap.** If layer height is h and the slope is θ from vertical, the outward step per layer is h × tan(θ). At 45°, tan(45°) = 1, so the step equals h.

For an explicitly illustrative h = 0.20 mm and extrusion width w = 0.45 mm:

- Step = 0.20 × 1 = **0.20 mm**.
- Idealized overlap = 0.45 − 0.20 = **0.25 mm**.
- Overlap fraction = 0.25 ÷ 0.45 × 100 = **55.6%**.

If h instead equals 0.30 mm at the same width, overlap = 0.45 − 0.30 = 0.15 mm; 0.15 ÷ 0.45 × 100 = **33.3%**. Thus “mostly” does not follow from 45° alone. These chosen values illustrate the geometry; they are not the Short's measured settings or a physical bead-contact model. Prusa documents 0.45 mm as one extrusion-width example in its [modeling guide](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

**CALCULATION: angle reference.** 90° − 45° = **45°**, so this particular slope has equal acute angles to horizontal and vertical. Nevertheless, label the vertical reference to match the narration and companion.

The Short contains no explicit arithmetic, conversion, cooling duration or numerical temperature. The Fahrenheit-first, Celsius-second requirement therefore has no violation. No calculations belonging only to the companion were audited.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, UNVERIFIABLE for the depicted models:** That these exact fish, keychain and hinge prints move freely, retain their knuckles, or tolerate gentle freeing at 0.4 mm. A labeled CAD preview establishes none of those physical outcomes.
- **HYPOTHESIS, UNVERIFIABLE:** That resistance in a particular joint comes only from fine strands. Inspection and an actual release attempt are needed; successful movement alone does not identify what broke.
- **HYPOTHESIS, UNVERIFIABLE:** The cooling timescale or absence of sagging on the intended printer. A color-changing animation cannot measure either. Relevant evidence would include the actual filament, layer height, extrusion width, temperatures, cooling settings and an observed print; temperatures should be recorded in Fahrenheit first, then Celsius.
- **INTERPRETATION, demonstration limit:** A section view can show nominal geometry and a slicer preview can show planned toolpaths. Neither measures actual first-layer spreading, physical clearances, bond formation or pullout strength. The Short proposes no quantitative physical test, so none can be credited as having measured these properties.
- **OBSERVED FACT, supplied material:** No model files, sliced output or finished footage were provided. The accuracy of the final gap arrows, 45° marker, preview labels and strand animation remains a production check. The companion explicitly describes preview footage and says no physical prints exist yet; this was treated as context, not independently verified history.
