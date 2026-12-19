# Fact-check: A Twist-Lock Shaker Box

## 1. Overall verdict

The Short is substantially supported by Layerling's documentation and agrees with the supplied companion script. Two changes would improve factual precision: restore the printing orientation and frame the round-body restriction as a Layerling feature. There are **0 MUST FIX, 2 SHOULD FIX and 1 OPTIONAL findings**; actual fit, hinge durability and dispensing performance remain unverified.

Scope: All narration and visual directions were reviewed; setup headers were excluded. Companion review used only `companion.md`, without searching for the published video or independently checking its other claims. Web sources were checked on December 18, 2026. Evidence below is official developer/manufacturer documentation, not independent experimental validation; no forum or issue reports were needed.

## 2. Findings ordered by severity

### 1. Restore the orientation behind the support-free printing claim

**Quote:** “The lugs slope at forty-five degrees underneath, so they print without supports.” Visual: “45° slopes card”.

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**, based on **OBSERVED FACT** from developer and printer-manufacturer documentation.

**Why:** Layerling specifies the box upright and the cap resting on its top plate. The companion includes this condition, but the Short's narration and visual directions omit it. Prusa also explains that printable overhangs depend on nozzle size and printing settings. The angle is supported; the omission makes the printing advice incomplete.

**Replacement narration:** “The forty-five-degree undersides are designed for support-free printing: box upright, cap upside down.”

**Replacement visual:** “45° UNDERSIDES · BOX UPRIGHT · CAP UPSIDE DOWN”. Show both parts in those orientations, with the angle drawn against the build plate.

**Sources:** [Layerling: hollowing and lids](https://layerling.com/guide/edges-and-hollowing.html), [Prusa: designing for 3D printing, overhangs and support material](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 2. Scope the shape restriction to this CAD workflow

**Quote:** “Round boxes get lids the other shapes can't use, like screw on caps and screw in plugs.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**, based on **OBSERVED FACT** from developer and manufacturer documentation.

**Why:** Layerling restricts these generated lid types to round bodies. As a general statement about containers, the wording is too broad: Thermo Fisher sells square-bodied Nalgene bottles with screw caps. A container's overall outline does not have to match its circular closure. The companion provides the Layerling context, but the Short never names the application in its narration.

**Replacement narration:** “In Layerling, round bodies get screw-on caps and screw-in plugs. I pick Bayonet, a twist lock.”

This replaces the quoted sentence plus “I pick Bayonet, a twist lock,” keeping the combined passage slightly shorter. Keep the actual menu labels “Screw on”, “Screw in” and “Bayonet” unchanged on screen.

**Sources:** [Layerling: lid types](https://layerling.com/guide/edges-and-hollowing.html), [Thermo Fisher: square bottle specifications, including Screw Cap and Shape Square](https://www.thermofisher.com/order/catalog/product/2015-0060).

### 3. Make the dimension card unambiguous

**Quote:** Visual: “Cylinder 100 x 60, hollow 2.4” and “Flip-top 20”.

**Grade: OPTIONAL**  
**Label: INTERPRETATION**, based on the supplied scripts and developer documentation.

**Why:** The numbers agree with the narration, but the abbreviated card does not identify diameter, height or units. The companion's three-axis display is “100 x 100 x 60”. These are compatible descriptions of the same intended cylinder, not a numerical contradiction.

**Replacement visual:** “BODY: Ø100 × 60 mm HIGH · WALL: 2.4 mm · OPENING: Ø20 mm”. No narration change is necessary. These are design dimensions, not measurements of a finished print.

**Sources:** [Layerling: cylinder dimensions](https://layerling.com/guide/shapes.html); supplied `script.md`, HOW; supplied `companion.md`, THE ROUND TWIST BOX.

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| Cylinder; 100 across, 60 tall, 2.4 mm walls | **OBSERVED FACT:** Correct shape name; all specified values match the companion and Short graphics. This verifies the recipe, not a generated model. | [Developer documentation: shapes](https://layerling.com/guide/shapes.html); supplied companion, round chapter. |
| Screw on cap; Screw in plug; Bayonet twist lock; lid-list labels | **OBSERVED FACT:** Names and descriptions are supported. Apply finding 2 to their scope. | [Developer documentation: lids](https://layerling.com/guide/edges-and-hollowing.html). |
| Three outside lugs, an internal L-slot for each, push down and turn clockwise to click | **OBSERVED FACT:** Matches the documented default mechanism. “TWIST, CLICK” and the cutaway are consistent. | [Developer documentation: Bayonet](https://layerling.com/guide/edges-and-hollowing.html). |
| Flip-top; Opening 20; strip hinge; PETG or polypropylene; PLA can crack | **OBSERVED FACT:** Labels, diameter setting, hinge and material advice are supported. Twenty millimeters is the author's choice, not a claimed default. “CAP: PETG OR PP” agrees. | [Developer documentation: flip-top](https://layerling.com/guide/edges-and-hollowing.html); companion round chapter. |
| “Five more shapes, each with a different lid” | **OBSERVED FACT** from supplied text: hexagon with hinged clip closure, heart with magnets, capsule with hinged hook clasp, star with click-on cap, triangle with three separate lids. **INTERPRETATION:** “Different lid” reasonably means different arrangements, not five different base menu types. | Supplied `companion.md`, the five corresponding chapters and outro. No web search of the companion was performed. |
| Hook's round box and flap; closing shot of the round box | **OBSERVED FACT:** Consistent with the documented design and companion. Bead/screw dispensing and “SHAKE” are intended uses; physical performance is addressed below. | [Developer documentation: lids](https://layerling.com/guide/edges-and-hollowing.html); supplied companion round chapter. |
| Title's “Free CAD”; cover's “TWIST TO LOCK” | **OBSERVED FACT:** Free CAD is supported by the product site; the cover matches the mechanism. | [Official Layerling site](https://layerling.com/); lid documentation above. |

**INTERPRETATION, safety and temperature review:** No unsafe procedure or temperature instruction was identified in this Short. Fahrenheit-first ordering therefore needs no correction. Its PLA wording already says “can”; no additional hedge is needed. The material card is a design recommendation, not a promise of equal printability or unlimited hinge life.

## 4. Calculations rechecked

The narration contains settings and counts, not an explicit arithmetic argument. The following independent checks cover the numerical relationships it implies.

| Check | Label and arithmetic | Conclusion |
|---|---|---|
| Five additional shapes | **CALCULATION:** 6 total shapes − 1 round shape = **5**. | Correct against the supplied companion. |
| Cylinder dimension notation | **CALCULATION:** Ø100 mm means two equal horizontal extents of 100 mm; height = 60 mm. Thus **Ø100 × 60 mm** corresponds to **100 × 100 × 60 mm**. | Short and companion agree. |
| Wall thickness and nominal cavity | **CALCULATION:** For the plain cylinder hollowed inward, 100 − (2 × 2.4) = **95.2 mm** internal diameter. | Consistent with the recipe. Layerling documents inward hollowing; this is nominal geometry, not a printed measurement. [Source](https://layerling.com/guide/edges-and-hollowing.html). |
| Nominal flap opening versus cavity | **CALCULATION:** 20 ÷ 2 = **10 mm** opening radius; 95.2 − 20 = **75.2 mm** diameter difference. | No obvious size contradiction. This comparison does not verify the complete hinge/catch geometry or effective dispensing clearance. |
| Angle reference | **CALCULATION:** 90° − 45° = **45°**. | At this particular angle, measurement from vertical or horizontal gives the same value. Draw the reference explicitly; an underside slope is not the cap's locking rotation. |

No temperature conversion, print-time estimate, capacity claim or strength calculation appears in the Short. Calculations from unrelated companion chapters were outside scope.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE here:** The selected beads or screws will dispense conveniently through this flap. Show representative parts passing through the actual cap. That demonstrates those parts and that sample, not every bead or screw size or reliable metering.
- **HYPOTHESIS — UNVERIFIABLE here:** This particular print will lock smoothly, click and stay closed while shaken. A CAD cutaway establishes intended motion, not manufactured fit. Demonstrate the actual cap and body together.
- **HYPOTHESIS — UNVERIFIABLE here:** This box and cap will print cleanly without supports on the chosen printer and settings. A slicer preview can inspect toolpaths; only a print can demonstrate the physical result. [Prusa's documentation](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) supports treating overhang performance as process-dependent.
- **HYPOTHESIS — UNVERIFIABLE here:** The chosen filament and printed hinge will survive the intended use. Opening it once cannot establish fatigue life. Repeated cycling with recorded material and settings would test that particular specimen; the Short makes no numerical lifespan claim.
- **OBSERVED FACT, review limitation:** Only scripts were provided. Actual footage, final graphics, exported geometry, printer settings and printed parts were not inspected. The end card's channel destination and the published upload's availability were not independently verified; the companion's promised content was checked against its supplied text.

No slicer, printer, CAD build or physical experiment was run for this review. No additional graded findings are implied by these verification limits.
