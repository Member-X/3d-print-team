# Fact-check: 0.4 vs 0.8 mm nozzle

## 1. Overall verdict

The headline savings and filament percentages are arithmetically sound, but this draft isn't ready to record with its current causal explanations and unfinished demonstrations. The main corrections concern the fourfold speed argument, cooling, wall passes, and the unsupported explanation of strength. Keep the comparison, clearly identify estimates and the Standard versus High Flow profiles, and replace the remaining placeholders with documented observations.

Review date: November 30, 2026. Scope: every factual assertion in the narration and the proposed visual labels, numbers, and demonstrations. Setup metadata was not treated as instructions or independent evidence. Only `script.md` and `prompt.md` were present; no models, screenshots, logs, earlier video, or print footage were available. Published source code describes current defaults, not proof of the settings used for these slices. No slicer, printer, CAD check, or physical experiment was run.

Grades below count distinct findings, not every affected sentence: **5 MUST FIX, 10 SHOULD FIX, 0 OPTIONAL**. **UNVERIFIABLE** indicates missing evidence, not a finding that the author is lying. Documentation, source code, and studies are identified separately; no forum or issue report is used as decisive evidence.

## 2. Findings ordered by severity

### 1. Separate estimates from completed demonstrations

**Quote/section:** Hook: “the big nozzle saved about an hour”; Filament cost: “the 0.8 used about eighteen grams more”; Real times: “Then I printed the truss with both nozzles”; all bracketed results; Outro: “the same nozzle swap saved one hour”.

**Grade: MUST FIX. Label: INTERPRETATION. Status: UNVERIFIABLE for the reported runs and outcomes.**

The wave's 0.8 result is a slice estimate, not a completed print according to the supplied production notes. Calling its material “used” changes an estimate into a measured result. The truss timings, groove survival, lettering, stringing, fit, and subjective sturdiness are unfinished. Their placeholders cannot support the promise that viewers will learn actual results. The four claimed slicer results and the wave's measured 2:12:31 also lack the underlying evidence here.

A running timer over a timelapse needs an independent elapsed-time record. Bambu's timelapse captures by layer, so playback duration or frame count cannot establish wall-clock print time. This matters especially when the two profiles use different layer counts.

**Replacement wording:**

> “The slicer predicted about an hour saved on the first stand, and two and a half hours on the second.”

> “On the wave, the slicer predicted about eighteen grams more filament with the 0.8.”

There is no honest finished replacement for missing experimental results. Fill those sentences from actual records, or remove the results segment and revise the promise accordingly. Once supported, the existing wave-time sentence can stay.

**Visual correction:** Label all four bars “slicer estimate”. Use “estimated filament” for the mass and cost cards. Label real timers “elapsed time, including preparation” only if the records use that boundary. Never derive a clock from timelapse playback.

**Sources:** Supplied script and production notes, author-reported material, no external URL. [Bambu P2S manual, §7.2.3](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=67), manufacturer documentation on timelapse.

### 2. Four times the material per millimeter isn't a prediction of four times the print speed

**Quote/section:** Why faster: “So in theory, the same part could print in about a quarter of the time.” Estimates: “That's close to the four times the line size suggests.”

**Grade: MUST FIX. Labels: CALCULATION and INTERPRETATION.**

The roughly fourfold cross-sectional area is correct. Converting it into runtime assumes comparable deposited volume, comparable movement speeds, and toolpaths that become correspondingly shorter. This comparison changes deposited mass by 32%, and retains two wall loops. The measured-looking agreement between 3.57× and roughly 4× therefore doesn't validate the explanation.

The melt-limit paragraph is useful, but it doesn't address wall-count and material-volume differences. Fourfold is an illustrative deposition-rate ratio at equal head speed, not a general target or ceiling for these stands.

**Replacement wording:**

> “Each millimeter of line carries roughly four times as much plastic. That can shorten the toolpath, especially through filled areas.”

> “But the final time also depends on the walls, movement speed, and how much plastic the profile adds.”

Replace the later “close to four times” sentence with:

> “That's the result of this whole profile change, including thicker layers and a High Flow hot end.”

**Visual correction:** Keep 0.42 × 0.20 and 0.82 × 0.40 mm, but label “example outer-wall lines” and “about 4× material per millimeter”. Show rounded bead sections, or mark rectangles “simplified”. Don't label the diagram “4× faster”.

**Sources:** [Bambu extrusion-area calculation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Flow.cpp), source code; [Bambu 0.8 process base](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json), source code; [Prusa maximum volumetric speed](https://help.prusa3d.com/article/max-volumetric-speed_127176), manufacturer documentation.

### 3. Cooling is a plausible explanation, not an established diagnosis

**Quote/section:** Why different: “Bambu Studio slows down when a layer is that small”; “A bigger nozzle can't hurry that, so a lot of that print doesn't speed up.” Visual: “slow, cooling-limited”.

**Grade: MUST FIX. Labels: OBSERVED FACT for the software mechanism; HYPOTHESIS for its role in this wave print.**

Bambu's cooling code can slow eligible moves when calculated layer time falls below a configured threshold. It evaluates time and settings, not simply the visual size of individual islands. Twenty-six short islands can still take substantial total time.

No profile, G-code, or preview supplied here establishes that cooling was the dominant limit. Travel, acceleration, retractions, overhang settings, and flow limits remain alternatives. A layer-time color view shows time, not the cause of that time.

“Can't hurry that” also misses the doubled layer height: even if each layer takes the same minimum time, roughly half as many layers can reduce the total substantially.

**Replacement wording:**

> “Those separate ribs add travel and restarts. Short layer times can also trigger cooling slowdowns.”

> “That could limit the savings here, but the time estimate alone doesn't tell us which limit mattered most.”

**Visual correction:** Remove “cooling-limited” until demonstrated. Show cooling settings, speed, flow, and layer time together. A diagnostic re-slice changing only cooling slowdown can test its contribution to the estimate; it isn't a recommendation to print without cooling.

**Sources:** [Bambu CoolingBuffer.cpp](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/GCode/CoolingBuffer.cpp), source code; [Prusa speed-limit explanation](https://help.prusa3d.com/article/max-volumetric-speed_127176), manufacturer documentation. No actual diagnostic slice was performed.

### 4. Wider walls don't automatically require fewer wall loops

**Quote/section:** Why different: “With the 0.4, each layer means going round lots of bars with thin lines”; “The 0.8 covers each bar in fewer, fatter lines”.

**Grade: MUST FIX. Label: INTERPRETATION, supported by source code.**

The filament section says both profiles use two walls, consistent with the published default `wall_loops: 2`. On a normal bar section, both therefore make two wall loops. Wider lines can reduce infill or gap-fill paths, but they don't automatically halve the perimeter count. The current sequence invites viewers to attribute the saving to fewer wall passes per layer, while the later section explains that those walls became thicker.

**Replacement wording:**

> “Both profiles use two wall loops on ordinary sections. The 0.8 makes those walls thicker, and needs roughly half as many layers.”

> “Wider lines can also reduce the paths needed inside the bars. The preview shows where those savings happen.”

**Visual correction:** Show matching cross-sections with the actual wall loops counted. A Line type preview identifies features; the proposed time breakdown must supply the evidence for their time contribution.

**Sources:** [Bambu common process defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json), [0.8 process base](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json), source code. The actual project-specific path counts remain UNVERIFIABLE.

### 5. A hand feel and extra mass cannot identify the cause of strength

**Quote/section:** Is it still good: “And it feels sturdier in the hand. That isn't because the layers stick together better”; “the tests showed big nozzle parts were stronger because there was more filament in the walls”.

**Grade: MUST FIX. Labels: INTERPRETATION for the causal criticism; HYPOTHESIS for thicker walls explaining this stand's feel.**

Stiffness in the hand, failure strength, and interlayer bonding are different measurements. More material can plausibly affect the first two, but a hand comparison cannot rule out changes in bonding. The earlier video's test protocol and results weren't provided or independently located.

Original PLA research found nozzle-dependent changes in void structure and mechanical properties; its authors also proposed a bonding mechanism under their specific conditions. That doesn't prove better bonding here. It does show why a categorical exclusion requires evidence from a controlled experiment.

**Replacement wording:**

> “The thicker walls may make it feel sturdier. This version also has about sixteen extra grams of plastic.”

> “That doesn't tell us whether the layers bonded better. We'd need a separate strength test to answer that.”

If an actual hand comparison is recorded, “It feels sturdier in the hand” can remain as a personal observation.

**Visual correction:** The phone-and-cable demonstration supports function for that setup, not strength or a bonding mechanism.

**Source:** [Czyżewski and colleagues, Influence of Extruder’s Nozzle Diameter, 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8779709/), original experimental study. Earlier channel tests: UNVERIFIABLE without the video and methods.

### 6. State the full comparison early, and don't predict an untested Standard 0.8 result

**Quote/section:** Hook: “Only the nozzle and its slicer profile changed”; Why faster: “With a standard 0.8, expect to save a bit less time than I did.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

The opening isn't literally false, but the spoken comparison should identify High Flow immediately, as the visual already does. This is a useful comparison of two complete setups, not an isolation of diameter. Bambu's published P2S profiles contain different Standard and High Flow speed values. Neither those values nor the existence of a higher melt capacity tells us how much a Standard 0.8 would lose on these stands.

**Replacement wording:**

> “Same printer and filament, with a standard 0.4 hot end and a 0.8 High Flow hot end, each using its matching profile.”

> “A standard 0.8 may save less when flow is the bottleneck. We'd need another slice to see how much.”

**Visual correction:** Retain Standard and High Flow labels on every comparison card. Add the 0.20 and 0.40 mm layer heights near the first comparison.

**Sources:** [P2S 0.4 Standard profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P2S.json), [P2S 0.8 Standard profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.40mm%20Standard%20@BBL%20P2S%200.8%20nozzle.json), source code; [Bambu High Flow product explanation](https://bambu-lab-jp.myshopify.com/en/products/bambu-high-flow-hotend-h2d), manufacturer documentation.

### 7. Fourteen millimeters isn't a universal cable-bend limit

**Quote/section:** Checking phone/cable: “A charging cable can't turn that tightly”; “So I raised the seats fifteen millimeters, which gives the cable room to curve.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Status: UNVERIFIABLE for this cable and geometry.**

Connector housing, strain relief, cable construction, and the reference point for the 14 mm all matter. Manufacturer examples have different bend limits: FSR specifies 13 mm for one USB-C cable, while Lindy specifies 48 mm for another. Neither number characterizes the unidentified phone cable.

If 14 mm means clearance below the plug, lifting the seats may help. If it means port-to-desk height, the plug itself must first fit in that space. A 22 mm plug model and a 15 mm lift alone don't prove an acceptable bend or lack of force on the port. Don't stage the demonstration by forcing the cable.

**Replacement wording:**

> “That looked too tight for my cable. I raised the seats fifteen millimeters to leave more room beneath the plug.”

> “The real check is whether the cable curves naturally, without pushing the phone or pulling on its port.”

**Visual correction:** Dimension from the cable's exit at the strain relief to the desk. Show the actual cable resting naturally.

**Sources:** [FSR USB-C cable specification](https://fsrinc.com/documents/spec-sheet/11354-lit1848-next-gen-dr-c3-1-xxm-usb-type-c-cable-spec-sheet-pdf/file), manufacturer documentation; [Lindy USB-C cable specification](https://lindy.com.au/products/0-5m-usb-3-2-type-c-to-c-cable-20gbps-5a-pd), manufacturer documentation.

### 8. Clearance checking doesn't establish seating or stability

**Quote/section:** “Check clearance confirmed the phone sat on the seats and leaned on the rails without hitting anything.” Visual: “Check clearance: no overlaps.”

**Grade: SHOULD FIX. Labels: OBSERVED FACT for tool behavior; INTERPRETATION for the claim's limits.**

Layerling checks mesh intersections and distances. It doesn't simulate gravity, friction, cable forces, or tipping. Intended contact with the seats and rails isn't equivalent to an all-green clearance result: the tool distinguishes touching from overlap. “No overlaps” can be correct, but isn't proof of physical fit or stability.

**Replacement wording:**

> “The model let me check for unwanted overlaps around the seats and rails. The real phone still needs a fit test.”

**Visual correction:** Show the actual result, including intended contacts. Label “CAD overlap check” rather than “fit confirmed”. State the Pixel model and case used when the physical test is shown.

**Source:** [Layerling measuring and clearance guide](https://layerling.com/guide/measuring-and-notes.html), product documentation.

### 9. Extra filament isn't necessarily all in the walls

**Quote/section:** Filament cost: “It comes from the walls”; “on parts with lots of walls, a 0.8 gets through spools faster.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

Thicker perimeter shells are a plausible contributor. But changing the complete profile also changes how layer-count-based top and bottom shells translate into physical thickness, plus fill paths and overlap. The totals alone cannot assign the entire 16.32 g difference to walls.

A larger nozzle doesn't inherently require 32% more material for a fixed external shape. These settings produce a different internal structure. “Solid bars” elsewhere should mean solid CAD bodies, not necessarily 100% solid printed bars.

**Replacement wording:**

> “The thicker walls can explain part of that increase. The profile also changes how plastic fills the rest of the stand.”

> “With these settings, the 0.8 needs more filament. That isn't a fixed penalty for every large-nozzle print.”

**Visual correction:** Label masses “estimated total filament” and identify wall, solid-fill, and sparse-fill regions. Don't present a wall cross-section as a measurement of the full mass difference.

**Sources:** [Bambu common process defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json), [0.8 process base](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json), source code.

### 10. Limit the Print check claim to what it actually checks

**Quote/section:** “It flags any wall thinner than two lines”; “On the truss, the 0.4 flags nothing at all.” Visual: “Truss, Nozzle 0.4: clear.”

**Grade: SHOULD FIX. Label: OBSERVED FACT.**

Layerling documents exclusions for sharp edges and regions smaller than 1 mm². Its thin-wall result is also only one category in Print check. A zero thin-wall result doesn't establish that overhangs or other checks are clear. The quoted 15,000 and 93 mm² are flagged surface areas, not missing material, groove width, or a failure probability.

The two-line rule is a screening rule, not a universal minimum printable wall thickness. Keep the script's existing “warning, not a guarantee” explanation.

**Replacement wording:**

> “It highlights thin-wall regions below its two-line threshold. Tiny regions and sharp edges can be excluded.”

> “On the truss, the 0.4 reports no thin-wall warnings.”

**Visual correction:** Use “Thin-wall warning area: about 15,000 mm²” and “about 93 mm²”. Say “no thin-wall warnings” instead of “clear”. Keep the other result categories visible.

**Sources:** [Layerling Print check documentation](https://layerling.com/guide/printing.html), product documentation; [Prusa Arachne explanation](https://help.prusa3d.com/article/arachne-perimeter-generator_352769?product=mk2s), manufacturer documentation on variable-width toolpaths, not evidence that this project used Arachne.

### 11. Define the angle reference and qualify the untested support claim

**Quote/section:** Truss: “it leans at twenty two degrees”; “small braces at forty five degrees under each seat, so it prints without supports.”

**Grade: SHOULD FIX. Labels: INTERPRETATION and CALCULATION.**

Twenty-two degrees from vertical is 68 degrees above the bed, a very different slope from 22 degrees above the bed. The CAD and overlay need the same reference. A 45-degree brace is a reasonable design choice, but doesn't verify every crossbar, arch roof, letter, or bridge elsewhere in the stand. Print orientation and actual settings remain relevant.

**Replacement wording:**

> “The phone rails lean back twenty-two degrees from vertical.”

> “Forty-five-degree braces support the seats. I designed the stand to print without supports, then checked the sliced layers.”

Use the second sentence only after the preview is actually checked.

**Visual correction:** Draw a vertical reference beside the rail and label “22° from vertical”. Use “45° from vertical” for the brace too. Show underside and arch toolpaths, not only the braces.

**Source:** [Prusa modeling for printing](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135?product=core-one-plus), manufacturer documentation on geometry, bridges, overhangs, and settings.

### 12. Remove the universal ranking of which shapes save most or least

**Quote/section:** When to use each: “That's where it can come close to the full speed-up”; “A big nozzle saves the least on exactly the parts it prints worst.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

Two models don't establish this universal relationship. Fine-detail loss and runtime limits aren't the same measurement. A chunky, highly filled part can be flow-limited, while fewer layers may still speed up a delicate shape. “Full speed-up” also inherits the unsupported fourfold target in finding 2.

The broad advice about using a smaller nozzle for fine features and considering a larger one for larger features is reasonable. The absolute ranking is the problem.

**Replacement wording:**

> “A 0.8 is worth trying on chunky parts and quick prototypes, especially when fine detail doesn't matter.”

> “Keep the 0.4 for smaller details. With thin features or lots of islands, check both the toolpaths and the estimated time.”

**Visual correction:** Keep the use-case cards as suggestions, without guaranteed speed multipliers. “Check thin walls near 1.6 mm” better matches the stated two-line screening rule than 1.5 mm.

**Sources:** [Prusa volumetric-speed limits](https://help.prusa3d.com/article/max-volumetric-speed_127176), [Prusa different-nozzle profile guidance](https://help.prusa3d.com/article/creating-profiles-for-different-nozzles_127540?product=mk3s-2), manufacturer documentation.

### 13. Hardened steel alone doesn't establish filled-filament compatibility

**Quote/section:** “Both 0.8 hot ends Bambu sells for this printer are hardened steel, so they're also happy with carbon fiber and other filled filaments.”

**Grade: SHOULD FIX. Labels: OBSERVED FACT for conflicting published guidance; INTERPRETATION for the needed limitation.**

The material claim shouldn't imply universal compatibility. The P2S manual discourages High Flow for PLA-CF; the accessible regional store table allows PLA-CF for its listed 0.4 High Flow model. Neither resolves the exact current 0.8 High Flow combination. Don't turn that conflict into a claim that all High Flow nozzles prohibit CF.

Current US store pages could not be retrieved, so the exhaustive “both ... Bambu sells” inventory claim and exact 0.8 High Flow material matrix remain UNVERIFIABLE from primary sources accessed here. Filament brand, nozzle variant, and printer requirements must match.

**Replacement wording:**

> “Hardened steel resists abrasive fillers. Still, check the filament's compatibility with your exact hot end and printer, especially with High Flow.”

**Visual correction:** Show the exact nozzle and compatible filament, or use a neutral “check compatibility” card rather than an unrestricted CF endorsement.

**Sources:** [Bambu P2S manual, filament table](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=76), [Bambu regional High Flow listing](https://bambu-lab-jp.myshopify.com/en/products/bambu-high-flow-hotend-h2d), manufacturer documentation with unresolved scope/version differences.

### 14. Include disconnecting power in the maintenance instruction

**Quote/section:** Swapping: “Unload the filament, let the hot end cool right down, and switch the printer off before you touch it.” Visual: “Cool, power off”.

**Grade: SHOULD FIX. Label: OBSERVED FACT.**

The sequence is sensible. Bambu's maintenance instructions additionally require disconnecting the power supply. Preserve the model-specific guide reference; this isn't a generic hot-tightening procedure.

**Replacement wording:**

> “Unload the filament, let the hot end cool to room temperature, then switch off and unplug the printer before touching it.”

**Visual correction:** “Unload → cool → switch off → unplug”. No numerical temperature is necessary.

**Source:** [Bambu P2S manual, chapter 11](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=106), manufacturer safety documentation.

### 15. Seven minutes is an estimate for these jobs, not a fixed startup duration

**Quote/section:** Estimates: “including about seven minutes of heating and calibrating, which is the same for every print.” Visual: “prep ~7 min on all four”.

**Grade: SHOULD FIX. Labels: OBSERVED FACT and INTERPRETATION.**

The manual allows automatic calibration steps to be skipped based on recent results. Equal displayed preparation estimates do not establish equal actual startup time. The four screenshots weren't supplied, so their equality also remains unverified.

**Replacement wording:**

> “These estimates each include about seven minutes of preparation. Actual startup time can vary.”

**Visual correction:** “Estimated preparation: about 7 min”. Define whether measured results include preparation, and use that same boundary for every comparison.

**Source:** [Bambu P2S manual, §6.3](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=61), manufacturer documentation.

## 3. Claims that check out

These are supported general claims or arithmetic checks, not verification of unseen footage.

| Claim | Label and evidence | Verdict / source |
|---|---|---|
| Layerling is free, browser-based CAD. | OBSERVED FACT; product documentation. | Supported by [Layerling](https://layerling.com/). |
| Loft connects outlines and allows intermediate sections with offsets; Pattern repeats shapes. | OBSERVED FACT; product documentation. | Supported by [Loft guide](https://layerling.com/guide/threads-and-mechanics.html) and [Pattern guide](https://layerling.com/guide/select-and-arrange.html). The author's specific construction isn't verified. |
| The named P2S profiles use 0.20 and 0.40 mm layers; example outer-wall widths are 0.42 and 0.82 mm. | OBSERVED FACT; source code. | Supported by the [common defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json) and [0.8 base](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json). These aren't universal Bambu widths. |
| A configured volumetric limit can reduce movement speed; High Flow increases available throughput. | OBSERVED FACT; manufacturer documentation. | Supported by [Prusa](https://help.prusa3d.com/article/max-volumetric-speed_127176) and [Bambu](https://bambu-lab-jp.myshopify.com/en/products/bambu-high-flow-hotend-h2d). No specific flow gain for these jobs established. |
| Thicker layers produce larger steps on inclined surfaces. | OBSERVED FACT; manufacturer documentation, plus CALCULATION. | Supported by [Prusa's variable-layer-height explanation](https://help.prusa3d.com/article/variable-layer-height-function_1750?product=mk2s). Visibility on these prints needs footage. |
| Update nozzle information and use matching slicer settings; calibrate flow dynamics after a hotend change. | OBSERVED FACT; manufacturer documentation. | Supported by the [P2S manual, §§7.1.3 and 8.3.2](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf). Calibration helps; it isn't proof the first print will succeed. |
| 60 minutes and 151 minutes saved; roughly 32% more truss filament; 0.8 layers twice as tall. | CALCULATION; author-reported inputs. | Correct arithmetic below. |
| Grooves, raised text, and a real phone/cable test can reveal practical differences between these two setups. | INTERPRETATION; experimental scope. | Valid comparisons if actual results are shown. They don't isolate nozzle diameter from layer height, profile, or High Flow. |
| “If you only buy one extra, make it a 0.6.” | INTERPRETATION; recommendation. | Can remain as the narrator's preference. It isn't a measured universal optimum; the earlier video's existence/content is unverified. |

No numerical temperatures occur in the reviewed narration or written visual labels, so the Fahrenheit-first requirement currently passes. Any temperatures later exposed in screenshots or added to narration need Fahrenheit first, then Celsius.

## 4. Calculations rechecked

All entries are **CALCULATION**. Script figures are reported inputs, not independently observed measurements.

| Item | Independent arithmetic | Result |
|---|---|---|
| Wave total saving | (2 × 60 + 13) − (1 × 60 + 13) = 133 − 73 | 60 min; exactly 1 h using displayed totals. |
| Wave percentage reduction | 60 ÷ 133 × 100 | 45.11%; “a bit under half” is fair. |
| Wave total speed ratio | 133 ÷ 73 | 1.822×. A 45% time reduction isn't 45% faster throughput. |
| Truss total saving | (3 × 60 + 37) − (1 × 60 + 6) = 217 − 66 | 151 min = 2 h 31 min. “Two and a half hours” is fair rounding. |
| Truss total reduction / ratio | 151 ÷ 217 × 100; 217 ÷ 66 | 69.59% less elapsed time; 3.288× total-time ratio. |
| Truss printing-only ratio | 58 min 47 s = 58 + 47/60 = 58.7833 min; 210 ÷ 58.7833 | 3.5724×. “About three and a half times” is acceptable; 3.6× is closer. |
| Exact printing-only difference from notes | 210 × 60 − (58 × 60 + 47) = 9,073 s | 2 h 31 min 13 s. Compatible with rounded 2 h 31 min total saving. |
| Prep and rounded totals | 210:00 + 7:02 = 217:02; 58:47 + 7:02 = 65:49 | Approximately 3:37 and 1:06. |
| Wave prep reconciliation | 125:00 + 7:02 = 132:02; 66:00 + 7:02 = 73:02 | Printed minute fields may be rounded, truncated, or rounded upward differently. They don't reproduce 133:00 as an exact sum. Verify screenshots; don't invent missing seconds. |
| Wave measured-time claim | 2:13:00 − 2:12:31 = 29 s | “Within a minute” is correct if both are total elapsed times. 2:12:31 is 2 h 12.5167 min. |
| Wave material increase | 85.62 − 67.55 = 18.07; 18.07 ÷ 67.55 × 100 | 18.07 g, or 26.75% more. “About eighteen grams” is correct. |
| Truss material increase | 67.25 − 50.93 = 16.32; 16.32 ÷ 50.93 × 100 | 16.32 g, or 32.044% more. “About a third more” is correct. |
| Truss cost | $1.08 − $0.81 = $0.27 | 27 cents more in rounded displayed filament cost. |
| Cost-price consistency | 50.93 × $0.016 = $0.81488; 67.25 × $0.016 = $1.076; 67.55 × $0.016 = $1.0808; 85.62 × $0.016 = $1.36992 | All four displayed costs are consistent with $16/kg. This price is inferred, not verified as the actual setting or purchase price. |
| Simplified line areas | 0.42 × 0.20 = 0.084; 0.82 × 0.40 = 0.328; 0.328 ÷ 0.084 | 3.9048×. Areas are mm²; multiplying by 1 mm gives deposited mm³ per millimeter. |
| Bambu rounded-bead model | A = h[w − h(1 − π/4)]. A04 = 0.20[0.42 − 0.20(1 − π/4)] = 0.075416; A08 = 0.40[0.82 − 0.40(1 − π/4)] = 0.293664 | 3.8939×. “About 4×” is still a good approximation. [Source code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Flow.cpp). |
| Why area alone doesn't predict this runtime | In a deliberately simplified equal-head-speed model, speed ratio = area ratio ÷ material-volume ratio = 3.9048 ÷ (67.25/50.93) | About 2.96×, not 4×, if the reported masses represent deposited material of equal density. This is an illustration, not a new predicted print time. |
| Nominal two-wall widths | 0.4 profile: outer 0.42 + inner 0.45 = 0.87 mm; 0.8: 0.82 + 0.82 = 1.64 mm | “Under a millimeter” and “about 1.6” are reasonable approximations. Bead overlap and spacing mean these sums aren't exact shell measurements. |
| Layer count | Reported 125 mm height ÷ 0.20 = 625; 125 ÷ 0.40 = 312.5 | More than 600 versus about 313 layers is plausible. Exact count depends on first layer and final slicing. Height isn't independently verified. |
| Rail angle and layer steps | 90° − 22° = 68°; horizontal step = h tan(22°): 0.20 × 0.404026 = 0.0808 mm; 0.40 × 0.404026 = 0.1616 mm | Step size doubles for the same 22°-from-vertical rail. These aren't measured surface roughness values. |
| Cable clearance | 14 + 15 = 29 mm | Only valid when both dimensions share the same reference and the whole phone/plug moves vertically by 15 mm. It proves no bend radius. |
| Flagged area and threshold | 93 < 100; 15,000 mm² ÷ 100 = 150 cm²; 93 mm² ÷ 100 = 0.93 cm²; 2 × 0.8 = 1.6 mm; 1.4 < 1.6 | The stated inequalities are consistent. Warning area isn't volume or a predicted failure amount. |
| Slots versus ribs | 25 internal slots + 1 = 26 ribs, if both outer strips remain | “Two dozen” is harmless approximate speech. The exact model topology needs inspection; no separate finding is warranted. |

The groove labels 0.4 / 0.6 / 0.8 / 1.0 / 1.2 / 1.6 mm agree with the narrated endpoints. No claim says all steps are equal; the last interval is 0.4 mm. Those labels still need comparison against the actual model and print.

## 5. What cannot be verified without a real demonstration

**INTERPRETATION of the evidence limits:** These checks need different kinds of evidence. Missing project data can resolve some claims without printing; physical performance requires physical evidence.

| Claim group | Current status | Evidence needed |
|---|---|---|
| “I designed/built both”; same printer and filament; only nozzle/profile changed | UNVERIFIABLE author history and setup. | Original project/settings and a setup record identifying printer, filament, nozzle variants, software version, orientation, and any overrides. |
| Wave: nine loft sections, 25 slots, upper two-thirds, approximately 1.4 mm ribs | UNVERIFIABLE geometry. | CAD measurements or original model. A wide print shot cannot confirm all dimensions. |
| Truss: two side frames and crossbars; every bar about 7 mm; joined at both ends; box construction; 22° lean; seats, braces and cable arches | UNVERIFIABLE geometry and construction history. | Original CAD and dimensioned views. “Joined at both ends” in the finished object doesn't establish support at every stage of printing. |
| Raised numbers about 7 mm tall; groove widths and depths | UNVERIFIABLE geometry and print outcome. | Dimensioned CAD, sliced paths, and labeled macro footage. Text height doesn't specify stroke width. A groove is an empty space, not an extruded line; its width alone doesn't determine survival. |
| Phone “the size of a Pixel in a case”; 22 mm plug; 14 mm gap; 15 mm lift | UNVERIFIABLE inputs. | Exact phone/case and cable identification, measurements, and the clearance reference points. No single generic Pixel size or generic USB-C housing length was established. |
| Print check: wave about 15,000 mm²; truss 0 and about 93 mm²; highlighted lettering and grooves | UNVERIFIABLE actual output. | Captures from the same model revision, visible nozzle setting, and named warning category. External documentation verifies the feature, not these numbers. |
| All four slicer times, masses, prices, and preparation values | UNVERIFIABLE original results; arithmetic consistent as qualified above. | Original 3MF/settings and screenshots showing estimates, units, profile, filament price and exact displayed categories. |
| Wave stringing despite drying; ribs moving as the nozzle passed | UNVERIFIABLE author observation. | Footage and drying record. Stringing after drying doesn't establish geometry as the sole cause, and separate islands don't by themselves prove a Z-hop on every move. |
| Truss cooling/wall-time explanation | HYPOTHESIS. | G-code/preview evidence, time breakdowns, and diagnostic re-slices changing one relevant setting at a time. A Line type image or Layer time image alone cannot prove the cause. |
| Measured truss and wave times | UNVERIFIABLE. | Printer job history or timestamped elapsed-time records, with consistent start/end definitions. Use timelapse only as illustration. |
| Grooves filled/open, text quality, truss stringing, visible layer steps | UNVERIFIABLE physical results. | Both prints, matched orientation and lighting, and macro footage with groove identities. Record what happened rather than filling placeholders with expectations. |
| Support-free printing | UNVERIFIABLE outcome. | Full preview plus completed print, including arches, crossbars, seats, and their undersides. |
| Phone seating, charging, cable routing, lack of tipping or port load | UNVERIFIABLE outcome. | Both real stands tested with the specified phone, case, and cable. A brief placement test doesn't establish long-term durability. |
| “Feels sturdier”; stronger because of extra wall material; no bonding improvement | First claim needs actual subjective observation; causal claims are unverified. | A hand comparison can support “feels”. Controlled loading, comparable specimens, and a design that separates wall geometry from bonding are needed for the causal claims. |
| Earlier “Nozzle Sizes” tests and the quoted recommendation | UNVERIFIABLE reference. | The actual video/transcript and its test protocol. |
| Standard 0.8 would save “a bit less” | HYPOTHESIS. | At least a matching Standard 0.8 slice; a real print is needed to establish actual time. |

All remaining visual directions are illustrations or requests for future footage, not supplied evidence. The proposed bar labels, mass card, groove endpoints, and measured-wave label are internally consistent with the draft, subject to the estimate/measurement distinctions above. The truss bridge analogy, attractiveness on screen, and engagement outro contain no separate testable factual claim requiring correction.

