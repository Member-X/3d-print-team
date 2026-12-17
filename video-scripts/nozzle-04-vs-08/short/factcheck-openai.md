# Fact-check: Does a 0.8 Nozzle Really Halve Your Print Time?

## 1. Overall verdict

The stated time savings and approximate fourfold extrusion-volume calculation are sound, but the Short isn't ready to publish with its measured times still blank. Its central explanation overstates what cooling prevents and presents an unverified cause for the wave stand's result. The Short matches the companion's estimates and promised topics, although the supplied companion also leaves the real truss times and detail observations unresolved.

Scope: Reviewed every narration passage and visual instruction in `script.md`, excluding setup metadata. Used `companion.md` only to check agreement and promised coverage, not to independently validate its claims or locate the published video. Web sources were checked on November 30, 2026. Public source code establishes software behavior and available presets, not which version or settings produced these particular slices. No slicer, printer, or experiment was run.

## 2. Findings, ordered by severity

### 1. The promised measured result is missing

**Quote:** “Then I printed the truss both ways. The 0.4 took [REAL-T04]. The 0.8 took [REAL-T08].”

**Grade: MUST FIX**  
**Label: OBSERVED FACT** about the supplied text; the asserted experiment and results are **UNVERIFIABLE**.  
**Evidence type:** Supplied script and companion, not measurement records.

Both values are placeholders. The companion's “THE REAL TIMES” section repeats them, so it supplies no independent result. The estimates cannot be substituted and described as measured times. This is a missing result, not evidence that the author did not print the stands.

**Replacement wording, after obtaining records:** “Then I timed both truss prints. The 0.4 took [verified duration]. The 0.8 took [verified duration].” These brackets are editorial instructions, not publishable narration. If records aren't available, remove the measured-results segment and its final-time graphic.

**Sources:** `script.md`, “THE REAL TIMES”; `companion.md`, “THE REAL TIMES.” No public URL can establish these private measurements.

### 2. Cooling is an unproven explanation, and “can't hurry that” is too absolute

**Quote:** “The wave's top is rows of tiny strips, and the slicer slows tiny layers down so they can cool. A bigger nozzle can't hurry that.”  
**Visual:** “Wave preview: layer time colours on the ribs.”

**Grade: MUST FIX**  
**Labels: HYPOTHESIS** for the cause of this particular result; **CALCULATION** for the layer-count counterexample.  
**Evidence type:** Official Bambu Studio source code; supplied geometry descriptions without model files or slice evidence.

Bambu Studio can slow a layer when its calculated duration falls below the cooling threshold, subject to enabled settings and speed limits. Small individual strips don't establish that the complete layer meets that condition. Layer-time colors show duration, not a diagnosis of its cause.

Even if cooling sets the same minimum duration per layer, doubling layer height approximately halves the number of layers over a fixed height. That can still reduce total time. The script's own wave estimates show a 45.1% saving. They don't prove cooling is absent, but they don't establish it as the reason for the smaller saving either.

**Replacement wording:** “The wave's top has lots of tiny strips. Cooling can limit speed, but we'd need the slice settings to explain this result.”

**Visual replacement:** Keep the preview and its actual legend; label it “Layer time,” without asserting “cooling-limited” unless a controlled slice comparison supports that diagnosis.

**Sources:** [Bambu Studio cooling implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/CoolingBuffer.cpp), especially `calculate_layer_slowdown`; [0.8 profile layer height](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json); [common profile layer height](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json).

**Companion consistency:** The companion repeats the same cooling explanation. That is agreement between scripts, not independent corroboration. The replacement avoids a categorical contradiction by reporting the Short's evidence limit.

### 3. Four times the material per millimeter does not establish the time-saving mechanism

**Quote:** “A 0.8 line is about twice as wide, at twice the layer height, so it lays down about four times the filament per millimeter. The truss is nearly all thick bars and walls, which is perfect for that.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Manufacturer documentation and official preset source code.

The approximate volume ratio is valid for the dimensions shown. But the explanation omits the hotend's volumetric-flow limit: a thicker line can require slower movement. The comparison also changes the profile and uses a High Flow hotend, so it measures the combined setup, not nozzle diameter alone. “Perfect” assigns a cause to the truss result without its actual feature-time breakdown.

**Replacement wording:** “These profiles roughly double line width and layer height, laying about four times the plastic per millimeter. Thick bars suit wider lines, but melt flow also limits speed.”

Keep the existing spoken “0.8 High Flow” identification. This replacement is shorter than the quoted passage and leaves room for the essential limit. It also agrees with the companion's explanation of maximum volumetric speed.

**Sources:** [Prusa manufacturer documentation on volumetric speed](https://help.prusa3d.com/article/max-volumetric-speed_127176), used for the general physical limit, not Bambu menu names; [Bambu P2S 0.8 machine preset with Standard and High Flow variants](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.8%20nozzle.json); [Bambu 0.20 mm Standard P2S preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P2S.json); [Bambu 0.40 mm Standard P2S preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.40mm%20Standard%20@BBL%20P2S%200.8%20nozzle.json).

### 4. Timelapse playback cannot supply the running elapsed-time clocks

**Visual:** “P2S timelapses of the two truss prints, running timers, final measured times.”

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT** for capture behavior; **INTERPRETATION** for the proposed measurement.  
**Evidence type:** Manufacturer user manual, section 7.2.3, pages 66–67.

The P2S captures a timelapse image after each layer. Playback time therefore tracks frames/layers, not uniform elapsed wall-clock time. Different layer heights also yield different frame counts. A clock that advances uniformly through this footage would not establish elapsed time at each pictured moment.

Use recorded start/end times for final duration and timestamped evidence if the running clock must correspond to each frame. Apply the same timing boundary to both prints. The companion identifies the estimates as including preparation; an estimate-versus-measurement comparison needs that same basis.

**Replacement visual wording:** “Both truss timelapses. Final recorded durations, labeled ‘Measured total, including preparation.’” Use that label only if the records include preparation. Narration can retain the verified wording from finding 1.

**Source:** [Bambu Lab P2S user manual, timelapse section](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=67). The supplied companion's “WHAT THE SLICER SAID” establishes the intended comparison boundary.

### 5. Make the comparison labels and dimensional graphic explicit

**Visuals:** “Text: 0.4 vs 0.8”; “Bars: wave 2:13 vs 1:13, truss 3:37 vs 1:06”; “0.42 x 0.20 mm / 0.82 x 0.40 mm, about 4x”.

**Grade: OPTIONAL**  
**Labels: INTERPRETATION; CALCULATION**  
**Evidence type:** Official preset source code and the supplied scripts.

The narration supplies context, so these aren't numerical errors. Still, the graphic can more clearly identify millimeters, High Flow, hours:minutes, and estimates. A slash between the line dimensions can look like division in the reverse order, which would produce about one quarter rather than four.

**Replacement visual wording:** “0.4 mm vs 0.8 mm High Flow”; “Estimated total, h:mm”; and “Line width × layer height: 0.42 × 0.20 mm → 0.82 × 0.40 mm. About 4× volume per mm of travel.” No added narration is needed.

The 0.42 mm example is a default/outer-wall width, not every line in the 0.4 profile: its inner walls use 0.45 mm. That's a reason to label the example, not reject the spoken approximation.

**Sources:** [Bambu common process widths](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json); [Bambu 0.8 process widths](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json); `companion.md`, “WHAT THE SLICER SAID.”

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| Wave: 2:13 versus 1:13, about one hour saved | **CALCULATION:** correct; narration and bar labels agree with the companion. This verifies consistency, not the missing screenshots. | Supplied scripts; arithmetic below. |
| Truss: 3:37 versus 1:06, two and a half hours saved | **CALCULATION:** 2 h 31 min, reasonably rounded in speech; graphics and companion agree. | Supplied scripts; arithmetic below. |
| Standard profiles at 0.20 mm and 0.40 mm layer heights; example widths 0.42 mm and 0.82 mm | **OBSERVED FACT:** supported by the public preset inheritance chain. **CALCULATION:** approximately twice the width, twice the height, four times the volume per travel distance. | Official source code: [0.4 preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P2S.json), [common dimensions](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json), [0.8 dimensions](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json). |
| Bambu P2S, 0.8 nozzle, High Flow, and timelapse terminology | **OBSERVED FACT:** these are supported configurations/features. This doesn't authenticate the proposed footage. | Official [machine preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.8%20nozzle.json) and [P2S manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=67). |
| Both stands shown in Layerling | **OBSERVED FACT:** Layerling is a real CAD program suitable for displaying designs. The particular designs/footage are unverified. | [Project documentation](https://layerling.com/). |
| “The filament it cost and the detail close-ups are in the full video” | **OBSERVED FACT about companion coverage:** “THE FILAMENT COST” contains grams and dollar estimates; “WHERE THE DETAIL WENT” specifies truss macro views. Specific detail outcomes remain placeholders in the supplied copy. | `companion.md`, sections at 7:10 and 8:30. No web search for the published video was performed. |

**INTERPRETATION, scope checks:** The hook asks a question rather than promising a universal halving. Its “two different answers” is supported by the stated estimates' different reductions. Wave strips and truss bars match the companion's descriptions, but their actual geometry and wall-time share remain unverified. “Like, share and subscribe” and the Subscribe graphic contain no factual assertion requiring evidence.

**OBSERVED FACT about the reviewed text:** There are no temperature values, angle claims, or procedural hotend-swap instructions in the Short. Thus there is no Fahrenheit-before-Celsius violation, angle-reference mismatch, or specific unsafe instruction to correct. This is a textual safety review, not certification of unseen footage.

## 4. Calculations rechecked

All entries below are **CALCULATION**. Input times are the script's rounded estimates, not authenticated measurements.

| Check | Independent arithmetic | Result |
|---|---|---|
| Wave time saved | (2 × 60 + 13) − (1 × 60 + 13) = 133 − 73 | 60 min = 1 h |
| Wave reduction and speed ratio | 60 ÷ 133 × 100; 133 ÷ 73 | 45.11% less total time; 1.82× speed ratio |
| Truss time saved | (3 × 60 + 37) − (1 × 60 + 6) = 217 − 66 | 151 min = 2 h 31 min |
| “Two and a half hours” | 2.5 × 60 = 150; 151 − 150 = 1 | Acceptable one-minute rounding |
| Truss reduction and speed ratio | 151 ÷ 217 × 100; 217 ÷ 66 | 69.59% less total time; 3.29× speed ratio |
| Width and layer-height ratios | 0.82 ÷ 0.42 = 1.9524; 0.40 ÷ 0.20 = 2 | “About twice” and “twice” are appropriate |
| Rectangular line-volume approximation | (0.82 × 0.40) ÷ (0.42 × 0.20) = 0.328 ÷ 0.084 | 3.9048×, appropriately “about 4×” |

For a 1 mm travel distance, those rectangular areas correspond to 0.328 mm³ versus 0.084 mm³ of deposited plastic. This is volume per millimeter of nozzle travel, not a fourfold increase in the filament's diameter or necessarily in volume per second.

**CALCULATION, source-code cross-check:** Bambu's ordinary non-bridge extrusion model uses rounded ends: A = h[w − h(1 − π/4)]. Thus A₀.₄ = 0.20[0.42 − 0.20(1 − π/4)] = 0.075416 mm²; A₀.₈ = 0.40[0.82 − 0.40(1 − π/4)] = 0.293664 mm². The ratio is 0.293664 ÷ 0.075416 = 3.8939. This still supports “about four times.” [Official Bambu flow calculation source code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Flow.cpp), `Flow::mm3_per_mm`.

**CALCULATION, cooling counterexample:** For an illustrative 40 mm section, 40 ÷ 0.20 = 200 layers and 40 ÷ 0.40 = 100 layers. If both spend the same t seconds per layer, totals are 200t and 100t seconds, a 50% reduction. This is a conditional example excluding boundary layers and other overhead, not a prediction or measurement of either stand.

No final measured-time arithmetic is possible while [REAL-T04] and [REAL-T08] remain blank. No extra companion-only calculations were fact-checked.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT claim, UNVERIFIABLE:** “I sliced two phone stands with both nozzles,” “Same printer, same filament,” and “I only changed the nozzle and its standard slicer profile.” The supplied text reports these conditions. Saved projects, selected presets, overrides, and filament identification are needed to establish them. Agreement with the companion isn't independent evidence.
- **OBSERVED FACT claim, UNVERIFIABLE:** The four exact Bambu Studio estimates and the identity of the “Slicing Result” screenshots. No screenshots or project files were supplied. The arithmetic checks out, but an actual slice or retained slice evidence is needed to authenticate the inputs and UI labels.
- **HYPOTHESIS, UNVERIFIABLE:** Cooling as the wave's limiting factor, or wall printing as the dominant reason for the truss improvement. Inspect the actual toolpaths, feature times, speed/flow limits, and cooling settings. A diagnostic reslice changing only cooling slowdown can test its contribution to the estimate; it doesn't establish acceptable real print quality. No such comparison was performed here.
- **OBSERVED FACT claim, UNVERIFIABLE:** Both truss prints happened and took particular elapsed times. Obtain printer records or independent timestamps using consistent start/finish events. Footage can show printing, but layer-based timelapse alone cannot measure duration.
- **OBSERVED FACT claim, UNVERIFIABLE:** The actual Layerling stand views, wall/rib previews, final two-stand shot, and detail close-ups. The visual plan is consistent with the narration and companion, but unseen graphics and footage cannot be authenticated. The companion contains the promised sections, not completed observations of every detail outcome.

Only primary documentation and official source code support the technical conclusions above. Forum and issue reports appeared in search results but were not used to establish them. Bambu's cooling wiki and store pages could not be retrieved; their contents were not treated as verified.

**Finding totals: 2 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
