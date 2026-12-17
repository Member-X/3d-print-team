# Fact-check: Christmas tree snack tray Short

## 1. Overall verdict

The core workflow is supported by Layerling's official documentation, and the Short's dimensions and slicer figures agree with companion.md. Add a food-contact precaution before presenting loose snacks in the PLA tray, and clarify image sizing and the evidence behind the print estimate. The supplied files establish consistency, but they do not verify the particular model, recorded actions, slice results, or finished print.

Reviewed December 5, 2026. Scope: every narration sentence and the single visual direction in script.md; companion.md was used only to check coverage and consistency. Setup metadata was excluded. Findings: **1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL**. Evidence below is official documentation or manufacturer source code unless explicitly identified as supplied script text; no forum or issue report is relied upon.

## 2. Findings ordered by severity

### 1. Loose snacks need a food-contact precaution

**Quoted line:** “Pretzels up top, chocolate in the middle, nuts at the bottom.” Also applies to the final “showcase” visual.

**Grade: MUST FIX. Label: INTERPRETATION**, supported by **OBSERVED FACT** from manufacturer documentation.

**Why:** The Short moves directly from a PLA print to loose food, without identifying suitable food-contact materials or a barrier. Prusa's guidance identifies additives, printing equipment and cleaning as food-contact concerns. The material name PLA alone does not establish that this finished tray is suitable. This is an unsupported safety implication, not proof that this specific tray is hazardous. Companion.md's “SNACKS AND SAFETY” section explicitly offers wrapped candy or a food-safe liner; omitting that qualification materially changes the takeaway for standalone viewers.

**Replacement narration:** “Use a food-safe liner for loose snacks, or fill it with wrapped candy.”

**Visual correction:** Show liners separating loose food from the printed walls and floor, or show individually wrapped candy. Add “FOOD-SAFE LINER OR WRAPPED CANDY.”

**Source:** [Prusa, Food safe FDM printing](https://help.prusa3d.com/article/food-safe-fdm-printing_112313) (manufacturer documentation). Companion comparison: “SNACKS AND SAFETY @7:45,” supplied companion.md, no public URL supplied or searched.

### 2. Picture width needs to be distinguished from the traced tray's width

**Quoted line:** “I set the picture to a hundred and eighty millimeters wide, and that sets the size of the tray.”

**Grade: SHOULD FIX. Label: INTERPRETATION**, supported by **OBSERVED FACT** from documentation and the supplied companion.

**Why:** Image sizing determines the trace's scale, but blank margins are not part of the traced shape. The wording can imply that any 180 mm image produces a 180 mm tray. Companion.md explicitly warns about this and reports 180 × 191 mm for this tree. Those figures are consistent with the Short, but not independently measured here.

**Replacement narration:** “I set the picture to a hundred and eighty millimeters wide, then check the traced tray's actual size.”

**Visual correction:** Keep the image's Width field distinct from any final tray dimensions. If using the companion's size label, show “IMAGE WIDTH 180 MM” and “TRAY 180 × 191 MM,” after confirming the model.

**Source:** [Layerling, A picture as template](https://layerling.com/guide/sketches.html) (official documentation: image size and tracing behavior). Companion comparison: “PICTURE INTO A SKETCH @1:00” and “ADD DIVIDERS @3:15.”

### 3. Exact slicer figures are unsupported by the supplied evidence

**Quoted line:** “Bambu Studio says about two hours forty-three minutes, and ninety-two grams of PLA.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Verification status: UNVERIFIABLE for this particular slice.**

**Why:** Both figures match companion.md, which identifies a P2S, the 0.20 mm Standard profile and Generic PLA. However, no slice, project, G-code or screenshot is supplied here. Bambu's source code supports estimated time and filament mass reporting, not these particular results. The existing “says about” wording already identifies an estimate appropriately; no extra verbal hedge is needed. The visual list currently omits the Bambu Studio result entirely.

**Replacement narration, once the original result is checked:** “For my P2S, Bambu Studio estimates two hours forty-three minutes and about ninety-two grams of PLA.”

**Visual correction:** Include the original slicing result and label it “P2S · 0.20 MM STANDARD · GENERIC PLA · ESTIMATE.” Check whether the quoted time is model time or total time, and whether the quoted mass includes preparation waste. Match the label to the actual displayed field. If the result cannot be substantiated, replace the numerical sentence with: “After export, Bambu Studio gives me an estimate for print time and filament use.”

**Source:** [Bambu Studio, GCode.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode.cpp) (manufacturer source code: estimated-time and filament-weight output around lines 2407–2419; volume-and-density mass calculation around lines 1745–1757). Companion comparison: “CHECK, EXPORT AND PRINT @6:15.” The public source cannot verify the creator's private slice.

### 4. Make both divider counts visible

**Quoted line:** “Open Hollow again, turn on Dividers, set two along, and you've got three sections.”

**Grade: OPTIONAL. Label: INTERPRETATION**, supported by **OBSERVED FACT** from documentation and **CALCULATION** below.

**Why:** Two separating dividers give three sections here when the other direction has zero dividers. Companion.md explicitly sets “Dividers across” to zero. Showing that field removes ambiguity without adding narration time. The guide also requires committing the preview with Hollow.

**Replacement narration:** “Open Hollow again, turn on Dividers, set two along and zero across, then click Hollow for three sections.”

**Visual correction:** Show “Dividers along 2,” “Dividers across 0,” the Hollow click and the resulting top view.

**Source:** [Layerling, Breaking edges and hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html) (official documentation: divider controls and confirmation). Companion comparison: “ADD DIVIDERS @3:15.”

## 3. Claims that check out

| Script claim or visual | Label and evidence type | Result and source |
|---|---|---|
| A black Christmas tree silhouette is available on Openclipart. | OBSERVED FACT; publisher listing | The companion identifies ploki's “christmas tree silhouette black,” which exists. [Exact artwork](https://openclipart.org/detail/312683/christmas-tree-silhouette-black). This verifies availability, not the creator's download history. |
| Openclipart pictures are free to use. | OBSERVED FACT; official licensing documentation | Its FAQ states CC0/public-domain licensing and permits commercial use and modification. The spoken wording is supported. [Openclipart FAQ](https://openclipart.org/share). |
| Layerling is free and runs in a browser. | OBSERVED FACT; official product documentation | Explicitly stated by the project. [Layerling](https://layerling.com/). |
| Start a sketch, Add Image, Trace, Dark shape, Apply; the outline becomes sketch points. | OBSERVED FACT; official documentation | These names and the editable-point result are documented. The full video specifies Extrude sketch. [Sketch guide](https://layerling.com/guide/sketches.html). |
| Finish sketch, set height, then Hollow with the top open. | OBSERVED FACT; official documentation | Body creation, height editing and open-top hollowing are supported. [Sketch guide](https://layerling.com/guide/sketches.html); [Hollow guide](https://layerling.com/guide/edges-and-hollowing.html). The particular 25 mm height and 2.4 mm wall are chosen inputs, not verified physical measurements. |
| 180 mm image width, 25 mm height, 2.4 mm walls, two along, three sections, 2 h 43 min and 92 g. | OBSERVED FACT; supplied script text only | All match the tree workflow in companion.md. Agreement does not independently confirm the build or slice. No conflicting numbers or product names were found. |
| “Full video's on the channel.” | OBSERVED FACT; supplied companion and user's publication statement | The companion covers the entire tree workflow, including the trace, hollowing, dividers and slice figures. The Short promises no additional topic absent from that script. Channel placement was not independently checked, and the published video was not searched. |
| Visual order: Openclipart → Add Image → Trace → Finish sketch → Hollow → Dividers → showcase. | INTERPRETATION; comparison of supplied text with official workflow | The sequence agrees with the narration. No separate numerical graphics are specified in the Short. Actual frames remain unverified; the food display and omitted slice evidence are covered above. |

The opening and closing “tray from a free picture” statements are supported as a documented workflow and match the companion's account; the specific production history remains unverified. Snack placement is a presentation choice, with the safety implication addressed in finding 1. There are no temperatures or angle claims in the Short, so there is no Fahrenheit-first or angle-reference correction. No unsupported frequency claim or misleading product comparison was found.

## 4. Calculations rechecked

| Item | Label | Independent arithmetic and limits |
|---|---|---|
| Two dividers, three sections | CALCULATION | Start with 1 connected compartment. Each complete separating divider adds 1: 1 + 2 = 3. This assumes no additional cross-dividers and a geometry where each wall actually separates one compartment. Confirm the tree result in top view. |
| Two hours forty-three minutes | CALCULATION | (2 × 60) + 43 = 163 minutes; 163 × 60 = 9,780 seconds. This checks the duration's representation, not the slicer's prediction. |
| Image width versus outline width | CALCULATION | At unchanged scale, outline width = 180 mm × (outline width in pixels ÷ image width in pixels). The companion's reported tree widths imply 180 ÷ 180 = 1 at its stated precision. The actual image/trace was not supplied for measurement. |
| 92 g of PLA | CALCULATION; numerical result UNVERIFIABLE | Bambu's code calculates mass as extruded volume in mm³ × density in g/cm³ × 0.001. Neither the slice's volume nor its configured density is supplied, so 92 g cannot be independently recalculated. [Source code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode.cpp). |

The 180 mm, 25 mm and 2.4 mm values are design settings, not calculations. There are no unit conversions in the Short to correct. No unrelated calculations from companion.md were audited.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT about available evidence; UNVERIFIABLE production history:** The creator's actual image selection, clicks and successful model construction require the original recording or project. Documentation proves tool capability, not that those actions occurred.
- **INTERPRETATION; UNVERIFIABLE model-specific result:** The exact outline size, successful 2.4 mm hollowing at narrow tree tips, and three usable compartments require inspection of the actual model or recording. A dimension field shows a requested setting; final geometry must be checked separately.
- **INTERPRETATION; UNVERIFIABLE slice-specific result:** The original result panel or saved slice can substantiate the quoted estimate without printing. Actual elapsed print time and material consumption require a physical print and appropriately defined measurements. No slicer or printer was run for this review.
- **INTERPRETATION; UNVERIFIABLE physical performance:** A render cannot establish finished dimensions, durability, usable snack capacity or successful printing. A physical demonstration can test those properties.
- **INTERPRETATION; UNVERIFIABLE food-contact suitability:** Showing snacks in the tray, or washing it once, cannot establish food-contact safety. That requires relevant material/process evidence and, where necessary, appropriate testing; the Short supplies none. Use the barrier or wrapped-food correction instead of implying certification. [Prusa guidance](https://help.prusa3d.com/article/food-safe-fdm-printing_112313).

No experiment is proposed in the Short. Its CAD and slicer displays can establish modeled settings and software estimates, not measured physical performance or food-contact safety. No experiments were performed in this review.
