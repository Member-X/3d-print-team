# Fact-check: filament profile Short

## 1. Overall verdict

The Short's arithmetic and its references to the full video agree with companion.md, and Bambu's published profiles support the stated flow limits and cooling thresholds. Before publication, identify the times as slicer estimates and replace the claim that cooling makes every layer wait and everything print slower. The exact slicing results remain UNVERIFIABLE from the supplied scripts alone; the remaining fixes clarify units and keep the conclusion specific to this comparison.

Reviewed 24 November 2026. Scope: all narration and proposed visuals in script.md; companion.md checked only for coverage and consistency. Public source files below are on the moving master branch, not proof of the author's installed version. Evidence used is manufacturer documentation and manufacturer source code; no forum/issue report or study is relied upon.

## 2. Findings ordered by severity

### 1. Identify the numbers as estimates

**Quote:** HOOK: “I changed one setting on a plain block in Bambu Studio, and the print time jumped by six minutes.” VISUAL: “time bars 13:14 vs 19:25. Title: ‘+6 MINUTES’.” Also applies to the LAYER HEIGHT time bars.

**Grade: MUST FIX. Label: INTERPRETATION.**

**Why:** The supplied material describes software estimates, while neither the spoken Short nor its chart instructions explicitly identifies them that way. Mentioning Bambu Studio helps, but “print time” and unlabeled charts can still suggest measured printer performance. The companion repeatedly calls these estimates. Bambu's release documentation likewise describes preview times as estimates. The exact six-minute claim is acceptable rounding, not an arithmetic error.

**Replacement narration:** “I changed one setting on a block in Bambu Studio, and its time estimate jumped by about six minutes.” Keep the next two sentences.

**Replacement visuals:** Label every time chart “Bambu Studio estimate” and mark time values “min:sec.” Use “ABOUT 6 MIN LONGER” or “+6:11” for the hook pill.

**Sources:** [Bambu Studio release documentation, preview time estimates](https://github.com/bambulab/BambuStudio/releases). Local comparison: companion.md, 2:35 THE TIME TEST and 5:05 THE FILAMENT PROFILE MATTERS MORE. Neither source independently verifies these four particular estimates.

### 2. Cooling is a conditional slowdown, not a wait on every layer

**Quote:** WHY: “The generic profile allows twelve, and it waits longer on each layer to cool. So everything prints slower.” VISUAL: “Cooling timer 4 s vs 8 s.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: manufacturer source code.**

**Why:** The inherited PLA cooling threshold is 4 seconds; Generic PLA overrides it to 8 seconds. These are thresholds for slowing printing on short layers, not extra pauses appended to every layer. Bambu's cooling code leaves a sufficiently long layer alone and limits slowdown by minimum feed rates. Likewise, a lower flow cap need not slow moves already below that cap. “Everything prints slower” therefore overstates the mechanism, even if this block's total estimate increased. The four total times cannot isolate how much of the increase came from cooling versus flow or other profile settings.

**Replacement narration:** “The generic profile allows twelve, with a longer cooling target for short layers. This block's estimate went up.”

**Replacement visual:** “Cooling slowdown threshold: 4 s / 8 s.” Show a short layer printing more slowly, rather than a stationary nozzle waiting after every layer. The threshold is a target, not a guaranteed minimum when other limits prevent further slowdown.

**Sources:** [PLA parent profile, slow_down_layer_time = 4](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/filament/fdm_filament_pla.json); [Generic PLA base, override = 8](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40base.json); [Bambu cooling implementation, calculate_layer_slowdown](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/CoolingBuffer.cpp); [Bambu setting definitions](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); [Prusa manufacturer documentation on flow limits](https://help.prusa3d.com/article/max-volumetric-speed_127176?product=mk3).

### 3. Keep the comparison attached to this block and these changes

**Quote:** LAYER HEIGHT: “The filament profile changed the time more than the layer height did.” VISUAL: “PROFILE > LAYER HEIGHT”.

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** The spoken past tense reasonably describes this test, but the standalone graphic suggests a general ranking. The supplied figures support only these two profiles and the 0.20-to-0.28 mm change on this block. They don't establish which setting matters more across models or other layer-height changes. Manufacturer documentation explains that flow, feature speeds and cooling can impose different limits. The companion also explicitly limits its examples to one printer and two parts.

**Replacement narration:** “On this block, switching profiles changed the estimate more than those thicker layers did.”

**Replacement visual:** “BIGGER TIME CHANGE HERE: PROFILE”. Keep “0.20 → 0.28 mm” visible beside the layer-height comparison.

**Sources:** [Prusa manufacturer documentation, competing speed limits](https://help.prusa3d.com/article/max-volumetric-speed_127176?product=mk3); local companion.md, 2:35, 3:35 and 5:05; arithmetic in section 4 below. This is a limitation of the comparison, not a contradiction in its numbers.

### 4. Supply units and identify the profiles being compared

**Quote:** THE SETTING: “Same block, same point two layers.” WHY: “PLA Basic allows twenty one cubic millimeters.” VISUAL: “Two flow gauges, 21 and 12.” LAYER HEIGHT: “point two eight layers”.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer source code.**

**Why:** The previous sentence supplies “each second,” so the spoken flow explanation is understandable in context. However, the gauges omit the rate unit, and neither narration nor specified graphics identifies the layer-height unit. The published P2S profiles support the stated 21 and 12 values for the relevant configuration, but profile values depend on the selected hardware variant. The production data names P2S with a 0.4 mm nozzle; that context should reach the viewer.

**Replacement narration:** “Same block, same point two millimeter layers.” “Here, PLA Basic allows twenty one cubic millimeters per second.” “Then I tried point two eight millimeter layers on the generic profile.”

**Replacement visuals:** Label gauges “Max volumetric speed: 21 mm³/s” and “12 mm³/s.” Label cards “Bambu PLA Basic” and “Generic PLA,” with “P2S · 0.4 mm nozzle” below. Mark layer heights “0.20 mm” and “0.28 mm.” Treat the gauges as configured caps, not measured melt rates.

**Sources:** [Bambu setting names and units](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); [Bambu PLA Basic P2S profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Bambu%20PLA%20Basic%20%40BBL%20P2S.json); [Generic PLA P2S profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40BBL%20P2S.json).

**Finding totals:** 2 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL.

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| The profiles are Bambu PLA Basic and Generic PLA. | OBSERVED FACT: both named P2S presets exist; the abbreviated cards refer to real profiles. | Manufacturer source code: [Basic](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Bambu%20PLA%20Basic%20%40BBL%20P2S.json), [Generic](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40BBL%20P2S.json). |
| “Max volumetric speed” limits filament volume per second. | OBSERVED FACT: correct setting name and a reasonable plain-language definition. It is a configured extrusion limit. | [Manufacturer source code, setting definition](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). |
| 21 versus 12; cooling values 4 s versus 8 s. | OBSERVED FACT: supported as profile settings, with the scope and threshold corrections above. | P2S profiles above; [Basic base inheritance](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Bambu%20PLA%20Basic%20%40base.json), [PLA parent](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/filament/fdm_filament_pla.json), [Generic base](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40base.json). |
| Six minutes longer; a little over two minutes recovered; less than a minute saved. | CALCULATION: all three verbal descriptions fit the supplied times. | Section 4; input figures also match companion.md, 0:00, 3:35 and 5:05. This confirms arithmetic and consistency only. |
| “Check the print time in the preview,” with a slicer preview visual. | OBSERVED FACT: preview provides time estimates. | [Manufacturer release documentation](https://github.com/bambulab/BambuStudio/releases). |
| “If your filament has a proper profile, use it.” | INTERPRETATION: reasonable advice when “proper” means matching the actual material and hardware. It promises no guaranteed time saving. | [Generic preset's compatibility description](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40base.json), manufacturer source code. |
| “The full layer height test is on the channel.” | OBSERVED FACT, coverage only: the supplied companion covers layer-height comparisons and this filament-profile example. Publication is accepted from the user's context. | Local companion.md, especially 2:35, 3:35, 5:05 and 10:10. No web search for the published video was performed. |

**INTERPRETATION, internal consistency:** “One setting” is acceptable shorthand for changing one profile selection. That selection changes a bundle of parameters, so it does not isolate one physical cause. The same-printer, same-nozzle, same-block and unchanged-layer-height assertions agree with the supplied setup but remain independently UNVERIFIABLE. The proposed bars match the narration's numbers; actual bar proportions and rendered labels cannot be checked from text alone.

**INTERPRETATION, safety and omissions:** No directly unsafe procedure is instructed. A faster profile is not evidence that an arbitrary spool can sustain its flow limit, but the existing “proper profile” advice does not recommend that shortcut. No temperature or angle appears in the Short, so Fahrenheit-first formatting and angle-reference consistency require no correction. The substantive missing context is the estimate label, conditional cooling behavior and configuration scope already covered above. “Like, share and subscribe” contains no checkable factual claim.

## 4. Calculations rechecked

**CALCULATION.** These calculations independently check the supplied inputs; they do not validate the original slicing run.

| Comparison | Arithmetic | Result |
|---|---|---|
| Basic, 0.20 mm | 13 × 60 + 14 | 794 s |
| Generic, 0.20 mm | 19 × 60 + 25 | 1,165 s |
| Generic, 0.28 mm | 17 × 60 + 5 | 1,025 s |
| Basic, 0.28 mm | 12 × 60 + 19 | 739 s |
| Profile switch at 0.20 mm | 1,165 − 794 = 371; 371 = 6 × 60 + 11 | 6 min 11 s longer, reasonably rounded to six minutes |
| Generic layer-height saving | 1,165 − 1,025 = 140; 140 = 2 × 60 + 20 | 2 min 20 s, a little over two minutes |
| Basic layer-height saving | 794 − 739 = 55 | 55 s, less than one minute |
| Claimed ranking for this comparison | 371 > 140 and 371 > 55 | Profile change exceeds either stated layer-height saving |

The 4 s and 8 s cooling numbers are settings, not durations to add to every layer. No total print time can be calculated from those two thresholds alone.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE — INTERPRETATION of the available evidence:** The exact 13:14, 19:25, 17:05 and 12:19 estimates, the claimed personal actions and the unchanged setup. Verification needs the original model/project, effective settings, Bambu Studio/profile versions and slice outputs or a reproducible screen recording. The companion repeats the figures but is not independent evidence. A software reproduction would suffice for the estimate claims; a physical print is not required.
- **UNVERIFIABLE — HYPOTHESIS:** How much of the block's increase was caused specifically by its flow cap or cooling threshold. Compare controlled slices changing those parameters separately and inspect flow, speed and layer times. A profile swap alone cannot quantify their individual effects.
- **UNVERIFIABLE — HYPOTHESIS:** Actual elapsed printing times, acceptable quality at the higher flow cap, or equivalent performance with another spool. Those require physical prints under specified conditions; preview estimates do not measure them.
- **UNVERIFIABLE — INTERPRETATION:** Final visual execution, including proportional time bars, legible units, correct profile assignments and whether the timer depicts a pause. Only visual directions were supplied.

I did not run Bambu Studio, operate a printer or conduct an experiment. Bambu's wiki pages could not be fetched, so the relevant behavior was checked against Bambu's published source code instead.
