# Fact-check: “This Setting Nearly Ruined My Print”

## 1. Overall verdict

The Short's central explanation is supported: a hollow foot raises the floor above the build plate, bridging can sag, and the saucer's enabled rests provide 2.5 mm of clearance. Three wording changes would distinguish estimated print time, actual geometry, and predicted print behavior; there are no MUST FIX findings. The Short agrees with the supplied companion, but the original design, recordings, sliced project, and physical results were unavailable for independent verification.

Reviewed on November 20, 2026. Scope: every narration passage and proposed visual in script.md; setup headers were not treated as evidence or instructions. Companion.md was checked only for consistency and coverage, without searching for or independently fact-checking the published video. Web searches led to official documentation and repository source code; no forum, blog, or issue report is relied on. Source inspection is not an executed CAD, slicer, or printer test. Repository references below are pinned to commit `04697a6981a799cb797cf776a1297a5f4ee472c1`; the recording's software version is unknown.

## 2. Findings, ordered by severity

### 1. SHOULD FIX: Identify the time as an estimate for the combined job

**Quoted line and visual:** HOOK: “One small setting nearly cost me a print that takes almost four hours.” Title: “ONE SETTING. 4-HOUR PRINT.”

**Label:** INTERPRETATION. Evidence: supplied companion manuscript and manufacturer documentation.

**Why:** The companion's THE REAL TEST explicitly calls this a slicer estimate, and its visual assigns 3 h 50 min to pot and saucer together. The Short shows only the pot at this point and states the duration as an actual result. Rounding to almost four hours is correct; the issue is scope and certainty. “Nearly cost me” is acceptable risk framing, provided the visuals don't suggest that the rejected design was actually printed and failed.

**Replacement narration:** “One small setting risked a pot-and-saucer print estimated at almost four hours.”

**Replacement visual:** “ONE SETTING · EST. 3 h 50 min” with a small “POT + SAUCER” label.

**Sources:** [companion.md, THE REAL TEST](companion.md); [Prusa's EasyPrint documentation](https://help.prusa3d.com/article/easyprint_898029), which distinguishes the displayed print-time estimate from a completed print. The exact 3 h 50 min remains a supplied project-specific figure, not independently verified online.

### 2. SHOULD FIX: Describe the hollow foot's geometry without claiming ventilation

**Quoted line:** THE MISTAKE: “It has a Hollow foot setting, which lifts the pot on a ring so air can get underneath.”

**Label:** INTERPRETATION. Evidence: official source code; airflow benefit UNVERIFIABLE from that code alone.

**Why:** The implementation raises the floor within the body and creates an underside cavity bounded by a surrounding skirt. It does not establish an open lateral ventilation path when that ring rests on a flat surface. Air occupying a cavity and air circulating underneath are different claims. The setting name and ring description are supported, but the stated purpose or benefit is not established.

**Replacement narration:** “It has a Hollow foot setting, which raises the floor and leaves a hollow space underneath.”

**Visual:** Keep the bottom view and 4 mm field. A cutaway can show the raised floor; don't add airflow arrows without evidence of an open path.

**Source:** [Layerling vase geometry source](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/vase/vase-geometry.mjs), especially `floorLayout` and the hollow-body construction around lines 1853–1905. The companion repeats the original explanation, so this is shared wording, not a contradiction between scripts.

### 3. SHOULD FIX: Separate a warning from a prediction of this print's outcome

**Quoted line:** THE CHECK: “A printer can bridge a short gap, but a span that wide is likely to sag.”

**Label:** HYPOTHESIS. Evidence: manufacturer documentation and official source code. The particular outcome is UNVERIFIABLE without the relevant print test.

**Why:** Prusa documents short-distance bridging and sagging as a common bridge defect. That supports the concern. However, Layerling's Print check reports overhanging surface area, not a calibrated probability of bridge failure. The actual unsupported toolpath length, material, cooling, speed, and support settings matter. No measured span or test of the rejected configuration was supplied. This needs one targeted change, not hedging throughout the script.

**Replacement narration:** “A printer can bridge short gaps, but this wide floor could sag without supports.”

**Visual:** Keep the actual Overhangs warning and red underside highlight. If the captured panel shows 2,650 mm², retain the square unit: it is area, not bridge length.

**Sources:** [Prusa: Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802?product=mk3-5s); [Layerling Print check source](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/printCheck.ts), which uses `overhangFigures` and `result.overhang.areaMm2`.

### 4. OPTIONAL: Name the reference surface for the 2.5 mm clearance

**Quoted line:** THE FIX: “The saucer I was making has rests that lift the pot two and a half millimeters.”

**Label:** OBSERVED FACT. Evidence: official source code, consistent with the companion.

**Why:** The number is correct for the bowl saucer with rests enabled and no legs. It is measured above the inside floor, not the table or water surface. Naming that surface makes the Short self-contained without adding a new caveat.

**Replacement narration:** “The saucer's rests hold the pot two and a half millimeters above its floor.”

**Optional visual label:** “2.5 mm ABOVE SAUCER FLOOR.” Any dimension arrow should run from that floor to the pot's underside.

**Sources:** [Layerling saucer source](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/vase/vase-parts.mjs), `saucerFloor`, `saucerRib`, and `standLevel`; [companion.md, THE SAUCER](companion.md).

### 5. OPTIONAL: Include the sliced preview in the closing advice

**Quoted line:** CLOSE: “So run the print check before you hit print.”

**Label:** INTERPRETATION. Evidence: official documentation.

**Why:** The advice is sound, and “ready for the slicer” already points to another step. Adding a preview check helps viewers distinguish a CAD check from inspection of the printer's planned paths. This is a useful omission, not an unsafe instruction or an explicit guarantee of success.

**Replacement narration:** “Run the print check, then check the sliced preview before you print.”

**Sources:** [Layerling printing guide](https://layerling.com/guide/printing.html), Checking the print and When you are ready; [Prusa: First print with PrusaSlicer](https://help.prusa3d.com/article/first-print-with-prusaslicer-2-9_1753?product=mk3-5s). The companion also recommends checking the sliced preview in THE REAL TEST.

## 3. Claims that check out

| Script claim or visual | Label and evidence type | Result and source |
| --- | --- | --- |
| Layerling is a free CAD program running in a browser. | OBSERVED FACT; official documentation | Directly supported by the [official homepage](https://layerling.com/). |
| A vase/pot can have a Hollow foot, with a ring below its raised floor. | OBSERVED FACT; official documentation and source code | Supported by the [Vase guide](https://layerling.com/guide/shapes.html) and [geometry implementation](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/vase/vase-geometry.mjs). Actual 4 mm entry still needs the recording. |
| Print check has an Overhangs warning and can highlight the underside. | OBSERVED FACT; official documentation | Supported by [Checking the print and Finding overhangs](https://layerling.com/guide/printing.html). The proposed warning visual matches the narration. |
| A filament printer can bridge a short gap; sagging is a relevant risk. | OBSERVED FACT; manufacturer documentation | Supported by [Prusa's bridging guide](https://help.prusa3d.com/article/poor-bridging_1802?product=mk3-5s). Finding 3 concerns only the specific prediction. |
| Hollow foot = 0 removes this cavity; the saucer's rests can provide the elevation instead. | OBSERVED FACT; official source code | Supported by the [foot construction](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/vase/vase-geometry.mjs) and [saucer construction](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/vase/vase-parts.mjs). This does not independently verify the claimed clean check. |
| Hollow foot, Overhangs, rests, and “Nothing found: ready for the slicer” are real UI wording. | OBSERVED FACT; official source code | The [English strings](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/messages.en.ts) confirm these. The full rests label is “Rests (ribs)”; the clean message ends with a period. Omitting that period in an overlay is harmless. |
| The full video covers this mistake and fix. | OBSERVED FACT; supplied manuscript comparison only | [companion.md](companion.md), DRAINAGE DONE RIGHT and THE SAUCER, contains the same sequence, 4 mm to 0, and 2.5 mm rests. THE REAL TEST gives the combined estimate. No conflicting numbers or names found. |

**INTERPRETATION, editorial scope:** “It looked harmless” and “The fix was easy” are personal assessments. Like, share, and subscribe are requests, not factual claims. No revision is warranted for these.

**INTERPRETATION, visual and safety review:** The planned typing, ring view, warning highlight, zero setting, saucer rests, clean message, and finished assembly are mutually consistent. No actual frames were supplied. There are no temperatures, competing angle references, misleading product categories, or explicit hazardous handling instructions in the Short. No Fahrenheit/Celsius conversion is needed. Apart from the specific “most” and “likely” claims discussed here and below, no unsupported universal needs correction.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the stated inputs. They verify arithmetic, not the original measurements.

| Item | Arithmetic | Conclusion |
| --- | --- | --- |
| Runtime rounding | 3 × 60 + 50 = 230 minutes; 230 ÷ 60 = 3.8333 hours. Four hours = 240 minutes; 240 − 230 = 10 minutes, or 10 ÷ 240 × 100 = 4.17% shorter. | “Almost four hours” is reasonable for the companion's estimate. “Takes” still needs Finding 1's correction. |
| Foot change | 4 mm − 0 mm = 4 mm. | This is the removal of the vertical cavity depth, not a 4 mm bridge span. |
| Saucer clearance | Source code places the floor at 2 mm and the rests' tops at 2 + 2.5 = 4.5 mm above the saucer base. Clearance = 4.5 − 2 = 2.5 mm. | The narration's number is correct relative to the inside floor. See [saucer source](https://github.com/henmedia/layerling/blob/04697a6981a799cb797cf776a1297a5f4ee472c1/apps/web/src/lib/vase/vase-parts.mjs). |

The Short contains no explicit area-to-length calculation. If 2,650 mm² appears in the recorded warning, neither the bridge span nor the fraction of the floor that is unsupported follows from that number alone. “Most” would require unsupported floor area ÷ total relevant floor area > 0.5; those matched measurements were not supplied. No span has been inferred from area, and no unrelated companion calculations were audited.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT, claimed personal events; UNVERIFIABLE from supplied materials:** Designing this particular pot, entering 4 mm, receiving the warning, returning to 0, and receiving no warnings require the actual recording or saved design and reproducible checks. Matching text in the companion establishes consistency, not independent confirmation. Official code supports the possible behavior, not this execution history.
- **INTERPRETATION; UNVERIFIABLE quantitatively:** “Most of the pot's floor” needs the original geometry or a clear underside/section view. A warning area alone lacks the denominator. The 4 mm dimension is vertical clearance, so it cannot supply the missing horizontal span.
- **HYPOTHESIS; UNVERIFIABLE without printing the rejected configuration:** Whether that floor would sag enough to ruin the print, and whether almost four hours would actually be wasted. A successful footless print cannot demonstrate failure of the footed version. Relevant bridging conditions must accompany any such comparison; [Prusa's guidance](https://help.prusa3d.com/article/poor-bridging_1802?product=mk3-5s) establishes the general risk only.
- **OBSERVED FACT, claimed project result; UNVERIFIABLE independently:** The exact 3 h 50 min estimate needs the sliced project or readable slicer capture. Actual elapsed time needs a print log or timed observation. The companion supplies an estimate, not that measurement.
- **HYPOTHESIS; UNVERIFIABLE as a functional benefit:** The ring's ventilation effect and the physical assembly's exact clearance need inspection or measurement. Source code establishes nominal geometry. It does not establish airflow, print tolerances, or plant outcomes.
- **OBSERVED FACT, claimed publication/visual evidence; UNVERIFIABLE here:** The finished assembly footage and live availability of the full video were not inspected. Per the requested scope, “The full video is on the channel” was checked against the supplied published-companion context only. The Short promises no more specific coverage that is absent from companion.md.

**Finding totals:** 0 MUST FIX, 3 SHOULD FIX, 2 OPTIONAL.
