# Fact-check: Which PLA Should You Buy for Your New 3D Printer?

## 1. Overall verdict

The Short is broadly sound beginner advice, but the promise that plain PLA prints at a printer's full speed must change. The Plus/Tough recommendation should acknowledge product differences and limit the brackets-and-clips advice to undemanding uses; making the sample-filament opening conditional is optional. The supplied companion covers the promised six purchases and the same filament choices, while the Short's unspecified graphic pills cannot yet be checked in full.

Reviewed on December 21, 2026. Scope: all narration and the visual direction in `script.md`, excluding setup metadata. `companion.md` was used only for coverage and consistency, without searching for or independently fact-checking the published video. External evidence below is manufacturer documentation, including manufacturer-reported testing; no forum reports, source-code inspection, or independent experimental studies underpin the conclusions.

## 2. Findings ordered by severity

### 1. Plain PLA does not guarantee a printer's maximum speed

**Quote:** “It's cheap, it comes in loads of colors, and it prints at your printer's full speed.”

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence type: Official slicer documentation and manufacturer product documentation.**

**Why:** Prusa documents that actual extrusion speed is constrained by material flow, the hotend, cooling, and individual feature settings. Bambu's PLA Basic page itself recommends a printing speed below 300 mm/s. Calling a filament “Basic” therefore does not establish that it supports an unspecified printer's maximum speed. The price and color clauses are fine.

**Replacement:** “It's cheap, it comes in loads of colors, and it's easy to print. Use your slicer's profile for that filament.”

**Visual:** If the Basic spool's unspecified pills include “FULL SPEED,” replace that pill with “EASY TO PRINT.” The companion repeats the speed claim, but repetition does not validate it; this finding concerns the Short.

**Sources:** [Prusa: Max volumetric speed, especially “What determines the final print speed?”](https://help.prusa3d.com/article/max-volumetric-speed_127176); [Bambu PLA Basic: Recommended Printing Settings](https://bambulab-us.myshopify.com/products/pla-basic-filament).

### 2. Tougher PLA is not a blanket qualification for brackets and clips

**Quote:** “PLA Plus and PLA Tough are a bit less brittle, so they bend a little before they snap. They're good for brackets and clips.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type: Manufacturer guidance and technical data sheets reporting standardized tests.**

**Why:** Improved toughness is a supported design aim, so the basic comparison need not be removed. However, a Plus/Tough label alone does not establish how a particular printed clip will bend or whether a bracket will withstand its working conditions. eSUN explicitly advises selecting functional parts by load, temperature, orientation, and layer adhesion. Its PLA+ sheet reports different elongation in the print plane and between layers, and leaves continuous-service temperature unspecified. Bambu also reports product-specific properties for Tough+, rather than a universal performance class.

The relevant missing fact is that improved toughness does not automatically provide heat resistance or suitability for heavy sustained loads. This matters because brackets and clips are the Short's explicit functional recommendation. The companion already supplies a general PLA heat warning and notes that blends differ by brand; the Short loses both qualifications.

**Replacement:** “PLA Plus and Tough aim to resist breaking, but blends vary. They're useful for small brackets and clips, away from heat and heavy loads.”

**Visual:** Suitable concise pills are “TOUGHER BLENDS” and “LIGHT-DUTY PARTS.” Avoid a graphic that promises a particular bend angle or safe load for every Plus/Tough product.

**Sources:** [eSUN: PLA comparisons, especially functional-parts guidance](https://eu.esun3d.com/wiki/pla-vs-pla-plus-vs-pla-basic); [eSUN PLA+ technical data sheet, February 2026, pages 1–2](https://uk.esun3d.com/media/esun/catalog/certification/product/PLA/PLA_-TDS-en.pdf); [Bambu PLA Tough+ technical data sheet, properties and specimen conditions](https://store.bblcdn.com/s7/default/80a85371db2e40bda97069d283fed76c/BambuPLA_Tough_TechnicalData_Sheet_%282%29.pdf).

### 3. The opening assumes the viewer received a small sample

**Quote:** “Your new 3D printer came with a little sample of filament, and it runs out fast.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence type: Manufacturer box-contents documentation; comparison with the supplied companion.**

**Why:** This is a plausible audience hook: Bambu lists a 20 g filament sample with its A1 mini. But the viewer's printer and bundle are unspecified, and how quickly the sample runs out depends on what they print. **UNVERIFIABLE for the individual viewer.** The companion uses the more accurate conditional, “If your printer came with a small sample.” No precise sample lifetime is claimed, so this is a minor scope issue.

**Replacement:** “If your new printer came with just a little filament sample, you could soon need more. So which PLA should you buy?”

This replaces the opening and its following question together, preserving their approximate length.

**Source:** [Bambu A1 mini: What's in the box](https://bambu-lab-uk.myshopify.com/products/a1-mini). Local comparison: `companion.md`, “1. MORE FILAMENT.”

## 3. Claims that check out

| Claim or section | Label and evidence type | Assessment and source |
|---|---|---|
| Plain PLA is an everyday choice, sometimes sold as PLA Basic; it is cheap and available in many colors. | **OBSERVED FACT**; manufacturer documentation. | Prusa identifies PLA as inexpensive and suitable for beginners and ordinary models. Bambu uses “PLA Basic” and lists numerous colors. “Cheap” is reasonable qualitative wording, not a guaranteed price. [Prusa PLA guide](https://help.prusa3d.com/article/pla_2062); [Bambu PLA Basic](https://bambulab-us.myshopify.com/products/pla-basic-filament). |
| Plus/Tough blends are intended to reduce brittleness. | **OBSERVED FACT**; manufacturer guidance and technical data. | The tougher-material design aim is supported. Finding 2 concerns extrapolating it to guaranteed bending behavior and unrestricted applications. [eSUN comparison](https://eu.esun3d.com/wiki/pla-vs-pla-plus-vs-pla-basic); [Bambu Tough+ data](https://store.bblcdn.com/s7/default/80a85371db2e40bda97069d283fed76c/BambuPLA_Tough_TechnicalData_Sheet_%282%29.pdf). |
| Silk PLA looks shiny, almost metallic, and suits vases and decorations. | **OBSERVED FACT** for finish and intended decorative use; **INTERPRETATION** for the metallic analogy and application choice. Manufacturer documentation. | Bambu describes a glossy silk appearance and decorative applications. “Almost like metal” describes appearance, not composition or metal-like strength. No claim of a watertight vase is made. [Bambu PLA Silk](https://bambu-lab-uk.myshopify.com/products/pla-silk). |
| Silk “usually prints slower” and is “often weaker.” | **INTERPRETATION**; manufacturer print guidance and reported mechanical properties. | Reasonable beginner shorthand with the existing qualifiers. Bambu recommends slower outer walls for gloss and reports lower tensile strength for its Silk than its Basic. Polymaker also recommends reducing speed when shine suffers and says its improved silk is not intended for high-load parts. This supports the practical advice, not a quantified market-wide frequency or inferiority in every strength test. [Bambu Silk](https://bambu-lab-uk.myshopify.com/products/pla-silk); [Bambu Basic](https://bambulab-us.myshopify.com/products/pla-basic-filament); [Polymaker Silk, Printing Tips and FAQ](https://shop.polymaker.com/products/silk-pla?variant=43637561196601). |
| Carbon-fiber PLA is stiff, matte, and needs a hardened nozzle. | **OBSERVED FACT**; manufacturer documentation. | Bambu describes stiffness and a matte finish and recommends hardened steel nozzles. Prusa explains the abrasion from carbon-fiber fillers. “Hardened nozzle” is sound beginner advice; the Short does not claim that CF is tougher or stronger in every direction. [Bambu PLA-CF](https://bambu-lab-global.myshopify.com/en-nz/products/pla-cf); [Prusa composite-material guide](https://help.prusa3d.com/article/composite-materials-filled-with-carbon-kevlar-or-glass_167387?product=plus-1-75-mm). |
| Start with plain PLA and a Plus/Tough roll; leave silk and CF until later. | **INTERPRETATION**; editorial purchasing advice informed by manufacturer guidance. | A defensible recommendation, not a measurable necessity. Prusa supports PLA as a beginner material. The companion gives the same sequence, making the extra Plus/Tough roll conditional on wanting useful parts. That difference is a stronger purchasing preference in the Short, not a contradictory material fact. [Prusa PLA guide](https://help.prusa3d.com/article/pla_2062); local `companion.md`, “1. MORE FILAMENT.” |
| “That's one of six things worth buying … The full video is on the channel.” | **OBSERVED FACT** for companion coverage; **INTERPRETATION** for “worth buying.” Evidence: supplied script documentation and the user's publication statement. | The companion has six numbered purchases, starting with more filament, and discusses all four PLA groups. The Short promises no missing topic. Publication is accepted from the user's statement; the channel was not searched. |
| Four labeled spools, an advice card, and an end card returning to plain PLA. | **OBSERVED FACT** for the written visual direction; **INTERPRETATION** for its consistency. Evidence: supplied scripts. | Basic, Plus/Tough, Silk, and CF match the four narration groups. Grouping Plus and Tough on one spool is understandable; it should not imply identical formulations. Returning to plain PLA matches the recommendation. Exact pills and card wording remain unspecified. |

## 4. Calculations rechecked

- **CALCULATION — Companion count:** more filament (1) + digital calipers (1) + hand tools (1) + dry storage/drying (1) + plate care/spare plate (1) + extra nozzles (1) = **6** numbered purchases. The Short's “one of six” is correct. Evidence: the six numbered sections of `companion.md`.
- **CALCULATION — Visual count:** Basic (1) + Plus/Tough grouped together (1) + Silk (1) + CF (1) = **4** spools. The Short's visual direction is internally consistent.
- **CALCULATION — Evidence cross-check, not a number spoken in the Short:** Bambu's cited product pages report tensile strengths of 35 MPa for Basic and 27 MPa for Silk. The nominal difference is **35 − 27 = 8 MPa**, or **8 ÷ 35 × 100 = 22.9%** below Basic. These are manufacturer-reported nominal values, not an independently measured difference or a universal silk penalty. Do not add that percentage to the Short. [Basic properties](https://bambulab-us.myshopify.com/products/pla-basic-filament); [Silk properties](https://bambu-lab-uk.myshopify.com/products/pla-silk).
- **OBSERVED FACT — Scope check:** The Short contains no temperature values, unit conversions, angles, load figures, prices, or duration calculations. Fahrenheit-first ordering therefore has no violation here. The companion's unrelated numerical claims were not audited.

## 5. What cannot be verified without a real demonstration

No printer, slicer, or physical experiment was run. The Short proposes graphics, not a measurement procedure.

- **HYPOTHESIS — UNVERIFIABLE for the intended setup:** How long the viewer's sample lasts. Establishing that requires the actual sample mass and the chosen print's material consumption; “fast” has no defined duration.
- **HYPOTHESIS — UNVERIFIABLE for an unspecified product and part:** How far a Plus/Tough clip bends before breaking, how much a bracket supports, and how a chosen silk compares mechanically. A hand-bending demonstration could illustrate one specimen, but could not establish a whole material category's strength. Comparable geometry, print orientation, preparation, loading, and repeated measurements would be needed for a defensible comparison. eSUN's functional-parts guidance and Bambu's documented specimen conditions explain why those details matter. [eSUN guidance](https://eu.esun3d.com/wiki/pla-vs-pla-plus-vs-pla-basic); [Bambu test conditions](https://store.bblcdn.com/s7/default/80a85371db2e40bda97069d283fed76c/BambuPLA_Tough_TechnicalData_Sheet_%282%29.pdf).
- **HYPOTHESIS — UNVERIFIABLE for an unspecified printer:** The fastest acceptable print speed and resulting gloss or layer quality. A printer's maximum motion specification or an animation cannot measure these outcomes. Actual prints with stated material, settings, geometry, and quality criteria would be necessary. [Prusa speed-limit documentation](https://help.prusa3d.com/article/max-volumetric-speed_127176); [Polymaker silk printing guidance](https://shop.polymaker.com/products/silk-pla?variant=43637561196601).
- **OBSERVED FACT — Production evidence missing:** The final pill text, advice-card copy, and rendered graphics were not supplied. Their exact wording and appearance are **UNVERIFIABLE** from “each with its pills.” This requires the finished graphics or their text, rather than a printer experiment. Apply findings 1 and 2 to the graphics as well as the narration.

**Finding totals: 1 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL.**
