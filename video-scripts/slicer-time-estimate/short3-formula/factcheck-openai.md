# Fact-check: Turn Your Slicer's Estimate Into a Real Finish Time

## 1. Overall verdict

The Short's arithmetic is correct, its graphics agree with the narration, and the supplied companion covers the promised method without conflicting numbers. Two clarifications would improve the measurement advice: total times cannot locate an error at startup, and a correction fitted to a few prints still needs testing. There are **0 MUST FIX, 2 SHOULD FIX and 1 OPTIONAL findings**; no unsafe instruction or temperature-format violation appears in the Short.

Scope: Reviewed every factual statement in the Short's narration and all proposed visuals, ignoring the setup metadata. Checked `companion.md` only for coverage and consistency, without searching for the published video or independently fact-checking its other claims. Web sources checked December 12, 2026. Evidence below is primary documentation unless identified otherwise; no forum or issue report is used to establish a finding.

## 2. Findings ordered by severity

### 1. Total-time differences cannot identify a startup delay

**Script:** HOW: “After a few, you may see a pattern, like a steady chunk at the start plus a small percentage on top. Say yours is ten minutes plus five percent.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

The proposed log measures total elapsed time minus the slicer's total. It can reveal a roughly constant error plus an error that grows with estimated duration. It cannot establish that the constant error happened “at the start.” An intercept is a fitted correction, not a separately measured startup phase.

**OBSERVED FACT, documentation:** OrcaSlicer's statistics documentation explicitly includes the start-G-code preparation time within the estimated total. Consequently, a correction to that total must represent the remaining error, rather than automatically adding the entire measured startup time. The existing instruction to log the slicer's **total** is correct; the concern is the interpretation of the difference.

The companion provides an additional press-print-to-model-start measurement. The Short omits that measurement, so it should avoid assigning a location to the fitted constant. Even that separate stopwatch measurement would need comparison with preparation already counted before treating it as extra time.

**Replacement narration:** “After a few prints, you may find a fixed extra time plus a small percentage of the slicer's estimate.” Then: “Say yours is ten extra minutes plus five percent.”

The existing formula graphic can stay. Its ten minutes should represent the fitted extra time, not the full startup duration.

**Source:** [OrcaSlicer, Import and Export, statistics summary and preparation time](https://www.orcaslicer.com/wiki/import_export/) (official project documentation). The inability to locate a delay from two total-time observations is a measurement inference, not a reported printer experiment.

### 2. Make the correction provisional and test it on another print

**Script:** HOOK: “You can work out your own number in a few prints.” HOW: “Try a short print and a long one, and skip any you paused.” CLOSE: “The full video is on the channel. Two hours on the slicer, about two sixteen for real.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

A few prints can suggest a useful correction, but the Short omits the companion's explicit instruction to test that rule on the next print. Two different estimated durations can determine a two-parameter line exactly, even when that line predicts subsequent prints poorly. The example is appropriately hypothetical; the issue is presenting the procedure as sufficient without a validation step.

**OBSERVED FACT, documentation:** NIST explains that fitting a model does not establish its adequacy and that observed-versus-predicted errors need checking. Marlin documents a speed-percentage control that changes commanded movement speeds. This supports keeping the printer and speed mode consistent when collecting calibration timings; excluding pauses alone does not control every relevant difference.

**Replacement hook sentence:** “A few timed prints can help you estimate your own correction.”

**Replacement close:** “The full video is on the channel. Try your correction on the next print.”

**Visual adjustment:** Add “SAME PRINTER · SAME SPEED MODE” beside the log. Keep the finishing-clock graphic labeled “example.” These substitutions retain approximately the existing narration length and restore the companion's practical check.

**Sources:** [NIST, How can I tell if a model fits my data?](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm) (government statistical documentation); [Marlin, M220: Set Feedrate Percentage](https://marlinfw.org/docs/gcode/M220.html) (official firmware documentation). Application to this print-timing procedure is an inference, not a validated sample-size recommendation.

### 3. “Color-heavy” is less precise than “lots of filament changes”

**Script:** TIP: “Color-heavy prints can drift more, so time those on their own.” Visual: “COLOR-HEAVY? TIME SEPARATELY”.

**Grade: OPTIONAL. Label: INTERPRETATION.**

The cautious “can” is defensible. More changes can accumulate more error if actual change durations differ systematically from the modeled durations. However, “color-heavy” does not distinguish a colorful model with few swaps from one with frequent swaps, or a single-nozzle filament changer from a tool changer.

**OBSERVED FACT, documentation:** OrcaSlicer provides separate statistical durations for filament loading, unloading and tool changes, with different applicability to these machine types. This supports the mechanism, but does not establish that multicolor estimates are generally worse. The companion gives the single-nozzle context and explains the role of change count.

**Replacement narration:** “Lots of filament changes can add timing error, so log those prints separately.”

**Replacement graphic:** “LOTS OF FILAMENT CHANGES? TIME SEPARATELY”.

**Source:** [OrcaSlicer, Advanced Multi-Material Settings](https://github.com/OrcaSlicer/OrcaSlicer/wiki/printer_multimaterial_advanced/23419877eb3f315b0721ba3d7411218b4d2ea7b9) (official project documentation, fixed wiki revision). Accumulation of per-change error is an inference; no comparative error study was located or relied upon.

## 3. Claims that check out

| Claim or visual | Label and assessment | Evidence |
|---|---|---|
| HOOK: a two-hour estimate **can** correspond to two hours sixteen; “EXAMPLE” graphic | **CALCULATION:** correct conditional illustration under the stated correction, not a measured or universal result. | Independent arithmetic in section 4; supplied script. |
| HOW: record slicer total and elapsed time from pressing print to done | **INTERPRETATION:** valid way to measure the prediction error for that defined interval. “Done” should retain the companion's meaning: the printer reports completion. | [NIST's observed-minus-predicted definition](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm), statistical documentation; companion, MAKE YOUR OWN ESTIMATE. |
| HOW: include short and long prints; omit paused prints | **INTERPRETATION:** differing durations let you examine a duration-dependent error; excluding pauses avoids fitting human waiting time into the baseline. This does not by itself validate a fitted rule. | Algebra in section 4; [Marlin M0/M1](https://marlinfw.org/docs/gcode/M000-M001.html), firmware documentation describing a stop that waits for the user. |
| HOW: “may see a pattern” involving a constant and percentage | **HYPOTHESIS:** reasonable candidate model, explicitly conditional. Its applicability to a particular printer remains unverified; see findings 1 and 2. | [NIST model validation](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm), statistical documentation. |
| HOW: five percent is six minutes; final total is two hours sixteen; formula card | **CALCULATION:** all spoken and displayed values agree. The narration and “(6 min)” establish that five percent applies to the original two hours. | Independent arithmetic in section 4. |
| TIP: add planned pauses; “+ PLANNED PAUSES” | **INTERPRETATION:** sound for a baseline fitted from unpaused prints. Add the expected interruption duration, including any resumption delay, rather than folding it into the baseline percentage. | [Marlin M0/M1](https://marlinfw.org/docs/gcode/M000-M001.html), firmware documentation; addition of elapsed intervals. |
| TIP: extra minutes increasing on longer prints justify checking the profile; corresponding arrow card | **OBSERVED FACT:** Prusa documents that timing uses acceleration, jerk and other machine-specific settings. **INTERPRETATION:** checking the profile is reasonable, but this trend alone does not prove a profile mismatch. The script only says to check. | [PrusaSlicer FAQ, time-estimate accuracy](https://help.prusa3d.com/article/faq-prusaslicer_1789), manufacturer documentation. |
| CLOSE and all visuals: finishing clock “2h 16m (example)”; short/long log rows marked “example” | **CALCULATION / INTERPRETATION:** internally consistent illustration, not represented as experimental evidence. No numeric log entries are supplied to audit. | Supplied script and arithmetic below. |
| Full-video reference and consistency | **OBSERVED FACT, supplied-document evidence:** MAKE YOUR OWN ESTIMATE contains the same timing interval, short/long comparison, pause exclusion, ten-minute-plus-five-percent example and profile check. COLOR CHANGES supplies context for the separate-timing advice. | `companion.md`, MAKE YOUR OWN ESTIMATE (9:15) and COLOR CHANGES (3:50). No external URL: the user supplied the source and prohibited searching for the published video. |

**INTERPRETATION, scope checks:** No unsupported “always,” “never,” “most,” “usually” or “far less” assertion appears in the Short's narration. There are no temperatures, angles, named products or menu paths to correct. The visuals contain no conflicting units or numbers, and the Short gives no unsafe handling instruction. It measures printer completion, not part-removal readiness; that agrees with the companion's distinction. No further essential omission was established beyond the findings above.

## 4. Calculations rechecked

**CALCULATION: the script's example.**

- Two hours = 2 × 60 = **120 minutes**.
- Five percent = 5 ÷ 100 = **0.05**.
- Percentage addition = 0.05 × 120 = **6 minutes**.
- Corrected duration = 120 + 10 + 6 = **136 minutes**.
- 136 minutes = 120 minutes + 16 minutes = **2 hours 16 minutes**.
- Total extra time = 136 − 120 = **16 minutes**, comprising 10 fixed minutes and 6 percentage-derived minutes.

The hook, HOW narration, formula graphic and closing clock all use this same result. The companion's worked example agrees exactly. The cover's “2 HRS = 2:16?” uses the same numbers, with a question mark rather than presenting a universal conversion.

**CALCULATION: percentage base and units.** Let S be the slicer's total in minutes, a the fixed correction in minutes, and b the fractional correction. The example is T = S + a + bS = 1.05S + 10 minutes. The percent itself is dimensionless; the graphic's “5% (6 min)” is shorthand for five percent of S. Applying five percent after adding ten minutes would instead give 1.05 × (120 + 10) = **136.5 minutes**, or **2 hours 16 minutes 30 seconds**. That is not the operation described by the narration.

**CALCULATION: what the proposed log can establish.** For each print, D = actual elapsed time − slicer total. If fitting D = a + bS to two prints with different S values, then b = (D₂ − D₁) ÷ (S₂ − S₁), and a = D₁ − bS₁. Two points determine those two parameters but leave zero residual degrees of freedom: 2 observations − 2 fitted parameters = **0**. More observations are needed to assess scatter, and a subsequent print can check predictive usefulness. No actual observations were supplied, so ten minutes and five percent cannot be recovered as measured coefficients.

**CALCULATION: planned pauses.** If the expected additional interruption is P minutes, the example becomes 136 + P minutes. No pause duration is specified, so no further numerical result is warranted.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE from the supplied material:** Whether this printer's error follows a constant-plus-percentage model, or whether a few prints provide a useful forecast. This needs actual paired estimates and elapsed timings, consistent operating conditions, and prediction checks on further prints.
- **HYPOTHESIS; UNVERIFIABLE:** Whether the constant term comes from startup. Total-time logs cannot locate it. Phase timings and the slicer's treatment of those phases would be needed.
- **HYPOTHESIS; UNVERIFIABLE:** Whether frequent filament changes increase error on the demonstrated setup, and by how much. This needs change counts and measured-versus-estimated durations for relevant jobs; the documentation establishes configurable timing assumptions, not observed error magnitude.
- **HYPOTHESIS; UNVERIFIABLE:** Whether a growing discrepancy on longer prints is caused by the printer profile. The trend is a diagnostic clue, not a causal test.
- **OBSERVED FACT, supplied-material limit; UNVERIFIABLE as a real event:** No print log, footage or experiment establishes that an actual two-hour job finished at 2:16. The script labels that scene as an example, which is appropriate.
- **OBSERVED FACT, verification limit; UNVERIFIABLE here:** The supplied companion supports the promised coverage, but the live channel listing and final end-card destination were not checked. Publication is accepted as user-provided context, and the video was not searched for.

No slicer, printer or physical experiment was run for this review. Arithmetic was independently recomputed; factual mechanisms were checked against the linked documentation.
