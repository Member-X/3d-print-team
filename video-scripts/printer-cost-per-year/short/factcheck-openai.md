# Fact-check: printer power Short

## 1. Overall verdict

The central arithmetic supports about $119 for the assumed year, but this is an estimate, not a verified electricity bill. The Short needs clearer estimate labeling, a better-supported wattage description, and corrections to its formula graphic and daily-hours wording. The companion does cover filament and parts, and its shared cost figures agree with the Short under the same assumptions.

Reviewed December 11, 2026. Scope: all narration and visual directions in `script.md`, with title and cover wording checked for the same central claim. Setup metadata was excluded; `companion.md` was used only to check consistency and the promised coverage, not independently fact-checked or searched for online. Findings: **1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL**.

## 2. Findings ordered by severity

### 1. Present the headline as an estimate and preserve its scope

**Quoted line:** “The electricity for all of it cost about a hundred and nineteen dollars.” Also the repeated “$119 POWER” stamps, closing claim, and “The Power Cost $119” title.

**Grade: MUST FIX. Label: INTERPRETATION.**

**Why:** The companion explicitly says there is no power meter on this printer. It applies an assumed 200 W draw and one month's electricity rate to the year, then excludes AMS drying power. “About” acknowledges rounding but does not adequately convey these modeling assumptions. The Short's “for all of it” also loses the companion's exclusion. Bambu's manual confirms that AMS drying uses a power supply, so this is a real additional electrical load, not a purely hypothetical omission. The actual personal annual electricity cost is **UNVERIFIABLE** from the supplied material.

**Replacement narration:** “I estimate about a hundred and nineteen dollars for printing and standby, excluding filament drying.”

**Replacement graphics:** `≈ $119 ESTIMATED POWER`; small qualifier: `Printing + standby; excludes drying`. Label the power curve `Illustration`, as the companion does. Use `POWER ESTIMATE ≈ $119` on the cover and “My Printer Ran 3,450 Hours. I Estimate $119 in Power #Shorts” for the title. These changes identify the estimate once clearly; the following calculation sentences don't all need hedges.

**Evidence:** Supplied companion, “HOW MUCH POWER A PRINTER USES,” “READING YOUR POWER BILL,” and “WHAT I DIDN'T COUNT” (script documentation, not independent measurement). [Bambu P2S user manual, printed pages 9 and 78](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf) (manufacturer documentation). [Virginia Cooperative Extension energy-use guide](https://www.pubs.ext.vt.edu/content/dam/pubs_ext_vt_edu/2901/2901-9014/BSE-301.pdf) (technical guidance documenting the estimation method).

### 2. Use the verified specification, without implying a guaranteed conservative ceiling

**Quoted lines:** “Bambu's pages put the P2S somewhere between one and two hundred watts while it prints PLA. I used two hundred watts to be safe.”

**Grade: SHOULD FIX. Labels: OBSERVED FACT and INTERPRETATION.**

**Why:** Bambu's accessible quick-start guide lists 200 W for steady PLA printing at both listed supply voltages. The manufacturer spec sheet hosted by a reseller agrees. I could not directly retrieve the official wiki pages to verify a current conflicting 100 W figure. A January 2026 Reddit comment reproduces an alleged wiki table containing 100 W at 110 V, but that is weaker, secondhand evidence. The claim about conflicting current Bambu pages is therefore **UNVERIFIABLE**, not proven false.

Steady PLA power is also not a demonstrated upper bound on this owner's whole-year average. The companion includes PETG printing, and the specification distinguishes warm-up from steady printing. Using 200 W is a modeling choice; “to be safe” overstates what the evidence establishes. Warm-up energy is not separately modeled, and the available records don't establish whether the hours counter includes it. Do not add a guessed warm-up correction or assert that the total must be an underestimate.

**Replacement narration:** “After a few minutes warming up, Bambu lists two hundred watts for steady PLA printing. That's the figure I'm using for this estimate.”

**Evidence:** [Bambu quick-start guide, printed pages 28–29](https://csm.bblcdn.com/hub/ab70ba02c75141ec938842bc10153d41.pdf) (manufacturer documentation); [P2S spec sheet, page 2](https://www.solidprint3d.co.uk/wp-content/uploads/2025/10/Bambu-Lab-P2S-specification.pdf) (manufacturer specification hosted by a reseller). [Reddit reproduction](https://www.reddit.com/r/BambuLab/comments/1q9re1d/new_to_3d_printing/) (forum report, weak evidence of historical wording, not technical validation). The [official power-consumption wiki](https://wiki.bambulab.com/en/general/power-consumption) was inaccessible during this review and is not cited as inspected evidence.

### 3. Repair the formula graphic's units and equality chain

**Quoted visual:** “200 W × 3,450 h = 690 kWh × 16.3¢ = $113 + standby $7.”

**Grade: SHOULD FIX. Label: CALCULATION.**

**Why:** The first product is 690,000 Wh, equivalent to 690 kWh. As written, the chain equates energy with money, leaves `/kWh` off the tariff, and attaches standby to the printing-only calculation. Its rounded dollar components also appear to sum to $120 while the headline says $119. The unrounded result explains the headline correctly; this is a presentation problem, not evidence that $119 is the wrong modeled total.

**Replacement visual, shown as three successive lines:**

```text
0.200 kW × 3,450 h = 690 kWh
690 kWh × $0.163/kWh = $112.47
$112.47 + $6.92 standby ≈ $119 estimated total
```

**Replacement narration:** “At sixteen point three cents a kilowatt hour, that's about a hundred and twelve dollars. Standby adds about seven more.”

“About sixteen cents” and “about a hundred and thirteen dollars” are tolerable spoken approximations, but the revised graphic makes the exact arithmetic transparent. The companion's same approximate $113 does not establish a different underlying cost.

**Evidence:** Independent arithmetic below; [Virginia Cooperative Extension energy-use guide](https://www.pubs.ext.vt.edu/content/dam/pubs_ext_vt_edu/2901/2901-9014/BSE-301.pdf) (technical documentation of watts, hours, kWh, and tariff multiplication).

### 4. Match the daily average and identify the year consistently

**Quoted lines:** “this year”; “a printer that ran nine hours a day.” **Visual:** “≈ 9.5 h / day”.

**Grade: SHOULD FIX. Labels: CALCULATION and INTERPRETATION.**

**Why:** For a 365-day period, 3,450 ÷ 365 = 9.452 hours per day. Nine hours is defensible whole-hour rounding, but the close should match its 9.5-hour graphic and make clear this is an average. The companion identifies December 2025–December 2026, whereas “this year” can imply calendar 2026 or year-to-date. No dated hour-counter records establish the exact period. This is a wording ambiguity, not proof the hours are false.

**Replacement hook:** “My 3D printer ran three thousand four hundred and fifty hours over a year.”

**Replacement close:** “About a hundred and nineteen dollars, averaging nine and a half printing hours a day.”

**Graphic:** `≈ 9.5 printing h/day average`. Retain the estimate label from finding 1 and use the actual recorded start and end dates if available.

**Evidence:** Supplied companion INTRO (local script documentation, no public URL); independent division below. The [energy-use guide](https://www.pubs.ext.vt.edu/content/dam/pubs_ext_vt_edu/2901/2901-9014/BSE-301.pdf) documents why the duration matters to annual estimates.

### 5. Make the standby assumption visible

**Quoted line:** “Standby adds about seven more.”

**Grade: OPTIONAL. Labels: HYPOTHESIS and CALCULATION.**

**Why:** The $7 follows if the printer spends every remaining hour of a 365-day year in approximately 8 W standby. That reproduces the companion's model, but it is not a measured operating schedule. A reseller's reproduction of Bambu's FAQ lists 7.8–8.2 W for Wi-Fi standby; direct official verification of this range was unavailable. This is reasonable as an explicitly stated assumption, with weaker sourcing than the verified printing specification. No extra spoken explanation is necessary once the headline clearly says “estimate.”

**Optional replacement narration:** “Leaving it on between prints adds about seven dollars.”

**Optional visual note:** `Assumes 8 W standby for the other 5,310 hours`.

**Evidence:** [Reseller-hosted FAQ reproduction](https://3dcentrooeste.com.br/wiki-bambu-lab/p2s/p2s-faq/) (secondary documentation, not independently authenticated manufacturer text); [DOE standby measurement guidance](https://www.energy.gov/cmei/femp/measuring-standby-power) (official technical guidance summarizing IEC 62301, not a P2S measurement). Actual standby consumption and duration remain **UNVERIFIABLE** without records or measurement.

## 3. Claims that check out

| Claim or visual | Label | Result and evidence |
|---|---|---|
| P2S model name, PLA printing, higher warm-up draw followed by lower steady draw | OBSERVED FACT | Supported by the [manufacturer quick-start guide](https://csm.bblcdn.com/hub/ab70ba02c75141ec938842bc10153d41.pdf), printed pages 28–29. Documentation specifies a roughly 3–5-minute warm-up at maximum power. A schematic curve is appropriate, not a measured trace. |
| 200 W for 3,450 hours gives 690 kWh | CALCULATION | Correct energy conversion. The [extension guide](https://www.pubs.ext.vt.edu/content/dam/pubs_ext_vt_edu/2901/2901-9014/BSE-301.pdf) documents the method. |
| About $119 total and about three cents per printing hour | CALCULATION | $119.39424 and 3.4607¢ per printing hour under the stated model. Three cents is acceptable coarse rounding. |
| At 30¢/kWh, about $220 | CALCULATION | $219.744 including standby. The hypothetical tariff is not presented as a claim about an actual utility. |
| Filament bought costs more than four times the estimated power; bars show $520 and $119 | CALCULATION | Companion's $519.60 purchase estimate divided by modeled power is 4.352. Rounded labels agree. Keep a common zero baseline and a roughly 4.4:1 bar ratio. Purchase spending is correctly identified, not presented as filament consumed. |
| Full breakdown covers filament and parts | OBSERVED FACT | Confirmed in supplied companion sections “FILAMENT, THE BIG ONE” and “THE PARTS THAT WEAR OUT.” This verifies promised content only. Publication status is accepted as supplied by the user; no channel search was performed. |

The 3,450-hour counter, 16.3¢ tariff, and $520 spending graphic match the companion's inputs, but that agreement does not independently verify the personal records. No temperature values or angle references occur in the Short, so Fahrenheit-first ordering and angle consistency require no changes. No unsafe operation or electrical modification is instructed. No unsupported “always,” “never,” or “most” claim appears; the unsupported conservative implication is addressed in finding 2.

## 4. Calculations rechecked

All rows are **CALCULATION**, independently recomputed. Inputs are assumptions or author-reported figures, not measurements verified by this review.

| Quantity | Arithmetic | Result |
|---|---|---|
| Printing energy | 200 W × 3,450 h = 690,000 Wh; ÷ 1,000 | 690 kWh |
| Tariff conversion | 16.3 cents ÷ 100 | $0.163/kWh |
| Printing cost | 690 × $0.163 | $112.47; nearest dollar $112 |
| Modeled year | 365 × 24 | 8,760 h |
| Remaining standby time | 8,760 − 3,450 | 5,310 h |
| Standby energy | 8 W × 5,310 h ÷ 1,000 | 42.48 kWh |
| Standby cost | 42.48 × $0.163 | $6.92424 ≈ $7 |
| Total energy | 690 + 42.48 | 732.48 kWh |
| Total cost | $112.47 + $6.92424 | $119.39424 ≈ $119 |
| Cost per printing hour, including standby allocation | $119.39424 ÷ 3,450 | $0.034607 = 3.4607¢/h |
| Printing-only hourly cost | 0.200 kW × $0.163/kWh | $0.0326 = 3.26¢/h |
| At 30¢/kWh | 690 × $0.30 + 42.48 × $0.30 | $207 + $12.744 = $219.744 ≈ $220 |
| Filament comparison input from companion | 40 × $12.99 | $519.60 ≈ $520 |
| Filament/power comparison | $519.60 ÷ $119.39424 | 4.35197 times; more than four |
| Ratio of displayed bars | $520 ÷ $119 | 4.36975 times |
| Average printing time | 3,450 ÷ 365 | 9.45205 h/day ≈ 9.5 |

Using exactly 16¢ instead would give 690 × $0.16 = $110.40 for printing and 732.48 × $0.16 = $117.1968 overall. Thus the displayed 16.3¢ is the operative rate; “about sixteen” is spoken rounding. Adding the original rounded labels, $113 + $7 = $120, is not the method that produces the $119 headline. The standby and 30¢ calculations are reconstructions of the Short's assumptions, not a broader audit of the companion.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE:** Whether 200 W represents this owner's complete printing cycles, including warm-up, PLA/PETG mix, settings, and pauses. Log total kWh across representative complete jobs and record elapsed time. A momentary watts reading or animated curve cannot establish annual energy use. One demonstrated print establishes only that run's consumption.
- **HYPOTHESIS; UNVERIFIABLE:** Actual standby watts and time spent switched on. Measure the real configuration over an interval, including connected accessories. [DOE guidance](https://www.energy.gov/cmei/femp/measuring-standby-power) says fluctuating standby power should be determined from energy over time (official documentation).
- **INTERPRETATION; UNVERIFIABLE:** The historical $119 bill, 3,450 hours, tariff, and filament spending need records, not just a new experiment. Required evidence would include dated counter readings, bills for the relevant period, and purchase records. A present-day demonstration cannot reconstruct the past year's actual costs.
- **INTERPRETATION; UNVERIFIABLE:** The total electrical cost of the entire setup, including drying, is not established. For that scope, separately metered accessories must also be counted. Bambu's [manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf) documents external power for additional drying units; the companion expressly excludes drying.

No printer, slicer, meter, or experiment was run for this review. No finished graphics were supplied, so the intended labels and relationships were checked, not the final rendered bar proportions or curve.
