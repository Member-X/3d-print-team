# Fact-check: Draw Your Own Parts in Layerling

## 1. Overall verdict

The core sketch, extrude and revolve workflow is supported by Layerling’s documentation and version 1.191.0 source code, but the script needs corrections before recording. The clearest error is presenting a solid twisted star as a usable vase without creating a cavity; other findings concern stroke geometry, editing limitations, unsupported print-quality promises and chapter timing. This review checked every narration section and its proposed visuals, but did not run Layerling, a slicer, a printer or a physical experiment.

Scope: setup headers and end-of-file title/tag suggestions were excluded from the claim audit. Evidence was retrieved on December 4, 2026. Product behavior was checked against official documentation and source files pinned to v1.191.0; manufacturer guidance supports printing claims. No forum or issue report is used as decisive evidence, and repository tests were read only, not executed.

## 2. Findings ordered by severity

### 1. The twisted star is still solid

**Section / quote:** TAPER AND TWIST: “Together you get a twisted star vase, from one flat star.” The visual ends by orbiting a “twisted star vase.”

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence type:** Official documentation and source code.

**Why:** Extruding a filled star and changing its taper or twist changes the solid’s shape. None of the stated steps creates an opening, wall or floor around a cavity. A hollow-looking final visual would therefore show a result the instructions never produced. The separate vase example explicitly acknowledges this distinction.

**Replacement:** “Together you get a twisted star column, from one flat star.”

**Visual correction:** Show a solid column. If a usable vase is essential, add and verify an explicit hollowing step, or demonstrate an appropriate slicer vase-mode workflow.

**Sources:** [Layerling shape adjustments](https://layerling.com/guide/shapes.html); [extrusion and deformation implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts); [Hollow workflow](https://layerling.com/guide/edges-and-hollowing.html).

### 2. Point count does not establish printed smoothness

**Section / quote:** TIPS: “A curve through six well placed points prints smoother than one through sixty.” ROUNDED CORNERS: “Curves don’t need it.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Source code and manufacturer documentation. The six-versus-sixty print comparison is **UNVERIFIABLE** as written.

**Why:** The curve implementation uses neighboring point positions to calculate handles; point count alone does not determine curvature or printed finish. Sixty appropriately placed points need not print worse than six. Tessellation and print settings also matter. Similarly, a curved segment can meet another segment at a sharp junction. The tool’s restriction to straight-line corners does not establish that curves never need their joins smoothed.

**Replacement, TIPS:** “Use just enough points to shape the curve. Extra points can make unwanted bumps harder to control.”

**Replacement, ROUNDED CORNERS:** “This tool works where two straight lines meet. For curved joins, adjust the curve handles.”

**Visual correction:** Label the comparison “FEWER POINTS TO EDIT” and “MORE POINTS TO EDIT,” not a guaranteed print-quality ranking.

**Sources:** [smooth-handle implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchSmoothHandles.ts); [corner-treatment eligibility](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchFilletChamfer.ts); [tessellation settings](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchCadDeflection.ts); [Prusa’s modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 3. The stroke needs an explicit floor, and its centerline is not its bottom

**Section / quote:** THIN WALLS: “Draw the wall as one open line, to the left of the axis” and “you get the wall and the floor in one go.” Visual: “floor along the ground, then up the side”; stroke width 2.

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Source code; geometry calculated below.

**Why:** An open sidewall does not automatically produce a floor extending to the center. The line must include a bottom segment reaching the axis. Open strokes are centered on their drawn line, so a straight, 2 mm-wide floor stroke centered on ground level extends 1 mm below it. The new-revolve placement code uses the stroked outline’s bounds. The intended flat floor should also be drawn with Line, rather than relying on a flowing curve to remain flat.

**Replacement:** “Start on the axis, one millimetre above ground. Draw a straight floor outward, then curve up the side. Leave the top end open.”

Keep the following instruction to set a 2 mm stroke width.

**Visual correction:** Show the floor centerline at Y = 1 mm and the finished underside at Y = 0. Confirm that the section reaches the axis with no center hole.

**Sources:** [stroke implementation and defaults](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchStroke.ts); [stroke-to-revolve conversion](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts); [new-revolve placement, lines 7104–7109](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/LayerlingEditor.tsx).

### 4. “Only a closed outline” contradicts the later stroke example

**Section / quote:** CLOSING THE OUTLINE: “only a closed outline can become a solid.” PAYOFF repeats closed outlines as the general workflow.

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence type:** Official documentation and source code.

**Why:** Closure is required for the ordinary filled-area workflow. Stroke can turn an open line into a band that becomes a solid, precisely as THIN WALLS later demonstrates.

**Replacement:** “That closes the outline so its inside becomes solid. Later, Stroke will let us build from an open line too.”

**Visual correction:** Label this example “FILLED OUTLINE,” leaving the later open-stroke demonstration intact.

**Source:** [stroke geometry](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchStroke.ts).

### 5. Editing the sketch can remove the demonstrated hollowing

**Section / quote:** CHANGING IT LATER describes restored rounded edges; PAYOFF says, “you can open the sketch and change it whenever you like.” THIN WALLS subsequently uses Hollow.

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence type:** Official documentation and source code.

**Why:** The omitted limitation directly affects this tutorial: rebuilding a sketch discards a separate Hollow operation. Offset and deleted-face operations are also outside the fillet/chamfer replay path. A viewer could edit the demonstrated vase and unexpectedly restore a filled body.

**Replacement addition:** “Editing the sketch removes a separate Hollow operation, so hollow it again afterward.”

**Visual correction:** Put that note beside the Hollow example. A wall drawn into the sketch through Stroke is a different case.

**Source:** [treatment replay eligibility](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/edgeTreatmentHistory.ts).

### 6. Separate Parts does not always preserve individual sketches

**Section / quote:** CHANGING IT LATER: “click Separate Parts, and each outer outline becomes its own body, with its own sketch.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence type:** Source code.

**Why:** The implementation restricts separation by sketch to qualifying extrusions. Existing 3D edge treatments or a remaining body stretch disqualify it; the fallback is mesh separation, which does not promise an editable sketch for each outline. This matters immediately after a paragraph discussing 3D rounded edges. Rounding corners inside the original sketch is different from adding 3D edge treatments.

**Replacement:** “On an extrusion without 3D edge treatments or stretching, Separate Parts gives each outer outline its own editable body.”

**Visual correction:** Demonstrate this on a fresh extrusion containing separate outlines, before adding 3D treatments.

**Source:** [separatesBySketch and sketchOutlineParts](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchOutlineParts.ts).

### 7. Specify straight closure segments for the revolved vase

**Section / quote:** REVOLVE: “I’ll use Smooth Curve for the side of the vase” followed by “Then come back along the axis and close the outline.” Visual lists only Smooth Curve clicks and closure.

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Source code.

**Why:** Saying “for the side” is sensible, but the actual tool changes are missing. Keeping Smooth Curve active around the whole profile computes handles at the closing points too. A line that visually appears to connect two points on the axis need not remain straight between them. A rounded top or bottom also fails to demonstrate the intended flat surfaces reliably. This is a reproducibility gap, not proof that the unspecified profile must fail.

**Replacement:** “Draw the flat base with Line, then use Smooth Curve up the side. Switch back to Line across the top and down the axis.”

**Visual correction:** Show both tool changes and a straight axis closure before Finish revolve. Do not claim that crossing the axis always forces a mesh: v1.191.0’s implementation clips crossing geometry, despite older wording still present in the guide.

**Sources:** [smooth-curve handle construction](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchSmoothHandles.ts); [versioned revolve construction and clipping](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/cadSketchRevolve.ts).

### 8. The side-profile hole makes a sideways tunnel; filament savings are unmeasured

**Section / quote:** HOLES AND WINDOWS: “Now a window through the back rest, to save some filament.” Visual puts a rectangle inside the stand’s side profile.

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Source code and manufacturer documentation. The filament-saving outcome is a **HYPOTHESIS**, **UNVERIFIABLE** without slicing.

**Why:** This extrusion carries the inner outline across the stand’s entire 70 mm width. It makes a tunnel opening on the two side faces, not a front-to-back window through the broad surface supporting the phone. The wording could mean either, but the final graphic must show the actual result. Removing CAD volume also adds internal perimeter surfaces, so it does not establish a net filament saving for an unspecified infill and wall configuration.

**Replacement:** “Now a sideways opening through the back rest. We’ll compare filament estimates in the slicer to see whether it saves material.”

**Visual correction:** Orbit to show both side openings. If a front-to-back window is intended, demonstrate a separate cut through that face.

**Sources:** [extruded profile construction](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts); [regions and interior loops](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchCadProfile.ts); [Prusa layers, perimeters and infill relationships](https://help.prusa3d.com/article/layers-and-perimeters_1748).

### 9. Scope Smoothness to the exact revolve and distinguish the later helix

**Section / quote:** SETUP: “the one setting that makes curved parts print smoother.” SMOOTHNESS: “A round body is cut into lots of small flat pieces for the screen, the export and the print.” The section immediately adds Pitch.

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence type:** Source code and official documentation.

**Why:** Fine and Extra fine control tessellation of an exact revolved sketch body. They address visible faceting, not every cause of a rough print. Pitch produces a mesh helix, for which the relevant resolution control is Sides; the preceding exact-solid hollowing workflow no longer applies. Also, “the export” is too broad: the faceting explanation applies to mesh exports, not exact CAD geometry exported as STEP.

**Replacement, SETUP:** “the setting that reduces visible facets on a revolved part.”

**Replacement, SMOOTHNESS opening:** “For display and mesh export, this curved body becomes small flat faces. Fine or Extra fine makes those faces smaller.”

**Replacement addition after Pitch:** “The coil is a mesh. Use Sides for its resolution; Hollow won’t work on it.”

**Visual correction:** Show the mesh facets changing before Pitch, then the coil’s actual Sides control afterward.

**Sources:** [exact-revolve deflection settings](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchCadDeflection.ts); [Pitch bypasses exact CAD construction](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts); [revolve and helix guidance](https://layerling.com/guide/sketches.html); [exact bodies and STEP export](https://layerling.com/guide/shapes.html).

### 10. The chapter timings do not fit a consistent narration pace

**Section / quote:** REVOLVE begins at 6:40; THIN WALLS begins at 7:05. HOOK also promises: “Both take about a minute once you know where things are.”

**Grade: SHOULD FIX**  
**Label: CALCULATION**  
**Evidence type:** Supplied script, independently counted and calculated. No external speech-rate assumption is needed.

**Why:** REVOLVE contains 222 whitespace-separated words in 25 seconds: 532.8 words per minute, before demonstration pauses. Its neighboring sections require about 134 and 167 words per minute. The chapter labels therefore require an abrupt, very large pace change. “About a minute” is separately **UNVERIFIABLE** without defining and timing the operation; edited cuts cannot establish elapsed completion time.

**Replacement, HOOK:** “Once you know the tools, the steps are straightforward.”

**Timing correction:** Keep the explanation, time the recorded narration and screen actions, then replace the chapter timestamps. If the existing duration is fixed, shorten REVOLVE substantially rather than assuming the current text fits.

**Sources:** Supplied script.md, HOOK and chapter timestamps. No web URL can verify an unrecorded performance.

### 11. Clarify what changing the star’s point count entails

**Section / quote:** TAPER AND TWIST: “you can change the number of points later, and the taper and twist stay on.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence type:** Source code and official documentation.

**Why:** Keeping taper and twist through an extrusion-sketch edit is supported. However, a sketch star becomes ordinary points and segments. The shape menu’s point-count setting creates a new star; it is not an editable point-count parameter retained by the existing sketch star. The current sentence is possible through manual editing or replacement, but could suggest a control the viewer will not find.

**Replacement:** “You can reshape the star later, and the taper and twist stay on.”

**Visual correction:** Drag existing star points, or explicitly show replacing the outline if its number of tips changes.

**Sources:** [primitive creation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchPrimitives.ts); [preserving extrusion deformations](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts).

### 12. A hollow model is not proof of a watertight printed vase

**Section / quote:** THIN WALLS and the final vase payoff.

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Evidence type:** Manufacturer documentation.

**Why:** The script does not explicitly promise watertightness, so this is an optional practical omission, not a false statement. A nominal 2 mm wall in CAD does not itself verify that the printed object holds water.

**Replacement addition:** “If you’ll use it for water, test the printed vase for leaks first.”

**Visual correction:** Do not show an untested print holding water as demonstrated performance.

**Source:** [Prusa: Watertight prints](https://help.prusa3d.com/article/watertight-prints_112324).

## 3. Claims that check out

All rows below are **OBSERVED FACT** from the stated documentation or source code, except the explicitly marked geometric interpretation. These findings support the stated behavior, not a claim that this review operated the app.

| Section / claim group | Result and evidence |
|---|---|
| HOOK, SETUP, SKETCH MODE: sketching enables custom outlines; extrude, revolve and sweep are distinct operations; workplane determines the drawing plane | Supported. The two demonstrated workflows are appropriate categories. [Official sketch guide, documentation](https://layerling.com/guide/sketches.html). |
| Visible names | Sketch, 3D editor, Extrude sketch, Revolve sketch, Sweep sketch, Line, Arc, Smooth Curve, Add sketch shape, Rectangle, Circle, Star, Fillet corner, Chamfer corner, Construction line, Stroke, Build as a stroke, Finish sketch, Finish revolve, Edit sketch, Separate Parts, Taper, Twist & Lean, Smoothness, Fine, Extra fine and Pitch are supported names. Spoken “and” for “&” is harmless. Use “Sweep sketch” for the ribbon’s abbreviated “Sweep” visual. [English UI strings, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/messages.en.ts). |
| LINES BY NUMBERS: grid snapping, Shift increments, typed length/angle, Tab or “<”, Enter, blank angle and Escape | Supported, with snapping enabled. Shift prioritizes angle snapping, so a diagonal endpoint need not fall on a grid intersection. [Guide, documentation](https://layerling.com/guide/sketches.html); [polar input, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchPolar.ts). |
| LINES BY NUMBERS: Arc uses two endpoints and a third point; existing endpoints can join | Supported. [Arc implementation, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchArc.ts). |
| CLOSING THE OUTLINE: click first point to close; right-click or double-click to stop; displayed straight-line lengths and corner angles are editable | Supported. A closed outline’s displayed corner angle is an interior angle, not the line-drawing heading. [Guide, documentation](https://layerling.com/guide/sketches.html); [corner-angle implementation, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchAngles.ts). |
| ROUNDED CORNERS: inside fillets can reduce stress concentration; individual or multiple straight-line corners can be filleted or chamfered | Supported as a design principle and tool workflow. A particular 3 mm radius fitting this unfinished drawing still needs verification. [Stratasys FDM design guide, manufacturer documentation](https://www.stratasys.com/siteassets/sdm/resources/design-guidelines/fdm/fdm_design_guidelines_2017-1.pdf); [corner tools, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchFilletChamfer.ts). |
| HOLES AND WINDOWS: wholly nested outlines form holes; partly overlapping outlines merge; handles and numeric fields resize and place selections | Supported for the ordinary filled sketch. MERGES and HOLE labels match that example. [Profile regions, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchCadProfile.ts); [selection fields, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/SketchWorkspace.tsx). |
| FINISH SKETCH: builds the body; height is adjustable; failed open profiles can show red-ringed endpoints | Supported. [Finish handling, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/LayerlingEditor.tsx). |
| FINISH SKETCH: side printing repeats the stand’s side cross-section and keeps its bend within the layer plane | **INTERPRETATION**, geometrically sound for the stated untwisted extrusion on the base workplane. It does not eliminate layer interfaces across the width or prove strength. Side printing is a reasonable choice for the intended in-plane bending load. [Stratasys orientation guidance, manufacturer documentation](https://www.stratasys.com/siteassets/sdm/resources/design-guidelines/fdm/fdm_design_guidelines_2017-1.pdf). |
| CHANGING IT LATER: Edit sketch / double-click, current size, rebuild, conditional 3D fillet/chamfer restoration and Undo | Supported. Double-click assumes an unlocked body and the setting enabled. Equal edge count allows a restoration attempt, not a guarantee that any radius will fit arbitrary new geometry. [FAQ, documentation](https://layerling.com/guide/faq.html); [edge replay, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/LayerlingEditor.tsx). |
| TAPER AND TWIST: smaller top, rotation through height, deformation preservation after an extrusion edit | Supported. [Shape adjustments, documentation](https://layerling.com/guide/shapes.html); [deformation preservation, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts). |
| REVOLVE: left-side profile, interactive preview, front-view reference bodies, ground placement, larger radius farther from axis | Supported. “Anything round” is reasonable shorthand here for rotationally symmetric bodies, not arbitrary rounded objects. [Preview/workspace, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/SketchWorkspace.tsx); [placement, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/LayerlingEditor.tsx); [revolve geometry, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/cadSketchRevolve.ts). |
| THIN WALLS: the initial filled revolve is solid; an exact body supports Hollow; a 2 mm, top-open example and section view are appropriate | Supported, subject to the particular shape successfully hollowing. Stroke is also a valid alternative, with the floor correction above. [Hollow documentation](https://layerling.com/guide/edges-and-hollowing.html); [stroke construction, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/cadSketchStroke.ts). |
| SMOOTHNESS: finer tessellation adds triangles; positive Pitch makes a helix | Supported. A smooth render alone does not establish the printed surface finish. [Deflection settings, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchCadDeflection.ts); [helix generation, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchRevolve.ts). |
| ONE SKETCH, TWO BODIES: operation badge can change an existing sketch’s operation; an imported SVG profile can be revolved | Supported. The described badge click plus menu selection is an ordinary UI shortcut, not a literally single mouse event. Arbitrary artwork is not guaranteed to make a useful knob or vase. [Operation conversion, source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts). |
| TIPS: construction geometry is excluded from the solid; mirror shares axis points; a reference image can sit under the sketch | Supported. [Construction filtering](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchConstruction.ts), [mirror implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchMirror.ts), [image transforms](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchImageTransform.ts), all source code. |

The checklist, side-by-side payoff and outro/end-card instructions introduce no additional measurable claims beyond those audited above. “The part I use most” and “I only turn it up” are personal usage statements, not product facts.

Safety review: no hazardous physical procedure is instructed. The CAD stand has not been validated as a load-bearing print, and the vase has not been leak-tested. No temperatures appear, so the Fahrenheit-first requirement is not applicable.

## 4. Calculations rechecked

**Label for this section: CALCULATION.** Arithmetic and trigonometry were independently evaluated in JavaScript. These calculations do not constitute CAD execution, slicing or a physical test.

1. **Typed arithmetic:** 40 + 12.5 = **52.5 mm** when entered in the length field. The same numerical expression in an angle field would mean 52.5°. Expression support is documented in the [official guide](https://layerling.com/guide/sketches.html).

2. **Direction convention and snapping:** A full turn contains 360° / 15° = **24 snap directions**. Right, up, left and down correspond to 0°, 90°, 180° and 270°. The 65° backrest heading is **25° from vertical**, because 90° − 65° = 25°. It is not a 65° lean from vertical. Its parallel return direction is 65° + 180° = **245°**, so the supplied return-angle visual is correct. Use a horizontal reference for the 65° graphic, and release Shift for this typed angle. [Polar-coordinate implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchPolar.ts).

3. **Partial phone-stand coordinates:** Using the displayed sketch convention, with X right and Y up:
   - Start: (0, 0).
   - 90 mm at 0°: (90 × cos 0°, 90 × sin 0°) = **(90, 0)**.
   - 6 mm at 90°: add (0, 6), giving **(90, 6)**.
   - 70 mm at 65°: ΔX = 70 × cos 65° = **29.5833 mm**; ΔY = 70 × sin 65° = **63.4415 mm**.
   - The backrest endpoint is therefore **(119.5833, 69.4415) mm**, before the unspecified cap. It extends **29.5833 mm beyond the base’s right endpoint**.
   
   This is not proof of instability, but the visual must not put that endpoint directly above X = 90 or inside the base footprint. The cap width, return length, remaining base segments, lip width and hole dimensions are missing, so the full outline, wall thickness, fillet fit and stability cannot be calculated. A corner angle displayed after closure must not be confused with a 65° drawing heading. [Polar implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchPolar.ts); [interior-angle implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchAngles.ts).

4. **Extrusion direction:** The 70 mm backrest length and the 70 mm extrusion height are different dimensions. The latter becomes the stand’s width in its use orientation. For a straight extrusion with cross-sectional area A, volume is **V = A × 70 mm**. A nested opening of area Aₕ removes **70Aₕ mm³** of CAD volume. Neither A nor Aₕ is supplied, so no numerical volume or filament saving can be calculated. [Extrusion implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/editorSketchCad.ts).

5. **Stroke width and ground level:** A centered 2 mm stroke extends **2 / 2 = 1 mm** to each side of a straight centerline. A horizontal centerline at Y = 0 spans Y = −1 to +1 mm. Centering it at Y = 1 mm puts its underside at **1 − 1 = 0 mm** and its top at **1 + 1 = 2 mm**. This assumes the explicit straight floor segment recommended above. [Stroke implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchStroke.ts).

6. **Revolve radius and pitch:** At a given height, the profile’s distance r from the axis becomes the radius, so **diameter = 2r**. Moving that boundary outward by Δr increases diameter by **2Δr**, not Δr. Pitch 8 means **8 mm of axial advance per turn**; N turns advance **8N mm**. Total object height also includes the profile’s own vertical extent. The script supplies neither circle size nor turn count, so a coil’s total height and turn separation cannot be verified. [Revolve implementation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/sketchRevolve.ts).

7. **All other displayed dimensions:** Base 90 mm, base-end rise 6 mm, backrest 70 mm, lip height 10 mm, sketch fillet radius 3 mm, extrusion width 70 mm, star height 120 mm, wall/stroke width 2 mm and pitch 8 mm are design inputs. There is no conversion error, but they are not measured results. Show units for 3, 70, 120, 2 and 8 in the relevant controls or labels. A radius of 3 mm is not a diameter of 3 mm.

8. **Timing:** Counts use whitespace-separated narration tokens, including contractions as single words. This is a reproducible count, not a phonetic timing model.

   | Segment | Arithmetic | Required rate |
   |---|---|---:|
   | LINES BY NUMBERS | 241 words × 60 / 60 seconds | 241.0 words/min |
   | HOLES AND WINDOWS | 126 × 60 / 35 | 216.0 words/min |
   | CHANGING IT LATER | 140 × 60 / 35 | 240.0 words/min |
   | TAPER AND TWIST | 78 × 60 / 35 | 133.7 words/min |
   | REVOLVE | 222 × 60 / (425 − 400) | **532.8 words/min** |
   | THIN WALLS | 111 × 60 / 40 | 166.5 words/min |
   | All narration before OUTRO | 1,883 × 60 / 575 | 196.5 words/min |

   Total narration is **1,918 words**; the outro contributes 35 and has no specified ending timestamp. The claimed “about a minute” completion time has no recorded start, finish or elapsed-time evidence.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** The complete phone stand closes, accepts the 3 mm fillets and nested opening, fits the intended phone and remains stable under its load. The missing dimensions prevent a full geometric reconstruction. A real build and appropriate physical trial are needed.
- **HYPOTHESIS — UNVERIFIABLE:** The opening saves filament. Compare the same model with and without it using identical slicer settings; CAD volume alone is insufficient.
- **HYPOTHESIS — UNVERIFIABLE:** This vase profile hollows successfully at 2 mm, has a flat floor and gives the intended opening. Build the actual geometry and inspect a section. The documentation establishes capability, not success for unspecified coordinates.
- **HYPOTHESIS — UNVERIFIABLE:** Fine or Extra fine produces a visibly better print on this printer and material. Inspect the exported mesh and compare physical prints with other settings held constant. Shaded viewport images cannot measure printed roughness.
- **HYPOTHESIS — UNVERIFIABLE:** Either finished design takes about a minute. Record an uncut timed workflow with a defined start and end.
- **HYPOTHESIS — UNVERIFIABLE:** The narrator personally uses revolve most or raises Smoothness only on big round parts. The narrator must confirm those first-person statements.
- **INTERPRETATION:** The proposed screen visuals can demonstrate clicks, topology, placement and mesh faceting. They cannot by themselves demonstrate strength, leak resistance, actual filament consumption or real elapsed modeling time. A successful UI animation is not evidence that a printer or physical test was run.

No additional files were created for calculations, source downloads or demonstrations; source material and calculations were handled in memory.
