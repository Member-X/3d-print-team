# Fact-check: “Lid Too Tight or Too Loose?”

## 1. Overall verdict

The Short accurately describes Layerling’s documented fit-test geometry and basic workflow, but overpromises what one test can establish. Remove the guaranteed-fit language, narrow the hinge claim, and identify clearance as a value per side. The numbers match companion.md, but the Short omits its practical caveats; the supplied Short contains no explicit claim about what the full video covers.

Review scope: all six narration sections and their visual directions, excluding setup headers. Sources checked on November 14, 2026. Evidence below is official product/manufacturer documentation and the supplied scripts; no forum reports, source-code inspection, slicer runs or physical experiments were used.

## 2. Findings ordered by severity

### 1. A useful starting test becomes a guarantee

**Quoted lines:** HOOK: “The fix is one number.” READ IT: “that's your number.” USE IT visual: “EVERY LID FITS.” CLOSE: “One small test print, and no more guessing.”

**Grade: MUST FIX**  
**Label: INTERPRETATION**, based on manufacturer documentation.

The graphic promises more than the narration’s “starts from” wording. A turning pin establishes a fit for that specimen, not the retention or fit of every lid. Prusa identifies part size, orientation, geometry, calibration, settings and material as relevant, and explicitly advises iterative test prints. Layerling also recommends trying a small box and lid and adjusting the fit. The result can guide a starting clearance, but cannot establish one permanent printer-wide answer. Sources: [Prusa, tolerances and design iteration](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135); [Layerling, lid fit guidance](https://layerling.com/guide/edges-and-hollowing.html).

Companion consistency: companion.md’s “TIGHT OR LOOSE” allows individual adjustment and recommends retesting after changing filament. “PRINTING TIPS” acknowledges that the first lid may still be tight. The Short’s guarantee conflicts with those caveats, even though the companion also uses simplified “measure once” language.

**Replacement wording:**

- HOOK’s last sentence: “Start by checking one number.”
- READ IT: “Print it. The snuggest hole the pin still turns in gives you a starting gap.”
- USE IT card: **A STARTING GAP**.
- CLOSE: “One small test gives you a starting point. Retest after changing filament or settings. Like, share and subscribe for more.”
- CLOSE card: **LESS GUESSING. LIKE / SHARE / SUBSCRIBE.**

These edits address one repeated overclaim, counted as one finding. “Print it” should mean using the intended filament and settings, not treating a result from another setup as interchangeable.

### 2. “Every new hinge” includes a documented exception

**Quoted line:** “Type it in, and every new lid, hinge, and snap fit starts from your printer's number.”

**Grade: MUST FIX**  
**Label: OBSERVED FACT** from official documentation; application behavior was not independently run.

Layerling excludes print-in-place hinges from this default: their clearance remains 0.4 mm. A separately printed pin does not test gaps between layers. The companion says “hinge pin,” which is narrower than the Short’s “hinge.” Source: [Layerling, fit-test defaults and exceptions](https://layerling.com/guide/printing.html).

**Replacement wording:** “Type it in, and new lid gaps, separate hinge-pin clearances, and snap fits start from your number.”

Use the corrected card from finding 1. This preserves the supported claim that the setting supplies defaults, without promising a successful physical fit.

### 3. State that the numbers are clearance per side

**Quoted lines:** “Two tenths of a millimeter is a good start”; visual “THE GAP · 0.2 mm”; hole labels “0.05 to 0.4.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT** from official documentation, with **CALCULATION** below.

The setting measures clearance on each side, not the total difference between mating widths or diameters. The cutaway suggests this but never says it. The companion explicitly says “on each side” for both the lid and the test, so this is a missing definition rather than conflicting numbers. Sources: [Layerling, Printer play definition](https://layerling.com/guide/view-and-workplane.html); [Layerling, Gap per side and normal fit](https://layerling.com/guide/edges-and-hollowing.html).

**Replacement wording:** “Two tenths of a millimeter per side is a good start, but printers vary.”

**Replacement visuals:** **THE GAP · 0.2 mm PER SIDE**; add **CLEARANCE PER SIDE (mm)** above the hole labels. Draw the cutaway arrow across one wall-to-lip gap. Keep the pin’s diameter distinct from these clearance labels.

### 4. Give viewers the location of Printer play

**Quoted line:** “In Layerling, a free CAD program in your browser, open Printer play and make the fit test.”

**Grade: OPTIONAL**  
**Label: OBSERVED FACT** from official documentation.

“Printer play” is a setting under Workplane, not the name of a standalone tool to open. With menus hidden in the planned footage, the current instruction leaves the navigation unstated. Source: [Layerling, workspace settings and Workplane](https://layerling.com/guide/view-and-workplane.html).

**Replacement wording:** “In Layerling, a free browser CAD program, open Settings, then Workplane. Find Printer play and choose Make fit test.”

An unobtrusive caption can instead read **Settings → Workplane → Printer play → Make fit test**.

## 3. Claims that check out

| Claim or visual | Label and verdict | Evidence |
|---|---|---|
| Layerling is free CAD running in a browser. | **OBSERVED FACT:** supported as a current product description. | [Official homepage](https://layerling.com/) · product documentation |
| A push-in lid has a lip inside the box wall; 0.2 mm is a reasonable starting setting. | **OBSERVED FACT:** documented normal preset, not a guaranteed fit. The cutaway is conceptually correct. | [Official lid guide](https://layerling.com/guide/edges-and-hollowing.html) · documentation |
| Printers can need different fit allowances. | **OBSERVED FACT:** supported. “Every printer is a little different” is reasonable conversational shorthand here. | [Prusa tolerances guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) · manufacturer documentation |
| The test has seven progressively larger holes and a 5 mm pin; labels span 0.05–0.40. | **OBSERVED FACT:** matches documented nominal geometry. The 5 mm dimension is the pin diameter. | [Official fit-test guide](https://layerling.com/guide/printing.html) · documentation |
| Choose the snuggest hole where the pin still turns and enter its label in Printer play. | **OBSERVED FACT:** matches the documented selection method; finding 1 limits its interpretation. | [Official fit-test guide](https://layerling.com/guide/printing.html) · documentation |
| New lid and snap-fit clearances start from the stored value. | **OBSERVED FACT:** supported as default-setting behavior. | [Official settings guide](https://layerling.com/guide/view-and-workplane.html) · documentation |
| Companion coverage and numerical agreement. | **OBSERVED FACT:** companion.md covers the gap, test, reading and entry in “LID,” “FIT TEST,” and “READ THE TEST.” Its seven holes, 5 mm pin and 0.05–0.40 mm range agree. No explicit full-video promise appears in the Short. | Supplied companion.md · primary script, checked only for correspondence |

**INTERPRETATION, visual review:** The tight/loose hook, lip cutaway and test-plate sequence suit the narration. A moving highlight illustrates selection but does not demonstrate measured fit. “SNUGGEST HOLE = YOUR PLAY” is acceptable as the setting’s definition once finding 1 makes its limits clear. “FIT TEST,” “LID TOO TIGHT?” and the subscription requests introduce no additional factual claims. No angles or temperatures occur, so angle-reference and Fahrenheit-first checks are not applicable. No specific unsafe instruction was identified; a physical demonstration should show gentle insertion, not forced fitting.

## 4. Calculations rechecked

**CALCULATION.** The Short contains no explicit equation. To check its implied geometry, use the documented nominal pin diameter of 5.00 mm and per-side clearance c: hole diameter = 5.00 + 2c. These are design dimensions, not measured printed dimensions. Input source: [Layerling’s fit-test specification](https://layerling.com/guide/printing.html).

| Label c (mm per side) | Total diametral clearance, 2c (mm) | Hole diameter arithmetic (mm) |
|---:|---:|---|
| 0.05 | 0.10 | 5.00 + 2 × 0.05 = **5.10** |
| 0.10 | 0.20 | 5.00 + 2 × 0.10 = **5.20** |
| 0.15 | 0.30 | 5.00 + 2 × 0.15 = **5.30** |
| 0.20 | 0.40 | 5.00 + 2 × 0.20 = **5.40** |
| 0.25 | 0.50 | 5.00 + 2 × 0.25 = **5.50** |
| 0.30 | 0.60 | 5.00 + 2 × 0.30 = **5.60** |
| 0.40 | 0.80 | 5.00 + 2 × 0.40 = **5.80** |

**CALCULATION.** There are seven labels. The first five intervals are 0.05 mm; the last is 0.40 − 0.30 = 0.10 mm. Thus “each a little bigger” is correct, but a redrawn graphic must not invent a 0.35 label or imply equal numerical increments.

**CALCULATION.** A centered lid with 0.20 mm clearance on both opposing sides has 0.20 + 0.20 = 0.40 mm total width difference. Treating 0.20 mm as that total would give 0.20 ÷ 2 = 0.10 mm per side, half the intended clearance.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** Which hole actually gives snug rotation on the creator’s printer. No printed specimens, observations or measurements were supplied.
- **HYPOTHESIS — UNVERIFIABLE:** Whether that label produces the desired lid retention, hinge motion or snap-fit behavior in a particular design. A turning pin alone cannot establish those outcomes; geometry and print conditions also matter. [Prusa’s tolerances guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) is manufacturer documentation supporting that limitation.
- **HYPOTHESIS — UNVERIFIABLE:** Whether the proposed tight, loose and successful-fit shots reflect physical results. Animation can explain the idea but supplies no experimental evidence.
- **OBSERVED FACT:** Only the written visual directions were supplied. Final footage, actual label rendering and operation of the installed app version remain unverified. Product documentation supports the stated workflow, but I did not run Layerling, a slicer, a printer or a fit experiment.

Finding totals: **2 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL**.
