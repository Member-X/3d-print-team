# Fact-check: See Inside Your Model Before You Print (Short)

## 1. Overall verdict

The Section view workflow is supported by Layerling's official documentation, but the Short overpromises what a CAD cutaway proves about a printed lid. Its 0.2 mm figure agrees with the companion's intended clearance per side, although the actual model and footage were not supplied for verification. Correct the printed-fit guarantee, narrow the universal claim, and identify the dimension as a measured design gap: **1 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL findings**.

Scope: All seven narration sections and their proposed visuals were reviewed. Setup headers were excluded. The companion was checked only for coverage and consistency, without searching for the published video or independently fact-checking its other claims. Web sources below are official product or manufacturer documentation, accessed November 14, 2026; no forum or issue report is used as proof. No CAD application, slicer, printer, or physical experiment was run.

## 2. Findings ordered by severity

### 1. A section view does not establish that the printed lid will fit

**Script:** HOOK: “Will this lid actually fit? Don't print it to find out. Slice it open first.” CLOSE: “Find the problem on screen, not on the print bed.” Closing visual: “IT FITS BEFORE YOU PRINT.”

**Grade: MUST FIX**  
**Label: INTERPRETATION**, supported by **OBSERVED FACT** from official documentation.

**Why:** The opening and especially the closing graphic present a geometry inspection as proof of a successful physical fit. Prusa's manufacturer guidance explains that fit depends on geometry, orientation, calibration, settings and material, and calls for test prints. Layerling's own lid guidance also recommends a small printed box and lid to assess fit. A CAD gap alone cannot establish insertion force, retention or the as-printed clearance. The “slice” metaphor is acceptable once Section view is identified; it is not itself a factual error.

This also conflicts with the companion's qualification in WHY GAPS VARY, FIT TEST and READ THE TEST: that script explicitly calls for printing and trying a physical fit test. The Short can promote inspecting the design first without implying that this replaces testing.

**Replacement narration, similar length:**

- HOOK: “Does this lid have room to fit? Before printing, check the design. Look inside with a section view.”
- CLOSE: “Catch design problems before printing. Test the fit, and subscribe for more.”

**Replacement closing graphic:** “CHECK THE DESIGN BEFORE YOU PRINT.” The opening graphic “SEE INSIDE BEFORE YOU PRINT” can stay.

**Sources:** [Prusa: Modeling with 3D printing in mind, Tolerances and Iterations](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135); [Layerling: Breaking edges and hollowing bodies, Lid](https://layerling.com/guide/edges-and-hollowing.html). Companion evidence: local companion.md, sections named above.

### 2. “Anything” promises more than the examples establish

**Script:** OTHER USES: “It works on anything. Check wall thickness, threads, hinge pins, or how parts nest together.” Visual: screw-cap threads and a hinge knuckle with its pin hole.

**Grade: SHOULD FIX**  
**Label: INTERPRETATION.** The unrestricted universal is **UNVERIFIABLE** from the available documentation and demonstration.

**Why:** The listed uses are reasonable inspections of modeled geometry. They do not establish reliable checking of every object or every aspect of fit. A section exposes geometry at the chosen plane, so one favorable section does not prove that an entire assembly clears or operates correctly. The hinge-hole visual illustrates inspecting a hole; it does not by itself demonstrate pin fit or hinge movement. No specific unsupported software limitation is being asserted here.

**Replacement narration:** “Try it on other parts too. Inspect walls, threads, hinge holes, or how parts sit together.”

**Visual adjustment:** Keep the proposed examples. If retaining “hinge pins” in the narration, show a pin in the hole as well.

**Source:** [Layerling: View and workplane, Looking inside](https://layerling.com/guide/view-and-workplane.html), official documentation. The limits of what one displayed section establishes are the reviewer's interpretation, not a reported experiment.

### 3. Identify the 0.2 mm as the design clearance per side and substantiate the displayed number

**Script:** ZOOM: “Now zoom in. That orange step is the lid's lip, sitting inside the wall with a two tenths of a millimeter gap.” Visual: “LID'S LIP · 0.2 mm GAP.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT** for the documented setting and companion wording; **INTERPRETATION** for the presentation correction. The exact filmed gap is **UNVERIFIABLE** without the model or measurement evidence.

**Why:** Layerling documents its lid setting as “Gap per side,” with 0.2 mm as the Normal preset. The companion's LID section explicitly says “on each side,” and THE GAP repeats 0.2 mm. The Short's number is therefore consistent, but it should distinguish the intended design clearance from a measured printed result. Zooming and adding an arrow do not independently establish an exact dimension.

**Replacement narration:** “Zoom in. That orange step is the lid's lip, inside the wall, with a designed gap of two tenths of a millimeter per side.”

**Replacement label:** “LID'S LIP · DESIGN GAP 0.2 mm PER SIDE.”

**Visual verification:** Confirm the actual lid setting or show a section measurement across the adjacent lip and wall. Point the arrow into that space, not at the lip thickness or a vertical gap. A brief measurement overlay can preserve the existing narration length.

**Sources:** [Layerling: Lid fit settings](https://layerling.com/guide/edges-and-hollowing.html); [Layerling: Section view measurement](https://layerling.com/guide/view-and-workplane.html), official documentation. Companion evidence: local companion.md, LID and THE GAP.

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| “Layerling, a free CAD program in your browser” | **OBSERVED FACT:** supported. | [Official product page](https://layerling.com/), product documentation. |
| Turn on “Section view”; reveal the inside without physically cutting the model | **OBSERVED FACT:** correct feature name and function. | [Official view guide](https://layerling.com/guide/view-and-workplane.html), documentation. |
| Choose the cut direction and slide its position; show the cut moving through the assembly | **OBSERVED FACT:** axis selection and coarse/fine position controls are documented. | [Official view guide](https://layerling.com/guide/view-and-workplane.html), documentation. |
| Hide the cutting plane; striped cut faces identify solid regions | **OBSERVED FACT:** “Show cutting plane” controls visibility; “Hatched” is the initial cut-face mode. This describes CAD solids. | [Official view guide](https://layerling.com/guide/view-and-workplane.html), documentation. |
| Zoom in to inspect walls and gaps | **OBSERVED FACT:** zoom and section measurements are documented. Actual footage remains unverified. | [Official view guide](https://layerling.com/guide/view-and-workplane.html), documentation. |
| A push-in lid has a lip inside the wall; 0.2 mm is a documented per-side fit option | **OBSERVED FACT:** supported as design geometry and a setting, not proof of physical fit. | [Official lid guide](https://layerling.com/guide/edges-and-hollowing.html), documentation. |
| The Short agrees with the companion's section-view sequence and 0.2 mm number | **OBSERVED FACT:** CUTAWAY, CUT SETTINGS and THE GAP cover this sequence; LID defines the per-side gap. | Supplied companion.md, script evidence only. |

**INTERPRETATION, visual consistency:** The numbered cards 1 SECTION VIEW, 2 MOVE THE CUT and 3 HATCHED FACES agree with their sections. The proposed cutaway, hidden plane and zoom are consistent with the narration; the closing guarantee and dimension presentation need the changes above. Actual colors, arrow placement and rendered geometry cannot be checked from shot descriptions alone.

**OBSERVED FACT, companion coverage:** The supplied Short makes no explicit claim about what the full video covers and contains no spoken full-video referral. There is therefore no coverage promise to reject. Its topic is present in the companion; no conflicting names or numeric values were found. The printed-fit implication is the substantive consistency problem recorded in finding 1.

**INTERPRETATION, remaining checks:** “Like, share and subscribe” is a request, not a factual claim. No temperatures, angle measurements, dates, named people, or safety-sensitive physical procedures occur in the Short. The Fahrenheit-first rule is not applicable. No additional safety finding or unrelated missing-fact addition is warranted; the consequential missing distinction is design clearance versus verified printed fit.

## 4. Calculations rechecked

**CALCULATION:** “Two tenths of a millimeter” = 2 ÷ 10 mm = **0.2 mm**. The spoken value and overlay agree.

**CALCULATION:** For a centered lip between opposite parallel walls with 0.2 mm on each side, the opening exceeds the lip's outer span by 0.2 + 0.2 = **0.4 mm**. Equivalently, lip span = opening span − 0.4 mm. This is a conditional geometric clarification, not an additional dimension claimed by the Short and not a measured result. The per-side convention is confirmed by the [official lid guide](https://layerling.com/guide/edges-and-hollowing.html) and the companion's LID section.

There are no other numerical calculations in the Short. Card numbers are sequence labels. The companion's unrelated dimensions and calculations were not rechecked, as requested.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT status: UNVERIFIABLE:** Whether the specific model has the claimed 0.2 mm clearance, whether the orange feature is the intended lip, and whether the arrow marks the correct surfaces. Supply model dimensions or a measurement in the recorded scene; a hand-added label is not measurement evidence.
- **OBSERVED FACT status: UNVERIFIABLE:** Whether the proposed capture actually shows the documented controls, hatch mode, cut position and thread/hinge details clearly. Documentation establishes capability, not the contents of footage that was not supplied.
- **HYPOTHESIS:** The printed lid will fit and function as intended. Testing the actual mating parts is needed to establish this outcome; material and process variables affect fit. See [Prusa's manufacturer guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
- **INTERPRETATION:** A chosen section can expose a local gap or collision, but the proposed static views alone cannot establish unrestricted assembly movement or clearance everywhere. Inspect additional positions and, where operation is claimed, demonstrate that operation.

These are evidence limits, not additional graded findings. They do not imply that the demonstrated model or software has failed.
