# Fact-check: A Crystal Snowflake Ornament from One Box

## 1. Overall verdict

The Short's main CAD explanation is supported, and its dimensions, ornament name and full-video promise agree with companion.md. Fix the universal claim about printers and the hook's description of what gets copied; making the branch rotation reference visible would also help. The actual footage, model and print were not supplied, so the specific print outcome and recorded screen values remain unverified.

Reviewed on November 28, 2026. Scope: every narration sentence and every written visual direction in script.md, excluding setup headers. companion.md was used only for coverage and consistency, not independently fact-checked or searched online. Evidence below is official documentation, inspected source code, scientific educational documentation, or the supplied scripts; no forum or issue report is relied upon. Source code was read, not executed.

## 2. Findings ordered by severity

### 1. A scheduled filament change does not work on every printer

**Quoted line:** “Add a filament change where the letters start, and any printer can do red and white.”

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence: manufacturer and firmware documentation.**

Prusa documents layer-based color changes using M600. Marlin documents that M600 requires its advanced pause feature, so inserting a filament-change instruction is not universally sufficient. A compatible filament printer can make this design in two colors without an automatic multi-color unit, but the printer needs a supported pause/change/resume workflow. The same overstatement appears in the companion; agreement does not validate it.

**Replacement:** “If your filament printer supports mid-print changes, swap to white at the first layer of letters.”

**Visual:** Keep the red body and white name. If showing the slicer, show the change immediately before the first letter layer using the target printer's supported workflow.

**Sources:** [Prusa, Color change](https://help.prusa3d.com/article/color-change_1687); [Marlin, M600 Filament Change, Notes](https://marlinfw.org/docs/gcode/M600.html).

### 2. The repeated object is a three-box arm, and six includes the original

**Quoted line:** “This snowflake ornament is really one box, copied six times.”

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; CALCULATION**  
**Evidence: official documentation, source code and internal script comparison.**

The later narration selects one main box plus two branch boxes. That three-box motif becomes six arms; the hexagon, name and loop are additional geometry. Layerling's count includes the original, so Count 6 adds five copies. The hook compresses two different counts into a misleading literal claim, although the later “One arm becomes six” is correct.

**Replacement:** “This snowflake starts with three boxes, shaped into one arm and repeated around the middle.”

**Visual:** Briefly show the complete three-box arm before the six-arm result. The existing cut to SNOW2 can remain if SNOW3 follows clearly.

**Sources:** [Layerling, Patterns: row and circle](https://layerling.com/guide/select-and-arrange.html); [Layerling source, shapeArray.ts, count and circleStepDegrees](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/lib/shapeArray.ts). Local evidence: script.md, PATTERN; companion.md, BRANCHES AND THE PATTERN.

### 3. Make the branch rotation reference explicit

**Quoted line:** “Two smaller boxes, shaped the same way and angled sixty degrees outward, make the side branches.”  
**Visual:** “SNOW3 branches.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence: supplied companion and official documentation.**

The companion specifies rotations of −60° and +60° about Z. The Short does not identify the axis or starting orientation. An absolute rotation field is not automatically the angle between two finished parts, especially if their original long axes differ. This is a clarity issue, not a demonstrated numerical error: the scene was unavailable.

**Replacement:** “Two smaller boxes, shaped the same way and turned sixty degrees each way around Z, make the side branches.”

**Visual:** Show “About Z: −60° / +60°” with the original box orientation visible. Do not label the physical branch-to-arm angle without checking it in the scene.

**Sources:** [Layerling, Placing and adjusting shapes, rotation and dimensions](https://layerling.com/guide/shapes.html). Local evidence: companion.md, BRANCHES AND THE PATTERN, including its SNOW3 visual direction.

**Finding totals: 1 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL.**

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| Six-sided center, 30 mm across; SNOW1 hexagon | **OBSERVED FACT, document comparison:** agrees with the companion's six-sided Polygon set to 30 × 30 mm. These are design inputs, not measurements of the print. The Short does not claim a regular hexagon or specify a corner-to-corner diameter. | companion.md, THE SNOWFLAKE: A HEXAGON; [official shape documentation](https://layerling.com/guide/shapes.html). |
| Box width 34, length 9, height 6; SNOW2 “34 x 9 x 6” | **OBSERVED FACT, document comparison:** numbers and order agree with the companion. Millimeters carry through from the preceding sentence. Actual screen values remain unverified. | companion.md, A CRYSTAL ARM FROM A BOX; [official shape documentation](https://layerling.com/guide/shapes.html). |
| Narrow Along, End width 1.6, blunt outer end | **OBSERVED FACT, source code/documentation:** the tool narrows both sides toward the selected end. A nonzero end width leaves a finite tip width. This supports “blunt point” geometrically, not a guarantee that every ridge is safe to touch. | [official guide](https://layerling.com/guide/shapes.html); [source, narrowCrossWidth and narrowEndWidth](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/lib/slopeAlong.ts). |
| Slope Along, Sides lowered 4.5, middle stays high | **OBSERVED FACT, source code:** confirmed. “Sides Lowered” exists under Slope Along, and sideDrop lowers the long edges while retaining center height. Its omission from the public guide's short description is not evidence that it is nonexistent. | [English labels and help text](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/lib/messages.en.ts#L3264); [inspector field](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/components/workplane/ShapeInspector.tsx#L5707); [side-drop implementation](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/lib/slopeAlong.ts). |
| Faceted arm “catches the light like a crystal”; orbit on facets | **INTERPRETATION:** reasonable visual analogy to the described ridged geometry, not a claim that plastic has crystal optics. The actual highlight effect needs the footage. | Same side-drop source above; script.md's requested orbit. |
| Two smaller boxes use the same shaping method | **OBSERVED FACT, document comparison:** the companion applies Narrow Along and side lowering to both branches. “Same way” need not mean identical dimensions. | companion.md, BRANCHES AND THE PATTERN; same tool sources above. |
| Select three, Pattern → Circle → Count 6 → Create; one arm becomes six | **OBSERVED FACT, documentation/source code:** supported for a full circle with copies turning with it. SNOW4 should visibly retain Total angle 360°, Copies: Turn with circle, and center at the hexagon's center. | [official pattern documentation](https://layerling.com/guide/select-and-arrange.html); [pattern source](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/lib/shapeArray.ts). |
| A neat star-shaped snowflake has six arms because of water's six-sided arrangement | **OBSERVED FACT, scientific educational documentation; INTERPRETATION of scope:** the sixfold lattice explanation and classic stellar form are supported. Rare twelve-branched forms are documented. “Almost always” is qualitative here, limited to neat star-shaped flakes; no numerical prevalence was verified. This does not require a hedge on the supported core explanation. | [UCAR, Snowflakes](https://scied.ucar.edu/learning-zone/storms/snowflakes); [Kenneth Libbrecht, Snowflake Science](https://snowcrystals.com/science/science.html); [Caltech-hosted guide, stellar and twelve-sided forms](https://www.its.caltech.edu/~atomic/snowcrystals/class/class-old.htm). |
| Name on top allows two colors without a multi-color unit | **OBSERVED FACT, manufacturer documentation; INTERPRETATION for this design:** layer-based manual changes support this method if only the letters remain above the change height. The companion places text above its center platform. The loop and final model still need checking. | [Prusa, Color change](https://help.prusa3d.com/article/color-change_1687); companion.md, NAME AND LOOP. |
| “This one's for Alijah”; red ornament, white name, loop | **OBSERVED FACT, document comparison only:** spelling, colors and placement match the companion's narration and visuals. Neither a recipient's identity nor the physical object's appearance is independently established by the scripts. | companion.md, NAME AND LOOP. |
| Full build includes a twisted tree and spinning gyroscope | **OBSERVED FACT, document comparison:** the companion contains the snowflake build, TAPER AND TWIST, and the gyroscope build and spinning visual directions. No numerical or name contradiction was found in this promise. Publication and actual motion were not independently checked. | companion.md, relevant build sections. |

**INTERPRETATION, visual consistency:** the written SNOW1–SNOW5 sequence follows the spoken operations and contains no conflicting numeric label. The Short's Print check direction makes no specific claim about its warning count, so no warning result should be invented. Actual frames were not available.

**INTERPRETATION, safety and omissions:** no explicit unsafe operation or temperature instruction appears. A finite tip width is not a sharp-edge or durability test. The printer-compatibility condition in Finding 1 is the material missing qualification; no additional safety narration is warranted by the supplied text. Fahrenheit-first formatting is not applicable because there are no temperatures.

## 4. Calculations rechecked

There are no written equations in the Short. These implied relationships were independently recalculated; they do not represent a slicer run or physical measurement.

| Item | Label and arithmetic | Conclusion |
|---|---|---|
| Six-arm pattern | **CALCULATION:** 360° ÷ 6 = 60° between neighboring main arms; 6 − 1 = 5 newly added arm motifs. | Count 6 includes the original. This spacing is distinct from each branch's Z rotation. |
| Boxes in the arm pattern | **CALCULATION:** 1 main box + 2 branch boxes = 3 boxes per motif; 3 × 6 = 18 box-derived components before joining. | Neither the complete ornament nor the repeated motif consists of one box. This does not count the center, name or loop. |
| Lowered arm edges | **CALCULATION:** 6 mm − 4.5 mm = 1.5 mm edge height above the flat base; middle remains 6 mm. | Consistent with the side-drop implementation, assuming no additional longitudinal slope. |
| Narrowed tip | **CALCULATION:** 9 mm − 1.6 mm = 7.4 mm total width reduction; 7.4 ÷ 2 = 3.7 mm inward on each side at the tip. | Applies when narrowing toward Right along the 34 mm dimension, as the companion specifies. |
| Letter-height consistency | **CALCULATION, companion comparison only:** text starts at 6.5 mm; 6.5 + 1.2 = 7.7 mm nominal text-top height. | Confirms text above the center platform. A layer number cannot be calculated without layer heights and slicing choices; select the first letter layer in preview. |

Sources for interpretation of these inputs: [Layerling geometry source](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/lib/slopeAlong.ts), [pattern source](https://github.com/henmedia/layerling/blob/974767b316f724d9c1ab0579a2956e11ceba85df/apps/web/src/lib/shapeArray.ts), and the cited sections of the supplied scripts.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, UNVERIFIABLE from supplied material:** “it prints flat with no supports” is plausible for this geometry, but the actual mesh, loop attachment, text support, slicing and successful print are unavailable. Check the exact model in its slicer and document a support-free print. This is a specific design claim, so it need not become a broad disclaimer once demonstrated.
- **OBSERVED FACT, documentation:** Print check examines geometric risks; it does not print the object or establish physical success. A screenshot of its result cannot prove adhesion, strength or finish. Its actual SNOW5 result is **UNVERIFIABLE** here. Source: [Layerling, Checking the print](https://layerling.com/guide/printing.html).
- **HYPOTHESIS, UNVERIFIABLE:** a single red-to-white change colors only the name. Verify that no part of the loop or other body geometry continues into the letter layers, and demonstrate the chosen printer's change/resume process. A finished two-color object alone does not prove which printing method produced it. Source for the method: [Prusa, Color change](https://help.prusa3d.com/article/color-change_1687).
- **INTERPRETATION, UNVERIFIABLE:** the planned orbit should show the facets, and the real clip should show the matching Alijah ornament and loop. The written visual directions are not footage. Likewise, physical branch-to-arm angles cannot be measured from the narration's rotation values alone.
- **HYPOTHESIS, UNVERIFIABLE:** the loop survives handling and the ridges are comfortable to touch. Neither the 1.6 mm tip width nor Print check establishes those properties. The script does not claim a load rating or child-safe product, so no such claim should be added.

No CAD editor, slicer, printer or experiment was run for this review. Public source was inspected at commit `974767b316f724d9c1ab0579a2956e11ceba85df`; that confirms implemented behavior, not the precise software version used in the footage.
