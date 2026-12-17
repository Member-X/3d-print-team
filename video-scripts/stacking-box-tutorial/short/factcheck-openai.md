# Fact-check: stacking-foot Short

## 1. Overall verdict

The Short's core explanation is supported by official documentation, and its promised full-video topics are present in companion.md. Correct the universal title, complete the Hollow workflow, and make the slicer advice conditional; the hook also has an optional clarification. The numerical labels agree with the narration and companion, but actual printed fit and stability remain unverified.

Reviewed 9 December 2026. Setup headers were excluded. Companion.md was used only for coverage and consistency, without searching for the published video or independently fact-checking its other claims. Evidence below is manufacturer documentation, official source code, or the supplied script; no finding relies on forum or issue reports.

## 2. Findings ordered by severity

### 1. “Any box” promises more than the feature supports

**Quote:** Title: “One Tick Makes Any 3D Printed Box Stackable #Shorts”; heading: “One Tick Makes Any Box Stackable”.

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: official documentation and supplied companion.**

**Why:** Stackable requires only the top open. “Any” ignores this restriction and the Short's own straight-wall qualification. Companion's THE PLAN also limits the geometry. Matching mating dimensions matter, as the calculation below shows.

**Replacement title:** “One Tick Makes These 3D Printed Boxes Stackable #Shorts”.

**Replacement heading:** “One Tick Makes These Boxes Stackable”.

The cover “ONE TICK = STACKABLE” can stay as shorthand for the demonstrated feature.

**Source:** [Layerling, Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html).

### 2. The procedure ends at a preview

**Quote, HOW:** “Select a plain box with straight walls and click Hollow. Then tick Stackable.” Later: “I set the foot to four millimeters tall.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official documentation.**

**Why:** The first click opens the panel. Changes remain a preview until the final Hollow click. Companion includes that confirmation in DIVIDERS and THE SECOND BOX; the Short omits it.

**Replacement for the foot-height sentence:** “I set Foot height to four millimeters, then click Hollow to finish.”

**Visual correction:** After the panel close-up, show the confirming click before the finished stack. Keep Top as the only open side.

**Source:** [Layerling, Hollowing bodies, steps and preview behavior](https://layerling.com/guide/edges-and-hollowing.html).

### 3. Compensation is a setting to check, not an unconditional switch

**Quote, FIT:** “That's not much, so turn on elephant foot compensation in your slicer, or a squished first layer can stop it fitting.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation and official source code.**

**Why:** The fit warning is sound. However, Prusa says its official profiles already enable compensation and excessive compensation can cause problems. Cura instead exposes a numerical Initial Layer Horizontal Expansion setting, using negative values for this purpose. The instruction should work for viewers whose profiles already compensate and whose slicer uses a different name. Companion's “setting to check” is better calibrated.

**Replacement:** “That's not much, so check your slicer's first-layer compensation. A squished first layer can stop it fitting, so adjust it if needed.”

**Visual replacement:** “CHECK FIRST-LAYER COMPENSATION”. If showing Cura, use its actual label, “Initial Layer Horizontal Expansion”. Don't present 0.25 mm clearance as a prescribed compensation value.

**Sources:** [Prusa, Elephant foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487); [UltiMaker Cura source, fdmprinter.def.json, xy_offset_layer_0](https://raw.githubusercontent.com/Ultimaker/Cura/main/resources/definitions/fdmprinter.def.json).

### 4. The foot locates the stack; the hook can sound like a lock

**Quote, HOOK:** “These two boxes drop into each other and can't slide off.”

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: supplied companion and documented geometry.**

**Why:** This is reasonable shorthand while the foot stays seated. It doesn't establish retention during lifting or tipping. Companion's THE SIDE CLIPS explicitly distinguishes stacking feet from clips that link the boxes. No lifting instruction in the Short creates a separate safety finding.

**Replacement:** “These two boxes nest together, and the foot keeps them lined up.”

**Visual:** The lowering shot and “STACKABLE” label can stay. Don't depict the foot alone lifting the lower box.

**Sources:** companion.md, THE SIDE CLIPS; [Layerling, Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| Hollow, Stackable, Foot height; narrower bottom foot | **OBSERVED FACT:** Names and mechanism match documentation. | [Layerling documentation](https://layerling.com/guide/edges-and-hollowing.html) |
| Four millimeters; panel “Foot height 4”; “4 mm FOOT” | **OBSERVED FACT:** Internally consistent with companion's THE STACKING FOOT and THE SECOND BOX. This is a chosen value, not a claimed default. | Supplied script.md and companion.md; actual recording unverified. |
| Forty-five-degree widening; “45°” label | **OBSERVED FACT:** Documented geometry matches. | [Layerling documentation](https://layerling.com/guide/edges-and-hollowing.html) |
| “Made to print upright without supports” | **INTERPRETATION:** Fair design-intent wording, not a guarantee. Prusa documents that overhang capability depends on nozzle and settings. | [Prusa manufacturer guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) |
| Quarter-millimeter room per side; “0.25 mm PER SIDE” | **OBSERVED FACT:** Correct nominal clearance for matching boxes. Dimension the horizontal gap at the straight foot, not across the slope or diagonally through a corner. | [Layerling documentation](https://layerling.com/guide/edges-and-hollowing.html); independent arithmetic below. |
| A squished first layer can prevent fitting | **OBSERVED FACT:** First-layer widening can interfere with close-fitting parts. | [Prusa documentation](https://help.prusa3d.com/article/elephant-foot-compensation_114487) |
| Full build includes dividers, latched lid and side clips | **OBSERVED FACT:** All three appear in companion's DIVIDERS, THE LID and THE SIDE CLIPS. | Supplied companion.md; no external publication lookup performed. |
| Orange box above blue; final two-box stack; full-video end card | **OBSERVED FACT:** Shot instructions agree with companion's THE SECOND BOX and STACK THEM UP. **INTERPRETATION:** The end card accurately describes supplied companion coverage. | Supplied scripts; finished footage and channel destination unverified. |

No temperature occurs, so Fahrenheit-first formatting needs no correction. No conflicting units, named people, dates or places occur in the reviewed narration. “That's not much” is a qualitative fit assessment supported by the first-layer warning, not an unsupported statistical claim.

## 4. Calculations rechecked

**CALCULATION: Clearance on opposite sides.** One quarter millimeter = 1 / 4 mm = 0.25 mm. Two opposing gaps total 2 × 0.25 = **0.50 mm**, not 0.25 mm across the entire width.

**CALCULATION: Consistency example using companion's stated dimensions.** Treat its 120 × 80 mm footprint and 2 mm walls as supplied inputs, not independently verified model measurements. Applying the documented foot rule:

- Opening width: 120 − 2 × 2 = **116 mm**.
- Opening depth: 80 − 2 × 2 = **76 mm**.
- Foot width: 120 − 2 × (2 + 0.25) = **115.5 mm**.
- Foot depth: 80 − 2 × (2 + 0.25) = **75.5 mm**.
- Centered gap per side: (116 − 115.5) / 2 = **0.25 mm**; (76 − 75.5) / 2 = **0.25 mm**.

These results agree with the Short. They require matching footprints and wall thicknesses; arbitrary boxes needn't have these gaps. [Geometry input: Layerling documentation](https://layerling.com/guide/edges-and-hollowing.html).

**CALCULATION: Angle reference.** tan(45°) = **1**, so rise equals horizontal run. The complementary angle is 90° − 45° = **45°**: horizontal versus vertical reference produces no numerical conflict here. Draw the angle in an orthogonal side section, with one ray horizontal and the other following the slope. A perspective camera angle isn't an angle measurement.

The Short contains no additional arithmetic. Its 4 mm height is an input, not a calculation. Companion-only elevation, mass and compartment calculations are outside this review's scope.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT, supplied-material limit: UNVERIFIABLE.** No model, recording or print was supplied. “I set” four millimeters and “here are the two boxes, stacked” cannot be confirmed as completed actions from scripts alone.
- **HYPOTHESIS: UNVERIFIABLE as a physical result.** The printed boxes will insert easily, retain adequate clearance and resist sideways displacement under intended loads. Test actual mating parts; a rendered lowering animation cannot establish friction, dimensional accuracy or resistance to tipping.
- **HYPOTHESIS: UNVERIFIABLE for this setup.** This model will print satisfactorily without supports on the intended printer. Inspect its sliced geometry and print it. General overhang guidance supports the design rationale, not a specific outcome. [Prusa guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
- **HYPOTHESIS: UNVERIFIABLE for this setup.** A particular compensation value will solve the fit. Compare measured base dimensions and actual assembly before and after adjustment; the nominal clearance isn't a calibration result. [Prusa compensation documentation](https://help.prusa3d.com/article/elephant-foot-compensation_114487).
- **INTERPRETATION: Demonstration limits.** A dimensioned CAD section can establish nominal geometry. A small corner sample can assess local fit, but cannot prove full-box fit or stack stability. A rotating render establishes neither.

The claim that the full video is “on the channel” is accepted as user-supplied publication context. Its actual listing and end-card link were not verified, in accordance with the instruction not to search for it. No slicer, printer or physical experiment was run.

**Finding count: 1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
