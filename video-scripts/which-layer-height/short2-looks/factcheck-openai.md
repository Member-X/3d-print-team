# Fact-check: Layers Explained Short

## 1. Overall verdict

The staircase explanation is sound for ideal horizontal layers, but the Short needs three substantive corrections before publication. Its time comparison silently changes the baseline, presents slicer estimates as measured print times, and gives an insufficiently qualified recommendation for parts that hold weight. Two wording corrections and one optional graphic clarification will make the explanation more precise without materially extending it.

Scope: reviewed every narration sentence and proposed visual in `script.md`, excluding setup headers. Used `companion.md` only to check coverage and consistency, without searching for the published video or independently fact-checking the companion. Web sources were checked on November 24, 2026. No slicer, printer, or physical experiment was run; no actual graphics or print footage were supplied.

## 2. Findings, ordered by severity

### 1. The sixty-percent comparison silently switches layer heights

**Quote:** HOOK: “sliced at point two eight and at point one two millimeters.” THE COST: “This dome took about sixty percent longer at point one two.” Visual: “Time bars 12:50 vs 20:22.”

**Grade: MUST FIX. Label: CALCULATION.** Evidence: supplied companion documentation and independent arithmetic.

The companion assigns 12:50 to **0.20 mm**, 20:22 to **0.12 mm**, and 9:47 to **0.28 mm**. The Short establishes 0.28 versus 0.12, then gives the percentage for 0.20 versus 0.12 without announcing the change. The actual increase between the opening pair is about 108%, not 60%. The displayed times themselves agree with the companion once correctly labeled.

**Replacement:** “Against point two, point one two adds about sixty percent to this dome's estimated time.”

**Visual correction:** Label the bars “0.20 mm: 12:50” and “0.12 mm: 20:22,” with “Bambu Studio estimate” above them. Make the change from the opening pair visible. If keeping the opening pair throughout, use 9:47 versus 20:22 and say, “At point one two, this dome's estimated time more than doubles.” Choose one comparison consistently.

**Sources:** `companion.md`, 0:00 HOOK and 2:35 THE TIME TEST, supplied local document with no public URL. Arithmetic appears in section 4. No web source can independently authenticate these project-specific numbers.

### 2. Estimates are presented as actual printing measurements

**Quote:** “This dome took…”; “The full layer height test, with real print times, is on the channel.” Visual: unlabeled time bars.

**Grade: MUST FIX. Label: OBSERVED FACT.** Evidence: supplied companion documentation, not machine logs or experimental measurements.

The companion explicitly calls these Bambu Studio estimates in its narration at 2:35. It covers time, looks, strength and fit, so the promise of a fuller layer-height comparison is supported. The promise of **real measured print times** is not. An estimate produced by a real slice is still an estimate. This is a direct Short-to-companion inconsistency, independent of the baseline error above.

**Replacement, CLOSE:** “The full layer height comparison, with slicer time estimates, is on the channel.”

**Replacement, THE COST:** Use finding 1's estimated-time wording. Label every time chart “Bambu Studio estimate.” If three domes appear at the close, identify them as slice previews when that is what they are.

**Sources:** `companion.md`, 0:00 HOOK, 2:35 THE TIME TEST and 10:10 TRY THIS, supplied local document with no public URL. Their contents establish the mismatch; no public URL is invented for the video or its data.

### 3. Layer height is not enough to recommend a safe weight-bearing part

**Quote:** “For parts that hold weight, point two or a little under is the safer pick.” Visual: “WEIGHT: 0.20 OR UNDER”.

**Grade: MUST FIX. Label: INTERPRETATION.** Evidence: original peer-reviewed studies, supported by manufacturer documentation.

This gives an absolute millimeter recommendation without identifying the nozzle or the loading conditions. Research demonstrates that nozzle diameter relative to layer height matters, and that print orientation changes tensile performance. Neither establishes a universal safety threshold at 0.20 mm. The pill also broadens “a little under” to every lower value. This is the Short's material safety concern: viewers could treat a setting as evidence that a loaded part is suitable.

The companion's 6:45 section gives the same starting recommendation but adds orientation, walls, infill and testing. Preserve that context in compressed form; this finding does not assess the companion's underlying strength claims.

**Replacement:** “For weight-bearing parts, point two on a point four nozzle is a starting point. Orientation matters, and you'll need to test the part.”

**Visual correction:** “0.20 mm STARTING POINT / 0.4 mm NOZZLE” and “ORIENTATION + LOAD TESTING”. This remains a starting recommendation, not a load rating. Testing must represent the intended use; the dome preview cannot establish structural safety.

**Sources:** [Nozzle diameter and mechanical properties of printed PLA](https://www.mdpi.com/2073-4360/14/2/356), original study, especially conclusions; [Printing orientation and tensile properties of PLA](https://www.mdpi.com/2073-4360/13/14/2387), original study, especially section 5; [Prusa: Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748), manufacturer documentation on nozzle/layer limits and wall count. `companion.md`, 6:45, supplies the consistency comparison only.

### 4. “Only really show in one place” overstates the visual limitation

**Quote:** “Thin layers only really show in one place.”

**Grade: SHOULD FIX. Label: INTERPRETATION.** Evidence: manufacturer documentation and comparison with supplied companion.

Layer height affects vertical resolution and layer visibility, not just dome-top stair steps. The companion specifically mentions finer wall lines at 5:40 and small side details at 7:35. The Short can emphasize slopes without implying that these other changes are absent. “Curves” should also be understood as curves changing with height, not every outline curved in the bed plane.

**Replacement:** “Thin layers make these sloping surfaces look smoother.”

**Visual correction:** “WHERE THIN LAYERS SHOW” is acceptable as written; it does not itself claim exclusivity.

**Sources:** [Prusa: Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748), manufacturer documentation on vertical resolution and visible layers; [Prusa: Variable layer height](https://help.prusa3d.com/article/variable-layer-height-function_1750), manufacturer documentation on surface quality and slope. `companion.md`, 5:40 and 7:35, supplies the internal comparison.

### 5. A straight wall is not necessarily vertical

**Quote:** “On a straight wall, every layer sits right on top of the last one, so there's no staircase at any height.” Visual: “Stacks at 0.28 and 0.12, both clean.”

**Grade: SHOULD FIX. Label: CALCULATION.** Evidence: ideal slice geometry using documented right-triangle mathematics.

A straight, planar wall can lean. It then has a horizontal offset between layers, exactly like the following slope example. The no-staircase statement applies to a **vertical** wall with an unchanged outline. It does not mean deposited layer lines disappear. Show aligned layers with visible boundaries, rather than implying that either surface is perfectly smooth.

**Replacement:** “On a vertical wall, each layer lines up with the last. There's no staircase, though you can still see layer lines.”

**Sources:** [OpenStax: Right Triangle Trigonometry](https://openstax.org/books/algebra-and-trigonometry/pages/7-2-right-triangle-trigonometry), textbook documentation supporting the calculation in section 4; [Prusa: Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748), manufacturer documentation on layer visibility. The geometric conclusion is calculated here, not a reported printer experiment.

### 6. Label the slope angle's reference in the graphic

**Quote:** “On a forty five degree slope…” Visual: “Steps at 45° vs a gentle slope”.

**Grade: OPTIONAL. Label: CALCULATION.** Evidence: right-triangle geometry and supplied companion visual specification.

The 45° result is correct from either horizontal or vertical, since those angles are equal here. However, “gentle” needs a consistent reference when showing the second slope. The companion explicitly labels its slope angle “from the bed.” Retaining that label avoids confusion without adding narration.

**Replacement, if spoken clarification is wanted:** “At forty five degrees from the bed, each ledge sticks out about one layer height.”

**Visual correction:** Draw the angle from the horizontal bed line. Label the ledge horizontally and layer height vertically. Use the same angle reference on both examples.

**Sources:** [OpenStax: Right Triangle Trigonometry](https://openstax.org/books/algebra-and-trigonometry/pages/7-2-right-triangle-trigonometry), textbook documentation; `companion.md`, 5:40 visual specification.

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| “A flat top doesn't step either.” | **CALCULATION:** A horizontal planar top has no succession of slope ledges. Extrusion texture is a separate issue. | Ideal horizontal-layer geometry; [OpenStax trigonometry](https://openstax.org/books/algebra-and-trigonometry/pages/7-2-right-triangle-trigonometry). |
| “If it looks rough, check the top shell and the flow.” | **OBSERVED FACT:** Reasonable troubleshooting advice, not an exhaustive diagnosis. Top-layer coverage and excessive or insufficient extrusion can affect the surface. | Manufacturer documentation: [Prusa top solid layers](https://help.prusa3d.com/article/layers-and-perimeters_1748) and [extrusion multiplier calibration](https://help.prusa3d.com/article/extrusion-multiplier-calibration_2257). |
| “Every time the shape steps in, it leaves a ledge”; the 45° relationship. | **CALCULATION:** Correct for ideal stepped profiles. At 45°, horizontal run equals vertical rise. | [OpenStax trigonometry](https://openstax.org/books/algebra-and-trigonometry/pages/7-2-right-triangle-trigonometry); arithmetic below. |
| Dome-top ledges widen; thinner layers make them smaller. | **CALCULATION / INTERPRETATION:** Sound geometric explanation of reduced stair stepping. “Every one” is acceptable in the ideal diagram, not a measured guarantee for individual extruded ridges. | [Prusa variable layer height](https://help.prusa3d.com/article/variable-layer-height-function_1750), manufacturer documentation; calculation below. |
| “It costs time.” | **OBSERVED FACT:** Smaller layers trade printing time for vertical detail in the comparison described. | [Prusa layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748), manufacturer documentation; companion's stated estimates. |
| “Save thin layers for figures, busts and curved parts people look at up close”; “CLOSE-UP LOOKS”. | **INTERPRETATION:** Reasonable aesthetic recommendation for relevant slopes and vertical details, not an exclusive category or quantitative claim. | [Prusa variable layer height](https://help.prusa3d.com/article/variable-layer-height-function_1750), manufacturer documentation. |
| 0.28 mm and 0.12 mm dome previews; three domes at the close. | **OBSERVED FACT, document consistency only:** Those heights, plus 0.20 mm, appear in the companion. The actual visual assets remain unverified. | `companion.md`, 0:00 and 5:40. |
| A fuller layer-height comparison exists in the supplied companion. | **OBSERVED FACT, document consistency only:** It covers time, looks, strength and fit. “Real print times” needs finding 2's correction. | `companion.md`, 0:25 and subsequent sections. |

“Like, share and subscribe” and the corresponding icons contain no checkable technical claim. No temperatures appear in the reviewed narration or visual specifications, so Fahrenheit-first ordering requires no change. No forum or issue report is used as authority for a finding.

## 4. Calculations rechecked

**CALCULATION: time increase, using the companion's stated estimates as inputs.**

- At 0.20 mm: 12:50 = (12 × 60) + 50 = **770 seconds**.
- At 0.12 mm: 20:22 = (20 × 60) + 22 = **1,222 seconds**.
- Difference: 1,222 − 770 = **452 seconds = 7:32**.
- Increase: (452 ÷ 770) × 100 = **58.7013%**, reasonably rounded to “about sixty percent.”
- At 0.28 mm: 9:47 = (9 × 60) + 47 = **587 seconds**.
- Opening pair's difference: 1,222 − 587 = **635 seconds = 10:35**.
- Opening pair's increase: (635 ÷ 587) × 100 = **108.1772%**. The 0.12 mm estimate is **2.0818 times** the 0.28 mm estimate.

These calculations validate the percentage relationships, not the underlying slicer outputs or elapsed printing times.

**CALCULATION: ledge geometry.** Let layer height be h, horizontal ledge width be w, and slope angle from the bed be θ. Right-triangle trigonometry gives tan(θ) = h/w, hence **w = h/tan(θ)**. Source: [OpenStax](https://openstax.org/books/algebra-and-trigonometry/pages/7-2-right-triangle-trigonometry), textbook documentation.

- At 45°: tan(45°) = 1. Thus w = h: **0.28 mm** or **0.12 mm**, respectively.
- Illustrative gentle slope at 15°, added here only to check the explanation: tan(15°) ≈ 0.267949. Then 0.28 ÷ 0.267949 ≈ **1.045 mm**, and 0.12 ÷ 0.267949 ≈ **0.448 mm**.
- At a fixed planar slope, reducing h from 0.28 to 0.12 makes w equal to 0.12 ÷ 0.28 = **0.4286** of its previous value, a **57.14% reduction**.
- For a vertical unchanged outline, the horizontal displacement is **zero**. A flat top is a separate planar surface, not a slope to which the θ = 0° formula can be applied.

Near a rounded dome's apex, the local slope becomes gentler, explaining wider terraces. The planar formula is a local approximation on a curve; exact dome ledges depend on the model and slice locations. No unsupported dome radius or exact ledge measurement is assumed.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE — OBSERVED FACT claim:** “the same dome” and “real half-dome profiles.” No model, project, G-code or preview images were supplied. Matching source geometry, orientation, scale and slicing settings require those assets; a physical print is not needed merely to authenticate a slice preview.
- **UNVERIFIABLE — OBSERVED FACT claim:** The particular time estimates cannot be independently reproduced from these two scripts. Project files, software version and profiles would permit a slicer check. Actual elapsed times require timed prints with consistent start/end definitions.
- **UNVERIFIABLE — HYPOTHESIS:** The illustrated surface improvement will be equally apparent on these physical samples. A preview demonstrates planned layer geometry, not the final surface. Matched prints under comparable lighting and magnification would test the visible result.
- **UNVERIFIABLE — HYPOTHESIS:** A part printed at 0.20 mm or below is safer for its intended load. That needs the actual geometry, material, orientation, process and relevant loading evidence. A dome appearance comparison or a time bar cannot measure strength.
- **UNVERIFIABLE — OBSERVED FACT claim:** Final graphics accurately show the same model, correct layer spacing, proportional time bars and legible labels. Only their written specifications were available. Review the finished visuals against the corrections above.

Finding totals: **3 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL**.
