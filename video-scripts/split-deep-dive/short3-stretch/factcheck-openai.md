# Fact-check: Make a Downloaded Jar Taller

## 1. Overall verdict

The basic Stretch explanation is supported by Layerling's documentation, and the Short accurately describes what the supplied companion script covers. Before release, distinguish expected cap compatibility from a demonstrated screw-on fit, and clarify the height reference and the unsupported claim that no CAD file is available. The arithmetic is correct under the stated starting dimensions; the actual model, resulting mesh and printed fit remain unverified.

Reviewed on December 19, 2026. Scope: every narration claim and proposed visual in `script.md`, with `companion.md` used only for consistency and coverage. Setup instructions were not followed. No editor, slicer, printer or physical experiment was run; no model files or finished footage were supplied.

## 2. Findings ordered by severity

### 1. MUST FIX: An on-screen cap placement cannot establish a working printed fit

**Script:** “The grooves just got longer, and the thread at the top didn't change, so the same cap still screws on.” Also the HOOK and CLOSE jar-and-cap visuals, and “SAME CAP.”

**Label:** INTERPRETATION. **Status:** Physical fit is UNVERIFIABLE from the supplied material.

**Why:** Moving the upper region without reshaping it supports retaining the thread design. It does not establish that the particular printed jar accepts the cap. Prusa's manufacturer documentation identifies material, calibration, orientation and settings as factors affecting fit. A rendered cap can overlap a jar without any mechanical engagement being tested. The companion's planned on-screen check does not resolve this evidential gap.

This is a requirement to match the evidence to the claim, not a finding that the cap will fail. Retain the original wording if genuine footage shows the same physical cap screwing onto the stretched print. For a CAD-only demonstration, use the replacement below and show an unchanged cap model; do not imply a physical test occurred.

**Replacement:** “The grooves are longer, but the thread keeps its shape. The same cap should still screw on.”

**Visual replacement:** “+40 MM · THREAD SHAPE UNCHANGED.” A CAD assembly shot can illustrate the intended result, but should not be presented as a fit test.

**Sources:** [Layerling, Splitting and Stretch](https://layerling.com/guide/solids-and-holes.html) (official documentation); [Prusa, Modeling with 3D printing in mind, Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) (manufacturer documentation).

### 2. SHOULD FIX: Establish whether 60 and 100 mm refer to the body or the capped assembly

**Script:** “Eighty across and sixty tall”; “The jar is now a hundred tall.” HOOK visual: “Jar 60 -> 100 mm with the cap.” HOW visual repeats “60 -> 100 mm.”

**Label:** INTERPRETATION. **Status:** Exact dimensions and measurement endpoints are UNVERIFIABLE without the model or measured footage.

**Why:** The accessible 3DFinder search result reproduces a listing for MakerWorld model 2163353 with an 80 mm diameter and 60 mm height. It does not establish whether the height includes the lid. The original MakerWorld page could not be retrieved. The narration and visual could therefore measure different things, although no numerical contradiction is proven. The companion repeats these dimensions but is not independent verification.

Measure the body and the fully seated assembly separately. Use identical endpoints before and after. If the body alone measures 60 mm, keep the narration and put dimension arrows on the body, with the cap beside it. If only the assembled jar measures 60 mm, explicitly label both heights as assembled heights.

**Replacement if the assembled height is confirmed:** “With the cap on, it's sixty millimeters tall.” Later: “With the same cap on, it's now a hundred tall.”

**Replacement until measured:** “I'm adding forty millimeters to this jar.” Later: “The jar is now forty millimeters taller.” Use “+40 MM” without an unverified starting or final height.

**Sources:** [3DFinder's indexed copy of model 2163353](https://3dfinder.io/model/makerworld/2163353-barattolo-contenitore) (secondary catalogue, weaker evidence, not manufacturer documentation or a measurement). [MakerWorld model page attempted](https://makerworld.com/en/models/2163353-barattolo-contenitore) (creator/platform page inaccessible; not treated as verified evidence).

### 3. SHOULD FIX: “There's no CAD file” asserts an unverified absence

**Script:** “This jar is just an STL”; “There's no CAD file to change.”

**Label:** INTERPRETATION. **Status:** Download contents and availability of an original CAD file are UNVERIFIABLE.

**Why:** Neither the model download nor its complete file list was supplied or accessible. The companion names STL files, but that does not prove an editable source file is unavailable. Using an STL and having no source CAD file available are different claims. The tutorial does not need to establish the second one.

**Replacement:** “I'm working from an STL.” Replace the second sentence with: “I don't need the original CAD file.”

**Visual replacement:** If an STL-only label appears in reused footage, use “EDITING AN STL.”

**Sources:** [Layerling's official homepage](https://layerling.com/) (official documentation confirming STL import); [MakerWorld model page attempted](https://makerworld.com/en/models/2163353-barattolo-contenitore) (inaccessible, so it cannot establish the complete file inventory). No source found establishes the claimed absence.

### 4. SHOULD FIX: “Only works” confuses operation success with preservation of the wall profile

**Script:** “That only works where the wall runs straight in the direction you stretch. Put the plane through a curve, like the bottom of a bowl, and the shape changes.” Visual: “STRAIGHT WALL: OK.”

**Label:** OBSERVED FACT. **Evidence:** Official documentation, not an experiment.

**Why:** Layerling documents stretching curved sections too: the inserted section is straight. The restriction concerns preserving the existing profile, not whether Stretch operates. The next script sentence already describes that distinction.

**Replacement:** “Choose a straight section to keep the wall's profile. Cut through a curve, like a bowl's bottom, and you'll add a straight section.”

**Visual replacement:** “STRAIGHT WALL: PROFILE KEPT.” If reused footage shows a red cross on a bowl, label it “CURVED PROFILE CHANGES” rather than implying an unsupported operation.

**Source:** [Layerling, Splitting and Stretch](https://layerling.com/guide/solids-and-holes.html) (official documentation).

### 5. OPTIONAL: Explain “closed mesh” without suggesting the jar needs its lid attached

**Script:** “Stretch also needs a closed mesh.” Visual: “CLOSED MESH NEEDED.”

**Label:** INTERPRETATION. **Evidence:** Official geometry documentation applied to this open-top jar example.

**Why:** The requirement is sound. For a general audience, “closed” beside a jar and lid could suggest closing the container. It concerns gaps in the mesh surface enclosing the wall material. A jar can have an open mouth and a closed mesh when its inner and outer surfaces meet at the rim and base.

**Replacement:** “The mesh needs no gaps in its surface.”

**Visual replacement:** “CLOSED MESH = NO SURFACE GAPS,” with the cap beside the jar. A rim section can make the distinction clearer without adding narration.

**Sources:** [Layerling, imported-mesh requirements](https://layerling.com/guide/solids-and-holes.html) (official documentation); [Prusa, Make sure it is manifold/solid](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) (manufacturer documentation). The jar explanation is a geometric interpretation, not inspection of this particular STL.

## 3. Claims that check out

| Script claim or visual | Label and result | Evidence |
|---|---|---|
| Split contains Stretch; enter forty in Longer by, then apply Stretch. | OBSERVED FACT: supported. “Longer by” is a reasonable spoken abbreviation of the longer field label. | [Official Layerling guide](https://layerling.com/guide/solids-and-holes.html), documentation. |
| Z gives a level plane; place it halfway up. | OBSERVED FACT: Z is horizontal with rotations zero; the midpoint is an available placement. | [Official Layerling guide](https://layerling.com/guide/solids-and-holes.html), documentation. |
| Grooves lengthen while a thread wholly above the plane retains its shape. | INTERPRETATION: follows from the documented operation; this particular output is unverified. | [Official Layerling guide](https://layerling.com/guide/solids-and-holes.html), documentation. |
| Sixty plus forty gives one hundred; “+40 MM.” | CALCULATION: correct, subject to finding 2. | Independent arithmetic below. |
| “The full video stretches a box and a knurled grip too.” | OBSERVED FACT: the supplied STRETCH chapter includes both examples, including Pattern for the grip. | `companion.md`, supplied script, not an external study or demonstration. No web search for the companion was performed. |
| “This jar is the easy one.” | INTERPRETATION: a reasonable editorial comparison with the companion's compartment placement and patterned-grip workflow. No universal ease claim needs proving. | `companion.md`, STRETCH chapter. |
| Title's “Free CAD.” | OBSERVED FACT: supported. | [Layerling homepage](https://layerling.com/), official documentation. |

**Model attribution check — OBSERVED FACT about a secondary listing:** The indexed [3DFinder page](https://3dfinder.io/model/makerworld/2163353-barattolo-contenitore) associates model 2163353 with WebLabor Tecnologia e Passione, lists vertical grooves and a screw closure, and reports 80 × 60 mm and BY-NC. Its title is the Italian “Barattolo contenitore”; “Storage jar” is a reasonable English description, not a demonstrated naming error. These details are corroborated only by a weaker secondary catalogue here. The precise English MakerWorld title, original license terms and file inventory remain UNVERIFIABLE from the primary page. Keep the planned full creator credit, but check the original listing before finalizing the credit card; no license violation is inferred.

**Companion consistency — OBSERVED FACT from the supplied scripts:** The Short repeats the companion's creator name, jar dimensions, Z placement, 40 mm increase, 100 mm result and cap claim. It does not contradict the companion, but repetition does not verify those claims. The end card's “full video on the channel” matches the user's statement that the companion is already published; its actual link or channel placement was not inspected.

**Safety and units — INTERPRETATION from the reviewed script:** No unsafe action is proposed. The Short makes no food-contact, pressure, heat-resistance or load-bearing claim requiring an added warning. All specified lengths use millimeters, and there are no temperatures, so Fahrenheit-first ordering does not apply. There are no numerical angles to reconcile. For the Z demonstration, show zero plane rotations and the jar upright.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the script's assumptions. They are not measurements of the downloaded model.

| Quantity | Arithmetic | Conclusion |
|---|---|---|
| Final height | 60 mm + 40 mm = 100 mm | Correct if both heights measure the same object or assembly. |
| Increase shown in the hook and cover | 100 mm − 60 mm = 40 mm | “+40 MM” agrees with the narration. |
| Half-height plane, body assumed 60 mm tall with base at zero | 60 mm ÷ 2 = 30 mm | Plane at Z = 30 mm. A capped-assembly height alone does not establish the body's midpoint. |
| Ideal upward insertion at that plane | 30 mm + 40 mm = 70 mm; 60 mm + 40 mm = 100 mm | Insert spans Z = 30–70 mm; the translated upper region ends at 100 mm. |
| Diameter under pure Z insertion | 80 mm + 0 mm = 80 mm | Conditional geometric expectation, not an independent diameter measurement. |

For finding 2, let **h** be body height and **c** the seated cap's protrusion above it. The initial assembly is **h + c**; after insertion it is **h + 40 + c = (h + c) + 40 mm**. Thus an assembly verified as 60 mm becomes 100 mm if the same seating is retained, even when the bare body is not 60 mm. No cap protrusion value was supplied, so it must not be invented.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION — UNVERIFIABLE:** The first-person claim “I made it” and the actual 40 mm result require the author's before-and-after model or footage. Show the selected object's dimensions and the completed operation. A script describing footage is not footage.
- **INTERPRETATION — UNVERIFIABLE:** Whether the selected midpoint crosses straight inner and outer walls, whether the input is a valid closed mesh, and whether the output preserves the actual thread and grooves require inspecting the jar geometry. Compare the upper region after accounting for its translation; a distant exterior view cannot establish unchanged thread geometry.
- **HYPOTHESIS — UNVERIFIABLE:** The original cap will physically screw onto this taller print. Test the unchanged cap on the resulting print, showing engagement and seating. A CAD animation alone cannot resolve friction, clearance or printing error. See [Prusa's tolerance guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation.
- **INTERPRETATION — UNVERIFIABLE:** The final graphics, credit card, dimension-arrow endpoints, selected controls and end-card destination cannot be checked from directions alone. Review the completed footage against the wording and measurements above.

Separate documentary limitation: the model's available download formats and exact license require the original listing or supplied download inventory, rather than a printing demonstration. Current official documentation supports the workflow; it does not prove which software build appears in the author's recording.

**Finding totals: 1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL.**
