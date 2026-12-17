# Fact-check: P3C shelf-space Short

## 1. Overall verdict

The Short's core specifications and rounded conversions check out against manufacturer documentation, and its full-video promise matches companion.md. Three SHOULD FIX findings concern an unsupported spool-fit generalization, unloaded versus working weight, and incomplete installation guidance in the graphics. No MUST FIX or OPTIONAL findings were identified; the Short contains no temperatures, and no contradiction with the companion was found.

Reviewed November 25, 2026. Scope: every narration claim and visual direction in script.md; companion.md was read only for coverage and consistency, without researching or independently fact-checking its other claims. Setup headers were excluded. Manufacturer documentation establishes published specifications, not independently measured performance. Some direct Bambu pages were inaccessible to the browser tool; the official Chinese FAQ and specifications were available through web-search indexing. The P2S PDF was opened successfully; the AMS 3P PDF was available through indexed text. No printer, slicer, or physical experiment was run.

## 2. Findings ordered by severity

### 1. Distinguish unloaded equipment weight from shelf load

**Script:** “The printer and AMS together weigh about twenty-six and a half kilos, around fifty-eight pounds.” Visual: “26.5 kg / ≈ 58 lb”.

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; CALCULATION; INTERPRETATION.**  
**Evidence type:** Manufacturer documentation, plus arithmetic and its application to shelf selection.

**Why:** Bambu lists 26.5 kg as net equipment weight including AMS 3P. The number is correct, but a shelf-buying guide should distinguish it from the loaded system. Seven kilograms of filament would bring it to 33.5 kg before adding the empty spool bodies and accessories. That example is conditional, not a measured operating weight or a recommended shelf rating. The visual currently leaves this distinction unstated.

**Replacement narration:** “The printer and AMS weigh twenty-six and a half kilos before adding spools, around fifty-eight pounds.”

**Replacement visual:** “26.5 kg / ≈ 58 lb unloaded” and “Check shelf capacity with filament and accessories added.”

**Sources:** [Bambu P3C specifications, physical dimensions and AMS capacity](https://bambulab.cn/zh-cn/p3c/specs); [NIST conversion tables](https://nvlpubs.nist.gov/nistpubs/hb/2026/NIST.HB.44-2026.pdf).

### 2. Make the shelf graphic an installation-space check

**Script sections:** HOOK and HEIGHT. “Before you buy a Bambu P3C, measure the space above your printer shelf.” Visual: printer under a shelf, tape measure, “WILL IT FIT?”, then a dashed line to “≈ 4 ft / 1.21 m recommended”.

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION.**  
**Evidence type:** Manufacturer installation documentation; interpretation of the proposed demonstration.

**Why:** Height alone cannot establish overall installation suitability. Bambu specifies clearance for front access, side maintenance, rear ventilation and the power cable, as well as lid opening. A narrow alcove could pass the proposed height check while obstructing those functions. The height arrows also need a shared baseline at the supporting surface; four feet is total available height, not additional clearance above the closed AMS. No incorrect arrow is assumed to exist yet, because only the visual directions were supplied.

**Replacement narration:** “Before you buy a Bambu P3C, check your shelf space, including room above it.”

**Replacement visual:** Keep the current height labels, measured upward from the supporting surface. Add a separate clearance card: “Recommended clear space: 513 × 960 × 1,212 mm, W × D × H.” Show the rear gap and an opening door. Label this operating space, not the minimum shelf-board dimensions.

This can be handled visually without lengthening the narration. The companion already gives the full clearance dimensions, so the addition improves consistency with its detail.

**Source:** [Bambu P3C FAQ, questions 1–2](https://bambulab.cn/zh-cn/p3c/faq).

### 3. Replace “most” with an actionable spool-size check

**Script:** “And the AMS 3P only takes spools just under eight inches across and fifty to sixty-eight millimeters wide. Most standard one kilo spools fit. Bigger ones go on an external holder.”

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION.**  
**Status:** “Most standard one kilo spools fit” is **UNVERIFIABLE** from the evidence found.  
**Evidence type:** Manufacturer specifications; no representative compatibility study or market survey found.

**Why:** The documented diameter range is 197–202 mm, not simply any diameter below eight inches. The on-screen card correctly supplies that range, so “just under eight inches” is acceptable conversational rounding when paired with it. However, neither those dimensions nor a spool's one-kilogram filament capacity establishes that most products fit. The companion retains the generalization but also explicitly tells viewers to check dimensions because weight alone is insufficient; the Short drops that useful qualification.

**Replacement narration:** Keep the first sentence and its exact dimension card. Replace the final two sentences with: “Check your spool's dimensions against these limits. Oversized spools need a suitable external holder.”

**Visual:** Retain “197–202 mm across · 50–68 mm wide”. Prefer “diameter” to “across” if space permits. Do not imply that every smaller spool is compatible.

External feeding is documented. Compatibility of a particular oversized spool with a particular holder remains a separate physical question; this wording does not promise unlimited spool sizes.

**Sources:** [AMS 3P manufacturer specification sheet hosted by 3Dmensionals](https://www.3dmensionals.de/web/content/2736817?download=true), documentation on a reseller host; [Bambu P3C specifications, external-spool support](https://bambulab.cn/zh-cn/p3c/specs). Neither source substantiates the population claim “most”.

## 3. Claims that check out

| Script claim or visual | Label and evidence type | Result and source |
|---|---|---|
| Product names “Bambu P3C”, “P2S”, “AMS 3P”; the AMS is above the printer | OBSERVED FACT, manufacturer documentation | Names and assembled configuration match the [P3C FAQ](https://bambulab.cn/zh-cn/p3c/faq) and [P2S spec sheet](https://c.cdnmp.net/828809388/content/Info/BambuLab/printers/bambulab-p2s-spec-sheet.pdf). |
| Same print area, 256 mm across, four millimeters taller | OBSERVED FACT, manufacturer documentation; CALCULATION | P3C: 256 × 256 × 260 mm; P2S: 256 × 256 × 256 mm. “Area” correctly refers to the XY footprint, not equal build volume. [P3C specifications](https://bambulab.cn/zh-cn/p3c/specs), [P2S specifications](https://c.cdnmp.net/828809388/content/Info/BambuLab/printers/bambulab-p2s-spec-sheet.pdf). |
| Approximately 94 cm / 37 in assembled height | OBSERVED FACT, manufacturer documentation; CALCULATION | Published assembled height is 935 mm. Both rounded values are sound. [Bambu FAQ](https://bambulab.cn/zh-cn/p3c/faq). |
| About four feet of height to open the lid and access spools; graphic ≈ 1.21 m | OBSERVED FACT, manufacturer documentation; CALCULATION | Recommended height is 1,212 mm, including 277 mm above the closed assembly for its lid. Rounding is acceptable; use a common baseline. [Bambu FAQ](https://bambulab.cn/zh-cn/p3c/faq). |
| 26.5 kg / approximately 58 lb | OBSERVED FACT, manufacturer documentation; CALCULATION | Correct net equipment mass and conversion, subject to finding 1. [Bambu specifications](https://bambulab.cn/zh-cn/p3c/specs). |
| Spool graphic: 197–202 mm diameter, 50–68 mm width; external feeding option | OBSERVED FACT, manufacturer documentation | Published limits match the card; external feeding is supported. [AMS 3P specification sheet](https://www.3dmensionals.de/web/content/2736817?download=true), [Bambu specifications](https://bambulab.cn/zh-cn/p3c/specs). |
| “That's one of ten things ... The rest are in the full video”; “10 things: full video on the channel” | OBSERVED FACT, supplied local document | companion.md contains ten numbered topics. Topic 7 covers build size, headroom, weight and spool dimensions, including all the Short's figures. No external URL is applicable; the published upload itself was not searched. |

**INTERPRETATION, script inspection:** The hook is advice, and “WILL IT FIT?” is a question rather than a factual guarantee. The closing “Like, share and subscribe” and matching visual contain no checkable factual assertion. No temperatures, angles, settings, menus or named people occur in the Short. Its rounded graphics agree with its narration; the findings above concern qualification and scope, not numerical contradictions. No other safety instruction or unsupported universal was identified.

## 4. Calculations rechecked

**CALCULATION.** Arithmetic was independently recomputed. Exact conversion factors are 25.4 mm per inch, 304.8 mm per foot, and 0.45359237 kg per pound, from [NIST Handbook 44, measurement tables](https://nvlpubs.nist.gov/nistpubs/hb/2026/NIST.HB.44-2026.pdf).

| Check | Arithmetic | Assessment |
|---|---|---|
| Build-height difference | 260 − 256 = **4 mm** | Correct. Both XY dimensions remain 256 mm. |
| Stacked height in centimeters | 935 ÷ 10 = **93.5 cm**, rounding to **94 cm** | Correct. |
| Stacked height in inches | 935 ÷ 25.4 = **36.811 in**, rounding to **37 in** | Correct. Convert from the unrounded manufacturer figure. |
| Recommended height in meters | 1,212 ÷ 1,000 = **1.212 m**, approximately **1.21 m** | Correct as a rounded label. Preserve 1,212 mm on the exact clearance card. |
| Recommended height in feet | 1,212 ÷ 304.8 = **3.976 ft** | “About four feet” is correct. Exactly four feet is 4 × 304.8 = **1,219.2 mm**, slightly more space. |
| Lid headroom | 1,212 − 935 = **277 mm**; 277 ÷ 25.4 = **10.906 in** | Additional headroom is about eleven inches, not four feet. |
| Equipment mass | 26.5 ÷ 0.45359237 = **58.422 lb** | “Around fifty-eight pounds” is correct. |
| Spool diameter | 197 ÷ 25.4 = **7.756 in**; 202 ÷ 25.4 = **7.953 in** | Both ends are just below eight inches. Eight inches equals **203.2 mm**, outside the published range. |
| Spool width | 50 ÷ 25.4 = **1.969 in**; 68 ÷ 25.4 = **2.677 in** | The script's millimeter range is correct; no conversion is needed in the narration. |
| Conditional loaded-weight example | 26.5 + (7 × 1) = **33.5 kg**; 33.5 ÷ 0.45359237 = **73.855 lb** | Before spool bodies and accessories; not a measured total or a shelf rating. |

**OBSERVED FACT, local document inspection:** The companion's numbered sections run from 1 through 10. The Short summarizes section 7; ten topics minus that one leaves nine others. Extra unnumbered sections do not invalidate the “ten things” description.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION; UNVERIFIABLE for a specific installation:** A tape measure can establish available dimensions. It cannot establish shelf strength, secure mounting, vibration behavior, or convenient access. Check the shelf's documented capacity and installation, and demonstrate actual lid, door and service access if presenting a particular setup as suitable.
- **INTERPRETATION; UNVERIFIABLE for a particular spool/holder combination:** Published dimensions are a screening rule. Physical loading and feeding would be needed to demonstrate that the featured spool rotates and feeds properly, or that an oversized spool works with the chosen external holder. One successful example would not verify “most standard one kilo spools”.
- **OBSERVED FACT versus measurement:** The equipment height and net weight were verified as published specifications. Neither was independently measured here, and the actual loaded weight depends on what is installed.
- **INTERPRETATION; visual-production limitation:** Only visual directions were supplied. The final graphics must be checked for arrow endpoints, readable units, unobstructed clearances and consistency with the revised labels. No real shelf-fit demonstration or finished video was inspected.

No additional empirical hypothesis is needed to support the Short's documented specification claims.
