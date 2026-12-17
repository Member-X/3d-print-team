# Fact-check: Join a Hollow Part With a Lip

## 1. Overall verdict

The lip explanation is supported by Layerling's official documentation and agrees with the companion's lip chapter. The hook needs correcting because its floor-based dovetail explanation does not match the horizontal cut shown; the cutting sequence and wall label also need clarification. The full video contains eight other main joining methods, but the actual cup dimensions and printed fit remain unverified.

Reviewed December 8, 2026. Scope: every narration claim and visual instruction in `script.md`; `companion.md` checked only for coverage and consistency. Setup headers were excluded. Evidence below is documentation unless otherwise identified; no source-code inspection, slicer run, printer run or physical experiment was performed. No forum or issue report is used as evidence.

## 2. Findings ordered by severity

### 1. The floor explanation does not match the illustrated cut

**Quote:** “A dovetail won't work here. It would only fit in the thin floor.” HOW visual: “cut across Z”.

**Grade: MUST FIX. Label: INTERPRETATION.**

**Why:** A horizontal cut halfway up the described cup intersects its walls, not its floor. The floor therefore cannot carry a connector across this seam. Layerling documents dovetail eligibility in terms of available cut-face material, not a blanket prohibition on hollow objects. Without the model and settings, the categorical claim that a dovetail cannot work here is **UNVERIFIABLE**.

**Replacement:** “We're cutting across the hollow middle, so let's use a lip around the wall to line the halves up.”

**Visual:** Show the horizontal plane crossing the wall above the floor.

**Companion check:** The companion's DOVETAIL chapter contains the same floor explanation. Repetition establishes consistency between the texts, not correctness for this Short's illustrated cut. The replacement preserves the companion's recommendation to use a lip.

**Source:** [Layerling: Solids and holes, Splitting](https://layerling.com/guide/solids-and-holes.html) (official documentation). The cut-plane conclusion is geometric reasoning from the supplied visual instructions.

### 2. Choose the connector before committing the cut

**Quote:** “In Layerling, select it, click Split, and cut across the middle. Then set Connectors to Lip.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** “Cut ... Then set” can tell viewers to commit too early. Split opens a preview; connectors are configured before Split model applies it.

**Replacement:** “In Layerling, select it and click Split. Set the plane across the middle, choose Lip under Connectors, then click Split model.”

**Visual:** Show plane placement, connector selection and the final button in that order.

**Source:** [Layerling: Solids and holes, Splitting](https://layerling.com/guide/solids-and-holes.html) (official documentation).

### 3. The wall graphic turns an approximate threshold into an exact one

**Quote:** Narration: “about one point eight millimeters or thicker.” Visual: “WALL ≥ 1.8 mm”.

**Grade: SHOULD FIX. Label: OBSERVED FACT.**

**Why:** The guide supports an approximate 1.8 mm requirement. The graphic drops that approximation and looks like a precise pass/fail guarantee.

**Replacement graphic:** “MIN. WALL: ABOUT 1.8 mm”. Keep the narration.

**Source:** [Layerling: Solids and holes, Lip](https://layerling.com/guide/solids-and-holes.html) (official documentation).

### 4. A brief clearance cue would help viewers reproduce the fit

**Quote:** “You just push them together.”

**Grade: OPTIONAL. Label: INTERPRETATION.**

**Why:** This correctly describes assembly, but an animation cannot establish printed fit. Layerling recommends testing mating parts because the required clearance depends on the printer. This is a useful practical omission, not a reason to hedge every geometry claim.

**Replacement:** “Check the fit, then push them together.”

**Visual:** A short caption can say “TEST A SMALL JOINT FIRST”. Use a small pair retaining the actual mating geometry and intended print settings.

**Source:** [Layerling: Preparing for 3D printing, Wall thickness, clearance and chamfers](https://layerling.com/guide/printing.html) (official documentation).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| “This cup is three hundred millimeters tall, and it's hollow”; “300 mm · HOLLOW” | **OBSERVED FACT, supplied text only:** narration, graphic and companion agree. Actual asset remains unverified. | `companion.md`, A LIP FOR HOLLOW PARTS; no public URL or asset supplied. |
| Split; Connectors = Lip; horizontal Z cut | **OBSERVED FACT:** names and orientation are documented. See finding 2 for sequence. | [Official documentation](https://layerling.com/guide/solids-and-holes.html). |
| Inner-wall ring and matching recess; bottom ring and top half descending | **OBSERVED FACT:** documented geometry; the ring belongs to Z− for the stated cut. | [Official documentation](https://layerling.com/guide/solids-and-holes.html). |
| “The inside stays smooth, and the outside keeps its shape” | **OBSERVED FACT:** supported as intended assembled geometry, not a guarantee of printed surface finish. | [Official documentation](https://layerling.com/guide/solids-and-holes.html). |
| Approximate wall requirement and warning before splitting | **OBSERVED FACT:** supported. See finding 3 for the graphic. | [Official documentation](https://layerling.com/guide/solids-and-holes.html). |
| “A lip lines things up, but it doesn't really lock”; closing ring close-up | **INTERPRETATION:** consistent with the documented slip-in geometry; no positive axial latch is described. | [Official feature overview](https://layerling.com/guide/features.html). |
| “If it has to stay put, glue it”; “HAS TO STAY? GLUE IT” | **INTERPRETATION:** reasonable assembly advice; no particular adhesive or load rating is promised. | [Prusa assembly guide](https://blog.prusa3d.com/the-great-guide-to-gluing-and-assembling-3d-prints_44908/) (manufacturer-authored blog, practical guidance; weaker than a product-specific bond specification). |
| “The full video has eight more ways to join parts” | **CALCULATION:** correct for its nine main methods. | `companion.md` chapter inventory; arithmetic below. |

**OBSERVED FACT, supplied-text comparison:** The Short agrees with the companion on the cup's stated height, lip construction, approximate wall requirement, warning and glue advice. It promises no additional full-video coverage. The end card's actual destination is not supplied; the companion was not searched online or independently fact-checked.

**INTERPRETATION, safety review:** The supplied Short contains no explicit drinking, food-contact, watertightness or load-bearing claim and no unsafe adhesive-handling procedure. Calling the object a cup does not establish suitability for drinking; that would require separate evidence. [Prusa's food-contact guidance](https://help.prusa3d.com/article/food-safe-fdm-printing_112313) (manufacturer documentation) treats food-contact suitability as a separate materials and processing question. No safety finding is assigned on an assumed use.

**OBSERVED FACT, supplied text:** There are no temperatures or numerical angles in the Short, so Fahrenheit-first formatting and angle-reference consistency have no applicable entries. Millimeters are used consistently.

## 4. Calculations rechecked

1. **CALCULATION: eight other methods.** The companion's main chapters are dowels, dovetail, lip, magnets, heat-set inserts, screw and nut, printed threads, snap-fit and Hirth joint. Count = 9. Excluding lip: **9 − 1 = 8**. Plugs and self-tapping screws appear as variants within chapters, not extra main chapters. Source: supplied `companion.md`.
2. **CALCULATION: midpoint of the stated cup.** Assuming an upright 300 mm cup with its bottom at Z = 0: **300 mm ÷ 2 = 150 mm**. The horizontal plane is 150 mm above its bottom, so it does not pass through the described thin floor. This is a consistency calculation, not a measurement of the missing model. Do not infer that both finished pieces are exactly 150 mm tall: the connector projects beyond the cut.
3. **OBSERVED FACT:** 1.8 mm is a documented approximate requirement, not a calculation supplied by the script. There are no other arithmetic claims or unit conversions to redo.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT about the evidence gap; UNVERIFIABLE:** The actual cup's 300 mm height, cavity and wall thickness. Show its dimension field and a measured section through the intended joint. A turning model and added label alone do not measure them. [Layerling's section-view documentation](https://layerling.com/guide/view-and-workplane.html) describes viewing the interior without changing the model.
- **OBSERVED FACT about the evidence gap; UNVERIFIABLE:** Exact connector placement, successful split and warning behavior in the footage's software build. Current documentation supports the described behavior; no footage, project file or runtime test was supplied.
- **OBSERVED FACT about the evidence gap; UNVERIFIABLE:** The claim that this exact cup cannot take a dovetail. Inspect its cut face and configured connector dimensions in the actual model; a lip demonstration does not test the alternative.
- **INTERPRETATION; UNVERIFIABLE for this print:** Push-fit effort, seam alignment and physical smoothness. Print and assemble a representative joint. Moving CAD halves together illustrates geometry but does not measure dimensional accuracy, friction or warping. [Layerling's printing guide](https://layerling.com/guide/printing.html) recommends a small mating-part test.
- **INTERPRETATION; UNVERIFIABLE for this assembly:** Retention force and glued-joint strength. Those require physical tests with the chosen material, adhesive, cure and loading conditions. No numerical strength claim is made, so such tests are not required to retain the basic alignment explanation.

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
