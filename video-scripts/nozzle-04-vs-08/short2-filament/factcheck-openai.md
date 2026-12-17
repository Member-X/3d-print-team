# Fact-check: The Hidden Cost of a 0.8 Nozzle

## 1. Overall verdict

The stated arithmetic is sound, and the approximate wall thicknesses are consistent with Bambu's published profiles. The Short needs to identify the time saving as an estimate and change its closing promise, because the supplied companion still contains placeholders for measured truss times and detail results. The wall explanation is plausible but doesn't establish where all the extra filament went, and the spool warning overgeneralizes this particular profile comparison.

Scope: Reviewed every narration sentence and visual direction in script.md, excluding setup headers. Compared companion.md only for coverage and consistency, without searching for the published video or independently fact-checking the companion. Web sources were checked on November 30, 2026; current repository defaults don't prove which version or overrides produced the author's slices. No slicer, printer, or physical experiment was run.

## 2. Findings, ordered by severity

### 1. Predicted time saving is presented as an achieved result

**Grade: MUST FIX**  
**Label: INTERPRETATION**, based on **OBSERVED FACT** from manufacturer documentation and the supplied scripts.

**Script:** HOOK: “My 0.8 nozzle saves two and a half hours on this phone stand.” WORTH IT?: “For two and a half hours back, that's a good deal.” Visual: “Clock: 2 h 31 min saved.”

**Why:** The numbers are identified as slicer estimates elsewhere, but these lines and the clock graphic imply measured savings. Bambu documents the slicing panel's time as an estimate. The companion's THE REAL TIMES section has [REAL-T04] and [REAL-T08], so it supplies no measured truss comparison. The rounded arithmetic is correct; its evidential status needs fixing.

**Replacement narration:**

> The slicer predicts my 0.8 nozzle will save two and a half hours on this phone stand.

> If that saves two and a half hours, it's a good deal.

**Replacement visuals:** Add “Slicer estimates” above “3 h 37 min vs 1 h 6 min.” Change the clock caption to “2 h 31 min predicted saving.” Label the comparison “0.4 mm / 0.8 mm High Flow” so the hardware comparison stays explicit.

**Sources:** [Bambu X2D manual, Bambu Studio print summary, printed pages 70–71](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf#page=71) (manufacturer documentation describing the shared software); companion.md, THE REAL TIMES (supplied primary text, no public URL provided).

### 2. The closing promise isn't fulfilled by the supplied companion

**Grade: MUST FIX**  
**Label: OBSERVED FACT**, from the supplied companion text, not independent documentation of the published video's contents.

**Script:** CLOSE: “How long it really took, and what happened to the details, is in the full video on the channel.”

**Why:** The companion has relevant section headings, but THE REAL TIMES retains [REAL-T04], [REAL-T08] and [ONE LINE]. WHERE THE DETAIL WENT retains [GROOVES-08], [TEXT-08] and [STRINGS]. Its layer-line discussion is present, but the promised measured truss times and specific detail outcomes aren't. This is a coverage failure in the supplied reference, not proof that the published upload lacks them. Per the requested scope, the upload wasn't searched.

**Replacement narration:**

> The full video compares both stand designs, the slicer estimates, and the filament costs. You'll find it on the channel.

Keep “Like, share and subscribe for more.” The proposed final shot of two truss prints doesn't establish timings or detail results by itself.

**Source:** companion.md, WHAT THE SLICER SAID, THE FILAMENT COST, THE REAL TIMES and WHERE THE DETAIL WENT (supplied primary text; no source URL exists in the supplied materials).

### 3. The wall explanation assigns the entire increase without isolating it

**Grade: SHOULD FIX**  
**Label: HYPOTHESIS** for the cause of this print's extra mass; **OBSERVED FACT** from source code for the profile differences.

**Script:** WHERE IT GOES: “It goes into the walls. Both profiles use two of them.” Visual: “Slicer cross-section of one bar with each nozzle: thin walls vs wide walls.”

**Why:** Wider perimeter bands can replace sparse interior fill with solid material. However, changing the standard profile also changes layer height and solid-shell thickness. The current inherited settings give nominal bottom thicknesses of 0.6 mm versus 1.2 mm, and top thicknesses of 1.0 mm versus 1.2 mm. Those differences can also change filament use. The total grams and one bar cross-section cannot attribute all 16.32 g to walls, or establish that walls are the dominant cause across the whole stand.

**Replacement narration:**

> Wider walls can use more filament. Both profiles are set to two wall loops.

The remaining approximate thickness explanation can stay. This wording states a supported mechanism without claiming a measured allocation of the extra mass.

**Visual correction:** Compare the same bar at the same physical height, orientation and scale, with wall and infill types distinguishable. Equal layer numbers would compare different heights when layer heights differ. Keep the model's outside dimensions fixed. To retain the stronger causal claim, inspect material use by feature across both complete slices and account for changes to solid fill and any other printed material. A time breakdown alone doesn't measure a mass breakdown.

**Sources:** [Bambu common process settings](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json), [0.20 mm inherited settings](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.20.json), and [0.40 mm settings for a 0.8 mm nozzle](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json) (manufacturer source code). [Bambu Studio preview documentation, printed page 71](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf#page=72) explains the Line Type display; it doesn't establish this stand's material allocation.

### 4. The spool warning turns one profile result into a nozzle rule

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**, based on source code and the limits of the supplied comparison.

**Script:** WORTH IT?: “Just expect a 0.8 to get through spools faster.”

**Why:** This comparison supports greater estimated material per stand for the selected profiles. It doesn't show that every 0.8 mm setup consumes more filament per object. Wall widths, loop counts, solid shells, infill and geometry affect the result. “Faster” also blurs material per print with material consumed per hour. The companion's corresponding warning is narrower, referring to parts with lots of walls.

**Replacement narration:**

> On this stand, that profile needs more filament per print.

**Sources:** [Bambu common process settings](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json) (manufacturer source code exposing the separate material-related settings); companion.md, THE FILAMENT COST (supplied primary text, no public URL provided). This conclusion is an inference about the comparison's scope, not a claim of a contrary printing experiment.

**Finding count: 2 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL.**

## 3. Claims that check out

“Checks out” below distinguishes mathematical or documentary support from independent verification of this particular print.

| Claim or visual | Label and result | Evidence |
|---|---|---|
| 50.93 g versus 67.25 g; spoken as 51 g versus 67 g; “about sixteen grams more” | **CALCULATION:** Correct rounding and subtraction. Both scripts agree. Original screenshot values remain unverified. | Supplied script and companion; arithmetic below. |
| “About a third more filament” | **CALCULATION:** 32.04% more relative to 50.93 g is a reasonable spoken approximation to one third. | Supplied numbers; arithmetic below. |
| 3 h 37 min versus 1 h 6 min; 2 h 31 min difference | **CALCULATION:** Correct, and consistent with the companion's truss estimates. “Two and a half hours” is reasonable rounding. | Supplied scripts; arithmetic below. |
| Standard profiles and a 0.8 mm High Flow configuration exist | **OBSERVED FACT:** The named P2S process profiles exist; the 0.8 profile includes a High Flow variant. This doesn't verify the author's actual selection. | [0.4 mm P2S Standard profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P2S.json) and [0.8 mm P2S Standard profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.40mm%20Standard%20@BBL%20P2S%200.8%20nozzle.json), manufacturer source code. |
| “Both profiles use two” walls | **OBSERVED FACT:** The published inheritance chain specifies two wall loops. Local overrides and special surfaces still require the actual project. | Both P2S profiles above inherit through [single-process common settings](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_common.json) to [common settings](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json), manufacturer source code. |
| Two walls are under 1 mm versus about 1.6 mm | **CALCULATION:** Supported as approximate perimeter-band thicknesses for these profiles, not exact measurements or a nozzle-diameter rule. | Profile widths above; [Bambu Flow.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Flow.cpp), source code; [Prusa's wall-overlap explanation](https://help.prusa3d.com/article/layers-and-perimeters_1748), manufacturer documentation. |
| Thick walls occupy a large share of a 7 mm bar | **CALCULATION:** Geometrically plausible if 7 mm is the relevant cross-section width. The actual CAD dimension wasn't supplied for verification. | Conditional arithmetic below; companion's STAND TWO agrees on approximately 7 mm. |
| $0.81 and $1.08 at the author's filament price | **CALCULATION:** Consistent with approximately $16/kg and cent rounding. **OBSERVED FACT:** Studio derives its estimate from the configured filament price. | [Bambu Studio print-summary documentation](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf#page=71); calculations below. The author's actual purchase price isn't established. |
| “In money it's small”; “that's a good deal” | **INTERPRETATION:** Personal value judgments, not universal economic claims. No factual correction needed once the time estimate is identified. | The displayed material-cost difference is $0.27. |

**OBSERVED FACT from the supplied texts:** The Short and companion agree on the truss masses, costs, estimated total times, approximate bar size, nozzle sizes and High Flow description. “Same file, same printer, same filament” is consistent between them but isn't independently established. “The exact same part” is reasonable shorthand for the same design, provided the project confirms unchanged geometry and scale; the internal toolpaths plainly differ.

**INTERPRETATION, visual and safety review:** The scripted gram and dollar graphics match the narration. The preview can illustrate wall placement, while the proposed final two-print shot needs actual footage. There are no angle claims, temperature values, nozzle-changing instructions or other specific unsafe actions in this Short. Fahrenheit-first ordering therefore has no applicable instance. No additional safety segment or temperature conversion is warranted by this text. The source-confirmed missing context that matters is already addressed above: estimate status and simultaneous profile changes.

## 4. Calculations rechecked

All entries in this section are **CALCULATION**. Inputs taken from the script are checked for internal consistency, not independently measured.

| Check | Independent arithmetic | Conclusion |
|---|---|---|
| Estimated time difference | (3 × 60 + 37) − (1 × 60 + 6) = 217 − 66 = 151 min = 2 h 31 min | Graphic is correct. 2.5 h = 150 min, only one minute less. |
| Extra filament | 67.25 − 50.93 = 16.32 g | “About sixteen grams” and “+16 g” are correct rounding. |
| Percentage increase | 16.32 ÷ 50.93 × 100 = 32.04398% | Approximately 32%, reasonably “about a third.” |
| Spoken masses | 50.93 rounds to 51; 67.25 rounds to 67; 67 − 51 = 16 | Narration and graphics agree. Use unrounded masses for the percentage. |
| Cost consistency at an illustrative $16/kg | 50.93 ÷ 1,000 × $16 = $0.81488 → $0.81; 67.25 ÷ 1,000 × $16 = $1.076 → $1.08 | A common unit price explains both amounts. $16/kg is inferred, not verified. |
| Cost difference | Displayed amounts: $1.08 − $0.81 = $0.27. Before rounding at $16/kg: 16.32 ÷ 1,000 × $16 = $0.26112 → $0.26 | Different rounding orders explain the one-cent difference. The script doesn't state a difference, so no correction is needed. |

**Approximate wall widths:** Published widths give 0.42 + 0.45 = 0.87 mm for the 0.4 profile, and 0.82 + 0.82 = 1.64 mm for the 0.8 profile. These simple sums ignore overlap. Using the rounded-extrusion spacing model, an illustrative two-line band is w₁ + w₂ − h × (1 − π/4): 0.87 − 0.20 × 0.214602 = 0.82708 mm; 1.64 − 0.40 × 0.214602 = 1.55416 mm. Thus “under a millimeter” and “about one point six” are defensible. These aren't measurements of the finished stand. Sources: [Bambu Flow.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Flow.cpp) (source code) and [Prusa's perimeter-overlap explanation](https://help.prusa3d.com/article/layers-and-perimeters_1748) (documentation).

**Share of a bar:** Assuming a straight cross-section 7 mm wide, two opposing perimeter bands occupy approximately 2 × 0.82708 ÷ 7 × 100 = 23.63% versus 2 × 1.55416 ÷ 7 × 100 = 44.40% of that width. This supports “a big share” as an illustration. Width fraction isn't volume fraction, and it doesn't predict a 32% whole-print mass increase. Angled bars, junctions and solid regions require the actual toolpaths.

**Solid-shell differences relevant to finding 3:** At the published nominal layer heights, bottom layers give 3 × 0.20 = 0.60 mm versus 3 × 0.40 = 1.20 mm. Top layers give 5 × 0.20 = 1.00 mm versus 3 × 0.40 = 1.20 mm. Sources: [0.20 mm process](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.20.json), [0.40 mm process](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json), and [common defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json) (source code). These calculations identify another changed parameter, not its contribution in grams.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT about missing evidence; UNVERIFIABLE actual time saving:** No measured truss times or print logs were provided. Time both prints with matching start/end definitions, including preparation consistently, to establish actual elapsed savings.
- **OBSERVED FACT about missing evidence; UNVERIFIABLE physical consumption:** The 50.93 g and 67.25 g figures are reported estimates. Weigh the finished parts to test part mass; measure spool loss and separate purge, priming and other waste to test total filament consumption. Those are different quantities.
- **OBSERVED FACT about missing evidence; UNVERIFIABLE printed detail:** No truss footage or close-ups were supplied. The closing visual's two physical prints, lettering and groove outcomes cannot be authenticated from prose or a slicer preview.
- **HYPOTHESIS; UNVERIFIABLE causal allocation:** “It goes into the walls” needs complete toolpath/material analysis. A physical mass comparison can confirm a difference but cannot by itself identify which feature caused it. A controlled reslice with relevant settings isolated could test the explanation without a physical print.

**Evidence gaps that don't require a physical experiment:** The original slicing screenshots, 3MF/CAD project, software version, saved settings and filament price weren't supplied. Consequently, the exact reported estimates, the same-file/printer/filament controls, the local two-loop settings and the actual 7 mm dimensions remain **UNVERIFIABLE** from this review packet. These can be checked from project records; web documentation cannot authenticate private print data. The numerical agreement between the two scripts is corroboration of consistency, not independent verification.

All external evidence used for conclusions is manufacturer documentation or manufacturer source code. Forum, blog and issue-report search results were not used as proof. The linked repository files are current mutable sources, not a recovered snapshot of the author's installation.
