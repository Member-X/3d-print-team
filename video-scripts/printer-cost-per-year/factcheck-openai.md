# Fact check: What a 3D Printer Really Costs You Per Year

Reviewed December 10, 2026. Scope: every factual claim in the narration and every proposed visual; setup metadata excluded. Research used web search, manufacturer documents, utility documents, government statistics, and Bambu Studio source code. No printer, slicer, or physical experiment was run.

## 1. Overall verdict

**INTERPRETATION:** The central example is plausible: under the stated assumptions, filament costs substantially more than printer electricity. The draft needs corrections to its failure-cost method, annual totals, heat-up duration, and final graphics, and it must distinguish estimated costs from recorded expenditure. With its existing inputs and the stated standby allowance, the estimate is approximately **$817 in annual running costs, 24¢ per printing hour, and 35¢ per hour including the assumed printer allocation**, before other excluded expenses.

## 2. Findings ordered by severity

### 1. An estimate is presented as a complete record of actual spending

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Evidence:** Internal comparison of the script; manufacturer documentation supports a specification, not this owner's electricity consumption.

**Script:** INTRO: “So I added up every dollar it cost me.” “all of it.” THE PLAN: “with my real numbers on screen.” ADDING IT UP: “all in.”

**Why:** The script later admits estimated wattage, an estimated spool count, a guessed failure rate, unmeasured dryer power, and excluded expenses. A list-price allowance also differs from money actually paid. The owner's 3,450 hours, Florida bill and household consumption, roughly 80/20 PLA/PETG mix, purchases, prices paid, failures, and exact equipment ownership are **UNVERIFIABLE from the supplied material**. Public pages cannot authenticate private records. This does not establish that those statements are false; their provenance needs to be recorded separately.

**Replacement:** “So I estimated a year's main printing costs: power, filament, parts, and a share of the printer's price. Some numbers are estimates.” Replace “my real numbers” with “my spending figures and estimates,” and “all in” with “including the printer.”

**Visual:** Label the 3,450-hour counter with its actual reporting dates. Label estimates as estimates. A lifetime counter alone does not establish hours printed during one year. For a complete 365-day period, say “an average of nine and a half hours a day,” not “every single day.”

**Source URLs:** [Bambu P2S specification, electrical requirements](https://store-test.bblcdn.com/s7/default/ce5ed546153740e5816c1aedd37da14a/spec.pdf). Private receipts, bills, logs, and ownership records were not supplied and have no source URL.

### 2. Percentage of failed jobs does not establish percentage of material or energy wasted

**Grade: MUST FIX**  
**Label: CALCULATION**  
**Evidence:** Independent arithmetic and denominator analysis; no empirical failure dataset supplied.

**Script:** FAILED PRINTS: “about seven or eight percent of my prints failed” followed by “Seven and a half percent of five hundred and nineteen dollars” and “Plus about eight dollars of power.”

**Why:** A job count is not a material-weight or energy fraction. A first-layer failure and a nearly completed large print can each count as one failure while wasting very different amounts. Applying 7.5% independently to filament spending and printing electricity introduces two unverified assumptions. The resulting approximately $47 is a valid hypothetical allocation, not a measured loss or proof that every failure was an avoidable “mistake.”

**Replacement:** “I haven't measured the waste. If failed attempts used seven and a half percent of my filament and printing power, that's about forty-seven dollars.”

**Visual:** “ILLUSTRATION: 7.5% of material and printing energy = about $47.” Alternatively, replace the percentage calculation with logged failed-job grams and energy. Keep these costs inside the existing totals.

**Source URLs:** None required for this mathematical finding. Inputs come from script.md; no source verifies the assumed material or energy fractions.

### 3. Five discussion topics are not five additive costs

**Grade: MUST FIX**  
**Label: CALCULATION**  
**Evidence:** Internal accounting and graphic consistency.

**Script:** OUTRO visual: “Final stacked bar with all five costs.” INTRO: “The electricity turned out to be the smallest line on the list.”

**Why:** Failed-print filament and power are already inside filament and electricity. Adding a fifth $47 segment would count them twice. Electricity is the smallest of the three main running-cost categories in this example, but it exceeds the separately illustrated failed-print amount. The printer segment must also use the annual allocation, not the entire acquisition price, beside annual operating costs.

**Replacement:** “Electricity was the smallest of my three main running costs. Failed prints are already included in the filament and power totals.”

**Visual:** Stack filament, parts and supplies, electricity including standby, and the annual printer allocation. Show failures as hatched portions inside filament and electricity, or as a separate non-additive callout. The five opening cards can remain as chapter topics.

**Source URLs:** None required. This follows directly from the script's own inclusion statement and arithmetic.

### 4. The claimed cost ranking is contradicted by the script's own example

**Grade: MUST FIX**  
**Label: CALCULATION**  
**Evidence:** Internal counterexample; government electricity-price statistics corroborate that higher rates exist.

**Script:** WHAT I DIDN'T COUNT: “treat my numbers as a floor”; “Your real total is probably a bit higher, but the order won't change. Filament first, then parts, then power.” Visual: “FILAMENT > PARTS > POWER.”

**Why:** At the script's alternative rate of 30¢/kWh, printing power alone is $207, already greater than $178 in parts. At its assumed usage, electricity overtakes parts at approximately 25.8¢/kWh without standby. An unmeasured 200 W average and guessed purchases are not guaranteed lower bounds. Other viewers may print less, buy cheaper equipment, or need fewer parts. Omissions raise a fixed example's cost, but they do not prove a universal ranking or floor.

**Replacement:** “These are estimates, with some costs left out. Filament leads in my example, but your usage, repair bills, and electricity rate can change the order.”

**Visual:** “MY ESTIMATE: FILAMENT > PARTS > POWER.” Show the 30¢ example as filament > power > parts.

**Source URLs:** [EIA residential prices by state, September 2026](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a). Threshold arithmetic appears below.

### 5. The reusable power formula needs average watts, not the printer's rated maximum

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Evidence:** Manufacturer documentation plus dimensional calculation.

**Script:** WORK OUT YOURS: “take the printer's watts, times your hours”; graphic: “WATTS × HOURS ÷ 1,000 × RATE.”

**Why:** The draft itself introduces both 1,000 W and 200 W. A viewer following the formula with the rated maximum would get five times the example's electricity estimate. An instantaneous meter reading also does not establish a whole-print average. The rate must be in dollars per kWh if the answer is dollars.

**Replacement:** “Multiply average printing watts by printing hours, divide by a thousand, then multiply by dollars per kilowatt hour. A meter's total energy reading is better.”

**Visual:** “AVERAGE W × PRINTING HOURS ÷ 1,000 × $/kWh = $.” Add “Or: measured kWh × $/kWh.” Include standby and separately powered drying when estimating the whole setup.

**Source URLs:** [Bambu P2S specification: maximum versus PLA steady-state power](https://store-test.bblcdn.com/s7/default/ce5ed546153740e5816c1aedd37da14a/spec.pdf); [US Department of Energy explanation of electricity and kWh](https://www.energy.gov/oe/electricity-101).

### 6. Peak heat-up duration conflicts with the manufacturer's specification

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Manufacturer documentation, not a measured trace.

**Script:** HOW MUCH POWER: “It uses the most power in the first minute or two.” Visual: “tall spike at heat-up, then a low flat line.”

**Why:** The P2S spec-sheet footnote describes maximum power for approximately **three to five minutes** while heating the bed. It supports 1,000 W at 110 V and 200 W PLA steady-state power, so those figures need no correction. Neither the specification nor a single wattmeter glance proves a perfectly flat trace or the average of this owner's PLA/PETG workload.

**Replacement:** “It draws the most power while heating up. Bambu describes roughly three to five minutes at maximum power, then much lower consumption during PLA printing.”

**Visual:** Label the graph “schematic, not measured,” and distinguish a lower average from an actual flat power trace. Keep “200 W assumed average” beside the annual calculation.

**Source URLs:** [Bambu P2S specification, page 2 and final footnote](https://store-test.bblcdn.com/s7/default/ce5ed546153740e5816c1aedd37da14a/spec.pdf).

### 7. A current marginal rate is not a verified rate for the whole year

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Utility documentation; the owner's bill remains UNVERIFIABLE.

**Script:** READING YOUR POWER BILL: “So the printer pays the top rate”; “Add up every charge listed per kilowatt hour”; annual power calculations using that rate.

**Why:** The four named components match Tampa Electric's standard residential upper-tier charges: 10.569 + 4.210 + 0.717 + 0.406 = 15.902¢/kWh before tax. This is an inference about the unnamed utility, not confirmation of the owner's account. TECO also charged a temporary 1.995¢/kWh storm-recovery surcharge earlier in 2026, removed in August. A late-year bill cannot reconstruct the entire year. Also, all printer use is marginally upper-tier only when the household would exceed 1,000 kWh without it. Readers must use their applicable tier or time period, rather than add mutually exclusive rates or already-included subcomponents. Local usage-related taxes or fees may apply.

**Replacement:** “I'm using this month's upper-tier rate for the estimate. For a true yearly total, use each month's applicable rate, including usage-based taxes and fees.”

**Visual:** Name the utility, tariff, and bill month once confirmed. Show only applicable components. Change the tip to “Add applicable usage charges, taxes, and fees.” A fixed account charge needn't be assigned to the printer when estimating its incremental electricity cost.

**Source URLs:** [TECO January 2026 rate components and tax/fee notes](https://www.tampaelectric.com/4ad05f/siteassets/files/rates/resratesinsert_jan2026.pdf); [TECO confirmation that storm recovery ended in August 2026](https://www.tampaelectric.com/mediacenter/2026/Tampa-Electric-Reducing-Bills-Again-in-January/); [Florida gross receipts tax documentation](https://floridarevenue.com/taxes/taxesfees/Pages/grt_utility.aspx).

### 8. Standby disappears from the total, and the final hourly result is rounded incorrectly

**Grade: SHOULD FIX**  
**Label: CALCULATION**  
**Evidence:** Independent arithmetic; 8 W continuous standby is a HYPOTHESIS for this setup.

**Script:** HOW MUCH POWER: “roughly another seven dollars.” ADDING IT UP: “a hundred and thirteen dollars of power”; “eight hundred and ten dollars”; “twenty-three cents”; “thirty-four cents an hour.”

**Why:** The operating total omits the approximately $6.92 standby allowance just introduced. Including it produces $816.99 and 23.681¢/hour, or 24¢ to the nearest cent. Including $1,160 spread over three years gives 34.889¢/hour, or 35¢. Even without standby, the unrounded ownership-inclusive result is approximately 34.69¢, which rounds to 35¢. Adding separately rounded 23¢ and 11¢ creates the misleading 34¢ headline. The standby calculation also assumes the printer remains on for all 5,310 non-printing hours of a complete year.

**Replacement:** “Including standby, that's about a hundred and nineteen dollars in power, and eight hundred and seventeen dollars in running costs. That's about twenty-four cents an hour, or thirty-five cents including the printer.”

**Visual:** Use $817, 24¢/hour, and 35¢/hour. Donut shares are approximately 63.6% filament, 21.8% parts, and 14.6% electricity. Use one decimal place so displayed shares sum to 100%.

**Source URLs:** [DOE documentation on standby measurement](https://www.energy.gov/cmei/femp/measuring-standby-power). [Bambu's power-consumption wiki](https://wiki.bambulab.com/en/general/power-consumption) could not be retrieved in this review. A [community report quoting it](https://www.reddit.com/r/BambuLab/comments/1q9re1d/new_to_3d_printing/) reports roughly 8 W, but is weaker forum evidence, not independent manufacturer verification or measurement of this setup.

### 9. The $1,160 list-price bundle is unverified, and $388/year does not follow from it

**Grade: SHOULD FIX**  
**Label: CALCULATION**  
**Evidence:** Manufacturer documentation for configuration; incomplete price evidence; assumed lifespan.

**Script:** THE PRINTER ITSELF: “P2S combo with two AMS 2 Pro units and their power adapters”; “At list price ... eleven hundred and sixty dollars”; “three hundred and eighty-eight dollars a year.”

**Why:** There is no itemized, dated US price list or invoice. “Combo with two” must mean two AMS units total, not two additional units. The price claim is **UNVERIFIABLE as stated**: direct US store pages were inaccessible, and a community price tracker is not authoritative MSRP evidence. Even accepting $1,160, dividing by three gives $386.67, approximately $387. Three years at this workload is a scenario, not a verified service-life prediction; it implies 10,350 printing hours. Sale proceeds reduce net cost only if actually received, with selling costs considered.

**Replacement:** “For this example, I'll budget eleven hundred and sixty dollars for the printer, two AMS units, and adapters. Over three assumed years, that's about three hundred and eighty-seven dollars a year.”

**Visual:** “$1,160 assumed purchase budget → $386.67/year → 11.21¢/hour.” To retain “list price,” show dated US line items and confirm everything needed for the two-unit connection is included. The P2S manual says one AMS can receive drying power from the printer; other simultaneously drying units need official adapters. Do not imply two external adapters are universally required.

**Source URLs:** [P2S manual, AMS drying power instructions](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf); [US P2S store page, inaccessible during review](https://us.store.bambulab.com/products/p2s); [AMS 2 Pro page, inaccessible during review](https://us.store.bambulab.com/products/ams-2-pro); [adapter page, inaccessible during review](https://us.store.bambulab.com/products/ams-2-pro-switching-adapter); [community price tracker, weaker forum evidence only](https://forum.bambulab.com/t/bambu-lab-us-price-tracker/142729/1).

### 10. The $18 SuperTack price needs the correct plate variant or a receipt

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Retailer product documentation, weaker than a manufacturer price or the owner's invoice.

**Script:** THE PARTS THAT WEAR OUT: “a SuperTack build plate, about eighteen dollars.” Visual: “SuperTack plate $18.”

**Why:** A retrieved $17.99 listing specifically identifies the **A1 Mini** plate. Another retailer's $17.99 headline is a “from” price across different sizes. Neither verifies a P2S-compatible plate at that price. An actual discount purchase could explain $18, so this is not proof of a false personal claim. The $178 total remains conditional on that input. The approximate $21 hotend, $17 glue, and $25 P2S gear prices are corroborated by US retail listings, but purchases and quantities remain private claims.

**Replacement:** If supported by the receipt: “I also bought a SuperTack plate that fits the P2S, for about eighteen dollars on sale.” Otherwise: “I also bought a SuperTack plate. I'll use its actual purchase price in the total.”

**Visual:** Show the correct full-size plate, its variant, and the price actually paid. Do not copy an A1 Mini or “from” price.

**Source URLs:** [3DSHQ $17.99 A1 Mini SuperTack listing](https://www.3dshq.com/shop/fap024-bambu-cool-plate-supertack-a1-mini-4734); [Exologic3D variant-dependent listing](https://www.exologic3d.com/product-page/bambu-cool-plate-supertack); [US hotend listing](https://www.innoaddi.com/products/bambu-high-flow-hotend-h2d-h2s-p2s-copy); [US glue listing](https://www.microcenter.com/product/690411/liquid-glue-for-build-plate); [US P2S gear listing](https://www.3dshq.com/shop/fae035-extruder-gear-assembly-p2s-10184).

### 11. Purchased filament is not necessarily filament consumed

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Internal accounting distinction; no inventory records supplied.

**Script:** FILAMENT: “I bought about forty one kilo rolls this year”; WHERE THE FILAMENT GOES: “a slice of it went to supports, purge and flushing”; WORK OUT YOURS: “add up what you spent on rolls.”

**Why:** Annual spending is a valid cash-budget measure. It does not establish this year's material consumption if some purchases remain unused or earlier stock was consumed. This also prevents attributing a percentage of the purchase bill directly to failed-print waste. Optional nozzles bought for later use create a similar distinction between expenditure and wear. The existing admission that some parts were a choice is useful and should stay.

**Replacement:** “I'm counting what I spent on filament this year, including any rolls still on the shelf. That's spending, rather than an exact measure of material used.”

**Visual:** Label the $519.60 as “estimated annual filament purchases.” If the aim is consumed-material cost, use beginning stock plus purchases minus ending stock, valued consistently.

**Source URLs:** No external source can establish this owner's inventory. This finding is a reconciliation of quantities and definitions in script.md, not an empirical claim about how much stock remains.

### 12. The “real print” is only a hypothetical, and its 100 grams needs a defined boundary

**Grade: SHOULD FIX**  
**Label: HYPOTHESIS**  
**Evidence:** Conditional arithmetic; no model, sliced project, scale measurement, or timed print supplied.

**Script:** FILAMENT: “a hundred gram print, something like a small box”; ADDING IT UP: “Let's put that on one real print.” Receipt: “≈ $2.09.”

**Why:** The proposed example has not been established as a real 100 g, four-hour print. If 100 g is only the finished box, supports, startup extrusion, and other waste are additional. Also, allocating annual parts and printer cost by hours is a budgeting choice, not a measurement of that box's physical wear. The box's material rate differs from the year's average, so its cost need not equal four times the headline hourly average.

**Replacement:** “Let's use an example that takes four hours and consumes a hundred grams in total, including waste. With allocated overhead, that's about two dollars ten.”

**Visual:** “EXAMPLE: 100 g total material, 4 hours.” Keep parts and printer charges labeled “allocated.” With standby allocated too, the unrounded result is approximately $2.09. Do not present the mock receipt as a measured experiment.

**Source URLs:** [Bambu Studio source calculating material cost from material quantity and filament price](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/Plater.cpp); [University of Edinburgh documentation on material consumed by flushing](https://www.ucreatestudio.is.ed.ac.uk/reducing_bambu_lab_waste_filament). The specific box remains UNVERIFIABLE.

### 13. Slicer price is per kilogram, and the displayed cost is material cost

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Bambu Studio source code.

**Script:** WORK OUT YOURS: “if you type your spool price into the slicer's filament settings, it will show a cost for each print.”

**Why:** Bambu Studio's Price field uses money/kg. A spool price is correct only for a one-kilogram spool. Its material-cost calculation does not add this video's power, parts, depreciation, or labor. Saying simply “a cost” in this context can imply the full total.

**Replacement:** “In Bambu Studio, enter the price per kilogram in the filament settings. The estimate covers filament, so add power and overhead separately.”

**Visual:** “Filament settings → Price: $/kg” and “estimated filament cost.”

**Source URLs:** [PrintConfig.cpp: filament_cost, Price, money/kg](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); [Plater.cpp: cost calculation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/Plater.cpp).

### 14. Printer apps do not have an established universal hours display

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Limited community reports; no cross-brand documentation or study establishing “usually.”

**Script:** WORK OUT YOURS: “your printer's app usually shows total print time.”

**Why:** This is **UNVERIFIABLE as a cross-brand frequency claim**. P2S owners report different locations in the app and printer menus, but forum reports are not sufficient to promise a current menu path or broad prevalence. Even a working lifetime counter must be compared at the beginning and end of the reporting period.

**Replacement:** “Check whether your printer or app records printing hours. For a yearly figure, subtract the reading you recorded at the start of the year.”

**Visual:** Show the actual device and software version if demonstrating a menu. Do not invent a universal app screen.

**Source URLs:** [Bambu community report about Handy hours, weaker forum evidence](https://forum.bambulab.com/t/p2s-and-ams-2-pro-bad-feature/211304/2); [P2S owner discussion of hours, weaker forum evidence](https://www.reddit.com/r/BambuLabP2S/comments/1qumioe/bambu_lab_p2s_how_to_check_total_print_hours/).

### 15. Multicolor waste accounting omits the prime tower and possible reuse of flushing

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Slicer source code and university operational documentation.

**Script:** WHERE THE FILAMENT GOES: “That waste lands in the chute at the back.” Visual categories: “part · supports · brim · purge”; readout: “flushed: 38 g.”

**Why:** Rear-chute flushing is real, but it is not the entire multicolor-material story. A prime tower consumes additional material, and supported flushing settings can redirect transition material into infill, supports, or another object. Do not count reused flushing both as discarded purge and as part material. The 38 g value has no supplied project behind it and is **UNVERIFIABLE as a real slicer result**. The general recommendation to reduce color changes is supported.

**Replacement:** “Color changes use extra filament for flushing and the prime tower. Some flushing can go into infill or supports, so it isn't all thrown away.”

**Visual:** Show non-overlapping categories: retained model, supports and brim, prime tower, discarded flushing and startup waste. Label 38 g “illustrative,” or replace it with an actual preview from the demonstrated project and software version.

**Source URLs:** [Bambu Studio source for flushing options](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); [Bambu Studio UI source describing prime-tower material use](https://github.com/bambulab/BambuStudio/blob/master/bbl/i18n/BambuStudio.pot); [University of Edinburgh flushing guidance](https://www.ucreatestudio.is.ed.ac.uk/reducing_bambu_lab_waste_filament).

### 16. Excluded tax and other costs should not be dismissed as necessarily small

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Government tax documentation plus unmeasured costs.

**Script:** WHAT I DIDN'T COUNT: “sales tax and shipping ... can add a few percent”; storage and time “are small next to filament, or ... very hard to put a price on.”

**Why:** Florida's general state sales tax is 6%, before applicable county surtax. On $519.60 of taxable filament purchases, state tax alone is $31.18. Shipping can be free or materially larger than “a few percent,” depending on order size. No supplied evidence establishes the size of storage costs or the value of the owner's time. Taxes and delivery on equipment and parts also belong in a total-cost accounting, if not already included.

**Replacement:** “I haven't included purchase taxes, shipping, drying power, storage, or my time. Add those if they apply, because their size depends on your situation.”

**Visual:** Retain the exclusions list, and make “purchase taxes and shipping” cover all purchases, not just filament. Keep the headline identified as a partial estimate.

**Source URLs:** [Florida Department of Revenue general sales-tax and county-surtax documentation](https://floridarevenue.com/taxes/taxesfees/Pages/tax_interest_rates.aspx). The owner's actual charges and labor value remain UNVERIFIABLE.

### 17. High usage makes scheduled maintenance relevant to this cost example

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Evidence:** Manufacturer documentation.

**Section:** THE PARTS THAT WEAR OUT / FAILED PRINTS.

**Why:** Bambu calls for more frequent maintenance above eight printing hours per day. This example exceeds that threshold. Unlisted maintenance purchases remain unknown.

**Replacement:** “At this workload, regular maintenance matters too. Bambu recommends more frequent care once average printing exceeds eight hours a day.”

**Visual:** Add “Follow the P2S maintenance schedule.”

**Source URLs:** [P2S manual, regular care and maintenance, printed pages 104–106](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf).

### 18. Claims about what people expect and the “easiest” saving have no measured basis

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence:** No audience research or comparative savings study supplied or established by the searches.

**Script:** “A lot of people worry about the power bill”; “the cost of one hour ... is smaller than most people guess”; “the easiest saving you'll find”; “The cheapest fix is the boring one.”

**Why:** These are **UNVERIFIABLE audience or comparative claims**, rather than necessary explanations. The arithmetic supports buying the same needed material for less, and the manual supports cleaning and drying when appropriate. It does not establish the easiest saving, the cheapest fix for every fault, or what most viewers believe. “Every printer fails sometimes” is also best treated as a general possibility, not a proven universal failure history.

**Replacement:** “Long prints can make the power bill sound worrying.” / “We'll work out the hourly cost at the end.” / “Buying your usual filament on sale can help.” / “Start with basic checks: plate cleanliness, filament condition, and the first layer.” / “Prints can fail.”

**Visual:** The existing savings and first-layer checklists can remain; they are suggestions, not guaranteed cures.

**Source URLs:** [P2S manual, filament preparation and print-quality troubleshooting](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf). No source establishes the audience statistics or the superlatives.

### 19. Make the specialty-filament comparison use equal amounts of material

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence:** Manufacturer product documentation.

**Script:** FILAMENT: “A roll of a specialty filament can cost two or three times as much as basic PLA.” Visual compares a basic roll and a specialty roll.

**Why:** The qualified “can” is defensible, but equal-looking spools need not contain equal mass. Polymaker lists PolyLite PLA in one-kilogram sizes and Fiberon PA6-CF20 in 500 g and larger sizes. The retrieved starting prices, $19.99 and $39.99 respectively, illustrate a roughly twofold package-price difference but approximately fourfold cost per kilogram for those smallest sizes. Do not present two or three times as a ceiling on specialty costs.

**Replacement:** “Specialty filament can cost several times more per kilogram than basic PLA. Compare the weight as well as the price.”

**Visual:** Use $/kg, material name, package mass, and a dated price. Avoid an unlabeled spool-to-spool cost bar.

**Source URLs:** [Polymaker PolyLite PLA sizes and starting price](https://shop.polymaker.com/products/polylite-pla?variant=39574346072121); [Polymaker Fiberon PA6-CF20 price and sizes](https://shop.polymaker.com/products/fiberon-pa6-cf20); [manufacturer's Fiberon package-size documentation](https://fiberon.polymaker.com/product/pa6-cf20/).

## 3. Claims that check out

These are confirmations of documented behavior or conditional mathematics, not verification of the owner's purchases or experience.

| Claim or section | Label and verdict | Evidence type and source |
|---|---|---|
| P2S maximum 1,000 W on the specified 110 V supply; PLA steady-state 200 W | **OBSERVED FACT:** Both appear in the specification. An annual average still requires an assumption or measurement. | Manufacturer [specification](https://store-test.bblcdn.com/s7/default/ce5ed546153740e5816c1aedd37da14a/spec.pdf). |
| PETG uses a hotter bed than PLA in comparable standard profiles | **OBSERVED FACT:** Supported by the material guide; plate and profile matter. | Manufacturer [filament guide](https://cdn1.bambulab.com/filament/filament-guide/241213/filament-guide-us.pdf). |
| Upper-tier usage beyond 1,000 kWh and the four named bill components | **OBSERVED FACT:** Matches TECO standard residential documentation. | Utility [rate sheet](https://www.tampaelectric.com/4ad05f/siteassets/files/rates/resratesinsert_jan2026.pdf); application to this account is unverified. |
| Florida gross receipts tax is about 2.5% | **OBSERVED FACT:** Statutory rate is 2.5%; a gross-up can produce a 2.5641% surcharge on the pre-tax base. | Government [tax documentation](https://floridarevenue.com/taxes/taxesfees/Pages/grt_utility.aspx); gross-up arithmetic below. |
| 16.3¢ is in the general US residential ballpark; some states are around 30¢ or higher | **OBSERVED FACT / INTERPRETATION:** EIA September 2026 reports US 18.17¢, California 30.86¢, and Hawaii 48.31¢. “Close” is reasonable, not an exact match. | Government statistical [table](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a). Average retail revenue/kWh differs from an incremental tariff rate. |
| Filament substantially exceeds power in the main example; parts exceed power there | **CALCULATION:** Correct for supplied inputs, including the assumed standby allowance. | Arithmetic in section 4. |
| Supports, brims, startup extrusion, and color changes consume material | **OBSERVED FACT:** Supported behavior; multicolor accounting needs the correction above. | [Bambu Studio UI source](https://github.com/bambulab/BambuStudio/blob/master/bbl/i18n/BambuStudio.pot), source code; [Edinburgh guide](https://www.ucreatestudio.is.ed.ac.uk/reducing_bambu_lab_waste_filament), operational documentation. |
| Fewer color changes can reduce flushing | **OBSERVED FACT:** Supported; the number and placement of transitions matter, not only the color count. | University [operational documentation](https://www.ucreatestudio.is.ed.ac.uk/reducing_bambu_lab_waste_filament). |
| Waste can outweigh a small multicolor part | **INTERPRETATION:** Mechanically possible when repeated flushing accumulates against a small model. No specific mass ratio was demonstrated here. | Flushing behavior in [Bambu Studio source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); demonstration limits below. |
| 0.4, 0.6, and 0.8 mm nozzles exist for the P2S; larger nozzles are optional choices | **OBSERVED FACT:** Supported sizes. Faster printing is conditional on the model, settings, and flow limits. | Manufacturer [specification](https://store-test.bblcdn.com/s7/default/ce5ed546153740e5816c1aedd37da14a/spec.pdf). |
| Approximately $21 hotend, $17 liquid glue, and $25 P2S extruder gear | **OBSERVED FACT:** Matching US retail listings exist. They do not establish what this owner paid. | Retailer documentation: [hotend](https://www.innoaddi.com/products/bambu-high-flow-hotend-h2d-h2s-p2s-copy), [glue](https://www.microcenter.com/product/690411/liquid-glue-for-build-plate), [gear](https://www.3dshq.com/shop/fae035-extruder-gear-assembly-p2s-10184). |
| Wear, adhesion loss, and moisture can cause print problems; drying and cleaning can help | **OBSERVED FACT:** Supported, without guaranteeing a cure for every failure. | Manufacturer [manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf). |
| AMS 2 Pro dries filament using powered heating | **OBSERVED FACT:** Supported. Actual annual dryer electricity remains unknown. | Manufacturer [manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf). |
| Less infill or fewer walls can reduce material where strength permits | **OBSERVED FACT:** Sound qualified advice; actual savings depend on the sliced geometry. | Manufacturer [manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf) and [slicer configuration source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). |
| Spreading purchase cost and subtracting eventual net resale proceeds | **CALCULATION:** Valid budgeting approach if useful life, annual hours, and net proceeds are explicitly assumed. | Accounting identity: (purchase cost minus net residual value) divided by assumed service life. No resale value or three-year survival is verified. |
| Outro: annual power is less than roughly three months' filament spending | **CALCULATION:** Holds if annual filament spending is averaged evenly; $519.60/4 = $129.90 versus about $119.39 power including standby. | Arithmetic below; actual purchase timing is unknown. |

**INTERPRETATION, remaining visual review:** The five opening cards work as topics. The spool count, parts icons, and wear-versus-choice tags agree with the stated inputs, subject to the verification limits above. No geometry, angle-reference, date-of-release, or named-person claim appears in the narration. Calls to like, share, and subscribe are requests, not factual claims.

**OBSERVED FACT, temperature-format check:** There are no numeric temperatures in the script, so there is no Fahrenheit-first violation. If temperatures are added to the graphics or demonstration, display Fahrenheit first and Celsius second.

## 4. Calculations rechecked

**CALCULATION:** The following independently recomputes the script's numbers. Inputs are hypotheses or reported personal figures unless separately documented. This is a 365-day annual scenario; it is not a reconstruction of actual monthly usage.

| Calculation | Arithmetic | Result and implication |
|---|---|---|
| Daily printing average | 3,450 / 365 | 9.452 hours/day, approximately 9.5. This does not prove printing every day. |
| Date boundary | 3,450 / 344, if using January 1 through December 10 inclusive | 10.029 hours/day. If “this year” means year-to-date, the denominator must reflect the dates. A trailing full year avoids this ambiguity. |
| Non-printing time | 365 × 24 − 3,450 | 5,310 hours. |
| Four TECO upper-tier components | 10.569 + 4.210 + 0.717 + 0.406 | 15.902¢/kWh before tax, excluding the earlier storm-recovery surcharge and any other applicable fees. |
| Gross receipts tax gross-up | 1 / (1 − 0.025) − 1 | 0.025641..., or 2.5641% of the pre-tax base. Statutory tax and the gross-up percentage are different denominators. |
| Displayed bill example | 15.9¢ × 1.0256 | 16.30704¢, approximately 16.3¢/kWh. Exact 2.5% gross-up gives 15.9 / 0.975 = 16.307692¢. |
| Printing energy | 200 W × 3,450 h / 1,000 | 690 kWh. The division by 1,000 is essential when displaying watts. |
| Annual printing electricity at displayed rate | 690 × $0.163 | $112.47. Using the unrounded four-component grossed-up rate gives about $112.54, so the spoken “about $113” is acceptable. |
| Monthly printing electricity | $112.47 / 12 | $9.3725, less than $10. |
| Hourly printing electricity | 200 / 1,000 × $0.163 | $0.0326 = 3.26¢/hour, approximately 3¢. |
| Standby | 8 W × 5,310 h / 1,000 | 42.48 kWh; × $0.163 = $6.92424, approximately $7. Assumes on throughout non-printing time. |
| Total modeled electricity | 690 + 42.48 | 732.48 kWh; × $0.163 = $119.39424. Monthly average $9.94952. |
| Higher-rate example | 690 × $0.30 | $207 printing only. Including standby: 732.48 × $0.30 = $219.744. |
| Power overtakes $178 parts | $178 / 690 kWh | $0.257971/kWh, or 25.80¢. With standby: $178 / 732.48 = $0.243010/kWh, or 24.30¢. |
| Filament purchases | 40 × $12.99 | $519.60 for 40 kg if all rolls contain 1 kg. |
| Filament-to-power ratio | $519.60 / $112.47 | 4.6199 times printing electricity. With standby: $519.60 / $119.39424 = 4.3520. “More than four times” holds. |
| Price per gram | $13 / 1,000 g | $0.013/g = 1.3¢/g. Exact $12.99/kg gives 1.299¢/g. |
| 100 g material | 100 × $0.013 | $1.30; using $12.99/kg gives $1.299. |
| Four-hour printing electricity | 0.2 kW × 4 h × $0.163 | $0.1304, approximately $0.13. |
| Box material versus power | $1.30 / $0.1304 | 9.9693 times, approximately ten times. |
| Parts and supplies | 4 × $21 + $18 + 3 × $17 + $25 | $84 + $18 + $51 + $25 = $178. Approximate inputs; the plate price needs verification. |
| Hypothetical failed material | $519.60 × 0.075 | $38.97, approximately $39. Using the spoken $519 gives $38.925. |
| Hypothetical failed electricity | $112.47 × 0.075 | $8.43525, approximately $8. No evidence establishes this energy fraction. |
| Hypothetical failed total | $38.97 + $8.43525 | $47.40525, approximately $47, already inside spending totals. |
| Three-year printer allocation | $1,160 / 3 | $386.6667/year, approximately $387, not $388. |
| Implied three-year usage | 3 × 3,450 | 10,350 printing hours. No durability claim is established. |
| Hourly printer allocation | $1,160 / (3 × 3,450) | $0.112077/hour = 11.2077¢/hour, approximately 11¢. |
| Original running total, no standby | $112.47 + $519.60 + $178 | $810.07. Adding the spoken rounded inputs $113 + $520 + $178 gives $811; “about $810” is fine at coarse precision. |
| Original running hourly average | $810.07 / 3,450 | $0.234803/hour = 23.4803¢, approximately 23¢. |
| Original ownership-inclusive hourly average | ($810.07 + $386.6667) / 3,450 | $0.346880/hour = 34.6880¢, approximately 35¢, not 34¢ by nearest-cent rounding. |
| Original running-cost shares | $519.60, $178, and $112.47 each divided by $810.07 | About 64.14%, 21.97%, and 13.88%. The original 64/22/14 graphic is correct for the total excluding standby. |
| Corrected running total | $119.39424 + $519.60 + $178 | $816.99424, approximately $817. |
| Corrected hourly averages | $816.99424 / 3,450; ($816.99424 + $386.6667) / 3,450 | 23.6810¢ running; 34.8887¢ including the printer. Round to 24¢ and 35¢. |
| Corrected running shares | Each of $519.60, $178, $119.39424 divided by $816.99424 | 63.599%, 21.787%, 14.614%; display 63.6/21.8/14.6. |
| Parts allocation per hour and box | $178 / 3,450; then × 4 | $0.051594/hour; $0.206377 for the box, approximately $0.21. |
| Printer allocation per box | $1,160 / (3 × 3,450) × 4 | $0.448309, approximately $0.45. |
| Box without standby allocation | $1.299 + $0.1304 + $0.206377 + $0.448309 | $2.084086. Rounded displayed line items $1.30 + $0.13 + $0.21 + $0.45 sum to $2.09. This penny difference is rounding, not evidence of measured accuracy. |
| Box with standby allocated by printing hours | Previous exact total + ($6.92424 / 3,450 × 4) | $2.092114, approximately $2.09. Running portion is $1.643805, approximately $1.64, or roughly $1.65 in speech. |
| Why box cost exceeds four times annual average | Annual purchased mass/hour = 40,000 / 3,450 = 11.594 g/h; box = 100 / 4 = 25 g/h | The box uses over twice the assumed annual material rate. Annual $/hour is an average, not a universal job quote. |
| Three months' averaged filament spending | $519.60 × 3 / 12 | $129.90, greater than $112.47 printing power or $119.39 including standby. Actual spending by calendar quarter is not known. |
| Florida state sales-tax illustration | $519.60 × 0.06 | $31.176, approximately $31.18, before any applicable county surtax. |
| Specialty-material normalization | $39.99 / 0.5 kg; compare with $19.99 / 1 kg | $79.98/kg versus $19.99/kg, approximately 4.00 times, for the cited starting-size comparison. |

**INTERPRETATION:** Retaining the existing $1,160 and $178 inputs here is not an endorsement of their unverified purchase-price basis. If receipts change those inputs, propagate the changes to annual totals, hourly rates, charts, and the box example. Do not add an assumed startup-energy allowance on top of a measured whole-job average that already includes startup.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, actual average electricity:** The claimed 200 W annual average and roughly 8 W standby need measurement on this configuration. Record cumulative kWh over complete representative jobs, not just a momentary watts display. Include heat-up, cooling, failed attempts, and separately powered AMS units within a clearly defined boundary. Divide measured kWh by corresponding elapsed hours for the average. A short sample still does not establish an entire year's consumption. [Manufacturer power specification](https://store-test.bblcdn.com/s7/default/ce5ed546153740e5816c1aedd37da14a/spec.pdf); [DOE standby measurement documentation](https://www.energy.gov/cmei/femp/measuring-standby-power).
- **HYPOTHESIS, box and multicolor example:** No supplied file establishes a four-hour, 100 g box or 38 g of flushing. A saved sliced project can establish a prediction; a timed print and separate weighed model, supports, tower, and discarded material can test it. Weighing the finished part alone cannot establish all consumed filament. Demonstrating waste heavier than the part requires both masses from the same job. [University operational documentation](https://www.ucreatestudio.is.ed.ac.uk/reducing_bambu_lab_waste_filament).
- **HYPOTHESIS, annual failure losses:** A real example of a failed print cannot validate a yearly 7–8% rate or $47 loss. That requires job records with a defined denominator, actual failed-attempt consumption, and a consistent rule for reprints. These records were not supplied; the claims remain **UNVERIFIABLE**.
- **HYPOTHESIS, private history:** Annual hours, account rates, purchase counts, actual amounts paid, stock remaining, PLA/PETG mix, and ownership need dated records. A present-day demonstration cannot recover missing historical evidence. Web pages cannot validate these personal facts.
- **HYPOTHESIS, longevity and savings:** Three years of useful life, future resale proceeds, the number of annual replacement parts, and a particular settings change's savings remain assumptions. A short demo cannot prove longevity or what most viewers expect. A before-and-after slice can compare predicted material and duration; it cannot establish physical strength without appropriate testing.

**INTERPRETATION, safety review:** No explicit instruction in the supplied script directs dangerous wiring, hot maintenance, or a particular unsafe drying method. The phrase “watch the first layer” should remain a troubleshooting suggestion, not a promise of safe unattended operation. Any added maintenance footage should follow Bambu's instructions to isolate power and let hot parts cool; any added drying temperature must be Fahrenheit first, then Celsius. [Manufacturer safety and maintenance documentation](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf).

**Finding count: 5 MUST FIX, 11 SHOULD FIX, 3 OPTIONAL.**
