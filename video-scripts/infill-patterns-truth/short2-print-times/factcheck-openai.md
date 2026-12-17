# Fact-check: Infill print times Short

## 1. Overall verdict

The Short's comparison is plausible, but its central benchmark is **UNVERIFIABLE** from the supplied files: the referenced `../slices/` directory is absent. The displayed arithmetic is internally consistent, while the explanations for timing, the lightning strength claim, and the generalization to bigger parts need narrower wording. The companion covers choosing patterns for different loads, but it does not establish the strongest pattern for every job.

Review scope: every narration passage and visual instruction in `script.md`; `companion.md` was used only to check coverage and consistency. Setup metadata was not treated as proof of experiments. Web sources checked on November 16, 2026; no slicer, printer, or physical experiment was run.

## 2. Findings ordered by severity

### 1. The underlying benchmark and “real” graphics need evidence

**Grade: MUST FIX**  
**Label: OBSERVED FACT** about the supplied evidence; benchmark status: **UNVERIFIABLE**.  
**Evidence type:** supplied script and filesystem inspection; manufacturer source code establishes estimation capability, not these results.

**Quoted sections:** HOOK, MOST ARE ABOUT THE SAME, THE SLOW ONES, and LIGHTNING:
“I sliced the same block twelve times”; “Same printer, same settings, twenty percent infill”; “Most of them came out at about twenty minutes”; “Adaptive cubic was the quickest”; “Gyroid took about twenty-eight minutes”; “honeycomb took about thirty”; “it didn't print any faster.”
Visuals include “Twelve real slices,” “their real paths,” 19.5 min, 11.3 g versus 13.0 g, 7.4 g versus 13.2 g, and equal lightning/grid time bars.

**Why:** None of the twelve slice outputs, resolved settings, exact times, or toolpaths is supplied. The named data directory does not exist at the referenced location. Web documentation cannot authenticate this particular run. This is missing evidence, not evidence that the numbers are false.

Retain these results only after checking all twelve original outputs against the same model, printer/filament profiles, slicer version, and settings except pattern. Check what each reported time and mass includes. “Most,” “quickest,” and “two stood out” require the full set; equal bars require exact times or an explicit rounding convention. Verify that graphics come from those actual toolpaths.

**Replacement wording, conditional on confirming the outputs:**

> “I compared Bambu Studio's estimates for the same block with twelve infill patterns. Same printer profile and settings, with infill set to twenty percent.”

> “Gyroid was estimated at about twenty-eight minutes, and honeycomb at about thirty.”

> “Lightning needed about half the filament of grid, but its estimated time was about the same.”

Use the last sentence only if the recovered times support “about the same.” Label all charts “SLICER ESTIMATES,” with axes “Estimated time (min)” and “Estimated filament (g).” If the outputs cannot be recovered, remove the benchmark numbers and personal experiment claim; wording changes alone cannot validate them. The existing late estimate disclaimer is correct, but moving it forward makes the comparison clearer.

**Source:** [Bambu Studio GCodeProcessor.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp), estimation tags and `update_estimated_times_stats`. No public source verifies the claimed run.

### 2. The timing explanations are hypotheses, not demonstrated causes

**Grade: SHOULD FIX**  
**Label: HYPOTHESIS** for these slices; **OBSERVED FACT** for the documented mechanisms.  
**Evidence type:** manufacturer source code and documentation.

**Quoted lines:**

> “On a small block like this, the walls and the top and bottom layers take a big share of the time.”

> “Gyroid's curves and honeycomb's constant turns slow the nozzle down.”

**Why:** Totals alone cannot establish the wall/surface share or how much turning caused either gap. Bambu's estimator accounts for motion and acceleration limits and junction speed changes. Its settings also include minimum-layer-time cooling slowdown, which could help explain similar times despite different material use. That is a candidate explanation, not a finding about this run. Prusa documents honeycomb's higher material use as another relevant difference.

Check feature-time breakdowns, path lengths, speed previews, and cooling settings before assigning the observed gaps to one cause. An animation of a turning nozzle demonstrates geometry, not the size or cause of a timing penalty.

**Replacement wording:**

> “Walls and solid top and bottom layers also take time, so less infill doesn't guarantee a much faster print.”

> “Those curves and turns can limit speed, but path length and other settings matter too.”

Keep the actual path animation, but don't animate invented pauses as if they were measured.

**Sources:** [Bambu motion estimator](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp), acceleration and junction calculations; [Bambu settings source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), `slow_down_for_layer_cooling`; [Prusa infill documentation, Honeycomb](https://help.prusa3d.com/article/infill-patterns_177130). Current source code is not proof of the unidentified version used for the slices.

### 3. Lightning's purpose is supported; “almost no strength” is not a measured result

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**; “almost no strength” for this specimen is **UNVERIFIABLE**.  
**Evidence type:** manufacturer documentation, published on its own blog; no mechanical study or test of this block supplied.

**Quoted line:** “And it gives the inside almost no strength.”

**Why:** UltiMaker describes lightning as internal support that minimizes material where support is unnecessary, and recommends other patterns when strength is the goal. That supports caution, but it does not quantify reinforcement as nearly zero for every geometry and loading direction. A slice-time comparison cannot measure strength. The companion's specialist section gives the useful missing explanation: lightning supports upper surfaces.

**Replacement wording:**

> “It's mainly there to support the top surfaces, not reinforce the part.”

**Source:** [UltiMaker: How to print like a flash with lightning infill](https://ultimaker.com/learn/how-to-print-like-a-flash-with-lightning-infill/), “How does lightning infill work?” and “Which settings to use?” This is primary manufacturer guidance, not independent experimental evidence.

### 4. Larger size does not automatically mean a larger infill time share

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**, supported by geometric **CALCULATION** under stated assumptions.  
**Evidence type:** manufacturer documentation plus independent geometry reasoning.

**Quoted line:** “A bigger part spends more of its time on infill, so the gaps can grow.”

**Why:** The first clause is too broad. A larger thin plate or hollow shell need not gain much sparse infill. Uniformly enlarging a bulky shape while retaining shell thickness can increase the interior's relative importance, but that alone does not determine print-time shares. The existing “gaps can grow” is appropriately conditional.

**Replacement wording:**

> “A bulkier part can spend more time on infill, so the gaps can grow.”

**Visual correction:** Show the block enlarged in all three dimensions with comparable shell thickness, rather than an arbitrary larger object.

**Source:** [Prusa infill documentation, Adaptive cubic](https://help.prusa3d.com/article/infill-patterns_177130) identifies large internal volume as relevant. The scale calculation appears in section 4; neither source nor calculation predicts these particular time gaps.

### 5. The closing promise overstates the companion's conclusion

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT** about companion coverage; **INTERPRETATION** about the promise.  
**Evidence type:** supplied companion script, used as a primary record of its contents.

**Quoted line:** “The full video covers which pattern is strongest for which job.”

**Why:** The companion's “GYROID” chapter explicitly says there is no universal winner. “A QUICK WAY TO PICK” supplies starting choices for compression, bending, mixed loads, a known pull, TPU, and unloaded objects. The shelf-bracket section also calls its settings a prototype starting point. That supports a selection guide, not a definitive strongest-pattern mapping.

**Replacement wording:**

> “The full video covers how to choose a pattern for the job.”

**Source:** `companion.md`, chapters “GYROID,” “A QUICK WAY TO PICK,” and “PAYOFF: THE SHELF BRACKET.” No web URL applies; the published video was not searched.

### 6. “Lines” leaves the tested Bambu pattern ambiguous

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT** about setting names; the tested selection is **UNVERIFIABLE**.  
**Evidence type:** manufacturer source code.

**Quoted line:** “Grid, triangles, cubic, lines, even concentric.”

**Why:** Bambu Studio lists “Line” and “Rectilinear” as separate choices. The companion uses “lines” for Cura's terminology, so carrying that name into a Bambu benchmark could identify the wrong pattern. Recover the selected key and use its exact display name in both narration and graphics.

**Replacement wording, if Rectilinear was selected:**

> “Grid, triangles, cubic, rectilinear, even concentric.”

If the selected key was `line`, say “line” instead. Do not guess which was used.

**Source:** [Bambu Studio PrintConfig.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), `sparse_infill_pattern` values and labels. Companion cross-check: “LINES AND GRID.”

### 7. Make clear that twelve patterns are a selection

**Grade: OPTIONAL**  
**Label: INTERPRETATION**, based on an **OBSERVED FACT**.  
**Evidence type:** manufacturer source code.

**Quoted line:** “I sliced the same block twelve times in Bambu Studio, once for each infill pattern.”

**Why:** “Each” could imply the entire available menu, which contains more than twelve patterns. The visual “SAME BLOCK · 12 PATTERNS” is fine. This is a small scope clarification, not a finding that twelve slices are impossible.

**Replacement wording:**

> “I sliced the same block twelve times in Bambu Studio, using twelve different infill patterns.”

The replacement hook in finding 1 already resolves this ambiguity.

**Source:** [Bambu Studio's infill choices](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), `sparse_infill_pattern`.

### 8. Show all three block dimensions

**Grade: OPTIONAL**  
**Label: INTERPRETATION** from internal consistency.  
**Evidence type:** supplied script.

**Quoted visual:** “ESTIMATES · ONE 40 MM BLOCK”

**Why:** The script's data note specifies 40 × 40 × 20 mm. “40 mm block” is not necessarily false, but could be interpreted as a 40 mm cube, with twice the stated volume. The model dimensions themselves remain unverified without the model.

**Replacement graphic:**

> “ESTIMATES · 40 × 40 × 20 MM BLOCK”

No narration change is necessary.

**Source:** `script.md`, data note and THE CATCH visual; no external URL can verify the missing model.

## 3. Claims that check out

These are supported general claims or internal checks, not validation of the missing benchmark.

| Claim or passage | Label and evidence type | Result and source |
|---|---|---|
| Bambu Studio offers the named patterns, subject to resolving “lines.” | OBSERVED FACT; manufacturer source code | Grid, Triangles, Cubic, Concentric, Adaptive Cubic, Gyroid, Honeycomb, and Lightning are listed. [Bambu settings](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). |
| Adaptive cubic can reduce filament consumption. | OBSERVED FACT; manufacturer documentation | Its density varies with proximity to the exterior. This supports the mechanism, not the claimed 11.3 g result or fastest ranking. [Prusa](https://help.prusa3d.com/article/infill-patterns_177130). |
| Honeycomb can take longer to print. | OBSERVED FACT; manufacturer documentation | A higher time cost is documented; 30 minutes for this block remains unverified. [Prusa](https://help.prusa3d.com/article/infill-patterns_177130). |
| Lightning can use substantially less material. | OBSERVED FACT; manufacturer documentation | It concentrates support where needed. Equal percentage settings do not guarantee equal material use. [UltiMaker](https://ultimaker.com/learn/how-to-print-like-a-flash-with-lightning-infill/). |
| “About half,” “seven grams instead of thirteen,” and “just under twenty minutes.” | CALCULATION; supplied numbers | Acceptable rounding of 7.4/13.2 g and 19.5 min. Arithmetic below does not authenticate the input values. |
| “These are estimates for one small block”; checking one's own slicer estimate. | OBSERVED FACT / INTERPRETATION; source code | Correct framing and sensible comparison advice. Bambu computes estimated times. [Bambu estimator](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp). |
| Full-video coverage of pattern choice by job. | OBSERVED FACT; supplied companion | Present, subject to finding 5. Its claims that lightning often saves time and gyroid can be slower do not conflict with a single block's contrary or larger effects. No matching benchmark numbers appear in the companion. |

**Visual audit — INTERPRETATION:** The written weights and approximate spoken values agree. The twelve-panel grid, comparative bars, and traced toolpaths cannot be authenticated without assets and slice outputs. The closing full-video graphic is consistent with the supplied companion and the user's statement that it is published. No time-axis or bar-length error can be established from text-only directions.

**Safety and units — INTERPRETATION:** No unsafe action is instructed in this Short. There are no temperature claims to convert to Fahrenheit first, and no angle measurements requiring a reference-axis correction. “Speed is only half of it” is a rhetorical expression, not a numerical 50% claim; the calls to like, share, and subscribe require no factual verification.

## 4. Calculations rechecked

All entries are **CALCULATION**, independently recomputed from the script's stated values. They are conditional arithmetic, not experimental confirmation.

| Check | Arithmetic | Result |
|---|---|---|
| Lightning as a fraction of grid | 7.4 ÷ 13.2 × 100 | 56.06%, reasonably “about half.” |
| Lightning saving | 13.2 − 7.4 = 5.8 g; 5.8 ÷ 13.2 × 100 | 43.94% less filament, not exactly 50% less. |
| Spoken whole-gram values | 7.4 rounds to 7; 13.2 rounds to 13 | Narration and visual agree at different precision. |
| Adaptive cubic saving versus cubic | 13.0 − 11.3 = 1.7 g; 1.7 ÷ 13.0 × 100 | 13.08% less filament. |
| Adaptive cubic time | 19.5 min = 19 min + 0.5 × 60 s | 19 min 30 s, or 30 s under 20 min. |
| Gyroid versus an approximate 20-minute baseline | 28 − 20 = 8 min; 8 ÷ 20 × 100 | About 40% longer; not a precise comparison without exact baseline times. |
| Honeycomb versus that baseline | 30 − 20 = 10 min; 10 ÷ 20 × 100 | About 50% longer, with the same limitation. |
| “Most” of twelve | More than 12 ÷ 2 = 6 | At least 7 must be near 20 minutes. The full list is missing, so this cannot be checked. |
| Block volume | 40 × 40 × 20 = 32,000 mm³; 32,000 ÷ 1,000 | 32 cm³. A 40 mm cube would be 64 cm³. |
| Illustrative uniform scaling, not a print prediction | Original surface: 2(40×40 + 40×20 + 40×20) = 6,400 mm². Doubling each dimension multiplies volume by 2³ = 8 and surface by 2² = 4. | Volume/surface rises from 32,000/6,400 = 5 mm to 256,000/25,600 = 10 mm. This supports the bulky-shape explanation, not a universal timing rule. |

Exact lightning/grid time equality cannot be calculated because neither exact time is provided. Likewise, 20% sparse infill is a setting, not a calculation that the entire object uses 20% of solid-model material; shells and pattern-dependent geometry prevent that inference. [UltiMaker's lightning explanation](https://ultimaker.com/learn/how-to-print-like-a-flash-with-lightning-infill/) specifically describes geometry-dependent material use.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT / UNVERIFIABLE; missing slice records:** The twelve-run account, fixed settings, dimensions, rankings, estimates, and “real paths” need the original projects, settings, and outputs. A recorded or reproducible slicing demonstration can verify estimates without printing anything.
- **HYPOTHESIS / UNVERIFIABLE; no timing analysis:** The wall-time share and causes of the gyroid, honeycomb, and lightning results need feature breakdowns and controlled comparisons. Changing one relevant setting at a time could test an explanation; total-time bars cannot.
- **OBSERVED FACT / UNVERIFIABLE; no physical test:** Actual elapsed times and consumed filament require printing, timing, and measurement with consistent start/end and material-accounting rules. Slicer predictions are not measurements.
- **HYPOTHESIS / UNVERIFIABLE; no mechanical study of the specimens:** “Almost no strength” or any strongest-pattern conclusion needs defined loads, orientations, failure criteria, and repeated specimens. This slicing comparison supplies none of those measurements.
- **HYPOTHESIS / UNVERIFIABLE; no larger-model comparison:** Growing timing gaps need additional slices at specified sizes and settings. Physical prints are needed only if the conclusion concerns actual rather than predicted times.

No forum or issue report was used as supporting evidence. Bambu's wiki page could not be retrieved, so its contents were not treated as verified; the review uses accessible manufacturer source code and documentation instead.

Finding count: **1 MUST FIX, 5 SHOULD FIX, 2 OPTIONAL**.
