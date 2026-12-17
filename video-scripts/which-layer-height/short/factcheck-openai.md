# Fact-check: thicker layers Short

## 1. Overall verdict

The arithmetic is correct, and the Short matches the companion's times, layer heights and general explanation. The main publication problem is that the block's flow limit and the dome's cooling slowdown are presented as demonstrated causes, although the supplied files contain no slice outputs that establish them. Clarify that the results are estimates, scope the flow setting to the tested profile, and label the skin graphic as the top skin.

Review date: November 24, 2026. Reviewed every narration sentence and proposed visual in `script.md`; used `companion.md` only for consistency and coverage. Setup metadata supplied context, not independent evidence or instructions. Public Bambu Studio source describes upstream settings and behavior, not necessarily the exact installed version used by the author. No slicer, printer or physical experiment was run. No forum or issue report is used as supporting evidence below.

## 2. Findings ordered by severity

### 1. The specific flow/cooling diagnosis needs slice evidence

**Grade: MUST FIX**  
**Label: HYPOTHESIS** for the causes assigned to these two models; **OBSERVED FACT** for the general software mechanisms.  
**Evidence type:** Manufacturer source code and documentation; supplied scripts are unverified reports of the experiment.

**Quoted narration, WHY THE BLOCK:**

> “The block is mostly infill and walls, and those were already close to the limit at point two.”

> “The dome's small layers wait to cool, so fewer layers saved real time.”

**Visual:** “Gauge pinned” and “dome with a cooling timer.”

**Why:** These are plausible explanations, but two total-time estimates do not identify the limiting factor. Neither the model files nor the referenced G-code, resolved profiles or per-layer results are in this folder. The block's toolpath composition, proximity to 21 mm³/s, and the dome's actual cooling slowdown are therefore **UNVERIFIABLE from the supplied evidence**. Agreement with the companion is consistency, not independent corroboration.

Bambu's cooling implementation reduces movement speeds; “wait” plus a timer should not depict a stationary pause. The inherited PLA profile specifies a four-second cooling threshold and a minimum printing speed, but that setting alone does not prove every dome layer was delayed or reached four seconds. A permanently pinned flow gauge also overstates a claim that paths were merely “close” to the limit. [Cooling implementation][cooling], [PLA base settings][pla], [setting definitions][config].

**Replacement wording if the original slice evidence remains unavailable:**

> “The block may be near its flow limit already, leaving less time to save with thicker layers.”

> “Small dome layers can trigger cooling slowdowns, so fewer layers can save more time.”

Keep the intervening skin sentence subject to finding 2. Show the gauge and timer as an illustration of possible limits, with the nozzle continuing to move. To retain a definite diagnosis, first provide the original slices and inspect flow, speed and layer timing; a controlled reslice with cooling slowdown disabled can test its contribution to the estimate. Total times alone cannot do that. The general relationship between flow limits and extrusion speed is documented by [Prusa][mvs].

### 2. The skin dimensions describe the top, not both skins

**Grade: SHOULD FIX**  
**Label: CALCULATION**  
**Evidence type:** Manufacturer profile source code, plus direct comparison with the supplied companion.

**Quoted narration:** “Its top and bottom skins also got thicker, so it used a little more filament.”  
**Visual:** “skins 1.0 vs 1.4 mm.”

**Why:** Five top layers give 1.0 mm at 0.20 mm and 1.4 mm at 0.28 mm. The upstream profile instead specifies three bottom layers and a separate 0.20 mm first layer. For a simple flat base under those settings, the bottom is nominally 0.60 mm versus 0.76 mm. The plural graphic can incorrectly assign the top dimensions to both skins. The companion explicitly calls its 1.0/1.4 mm graphic a **top-skin** cross-section. [P2S process profile][p2sprocess], [0.20 process parent][process20], [common process settings][common].

Both skins becoming thicker is supported by these settings. Extra solid material is a plausible contributor to increased consumption, but the exact mass and how much of its change comes from skins require the original slice.

**Replacement:** Keep the spoken sentence if the slice confirms the reported consumption. Replace the visual label with **“Top skin: 1.0 vs 1.4 mm”** and put the dimension arrows only across the top skin. This adds no narration time.

### 3. Scope 21 to this profile and show rate units

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence type:** Manufacturer profile source code and setting definitions.

**Quoted narration, THE LIMIT:**

> “Every filament profile has a max volumetric speed. It's how much filament the hot end is allowed to melt each second. For Bambu's PLA Basic, it's twenty one cubic millimeters.”

**Visual:** “Flow gauge to 21.”

**Why:** The setting name and basic definition are correct in Bambu Studio. However, 21 is a configured limit for the tested setup, not an intrinsic value for every PLA Basic setup. The current P2S profile contains 21, 40 and 21 mm³/s for its standard, high-flow and E3D high-flow variants, respectively. The previous sentence supplies “each second,” so the spoken unit is understandable, but the standalone gauge needs **mm³/s**. [P2S PLA Basic profile][p2sfilament], [variant mapping][variants], [setting definition][config].

**Replacement wording:**

> “Bambu Studio's filament profiles set a max volumetric speed. It's the allowed flow through the hot end. My PLA Basic profile uses twenty-one cubic millimeters per second.”

**Replacement visual:** “Profile flow limit: 21 mm³/s,” with “P2S, standard 0.4 mm nozzle” in a small setup caption. This identifies the assumed tested configuration without asserting a measured hot-end maximum.

### 4. Keep estimates distinct from measured printing time

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Supplied script and companion; no independent timing record.

**Sections:** HOOK, THE DOME, WHY THE BLOCK and CLOSE time graphics; “fewer layers saved real time.”

**Why:** The hook correctly attributes its result to Bambu Studio. Later wording and unlabeled time bars can imply physical timings, especially “real time.” The companion consistently identifies these numbers as estimates and specifies that every chart carry that label. The numbers match, but the Short drops the visual qualification. The underlying four estimates remain **UNVERIFIABLE** without the slice outputs; their arithmetic is verified below.

**Replacement wording:** Use “saved estimated time” wherever “saved real time” survives the rewrite in finding 1. The dome sentence can remain as written if its chart clearly identifies the estimate.

**Replacement visuals:** Add **“Bambu Studio estimate”** to every time chart, including the closing repeat. Label the compared bars **“0.20 mm”** and **“0.28 mm.”** The title can remain “THICKER = 55 S FASTER?” with that estimate label visible.

**Sources:** Local `script.md`, HOOK/THE DOME/WHY THE BLOCK/CLOSE; local `companion.md`, 0:00, 2:35 and 3:35. No public URL is available or needed for this direct document comparison; the published companion was not searched online.

### 5. Make the suggested comparison isolate layer height

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence type:** Supplied companion and manufacturer process source code.

**Quoted narration, CLOSE:** “Slice your part at both heights and check the time before you give up quality.”

**Why:** This is useful advice and can compare estimates without a printer. Adding “change only layer height” makes the intended test clearer: a process preset also contains speed and acceleration settings, so switching presets could change other variables. The companion explicitly gives this control in its 1:45 and 10:10 sections. This is an improvement, not an error in the existing instruction. [P2S process profile][p2sprocess].

**Replacement wording:**

> “Keep the same profile, change only layer height, and compare the estimates before choosing thicker layers.”

## 3. Claims that check out

| Claim or visual | Label and evidence type | Result |
|---|---|---|
| Block: 13:14 versus 12:19; “less than a minute, out of thirteen”; 55-second title | **CALCULATION**; supplied values | Exactly 55 seconds saved. “Thirteen” is reasonable spoken rounding of 13:14. The original estimates themselves are unverified. |
| Dome: 12:50 versus 9:47; “almost a quarter” | **CALCULATION**; supplied values | 23.77% shorter. Exact agreement with the companion. |
| “Max volumetric speed” is the setting name and limits extrusion per second | **OBSERVED FACT**; source code | Correct in Bambu Studio; units are mm³/s. [Setting definitions][config]. |
| A thicker layer deposits more material per travel distance and reduces allowed speed when flow-limited | **OBSERVED FACT**; source code and manufacturer documentation | Supported for the same line width and ordinary non-bridge extrusion in this comparison. [Bambu flow calculation][flow], [Prusa explanation][mvs]. The thin/thick line illustration is appropriate. |
| Five top layers become 1.0 and 1.4 mm; thicker skins can require more material | **CALCULATION / INTERPRETATION**; profile source code | Geometry is supported. Exact total consumption and causal attribution still require the slice. [Process parent][process20], [common settings][common]. |
| Thicker layers can cost visible quality | **OBSERVED FACT**; manufacturer documentation | Supported for visible layer structure and vertical detail. It does not mean every surface or dimension gets worse. The brief closing wording does not need a separate hedge. [Prusa layer-height documentation][layers]. |
| “The full layer height test is on the channel” | **OBSERVED FACT** for coverage; supplied companion and user's publication statement | Companion covers the same comparison and explanation at 2:35–5:05, plus looks, strength and fit later. No conflicting names or numbers found. Publication status is accepted from the user, not independently checked online. |

**INTERPRETATION, scope checks:** There are no temperature values or angle references in the Short, so Fahrenheit-first formatting and angle consistency are not applicable. No unsafe action is proposed: the practical instruction is to compare slices, not raise flow limits or disable cooling on a live print. “Like, share and subscribe” and the corresponding graphics make no factual claim. No further essential omission was identified for this Short beyond the estimate, profile and demonstration qualifications above.

## 4. Calculations rechecked

All entries below are **CALCULATION**. Reported times and masses are inputs, not independently reproduced measurements.

| Check | Independent arithmetic | Conclusion |
|---|---|---|
| Block saving | 13 × 60 + 14 = 794 s; 12 × 60 + 19 = 739 s; 794 − 739 = **55 s** | Correct. |
| Block percentage reduction | 55 ÷ 794 × 100 = **6.93%** | A modest reduction; the script makes no incorrect percentage claim. |
| Dome saving | 12 × 60 + 50 = 770 s; 9 × 60 + 47 = 587 s; 770 − 587 = **183 s = 3:03** | Correct. |
| Dome percentage reduction | 183 ÷ 770 × 100 = **23.77%** | “Almost a quarter” is accurate. |
| Layer-height increase | (0.28 − 0.20) ÷ 0.20 × 100 = **40%** | This is not automatically a 40% reduction in print time. |
| Top skin | 5 × 0.20 = **1.00 mm**; 5 × 0.28 = **1.40 mm** | Correct for five top layers. |
| Bottom skin under the cited settings | 0.20 + 2 × 0.20 = **0.60 mm**; 0.20 + 2 × 0.28 = **0.76 mm** | Accounts for the separately configured first layer; confirm against the actual slice. |
| Reported block filament increase | 12.29 − 11.56 = **0.73 g**; 0.73 ÷ 11.56 × 100 = **6.31%** | Supports “a little more” if the source estimates are authentic. Companion rounding to 11.6 and 12.3 g is consistent. |

**CALCULATION, flow relationship:** Volume rate equals deposited cross-sectional area times travel speed: **Q = A × v**, so **v = Q ÷ A**. Units are (mm³/s) ÷ mm² = mm/s. Bambu's ordinary extrusion model uses **A = h[w − h(1 − π/4)]**, rather than an exact rectangular width × height model. Increasing height at the same width increases the area in this operating range and lowers the flow-limited speed; this supports the general explanation but does not establish the block's actual flow. [Bambu source][flow], [manufacturer explanation][mvs].

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT about supplied evidence:** Only the scripts and prompt were present before this report. The first-person slicing event, four exact time estimates, reported masses and “only layer height changed” setup are **UNVERIFIABLE** without the original project, profiles, software version and slice outputs. A reproducible software demonstration would suffice for these claims; physical printing is not required.
- **HYPOTHESIS:** The block was already near the flow cap and the dome's advantage primarily came from cooling slowdown. Inspect the actual toolpaths and per-layer timing, then vary the relevant limit in controlled software comparisons. Any cooling-disabled comparison proposed here is for diagnostic reslicing, not a recommendation to print without adequate cooling. [Cooling implementation][cooling].
- **HYPOTHESIS:** Thicker skins account for the reported mass increase. Confirm the actual solid-layer regions and extrusion totals; two total masses cannot apportion the cause.
- **INTERPRETATION:** Actual elapsed print time, physical filament consumption and visible surface quality require real prints or existing recorded measurements. A slicer comparison can establish predictions, not those physical outcomes. None was performed for this review.

[config]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp
[cooling]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/CoolingBuffer.cpp
[pla]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/filament/fdm_filament_pla.json
[p2sfilament]: https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Bambu%20PLA%20Basic%20%40BBL%20P2S.json
[variants]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/filament/fdm_filament_template_direct_dual_e3d.json
[p2sprocess]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20P2S.json
[process20]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.20.json
[common]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json
[flow]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Flow.cpp
[mvs]: https://help.prusa3d.com/article/max-volumetric-speed_127176
[layers]: https://help.prusa3d.com/article/layers-and-perimeters_1748
