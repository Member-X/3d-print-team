# Fact-check: Bambu Lab P3C

## 1. Overall verdict

The launch, basic architecture, main bundle prices and most numerical specifications are supported by Bambu's published material. Publication needs corrections to the TPU slot diagram, PPS compatibility and the waste comparison, plus narrower wording around loading, pricing and several reviewer observations. This is a source-based review dated November 25, 2026, not an independent printer, slicer or laboratory test.

Scope: all [NARRATION] passages and the written [VISUAL] directions were reviewed; setup headers were excluded. Claims about personal preferences and the closing engagement requests are opinions or requests, not factual assertions. Some official English pages and stores could not be fetched; their inaccessible contents are not treated as inspected evidence. Where necessary, the report uses search-indexed official Chinese documentation, translated here, and explicitly identified original reviews. No source code was inspected. Reviewer blogs are firsthand reports of their authors' tests, weaker than controlled studies or reproducible measurement records; their existence does not independently validate performance. Manufacturer announcements hosted on its forum are distinguished from ordinary forum comments.

## 2. Findings, ordered by severity

### 1. The TPU graphic selects a slot without a bypass

**MUST FIX · OBSERVED FACT · Documentation.**

**Script:** 7:25: “One of the two empty slots can take an optional two point eight five millimeter TPU tool”; visual: “Tool slot 6 lights up.”

**Why:** Bambu's FAQ identifies bypass positions 1, 3, 4, 5 and 7; positions 2 and 6 lack them. The soft-TPU claim also needs its optional 2.85 mm tool and filament qualification before viewers mistake it for the standard five-tool configuration. “Two point eight five millimeter” describes filament diameter, not nozzle diameter.

**Replacement:** “For those very soft filaments, you'll need the optional tool for two point eight five millimeter TPU, using a supported bypass port.”

**Visual:** Highlight position 7, not 6. Label “Optional tool: 2.85 mm filament, 0.4 mm nozzle.” Put that qualification beside both hardness markers.

**Source:** [Bambu P3C FAQ, questions 7–12](https://bambulab.cn/zh-cn/p3c/faq).

### 2. PPS support and the blanket material approvals are misleading

**MUST FIX · OBSERVED FACT + INTERPRETATION · Documentation.**

**Script:** 6:25: “That's fine for ABS, ASA, nylon and polycarbonate”; “Bambu's spec sheet also lists high temperature filaments like PPA and PPS”; “carbon fiber and glass filled filaments are fine on all five tools.” Visual: green “ABS, ASA, PA, PC, CF/GF,” amber “PPA, PPS: listed, but check reviews”; verdict visual: “need engineering filaments.”

**Why:** The inspected official P3C specification lists PPA, but not PPS. Bambu's own PPS-CF requires a nozzle at 590–644°F (310–340°C), above this printer's limit. Hardened nozzles address abrasion, not every polymer's temperature, drying, feed-path or nozzle-size requirements. CF/GF describes reinforcement, not a separate compatible polymer category. Conversely, excluding all “engineering filaments” in the verdict contradicts the supported ABS/ASA/PA/PC discussion.

**Replacement:** “It supports suitable ABS, ASA, nylon and polycarbonate grades. Check the exact filament's requirements. PPA is listed, but Bambu's PPS-CF needs a hotter nozzle.”

For the reinforced-material sentence: “All five nozzles resist abrasive wear, but filled filaments still need compatible temperatures, nozzle sizes and feeding paths.”

**Visual:** Replace the universal green approval with “Supported grades: check filament requirements.” Separate “PPA: grade-dependent” from “Bambu PPS-CF: exceeds nozzle limit.” Change the verdict label to “Need higher-temperature materials.”

**Sources:** [Bambu P3C specifications, supported materials](https://bambulab.cn/zh-cn/p3c/specs); [Bambu PPS-CF printing requirements](https://bambulab.cn/zh-cn/filament/pps-cf); [Bambu filament comparison guide](https://bambulab.cn/zh-cn/filament/guide).

### 3. The waste graphic compares different denominators

**MUST FIX · INTERPRETATION + CALCULATION · Original reviewer reports, not a controlled comparison.**

**Script:** 4:45: “For comparison, Fabbaloo printed an eleven gram model on a P2S ... a hundred and sixteen grams of waste.” Visual: two piles contrasting that job with “≈ 50 g per 1,000 swaps.”

**Why:** One figure describes an entire unrelated print; the other extrapolates priming per change. The script supplies no matching model, change count, filament, settings or accounting for startup purge and tower structure. Neither figure is disproved, but their juxtaposition cannot measure the P3C's percentage savings. A tower is not necessarily “small” across jobs.

**Replacement:** “CNC Kitchen estimated about fifty grams of priming for a thousand changes. Fabbaloo's P2S example used a different print, so these aren't directly comparable.”

**Visual:** Use separate example cards, not comparative piles or proportional bars. Label the P3C number “Priming estimate, not total job waste” and the P2S card “Different model and settings.” Keep the qualitative explanation that dedicated nozzles avoid shared-nozzle color clearing.

**Sources:** [CNC Kitchen, prime-tower section](https://www.cnckitchen.com/blog/bambu-lab-p3c-review); [Fabbaloo, P2S operations test](https://www.fabbaloo.com/news/hands-on-with-the-bambu-lab-p2s-combo-part-3).

### 4. “Every spool, every time” and “your old AMS” need a defined scope

**SHOULD FIX · OBSERVED FACT + INTERPRETATION · Manufacturer documentation and retailer documentation reproduction.**

**Script:** Hook: “Every spool, every time.” 2:25: “On the P3C, you push it.” 8:05: “If you already own an AMS, you can connect up to four of them, for up to twenty-two spools in total.”

**Why:** Hand loading describes the integrated AMS 3P, not the external motorized-AMS path described later. Loaded spools do not need reloading for every print. The expansion claim needs the supported AMS models, a separately purchased P3C buffer, and seven installed tools for the maximum. The stock configuration reaches 20, not 22. An AMS HT has one spool position, so four arbitrary supported AMS devices do not necessarily provide 16 positions. The earlier mention of AMS lite and AMS 3H must not imply those are compatible external add-ons.

**Replacement, hook:** “Then you load the built-in AMS 3P by hand, whenever you replace its spools.”

**Replacement, fact ten:** “A separate buffer connects compatible AMS units to tool one. Four four-spool units give twenty-two materials with seven tools, or twenty with five.”

**Visual:** Name “Original AMS / AMS 2 Pro / AMS HT.” Add “P3C buffer sold separately; 22 requires seven tools and sixteen external spool positions.” Show six direct-fed positions plus tool one's external sources, not seven plus sixteen. The red T1 / green T2–T7 routing is otherwise correct.

**Sources:** [Bambu P3C FAQ, question 13](https://bambulab.cn/zh-cn/p3c/faq); [Bambu launch announcement, external AMS paragraph](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/); [3DMart's reproduced connection instructions](https://3dmart.com.tw/en/collections/bambu-lab-3d-printer/products/bambu-lab-p3c-3d-printer-full) (retailer evidence, weaker than directly accessible manufacturer instructions).

### 5. “Less than half” applies to the five-tool entry package

**SHOULD FIX · CALCULATION + INTERPRETATION · Manufacturer pricing announcement.**

**Script:** Hook couples seven heads with “less than half”; 1:35 and 9:45 repeat the price claim without a configuration qualifier.

**Why:** $1,149 is below half of $2,499, but $1,269 and $1,299 are above half. The entry-price comparison is valid; the seven-tool implication is not. Do not imply the included hardware is equivalent.

**Replacement:** “The five-tool starter package costs less than half as much as the H3C. Filling all seven slots takes it just over half.”

**Visual:** Mark the $1,149 bar “Five tools included.” Mark the other relevant packages “Seven tools.” Show five occupied docks and two empty ones when discussing the entry package.

**Source:** [Bambu P3C bundle prices](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/). Arithmetic appears in section 4.

### 6. The five tools are not supplied loaded with CMYKW

**SHOULD FIX · OBSERVED FACT + INTERPRETATION · Manufacturer announcement and original review.**

**Script:** 0:45: “set up as cyan, magenta, yellow, black and white.” Later: “The basic combo doesn't come with any filament.”

**Why:** This sounds like a supplied color assignment or preloaded filament. The tools can hold the buyer's chosen materials. Bambu's promoted mixing workflow uses its PLA Palette formulation; just owning five nozzles does not establish identical color results with arbitrary filament.

**Replacement:** “You can load cyan, magenta, yellow, black and white. Bambu's PLA Palette filaments create extra shades through layering, not mixing inside the nozzle.”

**Visual:** Label swatches “Example: separately purchased PLA Palette.” Animate distinct thin layers rather than five pigments melting into orange. The stated preference for side surfaces is supported by the review below.

**Sources:** [Bambu's PLA Palette announcement](https://forum.bambulab.com/t/pla-palette-cmykw-five-colors-go-in-any-color-comes-out/262081) (manufacturer post on a forum, not a user report); [FauxHammer's firsthand color-mixing results](https://www.fauxhammer.com/fr/reviews/3d-printers/bambu-lab-p3c-review-brilliant-colour-printing-infuriating-missing-convenience/).

### 7. Desiccant and active drying are not interchangeable purchase advice

**SHOULD FIX · INTERPRETATION · Manufacturer documentation.**

**Script:** 3:20: “plan on a separate dryer or a good supply of desiccant”; “The AMS 2 Pro that comes with a P2S dries four.”

**Why:** Dry storage helps prevent moisture uptake; it is not equivalent to following the drying cycle for already damp PETG or TPU. Also, the AMS belongs to the P2S Combo package, not every P2S purchase. Four drying positions do not mean every polymer can be thoroughly dried at that dryer's maximum temperature.

**Replacement:** “PETG and TPU absorb moisture. Dry damp filament as its maker recommends, then keep it sealed with desiccant. The P2S Combo's dryer holds four spools.”

**Visual:** Retain the four-versus-two capacity comparison, but do not imply identical drying temperatures or universal material suitability.

**Sources:** [Bambu filament drying requirements](https://bambulab.cn/zh-cn/filament/guide); [Bambu AMS HT manual, desiccant maintenance](https://cdn1.bambulab.com/documentation/h2d/en/AMS_HT_20250109.pdf); [AMS 2 Pro specification and drying limitations](https://store.bblcdn.com/s3/default/02bc9c24b207476a9608a314b8039509/AMS_2_Pro-EN.pdf); [Bambu X2D manual, four-spool AMS 2 Pro capacity](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf).

### 8. Dryer announcement is not verified shipping availability

**SHOULD FIX · OBSERVED FACT; current fulfillment UNVERIFIABLE · Original review and manufacturer announcement.**

**Script:** 3:20: “Bambu sells a dryer module for about a hundred and sixty dollars.”

**Why:** Launch coverage describes the module in future tense; the $159.90 announced price is supported. A live checkout or shipping date was not accessible, so immediate availability cannot be confirmed.

**Replacement:** “An optional two-spool dryer is announced at about a hundred and sixty dollars. Check its shipping date before relying on it.”

**Visual:** Add “Optional; check availability” to the two orange spool icons.

**Sources:** [Tom's Hardware, dryer paragraph](https://www.tomshardware.com/3d-printing/bambu-lab-p3c-review); [Bambu launch announcement](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/).

### 9. Six seconds is conditional, and “reviewers” is not substantiated

**SHOULD FIX · OBSERVED FACT + INTERPRETATION · Manufacturer test claim and original reviewer report.**

**Script:** 4:00: “printing starts again within six”; “The reviewers I read measured six to seven seconds, so that claim holds up.”

**Why:** Bambu qualifies its fastest result by material, slicing settings and job stage. A reported six-to-seven-second result is not proof of a six-second upper bound. Only CNC Kitchen's explicit measurement was verified here, not the narrator's unspecified plural set.

**Replacement:** “Bambu quotes three point four seconds for the mechanical swap, and as little as six before printing resumes. CNC Kitchen reported six to seven.”

**Visual:** Label “Bambu: as little as 6 s” and “CNC Kitchen: about 6–7 s.” Keep the separate mechanical-swap timing and preheating timeline.

**Sources:** [Bambu product page, footnote 1](https://bambulab.cn/zh-cn/p3c); [Bambu's official launch forum post](https://forum.bambulab.com/t/bambu-lab-p3c-is-here-tool-changer-now-standard/263276); [CNC Kitchen review](https://www.cnckitchen.com/blog/bambu-lab-p3c-review).

### 10. RFID starting weight is not a measurement of current contents

**SHOULD FIX · OBSERVED FACT + INTERPRETATION · Documentation.**

**Script:** 8:45: “RFID tags tell the AMS 3P what's loaded, including how much is on the spool. With other brands you type that in yourself.”

**Why:** The official footnote specifies initial weight. That does not establish an accurate reading of the material actually remaining in a partially used or refilled spool. Keep identification separate from any usage estimate.

**Replacement:** “Bambu RFID tags identify the filament and its starting weight. For other brands, you enter the details yourself.”

**Visual:** “RFID: material, color, starting weight.” Do not animate an exact live weight measurement.

**Source:** [Bambu AMS 3P specifications, footnote 2](https://bambulab.cn/zh-cn/p3c/specs).

### 11. “Wi-Fi six only” sounds like a router-generation restriction

**SHOULD FIX · OBSERVED FACT · Documentation.**

**Script:** 8:45: “It connects over Wi-Fi six only.”

**Why:** The specifications list older Wi-Fi protocols too. The intended restriction is the absence of Ethernet, not a requirement to own a Wi-Fi 6 router.

**Replacement:** “It has Wi-Fi 6 but no Ethernet port. Older compatible Wi-Fi networks work too.”

**Visual:** The existing “Wi-Fi 6, no Ethernet; LAN mode + USB OK” card is clearer than the narration and can remain.

**Source:** [Bambu P3C Wi-Fi protocol list](https://bambulab.cn/zh-cn/p3c/specs).

### 12. One temperature violates Fahrenheit-first presentation

**SHOULD FIX · CALCULATION.**

**Script:** 6:25: “its nozzles go to three fifty Celsius.”

**Why:** The H3C maximum is supported, but Fahrenheit is missing. Every other spoken temperature pair and written thermometer pair uses the requested order correctly.

**Replacement:** “Its nozzles reach six hundred and sixty-two Fahrenheit, or three hundred and fifty Celsius.”

**Visual:** If shown, use “662°F / 350°C.”

**Source:** [Bambu H3C technical specifications in its launch announcement](https://blog.bambulab.com/tool-changer-game-changer-bambu-lab-presents-h3c-the-defining-new-generation-of-3d-printers/). Calculation: 350 × 9 ÷ 5 + 32 = 662.

### 13. Setup time is not time to a running print

**SHOULD FIX · OBSERVED FACT + INTERPRETATION · Original reviewer report.**

**Script:** 8:45: “unboxed and running in under twenty minutes, then ... about forty-five minutes calibrating itself.”

**Why:** The source describes assembly and readiness to turn on, followed by calibration. “Running” can falsely promise a first print within twenty minutes. The visual already separates the stages correctly.

**Replacement:** “CNC Kitchen assembled it in about twenty minutes. Automatic calibration then took roughly another forty-five, before printing.”

**Visual:** “Assembly ≈ 20 min + calibration ≈ 45 min; one review.”

**Source:** [CNC Kitchen, unboxing and setup](https://www.cnckitchen.com/blog/bambu-lab-p3c-review).

### 14. The extra-tool price mixes regular and launch pricing

**SHOULD FIX · OBSERVED FACT; exact live price UNVERIFIABLE · Original review and manufacturer bundle pricing.**

**Script:** 1:35: “A single extra tool is about ninety-nine dollars.” Visual: “+1 tool ≈ $99,” under “US launch prices.”

**Why:** Launch reporting distinguishes a roughly $100 regular price from a roughly $60 promotion. The script's label treats all figures as launch prices, and its own two-tool bundle premium is only $120. Exact standalone checkout pricing was unavailable; do not silently substitute a sale price as a verified current offer.

**Replacement:** “Extra tools are about a hundred dollars at regular price, with launch discounts. Check the current price and tool type.”

**Visual:** “Extra PrintTool: ≈ $100 regular price; launch offers vary.” Add “US prices before tax; UK price includes tax” to the price card.

**Sources:** [CNC Kitchen, tool-pricing paragraph](https://www.cnckitchen.com/blog/bambu-lab-p3c-review); [Bambu bundle prices and tax treatment](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/).

### 15. Reviewer agreement does not establish the three-to-seven-color cutoff

**SHOULD FIX · INTERPRETATION; claimed unanimity UNVERIFIABLE · Original reviews.**

**Script:** 0:20: “Reviewers agree”; 9:45: “If you regularly print in three to seven colors ... The reviewers I read all landed there.”

**Why:** The narrator's reading list is absent. CNC Kitchen's buying recommendation emphasizes five to seven materials and names cheaper alternatives; that is not the same as a universal three-color threshold or a collective P2S recommendation. The purchasing judgment can stand as the channel's opinion.

**Replacement:** “My take: it's most appealing for frequent multicolor work or soft TPU. Whether it's worth the extra money depends on your prints.”

Replace the early reviewer teaser with: “By the end, I'll explain when those features justify the price, and when a cheaper printer makes more sense.”

**Visual:** Change “Buy it” to “Consider it” if presenting the table as general buying guidance. The P2S alternative remains reasonable, not mandatory.

**Sources:** [CNC Kitchen verdict](https://www.cnckitchen.com/blog/bambu-lab-p3c-review); [Tom's Hardware verdict](https://www.tomshardware.com/3d-printing/bambu-lab-p3c-review).

### 16. Add a brief ventilation qualification beside filtration

**SHOULD FIX · OBSERVED FACT + INTERPRETATION · NIOSH guidance and an original exposure study.**

**Script:** 6:25: engineering-material recommendations followed by “There's a built-in filter too” and the E1 purifier.

**Why:** The hardware claim is supported, but this sequence can imply that filtration alone establishes safe indoor operation. NIOSH recommends ventilation and source controls; studies show effectiveness depends on the configuration. These are not measurements of the P3C or E1, and no safe-room-air conclusion follows from a filter label or absence of smell.

**Replacement/addition:** “The filters help control emissions. Use a well-ventilated space and follow the filament maker's safety guidance, especially for ABS and ASA.”

**Visual:** Add “Filtration plus suitable ventilation.” Do not depict all emissions disappearing or show an unqualified safe-air badge.

**Sources:** [NIOSH guidance for home and workplace users](https://archive.cdc.gov/www_cdc_gov/niosh/newsroom/feature/2022print3D.html); [Original workplace emissions and exposure study](https://stacks.cdc.gov/view/cdc/213783).

### 17. Two power figures do not establish a normal operating range

**SHOULD FIX · INTERPRETATION · Manufacturer specification and reviewer measurement.**

**Script:** 8:45: “Either way, it's in the same range as other enclosed printers.” Visual: “≈ 140–210 W printing PLA.”

**Why:** The comparison population and matched conditions are unspecified, so “same range” is UNVERIFIABLE. Two differently obtained values are not a minimum-to-maximum envelope, nor the printer's electrical rating. This distinction matters if a viewer plans power capacity from the card.

**Replacement:** “Bambu lists about two hundred and ten watts for steady PLA printing. CNC Kitchen measured about a hundred and forty in its test.”

**Visual:** Two separately attributed figures, not a range. Add “Printing figures, not peak power.”

**Sources:** [Bambu steady-state power specification](https://bambulab.cn/zh-cn/p3c/specs); [CNC Kitchen power measurements](https://www.cnckitchen.com/blog/bambu-lab-p3c-review).

### 18. Spool fit depends on width as well as diameter

**OPTIONAL · OBSERVED FACT + INTERPRETATION · Documentation.**

**Script:** 5:35: “seven point eight to eight inches across ... normal one kilo spools.” Visual: a 1 kg spool fits and a 2 kg spool bounces off.

**Why:** The diameter rounding is sound, but weight is not a dimensional specification. An unusually wide 1 kg spool can fail the fit check; depicting mass as the acceptance criterion is misleading.

**Replacement:** “Check spool dimensions: roughly eight inches across, and fifty to sixty-eight millimeters wide. Weight alone doesn't tell you whether it'll fit.”

**Visual:** “197–202 mm diameter; 50–68 mm width.” Label the rejected example “Oversize spool,” not simply “2 kg.”

**Source:** [Bambu AMS 3P spool specifications](https://bambulab.cn/zh-cn/p3c/specs).

### 19. Headroom alone is not the whole installation envelope

**OPTIONAL · OBSERVED FACT · Documentation.**

**Script:** 5:35 and visual: height clearance only.

**Why:** The stated height is correct. For the shelf illustration, Bambu also specifies front, rear and side access; a shelf can clear the lid while still obstructing access or airflow.

**Replacement/addition:** “Leave room around it too, for the door, side panels, cables and ventilation.”

**Visual:** Add the complete recommended envelope, “513 × 960 × 1,212 mm, width × depth × height,” rather than showing height as the only fit test.

**Source:** [Bambu P3C FAQ, question 2](https://bambulab.cn/zh-cn/p3c/faq).

### 20. More space does not establish prime-tower stability

**OPTIONAL · INTERPRETATION · Original reviewer report.**

**Script:** 4:45: “Their tower also got knocked over once and ruined a print. So keep it on and leave it enough room.”

**Why:** Adequate placement is sensible, but the reported failure does not show insufficient space was its cause or that more space would prevent it. Keep the recommendation without implying a diagnosed remedy.

**Replacement:** “Keep the tower enabled to start with, and check its placement and adhesion, especially on tall prints.”

**Visual:** Show the failure as “One reviewer's failed print,” not a prediction or proof of a particular cause.

**Source:** [CNC Kitchen, prime-tower failure](https://www.cnckitchen.com/blog/bambu-lab-p3c-review).

### 21. Name the single-nozzle comparison explicitly

**OPTIONAL · INTERPRETATION · Manufacturer system description.**

**Script:** 0:45: “On a normal multicolor printer, every color change pushes the old color out of the same nozzle.”

**Why:** “Normal multicolor printer” is not a technical category. The explanation fits a shared-nozzle filament changer, but not every multicolor architecture. The visual already shows the intended category correctly.

**Replacement:** “On a single-nozzle filament changer, each new color has to clear the previous color from that nozzle.”

**Source:** [Bambu's dedicated-path versus shared-nozzle explanation](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/).

## 3. Claims that check out

All rows are **OBSERVED FACT**, meaning supported by the named source, not independently reproduced here. Qualifications in the findings still apply.

| Script section | Supported claim | Evidence and URL |
|---|---|---|
| Hook; 0:20; 0:45 | November 24, 2026 launch; seven positions, five supplied PrintTools | [Manufacturer press release](https://www.prnewswire.com/news-releases/tool-changer-now-standard-bambu-lab-launches-the-p3c--make-true-multimaterial-3d-printing-accessible-to-all-creators-302949483.html) |
| 0:45; 4:00 | Separate hotends, heaters and filament paths; shared carrying head; advance heating | [Manufacturer system explanation](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/), [original review](https://www.tomshardware.com/3d-printing/bambu-lab-p3c-review) |
| 1:35 | $1,149 / £999 entry; $1,269 / $1,299 Multi-Colorist; $1,699 Complete | [Manufacturer price announcement](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/) |
| 2:25 | Manual AMS 3P loading; no official automatic-feed retrofit at launch | [Manufacturer product footnote](https://bambulab.cn/zh-cn/p3c) |
| 2:25 | Screen-guided loading, heating, manual feeding and subsequent purge | [Firsthand loading report](https://www.tomshardware.com/3d-printing/bambu-lab-p3c-review) |
| 2:25 | Earlier AMS systems motorize feeding; AMS 3H does too | [Firsthand comparison with previous AMS units](https://www.cnckitchen.com/blog/bambu-lab-p3c-review), [AMS lite manual](https://manuals.plus/asin/B0CZ3HK1JB.pdf) (third-party documentation), [H3C manufacturer description](https://blog.bambulab.com/tool-changer-game-changer-bambu-lab-presents-h3c-the-defining-new-generation-of-3d-printers/) |
| 3:20 | Enclosed seven-spool storage; temperature/humidity display; optional two-position heating | [Manufacturer AMS 3P specifications](https://bambulab.cn/zh-cn/p3c/specs) |
| 5:35 | Build volume, stacked height, weight and recommended height match the script | [Manufacturer FAQ](https://bambulab.cn/zh-cn/p3c/faq); conversions below |
| 0:20; 5:35 | P2S has a 256 × 256 × 256 mm build volume | [P2S manufacturer announcement](https://blog.bambulab.com/the-icon-redefined-meet-the-p2s-a-completely-reengineered-version-of-the-ultra-productive-p1-series/) |
| 6:25 | P3C nozzle/bed limits, passive chamber, hardened nozzles, H11 and carbon filtration | [Manufacturer specifications](https://bambulab.cn/zh-cn/p3c/specs) |
| 6:25 | H3C: $2,499, active chamber heat and higher nozzle limit | [H3C manufacturer announcement](https://blog.bambulab.com/tool-changer-game-changer-bambu-lab-presents-h3c-the-defining-new-generation-of-3d-printers/) |
| 6:25 | E1 is a separate connected purifier, approximately $199 | [Firsthand E1 coverage within CNC Kitchen's review](https://www.cnckitchen.com/blog/bambu-lab-p3c-review) |
| 7:25 | FlexFeed, optional thicker TPU, and rigid/flexible single-job examples | [Manufacturer product examples](https://bambulab.cn/zh-cn/p3c), [manufacturer press release](https://www.prnewswire.com/news-releases/tool-changer-now-standard-bambu-lab-launches-the-p3c--make-true-multimaterial-3d-printing-accessible-to-all-creators-302949483.html) |
| 8:45 | Automatic tool alignment; 1080p monitoring; no toolhead camera | [Official launch post](https://forum.bambulab.com/t/bambu-lab-p3c-is-here-tool-changer-now-standard/263276), [FAQ](https://bambulab.cn/zh-cn/p3c/faq) |
| 8:45 | Standard G-code slicers are advertised, with possible advanced-feature limitations | [Manufacturer software specification](https://bambulab.cn/zh-cn/p3c/specs) |
| 9:45 | P2S Combo costs less and includes AMS 2 Pro | [Current price report](https://www.techradar.com/pro/bambu-lab-black-friday-deals-we-tested-all-3-of-these-multi-color-3d-printers-heres-which-ones-to-buy) (secondary reporting; $649 sale versus $749 regular) |

**OBSERVED FACT, original review only:** CNC Kitchen reports the seven-spool change time, soft-TPU result, ASA chamber reading, priming behavior, tower failure, PLA power result, empty filament provision, LAN/USB operation and calibration-print alternative described in the script. These attributions check out; none establishes a universal performance guarantee. [Original review](https://www.cnckitchen.com/blog/bambu-lab-p3c-review).

The visuals' model names, supplied-tool count label, single-nozzle purge animation, preheating timeline, build dimensions, height and weight conversions, and Fahrenheit-first thermometer labels otherwise agree with the narration. No angle claims occur. Actual referenced photographs, diagrams and video were not available in this folder, so this approves their written descriptions only, not unseen asset details.

## 4. Calculations rechecked

All entries below are **CALCULATION**. Arithmetic was independently recomputed with PowerShell; no slicer or printer was run. Inputs come from the documentation and reports cited above. Unit definitions use 25.4 mm per inch, 304.8 mm per foot and 0.45359237 kg per pound. [NIST conversion factors](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8).

| Check | Arithmetic | Result |
|---|---|---|
| Half the H3C entry price | $2,499 ÷ 2 | $1,249.50 |
| Base P3C relative price | $1,149 ÷ $2,499 × 100 | 45.98%; correctly below half |
| Seven-tool launch relative price | $1,269 ÷ $2,499 × 100 | 50.78%; above half |
| Seven-tool later relative price | $1,299 ÷ $2,499 × 100 | 51.98%; above half |
| Seven-tool launch premium | $1,269 − $1,149 | $120 total; $60 per additional tool within this bundle |
| Announced Multi-Colorist increase | $1,299 − $1,269 | $30 |
| P2S saving at reported prices | $1,149 − $749; $1,149 − $649 | $400 regular comparison; $500 sale comparison |
| Priming extrapolation | 50 mg/change × 1,000 changes ÷ 1,000 mg/g | 50 g, conditional on that per-change estimate |
| Fabbaloo waste share | 116 ÷ (116 + 11) × 100 | 91.34% of model plus reported waste; not a P3C comparison |
| Fabbaloo waste/model ratio | 116 ÷ 11 | 10.55 times the model mass |
| Build width/depth | 256 ÷ 25.4 | 10.079 inches |
| Build height | 260 ÷ 25.4 | 10.236 inches; “about ten inches each way” is fair |
| Extra build height | 260 − 256 | 4 mm; same bed footprint, not same external footprint |
| Stacked height | 935 ÷ 10; 935 ÷ 25.4 | 93.5 cm; 36.811 inches; about 94 cm / 37 inches |
| Recommended height | 1,212 ÷ 1,000; 1,212 ÷ 304.8 | 1.212 m; 3.976 feet; about four feet |
| Extra opening clearance | 1,212 − 935 | 277 mm above assembled height |
| Combined mass | 26.5 ÷ 0.45359237 | 58.422 pounds; about 58 pounds |
| Spool diameter | 197 ÷ 25.4; 202 ÷ 25.4 | 7.756–7.953 inches; about 7.8–8.0 |
| Maximum materials, seven tools | (4 units × 4 spool positions) + (7 − 1) | 22; tool one is shared, not an additional direct-fed color |
| Maximum materials, five tools | (4 × 4) + (5 − 1) | 20 |
| Approximate setup stages | 20 + 45 | About 65 minutes, before allowing for loading or other delays |

Temperature conversion uses F = C × 9 ÷ 5 + 32. [NIST temperature conversion](https://www.nist.gov/pml/owm/metric-si/unit-conversion/approximate-conversions-metric-us-customary-measures). Results are presented Fahrenheit first:

| Temperature | Arithmetic | Result |
|---|---|---|
| Optional dryer | 75 × 9 ÷ 5 + 32 | 167°F / 75°C |
| P3C nozzle | 300 × 9 ÷ 5 + 32 | 572°F / 300°C |
| P3C bed | 110 × 9 ÷ 5 + 32 | 230°F / 110°C |
| Reported passive chamber, low | 45 × 9 ÷ 5 + 32 | 113°F / 45°C |
| Reported passive chamber, high | 50 × 9 ÷ 5 + 32 | 122°F / 50°C |
| H3C heated chamber | 65 × 9 ÷ 5 + 32 | 149°F / 65°C |
| H3C nozzle | 350 × 9 ÷ 5 + 32 | 662°F / 350°C |
| PPS-CF requirement, low | 310 × 9 ÷ 5 + 32 | 590°F / 310°C |
| PPS-CF requirement, high | 340 × 9 ÷ 5 + 32 | 644°F / 340°C |

The script's dollar amounts, grams, seconds, millimeters and Shore A hardness designations otherwise use consistent units. Shore A values are hardness ratings, not percentages; do not draw 60A as a measured percentage softer than 75A. A “6 s” label describes changing from one material to another, not cycling through all seven tools.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS / UNVERIFIABLE independently here:** Loading seven spools in the reported time, or needing continuous attendance throughout. Record loading and unloading separately, including screen actions, heating waits and starting filament state. A stopwatch animation is an illustration, not a new test.
- **HYPOTHESIS / UNVERIFIABLE independently here:** Repeatable six-second print-to-print switching. Record the last extrusion on the model and first extrusion after the change, separately from mechanical pickup time. Include temperature differences, tower travel and slicer settings.
- **HYPOTHESIS / UNVERIFIABLE independently here:** Total waste savings. Print the same model with matched colors and quality targets on both machines. Record changes and weigh model, startup purge, change purge, tower and supports separately. The existing two-pile graphic cannot supply that evidence.
- **HYPOTHESIS / UNVERIFIABLE independently here:** Reliable 60A TPU, layer-mixed shades, and strong rigid/soft combinations on viewers' materials. Record tool, filament diameter, brand, dryness, profiles and joint geometry. One attractive print does not measure bond strength or durability.
- **HYPOTHESIS / UNVERIFIABLE independently here:** Stable engineering-material results throughout the chamber. A single built-in sensor reading after an ASA job does not map temperature uniformity or establish warp resistance and mechanical properties for every grade.
- **HYPOTHESIS / UNVERIFIABLE independently here:** Dryer effectiveness or P3C/E1 room-air safety. Humidity display readings alone do not measure moisture inside filament. Filter specifications and odor reduction alone do not measure exposure; appropriate moisture and emissions measurements are needed.
- **HYPOTHESIS / UNVERIFIABLE independently here:** Current third-party slicer workflows, material switching, advanced-feature parity, RFID remaining-weight accuracy and exact menu behavior. Advertised standard G-code support is verified; a successful P3C workflow with specified software and firmware was not demonstrated here.
- **OBSERVED FACT about review access:** The referenced local promo clip and image assets were absent from this folder. Their exact labels, editing, scale and correspondence to the right product require asset inspection before publication. Shipping availability and the narrator's unspecified reviewer list require documentation rather than a physical demonstration.

**Finding totals: 3 MUST FIX, 14 SHOULD FIX, 4 OPTIONAL.**
