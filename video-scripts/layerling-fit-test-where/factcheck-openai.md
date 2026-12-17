# Fact-check: Where's the Fit Test in Layerling?

## 1. Overall verdict

The Short's dimensions, control names and basic fit-test method are supported, but its promise of every click misses the essential Workplane section. The test should be described as a starting gap for matched printing conditions, with the pin inserted correctly and saved shape overrides acknowledged. The companion agrees on the shared numbers and method; no explicit promise about the full video's coverage appears in this Short.

Reviewed 2026-12-13. Scope: all narration and proposed visuals, excluding the setup headers. Evidence: official Layerling documentation, public source code at commit `e091e644e4dec1001921f8b68868fd723555621c`, Prusa manufacturer documentation, and the supplied `companion.md` for comparison only. No forum or issue report is used as proof. Source inspection is not a live app test or a physical print test.

## 2. Findings ordered by severity

### 1. The walkthrough skips Workplane

**Quote:** MAKE IT: “Scroll down to Printer play.” SET IT visual: “Reopen the gear, click 0.15 under Printer play.” CLOSE card: “GEAR › PRINTER PLAY › MAKE FIT TEST.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code and official documentation.**

The settings modal initially selects Appearance. Printer play is in the separate Workplane section, so scrolling the initial section will not reveal it. The missing click affects both visits and the closing route graphic. The companion's FIT TEST section explicitly includes Workplane. Also show the printer selected before clicking the measured value, as the existing narration correctly instructs; the proposed SET IT visual currently omits that action.

**Replacement narration:** “Click Workplane, then find Printer play.”

**Replacement visuals:** Show the Workplane click on both visits. At SET IT, choose the intended Printer before clicking 0.15. Use closing card: “GEAR › WORKPLANE › PRINTER PLAY › MAKE FIT TEST.”

Sources: [Settings modal, including initial section and Printer play placement](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/components/workplane/WorkspaceSettingsModal.tsx), [official settings navigation](https://layerling.com/guide/view-and-workplane.html), [value buttons save to the selected printer](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/components/workplane/PrinterPlaySetting.tsx).

### 2. Match the intended print conditions and call the result a starting gap

**Quotes:** PRINT IT: “Print it with the filament you normally use.” READ IT: “The snuggest hole it still turns in is your number.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation, supported by the companion's wording.**

The chosen hole is useful evidence for that printed pair. It does not establish a universal clearance for every geometry and orientation. Prusa identifies settings, material, geometry, size and orientation as fit variables. Using the intended part's filament and settings makes the test more relevant. The companion already specifies matching settings in WHY GAPS VARY and calls the result a starting gap in READ THE TEST. The Short's later “start from it” helps, so only a small clarification is needed.

**Replacement narration:** “Print it with your part's filament and slicer settings.” / “The snuggest hole it still turns in gives your starting gap.”

**Visual:** Retain the snugness card; if adding a result caption, use “STARTING GAP” rather than implying a universal calibration.

Source: [Prusa, Tolerances and Iterations of your design](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). Companion comparison: PART 3, WHY GAPS VARY and READ THE TEST, supplied locally.

### 3. Specify which end of the pin to insert

**Quote:** READ IT: “Push the pin into each hole.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and official documentation.**

The intended leading end is the chamfered top. The source explicitly distinguishes it from the bed-facing end, which can spread in the first layer. Testing the wrong end can therefore change the apparent fit. Since the Short selects a breakaway base, show its removal before testing too. This is a measurement-method omission, not evidence that the demonstration has failed.

**Replacement narration:** “Snap off any base. Try the pin chamfered end first.”

**Replacement visual:** Show the detached pin and indicate its tapered end entering the holes. Keep the snugness criterion from finding 2.

Sources: [Fit-test geometry and insertion-end explanation](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/fitTest.ts), [official fit-test instructions](https://layerling.com/guide/printing.html).

### 4. Saved shape defaults can override the measured starting value

**Quote:** SET IT: “New lids, snap fits, dovetails and nuts now start from it.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code.**

The listed tools do derive relevant clearances from Printer play, but the unconditional wording misses saved overrides. `withPrinterPlay()` applies saved shape customization after the measured starting values, so an explicitly saved clearance for a shape wins. Nut clearance also derives from twice the per-side value; “start from it” is acceptable wording for that conversion and does not require a separate correction.

**Replacement narration:** “New lids and fits start from it, though saved shape settings can override it.”

**Visual:** A short caption can retain the examples: “LIDS · SNAP FITS · DOVETAILS · NUTS.” No need to add a settings tutorial.

Source: [Printer-play mappings, conversion and saved-default precedence](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/printerPlay.ts).

### 5. Clarify that five millimeters is the diameter

**Quote:** PRINT IT: “a five millimeter pin.”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: source code.**

The value is correct as the nominal diameter; the pin's nominal length is 15 mm. Naming the dimension prevents a beginner from reading five millimeters as its length.

**Replacement wording:** “a pin five millimeters across.”

**Visual:** If dimensioning the pin, place “5 mm diameter” across it, not along its length.

Source: [Fit-test pin diameter and length constants](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/fitTest.ts).

### 6. Identify the highlighted 0.15 as an example

**Quote:** READ IT visual: “Highlight moves along the holes and stops on 0.15.” SET IT visual then selects 0.15.

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: proposed visual sequence and source-code value list. Status of the physical result: UNVERIFIABLE.**

The two graphics agree, and 0.15 is an actual available value. An animated highlight alone cannot demonstrate that this hole is the tightest one allowing rotation. The script does not explicitly claim a real measurement, so this is a transparency improvement rather than a numerical error.

**Replacement on-screen wording:** “EXAMPLE: 0.15 mm per side.” No extra narration needed. Alternatively, use the actual result from a filmed test.

Source: [Available test values and value-button behavior](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/components/workplane/PrinterPlaySetting.tsx). No physical demonstration was supplied.

### 7. The comment's provenance is unverified

**Quote:** HOOK: “Someone asked in the comments”; visual: “The comment card on screen.”

**Grade: OPTIONAL. Label: HYPOTHESIS. Evidence: no independently checkable comment supplied. Status: UNVERIFIABLE.**

The narration describes an actual audience interaction, but the file includes neither the comment itself nor a direct link to it. This is not evidence that the claim is false. Retain the line if the production team has the original comment; use that authentic comment for the card.

**Replacement if the comment cannot be substantiated:** “Where's the fit test in Layerling? Here's how to find it, step by step.” Replace the comment card with the question title.

**Source URL:** None available for the claimed comment. No URL has been invented.

## 3. Claims that check out

| Script section or visual | Verified result and limits | Label; evidence; source |
| --- | --- | --- |
| OPEN SETTINGS; gear title and closing reminder | The settings control sits beside the language control in the editor title row and opens Workspace settings. Exact framing still needs checking in the filming layout. | OBSERVED FACT; source code: [toolbar](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/components/workplane/SecondaryToolbar.tsx). |
| MAKE IT; control names | Printer play, Test pin on a breakaway base, and Make fit test are the English labels. Their spelling and capitalization are correct. | OBSERVED FACT; source code: [English strings](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/messages.en.ts). |
| MAKE IT; moving-bed recommendation | The project recommends enabling the optional base for a bed that travels back and forth. That establishes intended use, not a guaranteed print outcome. | OBSERVED FACT; official documentation: [fit-test section](https://layerling.com/guide/printing.html). |
| PRINT IT; window closes and test appears | The modal's callback contract explicitly describes closing for test creation; generation code constructs the test bundle. This supports the intended behavior, not a witnessed successful run. | OBSERVED FACT; source code: [modal](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/components/workplane/WorkspaceSettingsModal.tsx), [generator](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/fitTest.ts). |
| PRINT IT; seven growing holes and label range | There are seven ascending nominal clearances, 0.05 through 0.40 mm per side, and a nominal 5 mm diameter pin. Actual labels use two decimal places, so the last reads 0.40. Writing 0.4 in the visual instruction is numerically equivalent. | OBSERVED FACT; source code: [geometry](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/fitTest.ts), [clearance list](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/printerPlay.ts). |
| READ IT; snugness criterion | Choosing the tightest hole that still permits rotation matches the documented test procedure. Findings 2 and 3 explain its practical limits. | OBSERVED FACT; official documentation: [fit-test procedure](https://layerling.com/guide/printing.html). |
| SET IT; clicking 0.15 and per-printer retention | The buttons set the field directly. Values are stored by selected printer preset ID in this browser, not written to the physical printer or carried in the design. | OBSERVED FACT; source code: [value control](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/components/workplane/PrinterPlaySetting.tsx), [storage](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/printerPlay.ts). |
| CLOSE; retest after changing filament | Retesting is sound advice because material properties affect fit. This is advice, not a claim that every filament change produces a different number. | INTERPRETATION; manufacturer documentation: [Prusa tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). |
| Companion consistency | Both scripts agree on seven holes, the nominal pin diameter, the 0.05–0.40 per-side range, snugness criterion, optional base, and per-printer values. Extra examples in the Short do not contradict the companion. The companion says starting gap and includes Workplane. | OBSERVED FACT; supplied local document: `companion.md`, PART 3, FIT TEST through TIGHT OR LOOSE. No web search for the published video was made. |

**INTERPRETATION, editorial checks:** Cards numbered 1–5 follow the narrated sequence. Apart from the route omission and the example-result clarification, no conflicting visual number or label was found. No angles or temperatures occur, so angle-reference consistency and Fahrenheit-first ordering are not applicable. No concrete unsafe action is prescribed; the measurement guidance should show ordinary hand insertion, not forcing a seized pin. No additional safety finding is warranted from this text.

## 4. Calculations rechecked

**CALCULATION.** There is no explicit arithmetic in the narration, but the hole dimensions and per-side labels imply the following relationship. Independently recalculated from the nominal 5 mm pin and each listed clearance: hole diameter = 5 mm + 2 × clearance per side. These are design dimensions, not measured printed dimensions. Source for the inputs and implemented formula: [fit-test generator](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/fitTest.ts).

| Label, mm per side | Arithmetic | Nominal hole diameter |
| --- | --- | --- |
| 0.05 | 5 + (2 × 0.05) = 5 + 0.10 | 5.10 mm |
| 0.10 | 5 + (2 × 0.10) = 5 + 0.20 | 5.20 mm |
| 0.15 | 5 + (2 × 0.15) = 5 + 0.30 | 5.30 mm |
| 0.20 | 5 + (2 × 0.20) = 5 + 0.40 | 5.40 mm |
| 0.25 | 5 + (2 × 0.25) = 5 + 0.50 | 5.50 mm |
| 0.30 | 5 + (2 × 0.30) = 5 + 0.60 | 5.60 mm |
| 0.40 | 5 + (2 × 0.40) = 5 + 0.80 | 5.80 mm |

**CALCULATION.** Seven listed values give seven holes. Consecutive per-side increments are 0.05, 0.05, 0.05, 0.05, 0.05 and 0.10 mm. Thus “each a little bigger” is correct; equally spaced clearance increments would not be.

**CALCULATION.** For the illustrated 0.15 result, total nominal diameter difference = 5.30 − 5.00 = 0.30 mm; per-side clearance = 0.30 ÷ 2 = 0.15 mm. Enter 0.15 in Printer play, not 0.30. The nut's total-diameter clearance starts from 2 × 0.15 = 0.30 mm unless overridden; [the conversion is explicit in source](https://github.com/henmedia/layerling/blob/e091e644e4dec1001921f8b68868fd723555621c/apps/web/src/lib/printerPlay.ts).

**CALCULATION.** The companion's five hundredths = 5 ÷ 100 = 0.05 mm, and four tenths = 4 ÷ 10 = 0.40 mm. Its endpoints match the Short's visuals. No temperature conversion or angle calculation is required.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE as a physical result:** Whether 0.15 is the tightest usable hole for the featured printer, filament and settings. A CAD highlight cannot establish insertion force, rotation or repeatability.
- **HYPOTHESIS; UNVERIFIABLE as a physical result:** Whether the base stays attached during printing and releases cleanly afterward on the featured machine. Documentation establishes its purpose; it does not establish this print's success.
- **INTERPRETATION; UNVERIFIABLE for untested parts:** Whether the selected gap produces the desired behavior in a particular lid, snap fit, dovetail or nut. Applying a software default is distinct from demonstrating the final part's fit. Prusa recommends physical iterations; see [its design guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
- **INTERPRETATION; not measured by this procedure:** A passing pin identifies a usable nominal clearance among these samples. It does not separately measure pin oversize, hole undersize, or exact printer dimensional error. Establishing those quantities would require dimensional measurements in addition to the fit trial.
- **OBSERVED FACT about review scope:** No app, slicer, printer or physical experiment was run. Current screen framing, successful creation and selection, the field updating, and retention after reopening remain live-demonstration checks. The cited code and documentation support the intended workflow only.
- **HYPOTHESIS; UNVERIFIABLE provenance:** The audience comment needs the original comment record, not a printing experiment. None was supplied.

Finding totals: **1 MUST FIX, 3 SHOULD FIX, 3 OPTIONAL.**
