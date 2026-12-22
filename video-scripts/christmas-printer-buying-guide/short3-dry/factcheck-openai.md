# Fact-check: Keep Your Filament Dry for a Few Dollars

## 1. Overall verdict

The Short is broadly accurate, including its distinction between dry storage and active drying, and its manufacturer-check caveat makes the PLA advice reasonable. There are **0 MUST FIX, 2 SHOULD FIX and 3 OPTIONAL findings**, chiefly an unsupported complete-build price and wording that presents possible moisture symptoms as inevitable. The content matches the supplied companion, uses Fahrenheit before Celsius, and contains no clearly unsafe procedure as written.

Reviewed on December 21, 2026. Scope: every factual statement in the Short's narration and its visual direction; setup headers excluded. The companion was checked only for coverage and consistency, without searching for it or independently fact-checking it. Manufacturer instructions and product listings are source-reported evidence, not experiments independently reproduced here; no forum or issue-report evidence supports the conclusions below.

## 2. Findings, ordered by severity

### 1. The complete dry-box price has no verifiable shopping list

**Script:** “Now you've got a dry box for a few dollars.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Status: UNVERIFIABLE for the proposed build.**

The cost covers a container, desiccant and a humidity gauge, but none is identified or priced. As a comparison, IKEA lists its 4-quart airtight container alone at US$7.99 with its membership promotion, normally US$9.99. That does not prove a cheaper build is impossible, especially with reused supplies; it shows why this complete-kit promise needs an actual bill of materials. The IKEA example is a price comparison, not a verified spool-fitting recommendation.

**Replacement:** “Now you've got a simple dry box without buying specialist storage.”

**Evidence:** OBSERVED FACT, manufacturer/retailer product documentation. [IKEA 365+ 4-quart container, price and product details](https://www.ikea.com/us/en/p/ikea-365-dry-food-storage-with-lid-rectangular-plastic-60625617/). The displayed membership offer ends December 21, 2026; prices are a snapshot, not a future guarantee. The companion repeats the original price claim, so this is a shared unsupported estimate, not a contradiction.

### 2. Moisture symptoms are possible, not a required checklist

**Script:** “Wet filament strings, pops and crackles while it prints, and can make weaker parts.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

The symptoms and potential strength loss are supported. However, the sentence makes stringing and audible noises sound inevitable. Their presence varies, and their absence does not establish that a spool is dry. The companion already says wet filament “can string, pop and crackle,” which is the better wording. This needs one small qualification, not a longer diagnostic disclaimer.

**Replacement:** “Wet filament can string, pop and crackle while it prints, and can make weaker parts.”

**Evidence:** OBSERVED FACT, manufacturer documentation. [Polymaker, Wet Filament, symptoms and moisture mechanism](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament); [Prusa, Drying filament, recognition section](https://help.prusa3d.com/article/drying-filament_332086). These describe possible defects and reduced layer adhesion rather than guaranteeing every symptom.

### 3. Check the whole spool fit, not just width

**Script:** “An airtight cereal container holds one spool. Just check it's wide enough for yours. A storage box with a sealing lid holds several.”

**Grade: OPTIONAL. Label: INTERPRETATION.**

The storage concept is sound, but a container can be wide enough and still be too short or narrow in another direction. Lid clearance and room for the desiccant and gauge also matter. “Several” depends on the box and spool sizes. The existing fit warning substantially addresses this; broadening it is a useful small improvement.

**Replacement:** “An airtight cereal container can hold one spool. Check the whole spool fits with the lid shut. A bigger sealed box holds several.”

**Evidence:** OBSERVED FACT, manufacturer guidance published as a blog, weaker than a dimensional drawing or fit test. [Polymaker, storage-method table, internal-clearance and seal requirements](https://shop.polymaker.com/en-gb/blogs/news/how-to-store-3d-printer-filament). Actual fit remains UNVERIFIABLE without dimensions or the proposed objects.

### 4. Desiccant needs maintenance

**Script:** “Add some desiccant, those little beads that soak up moisture, and a cheap humidity gauge.”

**Grade: OPTIONAL. Label: OBSERVED FACT.**

The explanation is appropriate for silica-gel beads. The useful missing fact is that their moisture capacity is finite: they need replacement or regeneration once saturated. The companion includes this maintenance advice, so a brief reminder would reinforce rather than change its message.

**Replacement:** “Add moisture-absorbing desiccant and a cheap humidity gauge. Replace or recharge the desiccant when it's saturated.”

**Evidence:** Manufacturer product documentation, FAQ “How do I dry the desiccants?” [Polymaker PolyDryer](https://shop.polymaker.com/products/filament-dryer). Its specific indicator colors and regeneration procedures apply to that product; any recharge method must follow the chosen desiccant's instructions. No generic heating recipe is proposed here.

### 5. Identify the currency and basic-dryer scope

**Script:** “They're about forty to eighty dollars.”

**Grade: OPTIONAL. Label: INTERPRETATION.**

The range is defensible for basic models. SUNLU's official page currently lists the S1 Plus from US$38.99, S2 from US$44.99 and SP2 from US$69.99. Larger models cost more. The companion explicitly specifies US dollars and a basic dryer; the standalone Short loses both helpful qualifiers.

**Replacement:** “Basic dryers are about forty to eighty US dollars.”

**Evidence:** OBSERVED FACT, manufacturer sales documentation. [SUNLU official dryer guide and listed prices](https://store.sunlu.com/pages/filament-dryer-guide). These are advertised starting/promotional prices, not a market-wide average or a delivered-price guarantee. Local comparison: companion.md, SETUP and section 4.

## 3. Claims that check out

| Claim or visual | Label and assessment | Evidence type and source |
|---|---|---|
| Filament takes up water from the air. | **OBSERVED FACT.** Supported for the PLA, PETG and TPU being discussed. The opening is acceptable general-audience shorthand, not a measurement of the viewer's particular spool. | Manufacturer documentation: [Polymaker, Wet Filament](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament). |
| Moisture can cause strings, nozzle noises and weaker parts. | **OBSERVED FACT.** The mechanisms and possible consequences check out; finding 2 addresses only the categorical wording. | Manufacturer documentation: [Polymaker](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament), [Prusa](https://help.prusa3d.com/article/drying-filament_332086). |
| PLA is comparatively forgiving; PETG and TPU need more moisture care. | **OBSERVED FACT.** Supported as a practical qualitative comparison. “Much fussier” need not imply a numerical absorption ratio. | Manufacturer documentation: [Polymaker's material sensitivity categories](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament). |
| A suitable sealed container plus desiccant provides dry storage; a larger box can hold multiple spools. | **OBSERVED FACT** for the method; **INTERPRETATION** for unspecified container capacity. Homemade storage is valid. | Manufacturer documentation: [Prusa, prevention](https://help.prusa3d.com/article/drying-filament_332086); manufacturer build guide, a blog rather than independent testing: [Prusa dryboxes](https://blog.prusa3d.com/dryboxes-and-alternative-spool-holders-not-only-for-multimaterial-upgrade_30525/). |
| Desiccant captures moisture; a humidity gauge is useful inside the box. | **OBSERVED FACT.** The gauge measures air humidity, not the filament's water content. | Manufacturer documentation: [Polymaker PolyDryer FAQ](https://shop.polymaker.com/products/filament-dryer); instrument-maker reference: [ThermoWorks glossary, hygrometer](https://www.thermoworks.com/blogs/learning-center/thermoworks-terms-glossary). |
| “Storage won't fix it, but a filament dryer can.” | **INTERPRETATION, supported practical advice.** Passive storage should not be relied upon to recover a damp spool. The Short recommends active drying without claiming it is the only possible technology. | Manufacturer guidance, published as a blog: [3D-Fuel, passive dry-box distinction](https://www.3dfuel.com/blogs/news/how-to-dry-3d-printer-filament). |
| Around 120°F, approximately 50°C, for six to eight hours; check the maker. | **OBSERVED FACT** for a supported example, not a universal recipe. 3D-Fuel specifies 122°F (50°C), six to eight hours, for its Standard PLA+ and Tough Pro PLA+. Prusa instead specifies 113°F (45°C), six hours, for Prusament PLA/rPLA. The script's “try around” and maker caveat accommodate this variation. | Manufacturer blog guidance with product-specific settings: [3D-Fuel](https://www.3dfuel.com/blogs/news/how-to-dry-3d-printer-filament); manufacturer documentation: [Prusa](https://help.prusa3d.com/article/drying-filament_332086). |
| “One of six things” and the promised full-video topic. | **OBSERVED FACT, local document.** Companion section 4 covers dry storage, cereal containers, desiccant, gauges, dryers, the same price range and the same approximate PLA cycle. It is one of six numbered categories. “Worth buying” is **INTERPRETATION**, an editorial recommendation. | Supplied companion.md, sections 1–6, especially “4. KEEP YOUR FILAMENT DRY.” Publication on the channel is accepted from the user's stated context, not independently verified online. |
| Spool, moisture symbols, sound waves, containers, desiccant, gauge, dryer and cereal-container end card. | **INTERPRETATION.** These correspond to the narration. No written visual direction introduces conflicting numbers, labels or units. Drops work as symbolic moisture icons; they do not establish visible liquid on an actual spool. | Script.md visual direction; manufacturer blog guidance says moisture-loaded filament can look normal: [Polymaker storage guide](https://shop.polymaker.com/en-gb/blogs/news/how-to-store-3d-printer-filament). |

**Safety review — OBSERVED FACT / INTERPRETATION:** Prusa warns that excessive drying temperatures can make filament soften and stick together, and identifies spool heat limits as a separate concern. The instruction to check the filament maker is therefore substantive and should remain. The Short does not propose a kitchen oven, heating a cereal container, or another improvised heating method; no additional unsafe procedure is present in the supplied directions. Source: manufacturer documentation, [Prusa drying methods and spool guidance](https://help.prusa3d.com/article/drying-filament_332086).

## 4. Calculations rechecked

**CALCULATION — temperature conversion.** NIST gives Celsius = (Fahrenheit − 32) / 1.8 and Fahrenheit = Celsius × 1.8 + 32. Source: standards-agency documentation, [NIST SI Units: Temperature, exact conversions](https://www.nist.gov/pml/owm/si-units-temperature).

- **120°F = 48.888…°C:** (120 − 32) × 5 / 9 = 88 × 5 / 9 = 440 / 9 = 48.888… .
- **122°F = 50°C:** 50 × 9 / 5 + 32 = 90 + 32 = 122.
- The rounding difference is 122 − 120 = **2°F**, equivalent to 2 × 5 / 9 = **1.111…°C**. “Around” makes the narration reasonable; this is not a material calculation error. The companion likewise uses an approximate conversion.
- The comparison above, **113°F = 45°C**, checks as (113 − 32) × 5 / 9 = 81 × 5 / 9 = 45.

**CALCULATION — companion count.** Filament + calipers + hand tools + dry storage + plate care/spare plate + extra nozzles = 1 + 1 + 1 + 1 + 1 + 1 = **6 categories**. Dry storage is number 4. The Short promises no more detailed coverage than the companion provides.

**CALCULATION — build cost.** Required total = container + desiccant + gauge, plus any applicable tax/shipping. Those inputs are unspecified, so no numerical total can be independently recomputed. Finding 1 is the resulting verification gap; a single container price is not a complete build calculation.

**OBSERVED FACT:** Six to eight hours is a sourced drying recommendation, not a result calculable from the information supplied. There are no angles, geometric formulas or other numerical derivations in the Short. Its temperature order already follows Fahrenheit first, then Celsius.

## 5. What cannot be verified without a real demonstration

No slicer, printer, drying cycle, physical fit test or experiment was run for this review. The script proposes illustrations rather than a controlled test.

- **UNVERIFIABLE; HYPOTHESIS until tested:** The selected cereal container will fit the selected spool, gauge and desiccant with its lid fully sealed. Verify actual internal clearance and lid closure. A drawing alone cannot establish capacity or airtightness.
- **UNVERIFIABLE; HYPOTHESIS until tested:** This particular box and desiccant quantity will maintain adequately dry air over the intended storage period. That needs observations over time under stated conditions, including opening the lid.
- **UNVERIFIABLE; INTERPRETATION:** A low reading on the pictured gauge would not establish that the spool itself is dry. The instrument measures air humidity, as documented by [ThermoWorks](https://www.thermoworks.com/blogs/learning-center/thermoworks-terms-glossary); filament moisture needs separate evidence. No quantitative drying result is actually claimed in the visual direction.
- **UNVERIFIABLE; HYPOTHESIS until tested:** The proposed cycle will dry every layer of a particular spool in a particular dryer. The real temperature, initial moisture, airflow and material affect the outcome; manufacturer settings are guidance, not proof of this unperformed run. [Polymaker's product FAQ](https://shop.polymaker.com/products/filament-dryer) explicitly identifies conditions affecting the final state.
- **UNVERIFIABLE; HYPOTHESIS until tested:** Drying will eliminate a particular print's stringing/noises or increase its strength. A controlled before/after print comparison could assess those observations; a strength claim needs comparable specimens and a suitable mechanical test. Sound-wave graphics and droplet icons cannot measure either result. Manufacturer documentation supports the general possibility, not an outcome for unseen samples: [Polymaker](https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament).

**INTERPRETATION — production limitation:** No finished video or graphics were supplied, so only the written visual plan was checked. Actual on-screen readings, label text, timing and the end-card destination remain uninspected. The published companion's availability was not searched, as requested.
