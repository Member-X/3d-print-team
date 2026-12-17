# Fact-check: Draw a 3D Print Part by Typing Numbers

## 1. Overall verdict

The Short's controls, dimensions and angle directions agree with official Layerling documentation, and its full-video promise matches the supplied companion. Add the missing Extrude sketch selection; optionally make the jump past intermediate base lines clearer. No MUST FIX factual error or specific unsafe instruction was found, but documentation and geometry alone cannot verify the actual footage or a successful print.

Scope: Reviewed every factual statement in the Short's narration and every planned visual, ignoring the setup headers as requested. Used companion.md only for coverage and consistency, without searching for the published video or independently fact-checking the companion. Web evidence is official product/manufacturer documentation; no forum, issue-report or study evidence is relied upon. The accessible Layerling guide is live documentation, not a verified snapshot of version 1.191.0; attempts to retrieve version-specific GitHub material did not succeed.

## 2. Findings ordered by severity

### 1. Name the sketch type before drawing

**Quoted line, HOW:** “Pick the Line tool and click a starting point.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence type: Official product documentation.**

**Why:** Sketch mode offers Extrude, Revolve and Sweep. The later solid and Height instructions require Extrude sketch, but the Short never selects it. The companion explicitly does so in SKETCH MODE. This is a missing prerequisite, not a wrong button name.

**Replacement:** “Choose Extrude sketch, then the Line tool, and click a starting point.”

**Visual adjustment:** Briefly show the Extrude sketch selection on the ground workplane before the typed-line clip.

**Source:** [Layerling, Starting a sketch](https://layerling.com/guide/sketches.html#starting-a-sketch). Local comparison: companion.md, SKETCH MODE.

### 2. Make the skipped base details clear

**Quoted line, HOW:** “Seventy at sixty-five degrees makes a back rest that leans back a little.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence type: Supplied scripts, checked against documented line-entry behavior and independent geometry.**

**Why:** The dimensions are correct. However, immediately following the 90 mm base example can suggest that the back rest is the next connected segment. In the companion, a 6 mm upward line and a 30 mm leftward line intervene. The planned clip may already show this adequately; the wording change only makes the abbreviated sequence clearer.

**Replacement:** “After the base details, seventy millimeters at sixty-five degrees makes the back rest lean back a little.”

**Visual adjustment:** Retain those two intervening segments, or make the edit visibly jump forward before labeling the back rest. Do not show the 70 mm segment starting directly at the base's right endpoint.

**Sources:** companion.md, LINES BY NUMBERS, for the actual sequence; [Layerling, Lines by numbers](https://layerling.com/guide/sketches.html#lines-by-numbers), for connected typed-line entry. See calculations below.

## 3. Claims that check out

| Script claim or visual | Label and result | Evidence |
|---|---|---|
| HOOK: no steady hand needed; “you can type every line”; typed phone-stand outline | **OBSERVED FACT:** Numeric entry supports this straight-line design. “Exact part” reasonably describes the CAD geometry, not guaranteed printed dimensions. | [Layerling keyboard shortcuts](https://layerling.com/guide/shortcuts.html), official documentation; [Prusa tolerances guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation. |
| HOW: Line, starting click, length, Tab, angle, Enter | **OBSERVED FACT:** Correct entry sequence; Enter commits the endpoint. | [Layerling keyboard shortcuts](https://layerling.com/guide/shortcuts.html), official documentation. |
| HOW: 0° right, 90° up, 180° left | **OBSERVED FACT:** Correct sketch directions, counterclockwise from right. These are not printer-overhang angles. | [Layerling, Lines by numbers](https://layerling.com/guide/sketches.html#lines-by-numbers), official documentation. |
| HOW visual: base 90 at 0°; back rest 70 at 65° | **CALCULATION:** Matches narration and companion. Both lengths are millimeters; 70 measures the sloping edge, not its vertical rise. | Script/companion comparison; calculations below. The narration supplies the units even though the visual shorthand omits them. |
| HOW: click the first point again; visual closing click | **OBSERVED FACT:** Correct closure action. | [Layerling sketch guide](https://layerling.com/guide/sketches.html), official documentation, “Closing or ending a line.” |
| FINISH: Finish sketch creates a solid; visual Finish sketch and Height 70 | **OBSERVED FACT:** Correct for the intended extruded outline. Height is editable after finishing; no separate pull operation is required. | [Layerling FAQ, sketch-body height](https://layerling.com/guide/faq.html), official documentation. |
| FINISH: solid lies on its side; 70 mm height is stand width | **INTERPRETATION:** Correct for a side profile drawn on the horizontal ground workplane and extruded perpendicular to it. | [Layerling sketch guide](https://layerling.com/guide/sketches.html), official documentation; geometric interpretation of the supplied design. |
| FINISH: “which is how this stand wants to print” | **INTERPRETATION:** Reasonable advice for this constant-profile filament-printing design: its side lies on the bed and the profile repeats through the width. This is not a claim that every stand or printing process needs this orientation. | [Prusa, Modeling with 3D printing in mind](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation on support and directional strength; application to this geometry is the reviewer's inference. |
| CLOSE and end card: full sketch walkthrough on the channel | **OBSERVED FACT, local comparison:** The supplied companion covers typed lines, closure, finishing and setting Height to 70 mm. Its 90 mm base, 70 mm back rest and 65° angle match. | companion.md, SKETCH MODE, LINES BY NUMBERS, CLOSING THE OUTLINE and FINISH SKETCH. Publication status is accepted from the user's statement, not independently checked. |

**INTERPRETATION, editorial review:** “Like, share and subscribe” makes no factual assertion. No temperature appears, so Fahrenheit-first formatting is not applicable. No unsupported statistical comparison, wrong product name, or additional safety-related omission was identified. The sketch-type selection is the only essential missing setup fact found; the Short need not repeat the companion's complete tutorial.

## 4. Calculations rechecked

**Label: CALCULATION throughout.** Independently evaluated using degree-to-radian conversion, radians = degrees × π / 180. The angle reference comes from [Layerling's official guide](https://layerling.com/guide/sketches.html#lines-by-numbers); dimensions and intermediate positions come from the supplied scripts. These are mathematical checks, not measurements from an application or print.

1. **Base:** Δx = 90 × cos(0°) = 90 mm; Δy = 90 × sin(0°) = 0 mm. Therefore its length is √(90² + 0²) = 90 mm, pointing right.
2. **Back-rest direction:** Departure from vertical = 90° − 65° = **25°**. “Leans back a little” is a reasonable qualitative description in the companion's side view; it does not mean 65° from upright.
3. **Back-rest displacement:** Δx = 70 × cos(65°) = **29.5833 mm**; Δy = 70 × sin(65°) = **63.4415 mm**. Check: √(29.5833² + 63.4415²) ≈ **70 mm**. The 70 mm label belongs along the sloping edge.
4. **Continuity with the companion:** Using its origin and intervening base lines, the back rest starts at (90 − 30, 6) = **(60, 6) mm**. Its top is (60 + 29.5833, 6 + 63.4415) = **(89.5833, 69.4415) mm**. If drawn immediately after the base instead, its top would be (90 + 29.5833, 0 + 63.4415) = **(119.5833, 63.4415) mm**, a different stand. This calculation checks the Short's continuity with its source clip, not unrelated companion claims.
5. **Width:** Extrusion distance = **70 mm** perpendicular to the side profile, so finished stand width = **70 mm**. The separate 70 mm sloping edge and 70 mm width are equal design choices along different directions, not a unit conflict.

There are no spoken sums, temperature conversions or other numerical calculations in the Short.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT status: UNVERIFIABLE from supplied text.** Actual footage, cursor actions, legibility, active sketch type, workplane placement and displayed units were not supplied. The written visuals are consistent subject to the setup and sequence notes above; this does not certify the final edit.
- **OBSERVED FACT status: UNVERIFIABLE for the exact installed version.** Current documentation supports the workflow, but operation and labels in version 1.191.0 need a version-specific source or recording. No Layerling session was run.
- **HYPOTHESIS, untested outcome:** This particular exported model should print successfully on its side with suitable filament-printer settings. A slicer preview can check the exported orientation and toolpaths; an actual print is needed to test adhesion, deformation, strength and phone fit. Manufacturer guidance supports testing designs and accounting for material and process variation: [Prusa modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
- **INTERPRETATION, demonstration limits:** Typing dimensions and showing a solid demonstrates CAD construction. It cannot establish manufactured dimensional accuracy, phone stability or superiority over other print orientations. The Short proposes no comparative test and reports no measured print result, so none is being rejected here.

No slicer, printer or physical experiment was run. Finding totals: **0 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL**.
