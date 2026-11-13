# Fact-check: Which Filament Should You Use? (By Job)

## 1. Overall verdict

The job-first approach is sound, and most basic descriptions of PLA, PETG, ASA, nylon and TPU are supported by manufacturer documentation. The script needs corrections before publication because its car-mount, shelf-bracket and kitchen recommendations imply suitability that material names alone cannot establish, while the proposed test promises more than it measures. Keep the approachable voice, but distinguish material properties from finished-part performance and update the corresponding graphics.

Reviewed on November 12, 2026. Scope: every narration section and its visual directions; setup metadata was excluded. Repeated claims are grouped into single findings. Evidence is primarily manufacturer or government documentation, with one original creep study and publicly accessible ASTM descriptions; no forum/issue report or source-code evidence is relied upon. “OBSERVED FACT” means reported in the cited source, not independently reproduced here. No printer, slicer or physical experiment was run.

**Finding totals: 5 MUST FIX, 8 SHOULD FIX, 3 OPTIONAL.**

## 2. Findings ordered by severity

### 1. The food-contact recipe does not establish that the finished object is safe

**Grade: MUST FIX**  
**Label: OBSERVED FACT; INTERPRETATION**  
**Evidence: government documentation and manufacturer documentation.**

**Script, 6:25:** “For a quick job like a cookie cutter, use a filament with food-contact paperwork and a stainless steel nozzle, and wash it by hand.”  
**Repeated, 9:30:** “Kitchen: a filament with food-contact paperwork and a stainless nozzle.”  
**Visual:** “A cookie cutter with a green check.”

**Why:** FDA food-contact assessments depend on the substance's intended use, migration and exposure conditions. Documentation for a particular filament does not establish the cleanliness or suitability of any object printed from it. Prusa identifies additives, the printing process and cleaning as additional concerns, and treats cookie cutters conditionally. Stainless steel addresses one potential contamination source; handwashing is not evidence of validated cleaning. The introductory caveat is good, but the instructions and green check undo it. This does not mean every FDM cookie cutter is unsafe.

**Replacement, 6:25:** “For a cookie cutter, check food-contact paperwork, printing cleanliness and cleaning limits. A stainless nozzle and handwashing alone don't establish safety.”

**Replacement, 9:30:** “Kitchen: check the finished item's food-contact suitability, not just the spool and nozzle.”

**Visual correction:** Replace the green check with “FOOD CONTACT: VERIFY THE WHOLE PROCESS.” Keep the PLA dishwasher warning.

**Sources:** [FDA: food-contact substances and intended use](https://www.fda.gov/food/food-ingredients-packaging/food-packaging-other-substances-come-contact-food-information-consumers); [FDA: food types and conditions of use](https://www.fda.gov/food/packaging-food-contact-substances-fcs/food-types-conditions-use-food-contact-substances); [Prusa: Food safe FDM printing, Materials/Application/Nozzle](https://help.prusa3d.com/article/food-safe-fdm-printing_112313).

### 2. PETG is not a blanket recommendation for a car phone mount

**Grade: MUST FIX**  
**Label: OBSERVED FACT; INTERPRETATION**  
**Evidence: government documentation and manufacturer technical datasheets.**

**Script, 2:00:** “...so it can handle a warm car where PLA gives up.”  
**8:15:** “A phone mount for the car: it gets hot and it gets knocked, so PETG.”  
**9:30:** “A warm car or garage: PETG, or ASA if your printer can handle it.”

**Why:** The opening explicitly places the mount on a sunny dashboard. The National Weather Service reports dark dashboards can reach 180°F to more than 200°F, approximately 82°C to more than 93°C. That is surface temperature, not necessarily cabin air or the mount's measured temperature. Nevertheless, it can exceed PETG's tested heat resistance: Prusament reports an HDT of 154.4°F (68°C). ASA offers more margin, but is not automatically suitable either. The later categorical PETG pick contradicts the earlier advice to consider the worst conditions and load.

**Replacement, 2:00:** “PETG handles more warmth than PLA, but a sunlit dashboard can still be too hot.”

**Replacement, 8:15:** “A car phone mount: check peak heat and load. ASA may suit it, but test the actual mount.”

**Replacement, 9:30:** “A car or garage: choose for the measured heat and load, then test the part.”

**Visual correction:** Change the CAR MOUNT card from an unconditional PETG result to “CHECK HEAT + LOAD.” Apply that condition to the cheat-sheet row too.

**Sources:** [National Weather Service: How Fast Can the Sun Heat a Car?](https://www.weather.gov/oax/heatsafety); [Prusament PETG TDS v1.1, February 16, 2022, p. 2](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2023/10/9f8d2165-tds_prusament-petg_n_en.pdf); [Prusament ASA TDS, p. 2](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2024/05/bc8551ef-tds_prusament-asa_2024_en.pdf).

### 3. Flexing before failure does not make PETG a suitable shelf bracket

**Grade: MUST FIX**  
**Label: OBSERVED FACT; INTERPRETATION**  
**Evidence: original study and manufacturer technical documentation.**

**Script, 8:15:** “A shelf bracket that carries a load: it should flex before it fails, so PETG.”  
**Related, 0:30:** “Almost every filament question comes down to five things.”  
**Visual:** SHELF BRACKET lands on a spool.

**Why:** Impact toughness and sustained load capacity are different properties. An original PETG study measured time-dependent creep under constant stress. A shelf bracket also depends on its geometry, print orientation, layer bonding and attachments. PETG may work in a suitable design, but visible flex is neither a load rating nor a guaranteed warning before failure. The five questions omit load magnitude and duration, despite later making a structural recommendation.

**Replacement, 8:15:** “A shelf bracket: check load, print direction and long-term sag. Use a design with a verified load rating.”

**Replacement, setup:** “Start with five questions. For load-bearing parts, also check the load, how long it lasts, and the print direction.”

**Visual correction:** SHELF BRACKET should read “VERIFY LOAD CAPACITY,” with load and layer-direction symbols. Add a small “LOAD-BEARING? CHECK LOAD + TIME + ORIENTATION” prompt beside the five cards.

**Sources:** [Original study: Viscoelastic Creep of 3D-Printed Polyethylene Terephthalate Glycol Samples, Polymers 17(15), 2075 (2025)](https://www.mdpi.com/2073-4360/17/15/2075); [Bambu PETG Basic TDS, directional properties and final disclaimer](https://store.bblcdn.com/s1/default/cb94589bf7994fdcbfa833badefae9cd/Bambu_PETG_Basic_Technical_Data_Sheet.pdf).

### 4. The heat ladder needs a defined measurement, not an apparent operating limit

**Grade: MUST FIX**  
**Label: OBSERVED FACT; INTERPRETATION; CALCULATION**  
**Evidence: testing-organization documentation and manufacturer datasheets.**

**Script, 2:00:** “It softens at around a hundred and seventy-five Fahrenheit, about eighty Celsius...” and “ABS and ASA go higher, up to around two hundred and twelve Fahrenheit, that's a hundred Celsius.”  
**0:30:** “...the data sheet for your spool has the exact one.”  
**6:55:** “...that number beats any rule of thumb I can give you.”  
**Visual:** PLA 140°F / 60°C, PETG 175°F / 80°C, ABS and ASA 212°F / 100°C; “WORST DAY” marker.

**Why:** Softening, glass transition and heat deflection under load are different measurements. A datasheet may contain several thermal values, none being the exact failure temperature of the viewer's print. For example, Prusament ASA lists HDT at 199.4°F (93°C) under 0.45 MPa, but 186.8°F (86°C) under 1.80 MPa. Prusament PETG lists 154.4°F (68°C), below the script's approximate softening figure. These examples do not make every rough softening figure false; they make the ladder unsuitable for directly clearing a “worst day.” The existing warning about sagging before melting is correct and should stay.

**Replacement for the thermal comparison:** “PETG handles more heat than basic PLA. ABS and ASA generally go higher again. But softening points aren't safe working temperatures. Compare heat-deflection figures measured at the same load. Your print can sag below those figures, so test it under its real conditions.”

**Replacement, setup:** “Heat figures vary by brand and test method. Check your spool's data sheet, then test your part.”

**Replacement, 6:55:** “Check which heat test the sheet uses, and what load it applies.”

**Visual correction:** Use a qualitative ladder, “LOWER / INTERMEDIATE / HIGHER HEAT RESISTANCE,” plus “NOT OPERATING LIMITS.” If numbers are retained, identify specific products and a common test method/load. Do not combine ABS and ASA into one measured value without matching datasheets. For an exact conversion, 176°F equals 80°C; the spoken 175°F/about 80°C is acceptable rounding.

**Related engine sentence:** “Anything hotter than that...needs a specialty filament” should become: “For hotter jobs, check the actual temperature, load and exposure. An engine part needs an application-specific material, which might not be filament.”

**Sources:** [UL: Heat Resistance Tests for Plastics, Vicat and HDT definitions](https://www.ul.com/services/heat-resistance-tests-plastics); [Prusament PETG TDS, p. 2](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2023/10/9f8d2165-tds_prusament-petg_n_en.pdf); [Prusament ASA TDS, p. 2](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2024/05/bc8551ef-tds_prusament-asa_2024_en.pdf); [Bambu PETG Basic TDS: tested values are for comparison, with actual performance dependent on the print](https://store.bblcdn.com/s1/default/cb94589bf7994fdcbfa833badefae9cd/Bambu_PETG_Basic_Technical_Data_Sheet.pdf).

### 5. The “torture test” cannot establish the promised material ranking

**Grade: MUST FIX**  
**Label: INTERPRETATION; HYPOTHESIS; CALCULATION**  
**Evidence: ASTM standards descriptions, supported by the creep study; outcomes UNVERIFIABLE without testing.**

**Script, 8:55:** “Print one small part, about the size of a clip.” / “Bend it until it either flexes or snaps. Soak it overnight and check it again.” / “...it tells you more than any chart.” / “...the difference will be obvious.”  
**Section title:** “A TWO-MINUTE TORTURE TEST.”  
**Visual:** SUN, BEND and SOAK each have a check or cross for PLA and PETG.

**Why:** An unloaded clip may not sag despite being unsuitable under service load. Hand bending cannot isolate a material property without controlling shape, layer direction and loading. A specimen bent to failure is not an intact specimen for the subsequent soak test. Looking at a soaked print does not quantify water absorption, and one afternoon cannot establish long-term UV resistance, fatigue or creep. Both materials may pass an overnight soak or an insufficiently hot exposure. The promised difference and preassigned checks are unverified predictions. An afternoon plus overnight also cannot be two minutes of elapsed testing.

**Replacement:** “Print matching samples with the same shape, walls and layer direction. Use the right settings for each filament. Test separate pieces for heat, bending and soaking, so one test doesn't damage the next. For heat, copy the real load and record the temperature. Compare dimensions before and after soaking. These checks can reveal problems, but they don't prove long-term durability. Compare PLA and PETG, and report what actually happens.”

**Visual correction:** Rename the segment “A SIMPLE SCREENING TEST.” Show intact samples for each test, an unexposed comparison, temperature/load/time labels, and actual measured results. Do not preassign passes or failures. Wear eye protection during deliberate breakage, and test where a failure cannot drop a real load onto someone.

**Sources:** [ASTM D790: flexural testing](https://store.astm.org/standards/d790); [ASTM D570: water absorption depends on exposure, geometry and material](https://store.astm.org/standards/d570); [PETG creep study](https://www.mdpi.com/2073-4360/17/15/2075); [NIOSH safe 3D-printing guide, post-processing controls and eye protection](https://www.cdc.gov/niosh/docs/2024-103/pdfs/2024-103.pdf). Only the accessible ASTM descriptions were reviewed, not the paywalled full standards.

### 6. The enclosure graphic leaves out emissions control

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT; INTERPRETATION**  
**Evidence: government safety documentation and a government report of original workplace research.**

**Script, 6:00:** “...they give off fumes, which is why makers recommend an enclosure and good ventilation.”  
**Visual:** “An enclosure drops over a printer.”

**Why:** Mentioning ventilation is good. However, the only shown action is enclosing the printer, and later advice presents an enclosure as the gate to advanced materials. A heat-retaining enclosure is not necessarily effective emissions control. PLA also emits particles and organic compounds, even though some materials have lower emissions than others. NIOSH recommends appropriate source controls, including local exhaust or ventilated/filtered containment.

**Replacement:** “ABS and ASA need warmth to limit warping, plus suitable ventilation for emissions. Plan ventilation for every filament, including PLA.”

**Visual correction:** Show controlled exhaust or a suitable filtration system as well as the enclosure. Label the two functions “WARP CONTROL” and “EMISSIONS CONTROL.”

**Sources:** [NIOSH: Approaches to Safe 3D Printing](https://www.cdc.gov/niosh/docs/2024-103/pdfs/2024-103.pdf); [NIOSH: Characterizing 3D Printing Emissions and Controls in an Office Environment](https://www.cdc.gov/niosh/bulletin/2018/3d-printing.html).

### 7. Nylon does not always require an enclosure, and difficulty is not a fixed ladder

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT; INTERPRETATION**  
**Evidence: manufacturer documentation.**

**Script, 6:00:** “Nylon is the hardest of the common ones...” / “If your printer has no enclosure, skip ABS, ASA and nylon until you do.”  
**Visual:** PLA, PETG, TPU, ABS/ASA, nylon in a strict difficulty order.

**Why:** Prusa explicitly documents filled nylons that can print without an enclosure. Polymaker's CoPA FAQ also describes open printing, although another panel on that page recommends an enclosure, so that page is internally inconsistent. Neither supports a universal prohibition. Very soft TPU can be more challenging than an easy-print nylon formulation on a particular machine. An enclosure also does not establish adequate nozzle temperature, bed compatibility or moisture control.

**Replacement:** “ABS, ASA and many nylons benefit from an enclosure. Check your exact filament and printer, because some nylons print in the open. Difficulty depends on the formulation and your setup.”

**Visual correction:** Label the ladder “TYPICAL CHALLENGES,” or use cards: “TPU: FEEDING,” “ABS/ASA: WARPING,” “NYLON: DRYING + HEAT.” Include “CHECK MANUFACTURER REQUIREMENTS.”

**Sources:** [Prusa: Polyamide, high ambient temperature section](https://help.prusa3d.com/article/polyamide-nylon_167188); [Polymaker: CoPA printing requirements and FAQ](https://shop.polymaker.com/products/polymide-copa); [Prusa: Flexible materials](https://help.prusa3d.com/article/flexible-materials_2057).

### 8. Chopped carbon fiber does not guarantee lighter parts or a matte finish

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT; INTERPRETATION**  
**Evidence: manufacturer technical documentation and manufacturer-authored explanatory article.**

**Script, 5:20:** “For parts that need to be stiff and light...there are carbon fiber blends.” / “The fibers make the part stiffer and give it a matte finish.”  
**Repeated, 9:30:** “Stiff, light parts: a carbon fiber blend...”

**Why:** Reinforcement benefits depend on the base polymer and formulation. Prusa identifies a PETG carbon-fiber product filled for appearance rather than structural improvement. Bambu describes PETG-CF as glossy, not matte. Its PETG-CF and cited PETG Basic both have a density of 1.25 g/cm³, so identical solid volumes are not lighter merely because one contains fiber. Greater stiffness may allow a lighter redesigned part, but strength, impact behavior and layer bonding still need checking.

**Replacement, 5:20:** “Carbon fiber blends can add stiffness. Some give a matte finish, but others are glossy. Lighter parts need the right material and design.”

**Replacement, 9:30:** “Stiffer parts: a suitable carbon fiber blend, with a hardened nozzle.”

**Visual correction:** The chopped-fiber drawing and drone example are reasonable. Avoid a universal weight reduction or matte-finish cue. Label the nozzle comparison “WEAR RESISTANCE,” without implying an unlimited wear-free life.

**Sources:** [Prusa: Composite materials](https://help.prusa3d.com/article/composite-materials-filled-with-carbon-kevlar-or-glass_167387); [Bambu: Carbon Fiber Filaments, May 19, 2023](https://blog.bambulab.com/bambu-carbon-fiber-filaments/); [Bambu PETG-CF manufacturer storefront, density and finish](https://bambulab-us.myshopify.com/products/petg-cf); [Bambu PETG Basic TDS, density](https://store.bblcdn.com/s1/default/cb94589bf7994fdcbfa833badefae9cd/Bambu_PETG_Basic_Technical_Data_Sheet.pdf).

### 9. Shore A is common for TPU, but it is not the only scale

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence: manufacturer datasheet and hardness-scale documentation.**

**Script, 4:25:** “Softness is rated in Shore A, where lower numbers are softer...”  
**6:55:** “Flexible filaments list a Shore A hardness.”

**Why:** Harder TPU grades can use Shore D. Ultrafuse TPU 64D is a direct counterexample. Lower numbers indicate softer material within the same scale; an A value cannot be ranked against a D value by number alone. The script's elastic behavior and softer-filament printing advice are otherwise reasonable for the flexible TPU examples.

**Replacement, 4:25:** “TPU hardness often uses Shore A. Lower numbers mean softer material on that scale. Harder grades may use Shore D.”

**Replacement, 6:55:** “Flexible filaments list hardness, often Shore A, sometimes Shore D.”

**Visual correction:** Keep the A scale labeled explicitly. Change the spool callout to “SHORE HARDNESS: CHECK A OR D.”

**Sources:** [Ultrafuse TPU 64D technical datasheet, Shore D hardness](https://move.forward-am.com/hubfs/AES%20Documentation/Flexible%20Filaments/TPU%2064D/TDS/Ultrafuse_TPU_64D_TDS_EN_v1.1.pdf); [Smooth-On: Shore hardness scales](https://www.smooth-on.com/assets/pdf/durometer_chart.pdf).

### 10. A dry nylon spool does not settle the finished gear's performance

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT; INTERPRETATION**  
**Evidence: manufacturer documentation.**

**Script, 3:35:** “Dry it first, and store it sealed.”  
**8:15:** “A small gear or hinge that rubs all day: that's wear, so nylon, as long as the spool is dry.”

**Why:** Drying before extrusion is sound. Nylon can also absorb moisture after printing, changing dimensions, stiffness and toughness. That matters for gear clearances and hinges. Polymaker documents substantial formulation differences, including lower moisture sensitivity for some PA12 products than PA6 products. Dry feedstock and a conditioned finished part are different states.

**Replacement, 3:35:** “Dry it as the maker recommends, then store it sealed with desiccant. For long prints, keep the feed dry too.”

**Replacement, 8:15:** “A rubbing gear or hinge: nylon's worth considering. Print it dry, then check its fit and performance in service.”

**Visual correction:** Keep the moisture-absorbing spool illustration, but add a finished gear with “MOISTURE CAN CHANGE FIT.”

**Sources:** [Polymaker: Moisture Conditioning](https://wiki.polymaker.com/printing-tips/post-processing/moisture-conditioning); [Polymaker: Wet Filament, drying and storage](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament).

### 11. The closing “everything” contradicts the script's own limits

**Grade: SHOULD FIX**  
**Label: INTERPRETATION, grounded in OBSERVED FACT**  
**Evidence: manufacturer documentation.**

**Script, 10:05:** “...PETG covers everything that gets warm, wet or bumped.”

**Why:** “Everything” includes the dashboard, sustained loads and tougher service conditions discussed earlier. Calling the two-spool choice a personal opinion does not make that factual universal accurate. The overall PLA-plus-PETG recommendation is reasonable and does not need to be removed.

**Replacement:** “PLA covers the shelf and the desk, and PETG covers plenty of everyday parts that get warm, wet or bumped.”

**Visual correction:** The two glowing spools are fine. Avoid an “ALL JOBS” label or universal checkmark.

**Sources:** [Prusa: PETG, uses and limits](https://help.prusa3d.com/article/petg_2059); [Bambu PETG Basic TDS, thermal limits and actual-print disclaimer](https://store.bblcdn.com/s1/default/cb94589bf7994fdcbfa833badefae9cd/Bambu_PETG_Basic_Technical_Data_Sheet.pdf).

### 12. References to existing channel videos and description links are unverified

**Grade: SHOULD FIX**  
**Label: HYPOTHESIS; status UNVERIFIABLE**  
**Evidence: supplied script only; no identified external source verifies the links.**

**Script:** 3:35 build-plate and stringing videos; 4:25 plate-adhesion video; 5:20 nozzle video; 6:25 food-safe video, with claims that videos are linked in the description.

**Why:** No video URLs or finished description were supplied. Web searching did not establish the exact videos and promised links. This is not evidence that the videos do not exist. It is a publication check that remains open, especially where a safety explanation is deferred to another video.

**Replacement if links cannot be confirmed:** At 3:35, “Follow your plate maker's advice for PETG, and tune stringing with a dry spool.” At 4:25, “Follow your plate maker's release-layer advice.” At 5:20, “Check your nozzle's material before printing abrasive blends.” At 6:25, use finding 1's complete food-contact advice and remove the link promise.

**Visual correction:** Use actual verified video titles and thumbnails only after the destinations are confirmed.

**Source URLs:** None supplied or independently identified for the channel references. Technical fallback wording is supported by [Prusa: PETG](https://help.prusa3d.com/article/petg_2059), [Prusa: Flexible materials](https://help.prusa3d.com/article/flexible-materials_2057), and [E3D: abrasive filament and nozzles](https://e3d-online.com/blogs/news/are-abrasives-killing-your-nozzle). Those sources do not verify the channel's videos.

### 13. Chapter 7's timestamps imply an abrupt doubling of narration speed

**Grade: SHOULD FIX**  
**Label: CALCULATION; INTERPRETATION**  
**Evidence: direct word count and timestamps in the supplied script.**

**Section:** 6:00 “HOW HARD IS IT TO PRINT?” to 6:25 “FOOD AND THE KITCHEN.”

**Why:** The section contains 136 whitespace-delimited spoken words in 25 seconds: 326.4 words per minute. Chapter 6 immediately before it needs 163.5 words per minute. This leaves Chapter 7 unusually compressed, with no allowance for the graphic or pauses. It does not prove a voice cannot read that fast; it identifies an internal production mismatch.

**Replacement:** Keep the corrected narration and retime this chapter after recording. At an illustrative 160 words per minute, the existing text needs 51 seconds, so the next chapter would start around 6:51, not 6:25. Shift subsequent timestamps to match the final recording.

**Visual correction:** Give the difficulty and ventilation graphics time to register; do not force them into the current 25-second slot.

**Source URLs:** Not applicable. The source is the supplied script, and arithmetic appears below. No recording was generated or timed.

### 14. “Saves people the most money” has no evidence

**Grade: OPTIONAL**  
**Label: HYPOTHESIS; status UNVERIFIABLE**  
**Evidence: no comparative savings study or channel data supplied or verified.**

**Script, 5:10:** “Next comes the part that saves people the most money.”

**Why:** This is a measurable superlative without a comparison or evidence. The broader point about checking printer compatibility is supported, and works without the savings ranking.

**Replacement:** “Next comes a check that can save you from buying filament your printer can't handle.”

**Visual correction:** None needed.

**Sources:** [Prusa's material/hardware guide](https://help.prusa3d.com/filament-material-guide) supports compatibility checks, not the “most money” claim.

### 15. Printing several basic spools is not a prerequisite for diagnosing a failure

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence: manufacturer troubleshooting documentation; no evidence establishes the claimed prerequisite.**

**Script, 7:35:** “...buying something exotic before you've printed a few good spools of PLA and PETG, which means you can't tell whether a failure is the filament or your settings.”

**Why:** Familiarity helps, but spool consumption does not determine whether someone can diagnose a problem. The causal “which means you can't” is too absolute. The author's experience claim, “three mistakes I see a lot,” also cannot be independently checked from the supplied material.

**Replacement:** “The second is buying something exotic before you've got reliable results with a basic filament. That can make troubleshooting harder.”

**Visual correction:** The EXOTIC FIRST card can stay as advice rather than a universal rule.

**Sources:** [Polymaker: Test Prints](https://wiki.polymaker.com/printing-tips/by-material-type/test-prints); [Polymaker: Wet Filament](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament). These document diagnostic checks, not a required number of completed spools.

### 16. The household windowsill temperature is plausible but not verified

**Grade: OPTIONAL**  
**Label: HYPOTHESIS; status UNVERIFIABLE for the stated setting**  
**Evidence: government documentation supports car-surface heating; no inspected primary source establishes the household windowsill threshold.**

**Script, 1:10:** “A closed car or a sunny windowsill can get there in summer.”  
**Visual:** Both car and windowsill glow beside the 140°F / 60°C bar.

**Why:** The car example is well supported. The particular windowsill or printed part's temperature depends on sunlight, glazing, color, ventilation and location; no measurements are supplied. Do not present the household setting as a measured 140°F (60°C) example merely by borrowing the car evidence.

**Replacement:** “A closed car can get that hot in summer. Check the actual temperature wherever the part will live.”

**Visual correction:** Keep the car. Remove the implied numeric reading for the windowsill unless measured footage supports it.

**Source:** [National Weather Service: solar heating of car surfaces](https://www.weather.gov/oax/heatsafety). This source does not verify a household windowsill reaching the stated temperature.

## 3. Claims that check out

These are source-supported descriptions or reasonable recommendations, not guarantees about every brand or printed object. Findings above address the qualifications that materially affect the advice.

| Claim or section | Label and evidence type | Assessment and source |
|---|---|---|
| Hook: a PLA dashboard mount can deform in sun | INTERPRETATION from government/manufacturer documentation | Physically supported by dashboard temperatures and basic PLA's heat limitations. “Can” is appropriate; the exact droop and elapsed time need demonstration. [NWS](https://www.weather.gov/oax/heatsafety), [Prusa PLA](https://help.prusa3d.com/article/pla_2062). |
| 1:10: PLA from corn/sugarcane; low printing temperatures, low warping, good detail and low cost | OBSERVED FACT, manufacturer documentation | Supported for ordinary PLA. Display models and low-stress prototypes are appropriate examples. [NatureWorks production process](https://natureworksllc.com/technologies-and-products/ingeo-technology), [Prusa PLA](https://help.prusa3d.com/article/pla_2062). |
| 1:10 and 2:00: basic PLA softening around 140°F (60°C); softening is not melting | OBSERVED FACT, manufacturer documentation | Reasonable approximate warning. The use of a softening figure as an operating limit is the separate problem in finding 4. [Prusa PLA](https://help.prusa3d.com/article/pla_2062). |
| 2:55: ASA is related to ABS, resists UV/weathering better and suits outdoor parts | OBSERVED FACT, manufacturer documentation; applications are INTERPRETATION | ASA is a reasonable garden/mailbox/trim candidate. The graphic illustrates resistance, not permanent color retention or guaranteed PLA collapse. [Prusa ASA](https://help.prusa3d.com/article/asa_1809), [Prusa ABS](https://help.prusa3d.com/article/abs_2058). |
| 2:55: PETG for shaded outdoor locations; avoid basic PLA in hot sun | INTERPRETATION from manufacturer documentation | Conservative recommendations. Shade is not a universal requirement for PETG, but the script says it “can work” there, which is defensible. [Prusa PETG](https://help.prusa3d.com/article/petg_2059), [Prusa PLA](https://help.prusa3d.com/article/pla_2062). |
| 3:35: ordinary PLA is stiff/brittle; PETG is a tougher, more yielding candidate for bumped holders and brackets | OBSERVED FACT, manufacturer documentation; job picks are INTERPRETATION | Broad material tendency supported. Do not read the different PLA clip and PETG bracket graphics as a controlled comparison of identical designs. [Prusa PLA](https://help.prusa3d.com/article/pla_2062), [Prusa PETG](https://help.prusa3d.com/article/petg_2059). |
| 3:35: PETG can string and adhere strongly enough to damage a smooth sheet; glue can act as a separator | OBSERVED FACT, manufacturer documentation | Supported, particularly for smooth PEI. Follow the specific plate's instructions. [Prusa PETG, printing tips](https://help.prusa3d.com/article/petg_2059). |
| 3:35: nylon has low friction and abrasion resistance; damp feedstock can pop and produce weaker prints | OBSERVED FACT, manufacturer documentation | Supports nylon as a candidate for gears and rubbing parts, without establishing “usual choice” as a market statistic. [Prusa nylon](https://help.prusa3d.com/article/polyamide-nylon_167188), [Polymaker wet-filament symptoms](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament). |
| 4:25: TPU suits compliant parts; softer grades are harder to feed; slower printing and direct drive help; strong bed adhesion is possible | OBSERVED FACT, manufacturer documentation; case/gasket/tire/foot choices are INTERPRETATION | Supported general advice. Bowden printing is possible; the script only says direct drive handles it better. “Springs right back” works as ordinary elastic-behavior narration, not an unlimited-strain or lifetime guarantee. [UltiMaker TPU guidance](https://ultimaker.com/learn/printing-with-tpu-best-practices-for-flexible-success/), [Prusa flexible materials](https://help.prusa3d.com/article/flexible-materials_2057). |
| 5:20: chopped fibers in polymer; abrasive blends wear brass; hardened steel is an appropriate option; supplied nozzles differ | OBSERVED FACT, manufacturer documentation and manufacturer-reported wear testing | Supported. The nozzle animation is illustrative, not a measured life comparison. [Bambu carbon-fiber explanation](https://blog.bambulab.com/bambu-carbon-fiber-filaments/), [E3D wear tests](https://e3d-online.com/blogs/news/are-abrasives-killing-your-nozzle), [Bambu X1/X1C manual](https://cdn1.bambulab.com/documentation/quick-start-2024-01-17/Quick-Start-X1%26X1C_en.pdf). |
| 1:10 and 5:20: basic PLA is inexpensive; nylon and carbon-fiber products can cost more | OBSERVED FACT for examples; INTERPRETATION for the price tendency | Manufacturer examples support the budgeting advice, not a market-wide cheapest ranking. Polymaker lists PLA at $19.99 for the selected 1 kg variant and CoPA at $49.99 for 0.75 kg; both were marked unavailable. Bambu lists PETG-CF at $34.99. Prices are a dated snapshot, not a purchase quote. [PLA](https://shop.polymaker.com/products/polylite-pla), [CoPA](https://shop.polymaker.com/products/polymide-copa), [PETG-CF](https://bambulab-us.myshopify.com/products/petg-cf). |
| 6:00: PLA/PETG are accessible starting materials; ABS/ASA warp and require emissions precautions | OBSERVED FACT, manufacturer documentation | Supported. “PLA is easiest” and the two-spool starting advice are acceptable informal recommendations; formulation and machine matter. [Prusa material guide](https://help.prusa3d.com/filament-material-guide), [Prusa ABS](https://help.prusa3d.com/article/abs_2058), [Prusa ASA](https://help.prusa3d.com/article/asa_1809). |
| 6:25: ordinary PLA should be kept out of a dishwasher | INTERPRETATION from manufacturer documentation | Sound practical warning: dishwasher temperatures can overlap ordinary PLA's softening region. It is not a claim that every cycle deforms every PLA object. [GE dishwasher guidance](https://www.geappliances.com/ge/service-and-support/faq-dishwasher.htm), [Prusa PLA](https://help.prusa3d.com/article/pla_2062). |
| 6:55: inspect printing/bed/drying instructions and the exact product's datasheet; formulations differ | OBSERVED FACT, manufacturer documentation | Supported. Label contents vary, so “look for” is appropriate. The imaginary label is fine if actual temperatures later shown follow Fahrenheit-first order. [Prusa material guide](https://help.prusa3d.com/filament-material-guide), [Bambu PETG Basic TDS](https://store.bblcdn.com/s1/default/cb94589bf7994fdcbfa833badefae9cd/Bambu_PETG_Basic_Technical_Data_Sheet.pdf). |
| 7:35, 8:15, 9:30, 10:05: choose for service conditions; PLA organizer, ASA outdoor fixture, TPU foot, nylon rubbing part; personal PLA/PETG preference | INTERPRETATION supported by the documentation above | Reasonable candidate choices. Apply findings 1–4 and 8–11 to the repeated car, structural, kitchen, carbon-fiber and nylon claims. Testing a small sample before committing is sensible advice; it assumes access to sample filament. |
| 10:05: filament absorbs atmospheric moisture, with differing sensitivity | OBSERVED FACT, manufacturer documentation | Supported; moisture sensitivity is not identical across polymers. [Prusa drying guide](https://help.prusa3d.com/article/drying-filament_332086). |

**Coverage and visual consistency:** All 18 narration/visual pairs were reviewed. Five question cards, three mistake cards, six job cards and two featured spools match their spoken counts. Four decorative spools in the title do not claim there are only four materials. The direct-drive/Bowden comparison is conceptually correct; no angles or angle references appear in the script. Generic icons, product examples and the outro have no additional factual quantities. The promised next video and author opinions are editorial intentions, not independently verifiable facts.

## 4. Calculations rechecked

**Label: CALCULATION.** Calculations were independently recomputed. Temperature conversions use °F = (°C × 9/5) + 32 and °C = (°F − 32) × 5/9. Fahrenheit is listed first throughout this report.

| Item | Arithmetic | Result |
|---|---|---|
| PLA pair | (60 × 9/5) + 32 = 108 + 32 | 140°F = 60°C. Correct. |
| PETG pair | (175 − 32) × 5/9 = 143 × 5/9 = 79.444… | 175°F ≈ 79.4°C. “About 80°C” is acceptable. |
| Exact PETG graphic conversion | (80 × 9/5) + 32 = 144 + 32 | 176°F = 80°C. Prefer this if displaying an exact pair. |
| ABS/ASA pair | (100 × 9/5) + 32 = 180 + 32 | 212°F = 100°C. Conversion correct; thermal meaning needs finding 4's fix. |
| Cited PETG HDT | (68 × 9/5) + 32 = 122.4 + 32 | 154.4°F = 68°C. |
| Cited ASA HDT at 0.45 MPa | (93 × 9/5) + 32 = 167.4 + 32 | 199.4°F = 93°C. |
| Cited ASA HDT at 1.80 MPa | (86 × 9/5) + 32 = 154.8 + 32 | 186.8°F = 86°C. |
| NWS dashboard range | (180 − 32) × 5/9 = 82.222…; (200 − 32) × 5/9 = 93.333… | 180°F to over 200°F ≈ 82°C to over 93°C. |
| Identical solid PETG/PETG-CF volume | m = density × volume; 1.25 × V versus 1.25 × V | Equal mass for equal solid volumes using those two published densities. No automatic weight saving. |
| Selected PLA price per mass | $19.99 ÷ 1 kg | $19.99/kg before other charges or discounts. |
| Selected CoPA price per mass | $49.99 ÷ 0.75 kg = $66.653…/kg | Approximately $66.65/kg. This example supports “costs more,” not a market average. |
| Chapter 6 speaking rate | 6:00 − 5:20 = 40 s; 109 ÷ 40 × 60 | 163.5 words/minute. |
| Chapter 7 speaking rate | 6:25 − 6:00 = 25 s; 136 ÷ 25 × 60 | 326.4 words/minute. |
| Rate comparison | 326.4 ÷ 163.5 = 1.996… | Chapter 7 requires almost twice Chapter 6's rate. |
| Illustrative Chapter 7 duration | 136 ÷ 160 × 60 = 51 s | At an assumed 160 words/minute, next chapter starts at 6:51. This is an example, not a measured voice duration. |
| “Two-minute” test | Elapsed time = an afternoon + an overnight soak + handling/printing | Exact duration is unspecified, but the described elapsed time necessarily exceeds two minutes. |

Word counts use whitespace-separated narration words, omit “(pause)” directions, and exclude headings and visual text. No speaking-rate benchmark is being claimed. All explicitly paired script temperatures already put Fahrenheit first. There are no other numerical calculations, loads, dimensional values or angular claims in the narration to recompute.

## 5. What cannot be verified without a real demonstration

**Label: HYPOTHESIS; status UNVERIFIABLE for the proposed specific outcomes.** The sources establish material behavior and test-method limitations, not results for the script's unspecified models.

- **Dashboard or windowsill sag:** The actual brand, color, geometry, layer direction, load, measured part temperature and exposure time are unknown. Film or label the opening as an illustration unless it records a real test.
- **PLA clip snapping versus PETG bracket surviving:** Different objects confound material and design. A controlled comparison needs matching geometry, documented print conditions, loading direction and repeated specimens.
- **SUN/BEND/SOAK passes and failures:** No measured outcomes were supplied. Use separate specimens and an unexposed comparison; do not infer absorbed-water percentage from appearance alone.
- **Shelf bracket and phone-mount suitability:** A brief demonstration can expose failure, but cannot establish a safe working load, repeated-use life or worst-season performance.
- **ASA color retention, nylon wear life, TPU rebound and carbon-fiber stiffness/weight advantage:** These require specified formulations, designs and relevant measurements. An overnight soak cannot replace weathering, wear, cyclic loading or creep evaluation.
- **The printed kitchen item's food-contact suitability:** Neither appearance nor a successful cookie-cutting demonstration establishes migration or cleanability. Relevant documentation and appropriate validation are needed.

The exact linked videos, the author's experience and the final voice timing are also unverified, but those require publication assets or a recording rather than a printer experiment.
