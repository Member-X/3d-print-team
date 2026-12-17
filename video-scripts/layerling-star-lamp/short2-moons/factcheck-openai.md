# Fact-check: crescent-hole Short

## 1. Overall verdict

The Short's design recipe and full-video referral agree with companion.md, and the stated dimensions produce about 4.02 mm of curved upper edge beyond 45° from vertical. Two central explanations need correction: a red CAD warning does not prove supports are necessary, and curved edge length is not a measured bridge span or a guarantee of printability. The claimed trials, clean unsupported print and elapsed time remain UNVERIFIABLE from the supplied scripts alone.

Scope: All narration and visual instructions reviewed; setup headers excluded as claims. companion.md was used only to compare coverage and consistency, not independently fact-checked or searched for online. Web sources accessed November 24, 2026. Evidence below is official documentation unless otherwise stated; no source code, research study or forum/issue report is relied on. Calculations use ideal circles and the supplied dimensions, not a CAD model or slicer run.

## 2. Findings ordered by severity

### 1. A red warning is presented as proof that the library hole needs supports

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Script:** HOOK: “The crescent from the shape library failed the test.” Visual title: “THIS HOLE NEEDS SUPPORTS”.

**Why:** The shown test is a CAD angle check. It can identify geometry exceeding a chosen threshold, but cannot establish that this hole fails when printed without supports. Layerling's documentation says the overlay examines faces individually, even marking a face resting on another body. Prusa documents that short bridges and some overhangs beyond 45° can print unsupported. Thus the visual's categorical conclusion exceeds the evidence, even though the library crescent may indeed print poorly. The later successful red-marked design also makes “red means supports required” internally misleading.

**Replacement narration:** “The library crescent showed a wide overhang warning.”  
**Replacement title:** “THIS TOP FLAGS AN OVERHANG”.

**Evidence:** OBSERVED FACT, software and manufacturer documentation: [Layerling, Finding overhangs](https://layerling.com/guide/printing.html); [Prusa, Overhangs and support material](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). Neither source verifies this creator's trial.

### 2. Four millimeters of curved edge becomes a guaranteed bridge

**Grade: MUST FIX**  
**Label: CALCULATION**  
**Script:** RESULT: “Now only about four millimeters of the top edge is flatter than the printer likes. A gap that short is easy to bridge.” Visual: “≈ 4 MM: SHORT ENOUGH TO BRIDGE”.

**Why:** The approximately four-millimeter figure is defensible as the length along the curved upper boundary beyond the selected 45° threshold. It is not the length of a straight unsupported extrusion. The same ideal geometry gives a 3.56 mm horizontal projection of that arc, and a roughly 3.06 mm opening at the height where that arc begins. Actual unsupported toolpaths depend on the sliced layers and extrusion direction. Prusa identifies cooling, speed and slicer settings as factors in bridging; no source establishes an unconditional four-millimeter success threshold. A demonstrated clean print would support this particular result, not the proposed general rule.

**Replacement narration:** “Now only about four millimeters of the curved top edge triggers the warning. I'll check those layers in the slicer.”  
**Replacement pill:** “≈ 4 MM OF CURVED EDGE FLAGGED”.  
Trace the curved red edge with the measurement; do not put a four-millimeter dimension arrow across a straight gap.

**Evidence:** Independent geometry in section 4; OBSERVED FACT, manufacturer documentation: [Prusa, Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802), article body, excluding reader comments. The replacement describes a proposed check, not a check performed for this review.

### 3. The angle needs its reference and selected setting

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Script:** WHY: “Layerling's Show overhangs paints red anywhere that edge leans out more than forty five degrees.” Visual: “RED = MORE THAN 45°”.

**Why:** The Short omits “from vertical”, which the companion explicitly supplies. Layerling's threshold is adjustable, so 45° is a selected setting rather than an invariant property of Show overhangs. It marks downward-facing surfaces, not abstract edges. Calling the red-and-white hatching “red” is harmless spoken shorthand.

**Replacement narration:** “With the warning set to forty five degrees from vertical, Layerling flags the overhanging faces in red.”  
**Replacement pill:** “WARNING SET TO 45° FROM VERTICAL”.  
Show a vertical reference line and the selected threshold. No source-code comparison was made to distinguish an exact `>` from `>=` at the boundary.

**Evidence:** Official software documentation: [Layerling, Appearance settings](https://layerling.com/guide/view-and-workplane.html), “Mark overhangs from {angle}°”; [Layerling, Checking the print](https://layerling.com/guide/printing.html), which explicitly describes angles from vertical.

### 4. Personal trials and print results need their underlying records

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Status: UNVERIFIABLE from supplied evidence.**  
**Script:** WHY: “The library crescent kept a flat red stretch across the top, at every tilt I tried.” RESULT: “I punched them into the shade, and they printed clean, straight up the wall. The shade stood upright and took a bit over two hours.” Corresponding MOON1–MOON4 clips and timelapse.

**Why:** The companion reports the same outcomes, but repetition is not independent confirmation. Neither clips nor a print log were supplied. Its production note calls 2 h 12 m a slicer estimate; that alone cannot establish actual elapsed time. “Every tilt I tried” is appropriately limited to the creator's trials, so it does not need a blanket hedge. Retain it if those trials are documented. Likewise, retain the first-person clean-print claim if a close-up and print record substantiate it.

**Replacement if timing is supported only by the estimate:** “The shade prints upright. My slicer estimated a bit over two hours.”  
**Replacement trial wording if the clips show only selected orientations:** “The library crescent still showed red at the tilts shown here.”  
For the clean-print sentence, keep the existing wording after verifying the result; otherwise omit it until there is evidence. Do not replace it with an invented success claim.

**Evidence:** Supplied companion.md, “MOONS WITHOUT SUPPORTS”, “PRINTING” and its production note; author-reported material, not external documentation or independent testing. There is no public source URL that can verify this particular print or trial history. [Prusa's bridging documentation](https://help.prusa3d.com/article/poor-bridging_1802) supports the need to evaluate printer/material settings, not these claimed outcomes.

### 5. Make the teardrop's orientation explicit

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Script:** CLOSE: “For round holes, try a teardrop shape.” Visual shows only the lit lamp and call to action.

**Why:** The recommendation is sound in this vertical-wall context. The useful detail is that the point faces upward in the print orientation. Layerling documents a pointed top and a 90° tip with 45° flanks; the companion also says “with a pointed top”. A tiny graphic would make the advice usable without adding an explanation.

**Replacement narration:** “For round holes, try a teardrop with its point up.”  
**Replacement visual:** A small teardrop outline with “POINT UP” beside the existing close.

**Evidence:** Official software documentation: [Layerling, Teardrop hole](https://layerling.com/guide/threads-and-mechanics.html).

### 6. Preserve the small-LED context in the standalone Short

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Script section:** HOOK and CLOSE describe a lamp shade and show a lit lamp without naming the light type.

**Why:** No unsafe assembly instruction appears in this Short. However, the companion's small-LED context and warning against a hot bulb disappear when the Short stands alone. Prusa's manufacturer tutorial explicitly rejects old-style bulbs for printed lamps because of heat. A brief label would preserve a relevant safety boundary without expanding this into an assembly tutorial or implying that every LED installation is safe.

**Replacement on-screen wording:** “SMALL LED LIGHT. DON'T USE A HOT BULB.” No additional narration is necessary.

**Evidence:** Manufacturer-authored tutorial, not an independent study: [Prusa, Light up your 3D prints with LEDs and bulbs](https://blog.prusa3d.com/3d-printing-lamps-and-embedding-led-lights_29712/). Companion comparison: “THE LIGHT” and “ASSEMBLY AND REVEAL”.

## 3. Claims that check out

| Claim or visual | Label and assessment | Evidence |
|---|---|---|
| Layerling has a library Crescent and a Show overhangs command. | OBSERVED FACT. Names and capabilities are documented. | Official documentation: [Shapes](https://layerling.com/guide/shapes.html), [Printing](https://layerling.com/guide/printing.html). |
| A closed hole through an upright wall has an upper boundary; flatter downward-facing regions can droop. | INTERPRETATION. Sound general FFF explanation. “Can” already allows variability. It does not mean every hole needs a flat bridge or supports. | Manufacturer documentation: [Prusa modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), [Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802). |
| A cylinder and an overlapping cylinder set to Hole can be grouped into a crescent. MOON3: disc, hole, group. | OBSERVED FACT. The documented Group operation subtracts overlapping hole geometry from solids. | Official documentation: [Layerling, Solids and holes](https://layerling.com/guide/solids-and-holes.html). |
| “Twelve millimeters across”; pills “12 MM”, “21.6 MM HOLE”, “9.4 RIGHT · 2.1 UP”. | CALCULATION / OBSERVED FACT. Consistent as diameters and center offsets in millimeters. They exactly match the companion's MOONS visual recipe. Use center-to-center arrows so the offsets cannot be mistaken for edge clearances. | Supplied companion.md, “MOONS WITHOUT SUPPORTS”; section 4 below. These are design inputs, not verified dimensions of an actual model. |
| The larger circular hole “bites most of it away”. | CALCULATION. It removes about 56.2% of the original disc area, so “most” is supported, albeit only modestly more than half. | Section 4, from the script's dimensions. |
| About four millimeters of the upper edge exceeds the chosen 45° limit. | CALCULATION. Approximately 4.02 mm along the ideal circular arc. | Section 4. This does not verify a four-millimeter bridge toolpath. |
| “For round holes, try a teardrop shape.” | OBSERVED FACT. Documented approach for horizontal-axis holes; upward tip is the useful clarification in finding 5. | Official documentation: [Layerling, Teardrop hole](https://layerling.com/guide/threads-and-mechanics.html). |
| “The full lamp build is on the channel.” | OBSERVED FACT about supplied coverage. The companion includes the base, shade, crescent construction, printing and assembly. User states it is published; channel availability was not independently checked. | Supplied companion.md. No web search for the full video was performed. |
| Upright orientation, clean moons, no supports and “a bit over two hours” agree with the full video. | OBSERVED FACT about textual consistency only. These are repeated in the companion's PRINTING narration; real-world results remain unverified. | Supplied companion.md; finding 4. |

The HOOK's design intent is a personal statement, not an externally testable claim. “Like, share and subscribe” is a request, not a factual assertion. No temperatures appear in the Short's narration or visuals, so Fahrenheit-first formatting requires no correction. The real clip contents, amount of red hatching and lit-lamp appearance cannot be assessed from shot descriptions alone.

## 4. Calculations rechecked

**CALCULATION: assumptions and inputs.** Use an ideal front-view profile, with the small circle centered at (0, 0), x right and y upward. Diameter 12 mm gives radius r = 12 / 2 = 6 mm. The bite diameter 21.6 mm gives radius R = 21.6 / 2 = 10.8 mm, centered at (9.4, 2.1) mm. The bite passes through the disc's full thickness. These calculations do not reproduce the tapered shade, mesh faceting or sliced extrusion paths.

**CALCULATION: offsets and companion consistency.**

- Center distance d = sqrt(9.4² + 2.1²) = sqrt(88.36 + 4.41) = sqrt(92.77) = 9.63172 mm.
- Offset direction = atan(2.1 / 9.4) = 12.5933° above horizontal. This is the direction of the bite's center offset, not an overhang angle.
- The companion production note's rounded polar values give x = 9.6 cos(12.5°) = 9.37244 mm and y = 9.6 sin(12.5°) = 2.07782 mm, which round to 9.4 and 2.1 mm.
- Its spoken “about twenty one and a half”, “about nine and a half” and “two up” are compatible approximations. Its visual recipe matches the Short exactly.

**CALCULATION: four-millimeter flagged arc.**

The two circles satisfy x² + y² = 36 and (x − 9.4)² + (y − 2.1)² = 116.64. Subtraction gives 18.8x + 4.2y = 12.13. Their upper intersection is approximately (−0.686412, 5.960607) mm, at polar angle 96.56914° measured counterclockwise from positive x.

On the small circle's upper-left arc, the tangent reaches 45° from vertical at polar angle 135°, at (−6/sqrt(2), 6/sqrt(2)) = (−4.242641, 4.242641) mm. The remaining arc flatter than that extends from 135° to 96.56914°:

Arc length = 6 × (135 − 96.56914) × π / 180 = **4.02447 mm**.

Its horizontal projection is −0.686412 − (−4.242641) = **3.55623 mm**, not 4.02 mm. At y = 4.242641 mm, the crescent opening runs from x = −4.242641 to the bite's left boundary:

x = 9.4 − sqrt(10.8² − (4.242641 − 2.1)²) = −1.185324 mm.

Opening width there = −1.185324 − (−4.242641) = **3.05732 mm**. This is a geometric cross-section, not a measured bridge path. The opening changes with height.

**CALCULATION: “most” of the disc removed.**

For the two-circle overlap, let a = (r² − R² + d²)/(2d) = 12.13/(2 × 9.63172) = 0.629690 mm, and h = sqrt(r² − a²) = 5.966866 mm. With inverse trigonometric functions in radians:

Overlap area = r² acos(a/r) + R² acos((d − a)/R) − d h  
= 52.763556 + 68.274727 − 57.471173  
= **63.567109 mm²**.

Original area = π × 6² = **113.097336 mm²**. Removed fraction = 63.567109 / 113.097336 × 100 = **56.2057%**. The remaining crescent is about 43.8% of the original disc.

**CALCULATION: duration consistency, not runtime verification.** The companion's stated slicer estimate is 2 h 12 m = 2 × 60 + 12 = **132 minutes** = 132 / 60 = **2.2 hours**, reasonably described as “a bit over two hours”. This conversion does not prove that the print actually took that long.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION — UNVERIFIABLE:** Whether the library Crescent retained the described flat red region at every tested tilt. Supply the recorded orientations and overlay setting. This remains a geometry demonstration, not a failed-print demonstration.
- **INTERPRETATION — UNVERIFIABLE:** Whether MOON1–MOON4 show the stated dimensions, center offsets and reduction in red area. The shot instructions are consistent, but the actual clips and CAD file were not supplied.
- **HYPOTHESIS — UNVERIFIABLE:** Whether the specific sliced moon tops form reliable bridges with the intended material and settings. Inspect actual toolpaths and print a representative wall or shade. A CAD angle overlay alone cannot measure this.
- **INTERPRETATION — UNVERIFIABLE:** Whether the finished shade printed upright without supports and with clean moons. A print record, timelapse and close-up of the upper hole edges would substantiate the respective claims. Timelapse alone may not show small defects.
- **INTERPRETATION — UNVERIFIABLE:** Actual elapsed printing time. Use the printer's completed-job record or elapsed-time evidence; identify an estimate as an estimate.
- **INTERPRETATION — UNVERIFIABLE:** Whether the finished lamp operates without heat-related deformation. A lit reveal does not establish prolonged thermal behavior. The Short makes no explicit thermal-performance claim, and none is inferred here.

No slicer, CAD trial, printer or physical experiment was run for this review. Only the analytic calculations above were executed.

**Finding totals: 2 MUST FIX, 2 SHOULD FIX, 2 OPTIONAL.**
