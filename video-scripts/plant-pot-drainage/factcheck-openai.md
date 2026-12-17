# Fact-check: A Printed Plant Pot That Doesn't Leak

## 1. Overall verdict

The basic pot-and-saucer explanation is sound, but the script needs corrections before recording, especially its slope dimension, water-clearance graphic, vase-mode description, and self-watering mechanism. Official documentation and public source code support much of the software walkthrough, but they cannot establish that this particular print, footage, or long-term water test performed as described. There are **6 MUST FIX, 9 SHOULD FIX, and 4 OPTIONAL findings** below.

Reviewed on November 19, 2026. Scope: all factual assertions in the narration and all proposed visuals; setup header lines were excluded. The draft's production notes are author-supplied assertions, not independent evidence. No printer, slicer, CAD session, physical experiment, or video playback was run. Public Layerling code was inspected at commit `d115a5846bac89ff43f23b0dcd25c701dc1b7fe1`; Bambu Studio code at `8e524a39d4c4cd0541801c1c46d2f77debb0bf1d`. Those snapshots do not establish the version used for the recording. Manufacturer test articles are identified as such, not presented as peer-reviewed studies. Forum and issue reports were not needed to substantiate the findings.

## 2. Findings, ordered by severity

### 1. The requested 3 mm slope is limited to 1.2 mm

**Quote:** BUILDING: “the bottom to two point four.” DRAINAGE: “I gave it three millimeters.” Visual: “Slope to the hole 3 mm.”

**Grade: MUST FIX. Label: OBSERVED FACT + CALCULATION. Evidence: source code.**

Layerling computes the actual drop as `min(requested slope, max(0, bottom thickness - 1.2))`. With the stated bottom, that is 1.2 mm, even if the input field retains 3. The code also generates a slope-limited note. The graphic must distinguish the entered value from the resulting geometry. A genuine 3 mm drop requires at least a 4.2 mm bottom under these conditions; changing that would also change the print being described.

**Replacement:** “I entered three millimeters, but this bottom limits the actual drop to one point two. That keeps enough plastic beneath the holes.”

**Visual replacement:** “REQUESTED: 3 mm · ACTUAL DROP: 1.2 mm.” Show the limit note and the resulting section. Do not imply that a sloping empty floor eliminates moisture retained within potting mix.

**Source:** [Layerling geometry, floorLayout, lines 1393–1443](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L1393).

### 2. The rests do not guarantee clearance above the water

**Quote:** “two and a half millimeters above the saucer's floor, so the bottom of the pot isn't sitting in the water.” Visual: “2.5 mm ABOVE THE WATER.” PAYOFF: “let the saucer's rests keep it out of the puddle.”

**Grade: MUST FIX. Label: OBSERVED FACT + CALCULATION. Evidence: source code and extension documentation.**

The code fixes the rib height above the floor, not above a changing water surface. Once water depth reaches 2.5 mm, it reaches the pot's underside. The code comment makes the same overreach as the script; a comment is not proof of fluid clearance. The later instruction to empty the saucer is correct and should govern the payoff too.

**Replacement:** “The rests lift the pot two and a half millimeters above the floor. Empty the saucer before the water reaches the pot.”

**Payoff replacement:** “Give it holes, slope the floor toward them, and empty the saucer after watering.”

**Visual replacement:** “2.5 mm ABOVE SAUCER FLOOR.” Draw the dimension between solid surfaces, with a separate waterline.

**Sources:** [Layerling rib geometry](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L228); [University of Maryland container guidance](https://www.extension.umd.edu/resource/growing-vegetables-containers-and-salad-tables).

### 3. The self-watering explanation is missing its water connection and level control

**Quote:** “A basket with a holey floor sits above the water”; “Water climbs up from the tank into the soil by capillary action”; “The soil stays moist without being soaked”; “water from the top for the first few weeks.” Visual: blue arrows crossing from reservoir to raised insert.

**Grade: MUST FIX. Label: OBSERVED FACT + INTERPRETATION; HYPOTHESIS for this insert's performance. Status: UNVERIFIABLE as a working watering system. Evidence: source code, extension documentation, manufacturer instructions.**

The inspected generator creates a perforated floor, solid supporting columns and a refill shaft. It does not establish a continuous porous connection from water to soil. Capillary transport needs contact through a wick or growing medium; arrows cannot cross an air gap. Roots eventually entering water would be a different mechanism. There is also no demonstrated maximum fill level or overflow protection, so “without being soaked” is unsupported, especially outdoors. Commercial establishment periods depend on the system and plant; LECHUZA specifies twelve weeks for one system, not a universal few weeks.

**Replacement:** “The insert sits over a reservoir, with a shaft for refilling. Capillary watering needs a wick or potting mix connecting water to soil. That connection still needs testing here. Keep water below the insert, and protect a reservoir without an overflow from rain. Water from above until the plant can draw from below.”

**Visual replacement:** Show an actual verified wick or medium connection and maximum waterline. Otherwise label this “INSERT DESIGN, WATERING PERFORMANCE UNTESTED” and remove the wicking arrows. Keep the paper-towel comparison only when its immersed end is visible.

**Sources:** [Layerling insert construction](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L294); [Maryland self-watering containers and overflow](https://extension.umd.edu/resource/self-watering-containers); [USGS capillary action](https://www.usgs.gov/water-science-school/science/capillary-action-and-water?trk=article-ssr-frontend-pulse_little-text-block); [LECHUZA system instructions, page 2](https://media.lechuza.com/lechuza-info-selfwateringsystem_en.pdf); [LECHUZA outdoor drainage guidance](https://www.lechuza.world/frequently-asked-questions/faq.html).

### 4. Vase mode can print a proper bottom

**Quote:** “Solid is for your slicer's vase mode”; “it has no proper floor for drain holes.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: official slicer documentation and source code.**

Spiral vase mode retains configurable bottom solid layers. Layerling's particular drain-hole feature requires its hollow build mode, which is the actual limitation here. Do not turn that CAD restriction into a statement that vase-mode prints lack a floor. The single spiral wall explanation is otherwise correct for ordinary vase mode.

**Replacement:** “Vase mode prints a single spiral wall above solid bottom layers. But Layerling's drain-hole feature needs Hollow with wall, so that's my choice.”

**Visual replacement:** Show bottom layers beneath the spiral wall, then highlight the hollow build required for these modeled holes.

**Sources:** [PrusaSlicer spiral vase documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer); [Layerling drain-hole condition](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L1424).

### 5. Epoxy is not a guarantee, and needs product-specific handling

**Quote:** “If you need a guarantee, you can coat the inside with a sealant like epoxy.” Visual: “SEALANT: OPTIONAL.”

**Grade: MUST FIX. Label: OBSERVED FACT + INTERPRETATION. Evidence: manufacturer application and safety documentation.**

An unspecified coating cannot guarantee a leak-free result. Coverage, adhesion, mixing, cure and suitability for continued water exposure matter. Uncured resin and hardener also require exposure precautions. The script can mention coating without becoming an epoxy tutorial, but should not present it as an automatic cure or imply that any epoxy is suitable for plant or edible-growing contact.

**Replacement:** “A suitable coating can help seal leaks, but it still needs testing. Follow its safety and curing instructions before adding water.”

**Visual replacement:** “COATING MAY HELP · FOLLOW PRODUCT INSTRUCTIONS.” If application is shown, depict the protective equipment specified for that product.

**Sources:** [WEST SYSTEM barrier-coating instructions](https://www.westsystem.com/instruction/epoxy-basics/barrier-coating/); [WEST SYSTEM exposure precautions](https://www.westsystem.com/safety/preventing-overexposure/).

### 6. ASA recommendation omits a material printing precaution

**Quote:** “For a pot out in full sun, go with ASA, because it's made to stand up to sunlight.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

The UV-resistance recommendation checks out. However, this is actionable printing advice for a general audience, and ASA documentation explicitly calls for ventilation because of its emissions. An enclosure used for temperature control does not by itself establish adequate exposure control.

**Replacement:** “For full sun, ASA resists sunlight well. Print it with suitable ventilation, and follow your printer's enclosure guidance.”

**Visual replacement:** Add “VENTILATE WHEN PRINTING” to the ASA card; do not depict an occupied, unventilated room as the recommended setup.

**Source:** [Prusa ASA material and printing precautions](https://help.prusa3d.com/article/asa_1809?product=mk3-5).

### 7. The leak animation teaches an incomplete extrusion model

**Quote:** “round lines of filament ... like logs”; “tiny channels between the layers”; “It's often slow, a damp spot after an hour or a drip after a day”; “the very first layer is often the best seal of all.”

**Grade: SHOULD FIX. Label: OBSERVED FACT + INTERPRETATION. Evidence: slicer documentation and manufacturer test report, not a peer-reviewed study.**

Supported extrusion is flattened, not stacked circular logs. Gaps between tracks, seams, and floor-to-wall joins also matter. Prusa's tests implicated seams and infill/perimeter transitions particularly strongly; they only suggested that first-layer compression might explain their sealed bottoms. Neither that report nor the other sources establishes the script's frequency claims or hour/day timetable.

**Replacement:** “The nozzle presses plastic into flattened lines. Gaps can remain between them, at seams, or where the floor meets the wall. Water can seep through those gaps. A good first layer helps, but the whole shell needs to seal. Some leaks take time to show.”

**Visual replacement:** Draw flattened beads and several possible leakage routes. The first-layer panel may show compression, without a “best seal” implication. Keep the more-walls, bottom-thickness and temperature advice, but phrase adjustments as things to test within the filament maker's range.

**Sources:** [Slic3r extrusion geometry](https://manual.slic3r.org/advanced/flow-math); [Prusa's watertight-print tests](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/); [Prusa PETG bonding guidance](https://help.prusa3d.com/article/petg_2059).

### 8. The soil explanation overstates drainage and inevitable root rot

**Quote:** “most of those pockets should drain and fill back up with air”; “the roots can't breathe, and they start to rot”; “a lot of plants never come back”; “Drainage holes fix that.”

**Grade: SHOULD FIX. Label: OBSERVED FACT + INTERPRETATION. Evidence: university extension documentation.**

Container media retain water in smaller pores after larger pores drain; “most” is unsupported. Saturation reduces root oxygen and favors root problems, but no-hole containers do not inevitably rot every plant. Holes allow excess water to escape but cannot correct unsuitable growing medium or repeated overwatering. The mortality frequency is UNVERIFIABLE as written because there is no defined population or evidence. A short mention of suitable potting mix is a useful missing fact.

**Replacement:** “Roots need air as well as water. After watering, larger pores drain while smaller pores hold moisture. If the mix stays saturated, roots can lose oxygen and develop rot. Drainage holes let excess water escape, but you still need a suitable potting mix and sensible watering.”

**Visual replacement:** Leave moisture in smaller pores after drainage. Label the brown-root example “PROLONGED WATERLOGGING,” without implying instant or inevitable disease.

**Sources:** [Purdue, pores in soilless substrates](https://www.extension.purdue.edu/extmedia/HO/HO-287-W.pdf); [Maryland growing media guidance](https://extension.umd.edu/resource/growing-media-potting-soil-containers); [Penn State indoor plant diseases](https://extension.psu.edu/pest-and-disease-problems-of-indoor-plants).

### 9. Tighten what the quick demonstration actually proves

**Quote:** HOOK: “It runs through the soil”; “ONE PART LEAKS. ONE DOESN'T.” TEST: “To prove the saucer really had been full”; “a saucer under a houseplant sits wet for months.” PAYOFF: “In my test, no.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Status: UNVERIFIABLE for the particular footage. Evidence: draft's description of an unprovided demonstration; manufacturer test report for context.**

No clip is present in this folder. The production description reports a pour-through test but does not establish soil in the pot. Pouring retained water onto a towel demonstrates that some water remained, not that the saucer had been full. A visibly dry towel can establish no visible leakage during the observation period, not indefinite watertightness, a quantified leak rate, or absence of coating. The script already acknowledges a quick test, so preserve that restraint throughout. “Sits wet for months” also conflicts with the correct advice to empty it after watering.

**Replacement, hook:** “Watch where the water goes. It runs through the pot's holes and into the saucer. When I lift it, the towel still looks dry.”

**Replacement, test:** “Then I tipped the water still in the saucer onto the towel. This was a quick check, not a long-term leak test.”

**Replacement, longevity:** “A houseplant saucer gets wet repeatedly over months, so a quick check isn't the whole story.”

**Replacement, payoff:** “In this quick test, it didn't need sealing. I couldn't see any water on the towel underneath.”

**Visual replacement:** “POT DRAINS · SAUCER PASSES QUICK CHECK.” Show “NO VISIBLE LEAK DURING THIS TEST,” with elapsed time only if verified. Retain “through the soil” only if the footage shows soil.

**Source:** [Prusa's documented water-retention testing](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/). This supports testing, not this user's result; no public URL can independently authenticate the missing clip.

### 10. Distinguish the process preset, wall-loop setting and actual shell

**Quote:** “standard zero point two millimeter profile, which means two walls and fifteen percent infill”; “three wall lines or more, five bottom layers.” Visual: “0.2 mm · 2 walls · 15% infill.”

**Grade: SHOULD FIX. Label: OBSERVED FACT + INTERPRETATION. Evidence: source code and slicer documentation.**

The inspected P2S preset does inherit two wall loops, 15% sparse infill, three bottom shell layers and five top shell layers. Those values are preset settings, not the meaning of a 0.20 mm layer height. A modeled hollow wall has inner and outer boundaries, so a wall-loop setting of two does not establish only two extrusion lines across its entire thickness. Likewise, five bottom layers are not the same as the CAD bottom thickness. Layerling's quoted advice is authentic, but remains a starting recommendation rather than a validated recipe for months of service.

**Replacement:** “I used the P2S zero point two millimeter Standard preset, with wall loops set to two and fifteen percent infill.”

**Replacement, recommendation:** “Layerling suggests at least three wall lines and five bottom layers. That's a starting point. Check the sliced shell, then test it.”

**Visual replacement:** “0.20 mm LAYERS · WALL LOOPS: 2 · SPARSE INFILL: 15% · BOTTOM SHELL LAYERS: 3.” Keep the recommendation clearly separate from the actual print settings.

**Sources:** [P2S Standard preset](https://github.com/bambulab/BambuStudio/blob/8e524a39d4c4cd0541801c1c46d2f77debb0bf1d/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20P2S.json); [0.20 mm parent](https://github.com/bambulab/BambuStudio/blob/8e524a39d4c4cd0541801c1c46d2f77debb0bf1d/resources/profiles/BBL/process/fdm_process_single_0.20.json); [intermediate parent](https://github.com/bambulab/BambuStudio/blob/8e524a39d4c4cd0541801c1c46d2f77debb0bf1d/resources/profiles/BBL/process/fdm_process_single_common.json); [base settings](https://github.com/bambulab/BambuStudio/blob/8e524a39d4c4cd0541801c1c46d2f77debb0bf1d/resources/profiles/BBL/process/fdm_process_common.json); [Layerling wording](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/messages.en.ts#L4435); [slicer shell documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer).

### 11. The claimed hidden-saucer prohibition was not verified

**Quote:** “One thing Layerling won't let you do is combine the self-watering insert with the hidden saucer. You pick one.” Visual: “Not with the hidden saucer.”

**Grade: SHOULD FIX. Label: OBSERVED FACT + INTERPRETATION. Status: UNVERIFIABLE for the recorded build. Evidence: source code inspection.**

The inspected accessory generator has separate branches for these two options; the layout request builder also requests them independently. No mutual-exclusion rule was found in those paths or the repository searches. That is insufficient to certify every UI behavior, but it does not support the categorical prohibition. A watertight reservoir does not ordinarily need a drainage saucer, which is a design distinction rather than a demonstrated software restriction.

**Replacement:** “This is a different setup: the outer pot stores water instead of draining into a saucer.”

**Visual replacement:** “RESERVOIR SETUP: OUTER POT HOLDS WATER.” Restore the prohibition only if the exact recorded version visibly enforces it.

**Sources:** [Layerling accessory generator](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L262); [independent accessory requests](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vaseShape.ts#L405).

### 12. Separate the gravel debate from replacing holes

**Quote:** “skip the holes and put a layer of gravel in the bottom instead. That one's debated.” Visual: “GRAVEL LAYER? DEBATED.”

**Grade: SHOULD FIX. Label: OBSERVED FACT + INTERPRETATION. Evidence: extension documentation and original peer-reviewed study.**

Whether a coarse layer changes water retention is debated; whether it creates an outlet in a sealed pot is not. Nebraska Extension supports the warning about a perched saturated zone. However, Rowe's 2025 experiment found reduced overall retention in many tested combinations, with media-dependent results; it studied containers that could drain, not gravel replacing holes. The existing “can” is appropriately cautious, but the disputed question is attached to the wrong proposition.

**Replacement:** “Gravel doesn't replace drainage holes. Its effect on moisture depends on the mix and setup, and research isn't unanimous. For this pot, keep the holes.”

**Visual replacement:** “GRAVEL DOESN'T REPLACE AN OUTLET.” If discussing the study, do not depict it as a test of sealed pots or plant survival.

**Sources:** [Nebraska Extension gravel guidance](https://extension.unl.edu/statewide/dixon/The%20Hard%20Truth%20about%20Rocks%20at%20the%20Bottom%20of%20Planting%20Containers.pdf); [Rowe, 2025, drainage-layer experiment](https://pmc.ncbi.nlm.nih.gov/articles/PMC11856292/).

### 13. Six-millimeter holes are a choice, not a demonstrated anti-clogging threshold

**Quote:** “six millimeters, so the holes are big enough that a bit of soil won't block them straight away.”

**Grade: SHOULD FIX. Label: HYPOTHESIS. Status: UNVERIFIABLE for the chosen growing medium. Evidence: extension documentation supports holes of similar size, not this anti-blockage result.**

Purdue recommends approximately quarter-inch holes for containers, so 6 mm is reasonable. Blockage still depends on medium, roots and contact underneath. An empty-pot pour does not test soil blockage. Also, the generated five-hole pattern has one central hole and four around it; a literal straight section will not show all five cut open. Use a bottom view or a clearly labeled schematic for the total count.

**Replacement:** “I chose five holes, each six millimeters across. Check that your potting mix doesn't block them and that water can escape underneath.”

**Visual replacement:** Bottom view labeled “5 HOLES · Ø 6 mm,” then a separate section showing the actual intersected holes.

**Sources:** [Purdue container guidance](https://extension.illinois.edu/sites/default/files/container_raised_bed_gardening-_purdue.pdf); [Layerling hole placement and fit checks](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L1424); [RHS on root blockage](https://www.rhs.org.uk/container-gardening/how-to-repot-a-plant).

### 14. Edible growing is not established by a food-contact video

**Quote:** “If you're growing herbs to eat, that's a different question, about what's safe to touch food. My food-safe filaments video covers it.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Status: UNVERIFIABLE for this filament's edible-growing suitability and the linked video's coverage. Evidence: extension documentation; no material-specific migration study supplied.**

Growing roots in long-term contact with wet media or a reservoir is a different exposure scenario from a utensil touching food. The script does not explicitly certify the pot, which is good, but the referral implies the other video resolves this specific question. The linked video could not be retrieved. University guidance recommends suitable food-safe reservoir materials; it does not certify this printed PETG, its colorants, or any proposed coating.

**Replacement:** “Growing edible herbs raises a separate material-safety question. My food-contact video gives background, but it doesn't certify this printed pot for growing food.”

**Visual replacement:** “EDIBLE GROWING: CHECK MATERIAL SUITABILITY.” Avoid a food-safe badge on the printed pot.

**Sources:** [University of Minnesota hydroponic container guidance](https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/small-scale-hydroponics); [referenced video, not independently reviewed](https://youtu.be/v0EuWurVl1U).

### 15. Verify the 70 mm unsupported span against the actual design

**Quote:** “about seventy millimeters across.” Visual: “≈ 70 mm OVER AIR.”

**Grade: SHOULD FIX. Label: CALCULATION + INTERPRETATION. Status: UNVERIFIABLE for the author's file. Evidence: source code; actual model and check output absent.**

The current plain Funnel preset scales its bottom to 62% of its widest diameter. At 100 mm diameter and 90 mm height, a 4 mm foot gives an inner span near 60 mm with 2 mm walls, not 70 mm. Patterns, custom profiles, scaling or a different version could change that. The production note's 2,650 mm² warning is an area and cannot by itself establish a 70 mm span. The sagging concern is reasonable, but the displayed dimension needs a measurement from the same file as the warning.

**Replacement:** “The hollow foot left a wide gap under the floor. That's a demanding bridge, and it could sag.”

**Visual replacement:** “WIDE UNSUPPORTED SPAN,” or retain a dimension only after measuring its two endpoints. A green print check means no detected warnings, not guaranteed successful printing or watertightness.

**Sources:** [Layerling Funnel profile and geometry](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L30); [Prusa bridging guidance](https://help.prusa3d.com/article/poor-bridging_1802?product=core-one-l-plus); [scope of Layerling print checks](https://layerling.com/guide/printing.html).

### 16. Specify a young or small plant for this test pot

**Quote:** “It's a small test pot, big enough for an herb or a succulent.”

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: horticultural guidance.**

A small succulent or young herb is plausible; “an herb” can also suggest a mature plant with much greater space needs. The exterior diameter does not establish usable root volume. No need to make this a container-size lecture.

**Replacement:** “It's a small test pot, sized for a young herb or a small succulent.”

**Sources:** [RHS matching containers to plants](https://www.rhs.org.uk/container-gardening/growing-plants-in-containers); [Illinois Extension mature crop container sizes](https://extension.illinois.edu/newsletters/archive/gardeners-corner/gardeners-corner-spring-2021).

### 17. Drying is useful missing advice for this exact filament

**Section:** WHICH FILAMENT / THE REAL TEST.

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer product documentation.**

Bambu specifically instructs users to dry PETG Translucent and protect it from moisture while printing, warning of bubbles otherwise. This is relevant to a tutorial about sealing an extruded shell. It does not establish whether the author's spool was dry, or that drying alone produces a watertight part.

**Suggested insertion:** “For this translucent PETG, Bambu recommends drying it before printing. Follow the spool's drying instructions.”

**Visual:** A short “DRY BEFORE PRINTING” note. If temperatures are added, show Fahrenheit first, then Celsius. Do not invent a claim that the author dried this spool.

**Source:** [Bambu PETG Translucent, Printing Tips](https://bambulab-eu.myshopify.com/products/petg-translucent).

### 18. Clarify what the 83 g includes

**Quote:** “about eighty grams of filament.” Visual: “83 g.” Production note: “8 g of that is the prime tower.”

**Grade: OPTIONAL. Label: CALCULATION + INTERPRETATION. Evidence: author-supplied figures, not an independent weighing.**

The rounded narration is consistent with 83 g. However, viewers may read it as the mass of the two useful objects. The supplied breakdown leaves 75 g after subtracting the tower. State whether these are slicer estimates or measured usage; the record supplied does not establish that distinction.

**Replacement:** “The plate used about eighty-three grams, including eight grams for the prime tower.”

Use “The slicer estimated” instead of “The plate used” if only the estimate is available.

**Visual replacement:** “83 g TOTAL · INCLUDES 8 g PRIME TOWER,” with “ESTIMATE” if applicable.

**Source URLs:** None independently verify these private job figures. Their provenance is the draft's production note; Bambu's [P2S product announcement](https://blog.bambulab.com/the-icon-redefined-meet-the-p2s-a-completely-reengineered-version-of-the-ultra-productive-p1-series/) verifies the product and timelapse capability only.

### 19. Saucer capacity is not the safe water volume beneath the pot

**Quote:** “Layerling also tells you roughly how much water it holds.” Visual: “holds about … ml.”

**Grade: OPTIONAL. Label: OBSERVED FACT + INTERPRETATION. Evidence: source code.**

The estimate integrates the bowl up to its lowest rim and subtracts the ribs/tabs. It does not subtract the inserted pot's displaced volume or limit the waterline to below the pot. “Roughly” is fair, but viewers should not treat the figure as a fill target for the assembled planter. No actual capacity number is supplied to recalculate.

**Replacement:** “Layerling estimates the empty saucer's capacity. With the pot in place, there's less room, so empty it after watering.”

**Visual replacement:** “APPROXIMATE EMPTY-SAUCER CAPACITY.”

**Source:** [Layerling capacity calculation](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L249).

## 3. Claims that check out

These are supported claims, not authentication of the unprovided recording. Menu labels are checked against the inspected version.

| Claim or visual | Label and evidence type | Assessment and source |
|---|---|---|
| Layerling is free browser CAD; shapes can be dragged onto the workplane and adjusted on the right. | OBSERVED FACT; official documentation. | Supported by the [product page](https://layerling.com/) and [shape guide](https://layerling.com/guide/shapes.html). |
| Vase serves pots, vases and lampshades; Funnel is wider at the top; Solid and Hollow with wall are build choices. | OBSERVED FACT; documentation/source code. | Correct. [Guide](https://layerling.com/guide/shapes.html); [Funnel profile](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L30). |
| A narrow neck can trap a root ball; an outward taper helps removal. | OBSERVED FACT + INTERPRETATION; horticultural documentation. | Sound geometry, without guaranteeing intact removal from every pot. [RHS repotting guide](https://www.rhs.org.uk/container-gardening/how-to-repot-a-plant). |
| Roots need air and water; drainage carries away some dissolved salts from water/fertilizer; empty saucers after watering. | OBSERVED FACT; extension documentation. | Supported. Salt removal requires through-flow. Animate dissolved material, not only chunks of crystals. [Maryland watering guide](https://stage.extension.umd.edu/resource/watering-indoor-plants), [salt management](https://www.extension.umd.edu/resource/fertilizer-toxicity-or-high-soluble-salts-indoor-plants). |
| A small pot can drain through one unobstructed hole; there is no universal hole count. | OBSERVED FACT + INTERPRETATION; extension documentation. | Supported as a possibility, not a flow guarantee. [Minnesota container guidance](https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/propagating-monstera-deliciosa). “Cost you nothing” is acceptable colloquial shorthand for no extra purchased hardware. |
| Bottom and wall; Drain holes; Hole diameter; Slope to the hole; Hollow foot. | OBSERVED FACT; source code. | Labels match the [English interface catalog](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/messages.en.ts#L4142). Inputs and a generated slope are distinct, as finding 1 explains. |
| Accessories; Bowl; Saucer height; Saucer wall; Gap to the pot; Rests; Spout; Grip recess; Lay out accessories. | OBSERVED FACT; source code/documentation. | Labels and functions are supported. The saucer fits the pot's envelope; rim flare makes the gap more nuanced than one constant distance. [Catalog](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/messages.en.ts#L4206), [guide](https://layerling.com/guide/shapes.html). |
| Ribs, centering tabs, front spout and rear grip recess. | OBSERVED FACT; source code. | Implemented, subject to enabled options and fit. A tab is omitted if it cannot fit. [Accessory geometry](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L183). |
| Hidden saucer needs a hollow vase and hollow foot at least 5.5 mm tall. | OBSERVED FACT + CALCULATION; source code. | Correct minimum; width clearance also matters. Fifteen millimeters passes the height condition but does not prove physical fit. [Hidden-saucer branch](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L262). |
| Must hold water conflicts with drain holes; Layerling advises three wall lines, five bottom layers and a sink test. | OBSERVED FACT; source code. | Authentic software guidance, not a certification of water retention. [Interface wording](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/messages.en.ts#L4431). |
| Added perimeters and appropriate extrusion adjustments can reduce leakage; a coating is not always necessary. | OBSERVED FACT; manufacturer test report. | Supported conditionally. [Prusa water tests](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/). They do not establish this saucer's outcome. |
| PETG is a reasonable indoor/shaded-pot choice; ASA resists UV; PLA can soften in heat and degrade under UV. | OBSERVED FACT + INTERPRETATION; manufacturer documentation. | Broad advice is reasonable. PETG toughness is not a guarantee against every impact or PLA formulation. [PETG](https://help.prusa3d.com/article/petg_2059), [ASA](https://help.prusa3d.com/article/asa_1809?product=mk3-5), [PLA](https://help.prusa3d.com/article/pla_2062), [Bambu comparative test data](https://cdn1.bambulab.com/filament/filament-guide/wksdyyzd8n9/filament-guide-en.pdf). The sag graphic should represent heat exposure, not instant collapse merely from being outdoors. |
| Water expands when it freezes. | OBSERVED FACT; government science documentation. | Correct. This does not quantify absorption or freeze damage in this particular PETG print. [USGS water density](https://www.usgs.gov/water-science-school/science/water-density?qt-science_center_objects=0). |
| Wide unsupported bridges can sag; removing the hollow foot can remove that bridge. | OBSERVED FACT + INTERPRETATION; manufacturer documentation/source code. | Sound concern, not proof that this printer would fail. [Prusa bridging](https://help.prusa3d.com/article/poor-bridging_1802?product=core-one-l-plus), [Layerling floor geometry](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L1330). |
| Bambu P2S and Bambu PETG Translucent are real product names; the P2S supports timelapse. | OBSERVED FACT; manufacturer documentation. | Correct names. [P2S announcement](https://blog.bambulab.com/the-icon-redefined-meet-the-p2s-a-completely-reengineered-version-of-the-ultra-productive-p1-series/), [filament page](https://bambulab-eu.myshopify.com/products/petg-translucent). Exact Smooth mode and the actual clip remain unverified. |
| Chapter cards, questions, re-hook, calls to action and final checklist. | INTERPRETATION; editorial consistency review. | No additional empirical claims. Apply findings 1–3 and 9 to the repeated slope, rests and test graphics. Links/end screens and future-channel promises require production checks. |

## 4. Calculations rechecked

All arithmetic below was recomputed independently. CAD values and production figures remain nominal unless measured; arithmetic does not authenticate their provenance.

| Item | Label | Arithmetic and conclusion |
|---|---|---|
| Top diameter | CALCULATION | `100 ÷ 25.4 = 3.9370 inches`, so “about four inches” and `100 mm ≈ 4 in` are correct. `4 × 25.4 = 101.6 mm`; the approximation differs by 1.6 mm. [NIST exact inch definition](https://www.nist.gov/pml/owm/si-units-length). |
| Height | CALCULATION | `90 ÷ 25.4 = 3.5433 inches`. The stated 90 mm is an input, not independently measured. It does not establish internal growing volume. |
| Time | CALCULATION | `3 × 60 + 50 = 230 minutes`; `230 ÷ 60 = 3.8333 hours`; `240 - 230 = 10 minutes`. “Just under four hours” is consistent. The discarded design's print time is not established by the final design's time. |
| Mass | CALCULATION | `83 - 8 = 75 g` excluding the stated tower; `8 ÷ 83 × 100 = 9.64%` of the stated total is tower. “About eighty grams” is a reasonable rounding of 83 g. No cost can be calculated without a price. |
| Drain holes | CALCULATION | Radius `6 ÷ 2 = 3 mm`; area per hole `π × 3² = 28.274 mm²`; five holes `5 × 28.274 = 141.372 mm²`. This is nominal open area, not a drainage rate or an anti-clogging measurement. |
| Actual floor drop | CALCULATION | `min(3, max(0, 2.4 - 1.2)) = min(3, 1.2) = 1.2 mm`. To allow 3 mm: `3 + 1.2 = 4.2 mm` minimum bottom. The input is a vertical drop, not three degrees. [Geometry formula](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L1441). |
| Layer counts versus thickness | CALCULATION | At uniform 0.20 mm layers, `3 × 0.20 = 0.60 mm`; `5 × 0.20 = 1.00 mm`; `2.4 ÷ 0.20 = 12` nominal layer heights. Top skins, bottom skins, first-layer overrides, slope and intervening infill mean these are not interchangeable descriptions of one solid slab. Five top plus three bottom layers would nominally total `8 × 0.20 = 1.60 mm` where both skins fit separately. |
| Rib clearance | CALCULATION | Clearance above a water depth `d` is `2.5 - d mm`. At `d = 2.5 mm`, clearance is zero; at `d = 5 mm`, the underside is 2.5 mm below the surface. This uses the saucer floor as the common reference. |
| Hidden-saucer height | CALCULATION | Code sets dish height to `foot - 1.5`, requiring dish height at least 4 mm: `4 + 1.5 = 5.5 mm` foot minimum. At a 15 mm foot, dish height is `15 - 1.5 = 13.5 mm`; subtracting its 1.6 mm floor leaves `11.9 mm` nominal internal depth. Width and assembly fit still need checking. [Source](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L265). |
| Plain Funnel span, conditional reconstruction | CALCULATION | Assuming the inspected unmodified round Funnel: base outside diameter `100 × 0.62 = 62 mm`. At height 4 mm, outside diameter `100 × (0.62 + 0.38 × 4/90) = 63.6889 mm`. Radial wall offset is `2 × √(1 + (19/90)²) = 2.0441 mm` per side, giving inner span `63.6889 - 2 × 2.0441 = 59.6007 mm`. This checks the stated recipe, not an unprovided custom model. [Profile and offset implementation](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-geometry.mjs#L1193). |
| Warning area versus span | CALCULATION | A complete 70 mm circular disk has area `π × 35² = 3,848.45 mm²`. An area of 2,650 mm² has equivalent circular diameter `2 × √(2650/π) = 58.09 mm`. Neither determines maximum span for a perforated or irregular mesh; do not infer diameter from warning area alone. The 2,650 mm² figure is production-note context, not a verified readout. |
| Angles and units | OBSERVED FACT + CALCULATION | Layerling's default overhang threshold is 45° from vertical: vertical wall 0°, horizontal underside 90°. Complementary angle from horizontal is `90° - θ`. Keep that reference in any added overlay; slope in millimeters is a separate measurement. [Angle implementation](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/overhangLimits.ts). |
| Capacity | CALCULATION | Code converts cubic millimeters to milliliters with `round(volume ÷ 1000)`. There is no specified saucer height/gap/wall combination or displayed numeric capacity to independently recompute. The ellipsis in the visual is not a number. [Capacity code](https://github.com/henmedia/layerling/blob/d115a5846bac89ff43f23b0dcd25c701dc1b7fe1/apps/web/src/lib/vase/vase-parts.mjs#L249). |
| Temperature format | OBSERVED FACT; script inspection | No numerical temperatures appear in the narration or specified graphics, so there is no Fahrenheit-first violation. For any added temperature use `°F = °C × 9/5 + 32`; e.g. the manufacturer's drying value converts as `65 × 9/5 + 32 = 149`, displayed **149°F (65°C)**. This is drying guidance, not a nozzle setting. [Bambu instructions](https://bambulab-eu.myshopify.com/products/petg-translucent), [NIST conversion](https://www.nist.gov/pml/owm/metric-si/unit-conversion/approximate-conversions-metric-us-customary-measures). |

## 5. What cannot be verified without a real demonstration

**INTERPRETATION: evidence limits.** A source can verify software behavior or general physics; it cannot authenticate the author's private print. The following remain UNVERIFIABLE from the supplied material:

- **Actual build and settings:** 100 × 90 mm dimensions, 2 mm wall, 2.4 mm bottom, five printed 6 mm holes, the saucer's unlisted dimensions, selected filament, nozzle, supports being off, vase mode being off, and any process overrides. Provide the original project/sliced preview to distinguish CAD geometry from deposited lines. Current defaults are not evidence of what was used.
- **Print history:** the initial 4 mm foot, actual unsupported span and warning area, removal to zero, clean check afterward, and the hidden saucer “working” at 15 mm. Code supports the mechanisms, but the screenshots/model must show this exact design. Specify whether “worked” means generated successfully, physically fitted, or held water.
- **Footage:** water passing through soil versus an empty pot, the dryness of the towel, absence of coatings, the number of holes actually carrying flow, the sequence being continuous, and the elapsed observation period. The named phone clip and P2S timelapse are not in this folder. A time-lapse alone also cannot establish coating history or total consumed filament.
- **Long-term sealing:** the quick test cannot establish overnight seepage, repeated watering performance, aging, or furniture protection over months. A more useful check would hold a documented water depth for a documented period, with a dry exterior and dry absorbent surface, then repeat. If weighing water loss, account for evaporation and handling; mass loss alone does not identify leakage. This is a proposed method, not an experiment performed here or a guarantee of service life.
- **Where any leak occurs:** a dry towel cannot diagnose layer bonding, seam sealing, wall-loop count, or the role of the first layer. Those causal claims need controlled comparisons, not inference from one successful saucer.
- **Plant performance:** hole blockage with the intended mix, root health, ease of removing a grown root ball, freeze damage, outdoor durability and edible-growing suitability of this formulation. The draft's five-hole and sloped-floor recipe was not tested horticulturally in this review.
- **Self-watering performance:** actual wick/medium contact, water-level control, reservoir refill interval, establishment period and sustained plant growth. Demonstrate these before showing an automatic capillary supply or promising moist-but-aerated soil.
- **Capacity with the pot installed:** measure it at the intended maximum waterline. The software's empty-bowl estimate cannot establish usable runoff volume below the pot.
- **Private numbers and publication checks:** whether 3 h 50 min and 83 g are estimates or actuals; whether the stated 8 g tower is included; the exact Smooth timelapse recording; and the linked companion videos' contents, descriptions and end-screen destinations. Attempts to retrieve [filament selection](https://youtu.be/ZHXa13-CfIo), [walls versus infill](https://youtu.be/1Y3BxZFpgPU), and [food-safe filaments](https://youtu.be/v0EuWurVl1U) failed, so their claimed coverage is not verified. Chapter timings require the finished narration; promotional questions and future-video promises are not experimentally checkable facts.

The existing recommendation to test over a sink is sensible. Present the observed result at its actual duration and water level, and keep it separate from claims about future use.
