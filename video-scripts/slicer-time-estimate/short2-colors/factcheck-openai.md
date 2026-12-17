# Fact-check: color-change time Short

## 1. Overall verdict

The central calculation is correct: 200 changes at one minute each total 3 hours 20 minutes, and the companion covers the promised subject. The Short needs to remove its unsupported claim that infill flushing barely saves time, qualify the unverified swap-time range, and preserve the companion's conditional language about timing. The proposed graphics mostly match the narration, but the closing clock needs its assumption restored; no unsafe instruction or temperature-formatting problem appears in the Short.

Scope: all `[NARRATION]` claims and `[VISUAL]` directions in `script.md`, with setup headers excluded. `companion.md` was checked only for coverage and consistency, accepting the user's statement that it is published; it was neither independently fact-checked nor searched for online. Sources were consulted on December 12, 2026. Source-code links to `master` describe the inspected code, not every released version. No slicer, printer, or physical experiment was run.

## 2. Findings, ordered by severity

### 1. Infill flushing: negligible time savings are not established

**Script:** TIP: “Flushing into infill cuts waste, but it barely saves any time.”

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Primary source code, including the manufacturer's setting description.

**Why:** Bambu Studio's `flush_into_infill` description explicitly allows both reduced waste and decreased print time. It supplies no basis for calling the time saving negligible. That doesn't establish a large saving either: the amount needs a specified model and settings. The companion says “mostly saves filament, not time”; the Short strengthens that into “barely,” which is a more restrictive unsupported claim. Agreement with the companion would not independently validate it.

**Replacement narration:** “Flushing into infill cuts waste and can save time too. Compare the sliced estimates.”

**Visual:** The existing “FLUSH INTO INFILL = LESS WASTE” card is supportable. An aligned replacement is “INFILL FLUSHING: LESS WASTE, POSSIBLE TIME SAVINGS.”

**Source:** [Bambu Studio PrintConfig.cpp, `flush_into_infill`](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), around lines 6908–6915.

### 2. The 30-second to two-minute range lacks a verified measurement basis

**Script:** WHY: “Depending on the printer, that's anywhere from half a minute to a couple of minutes.”  
**Visual:** “30 s TO ~2 MIN PER CHANGE”.

**Grade: SHOULD FIX**  
**Label: HYPOTHESIS**  
**Status: UNVERIFIABLE as a general measured range from the evidence located.**  
**Evidence type:** Manufacturer release documentation and source code support variable timing, not these endpoints.

**Why:** No authoritative source located establishes this interval across the unspecified printers and configurations. Bambu documents calibration of load/unload timing for different AMS types and PTFE tube lengths. The processor also accounts for flushing. The script does not define whether a “change” ends at loading, purging, or resumed model extrusion. The companion repeats the range and additionally mentions purge quantity, so this is a shared assertion, not independent corroboration. A plausible interval should not become an apparent guaranteed minimum and maximum.

**Replacement narration:** “The time depends on your printer, filament setup, and how much purging each change needs.”

**Replacement visual:** “SWAP TIME VARIES” with “1 MIN PER CHANGE: WORKED EXAMPLE”. Keep the one-minute assumption explicitly illustrative.

**Sources:** [Bambu Studio 2.8.2 release notes, AMS timing calibration](https://github.com/bambulab/BambuStudio/releases/tag/v02.08.02.60); [Bambu Studio GCodeProcessor.cpp, load/unload and flush timing](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp).

### 3. The closing claim loses the condition that makes the arithmetic true

**Script:** CLOSE: “Two hundred changes, over three hours of swapping.”  
**Visual:** Counter “200” and clock “+3 h 20 min”. The title also presents the relationship without its assumption.

**Grade: SHOULD FIX**  
**Label: CALCULATION**  
**Evidence type:** Independently recomputed arithmetic and comparison with the supplied companion script.

**Why:** The opening correctly supplies “about a minute each,” and its graphic explicitly says the value is illustrative. The closing card lacks that qualification. A count of 200 alone cannot determine elapsed time: exceeding three hours requires an average above 54 seconds per change. The companion's matching calculation says “Even at one minute each” and labels its graphic illustrative. This is a presentation inconsistency, not an arithmetic error. Also, the plus sign denotes change overhead, not an extra amount to add to a slicer estimate that already includes changes.

**Replacement narration:** “At a minute each, that's over three hours of swapping.”

**Replacement visual:** “200 × 1 MIN = 3 H 20 MIN” with “ILLUSTRATIVE SWAP TIME”. If retaining the plus sign, label it “SWAP OVERHEAD, ALREADY ESTIMATED”.

**Optional packaging alignment within this finding:** “200 Color Changes Can Add 3 Hours #Shorts”.

**Sources:** `companion.md`, COLOR CHANGES, supplied local script; arithmetic in section 4 below. For why this must not be added again to the slicer total: [Bambu Studio GCodeProcessor.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp).

### 4. Timing drift is possible, not inevitable

**Script:** WHY: “Your slicer does count them. It adds a set load and unload time and times the purge. But real swaps vary, so color-heavy prints drift.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Primary source code, manufacturer release documentation, and the supplied companion script.

**Why:** Bambu Studio implements load/unload allowances and purge timing, so the mechanism is supported in the illustrated ecosystem. Variation alone doesn't prove a systematic error in the total: allowances may be accurate on average, and individual deviations can offset. The companion correctly says the estimate “can drift.” Naming Bambu Studio also keeps the implementation claim within the evidence checked, without implying every slicer uses identical timing logic.

**Replacement narration:** “Bambu Studio counts those changes. It adds load and unload allowances and estimates purge time. Real swaps vary, so the estimate can drift.”

**Visual:** No change required beyond identifying the slicer as Bambu Studio.

**Sources:** [Bambu Studio GCodeProcessor.cpp, `process_T`, `get_filament_load_time`, and `process_SYNC`](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp); [Bambu Studio release documentation on improving AMS estimates](https://github.com/bambulab/BambuStudio/releases/tag/v02.08.02.60); `companion.md`, COLOR CHANGES.

### 5. A brief infill-flushing condition would make the tip more useful

**Script section:** TIP, infill-flushing advice and its accompanying card.

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Evidence type:** Primary source code containing the setting's user-facing documentation.

**Why:** The inspected Bambu Studio setting description requires an enabled prime tower and warns that mixed-color infill can show through transparent walls. These are useful limits on the recommendation. The companion discusses the tower separately, but the Short does not. Neither requires a lengthy spoken detour.

**Suggested spoken wording, if space allows:** “Keep the prime tower on. Mixed infill colors can show through transparent walls.”

**Preferred visual-only addition:** “PRIME TOWER ON · MIXED COLORS MAY SHOW THROUGH TRANSPARENT WALLS”. Retain finding 1's replacement narration to preserve runtime.

**Source:** [Bambu Studio PrintConfig.cpp, `flush_into_infill` tooltip](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). Confirm the condition against the version actually shown in the recording.

## 3. Claims that check out

| Claim or visual | Label | Verification and evidence |
|---|---|---|
| HOOK: 200 changes at one minute each exceed three hours; opening “+3 h 20 min” is illustrative. | CALCULATION | Correct under the stated assumption. See section 4. Matches the companion's worked example. |
| WHY: A single-nozzle Bambu/AMS change involves cutting, withdrawal, loading, and purging; waste can leave through the chute. | OBSERVED FACT | Appropriate simplified description for the labeled Bambu example. The [P2S manufacturer manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf), sections 2.6 and 11.2.3, documents purge disposal and cutting during changes; [Bambu's processor](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp) explicitly models unloading/loading. The animation need not imply that every bit of purge goes down the chute when infill flushing is enabled. Documentation and source code. |
| WHY: Switching color every layer can accumulate hundreds of changes. | CALCULATION | Feasible, not a claim that every multicolor model does this. With one new color at each boundary, 201 layers give 200 transitions. The illustrated model must actually change colors, rather than merely have many layers. |
| WHY: The slicer counts changes and estimates their time. | OBSERVED FACT | Verified for Bambu Studio: its [processor](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp) increments change statistics and includes load/unload and flush timing. Source code. Finding 4 addresses only scope and inevitable drift. |
| TIP: Check the change count; “Filament change times: 200” is a plausible example card. | OBSERVED FACT | “Filament change times” is an actual [Bambu Studio UI string](https://github.com/bambulab/BambuStudio/blob/master/bbl/i18n/BambuStudio.pot). Here “times” means number of occurrences, not a duration. The value 200 is illustrative, not verified output from a supplied model. Source code. |
| TIP: Reducing switches reduces the associated time overhead. | INTERPRETATION | Supported by the positive change-time components in [Bambu's timing implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/GCodeProcessor.cpp). The card is fair advice with other printing work comparable; it is not proof that every redesign with fewer switches has a shorter total print time. |
| TIP: “Tool changers swap in seconds”; visual “SECONDS”. | OBSERVED FACT | Supported as a general contrast by a concrete manufacturer example: [Snapmaker U1 documentation](https://www.snapmaker.com/snapmaker-u1) specifies a five-second direct toolhead swap and identifies its timing as a typical lab result. This verifies a manufacturer's claim, not an independently timed test or a universal print-resumption time. Use footage of an identified tool changer. |
| CLOSE: The full video covers this topic. | OBSERVED FACT | The supplied `companion.md` COLOR CHANGES chapter contains the AMS sequence, 200-change example, slicer timing, switch-reduction advice, infill flushing, and tool changers. The Short promises no specific demonstration absent from that chapter. Publication status is accepted from the user, not independently verified. |

**INTERPRETATION, internal and safety review:** The cycle diagram, illustrative counter, and waste-reduction card otherwise agree with the narration. There are no angles, temperature values, or temperature conversions in the Short, so Fahrenheit-first formatting is not applicable. The script requests no hazardous handling or machine modification; no safety finding is warranted from the supplied directions. The companion's unrelated temperatures and claims were outside scope.

## 4. Calculations rechecked

Each item below is labeled **CALCULATION**. Numerical arithmetic was independently recomputed, including with PowerShell; this was not a slicer simulation.

| Check | Arithmetic | Result |
|---|---|---|
| Main worked example | 200 changes × 1 minute/change = 200 minutes; 200 = 3 × 60 + 20 | **3 h 20 min**, correct. |
| Independent seconds check | 200 × 60 seconds = 12,000 seconds; 12,000 ÷ 3,600 = 3⅓ hours | Same result. |
| “Over three hours” | 200 minutes − 180 minutes = 20 minutes | Correct at the assumed average. |
| Average required to exceed three hours | 3 × 3,600 ÷ 200 = 54 seconds/change | Exactly 54 seconds gives exactly three hours; the average must exceed 54 seconds for “over.” |
| Script's lower endpoint, applied hypothetically | 200 × 30 seconds = 6,000 seconds; 6,000 ÷ 60 = 100 minutes | **1 h 40 min**. This is arithmetic, not validation of the 30-second endpoint. |
| Script's upper endpoint, applied hypothetically | 200 × 120 seconds = 24,000 seconds; 24,000 ÷ 60 = 400 minutes | **6 h 40 min**. This is arithmetic, not validation of the two-minute endpoint. |
| One change between successive layers | 201 layers − 1 initial layer = 200 boundaries | **200 changes**, if each boundary changes color. Initial loading is distinct from changing between colors. |

The opening visual and companion use the correct 3 h 20 min value. “3 hours” in the title is coarse shorthand; the issue is losing the timing assumption, not rounding down from 3 h 20 min.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS / UNVERIFIABLE:** A one-minute average or the stated 30–120-second range for the intended equipment. Record the printer, AMS, firmware, slicer version, tube configuration, materials, purge settings, and several transitions. Time from the last model extrusion before the change to the first model extrusion afterward. Clearly state whether tower work is included.
- **HYPOTHESIS / UNVERIFIABLE:** That the illustrated print actually contains 200 changes. No model, project, or G-code was supplied. A real slice can establish the planned count; an animated counter cannot.
- **HYPOTHESIS / UNVERIFIABLE:** Exactly 3 h 20 min of additional elapsed time on a real print. Summing consistently timed change intervals tests change overhead. Comparing two whole prints alone may also include differences in travel, tower work, and model toolpaths, so it does not isolate swapping.
- **HYPOTHESIS / UNVERIFIABLE:** The actual time and waste saved by infill flushing. Compare the same project with the setting off and on, holding other settings constant. Sliced estimates test the software's prediction; matched real prints test elapsed time and discarded material. Neither one example nor a manufacturer tooltip establishes that savings are universally negligible.
- **HYPOTHESIS / UNVERIFIABLE:** The magnitude or direction of estimate drift. Repeated timed prints and corresponding estimates are needed. Total elapsed time alone cannot attribute an error specifically to color changes without separating startup, pauses, and other work.
- **INTERPRETATION, measurement requirement:** A fair filmed AMS/tool-changer comparison needs the same start and end events. Mechanical docking time alone is not the same measurement as stopping and resuming model extrusion. The supplied storyboard specifies no timing protocol and contains no actual footage to inspect.

These limits do not prevent using an explicitly labeled arithmetic illustration. They prevent presenting that illustration as a measured performance result.
