# Fact-check: P3C manual-loading Short

## 1. Overall verdict

The central claim is supported: the AMS 3P requires manual filament loading, and Bambu currently offers no accessory that automates it. Correct the unloading instruction, distinguish the mechanical tool swap from the full material change, and make the graphics explicitly about loading. The Short agrees with the supplied companion script, including its ten-topic promise; the five-minute figure is a reviewer report, not an independently reproduced benchmark.

Reviewed November 25, 2026. Scope: all narration and proposed visual text in script.md; companion.md was checked only for coverage and consistency. Setup headers were excluded. No printer, slicer, or experiment was run.

## 2. Findings ordered by severity

### 1. Include the printer's unload operation before telling viewers to pull

**Script:** “Unloading is by hand too. You pull about half a meter back out.”

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Original hands-on review published as a blog, rather than manufacturer instructions or a controlled study.

**Why:** CNC Kitchen describes the printer preparing the selected tool and cutting the filament before the user withdraws it. The Short omits that prerequisite. In an instructional sequence, “pull” alone could encourage someone to tug against filament still engaged in the mechanism. This is a handling concern, not evidence that injury or damage necessarily occurs.

**Replacement:** “Start unloading on screen. After the printer cuts the filament, pull about half a meter out when prompted.”

**Visual correction:** If unloading is illustrated, show the screen command and completed cut before the hand pulls. Do not illustrate pulling directly from an active tool.

**Source:** [CNC Kitchen, “Bambu Lab P3C Review: Half the Price, Almost as Good!”, November 24, 2026, manual-loading section](https://cnckitchen.com/blog/bambu-lab-p3c-review). The relevant passage was available in search-indexed text; direct page retrieval failed.

### 2. Six seconds describes the full material change, not just the mechanical swap

**Script:** “Bambu's new P3C swaps print heads in about six seconds.”  
**Visual:** “Tool rack swapping.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Manufacturer product documentation and manufacturer announcement, not independent performance verification.

**Why:** Bambu distinguishes a 3.4-second tool exchange from resuming printing with another material in as little as six seconds. Calling the rack exchange itself six seconds conflates the intervals. Companion.md's “SIX-SECOND SWAPS” section makes the distinction correctly, although its hook uses similar shorthand. The manufacturer also identifies the six-second result as dependent on material, settings, and task stage.

**Replacement:** “Bambu's new P3C can change materials in as little as six seconds.”

**Visual correction:** Show the transition from one material printing to the next printing. If timed, label it “Material change: as little as 6 s.” A rack-only timer should instead say “Tool exchange: 3.4 s, Bambu claim.”

**Sources:** [Bambu P3C product page, Swaptek section and footnote 1, Chinese](https://bambulab.cn/zh-cn/p3c); [Bambu's official launch announcement, November 24, 2026](https://forum.bambulab.com/t/bambu-lab-p3c-is-here-tool-changer-now-standard/263276). The latter is manufacturer-authored information hosted on a forum, not an ordinary user's forum report.

### 3. The graphics confuse initial loading with feeding during printing

**Script/visuals:** “There's no feed motor.” Red cross over “AUTO FEED”; comparison heading “Who feeds itself?”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence basis:** Manufacturer documentation plus the original CNC Kitchen hands-on blog report.

**Why:** In context, the missing motor refers to the AMS 3P loading mechanism. The printer still draws filament through its extruder after engagement and changes between loaded tools automatically. Broad “feeding” labels can imply that viewers must keep pushing filament while printing. The narration's reference to gears grabbing it partly resolves this, but the graphics should be equally precise.

**Replacement:** “There's no loading motor in the AMS.”

**Visual correction:** Replace “AUTO FEED” with “AUTO LOAD” and “Who feeds itself?” with “Automatic filament loading?” Keep the existing ticks and cross. A small “Once loaded, printing is automatic” caption is sufficient if room allows.

**Sources:** [Bambu P3C product page, tool-changing explanation and final automatic-loading note](https://bambulab.cn/zh-cn/p3c); [CNC Kitchen, manual-loading section](https://cnckitchen.com/blog/bambu-lab-p3c-review).

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL.**

## 3. Claims that check out

| Claim or visual | Label and result | Evidence and source |
|---|---|---|
| “Bambu's new P3C” and “new AMS 3P” | **OBSERVED FACT:** appropriate on the review date; both appear in the preceding day's launch announcement. | Manufacturer announcement: [Bambu, November 24, 2026](https://forum.bambulab.com/t/bambu-lab-p3c-is-here-tool-changer-now-standard/263276). |
| AMS 3P cannot load filament by itself; no loading motor in that unit | **OBSERVED FACT:** supported when scoped to initial loading. | Manufacturer documentation: [P3C product page](https://bambulab.cn/zh-cn/p3c). Original hands-on blog: [CNC Kitchen](https://cnckitchen.com/blog/bambu-lab-p3c-review). |
| Screen-initiated loading, manual tube feed, heating, then gear engagement | **OBSERVED FACT:** the broad workflow is supported. The precise early-push/wait/last-push division is not established by the retrieved evidence. | Original hands-on blog: [CNC Kitchen](https://cnckitchen.com/blog/bambu-lab-p3c-review). Follow actual screen prompts when producing the four-step graphic. |
| About half a meter withdrawn manually | **OBSERVED FACT:** supported as a reviewer's approximate observation after the unload operation. | Original hands-on blog: [CNC Kitchen](https://cnckitchen.com/blog/bambu-lab-p3c-review). See finding 1. |
| Original AMS automatically takes in filament | **OBSERVED FACT:** supported after the user inserts the tip. | Manufacturer component documentation: [AMS Feeding Funnel](https://bambu-lab-ca.myshopify.com/products/ams-feeding-funnel). |
| AMS Lite automatically takes in filament | **OBSERVED FACT:** supported after insertion. Official product styling is “AMS lite”; capitalization does not change the spoken name. | Manufacturer component documentation: [AMS lite Feeder Unit](https://bambu-lab-global.myshopify.com/en-sg/products/ams-lite-feeder-unit). |
| AMS 2 Pro automatically takes in filament | **OBSERVED FACT:** supported after engagement at the inlet. | Manufacturer manual, section 1.3: [H2D manual, AMS 2 Pro component description](https://csm.bblcdn.com/hub/4668d0ca43994ff3bff4b37f1a65c2e7.pdf), retrieved as indexed text. |
| CNC Kitchen reports five minutes for seven spools; matching clock caption | **OBSERVED FACT:** the attribution and numbers match the review. **INTERPRETATION:** operator involvement follows from the manual steps; continuous attendance for every second is not independently established. | Original hands-on blog: [CNC Kitchen](https://cnckitchen.com/blog/bambu-lab-p3c-review). Keep the attribution visible; this is not a universal duration. |
| No official add-on makes AMS 3P loading automatic | **OBSERVED FACT:** supported as a current availability statement, not a prediction about future products. | Manufacturer documentation: [P3C product page, final note](https://bambulab.cn/zh-cn/p3c). |
| Frequent changes between prints are a buying consideration | **INTERPRETATION:** reasonable advice from the manual workflow, not a measurable universal buying verdict. | Same documented workflow above. No additional hedge needed. |
| “All ten things I'd check are in the full video” | **OBSERVED FACT:** companion.md contains ten numbered topics. Its item 3 covers manual loading, half-meter withdrawal, the attributed five-minute figure, and the lack of an official add-on. | Supplied local companion.md only. No web search for the companion was performed. |

**Visual and internal consistency:** The four loading pills fit the narrated four-part sequence, subject to checking the actual prompts. The seven-spool clock matches the attributed narration; it does not claim that every bundle includes seven tools. The closing channel prompt and like/share/subscribe graphics match the narration and add no technical claims. There are no angles, competing reference frames, or temperature values in the Short, so Fahrenheit-first formatting requires no change. No unsupported “always,” “never,” “most,” or similar universal needs a separate finding.

**Evidence limits:** CNC Kitchen is an original firsthand account, but remains a review blog rather than a controlled study. Search also surfaced ordinary forum reports of revised loading workflows; these are weaker evidence and were not used to declare the quoted review timing obsolete. The English P3C page and several wiki/PDF fetches were inaccessible; the accessible manufacturer Chinese product page and explicitly identified indexed passages were used instead. No source code or scientific study was needed for these product-operation claims.

## 4. Calculations rechecked

The Short contains estimates and counts, not a derived calculation. These independent checks confirm their units and prevent misleading graphics:

| Check | Label and arithmetic | Meaning |
|---|---|---|
| Half a meter | **CALCULATION:** 0.5 × 100 = 50 cm; 0.5 × 1,000 = 500 mm. | Equivalent lengths only. This does not establish the actual withdrawal distance on a printer. |
| Five-minute clock | **CALCULATION:** 5 × 60 = 300 seconds. | Consistent with “≈ 5 min.” |
| Average across seven spools | **CALCULATION:** 300 ÷ 7 ≈ 42.9 seconds per spool. | An implied average, not a measured time for each spool; do not add it as a benchmark. |
| Two timing intervals | **CALCULATION:** 6 − 3.4 = 2.6 seconds. | Arithmetic difference only. The figures do not establish a separately measured 2.6-second operation. |
| Ten companion topics | **CALCULATION:** 10 − 1 + 1 = 10 numbered sections. | Matches the Short's promise. |

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE here; OBSERVED FACT would require a recorded test:** whether this production firmware presents exactly the narrated push/wait/push sequence. Record the screen and hands together, and follow its prompts. The proposed animation illustrates a workflow; it cannot validate it.
- **UNVERIFIABLE here; OBSERVED FACT would require measurement:** actual time to replace seven spools, total active handling time, and whether continuous attendance is necessary. Record firmware, starting tool temperatures, and whether timing includes unloading, loading, and purging. A five-minute animated clock proves none of those.
- **UNVERIFIABLE here; OBSERVED FACT would require measurement:** actual filament withdrawal distance for each path and actual material-change time. Measure withdrawn filament directly; time from the last printing movement with one material to the first with the next. A rack-only clip measures a different interval.
- **UNVERIFIABLE from these files:** final footage accuracy and the existence or placement of the published full-video link. The supplied companion confirms content coverage, but no rendered Short or channel page was supplied or checked.

No safety issue beyond the omitted unload prerequisite was identified in the supplied narration and visual directions. No additional missing fact was confirmed that must be added to this short-format explanation.
