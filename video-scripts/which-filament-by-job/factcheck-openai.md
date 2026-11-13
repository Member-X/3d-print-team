# Fact-check: Which Filament Should You Use? (By Job)

## 1. Overall verdict

The main material choices are well supported, and the narration already makes useful distinctions between heat ratings, working temperatures, and long-term loading. Fix the blanket enclosure and dishwasher advice before publication, then tighten the cold-weather ranking, heat comparison, food-process details, and chapter timings. This review covers all 19 narration blocks and their visual directions, excludes the setup metadata, and uses web evidence checked on November 12, 2026; no printer, slicer, or physical experiment was run.

**Finding totals: 2 MUST FIX, 7 SHOULD FIX, 2 OPTIONAL.** Repeated occurrences are grouped into one finding. Manufacturer documentation supports general guidance, not a guarantee about an untested finished part. Manufacturer announcements on company blogs are identified as such; independent blogs, forums, and issue reports are not used to establish the technical conclusions below.

## 2. Findings, ordered by severity

### 1. An enclosure is not a universal upgrade path

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation and government safety guidance.**

**Script:** Chapter 7: “If yours is open on the sides, I'd hold off on ABS, ASA and nylon until you get an enclosure.” Visual: an enclosure drops over a printer beside “EMISSIONS CONTROL.”

**Why:** This makes adding an enclosure sound like the remaining prerequisite. Bambu explicitly advises against enclosing the A1. NIOSH says enclosure temperatures must remain within the equipment manufacturer's operating specifications. Hot-end, bed, and printer compatibility still matter. The preceding acknowledgment that some nylons print openly is correct, but the blanket closing instruction obscures it. The vent graphic should show an actual exhaust or appropriate filtration path, rather than suggest a warm box itself controls emissions.

**Replacement:** “For ABS, ASA and nylon, check your printer's requirements first. An enclosure alone isn't enough, and some open printers shouldn't be enclosed.”

**Visual change:** Replace the generic cover dropping onto any printer with “CHECK PRINTER COMPATIBILITY.” Show emissions leaving through a duct to outdoors if illustrating exhaust ventilation. Keep the ventilation advice for every material.

**Sources:** [Bambu A1 product FAQ, question 4](https://bambulab-eu.myshopify.com/en-lu/products/a1); [NIOSH guide, enclosure design and equipment limits](https://www.cdc.gov/niosh/docs/2024-103/pdfs/2024-103.pdf); [Prusa nylon guidance, including open-printable blends](https://help.prusa3d.com/article/polyamide-nylon_167188).

### 2. PP does not automatically make a print dishwasher-safe

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer technical data and standards-organization documentation.**

**Script:** Chapter 8: “PP is the one that survives a dishwasher, but it's hard to print.”

**Why:** Some PP products are specifically marketed for dishwasher use, so PP is a reasonable candidate. The category name alone does not establish that every formulation, geometry, or printed object survives a cycle. Fiberlogy's PP sheet, for example, lists heat deflection at 123.8°F (51°C) under 1.8 MPa. NSF-certified residential sanitizing cycles reach at least 150°F (about 65.6°C). That comparison does not prove this PP will fail, because HDT is not a dishwasher test; it does show why a blanket assurance is unsupported. “The one” also misleadingly implies exclusivity.

**Replacement:** “Some PP grades suit dishwasher use, but check the maker's guidance for your exact filament and print.”

**Visual change:** Do not add an unconditional green dishwasher tick to PP. The existing red cross over ordinary PLA can stay.

**Sources:** [Fiberlogy PP technical sheet](https://fiberlogy.com/app/uploads/2026/08/FIBERLOGY_PP_TDS.pdf); [PPprint's dishwasher-use claims for its materials](https://www.ppprint.de/en/); [NSF dishwasher certification requirements](https://www.nsf.org/consumer-resources/articles/dishwasher-certification); [ISO 75 limits on predicting end-use performance](https://www.iso.org/standard/77576.html).

### 3. The car-temperature sentence has an ambiguous and potentially contradictory comparison

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: original vehicle-temperature study and manufacturer thermal data.**

**Script:** Chapter 2, after the ABS/ASA range: “A parked car in summer can get far hotter than that ... so for anything that lives in a car, ASA is the safer pick.” Also the car cards in Chapters 11 and 13.

**Why:** “That” could refer to PETG's range or to the just-mentioned ABS/ASA range ending at 212°F (100°C). The latter reading undermines the recommendation that immediately follows. Distinguish cabin air from the mounting surface and the printed part. A vehicle study measured an average sun-exposed dashboard temperature of about 156°F (68.9°C), substantially hotter than cabin air. This supports the PLA warning, but not an unspecified assertion that the whole car is “far hotter” than the top rung. ASA is a sensible starting choice, not validation of every car installation. The existing load-and-time caveat is good and should remain visible in the recap.

**Replacement:** “Sunlit car surfaces can exceed PETG's useful range. ASA gives more heat margin, but check the mounting spot, load and exact filament.”

**Recap replacement:** “Car mount: start with ASA, then check heat and load.”

**Visual change:** Label the hook's thermometer “MOUNT TEMPERATURE,” not cabin air. Add “CHECK HEAT + LOAD” to the ASA car card. Treat the drooping mount as an illustration, not a timed experimental result.

**Sources:** [Vanos and colleagues, vehicle heating study](https://www.tandfonline.com/doi/full/10.1080/23328940.2018.1468205); [Prusament ASA thermal data](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2024/05/bc8551ef-tds_prusament-asa_2024_en.pdf).

### 4. The heat ladder mixes thermal concepts under “softening figures”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer technical sheets and an ISO standard.**

**Script:** Chapters 1–2: PLA around 140°F (60°C), PETG around 150–175°F (65–80°C), ABS/ASA around 185–212°F (85–100°C); “Those are softening figures, not safe working temperatures.”

**Why:** The order and rough ranges are defensible. The problem is treating glass transition, Vicat softening, and heat deflection under load as one interchangeable measurement. Bambu PLA Pure alone lists different values for those properties. Prusament ASA's HDT is 199.4°F (93°C) at 0.45 MPa and 186.8°F (86°C) at 1.8 MPa. The script correctly warns about brands, tests, and load, so a short terminology repair is enough; there is no need to replace the whole ladder.

**Replacement:** “These are rough heat-resistance guides, not safe working temperatures. Data sheets use different tests, so compare the same test and load.”

**Visual change:** Title the ladder “ROUGH HEAT GUIDE.” Keep “NOT SAFE WORKING TEMPS.” If presenting a measured comparison instead, use one named test and load throughout and identify the products. Do not label the ladder “melting points.”

**Sources:** [Bambu PLA Pure technical sheet, thermal-properties table](https://store.bblcdn.com/s7/default/ecb663b46ebb4fb984786d33befb8d2f/PLA_Pure_TDS.pdf); [Prusament ASA technical sheet](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2024/05/bc8551ef-tds_prusament-asa_2024_en.pdf); [ISO 75-1](https://www.iso.org/standard/77576.html).

### 5. The cold-weather ranking is stronger than the available evidence

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: original studies and manufacturer documentation.**

**Script:** Chapter 3: “Most filaments get more brittle as the temperature drops”; “PETG and ASA tend to cope better than PLA”; “TPU stays flexible in the cold.” Visual: a PLA hook cracks while PETG, ASA and a TPU pad stay intact. Chapter 13: “Outdoors in sun or cold: ASA.”

**Why:** Cold can change stiffness and impact behavior, and TPU's low-temperature flexibility is supported for suitable grades. However, the sources reviewed do not establish this four-material winter ranking for unspecified products and temperatures. A study combining soaking, freezing and heating found substantial impact losses in ASA as well as PLA. It did not test PETG or TPU, and cannot isolate cold from heat or water. A separate preliminary PLA+ study reported improved impact performance after deep-freeze conditioning; that study also does not establish ordinary PLA's winter performance. The categorical intact-versus-broken graphic is therefore **UNVERIFIABLE** as a general result. “It gets talked about less” is also an unverified claim about discussion frequency and can simply be dropped.

**Replacement for the ranking passages:** “Cold performance depends on the blend and the temperature. Check cold-impact data for rigid parts, and choose a cold-rated TPU for flexible ones. Test the finished design where it'll live.”

**Recap replacement:** “Outdoors in sun: ASA. For freezing weather, check the grade's cold rating.”

**Visual change:** Show matching shapes under the same stated load, with question marks or blank results. A soft pad and rigid hooks are not comparable impact specimens. Keep “CHECK THE DATA SHEET, TEST WHERE IT LIVES.”

**Related claim retained:** Water expands when it freezes, and trapped water can damage a print. **Label: HYPOTHESIS** for the exact proposed pore-expansion failure mechanism in these unspecified parts, supported as a plausible mechanism by the environmental study, not established by the animation. “Can start cracks” is appropriately conditional. Contraction can affect fits, but whether a particular fit tightens, loosens, or cracks depends on the mating materials and constraints.

**Sources:** [Głowacki et al., combined environmental cycling study](https://www.mdpi.com/2073-4360/16/1/1); [Aslan, preliminary PLA+ freezing study](https://dergipark.org.tr/en/download/article-file/5118439); [Prusa flexible-material guidance](https://help.prusa3d.com/article/flexible-materials_2057); [IAPWS explanation of freezing expansion](https://www.iapws.org/faq1/freeze.html); [Ensinger engineering manual, thermal expansion](https://www.ensinger-pc.com/wp-content/uploads/2022/04/Ensinger-Manual.pdf).

### 6. Carry the food-contact limits into the actionable checklist

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer technical documentation and primary manufacturer announcement.**

**Script:** Chapter 8: “a filament with food-contact paperwork, a stainless steel nozzle, a clean print, and hand washing. Bambu's PLA Pure is made for exactly that ...” Visual: a food-contact tag on the spool.

**Why:** PLA Pure is real, and Bambu does make food-contact compliance claims. Keep the attribution and “it isn't a guarantee.” However, “made for exactly that” can make the four-item list sound like Bambu's complete approval of a homemade cutter. Bambu distinguishes filament compliance from end-use suitability, and its technical sheet specifically advises against glue because residue can compromise contact safety. A stainless nozzle alone does not establish cleanliness of the printing process. The script should mention the product-specific restriction rather than leave viewers to transfer earlier glue advice to this print.

**Replacement:** “For a cookie cutter, check the filament's food-contact conditions, use a clean stainless nozzle and clean equipment, then hand-wash. Bambu documents PLA Pure's ingredients, but doesn't certify your finished cutter. It also advises against bed glue.”

**Visual change:** Use “FILAMENT FOOD-CONTACT DOCUMENTATION” on the spool and keep “CHECK THE WHOLE PROCESS” on the cutter. Avoid a finished-cutter certification seal. Keep the existing no-guarantee and no-dishwasher statements.

**Sources:** [Bambu's PLA Pure announcement, application limits](https://blog.bambulab.com/introducing-bambu-lab-pla-pure-a-filament-made-for-printing-where-you-live/); [PLA Pure technical sheet, glue restriction](https://store.bblcdn.com/s7/default/ecb663b46ebb4fb984786d33befb8d2f/PLA_Pure_TDS.pdf).

### 7. Add the relevant carbon-fiber tradeoff next to the drone frame

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

**Script:** Chapter 6: “For parts that need to be stiff, like drone frames, jigs and braces, there are carbon fiber blends. ... The fibers can add stiffness.” Visual: a drone frame.

**Why:** These claims are correct, including the cautious “can.” The important missing fact is that increased stiffness need not improve impact survival or layer adhesion. Prusa explicitly documents these tradeoffs, and its PETG-CF page lists lower toughness than its regular PETG. This matters especially for a drone frame that may crash. Do not imply that chopped-fiber filament is mechanically equivalent to continuous-fiber laminate.

**Replacement for the short stiffness sentence and adjacent finish sentence:** “The fibers can add stiffness, but some blends lose toughness or layer strength. Check the data sheet, especially for parts that take knocks.”

**Visual change:** Keep the chopped-fiber illustration and drone frame. Add “STIFFER DOESN'T MEAN TOUGHER.” Show the hardened nozzle wearing more slowly, without implying it lasts forever.

**Sources:** [Prusa composite-material guidance](https://help.prusa3d.com/article/composite-materials-filled-with-carbon-kevlar-or-glass_167387); [Prusament PETG Carbon Fiber properties](https://prusament.com/materials/prusament-petg-carbon-fiber/).

### 8. The “three mistakes” section makes two unsupported absolutes

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer troubleshooting documentation and an original printing-parameter study.**

**Script:** Chapter 10: buying an exotic material first “means you can't tell whether a failure is the filament or your settings”; “How easy it was to print doesn't matter.”

**Why:** Prior experience helps diagnosis, but printing several PLA/PETG spools is neither a necessary nor sufficient condition for identifying a failure. Troubleshooting includes settings, moisture and hardware, often acting together. Printability also matters to the finished part: poorly bonded or warped parts can fail despite a suitable polymer. The final sentence contradicts Chapter 7's useful printer-compatibility message.

**Replacements:** “Starting with PLA and PETG helps you learn your printer before you tackle more demanding materials.” And: “Choose for where it'll live, then make sure your printer can produce it reliably.”

**Visual change:** The “EXOTIC FIRST” card can stay as beginner advice. Do not depict print quality as irrelevant.

**Sources:** [Prusa under-extrusion troubleshooting](https://help.prusa3d.com/article/under-extrusion_2007?product=mk2-5s); [Hsueh et al., effects of printing parameters on PLA and PETG](https://www.mdpi.com/2073-4360/13/11/1758).

### 9. Several chapter timestamps do not fit their narration

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: the supplied script, independently counted; no external source is needed.**

**Section:** Chapter 3 is assigned 2:55–3:35; Chapter 7 is assigned 6:00–6:25; Chapter 8 is assigned 6:25–6:55.

**Why:** Their approximate rates are 373.5, 444 and 258 words per minute, respectively, before visual holds or pauses. The issue is especially clear against the script's other chapters at roughly 110–180 words per minute. The added cold-weather paragraph appears to have no corresponding time allocation. These are timing conflicts, not an error in the material science.

**Replacement:** No spoken replacement is necessary. Re-time chapter markers to the recorded narration and rebuild the corresponding visual schedule. If the current runtime must hold, shorten these sections rather than silently speeding through them.

**Source:** [Supplied script](script.md). Arithmetic appears in section 4.

### 10. Make the screening test more interpretable without calling it a laboratory test

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: test-method documentation and original studies.**

**Script:** Chapter 12: “Leave one of each in a sunny window for an afternoon ... Bend another ... Soak a third overnight and measure it again.”

**Why:** The stated claim, that these checks can reveal problems but cannot prove durability, is sound. Matching shapes and orientation, separate specimens, blank result boxes and safety glasses are all good. For a useful comparison, also match walls/infill and supports, use suitable printing settings for each material, and record temperature and load. An unloaded part may not visibly sag. A hand bend is not an impact test. Dimensional measurement after one soak checks only detectable dimensional change; it does not establish water absorption, leak-tightness, or long-term weather resistance. Standard absorption testing measures mass change under specified conditioning and immersion conditions.

**Replacement:** “Print matching samples with the same walls, infill and layer direction, using each filament's recommended settings. Use separate pieces for each check. At the window, record temperature, support and load. Hand-bend another, wearing safety glasses. Soak a third, wipe it dry, then measure it again. These checks can reveal problems, but they can't prove long-term durability.”

**Visual change:** Label the result boxes “SAG,” “HAND-BEND RESPONSE” and “DIMENSION CHANGE.” Do not rename them “HEAT RATING,” “IMPACT STRENGTH” or “WATERPROOF.”

**Sources:** [ASTM D570 scope](https://store.astm.org/d0570-98.html), an older edition cited only for test scope; [Intertek's description of its water-absorption procedure](https://www.intertek.com/polymers-plastics/testlopedia/water-absorption-astm-d570/); [printing-parameter study](https://www.mdpi.com/2073-4360/13/11/1758). This is suggested screening practice, not a claim of standards-compliant testing.

### 11. Verify the cross-video promises during production

**Grade: OPTIONAL. Label: INTERPRETATION. Status: UNVERIFIABLE. Evidence: supplied script; no verified external video source.**

**Script:** Chapters 4–6 and 8 refer to the channel's build-plate, print-failure, nozzle and food-safe videos, sometimes saying they are linked in the description. The ending promises an upcoming drying video.

**Why:** No video URLs or final description were supplied, and searches did not establish the relevant videos for this channel. That does not show that the videos do not exist. It means their contents and promised links remain unchecked. Likewise, “three mistakes I see a lot” is personal experience, not a verified frequency estimate.

**Replacement:** Keep each cross-reference if the linked video actually covers the claimed subject. If it cannot be confirmed, replace “that video is linked in the description” with “Check the manufacturer's guidance for your exact setup.” Keep the drying teaser only if it matches the publication plan.

**Visual change:** Confirm every end card and description link against the intended upload.

**Source URLs:** None verified for these videos; no URLs have been guessed. Local reference: [script.md](script.md).

## 3. Claims that check out

The table groups repeated claims across the examples, cheat sheet and two-spool ending. “Pick” and “I'd keep” are recommendations, not empirical claims that one material always wins. The five-question framework is editorial organization, not a measured statistic about all filament questions.

| Claims that check out | Label / evidence | Supporting source |
|---|---|---|
| PLA's plant feedstocks, low-temperature printing, low warping, detail, affordability and display/prototype uses. A hot dashboard can exceed its heat tolerance. | OBSERVED FACT; manufacturer documentation and original study. The exact mount remains untested. | [PLA guide](https://help.prusa3d.com/article/pla_2062); [vehicle-temperature study](https://www.tandfonline.com/doi/full/10.1080/23328940.2018.1468205). |
| The broad PLA → PETG → ABS/ASA heat order; higher heat tolerance often requires more demanding printing. | OBSERVED FACT; manufacturer technical data. Keep the distinctions in finding 4. | [Prusament guide](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2023/11/811b8f1c-prusament-portfolio-web.pdf); [Bambu ASA TDS](https://store.bblcdn.eu/s8/default/cad72d633f104a1aa80dc6c5937cb642/Bambu_ASA_Technical_Data_Sheet.pdf). |
| Load duration matters below apparent softening; temperature changes can affect dimensions and fits. | OBSERVED FACT; original experimental study available as a preprint and manufacturer engineering documentation. | [PLA creep study](https://arxiv.org/abs/2302.11240); [Ensinger manual](https://www.ensinger-pc.com/wp-content/uploads/2022/04/Ensinger-Manual.pdf). |
| ASA's relationship to ABS and improved UV resistance; ordinary PLA's heat/UV limitations; PETG's suitability for wet outdoor jobs. | OBSERVED FACT; manufacturer documentation. Shaded PETG is conservative advice, not a rule excluding sunlight. | [ASA guide](https://help.prusa3d.com/article/asa_1809?product=mk3-5s); [PLA guide](https://help.prusa3d.com/article/pla_2062); [PETG guide](https://help.prusa3d.com/article/petg_2059). |
| Ordinary PLA is stiff/brittle; PETG offers ductility, suits holders/brackets, strings, and can damage smooth plates. Glue can act as a release layer. | OBSERVED FACT; manufacturer documentation. Plate preparation remains surface-specific. | [PETG guide](https://help.prusa3d.com/article/petg_2059); [comparative tests](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2023/11/811b8f1c-prusament-portfolio-web.pdf). |
| Nylon's low friction, wear resistance and gear applications; damp extrusion can pop and create defects; drying and sealed storage help; later moisture uptake can alter fit. | OBSERVED FACT; manufacturer documentation/tests. “Usual choice” is practical shorthand, not verified market share. | [Nylon guide](https://help.prusa3d.com/article/polyamide-nylon_167188); [UltiMaker drying guidance](https://support.ultimaker.com/articles/Knowledge/1667412438817); [Polymaker conditioning](https://wiki.polymaker.com/printing-tips/post-processing/moisture-conditioning). |
| TPU's elastic recovery and uses for covers, seals, bumpers, tires and feet; softer grades are harder to feed; slow printing/direct drive help; excessive plate adhesion can occur. | OBSERVED FACT; manufacturer documentation. These are general tendencies, not unlimited stretch or zero permanent set. | [UltiMaker TPU](https://ultimaker.com/learn/printing-with-tpu-best-practices-for-flexible-success/); [Prusa flexible materials](https://help.prusa3d.com/article/flexible-materials_2057). |
| Lower Shore A values mean softer material; harder grades may use Shore D. | OBSERVED FACT; manufacturer measurement documentation. Compare numbers within the same scale. | [Smooth-On hardness explanation](https://www.smooth-on.com/support/faq/138/). |
| Chopped carbon fibers can add stiffness; both matte and glossy blends exist; lighter parts depend on design. | OBSERVED FACT; manufacturer documentation. INTERPRETATION for design-dependent weight. | [Matte Prusament PETG-CF](https://prusament.com/materials/prusament-petg-carbon-fiber/); [glossy Polyful chopped-carbon PETG](https://www.polyful.com/uploadfile/202410/e83f5c9eb8b5cbc.pdf). |
| Fiber abrasion justifies hardened nozzles; supplied nozzle types vary. Nylon/CF commonly cost more than ordinary PLA. | OBSERVED FACT; manufacturer specifications/listings. No universal price order is established. | [Composites guide](https://help.prusa3d.com/article/composite-materials-filled-with-carbon-kevlar-or-glass_167387); [A1 specs](https://store.bblcdn.eu/s8/default/29c02564a6374ed5be971523eb9193e2/A1_Spec_EN_1214.pdf); [X1/X1C guide](https://cdn1.bambulab.com/documentation/quick-start-2024-01-17/Quick-Start-X1%26X1C_en.pdf); [PLA listings](https://prusament.com/materials/pla/); [nylon listings](https://www.prusa3d.com/category/prusament-pa-nylon/). |
| ABS/ASA shrink and warp; warm surroundings help; nylon needs drying/heat, with some open-printable grades; PLA/PETG can print openly; all materials warrant ventilation. | OBSERVED FACT; manufacturer/government documentation. Difficulty rankings are practical guidance. Open printability is not proof of harmless emissions. | [ABS](https://help.prusa3d.com/article/abs_2058); [ASA](https://help.prusa3d.com/article/asa_1809?product=mk3-5s); [nylon](https://help.prusa3d.com/article/polyamide-nylon_167188); [NIOSH](https://www.cdc.gov/niosh/docs/2024-103/pdfs/2024-103.pdf). |
| PLA Pure's name and Bambu's food-contact claims; ordinary PLA is unsuitable for dishwasher use; PP has printing challenges. | OBSERVED FACT; manufacturer documentation/announcement. Certification scope and PP limits are addressed above. | [Bambu announcement](https://blog.bambulab.com/introducing-bambu-lab-pla-pure-a-filament-made-for-printing-where-you-live/); [PLA Pure TDS](https://store.bblcdn.com/s7/default/ecb663b46ebb4fb984786d33befb8d2f/PLA_Pure_TDS.pdf); [PP guide](https://help.prusa3d.com/article/polypropylene-pp_167126). |
| Makers publish nozzle/bed settings, drying/enclosure guidance, hardness and thermal data; brands differ; atmospheric moisture uptake differs by material. | OBSERVED FACT; manufacturer documentation. Not every physical spool label contains every field. | [Bambu filament guide](https://cdn1.bambulab.com/filament/filament-guide/250123/filament-guide-en.pdf); [Prusa drying guidance](https://help.prusa3d.com/article/drying-filament_332086). |
| Desk PLA, shaded-holder PETG, sunny-holder ASA, TPU feet, dry nylon gears, cautious light-duty PETG brackets, and the PLA/PETG two-spool preference. | INTERPRETATION based on manufacturer guidance. Reasonable starting choices, subject to the identified fixes; the two-spool preference is explicitly personal. | [Material guide](https://help.prusa3d.com/filament-material-guide); [PA11 moving-part applications](https://blog.prusa3d.com/prusament-pa11-natural-material-with-extreme-mechanical-and-chemical-resistance_137458/). |

**Visual audit, INTERPRETATION:** The five cards, three mistake cards, six job cards, two selected spools and three background spools match their narration. Temperature graphics repeat the spoken figures and put Fahrenheit first. No angular measurement or conflicting angle reference occurs. The Shore A and direct-drive/Bowden concepts are consistent. The remaining title, question-mark, label-reading and outro graphics introduce no independent technical claim. The dashboard, sunny PLA, broken clip, bouncing tire and nozzle-wear animations are illustrative possibilities, not evidence of measured outcomes; findings 3, 5, 7 and 10 identify the consequential visual changes. Do not let the final cheat sheet drop the existing load, printer and food-process qualifications.

## 4. Calculations rechecked

**Label: CALCULATION.** Independently recomputed using °F = (°C × 9/5) + 32, or °C = (°F − 32) × 5/9. There are no load, strength, cost, angle or lifespan calculations in the narration.

| Script figure, Fahrenheit first | Independent arithmetic | Verdict |
|---|---|---|
| PLA: 140°F / 60°C | (140 − 32) × 5/9 = 60°C; 60 × 9/5 + 32 = 140°F | Exact. |
| PETG lower end: about 150°F / 65°C | (150 − 32) × 5/9 = 65.56°C; 65 × 9/5 + 32 = 149°F | Acceptable rough rounding. |
| PETG upper end: about 175°F / 80°C | (175 − 32) × 5/9 = 79.44°C; 80 × 9/5 + 32 = 176°F | Acceptable rough rounding. |
| ABS/ASA lower end: 185°F / 85°C | (185 − 32) × 5/9 = 85°C; 85 × 9/5 + 32 = 185°F | Exact. |
| ABS/ASA upper end: 212°F / 100°C | (212 − 32) × 5/9 = 100°C; 100 × 9/5 + 32 = 212°F | Exact. |

All numeric temperatures in the supplied narration and visual directions already follow the required Fahrenheit-then-Celsius order. Keeping “about” on the PETG graphic is enough; changing to 149–176°F (65–80°C) is optional precision, not a finding.

**Additional conversions used in this report, CALCULATION:** 51 × 9/5 + 32 = 123.8°F (51°C); (150 − 32) × 5/9 = 65.56°C, giving 150°F (about 65.6°C); 68.9 × 9/5 + 32 = 156.02°F, giving about 156°F (68.9°C); 86 × 9/5 + 32 = 186.8°F (86°C); 93 × 9/5 + 32 = 199.4°F (93°C).

**Timing arithmetic, CALCULATION:** Counts use whitespace-delimited narration words, excluding section headings, visual directions and “(pause).” Hyphenated words count as one. No generated audio was available.

| Section | Available time | Count and arithmetic | Required delivery rate |
|---|---:|---|---:|
| Ch. 3, including both outdoors paragraphs | 3:35 − 2:55 = 40 seconds | 249 × 60 / 40 | 373.5 words/minute |
| Ch. 7 | 6:25 − 6:00 = 25 seconds | 185 × 60 / 25 | 444 words/minute |
| Ch. 8 | 6:55 − 6:25 = 30 seconds | 129 × 60 / 30 | 258 words/minute |

There are approximately 2,130 narrated words overall, of which 2,089 precede the 10:45 outro. The pre-outro average is 2,089 / (645 / 60) = 194.3 words/minute; the average conceals the much faster individual sections. At an illustrative planning rate of 160 words/minute, not a required standard, Chapter 3 takes 249 × 60 / 160 = 93.4 seconds, Chapter 7 takes 185 × 60 / 160 = 69.4 seconds, and Chapter 8 takes 129 × 60 / 160 = 48.4 seconds, before pauses.

**Counts, CALCULATION:** Five question cards correspond to five spoken questions. Six example cards correspond to six named jobs. The screening protocol needs at least 2 materials × 3 separate tests = 6 samples, with more needed for repeats and unexposed controls. The two-spool answer names exactly PLA and PETG; the three background spools are labeled ASA, TPU and OTHERS. The hook's four spools are decorative, not a claimed count of all material families.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE for the shown part:** A specific PLA phone mount will droop before the owner returns, or a windowsill sample will reach the necessary temperature in one afternoon. Measure the part temperature, support, load, color, exposure and time. A thermometer measuring nearby air alone cannot establish the print's temperature.
- **HYPOTHESIS; UNVERIFIABLE for the shown specimens:** The pictured PLA clip or frozen hook fails while the PETG/ASA counterpart survives, or TPU retains the depicted flexibility at an unstated winter temperature. Compare matched parts, condition them at the stated temperature, and record repeated outcomes. Animating a result does not demonstrate it.
- **INTERPRETATION; UNVERIFIABLE as a service-life prediction:** The proposed window, hand-bend and soak checks cannot establish outdoor lifespan, maximum safe temperature, impact toughness, fatigue life or freeze–thaw resistance. They can report what happened to those samples under those conditions. The script already states this limitation correctly.
- **HYPOTHESIS; UNVERIFIABLE for an individual print:** Water uptake, leak-tightness, swelling and trapped-water freeze damage require different observations. One overnight dimensional check may detect swelling; no measured change does not establish zero uptake or waterproofness.
- **INTERPRETATION; UNVERIFIABLE without application testing:** Safe loads for a shelf bracket or planter hook, wear life of a gear, dimensional fit after nylon conditioning, gasket sealing, TPU compression recovery, or drone-frame crash survival. Material names do not supply these results. The “nothing heavy or dangerous” advice is appropriate.
- **INTERPRETATION; UNVERIFIABLE without appropriate laboratory/process assessment:** Food-contact suitability and cleanability of a finished cookie cutter, or dishwasher durability of a particular PP print. A successful home wash cannot prove chemical migration compliance or microbiological safety. Manufacturer filament paperwork is evidence about its stated scope, not a test of the user's finished object.
- **INTERPRETATION; UNVERIFIABLE without defined use conditions:** The exact rate of brass or hardened-nozzle wear, plate damage, printing difficulty, and filament consumed by the proposed samples. “Almost no filament” cannot be quantified without a model and slicing settings; “small test pieces use little filament” is a reasonable qualitative intention.

**Production-only verification, INTERPRETATION:** The earlier videos, their description links, the forthcoming drying episode, the narrator's personal experience, and final spoken timing require channel records or the actual recording, not a printer experiment. They remain unverified as described above. No current menu path, slicer-setting name, historical date, place or person's name is asserted in the reviewed narration. Brand, product and material names used there were checked; no naming correction was found.
