# Fact-check | Print a Bearing That Comes Off the Bed Assembled

## 1. Overall verdict

**INTERPRETATION** · The Short accurately describes Layerling’s bearing, and the planned graphics agree with the narration. The bearing details match the full script, which delivers on the promise of more features. I’d drop the general toy recommendation because the loose 608-size print is small enough to pose a choking hazard for children under three.

## 2. Findings by severity

### 1. SHOULD FIX · INTERPRETATION · Toy use and skateboard safety

> It has no balls in it, so use this bearing for a toy or a small turntable, and leave your skateboard alone.

**OBSERVED FACT** · The US Consumer Product Safety Commission identifies small parts as a choking hazard for children under three. Its test covers loose parts and pieces that detach during testing. The nominal 608 print fits the test cylinder even with both rings together, as shown in section 4. This concern applies if a child can get the part loose or handle it separately. [CPSC safety guidance](https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Small-Parts-for-Toys-and-Childrens-Products) and [16 CFR § 1501.4, Figure 1](https://www.govinfo.gov/content/pkg/CFR-2025-title16-vol2/pdf/CFR-2025-title16-vol2-part1501.pdf#page=3) are the regulatory sources.

**INTERPRETATION** · Keep the skateboard warning. The word “so” suggests that ball count determines suitability. Plain bearings vary in load and speed capacity, and skateboard wheels also subject bearings to impacts and side loads. Layerling gives no skate rating for this print. See [igus engineering guidance](https://www.igus.com/plastic-bearings/resources/plain-bearings-faq), [Bones Bearings technical guidance](https://bonesbearings.com/support/abec) and the [Layerling design documentation](https://layerling.com/guide/threads-and-mechanics.html).

**Replacement**  
“It’s a plain bearing with no balls. Try it on a little turntable you spin by hand. Keep it off your skateboard.”

### 2. OPTIONAL · INTERPRETATION · What’s stuck?

> Stuck off the bed? Try a little more. Rattling? Try a little less.

The adjustment directions make sense for the gap between the rings. “Stuck off the bed” could sound like trouble removing the print. A first layer that spreads into the gap can also join the rings, so increasing Clearance alone may miss the cause. The full script mentions this at 2:01. A short caption can carry that advice without adding narration.

**Replacement**  
“Rings stuck together? Try a little more clearance. Rattling? Try a little less.”

**Caption**  
“Check the first layer. Keep the gap clear of brim material.”

**Manufacturer documentation** · Prusa explains [first-layer spread](https://help.prusa3d.com/article/elephant-foot-compensation_114487), [inner and outer brims](https://help.prusa3d.com/article/skirt-and-brim_133969?product=prusaslicer) and [how to adjust a moving fit](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 3. OPTIONAL · INTERPRETATION · Repeat the simulation label

> Outer ring turning (labeled simulated). […] Bearing turning again.

Only the opening shot explicitly calls for the label. The closing shot follows troubleshooting advice, so viewers could read it as the result of a successful print. If the label already carries over, no change is needed. [Layerling’s release notes](https://github.com/henmedia/layerling/releases/tag/v1.209.0) document the geometry. [Prusa’s printing guide](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) explains why actual fits vary.

**Replacement visual direction**  
“Show the outer ring turning again. Keep ‘Simulated’ visible both times.”

## 3. Claims that check out

| Short claim or visual | Label and verification | Evidence |
|---|---|---|
| New shape in a free browser design program | **OBSERVED FACT** · Layerling introduced Bearing in v1.209.0, within the companion’s update window. The editor is free and browser-based. | Project [release notes](https://github.com/henmedia/layerling/releases/tag/v1.209.0) and [README](https://github.com/henmedia/layerling) |
| One print, already assembled, no balls | **OBSERVED FACT** · The plain bearing prints flat as two separate concentric rings in one job. | [Layerling mechanics guide](https://layerling.com/guide/threads-and-mechanics.html), product documentation |
| Cutaway, interlocking profile and rotation | **OBSERVED FACT** · A section through the axis shows the inner ring’s raised V inside the outer ring’s groove. It restrains axial separation while allowing relative rotation. Animating the outer ring is consistent with this design. | Layerling documentation on [Section view](https://layerling.com/guide/view-and-workplane.html) and [Bearing](https://layerling.com/guide/threads-and-mechanics.html) |
| 45° slopes designed to print without supports | **OBSERVED FACT** · Correct in the documented flat orientation. “Designed to” accurately describes the intent without promising print success. | [Layerling guide](https://layerling.com/guide/threads-and-mechanics.html) and [Prusa overhang guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| 608, “8 / 22 / 7 mm”, presets and custom sizes | **OBSERVED FACT** · The order is bore diameter, outside diameter, then axial width. The editable dimensions match the nominal size of an SKF 608 ball bearing. The preset list is 608, 625, 688 and 6001. | [SKF specification](https://www.skf.com/hr/products/rolling-bearings/ball-bearings/deep-groove-ball-bearings/productid-608) and [Layerling release notes](https://github.com/henmedia/layerling/releases/tag/v1.209.0) |
| Clearance, “Start at four tenths” and “Clearance 0.4” | **OBSERVED FACT** · Clearance controls the gap between the rings. The fallback is 0.4 mm. Saved Printer play can prefill another value. “Start at” is advice and agrees with the companion. Set the field to 0.4 mm for the shot. | Layerling documentation on [Bearing](https://layerling.com/guide/threads-and-mechanics.html) and [Printer play](https://layerling.com/guide/printing.html) |
| Full video with more new features | **OBSERVED FACT** · The bearing chapter agrees on dimensions, geometry, settings, tuning and suggested uses. The full script also covers drawer rails, cable chains, French cleats and more. | Supplied [companion.md](companion.md), 0:17, 0:36, 2:01, 3:20 and 4:17. Publication status comes from the brief. |

## 4. Calculations rechecked

**OBSERVED FACT** · The Short gives specifications and a starting setting. It makes no derived numerical claim and mentions no temperatures.

- **CALCULATION** · The [608 dimensions](https://www.skf.com/hr/products/rolling-bearings/ball-bearings/deep-groove-ball-bearings/productid-608) give an inner radius of 8 ÷ 2 = 4 mm and an outer radius of 22 ÷ 2 = 11 mm. The radial span across both rings and the gap is 11 − 4 = 7 mm. Its equality to the 7 mm axial width is coincidental. Show width from bottom to top.
- **CALCULATION** · For the [V profile](https://github.com/henmedia/layerling/releases/tag/v1.209.0), a flank at 45° to the bed is 90° − 45° = 45° to the vertical axis. The two flanks enclose 45° + 45° = 90°. A 45° marker belongs on one slope.
- **CALCULATION** · Four tenths = 4 ÷ 10 = 0.4 mm. [Layerling offsets the sloping faces perpendicular to the slope](https://github.com/henmedia/layerling/releases/tag/v1.209.0). Across parallel 45° faces, a horizontal line spans 0.4 ÷ cos(45°) ≈ 0.57 mm. If showing a 0.4 mm dimension there, draw it square to the faces.
- **CALCULATION** · Using [Figure 1’s inch dimensions](https://www.govinfo.gov/content/pkg/CFR-2025-title16-vol2/pdf/CFR-2025-title16-vol2-part1501.pdf#page=3) and [NIST’s conversion](https://www.nist.gov/pml/owm/si-units-length), cylinder diameter = 1.25 × 25.4 = 31.75 mm and shallowest depth = 1.00 × 25.4 = 25.4 mm. Laid flat, the loose bearing fits because 22 < 31.75 and 7 < 25.4. This is a dimensional comparison, not a physical toy test.

## 5. What cannot be verified without a real demonstration

**HYPOTHESIS · UNVERIFIABLE without a print** · The rings will turn freely off a particular printer at 0.4 mm, stay captive under load and run quietly. A simulated turn shows how the parts move. To check the fit, print flat, inspect the first layer, hold one ring and turn the other. Check for play, then change only Clearance between trials. [Layerling’s pin test](https://layerling.com/guide/printing.html) measures how a separate pin fits a hole. It cannot show whether two rings printed together will fuse.

**HYPOTHESIS · UNVERIFIABLE without application testing** · A specific turntable will run smoothly and last under its intended load. A hand spin cannot establish load capacity, wear life or skateboard safety. [igus](https://www.igus.com/plastic-bearings/resources/plain-bearings-faq) documents how material, load and speed affect bearing life.

**OBSERVED FACT** · This review covered the scripts and published documentation. No slicer, printer or physical test was run. The visual checks cover the planned shots only.
