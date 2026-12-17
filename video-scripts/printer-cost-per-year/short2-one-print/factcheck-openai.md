# Fact-check: What One 3D Print Really Costs

## 1. Overall verdict

The central estimate is sound under the companion's assumptions: a 100 g, four-hour print comes to roughly $2.10 including allocated equipment costs. The main correction is to present the box as an example, since the supplied material does not establish a measured print, and to clarify what the equipment and parts allowances cover. The receipt also needs consistent arithmetic; the full-video promise is supported by companion.md.

Reviewed December 11, 2026. Scope: every narration claim and visual direction in script.md, with companion.md used only to check coverage, consistency, and the inputs behind the Short. Setup header lines were excluded. Public technical claims were checked through web search and primary documentation/source code; personal spending and usage were not independently established.

## 2. Findings ordered by severity

### 1. An illustrative calculation becomes an apparent personal measurement

**Quote:** “This small box cost me about two dollars and ten cents to print”; “It uses a hundred grams of filament and takes four hours.” HOOK and CLOSE show an unqualified “$2.10” tag.

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Evidence:** Supplied script documents; official software source code and energy documentation establish estimation methods, not this particular print.

**Why:** The companion calls this “our example box” and introduces it conditionally: “If that print takes four hours.” It also explicitly says the presenter has no power meter. The Short changes that example into an apparent completed print with known consumption and cost. Whether this actual box used 100 g, took four hours, and cost this amount is **UNVERIFIABLE** from the supplied evidence. This is an evidence gap, not proof that the presenter never printed it. Preserve the example framing unless production records substantiate the stronger wording.

**Replacement narration:** “A small box like this would cost about two dollars ten using my estimates, and filament is only part of it.” Then: “Let's say it uses a hundred grams of filament and takes four hours.” For the power sentence: “I estimate about thirteen cents for power over four hours.”

**Visual replacement:** Add “EXAMPLE” and use “≈ $2.10” on both box tags. This also makes the unchanged closing phrase “A hundred grams, four hours, about two dollars ten” clearly refer to an estimate.

**Sources:** [companion.md](companion.md), FILAMENT, HOW MUCH POWER A PRINTER USES, and ADDING IT UP; [Bambu Studio estimation code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode.cpp), `update_print_estimated_stats` (manufacturer source code); [DOE energy calculation worksheet](https://www.energy.gov/sites/prod/files/2014/06/f16/efficiency_energyinhome.pdf), PDF pages 15–16 (official documentation). No public URL can authenticate the presenter's particular print.

### 2. The receipt's displayed amounts do not add up

**Quote:** “That's a dollar sixty-five to run it.” Visual: “filament $1.30 … power $0.13 … parts $0.21 … TO RUN $1.65 … printer $0.47 … $2.10”.

**Grade: SHOULD FIX**  
**Label: CALCULATION**  
**Evidence:** Independent arithmetic using the Short's displayed values and the companion's stated inputs.

**Why:** The three displayed running-cost items total $1.64, not $1.65. Adding $0.47 gives $2.11, not exactly $2.10. Using unrounded inputs also gives $1.64 and $2.11 to the nearest cent. The spoken headline “about two dollars ten” is a reasonable rounding to the nearest ten cents and need not change. The companion's similarly approximate total does not make the Short's exact-looking receipt additive.

**Replacement narration:** “That's about a dollar sixty-four to run it.”

**Visual replacement:** “Filament $1.30 + power $0.13 + parts and supplies $0.21 = TO RUN $1.64; setup share $0.47; TOTAL $2.11 ≈ $2.10.” Keep the headline and closing tag approximate as in finding 1.

**Sources:** [script.md](script.md), HOW visual; [companion.md](companion.md), ADDING IT UP. These are supplied documents, not externally verified financial records. The arithmetic is reproduced in section 4; no external URL is needed to establish addition.

### 3. “The printer itself” actually includes the accessory setup

**Quote:** “Then there's the printer itself. I spread its list price over three years of my printing. That's about twelve cents an hour, so forty-seven cents for this box.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Direct comparison with the supplied companion document, plus allocation arithmetic.

**Why:** The companion's approximately $1,225 basis covers a P2S Combo, a second AMS 2 Pro, and power adapters. Calling that the printer's own list price obscures the accessories included in the 47-cent allocation. The calculation also assumes three years at 3,450 printing hours per year; three calendar years alone do not determine a cost per printing hour. The three-year period is an allocation assumption, not a verified lifespan. Current retail prices were not substituted for the companion's stated basis.

**Replacement narration:** “Then there's my printer and accessories. I spread their list prices over three years at my current printing rate.” Keep: “That's about twelve cents an hour, so forty-seven cents for this box.”

**Visual replacement:** Change “printer $0.47” to “setup share $0.47”. Add a compact note: “3 years × 3,450 printing hours/year; assumed”.

**Source:** [companion.md](companion.md), THE PRINTER ITSELF (supplied documentation). There is no supplied public URL for that document, and web verification of the companion's prices is outside this review's scope.

### 4. The parts rate includes supplies and optional purchases

**Quote:** “Spare parts, like hot ends and build plates, work out to about five cents per printing hour, so about twenty cents.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Direct comparison with the supplied companion document and independent division.

**Why:** The $178 numerator includes $51 of glue, an extruder gear assembly, a plate, and four hot ends. The companion expressly says some hot ends were optional purchases rather than worn-out replacements. Dividing this spending by 3,450 hours is a valid personal budget allocation, but the Short's wording can sound like a general spare-parts wear rate. “My parts and supplies” accurately names the category without adding a long qualification. Spoken “about twenty cents” and displayed $0.21 are compatible rounding, not a separate error.

**Replacement narration:** “My parts and supplies work out to about five cents per printing hour, so about twenty cents for this print.”

**Visual replacement:** “Parts and supplies $0.21”.

**Source:** [companion.md](companion.md), THE PARTS THAT WEAR OUT (supplied documentation). The purchases themselves remain unverified without receipts; no public source could establish this personal spending rate.

### 5. A brief scope note would prevent an exhaustive-cost reading

**Section:** HOOK and final “$2.10” box tag; CLOSE: “My full year of costs is on the channel.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence:** The companion's explicit exclusions in supplied documentation.

**Why:** The companion excludes sales tax, shipping, drying electricity, storage, personal time, and effects on household heating/cooling. The Short does not explicitly say “all in,” so this is not a false statement requiring a longer disclaimer. Nevertheless, a compact scope note would help viewers understand what the price includes. This is a confirmed omission from the example, not a request to estimate additional costs without evidence.

**Replacement narration, if desired:** “My yearly cost breakdown and what I left out are on the channel.”

**Visual replacement:** Add “Estimate before tax; exclusions in full video”. No extra spoken sentence is necessary.

**Source:** [companion.md](companion.md), WHAT I DIDN'T COUNT (supplied documentation; no public URL supplied).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| At $13/kg, filament costs 1.3 cents/g; 100 g costs $1.30. | **CALCULATION:** Correct conditional calculation. This does not authenticate a purchase price. | [NIST unit guidance](https://www.nist.gov/pml/owm/writing-si-metric-system-units) (official documentation: 1 kg = 1,000 g); arithmetic below. |
| “The filament is only part of it.” | **INTERPRETATION:** Correct within this explicitly itemized cost model. | Companion's FILAMENT, power, parts, and equipment sections (supplied documentation). |
| Four hours of power costs about 13 cents. | **CALCULATION:** Correct using the companion's assumed 200 W and $0.163/kWh; not a measured result or universal printer rate. | [DOE worksheet](https://www.energy.gov/sites/prod/files/2014/06/f16/efficiency_energyinhome.pdf), PDF pages 15–16 (documentation), and companion inputs. |
| About five cents/hour for parts, about twenty cents for four hours. | **CALCULATION:** Correct allocation of $178 over 3,450 hours, subject to finding 4's category correction. | Companion's stated inputs; arithmetic below. |
| About twelve cents/hour and 47 cents for the equipment allocation. | **CALCULATION:** Correct using the unrounded hourly figure, subject to finding 3. | Companion's stated setup value, assumed three years, and annual printing hours. |
| Check the slicer's total, not just the part. | **OBSERVED FACT:** Bambu Studio distinguishes total filament from model filament and exposes flushed/tower categories. Its code computes estimated weight from extrusion volume and filament density. This supports the practical advice; it does not prove the example's actual 100 g consumption. | [Bambu Studio interface strings](https://github.com/bambulab/BambuStudio/blob/master/bbl/i18n/BambuStudio.pot) and [estimation code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode.cpp) (manufacturer source code); [PolyU Bambu Studio guide](https://www.polyu.edu.hk/u3dp/-/media/department/u3dp/content/download/bambu-studio-guideline_v8_05302025/bambu-studio-guideline_2025.pdf?hash=C98848EA5B1DA91CF944510756D85EE9&rev=6ba7495ca29b426e841a78daddfd02de), p. 14, indexed description of model/support/total quantities (institutional documentation). |
| TIP graphic: part, supports, purge. | **INTERPRETATION:** Consistent as a simplified illustration of total material. No segment weights are supplied, so the graphic should not imply measured proportions. The companion's fuller breakdown also includes brim and prime tower material. | Same slicer sources above and companion's WHERE THE FILAMENT GOES. |
| “My full year of costs is on the channel” and the full-video end card. | **OBSERVED FACT:** The supplied companion contains the promised annual cost breakdown and the same 100 g/four-hour example. Actual channel availability was accepted from the user's publication statement, not searched. | Companion INTRO, FILAMENT, ADDING IT UP, and WHAT I DIDN'T COUNT (supplied documentation). |
| Closing “A hundred grams, four hours, about two dollars ten.” | **CALCULATION:** Consistent with the example and companion once finding 1 restores estimate framing. | Arithmetic below and companion's ADDING IT UP. |

**INTERPRETATION, safety and consistency review:** No unsafe action, temperature instruction, angle, named menu path, or unsupported frequency claim such as “always” or “most” occurs in the Short. The Fahrenheit-first requirement therefore has no applicable temperature to correct. The cost categories and receipt are the relevant consistency issues; no safety warning needs to be added to this narration.

## 4. Calculations rechecked

All entries here are **CALCULATION**, independently recomputed. Companion inputs are accepted solely to assess the Short, not certified as measured expenses. Dollars are treated as US dollars, consistent with the companion's context.

| Calculation | Arithmetic | Result |
|---|---|---|
| Filament price per gram | $13 ÷ 1,000 g | $0.013/g = 1.3 cents/g |
| Filament for the example | 100 g × $0.013/g | $1.30 |
| Using the companion's $12.99 price instead | 100 × ($12.99 ÷ 1,000) | $1.299, still $1.30 to the nearest cent |
| Printing energy | 200 W × 4 h ÷ 1,000 | 0.8 kWh |
| Printing power cost | 0.8 kWh × $0.163/kWh | $0.1304, about $0.13 |
| Parts and supplies per hour | $178 ÷ 3,450 h | $0.0515942/h, about 5 cents/h |
| Parts and supplies for the box | ($178 ÷ 3,450 h) × 4 h | $0.2063768, or $0.21; “about twenty cents” is reasonable |
| Assumed lifetime printing hours | 3 years × 3,450 h/year | 10,350 h |
| Setup allocation per year | Approximately $1,225 ÷ 3 years | Approximately $408.3333/year |
| Setup allocation per hour | $1,225 ÷ 10,350 h | $0.1183575/h, about 12 cents/h |
| Setup allocation for the box | ($1,225 ÷ 10,350 h) × 4 h | $0.4734300, or $0.47 |
| Running subtotal, unrounded inputs | $1.30 + $0.1304 + $0.2063768 | $1.6367768, or $1.64 |
| Total, unrounded inputs | $1.6367768 + $0.4734300 | $2.1102068, or $2.11; about $2.10 to the nearest ten cents |
| Displayed receipt subtotal | $1.30 + $0.13 + $0.21 | $1.64, not the displayed $1.65 |
| Displayed line-item total | $1.30 + $0.13 + $0.21 + $0.47 | $2.11 |
| Adding the script's stated subtotal instead | $1.65 + $0.47 | $2.12, also reasonably “about $2.10,” but not an exact $2.10 receipt |

**CALCULATION, rounding:** Multiplying the already rounded 12 cents/hour by four produces 48 cents. The stated 47 cents is nevertheless correct because the unrounded hourly allocation is used. Likewise, 5 cents/hour gives 20 cents, while the underlying parts allocation rounds to 21 cents. Neither difference warrants a separate finding.

**CALCULATION, standby boundary:** The companion's approximately $119 annual electricity total includes standby. Allocating that whole annual figure gives ($119 ÷ 3,450) × 4 = $0.1379710, about 14 cents, rather than 13 cents of printing electricity. With that approach, running cost is $1.6443478 and total cost is $2.1177778, about $2.12. This remains about $2.10 at the spoken precision. It does not explain an exact $1.65 subtotal, and standby should not be added again if the annual allocation is used.

The power and unit-conversion methods are supported by [DOE documentation](https://www.energy.gov/sites/prod/files/2014/06/f16/efficiency_energyinhome.pdf) and [NIST documentation](https://www.nist.gov/pml/owm/writing-si-metric-system-units). No new retail-price claim is needed to verify these conditional calculations.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE:** This particular box uses 100 g and takes four hours. No model, slicer project, settings, print log, or weighing record was supplied. A slicer screenshot can substantiate an estimate; a completed print and records are needed to substantiate actual consumption and duration.
- **HYPOTHESIS; UNVERIFIABLE:** Those exact 100 g include every support and purge contribution. Weighing the finished box alone cannot establish total filament consumption. A real check needs the consumed filament or the part plus all associated waste, including material outside the build plate. The simplified graphic cannot measure that split.
- **HYPOTHESIS; UNVERIFIABLE:** This job actually consumes 0.8 kWh and costs 13 cents in electricity. A job-level energy measurement and the applicable electricity rate are needed. Four hours alone does not determine energy consumption; the 200 W average remains an assumption.
- **INTERPRETATION; UNVERIFIABLE personal records:** The presenter's purchases, $13/kg price, annual printing hours, and chosen list-price basis require receipts or logs. A single print demonstration cannot establish annual spending or verify a three-year equipment life. The latter remains an assumption for allocating cost.
- **OBSERVED FACT, method limit:** Bambu Studio's inspected code calculates weight from configured density and extrusion volume. It is not a weighing measurement. No slicer, printer, or physical experiment was run for this review. No claim is made that every slicer version includes every startup or calibration operation; verifying that would require the actual software version and print workflow. [Manufacturer source code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode.cpp).

Source-quality note: findings do not rely on forum posts, blogs, or issue reports. Some manufacturer wiki pages were inaccessible through the research tool; they were not treated as inspected evidence. The slicer advice is supported by manufacturer source code and institutional documentation, with the PolyU detail available through its indexed search extract.

**Finding count: 1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL.**
