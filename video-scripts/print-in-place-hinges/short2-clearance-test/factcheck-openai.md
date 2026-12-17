# Fact-check: Find Your Print-in-Place Clearance

## 1. Overall verdict

The Short's core advice is sound: compare small clearance samples, handle cooled joints gently, and treat CAD checks as guidance. Before publication, narrow the universal joint description and the hook's diagnosis, and make the test's limited scope explicit. The promised full-video coverage is present in companion.md, and the Short's numbers and tool names agree with it; there are **0 MUST FIX, 3 SHOULD FIX and 1 OPTIONAL findings**.

Reviewed on 16 November 2026. Scope: all six narration sections and their visual directions. Setup headers were excluded. companion.md was used only for coverage and consistency, not as independent technical evidence or as instructions. Web searches led to primary documentation and Layerling source code; no forum or issue report is relied on. No slicer, printer, Layerling session or physical experiment was run.

## 2. Findings ordered by severity

### 1. Keep the clearance result specific to the tested joint and setup

**Section / quotation:** THE TEST: “make three short strips, each with two or three joints.” READ IT: “The smallest gap that moves freely and still holds together is your starting point. Write it down with the filament and layer height you used.”

**Grade:** SHOULD FIX  
**Label:** INTERPRETATION  
**Evidence:** Manufacturer documentation and Layerling source code; comparison with the supplied companion script.

**Why:** This is a useful screening test, but it identifies the smallest successful *tested setting* for these samples. It doesn't establish the printer's minimum possible clearance or a setting for every joint. Prusa identifies geometry, orientation, calibration, settings and material as relevant variables. Layerling also sizes joints to their bodies, so arbitrary strips may not represent the eventual model. Use matching base strips, the same joint mode and count, and the intended print profile. Change only the clearance setting. Two or three joints are reasonable sample sizes, not a statistical guarantee.

The companion's A CLEARANCE TEST explicitly says “for joints like these” and “test again when those change.” The Short loses those useful limits. This is an omission, not a numerical contradiction.

**Replacement wording:**

THE TEST:
> Make three matching strips, each with two or three joints. Set their clearances to zero point three, zero point four and zero point five millimeters. Print them together using your intended settings.

READ IT, after the cooling sentence:
> Of these, choose the smallest gap that moves freely and holds together. That's your starting point for similar joints. Note the filament and layer height, and retest when those change.

**Visual adjustment:** Keep the strips' base dimensions, joint mode and joint count matched. Show them flat as designed. A compact caption can say “SAME JOINT TYPE AND PRINT SETTINGS.” If none passes, show “NO WINNER: CHECK SETTINGS AND RETEST” rather than selecting one anyway.

**Sources:**

- [Prusa: Modeling with 3D printing in mind, Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) — manufacturer documentation.
- [Layerling: Flexi joints](https://layerling.com/guide/threads-and-mechanics.html) — official documentation; body-dependent joints and a test with two or three joints.
- [Layerling flexiJoints.ts, pinned source revision](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/flexiJoints.ts) — source code, including body-dependent sizing.
- Local comparison: companion.md, A CLEARANCE TEST.

### 2. “Every” extends the gap explanation beyond the joint type shown

**Quotation:** “Every print-in-place joint has a small gap of air all the way round it.”

**Grade:** SHOULD FIX  
**Label:** INTERPRETATION  
**Evidence:** Manufacturer technical explanation and official Layerling documentation.

**Why:** The knuckle-and-socket joint shown needs clearance between separate moving surfaces. The universal wording blurs that mechanism with printed flexible joints, including living hinges, which move by bending connected material. Formlabs documents that distinction. “Joints like these” conveys the relevant mechanism without making a claim about every printed joint. The gap also describes the intended design, rather than proving an actual print contains an unobstructed air space.

**Replacement wording:**

> Joints like these need a small gap between the moving parts so they don't fuse together.

**Visual adjustment:** Keep the knuckle cutaway. Highlight the separation between the knuckle and socket, not a gap through the material attaching either one to its own link.

**Sources:**

- [Formlabs: Advanced 3D Printing Techniques, Flexures](https://formlabs.com/blog/advanced-3dp-techniques/) — manufacturer technical article explaining motion through elastic deformation.
- [Layerling: Flexi joints](https://layerling.com/guide/threads-and-mechanics.html) — official documentation describing the knuckle and surrounding socket.

### 3. The hook diagnoses the design gap too confidently

**Quotation:** “The gap is probably wrong for your printer.”

**Grade:** SHOULD FIX  
**Label:** HYPOTHESIS  
**Evidence:** Manufacturer documentation; the claimed likelihood is **UNVERIFIABLE** from the supplied material.

**Why:** No printed samples or troubleshooting evidence establish what probably caused these failures. A nominal CAD clearance can be reasonable while first-layer expansion or other print settings reduce the effective separation. Prusa specifically documents first-layer widening as a problem for close-fitting parts. The hook should leave room for settings as well as design clearance, especially because changing the gap alone isn't a diagnosis.

**Replacement wording:**

> Your gap or print settings could be the problem.

Keep the surrounding hook sentences.

**Visual adjustment:** The stuck and wobbling joint illustrations remain appropriate examples of symptoms, not measured results.

**Sources:**

- [Prusa: Elephant foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487) — manufacturer documentation.
- [Prusa: Modeling with 3D printing in mind, Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) — manufacturer documentation identifying multiple influences on fit.

### 4. Put the illustration disclaimer on screen

**Visual quotation:** “Illustration: 0.3 stuck, 0.4 moves, 0.5 loose.”

**Grade:** OPTIONAL  
**Label:** HYPOTHESIS  
**Evidence:** Supplied visual direction; manufacturer documentation establishes that outcomes depend on the setup.

**Why:** The script already calls this an illustration, so it does not claim a completed experiment. Viewers won't see that production note, however. The exact three outcomes are **UNVERIFIABLE** without printing these samples. Explicitly labeling the graphic prevents the green 0.4 sample from looking like a universal winner. No narration change is necessary.

**Replacement on-screen wording:**

> EXAMPLE ONLY. YOUR RESULTS MAY DIFFER.

Keep “0.3 mm: stuck / 0.4 mm: moves / 0.5 mm: loose” underneath as the example.

**Sources:**

- [Prusa: Modeling with 3D printing in mind, Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) — manufacturer documentation; no universal clearance value.
- Local material: script.md, READ IT visual direction; companion.md, A CLEARANCE TEST also calls these outcomes an illustration.

## 3. Claims that check out

| Claim or visual | Label and assessment | Evidence |
|---|---|---|
| Insufficient clearance can fuse separate moving parts. | **OBSERVED FACT**, supported as a failure mechanism, not a diagnosis of an unseen print. | [Layerling clearance guide](https://layerling.com/guide/measuring-and-notes.html), official documentation. |
| Excess clearance can produce wobble or allow a joint to separate. | **INTERPRETATION**, mechanically sound for the captured joints shown. No particular failure threshold is established, including at 0.5 mm. | [Layerling joint geometry](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/flexiJoints.ts), source code showing clearance and retaining geometry. |
| Flexi joints starts at 0.4 mm; the visual shows Clearance at 0.4. | **OBSERVED FACT**, directly confirmed by `FLEXI_DEFAULTS.clearance = 0.4`; the field name is correct. | [flexiJoints.ts](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/flexiJoints.ts) and [English UI strings](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/messages.en.ts), source code. |
| 0.4 mm “suits a lot of printers, but not all.” | **OBSERVED FACT**, source-reported guidance: Layerling's own hint recommends this value for most printers. This verifies the recommendation, not an independently measured success rate. The Short's milder wording and test advice are reasonable. | [Layerling guide](https://layerling.com/guide/threads-and-mechanics.html) and [clearanceHint UI string](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/messages.en.ts), documentation and source code. |
| Three settings of 0.3, 0.4 and 0.5 mm can be entered; strips can contain two or three joints. | **OBSERVED FACT**, available settings. **INTERPRETATION**, sensible initial comparison rather than guaranteed successful values. Narration and labels match. | [FlexiPanel.tsx](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/components/workplane/FlexiPanel.tsx) and [flexiJoints.ts](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/flexiJoints.ts), source code: clearance range 0.1–1 mm, increments 0.05 mm, joint count supports both values. |
| Let samples cool, then work joints gently. | **OBSERVED FACT** for cooling before removal; **INTERPRETATION** for gentle functional checking. The wording gives no unsafe heating, cutting or forceful-prying instruction. | [Prusa: Flexible steel sheets, Removing prints](https://help.prusa3d.com/article/flexible-steel-sheets-guidepost_2195), manufacturer documentation. Gentle handling is a conservative test procedure, not a promise every joint will release. |
| Check clearance can flag touching or overly close links, with a print-in-place option and results list. | **OBSERVED FACT**, verified names and behavior. “Too tight” is relative to the selected Minimum gap; it isn't a printer-performance prediction. | [Layerling: Checking clearance](https://layerling.com/guide/measuring-and-notes.html), documentation; [ClearancePanel.tsx](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/components/workplane/ClearancePanel.tsx), source code. |
| A clearance check cannot promise that the joint will move. | **INTERPRETATION**, justified limitation: the check evaluates model mesh separation, while a physical trial evaluates the manufactured sample. | [Layerling clearance guide](https://layerling.com/guide/measuring-and-notes.html), official documentation. |
| The full video covers three tricks and builds joints in Layerling. | **OBSERVED FACT**, verified against the supplied document. GAP, SHAPE and PRINT IT RIGHT are followed by sideways and folding joint demonstrations. | companion.md: TRICK 1–3, FLEXI JOINTS, MAKE LINKS, FOLDING KEYCHAIN and FOLD SETTINGS. No web lookup or fact-check of the companion itself was performed. |

**Remaining visual and consistency checks — INTERPRETATION:** “FIND YOUR GAP,” the too-small/too-big slider and the printer note match the narration's purpose. The sample values, two-or-three-joint instruction, default, software names and full-video promise match companion.md. The closing “FULL VIDEO ON THE CHANNEL” relies on the user's stated publication status; the supplied script establishes coverage, not the live upload. “Like, share and subscribe” makes no checkable technical claim.

**Safety and units — INTERPRETATION:** No safety correction is required by the directions supplied. No numerical temperatures appear, so Fahrenheit-first formatting is not applicable. No angle is stated in the Short; there is no competing angular reference to reconcile. Actual footage and graphics were not supplied, so their final execution remains unverified.

## 4. Calculations rechecked

**Label: CALCULATION.** The Short contains proposed dimensions and counts, but no explicit arithmetic claim. Independently rechecked:

- Clearance increments: 0.4 − 0.3 = **0.1 mm**; 0.5 − 0.4 = **0.1 mm**.
- Tested span: 0.5 − 0.3 = **0.2 mm**. This samples three settings, not every clearance in that interval.
- Number of test joints: 3 strips × 2 joints = **6 joints**, or 3 × 3 = **9 joints**. For a controlled comparison, use the same count on each strip.
- The interface's 0.05 mm step accommodates the proposed sequence: 0.1 ÷ 0.05 = **2 increments** between samples.

**Cutaway measurement check — CALCULATION, based on source code:** Layerling's `coneGap(c)` uses **radial offset = c × √2** for its 45° cone faces. The perpendicular face separation is radial offset × cos(45°), so **c × √2 × (1/√2) = c**. Consequently:

| Clearance setting, measured across sloped faces | Corresponding radial offset |
|---|---:|
| 0.3 mm | 0.3 × 1.41421356 ≈ **0.424 mm** |
| 0.4 mm | 0.4 × 1.41421356 ≈ **0.566 mm** |
| 0.5 mm | 0.5 × 1.41421356 ≈ **0.707 mm** |

Source: [Layerling flexiJoints.ts, coneGap](https://github.com/henmedia/layerling/blob/41c4a5f8eecf93866543f2c0a8ed218156f73ee3/apps/web/src/lib/flexiJoints.ts), source code.

The Short currently labels a software field rather than a horizontal dimension, which is fine. If dimension arrows are added to the cone cutaway, the 0.4 mm arrow must measure across the sloped faces. These calculations explain the design geometry; they do not measure a printed gap.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** Whether these particular samples produce “0.3 stuck, 0.4 moves, 0.5 loose,” or whether any of the three passes. A clear example label is enough if the sequence remains illustrative.
- **HYPOTHESIS — UNVERIFIABLE:** Whether the chosen value repeats successfully on another print or transfers to the final model. Record the joint geometry, orientation and print profile with the sample result.
- **INTERPRETATION:** Gentle hand movement checks basic freedom and retention under that handling. It does not measure gap dimensions, breakaway torque, pull-out strength, wear life or a universal printer tolerance.
- **HYPOTHESIS — UNVERIFIABLE:** The cause of a particular fused or floppy joint. A symptom alone does not isolate clearance from print-process errors.
- **OBSERVED FACT, documentation only:** The named Layerling features exist. The exact planned on-screen results, the exported sample geometry and the sliced toolpaths were not supplied or executed, so those specific demonstration outputs remain **UNVERIFIABLE** here.

A physical demonstration is needed to report actual print performance. It is not necessary to replace every supported explanatory sentence with a hedge.
