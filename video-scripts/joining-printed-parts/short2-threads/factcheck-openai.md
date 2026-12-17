# Fact-check: Print Screws That Don't Snap

## 1. Overall verdict

The Short's modeling workflow is supported, and its promise of eight other joining methods matches companion.md. Its strength promise needs correction: favorable layer orientation does not establish that this particular glued bolt will hold up much better under unspecified loads, let alone never snap. Clarify the starting-clearance exception and millimeter units; the remaining narration and planned graphics are substantially consistent.

Review date: December 8, 2026. Reviewed all narration and visual directions, disregarding setup headers as evidence. The title and cover are considered only where they amplify the narration's strength claim. companion.md was checked for coverage and consistency only, without searching for or fact-checking the published video. No printer, slicer, mechanical test, or Layerling UI session was run. Source-code observations below refer to public commit `c40e73a6ce2de0d94193e519bfb885147beaa8dc`, not a verified recording of the video's application session.

## 2. Findings, ordered by severity

### 1. Strength improvement becomes an unsupported guarantee

**Script:** THE TRICK: “The layers run along the screw instead of across it, and it holds up much better.” Title: “Print a Screw That Won't Snap”; cover: “SCREW THAT WON'T SNAP”.

**Grade: MUST FIX. Label: INTERPRETATION.** The absolute title/cover promise makes this a release blocker. The narration's unqualified comparison also needs a narrower claim.

**Why:** The orientation explanation is sound for conventional filament printing. Stratasys documents directional differences in FDM mechanical properties. Layerling itself recommends this split and claims a large strength benefit, but its guide supplies no comparative test data for this M12 assembly. A published bolt study confirms that orientation matters, but used printed shafts with subsequently machined threads, not this glued construction. It cannot establish this bolt's performance. Prusa's manufacturer guidance also treats material, adhesive, and surface preparation as relevant to successful assembly.

An axial pulling benefit is a reasonable engineering expectation, not evidence of equal improvement in tightening torque, transverse shear, or every failure mode. **HYPOTHESIS:** this particular split-and-glued M12 bolt outperforms its upright counterpart. The magnitude is **UNVERIFIABLE** without representative testing. The hook's “can snap” is appropriately qualified and does not need changing. The safety concern is the promise of an unbreakable fastener, not the CAD operation itself.

**Replacement narration:** “The layers now run along the screw. That can help it resist pulling forces, but the glue joint matters too.”

**Replacement title:** “Print a Screw With Layers Along Its Length #Shorts”

**Replacement cover:** “LAYERS ALONG THE SCREW”

**Visual:** Keep “LAYERS ALONG ✓” as an orientation label. Show layer planes parallel to the shaft, without implying that a check mark certifies load capacity.

**Sources:** [Stratasys FDM FAQ](https://info.stratasysdirect.com/rs/626-SBR-192/images/SDM_FDM_FAQs_201912.pdf), manufacturer documentation; [Layerling, Threads for 3D printing](https://layerling.com/guide/threads-and-mechanics.html), developer documentation; [Doğan and Kamer, 2022](https://dergipark.org.tr/en/download/article-file/2549416), original experimental study; [Prusa, Modeling with 3D printing in mind](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation.

### 2. A new nut does not invariably start at 0.4 mm

**Script:** THE FIT: “A new nut starts at point four clearance and no play along the axis.” Visual: “Clearance (XY) 0.4 → 0.2”.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: developer documentation and source code.**

**Why:** Those are the documented built-in values, but saved printer play can override a new nut's XY clearance. Layerling's printing guide says the nut starts with twice the saved per-side play. Thus a viewer who has calibrated fit may see a different starting number. This is also an internal inconsistency in the Short's relationship to the companion: its THREE KINDS OF JOINT chapter explicitly says printed nuts can start from the printer's measured number. Zero for the axial setting is supported; it does not mean the assembled threads have literally no axial movement from other clearance.

**Replacement:** “Without a saved fit test, a new nut starts at point four millimeters clearance, with the axial play setting at zero.”

**Visual:** Retain 0.4 → 0.2 if the recorded field actually starts at 0.4. Add “BEFORE FIT CALIBRATION” to identify that starting state.

**Sources:** [Layerling, Your printer's play](https://layerling.com/guide/printing.html), developer documentation; [printerPlay.ts](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/printerPlay.ts), source code; [Layerling thread settings](https://layerling.com/guide/threads-and-mechanics.html), developer documentation. Local consistency evidence: companion.md, THREE KINDS OF JOINT and PRINTED THREADS.

### 3. The fit values need units

**Script:** THE FIT: “Layerling's guide suggests about point two to point three clearance, plus point two along the axis, so type those in.” Visual values have no stated units.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: developer documentation and source code.**

**Why:** The suggested numbers are correct, but they are millimeters. XY clearance is extra diameter, not a gap of that size on each side. With 0.2 mm XY clearance, the nominal radial allowance is 0.1 mm per side. The axial setting is a separate geometric adjustment, not an additional diameter allowance. A general audience should not have to infer the unit.

**Replacement:** “The guide suggests point two to point three millimeters across the diameter, plus point two along the axis. Start there.”

**Visual:** Show “Clearance (XY): 0.4 → 0.2 mm” and “Play along the axis (Z): 0 → 0.2 mm”. The shortened spoken name is fine; the full documented UI label includes “(Z)”. Choosing 0.2 from a suggested 0.2–0.3 range is consistent.

**Sources:** [Layerling, Threads for 3D printing](https://layerling.com/guide/threads-and-mechanics.html), developer documentation; [English UI labels and field explanations](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/messages.en.ts#L4274-L4281), source code.

### 4. Make the fit sample representative of the final split bolt

**Script:** THE FIT: “Then print a short test pair first.” This comes before the split-and-lay-flat instructions.

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: manufacturer documentation and developer source code.**

**Why:** A short test pair is useful, and the script does not falsely say it measures strength. However, an upright test screw checks a different printing orientation from the final split bolt. A representative fit check should include the split, alignment, and glued seam. Prusa explains that orientation affects printed results; Layerling's implementation specifically identifies misalignment of the two halves as a cause of nut jamming. This addition improves the test's relevance without requiring a new experiment in the narration.

**Replacement:** “Then test a short pair, with the screw split and glued the same way.”

**Visual:** Keep “PRINT A TEST PAIR”; illustrate or briefly preview the assembled split test screw with its nut.

**Sources:** [Prusa, Modeling with 3D printing in mind](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation; [Layerling boltSplit.ts](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/boltSplit.ts), source code.

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| Upright printed screws can fail along layers. | OBSERVED FACT. Supported for filament printing; “can” is suitable. | [Stratasys FDM FAQ](https://info.stratasysdirect.com/rs/626-SBR-192/images/SDM_FDM_FAQs_201912.pdf), manufacturer documentation. |
| Layerling can model an M12 screw and nut for printing. | OBSERVED FACT. The code includes M12 with nominal diameter 12 mm. The specific recorded model remains uninspected. | [threadGeometry.ts](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/threadGeometry.ts#L138), source code. |
| Suggested XY 0.2–0.3 and axial 0.2; print a small test pair. | OBSERVED FACT. These match the guide, with millimeter units and trial-setting status. | [Layerling thread guide](https://layerling.com/guide/threads-and-mechanics.html), developer documentation. |
| “Split lengthwise and lay flat” cuts through the screw axis and places both halves on their cut faces. | OBSERVED FACT. Correct feature name and documented behavior. The two-half visual matches. | [boltSplit.ts](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/boltSplit.ts), source code; [UI label](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/messages.en.ts#L7537), source code. |
| Upright means layers across the shaft; laying the halves flat puts layer planes along it. | INTERPRETATION. Correct geometry for planar filament printing. “Along” describes layer planes, not every individual extrusion path. | [Stratasys FDM FAQ](https://info.stratasysdirect.com/rs/626-SBR-192/images/SDM_FDM_FAQs_201912.pdf), documentation; [boltSplit.ts](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/boltSplit.ts), source code. |
| Centring pins start enabled and align the halves for gluing. | OBSERVED FACT. The UI initializes `boltPins` to `true`; pin generation supports alignment. The statement is valid for an untouched setting, not a previously unchecked control. | [ShapeInspector.tsx](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/components/workplane/ShapeInspector.tsx#L6981), source code; [boltSplit.ts](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/boltSplit.ts), source code. |
| “The full video has eight more ways to join parts.” | OBSERVED FACT plus CALCULATION. Nine chapters minus printed threads leaves eight: dowels, dovetail, lip, magnets, heat-set inserts, screw and nut, snap-fit, Hirth joint. | Supplied companion.md, primary script evidence only. No web search of that video. |
| Closing view: screw split, flat, awaiting glue. | INTERPRETATION. Consistent with the documented operation and the companion's PRINTED THREADS chapter. It is a CAD workflow endpoint, not evidence of a successful physical print. | [boltSplit.ts](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/boltSplit.ts), source code; companion.md. |

OBSERVED FACT, local comparison: the Short and companion agree on M12, the displayed 0.4 → 0.2 and 0 → 0.2 changes, the split command, alignment pins, and the layer-orientation explanation. Both repeat the broad strength claim; agreement between scripts does not independently validate it. No dates, people, places, or temperatures occur in the reviewed narration or graphics. Fahrenheit-first conversion is therefore not applicable. No additional concrete unsafe action was identified in the supplied visual directions; finding 1 addresses the material safety implication.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed. The Short contains no explicit strength calculation.

| Check | Arithmetic | Result and scope |
|---|---|---|
| Other joining methods | 9 total − 1 printed-thread method = 8 | Correct against companion.md. |
| Displayed XY change | 0.4 − 0.2 = 0.2 mm less diametral allowance | Correct numeric change; it does not establish better fit on a particular printer. |
| Nominal allowance per side | Before: 0.4 ÷ 2 = 0.2 mm. After: 0.2 ÷ 2 = 0.1 mm. | The per-side allowance halves. This is geometry, not a measured printed gap. |
| Displayed axial setting change | 0.2 − 0 = 0.2 mm | Correct. Do not add this to XY as if both described diameter. |
| Calibrated default, illustrative example | Saved per-side play 0.15 mm × 2 = 0.30 mm XY | Demonstrates why a new nut need not show 0.4 mm. The example is not a measurement of the user's printer. |
| Orientation reference | Shaft-to-bed angle: upright 90°, flat 0°. Change: 90° − 0° = 90°. | No angles appear in the script, but its two layer labels use a consistent shaft reference. |

Definitions: [Layerling printer-play documentation](https://layerling.com/guide/printing.html) and [UI field explanations](https://github.com/henmedia/layerling/blob/c40e73a6ce2de0d94193e519bfb885147beaa8dc/apps/web/src/lib/messages.en.ts#L4274-L4281). No percentage or multiplier for bolt strength can be calculated from the supplied material.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE; HYPOTHESIS:** The final glued M12 screw is substantially stronger than the upright version. A relevant comparison needs matched material, dimensions, print settings, nut engagement, and defined loading. Several samples per construction are needed to distinguish an improvement from an unusually weak or strong specimen. Axial pull, tightening torque, and transverse loading are different tests. No such test was performed here.
- **UNVERIFIABLE; HYPOTHESIS:** The proposed clearances yield a smooth, adequately snug fit on the intended printer. An assembled split test pair can check fit and alignment; it cannot establish load capacity or service life. A short pair also cannot guarantee that a longer thread will engage equally smoothly throughout.
- **UNVERIFIABLE; INTERPRETATION:** The actual footage shows M12, the stated initial fields, checked pins, and the correctly laid-out result. Only visual directions were supplied. These can be verified by inspecting the recording or project; no physical test is required for that narrower check. A CAD rotation cannot verify printability, successful bonding, or strength.
- **UNVERIFIABLE; HYPOTHESIS:** The selected adhesive and printed surfaces produce an adequate bond after curing. That requires the actual material, adhesive instructions, preparation, cure conditions, and representative assembly. [Prusa's assembly guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) supports treating those as relevant variables, not assuming the pins alone guarantee a sound joint.

Finding totals: **1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
