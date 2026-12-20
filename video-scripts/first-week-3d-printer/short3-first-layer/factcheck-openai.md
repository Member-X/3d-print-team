# Fact-check: Watch Your First Layer (Short)

## 1. Overall verdict

The Short's main advice and first-layer descriptions are supported by manufacturer documentation, with two SHOULD FIX findings and one OPTIONAL refinement. The cleaning recommendation overgeneralizes across plates, and the oil sentence turns a documented adhesion risk into a certainty. The proposed visuals match the narration in principle, and the supplied companion covers the promised first-week guide without contradicting the Short.

Reviewed December 19, 2026. Scope: every narration claim and the visual directions in script.md; setup metadata excluded. Companion review used only companion.md, especially “WATCH THE FIRST LAYER (6:55),” without independently fact-checking its other chapters. Evidence below is documentation unless otherwise identified; no printer, slicer, or physical experiment was run.

## 2. Findings ordered by severity

### 1. Cleaning advice needs to remain plate-specific

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**

**Quoted line:** “Check your plate maker's cleaning advice. For most plates, that's dish soap and warm water once it's cooled, then dry it and hold it by the edges.”

**Why:** The manufacturer-first instruction is good, but “most plates” is an unverified prevalence claim. Bambu recommends warm water and detergent in its manufacturer blog. Prusa's plate-specific textured-sheet documentation instead recommends alcohol for routine cleaning and describes soap washing as an occasional last resort because the sheet isn't waterproof. Prusa's official maintenance-video description gives broader soap-and-water advice, illustrating why the exact plate's instructions matter. These sources support washing compatible plates, not a verified majority of all plates or one default maintenance routine.

**OBSERVED FACT — evidence:** The Prusa textured-sheet page warns against frequent washing and complete immersion in hot water. Its first-layer troubleshooting documentation also requires thorough drying. This is an equipment-care concern, not evidence that the Short's cooled-plate sink scene is inherently unsafe.

**Replacement wording:** “Check your plate maker's cleaning advice. If it allows soap and water, wash the cooled, removable plate, then rinse and dry it fully. Hold it by the edges.”

**Visual adjustment:** Keep the sink scene, showing a removed plate whose instructions permit washing. Show rinsing and drying before reinstalling it; don't imply that the heated bed assembly goes into the sink.

**Sources:**

- [Prusa: Textured steel sheet, “Main attributes” and “Prints don't stick”](https://help.prusa3d.com/article/textured-steel-sheet_196534) — manufacturer documentation; specific to that plate.
- [Prusa: First layer issues, “Dish soap and water”](https://help.prusa3d.com/article/first-layer-issues_1804?product=mk4) — manufacturer documentation.
- [Bambu Lab: Quality Assurance and Operations Update, “Heatbed adhesion”](https://blog.bambulab.com/quality-assurance-and-operations-update/) — manufacturer blog, February 23, 2023; primary manufacturer advice, but weaker than current plate-specific documentation.
- [Prusa: Print Sheet Maintenance, official video description](https://www.youtube.com/watch?v=k0n2MtYEvS8) — manufacturer instructional material; description reviewed, not a claimed viewing of the footage.

### 2. Oil can impair adhesion without necessarily preventing all sticking

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**

**Quoted line:** “Fingerprints leave skin oil, and oil stops filament from sticking.”

**Why:** The fingerprint warning is supported. The absolute “stops” is stronger than the evidence: Prusa documents poor adhesion and possible failure from fingerprint grease, not inevitable complete nonadhesion. The useful message is that contamination makes sticking less reliable.

**OBSERVED FACT — evidence:** Prusa explicitly identifies fingerprints as grease contamination that often causes poor surface adhesion and eventual print failure.

**Replacement wording:** “Fingerprints leave skin oil, which can keep filament from sticking properly.”

**Visual adjustment:** The fingerprint illustration is appropriate. Don't portray one fingerprint as a guaranteed failure of the entire print.

**Source:** [Prusa: Print surface preparation, “Cleaning the print surface”](https://help.prusa3d.com/article/print-surface-preparation_686951) — manufacturer documentation.

### 3. The time saving is illustrative, not established

**Grade: OPTIONAL**  
**Label: INTERPRETATION**

**Quoted line:** “You lose a few minutes instead of a few hours.”

**Why:** This works as conversational shorthand for catching a problem early. As a literal promise, however, the durations are UNVERIFIABLE: no model, first-layer duration, failure time, or print log is supplied. Manufacturer documentation supports the failure mechanism, not these particular time savings. Keep the preceding instruction to stop a bad print.

**Replacement wording:** “Stopping early can save hours of wasted printing and filament.”

**Source:** [Prusa: Spaghetti monster](https://help.prusa3d.com/article/spaghetti-monster_1999?product=mk4s) — manufacturer documentation supporting the failure mechanism only; no timing evidence for this production.

## 3. Claims that check out

| Script claim or visual | Label | Check and evidence |
| --- | --- | --- |
| “Want fewer failed prints? Watch the first layer, at least for your first week.” | INTERPRETATION | Reasonable practical advice. Prusa recommends watching the first layer. “First week” is an editorial habit-building recommendation, not a scientifically established cutoff or quantified failure reduction. [Manufacturer documentation](https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761?product=prusaslicer). |
| “It's the base everything else stands on.” | OBSERVED FACT | Accurate shorthand for the filament-printing process shown: subsequent layers build on earlier material. [Prusa's explanation of layers and supports](https://help.prusa3d.com/article/first-print-with-prusaslicer-2-9_1753), manufacturer documentation. |
| Poor adhesion can let a print come loose and produce a filament tangle. | OBSERVED FACT | Detachment during printing is a documented cause of spaghetti failure. “Can” is appropriate; “halfway” reads as mid-print, not a measured 50% failure point. [Prusa documentation](https://help.prusa3d.com/article/spaghetti-monster_1999?product=mk4s). |
| A good first layer has flattened, smooth, joined lines without gaps. | OBSERVED FACT | Matches the documented appearance of a filled first-layer patch. This concerns adjacent deposited lines, not intentional holes in the model. [Prusa calibration documentation](https://help.prusa3d.com/article/first-layer-calibration-i3_112364). |
| Round, separate strands suggest too high; ridges or scraping suggest too low. | OBSERVED FACT | These are documented nozzle-height symptoms. “Usually” is acceptable troubleshooting shorthand here, not a measured frequency. They aren't a unique diagnosis: under-extrusion can also create gaps. [Calibration documentation](https://help.prusa3d.com/article/first-layer-calibration-i3_112364), [under-extrusion documentation](https://help.prusa3d.com/article/under-extrusion_2007). |
| “Automatic bed leveling helps,” while dirt remains a cause of trouble. | OBSERVED FACT | Leveling compensates for surface height/tilt; contamination is a separate adhesion issue. [Marlin firmware documentation](https://marlinfw.org/docs/features/auto_bed_leveling.html), [Prusa surface documentation](https://help.prusa3d.com/article/print-surface-preparation_686951). No source-code inspection was needed or performed. |
| A dirty plate is “a common cause”; cool, dry, and handle a compatible plate by its edges. | OBSERVED FACT / INTERPRETATION | Grease is a recognized adhesion problem. Cooling and drying agree with care guidance; edge handling reasonably avoids touching the printing surface. The cleaning method remains subject to Finding 1. [Prusa first-layer documentation](https://help.prusa3d.com/article/first-layer-issues_1804?product=mk4), [surface preparation](https://help.prusa3d.com/article/print-surface-preparation_686951). |
| “If the first layer looks wrong, stop the print.” | INTERPRETATION | Sensible intervention given the documented adhesion and hardware-damage risks; no guaranteed time saving is implied by this instruction alone. [Prusa calibration documentation](https://help.prusa3d.com/article/first-layer-calibration-i3_112364). |
| “TOO HIGH · GOOD · TOO LOW,” fingerprint, sink, and final GOOD close-up. | INTERPRETATION | The directions agree with the narration. High/low must refer to nozzle distance from the plate throughout, and GOOD should show joined lines without ridges. The actual images weren't supplied. [Prusa visual calibration guidance](https://help.prusa3d.com/article/first-layer-calibration-i3_112364). |
| “The full first-week guide is on the channel.” | OBSERVED FACT | The supplied companion is titled “Your First Week With a 3D Printer: Where to Find Models and How to Make Your Own.” Its 6:55 chapter contains the same first-layer advice; other chapters cover finding models, designing, orientation, and maintenance. No conflicting numbers or names occur in the overlap. Source: companion.md, supplied script evidence rather than external documentation. Publication is accepted from the user's statement; the live channel wasn't checked. |

**INTERPRETATION — safety and omissions:** Cooling, drying, and stopping a bad print are sound instructions. No additional essential safety omission was identified for this Short beyond making the washing procedure plate-specific. The sources don't justify turning this short visual guide into an exhaustive troubleshooting checklist.

## 4. Calculations rechecked

**CALCULATION — none present:** The Short contains no explicit arithmetic, dimensions, angles, ratios, or numerical temperature conversions to redo. “First week” is a recommended period; “halfway” is conversational timing; neither supplies a calculation.

**CALCULATION — timing cannot be evaluated numerically:** For the same failed attempt, avoidable printing time would be `time until later stopping − time until early stopping`. Neither input is supplied, so a numerical result would be invented. The “few minutes” versus “few hours” comparison remains UNVERIFIABLE rather than a checked calculation.

**OBSERVED FACT — units and graphics audit:** There are no numerical temperatures in the Short, so there is no Fahrenheit-first violation. “Warm water” and “cooled” require no conversion. The visual labels contain no numbers or angles. The companion's unrelated numeric claims were left outside scope as requested.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION — UNVERIFIABLE for the actual footage:** No close-ups or rendered animation were supplied. Verify that each label matches the depicted lines and that all three examples use comparable views. A diagram can illustrate symptoms, but cannot prove a measured nozzle gap or adhesion strength.
- **HYPOTHESIS — UNVERIFIABLE for a particular failed print:** An observed gap or ridge may result from height, flow, or other conditions. Establishing the cause in a real sample needs recorded settings and controlled comparisons. [Prusa's under-extrusion documentation](https://help.prusa3d.com/article/under-extrusion_2007) confirms that gaps can have other causes.
- **HYPOTHESIS — UNVERIFIABLE for the cleaning sequence:** A fingerprint shot followed by a good layer doesn't demonstrate that cleaning alone caused improvement. A causal demonstration would need the plate, filament, settings, and other conditions held consistent, with repeat observations. No such test is described or claimed here.
- **INTERPRETATION — UNVERIFIABLE outcome:** A smooth-looking first layer doesn't establish that the whole print will succeed or quantify hours saved. That requires an observed print and timings; broader reliability claims would require repeated trials.
- **OBSERVED FACT — production safety:** Prusa warns that an excessively low nozzle can damage the sheet. Use an illustration or an existing example for scraping, rather than deliberately crashing the nozzle to capture footage. [Manufacturer documentation](https://help.prusa3d.com/article/first-layer-calibration-i3_112364).

Totals: **0 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL**. No forum or issue report was used to establish a finding. The Bambu cleaning-wiki page could not be retrieved, so it was not treated as verified evidence.
