# Fact-check: A Lid From Any Box

## 1. Overall verdict

The demonstrated workflow is supported by Layerling's official documentation, but “any box” promises more than the Lip connector can deliver. The numbers and full-video promise agree with companion.md; “one click” and “would slide off” need narrower wording. Actual model dimensions, successful connector creation and printed fit remain unverified because no model, recording or physical demonstration was supplied.

Reviewed 19 December 2026. Scope: every narration claim and visual direction, plus the supplied title and cover claims. Setup headers were excluded. Companion.md was used only for content comparison, not independently fact-checked or searched for online. Evidence below is official documentation, a publisher's physics textbook, or the supplied scripts; no forum/issue reports underpin the conclusions. No CAD, slicer, printer or physical experiment was run.

## 2. Findings ordered by severity

### 1. “Any box” overstates the supported geometry

**Quoted material:** HOOK, line 8: “Any closed box can give you its own lid, and you don't have to measure a thing.” The visual says “A LID FROM ANY BOX”; the heading, title and cover repeat the universal.

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: official documentation, applied to the script's scope.**

**Why:** Layerling omits the lip on solid cut faces and walls thinner than about 1.8 mm. It also needs room behind the cut for the recess; unsuitable geometry can leave the connector out. Being closed is not sufficient. The specified hollow box is a plausible example, not proof of the universal. The no-measurement idea is reasonable for an existing model using a face-relative offset, but does not establish suitability for every box.

**Replacement narration:** “This hollow box can give you its own lid, without working out the cut height.”

**Replacement graphic and cover:** “TURN A BOX INTO A LIDDED BOX.” Use “A Lid From This Box” for the section heading. Use the replacement title in finding 2.

**Source:** [Layerling: Solids and holes, Splitting, Lip limitations](https://layerling.com/guide/solids-and-holes.html#splitting).

### 2. The title promises a one-click workflow that the Short itself disproves

**Quoted material:** Line 25: “Cut a Lid Off Any Box in One Click (Free CAD) #Shorts”.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: the supplied sequence and official documentation.**

**Why:** Opening Split, activating face picking, selecting the face, entering the offset, choosing Lip and applying the split are distinct interactions. The final apply action does not make the complete workflow one click. This finding concerns the supplied packaging, beyond the narration. “Free CAD” is supported.

**Replacement title:** “Turn a Hollow Box Into a Lidded Box in Layerling (Free CAD) #Shorts”.

**Sources:** [Layerling: Splitting workflow](https://layerling.com/guide/solids-and-holes.html#splitting); [official project README: free browser CAD](https://github.com/henmedia/layerling/blob/main/README.md). Internal evidence: script.md, lines 13–17.

### 3. A lid without a lip does not inevitably slide off

**Quoted material:** HOW, line 15: “A lid that just sits there would slide off, so under Connectors I pick Lip.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: publisher's physics textbook and official feature documentation.**

**Why:** A stationary lid can remain in place. Static friction can resist sliding; movement depends on applied forces and circumstances. The relevant design problem is that a plain seam provides no positive sideways location. “Could” preserves the practical point without claiming an inevitable outcome. Companion.md repeats the original sentence, so this is not a contradiction between the files.

**Replacement narration:** “A lid that just rests there could slide sideways, so under Connectors I pick Lip.”

**Sources:** [OpenStax Physics: Newton's first law and friction](https://openstax.org/books/physics/pages/4-2-newtons-first-law-of-motion-inertia); [Layerling feature guide: hollow-part lip connector](https://layerling.com/guide/features.html).

### 4. A brief fit-test reminder would distinguish a CAD assembly from a proven printed fit

**Quoted material:** HOW, line 16: “Split model, and the box has a lid that pushes into place.” Visuals show the lid lifting off.

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: manufacturer documentation; specific printed outcome UNVERIFIABLE.**

**Why:** The sentence is acceptable as a description of the intended CAD joint. It does not establish how tightly printed parts fit. Prusa documents that fit depends on geometry, orientation, calibration, settings and material, and recommends test prints. A lid-lifting animation cannot measure those effects. This is an optional practical addition, not evidence that the documented connector is wrong. Companion.md already advises printing a test seam in BEFORE YOU PRINT.

**Replacement narration:** “Split model gives us the lid. Print a small joint test to check the fit.”

**Alternative graphic, keeping the original narration:** “TEST THE PRINTED FIT.” Do not portray a CAD animation as a physical fit test.

**Source:** [Prusa: Modeling with 3D printing in mind, Tolerances and Iterations](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| A hollow box can remain closed on every side. | **OBSERVED FACT:** supported as a modeling capability. The particular box's 3 mm walls still require inspection. | Official documentation: [Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html#hollowing-bodies) describes a closed cavity and inward walls. |
| Split → Pick face → top face; plane moves onto it; From face appears. | **OBSERVED FACT:** the names and sequence agree with the guide. | Official documentation: [Splitting](https://layerling.com/guide/solids-and-holes.html#splitting). |
| Minus fifteen puts this horizontal cut 15 mm below the top; “-15 = 15 MM BELOW”. | **CALCULATION:** correct for the shown top-face setup in millimeters. | Official documentation: [face-relative offset](https://layerling.com/guide/solids-and-holes.html#splitting), plus section 4 below. |
| Lip is intended for hollow parts; a ring on one half enters the other. “LIP CONNECTOR” is an accurate graphic label. | **OBSERVED FACT:** the stated mechanism is supported, subject to finding 1. | Official documentation: [feature overview, Split](https://layerling.com/guide/features.html). |
| “Split model” applies the cut. | **OBSERVED FACT:** correct action name. | Official documentation: [Splitting](https://layerling.com/guide/solids-and-holes.html#splitting). |
| Pick face can align the cut to a sloped face without entering angles. | **OBSERVED FACT:** supported for a planar sloped face. No numerical angle is asserted. | Official documentation: [feature overview, Split](https://layerling.com/guide/features.html). |
| The visual specifies 120 × 80 × 60 with 3 mm walls and From face -15. | **OBSERVED FACT:** agrees with companion.md's PICK FACE visual and narration. This verifies agreement, not actual dimensions. | Supplied companion.md, PICK FACE @2:50. No external URL is appropriate for this local source. |
| “The full video shows three more jobs for the Split tool.” | **OBSERVED FACT:** companion.md contains Fit printer, Stretch and By colour, beyond the lid's Split in two mode. | Supplied companion.md: FIT PRINTER @6:00, STRETCH @7:45, BY COLOUR @9:20; no web search used. |
| “That lid is only the first trick.” | **INTERPRETATION:** reasonable teaser for what the Short introduces. The companion actually demonstrates the pen holder before the lid, so do not turn this into a literal “the full video's first demonstration” claim. | Supplied companion.md: SPLIT IN TWO @1:30 precedes PICK FACE @2:50. No correction needed to the idiomatic wording. |
| “Free CAD” in the title. | **OBSERVED FACT:** supported. | Official documentation: [project README](https://github.com/henmedia/layerling/blob/main/README.md). |

**INTERPRETATION — visual consistency:** PICK FACE, LIP CONNECTOR and the offset card agree with the narration. The below-top card belongs with the horizontal top-face shot, not a different sloped-face shot. The visual directions do not explicitly include the sloped-face demonstration; the companion has such a shot available. Actual graphics and end-card placement cannot be checked from directions alone.

**INTERPRETATION — safety and units:** No unsafe physical procedure is instructed, and no temperatures occur, so Fahrenheit-first formatting is not applicable. The box dimensions are consistent with millimeters in context; displaying “120 × 80 × 60 mm” would make the unit explicit. These are review checks, not additional graded findings.

## 4. Calculations rechecked

All entries are **CALCULATION**, independently recomputed from the script's stated dimensions. Assume a plain box with external dimensions 120 × 80 × 60 mm, uniform 3 mm inward walls, its bottom at z = 0, and a horizontal top at z = 60 mm. These are conditional geometry checks, not measurements of an actual model.

| Check | Arithmetic | Result |
|---|---|---|
| Cut position | 60 mm + (-15 mm) = 45 mm | Cut lies 45 mm above the bottom, 15 mm below the top. |
| Lid shell height before connector changes | 60 − 45 = 15 mm | Matches the companion's 15 mm lid height. |
| Lower shell height before connector changes | 45 − 0 = 45 mm; 45 + 15 = 60 mm | Original height accounted for. A protruding lip can increase the lower piece's bounding height. |
| Original cavity dimensions | 120 − 2 × 3 = 114 mm; 80 − 2 × 3 = 74 mm; 60 − 2 × 3 = 54 mm | Cavity is 114 × 74 × 54 mm under these assumptions. |
| Cut intersects the cavity | Inner floor z = 3 mm; inner roof z = 60 − 3 = 57 mm; 3 < 45 < 57 | Cut passes through the hollow region, not solely through the roof or floor. |
| Space below the roof at the cut | 57 − 45 = 12 mm | There is 12 mm between the cut and the inner roof before connector geometry. This alone does not establish the selected recess depth or successful generation. |
| Other Split jobs promised | 4 total modes − 1 demonstrated mode = 3 | Companion.md contains the three promised additional modes. |

The Short supplies no lip depth, lip width or clearance value, so a complete connector-dimension calculation is not possible. No numerical angles, temperatures or further calculations are asserted. Arithmetic within unrelated companion chapters was outside scope.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** The actual demonstrated box is 120 × 80 × 60 mm with a fully enclosed cavity and 3 mm walls. Show its dimensions and a section view. An opaque exterior or caption alone cannot establish the cavity or wall thickness. Official documentation confirms that a closed hollow body can look unchanged externally: [Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html#hollowing-bodies).
- **HYPOTHESIS — UNVERIFIABLE:** The recorded application produces the intended ring and recess on this particular box. Show the operation succeeding, the panel feedback and separated or sectioned results. Selecting Lip alone is not proof that a lip was created.
- **HYPOTHESIS — UNVERIFIABLE:** A printed lid seats fully, removes comfortably or resists sideways movement as intended. A CAD animation establishes none of these. A small joint test checks local clearance under its printing conditions; checking the complete lid requires the complete mating parts. This distinction follows from the geometry and size dependence in [Prusa's tolerance guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
- **HYPOTHESIS — UNVERIFIABLE:** The final footage shows the specified controls, offset and sloped-face behavior accurately. Documentation verifies the features, but no recording was supplied for frame-by-frame inspection.
- **OBSERVED FACT — verification boundary:** Companion.md contains the promised material. Whether the published upload and the eventual end card lead to that exact content was not checked; the user requested comparison with the supplied companion only.

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
