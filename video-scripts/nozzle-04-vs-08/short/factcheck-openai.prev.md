# Fact-check: Does a 0.8 Nozzle Really Halve Your Print Time?

## 1. Overall verdict

The Short's estimate arithmetic and approximate fourfold extrusion-volume explanation check out, and its stated estimates match companion.md. It is not ready for factual sign-off because the actual results remain blank, while the preparation-time and flow-limit wording presents more certainty than the supplied evidence supports. The full-video referral matches the companion's topics, but that file also leaves the observed detail results unresolved.

Scope: reviewed every narration passage and proposed visual in script.md, ignoring the specified setup headers. Checked companion.md only for consistency and promised coverage; did not search for or independently fact-check the full video. Web sources accessed November 29, 2026. Official source code and manufacturer documentation support the technical conclusions below; no finding relies on a forum or issue report. Current repository profiles establish plausibility, not which software version or settings the creator actually used.

## 2. Findings, ordered by severity

### 1. Actual results are missing, so the central demonstration remains unverified

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: supplied script documents; demonstration claims UNVERIFIABLE.**

**Quoted lines:** “I printed the same phone stand twice to find out.” “The 0.4 took [REAL-04]. The 0.8 took [REAL-08]. [VERDICT: one line on whether the hour held up.]” Visual: “running timers, final measured times.”

**Why:** Both supplied files retain actual-time placeholders. No footage, timing records, screenshots or project files were supplied. This does not establish that the prints never happened, but neither web research nor the companion can verify that they did or supply the result. Timelapse playback duration alone cannot establish elapsed print time. The comparison needs the same start and stop events, including preparation if it is compared with the quoted total estimates.

**Replacement wording after measurement:** “The 0.4 took [measured total]. The 0.8 took [measured total]. That saved [measured difference] on this stand.” These remain editorial placeholders, not publishable results. Choose the final verdict from the measurements; do not substitute slicer estimates for them. If measurements are unavailable, recast the Short as an estimate comparison and remove the claimed completed test.

**Visual correction:** Use logged elapsed times for the overlays. Label them “Measured total, including preparation,” with matching timing boundaries for both runs.

**Sources:** [script.md](script.md), HOOK and THE REAL TIMES; [companion.md](companion.md), THE REAL TIMES and OUTRO. No public URL can substantiate these private measurements.

### 2. The flow limit is conditional, not proof that this print head had to slow down

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official source code and manufacturer documentation.**

**Quoted line:** “But the hot end can only melt filament so fast. The print head has to move slower to keep up...” Visual: “Gauge: max volumetric speed.”

**Why:** The melting limit is real. Bambu Studio caps extrusion speed using permitted volumetric flow divided by volume per millimeter, but a move only slows for this reason when its requested speed exceeds that cap. No project or flow preview establishes which moves were limited here. High Flow is also a different hardware/profile condition, and other speed constraints can apply. This is a sound general explanation if made conditional, without implying that the two total estimates diagnose the cause.

**Replacement wording:** “But the hot end can only melt filament so fast. When wider lines hit that limit, the slicer slows the head down.”

**Visual correction:** Label the gauge “Flow limit, mm³/s” and “Illustration,” unless the actual preview demonstrates the limit being reached.

**Sources:** [Bambu Studio GCode.cpp, volumetric-speed cap](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode.cpp) (source code, particularly the speed calculation around lines 6045–6060 and 7128–7167); [Prusa: Max volumetric speed](https://help.prusa3d.com/article/max-volumetric-speed_127176) (manufacturer documentation, general mechanism, not evidence of this P2S run).

### 3. Seven minutes is an estimate here, not an invariant measured duration

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: supplied documents and official profile source code.**

**Quoted line:** “...and the seven minutes of heating and calibrating don't speed up at all.” Visual: “Prep ~7 min both”.

**Why:** The companion says both *estimates* include seven minutes of preparation. Its displayed totals minus printing times support that, but do not measure heating and calibration separately or establish that real preparation is identical. The current P2S profile contains a preparation compensation setting, illustrating that the slicer models this overhead; that setting is not a stopwatch reading. The Short drops the companion's useful attribution to estimates.

**Replacement wording:** “Both slicer estimates also include about seven minutes of preparation.”

**Visual correction:** “Estimated prep: ~7 min each.” Do not label all seven minutes as measured heating and calibration without a breakdown.

**Sources:** [companion.md](companion.md), WHAT THE SLICER SAID; [Bambu Studio P2S 0.4 profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.4%20nozzle.json) and [P2S 0.8 profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.8%20nozzle.json) (source code; the latter inherits the former). The current compensation value alone should not be used to reconstruct the creator's older displayed estimate.

### 4. The referral promises an observed loss of detail that the supplied companion does not resolve

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: supplied companion document; actual detail loss UNVERIFIABLE.**

**Quoted line:** “The extra filament and the lost detail are in the full video on the channel.” Visual: “the detail close-up teased.”

**Why:** The companion does cover extra filament in THE FILAMENT SURPRISE and detail comparisons in WHERE THE DETAIL WENT. However, the rib, slot and lettering outcomes are still placeholders. Its discussion of taller layers does not establish which fine features were actually lost. The referral's topics are accurate, but “lost detail” commits to an unresolved result. No contradiction in supplied numerical estimates or nozzle names was found.

**Replacement wording:** “The filament use and a closer look at the details are in the full video on the channel.”

**Visual correction:** Tease a real comparison close-up. Do not imply damaged or missing features unless the footage shows them.

**Sources:** [companion.md](companion.md), THE FILAMENT SURPRISE and WHERE THE DETAIL WENT. No external URL is needed to establish what the supplied companion contains; the published video was not searched.

### 5. Make the graphics' units and comparison conditions explicit

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: official profile source code and internal visual review.**

**Quoted visuals:** “0.4 vs 0.8”; “2:16 vs 1:15”; “Line cross-sections 0.42 x 0.2 vs 0.82 x 0.4”.

**Why:** The narration supplies enough context, but isolated Short graphics can make hours look like minutes and leave nozzle diameter confused with deposited line width. The profiles support the representative dimensions, although the 0.4 profile uses different widths for some extrusion types. The narration already discloses changing the profile and using High Flow, so no additional spoken caveat is essential.

**Replacement wording:** Keep the narration; replace the labels with “0.4 mm standard / 0.8 mm High Flow,” “Estimated total: 2 h 16 min / 1 h 15 min,” and “Example line width × layer height: 0.42 × 0.20 mm / 0.82 × 0.40 mm.” Retain “About 4× volume per mm of printed line.”

**Sources:** [Bambu Studio common process defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json) and [0.40 mm / 0.8 mm process defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json) (source code). These specify representative dimensions, not measured bead dimensions.

## 3. Claims that check out

| Claim or visual | Label and evidence | Result |
|---|---|---|
| 2 h 16 min versus 1 h 15 min; “about an hour saved” | CALCULATION; supplied estimates | Correct: 61 minutes. Narration, planned graphic and companion agree. Original screenshots remain unverified. |
| “About twice as wide,” “twice the layer height,” “about four times the filament per millimeter” | CALCULATION; official [0.4 defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json), [0.8 defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json), and [Flow.cpp](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Flow.cpp) source code | Good approximation for the illustrated deposited lines. “Per millimeter” means head travel along the printed line. |
| “The hot end can only melt filament so fast” | OBSERVED FACT; [manufacturer documentation](https://help.prusa3d.com/article/max-volumetric-speed_127176) | Supported as a general limitation; usable flow also depends on filament and operating conditions. |
| P2S, 0.4 and 0.8 nozzle profiles, and High Flow terminology | OBSERVED FACT; official [0.4 machine profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.4%20nozzle.json), [0.8 machine profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.8%20nozzle.json), and [0.8 Standard process profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.40mm%20Standard%20%40BBL%20P2S%200.8%20nozzle.json) | Valid names and supported configurations. This does not identify the installed hardware in the creator's prints. |
| “Slicing Result” panel name | OBSERVED FACT; university instructional documentation with interface screenshots, [Bambu Studio Guideline 2026](https://www.polyu.edu.hk/u3dp/-/media/department/u3dp/content/download/bambu-studio-guideline_2026.pdf?hash=8AAF44910A30F9BC817F549AB6041286&rev=d323b234c96a4b9d8548e7020cda8328) | Correct interface label; no menu-name correction needed. |
| Full video covers filament use and detail | OBSERVED FACT; supplied [companion.md](companion.md) | Topic coverage confirmed, subject to finding 4's unresolved observations. |

**INTERPRETATION, scope checks:** The hook asks whether time halves; it does not assert that it does. “Same file, same printer, same filament” and “only changed the nozzle and its standard slicer profile” agree with the companion but remain private setup claims. The side-by-side stands, P2S timelapses and close-ups are appropriate proposed visuals, not evidence supplied for inspection. “Like, share and subscribe” is a request, not a factual claim. There are no angle comparisons, temperatures, or unsafe operational instructions in the Short; the Fahrenheit-first requirement is therefore not triggered. No additional safety finding is warranted by the supplied Short.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the stated inputs. They validate arithmetic, not the underlying measurements.

| Calculation | Arithmetic | Conclusion |
|---|---|---|
| Total estimates | 2 × 60 + 16 = 136 min; 1 × 60 + 15 = 75 min | Correct conversion. |
| Estimated saving | 136 − 75 = 61 min = 1 h 1 min | “About an hour” is accurate. |
| Reduction versus halving | 61 ÷ 136 × 100 = 44.85%; 136 ÷ 2 = 68 min; 75 − 68 = 7 min | The estimate is about 45% shorter, not a literal halving. Total-time speedup is 136 ÷ 75 = 1.81×. |
| Companion's printing-only values, used solely to check the Short's preparation claim | 2 × 60 + 9 = 129 min; 1 × 60 + 8 = 68 min; 136 − 129 = 7 min; 75 − 68 = 7 min | Both displayed estimates imply seven minutes of preparation. Printing-only reduction is (129 − 68) ÷ 129 × 100 = 47.29%. |
| Nozzle diameters | 0.8 ÷ 0.4 = 2 | Diameter doubles; this is not itself a time-saving calculation. |
| Illustrated line width and height | 0.82 ÷ 0.42 = 1.9524; 0.40 ÷ 0.20 = 2 | “About twice” and “twice” are appropriate. |
| Simple rectangular approximation | 0.42 × 0.20 = 0.084 mm²; 0.82 × 0.40 = 0.328 mm²; 0.328 ÷ 0.084 = 3.9048 | About four times the volume for equal printed-line length. |
| Bambu Studio's rounded cross-section model | A = h[w − h(1 − π/4)]. Small: 0.20[0.42 − 0.20(1 − π/4)] = 0.075416 mm². Large: 0.40[0.82 − 0.40(1 − π/4)] = 0.293664 mm². Ratio = 3.8939. | “About 4×” remains accurate. For a 1 mm path, the corresponding volumes are 0.075416 and 0.293664 mm³. |

Cross-section model source: [Bambu Studio Flow::mm3_per_mm](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Flow.cpp) (official source code; ordinary non-bridge extrusion). This approximation is not a measurement of actual deposited beads. Fourfold volume per unit path does not imply fourfold whole-job speed; neither that conclusion nor an actual halving has been established.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT claim, UNVERIFIABLE:** Whether both prints occurred, their elapsed times, and whether the estimated saving held up. Supply timestamped logs or continuous timing records with identical start/stop definitions. Timelapse illustrates progress but needs independently grounded timer overlays.
- **OBSERVED FACT claim, UNVERIFIABLE:** The same model, printer and filament, the installed hotends, and absence of additional setting changes. Production records and the two saved projects are needed. Web profiles cannot establish these facts.
- **OBSERVED FACT claim, UNVERIFIABLE from supplied assets:** The exact 2:16 and 1:15 Bambu Studio results. The companion corroborates the text, but original screenshots and saved slicing projects would verify the attribution without a physical print.
- **HYPOTHESIS:** Flow limiting explains the observed time difference on this stand. The actual toolpaths, flow/speed previews and relevant settings are needed to distinguish that mechanism from other constraints. Two total times alone cannot identify the cause.
- **OBSERVED FACT claim, UNVERIFIABLE:** Equal real preparation durations and particular details lost. Timing records and comparable close-ups are needed. A visual impression should not be promoted to a quantified accuracy result.
- **INTERPRETATION:** Two runs can show the outcome for these two setups on this stand. Because nozzle type and profile change together, they cannot isolate nozzle diameter's causal contribution or establish a general saving for other models.

No slicer, printer or physical experiment was run for this review. Counts: **1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL**.
