# Fact-check: slicer startup time Short

## 1. Overall verdict

The core advice is sound: startup overhead matters proportionally more on short jobs, and batching shares that overhead. The main correction is to distinguish preparation already included in Bambu Studio's total from additional startup delay; the current example can imply double-counting. The companion supports the subject and batching advice, but the exact personal timing remains unverified, and neither “real total” nor “every gap” is justified.

Reviewed 12 December 2026. Scope: every narration claim and proposed visual in `script.md`, with `companion.md` used only to check consistency and promised coverage. Setup metadata was excluded. Evidence below is manufacturer documentation, official source code, a physics textbook, the supplied scripts, and independent arithmetic; no forum or issue report is used to establish a finding. Public source code describes the inspected implementation, not necessarily the creator's installed version. No slicer, printer, or physical experiment was run.

## 2. Findings, ordered by severity

### 1. Separate startup overhead from the amount missing from the estimate

**Script:** HOOK: “Your slicer says twenty minutes.” WHY: “In Bambu Studio that shows up as the prepare time…” CLOSE: “That's why your twenty-minute part runs late.” Visual: “20m” becomes “≈ 30m (example)”. Related heading: “Why Short Prints Always Run Late”.

**Grade: MUST FIX. Label: INTERPRETATION, based on OBSERVED FACT. Evidence: official source code and supplied companion.**

**Why:** Bambu Studio displays preparation separately but includes it in total time. Its renderer computes model time by subtracting preparation and, where applicable, timelapse from the total. The Short never identifies which number “20m” means. A seven-minute preparation estimate does not establish ten minutes of lateness. The omitted distinction matters more than the illustrative label: only the difference between actual and estimated preparation contributes to startup-related error.

The companion explicitly says to add only what the slicer misses and acknowledges that prints can finish early. The Short's “Always” heading conflicts with that qualification. The closing sentence also treats one possible cause as the established cause of this example.

**Replacement wording:** Replace the first two estimation sentences with: “Bambu Studio includes a startup estimate in the total. If startup takes longer, your print finishes late.” Replace the closing sentence with: “That's one reason a twenty-minute estimate can run late.” Replace the heading with: “Why Short Prints Can Run Late”.

**Visual correction:** Label the hook “SLICER TOTAL: 20m” and the final clock “ACTUAL: ≈30m, illustrative”. If depicting the missing ten minutes, label it “EXTRA DELAY”, not “PREPARE TIME”. The seven-minute card must remain visibly part of the estimate. The bars should identify whether 20 minutes and 10 hours include startup, using the same convention for both.

**Source:** [Bambu Studio renderer, estimated-time display, especially lines 3061–3067 and 3124–3138](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/GCodeRenderer/BaseRenderer.cpp). Local comparison: `companion.md`, INTRO, WHEN THE PRINTER AND SLICER DISAGREE, and OUTRO.

### 2. Preparation is not simply one fixed guess

**Script:** “The slicer can't time most of that. It just adds a set guess.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official source code.**

**Why:** In the inspected Bambu Studio implementation, preparation accumulates timed startup moves and includes compensation for routines such as G29. M109 and M190 handlers record temperature targets without calculating those heating waits. This is a mixture of modeled and approximated behavior, not just one fixed duration. “Most” also lacks a defined denominator or supporting measurement, and the statement unnecessarily generalizes across slicers.

**Replacement wording:** “Bambu Studio times some startup steps and estimates others. That estimate can miss some of the wait.” This is an alternative to the first replacement in finding 1; don't insert both versions of the same passage.

**Visual correction:** Keep HEATING, BED CHECK, and CALIBRATION as activities. Don't imply that the displayed preparation number measures all three accurately.

**Source:** [Bambu Studio GCodeProcessor.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp), `TimeMachine::calculate_time`, `process_G29`, `process_M104`, `process_M109`, and `process_M190`.

### 3. Slicing produces an estimate, not a measured total

**Script:** “Slice the full plate to see the real total.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official source code and supplied companion.**

**Why:** Slicing the batch is the right comparison, but it cannot measure actual elapsed time. Calling its output “real” contradicts the Short's explanation of estimation error. The companion repeats this wording in THE START OF THE PRINT, but its later measurement procedure clearly distinguishes slicer totals from real times. This finding concerns the Short, not a proposed revision of the published companion.

**Replacement wording:** “Slice the full plate to see its estimated total.”

**Visual correction:** “SLICE THE FULL PLATE” is already accurate and can stay.

**Source:** [Bambu Studio's “Time Estimation” and “Total Estimation” display](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/GCodeRenderer/BaseRenderer.cpp). Local comparison: `companion.md`, MAKE YOUR OWN ESTIMATE.

### 4. The specific personal preparation figure needs original evidence

**Script:** “…on my P2S it was about seven minutes.” Visual: “Real Bambu Studio card: ‘Prepare time 7m2s’.”

**Grade: SHOULD FIX. Label: OBSERVED FACT claimed by the script, currently UNVERIFIABLE. Evidence: supplied scripts; original screenshot/project absent.**

**Why:** The companion reports about seven minutes in a nozzle test and identifies a P2S elsewhere. That is consistent with the Short, but it is not independent evidence of exactly 7m2s. Public documentation confirms the product and UI terminology, not what appeared on this creator's screen. The narration should also identify the figure as an estimate, not a stopwatch measurement.

**Replacement wording, if the original screen confirms it:** “On my P2S test, Bambu Studio estimated about seven minutes of preparation.”

**Replacement wording, if that evidence is unavailable:** “Bambu Studio shows a separate preparation estimate before you print.”

**Visual correction:** Use the actual screenshot showing 7m2s, with the printer profile and software version documented in production notes. Otherwise remove the claim that the card is real and omit the exact figure, or label a schematic clearly as illustrative.

**Sources:** [Official P2S manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf); [Bambu Studio preparation label](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/GCodeRenderer/BaseRenderer.cpp). Neither verifies this personal observation. Local comparison: `companion.md`, THE START OF THE PRINT and WHEN THE PRINTER AND SLICER DISAGREE.

### 5. “Every gap” overpromises the companion's coverage

**Script:** “The full video, with every gap in the estimate, is on the channel.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: supplied companion script, not a web source.**

**Why:** The companion covers startup, color changes, motion-profile mismatches, changes during printing, pauses, cooling after printing, and a method for measuring personal corrections. That supports “main gaps”, not an exhaustive claim covering every printer, firmware, and slicer. Publication is accepted from the user's supplied context; the channel was not searched.

**Replacement wording:** “The full video covers the main gaps in the estimate. It's on the channel.”

**Visual correction:** The end card's “full video on the channel” is consistent with the supplied context and can stay.

**Source:** `companion.md`, THE PLAN and the subsequent named chapters. No external URL applies; the user specifically requested a local companion comparison.

### 6. Scope the startup routine to the printer being shown

**Script:** “Before the first layer, the printer heats the bed and the nozzle, checks the bed, and often runs a calibration or two.” Visual: HEATING · BED CHECK · CALIBRATION.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

**Why:** The P2S supports pre-print bed leveling and flow dynamics calibration, with Auto, On, and Off choices. Auto can skip a full routine when prior results remain usable. This supports the example but does not establish how “often” printers generally calibrate, or that every printer checks the bed before each job. The companion more carefully distinguishes “many” printers and “some” routines.

**Replacement wording:** “Before the first layer, my P2S heats the bed and nozzle. Depending on the settings, it also checks the bed and calibrates.”

**Visual correction:** Add “P2S EXAMPLE” and mark checks/calibration “DEPENDS ON SETTINGS”. Don't present these icons as a mandatory sequence for every printer.

**Source:** [P2S manual, section 6.3, printed page 60](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=61).

## 3. Claims and visuals that check out

| Claim or element | Label and evidence | Result |
|---|---|---|
| Bambu Studio and P2S are correctly named; “Prepare time” is an actual UI label. | OBSERVED FACT, manufacturer documentation and [official renderer source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/GCodeRenderer/BaseRenderer.cpp). | Correct terminology. The exact personal value still requires finding 4's evidence. |
| “Heat a hotter bed, or start from cold, and the real start can take longer.” | INTERPRETATION from the heat relationship in [OpenStax, Temperature Change and Heat Capacity](https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity), textbook documentation. | For the same hardware, a larger temperature rise requires more energy. “Can” appropriately allows for overlapping startup tasks; no precise delay is promised. |
| A few extra minutes have greater relative impact on a 20-minute job than a ten-hour job. | CALCULATION, section 4. | Correct. “Hardly matter” is reasonable informal commentary about relative duration, not a deadline guarantee. |
| Ten copies in one plate job share one startup. | INTERPRETATION from [Prusa's documentation of multiple objects in one print](https://help.prusa3d.com/article/sequential-printing_124589) and the P2S manual's per-job setup. | Sound for copies that fit and print together. This does not promise ten times the printing speed or identical startup durations between jobs. |
| Ten separate jobs becoming one batch, and “SLICE THE FULL PLATE”. | INTERPRETATION, same documentation. | Suitable illustration of fewer job starts. It should not depict identical cold warm-ups as measured facts. |
| The companion covers startup and recommends batching ten copies. | OBSERVED FACT, supplied `companion.md`, THE START OF THE PRINT. | Direct match. About seven minutes, ten hours, twenty minutes, and ten copies agree between scripts. |
| HOOK and CLOSE mark the 20-to-30-minute example as illustrative. | OBSERVED FACT, supplied visual directions. | Appropriate labeling, provided it is not presented as a measured result or guaranteed correction. A clock just past 30 minutes is compatible with “≈30m”. |

**INTERPRETATION, safety check:** No unsafe action is instructed. The Short does not tell viewers to disable safeguards or handle hot components. For any added part-removal footage, follow the [P2S manual, section 2.4](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=23), which requires cooling before removal to avoid burns and damage. No extra spoken safety disclaimer is needed for the supplied footage directions.

**OBSERVED FACT, script inspection:** The Short contains no numeric temperatures or angles, so no Fahrenheit/Celsius ordering or angular-reference correction is needed. The important missing distinction is already covered in finding 1; the Short does not need to reproduce the full video's other chapters.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the script's numbers. They are explanatory arithmetic, not test results.

1. **Rounding the card:** 7m2s = (7 × 60) + 2 = 422 seconds. 422 ÷ 60 = 7.0333 minutes. “About seven minutes” is accurate rounding, if the card is authentic.

2. **The hook's overrun:** 30 − 20 = 10 minutes. 10 ÷ 20 × 100 = 50% longer than estimated. “Still not done” at 30 minutes means the final overrun is greater than ten minutes; the closing approximation need not mean exactly 30:00.

3. **Seven minutes is not ten minutes:** Even if preparation were entirely excluded, 20m + 7m2s = 27m2s, not 30m. The difference to 30m is 2m58s. More importantly, Bambu's total already includes its preparation estimate, as established in finding 1.

4. **Consistent example using a 20-minute total:** Estimated model time = 20m00s − 7m02s = 12m58s, assuming no separately displayed timelapse. If modeled work takes exactly that long and actual completion is 30 minutes, actual preparation would need to be 30m00s − 12m58s = 17m02s. Its excess over the estimate is 17m02s − 7m02s = 10m00s. This is a hypothetical illustration, not evidence that the creator's startup took 17 minutes.

5. **Bars using total durations:** Ten hours = 10 × 60 = 600 minutes = 36,000 seconds. A 422-second startup occupies 422 ÷ 1,200 × 100 = 35.17% of a 20-minute total, versus 422 ÷ 36,000 × 100 = 1.17% of a ten-hour total. Thin versus thick startup segments are justified if these are the chosen definitions. If the labels instead mean model-only durations, include startup in each denominator. Do not mix the two conventions.

6. **Equal extra delay:** An illustrative seven extra minutes is 7 ÷ 20 × 100 = 35% of a 20-minute estimate, versus 7 ÷ 600 × 100 = 1.17% of ten hours. This establishes the relative impact, not a claim about typical error.

7. **Batching starts:** Ten jobs − one job = nine fewer starts. If, only for illustration, every startup were 422 seconds, avoided startup would be 9 × 422 = 3,798 seconds = 63m18s. This is not a verified batch-time saving: actual starts can differ, and the batch's printing time must be evaluated separately.

The Short contains no other explicit arithmetic. The companion's separate calculations were not re-fact-checked, as requested.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE personal observation:** The 7m2s display needs the original screenshot or reproducible project/settings. A screenshot establishes the estimate only, not actual preparation time.
- **HYPOTHESIS:** Startup alone caused a 20-minute total to exceed 30 minutes. Record pressing Print, first model extrusion, and job completion, together with the slicer's preparation and total estimates. Distinguish model extrusion from purge or calibration lines. Compare actual startup with estimated startup; a startup stopwatch alone cannot establish the total estimation error or exclude slow printing and pauses.
- **HYPOTHESIS:** A colder start or higher bed target increases total startup on this exact P2S by a particular amount. Compare controlled runs with starting temperatures, settings, and calibration choices recorded. Overlapping heating and checks mean isolated heating time need not equal the total added delay.
- **UNVERIFIABLE performance result:** The actual saving from ten copies together versus ten separate jobs. Compare the same parts and settings, record start conditions, and use the same timing endpoints. A slice comparison provides estimates; elapsed-time measurements establish realized savings.
- **UNVERIFIABLE finished visuals:** Only visual directions were supplied. The final screenshot authenticity, clock animation, bar proportions, and on-screen example labels cannot be inspected here.

Finding count: **1 MUST FIX, 5 SHOULD FIX, 0 OPTIONAL**.
