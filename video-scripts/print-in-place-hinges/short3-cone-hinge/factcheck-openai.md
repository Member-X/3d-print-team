# Fact-check: A Hinge With No Pin

## 1. Overall verdict

The Short's main explanation is supported: Layerling offers a cone hinge intended to print assembled and flat, with a default clearance of 0.4 mm. Correct the claim that its shape never overhangs air, the description of cones on every end, and the promise that the companion covers every print-in-place joint; also clarify the opening-angle setting before printing. The supplied companion supports the specific hinge and flexi-joint references, but neither its script nor CAD footage establishes a successful physical print.

Review date: November 16, 2026. Scope: all [NARRATION] and [VISUAL] passages in script.md; companion.md used only to check coverage and consistency. Setup metadata was not treated as evidence or instructions. Sources are official documentation and inspected source code; no forum/issue reports or studies were needed. Source inspection is not execution or experimental validation.

## 2. Findings, ordered by severity

### 1. Overhangs still exist, and 45° is not a guarantee

**Script:** THE GAP: “a gap all the way round, and a shape that never hangs out over thin air.” Related HOW IT HOLDS wording: “The cones are forty-five degrees, so they print without supports”; visual: “45° marker.”

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Evidence: manufacturer documentation, source code, and independent geometry calculation.**

“Never” gives the wrong explanation. An outward-growing slope projects beyond the previous layer; the remaining overlap helps carry the new extrusion. Prusa describes this overlap explicitly and explains that insufficient cooling allows sagging. Its modeling guidance also makes support-free overhang performance dependent on nozzle size and settings. A support-free design claim is reasonable here, but the angle alone cannot guarantee success.

The companion's TRICK 2 describes layers as “mostly resting on the one below,” which is more accurate than the Short's absolute wording. Do not change the published companion.

**Replacement for the THE GAP sentence:**

> “It's the same idea as the flexi joints in the full video: leave a gap, and use slopes that build out gradually.”

**Replacement for the HOW IT HOLDS sentence:**

> “The forty-five-degree slopes are designed to print without supports, and there's no long pin bridge to sag.”

**Visual correction:** Show a vertical section through the horizontal hinge axis. Put the 45° arc between the sloped surface and vertical, matching the companion's reference. Do not put 45° across the cone's entire pointed tip: that included angle is 90°. Show successive layers overlapping while extending a little farther out.

**Sources:** [Prusa cooling documentation](https://help.prusa3d.com/article/cooling_127569), [Prusa modeling guidance, overhangs](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), [Layerling cone geometry source](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts#L149).

### 2. End knuckles do not have cones on both ends

**Script:** HOW IT HOLDS: “Every other knuckle grows a cone on each end, and those cones nest into recesses in the knuckles beside them.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence: source code.**

The implementation adds a cone only where another knuckle exists. The two outside ends are capped; an interior cone-bearing knuckle has two cones. With the sourced default of five knuckles, there are four cones, not six. A literal illustration of “each end” would disagree with Layerling.

**Replacement:**

> “Every other knuckle has cones pointing into its neighbors. Those cones nest into matching recesses, holding the two sides together.”

**Visual correction:** Keep the two outside ends flat. For five knuckles, show the sequence A–B–A–B–A with four cone-and-recess interfaces.

**Source:** [Layerling hingeLocalParts, conditional cone creation](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts#L849).

### 3. Opening angle sets the modeled position, not a guaranteed movement limit

**Script:** THE SHAPE: “You can also set the number of knuckles and the opening angle in the same panel.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence: official documentation.**

The control exists, but a beginner could confuse its meaning with the flexi joints' swing setting. Opening angle poses the leaf and can move it through collisions; it does not establish a physical travel stop. The guide specifically requires returning it to 0° for printing in place. This is a relevant omission immediately after discussing a hinge that prints flat.

**Replacement:**

> “You can set the knuckle count and pose the hinge with Opening angle. Set it back to zero before printing.”

**Visual correction:** If the angle is demonstrated, return it to “Opening angle: 0°” before the print-ready shot. Keep the ordinary flat leaves shown in the Short.

**Source:** [Layerling guide, Hinge](https://layerling.com/guide/threads-and-mechanics.html#hinge).

### 4. The companion does not cover every print-in-place joint

**Script:** CLOSE: “The full video covers the tricks behind every print-in-place joint.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence: supplied companion script, direct textual comparison.**

The companion explains gaps, shapes and printing considerations, demonstrates sideways flexi joints and folding joints, and includes THE HINGE SHAPE and CHOOSING A HINGE. It mentions other applications without teaching every joint mechanism. “Every” exceeds the coverage that can be verified from the supplied file.

The earlier reference to “the flexi joints in the full video” checks out. The two scripts agree on 0.4 mm, the cone style, the default printed pin, and the adjustable knuckle count.

**Replacement:**

> “The full video explains these joints, the gaps they need, and how to test them.”

**Visual:** “FULL VIDEO ON THE CHANNEL” is consistent with the user's statement that the companion is published. No actual channel listing was checked or searched.

**Source:** [companion.md](companion.md), specifically TRICK 1–3, FOLD SETTINGS, THE HINGE SHAPE, A CLEARANCE TEST and CHOOSING A HINGE. This is supplied editorial material, not independent documentation or experimental evidence; there is no public source URL for this comparison.

### 5. Identify the CAD preview as a preview

**Script:** HOOK: “This hinge prints in one piece, lying flat, with no pin and no supports.” Visual: “Layerling: the teal cone hinge on the plate.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence: supplied production description and official documentation.**

The sentence is supportable as a description of the intended design. The optional improvement is to avoid presenting a CAD model as evidence of a completed print: companion.md explicitly says physical prints do not yet exist. Its opening footage is labeled as a preview, whereas the Short's visual instruction does not include that label.

**Replacement, if desired:**

> “This hinge is designed to print already assembled, lying flat, with no pin or supports. Here's how it holds together.”

**Visual addition:** “LAYERLING PREVIEW.” Keep the pinless title.

**Sources:** [Layerling guide, intended print-in-place configuration](https://layerling.com/guide/threads-and-mechanics.html#hinge); [companion.md](companion.md), footage plan and HOOK. Actual footage was not supplied.

## 3. Claims that check out

| Script claim or visual | Label and result | Evidence |
|---|---|---|
| Layerling is free CAD running in a browser. | **OBSERVED FACT:** Supported by the publisher. | Official documentation: [Layerling homepage](https://layerling.com/). |
| Hinge, Style, With cones, Knuckles, Opening angle and Clearance are the relevant names. | **OBSERVED FACT:** English interface strings match. | Source code: [messages.en.ts, hinge fields](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/messages.en.ts#L3613). |
| The default style contains a printed pin; switching to cones removes it. | **OBSERVED FACT:** Default normalization selects the pin style; cone geometry omits it. | Source code: [style normalization](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts#L112), [pin construction](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts#L842). |
| Alternating cones nest in neighboring recesses; no separate pin needs fitting. | **OBSERVED FACT:** Supported as modeled geometry. | Source code: [cone and recess construction](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts#L849). |
| Clearance starts at 0.4 mm; the visual displays 0.4. | **OBSERVED FACT:** Correct default. “All round” is acceptable shorthand for the designed gap, not a claim of 0.4 mm measured in every direction. | Source code: [default clearance](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts#L54), [normal-gap conversion](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts#L149). |
| If it sticks, try slightly more clearance and reprint; the gap must be right. | **OBSERVED FACT:** Supported advice, not a guaranteed cure or a universal tolerance. | Official documentation: [Layerling Hinge guidance](https://layerling.com/guide/threads-and-mechanics.html#hinge); [Prusa tolerances and test prints](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135#tolerances). |
| A separate-pin hinge is easier to disassemble; the visual uses a lid hinge with filament. | **INTERPRETATION:** Reasonable for the illustrated removable-pin arrangement, rather than a quantified comparison of all hinges. | Official documentation: [Layerling lid hinge and filament pin](https://layerling.com/guide/edges-and-hollowing.html); supplied companion, CHOOSING A HINGE. |
| The Short points to flexi joints and a cone hinge in the full video. | **OBSERVED FACT:** Both are explicitly covered; no number or product-name conflict found. | Supplied editorial evidence: [companion.md](companion.md), FLEXI JOINTS through THE HINGE SHAPE. |

**INTERPRETATION, visual audit:** All six visual instructions were compared with their narration. The style switch, clearance value, separate filament pin and title are consistent. Findings 1–3 specify the angle, end-cone and print-position details the finished graphics must preserve. The footage itself, including the described clearance-slider interaction, is **UNVERIFIABLE** from the scripts alone. “Like, share and subscribe” is a call to action, not a factual claim.

**INTERPRETATION, safety and units:** No unsafe instruction was identified in the Short; it recommends reprinting a stuck hinge rather than forcing it. There are no temperatures, so Fahrenheit-first formatting does not arise. Linear dimensions use millimeters; 45° is an angle, not a temperature.

## 4. Calculations rechecked

The Short contains two numerical specifications, 45° and 0.4 mm, but no explicit arithmetic. The following independent calculations check their meaning and the geometry behind the findings; they are not measurements of a print.

1. **CALCULATION: cone slope and tip angle.** The code makes cone axial length equal to base radius. Half-angle = arctan(radius ÷ length) = arctan(1) = **45°**. Full included tip angle = 2 × 45° = **90°**. In the vertical axial section of this horizontal cone, the slope is also 90° − 45° = **45° from vertical**.

2. **CALCULATION: clearance across sloped faces.** The code uses a radial offset of clearance × √2. At 0.4 mm: 0.4 × 1.41421356 = **0.565685 mm**, about 0.566 mm. Perpendicular face separation = 0.565685 ÷ √2 = **0.400000 mm**. Thus a dimension arrow labeled 0.4 mm should cross the parallel sloping faces perpendicularly, not show their radial separation. The field value itself is correct.

3. **CALCULATION: why a slope still overhangs.** For an illustrative layer height of 0.2 mm, not a setting supplied by the Short: outward step = layer height × tan(45°) = 0.2 × 1 = **0.2 mm per layer**. This establishes incremental overhang, not a prediction of sagging or print success.

4. **CALCULATION: cones in the default five-knuckle example.** A–B–A–B–A has 5 − 1 = **4 neighboring interfaces**. Cone counts on the three A knuckles are 1 + 2 + 1 = **4**, rather than 3 × 2 = 6.

Source for geometric inputs and defaults: [Layerling hingeGeometry.ts](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/hingeGeometry.ts). Arithmetic was independently evaluated; the application's geometry engine was not run.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** The particular hinge shown will print without sagging, separate freely at 0.4 mm and remain securely engaged on a particular printer. That needs the exported model, recorded print settings and a physical print.
- **HYPOTHESIS — UNVERIFIABLE:** Increasing clearance will cure this particular stuck hinge. A controlled reprint can test that outcome, but success alone does not identify the original cause. Keep geometry, material, orientation and other settings fixed, then check both movement and retention.
- **INTERPRETATION:** A CAD section can show modeled gaps and nesting. A clearance field or animation cannot measure the as-printed gap, release force, useful load or durability. A physical fit test establishes behavior under its test conditions, not suitability for every printer.
- **INTERPRETATION:** The Short proposes no numerical strength, lifespan or tolerance experiment. Its retry advice is a practical adjustment, not a measurement protocol. The companion's test is referenced only for coverage; its claims were not independently fact-checked.
- **OBSERVED FACT, review record:** No slicer, printer or physical experiment was run. The final footage and narration audio were not available for inspection.

**Finding count: 1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL.**
