# Fact-check: Which Filament Should You Use? (Short)

## 1. Overall verdict

The Short's main material choices and its 140°F (60°C) conversion are supported, and all three promised full-video topics appear in companion.md. Before publication, restore emissions guidance, clarify that PLA is for objects placed on desks and shelves, and retain the heat check for ASA car parts. The remaining suggestions clarify a comparison and the limits of a freezer check without turning the Short into a technical lecture.

Scope: Reviewed every narration sentence and every visual direction in script.md, excluding the setup header. Read companion.md only for coverage and consistency; did not search for the published video or independently fact-check the companion. Evidence below comes from manufacturer documentation, original studies, and official safety/standards documentation. No forum or issue report is used as decisive evidence. No printer, slicer, or physical experiment was run.

**Finding count: 1 MUST FIX, 2 SHOULD FIX, 2 OPTIONAL.**

## 2. Findings ordered by severity

### 1. Restore emissions guidance alongside printer compatibility

**Script, 0:35:** “PLA and PETG are fine on an open printer. For ABS, ASA and nylon, check your printer's requirements first.”

**Grade: MUST FIX**  
**Label: INTERPRETATION, based on OBSERVED FACT**  
**Evidence type: Manufacturer documentation and official safety documentation.**

**Why:** Open-frame printability is supported, but “fine” plus a green check can read as an unqualified safety approval. Printer compatibility alone does not address emissions. Prusa specifically warns about ASA fumes and ventilation; NIOSH identifies particle and chemical exposure and recommends appropriate ventilation/source controls. This omission matters because the Short actively recommends ASA twice. The companion's 6:00 section explicitly includes ventilation for all materials, so restoring it preserves that qualification.

**Replacement narration, replacing the whole 0:35 block:**

> PLA and PETG don't need an enclosure, but ventilation still matters. For ABS, ASA and nylon, check printer compatibility and emissions controls first.

**Visual replacement:** Keep the material groups. Label the PLA/PETG check “NO ENCLOSURE NEEDED”; change the other tag to “CHECK COMPATIBILITY + EMISSIONS CONTROL.” These describe printing requirements, not universal approval of every machine.

**Sources:** [Prusa material guide](https://help.prusa3d.com/filament-material-guide), [Prusa ASA guidance](https://help.prusa3d.com/article/asa_1809), [NIOSH safety guidance](https://www.cdc.gov/niosh/bulletin/2024/safe-3d-printing.html).

### 2. Restore the heat check for an ASA car part

**Script, 0:14:** “Cars can get extremely hot in summer, so for a part inside one, start with ASA, and check the load.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION, based on OBSERVED FACT**  
**Evidence type: Original-study institutional summary, manufacturer documentation, and standards documentation.**

**Why:** ASA is a defensible starting point, not a guarantee for any mounting location or filament formulation. The Short retains the load check but drops the temperature check. The companion's 2:00 and 8:15 sections explicitly require checking heat, mounting conditions, and the particular filament. Actual car measurements distinguish hot surfaces from cabin air; a generic material heat rating cannot establish long-term service performance under an arbitrary load. ASTM D648's published significance-and-use statement expressly limits that inference.

**Replacement narration:**

> Cars can get extremely hot in summer. For a part inside one, start with ASA, then check its heat rating and the load.

**Visual replacement:** Keep the hot car and ASA spool; add “CHECK HEAT + LOAD.”

**Sources:** [ASU summary of measured car temperatures](https://news.asu.edu/20180516-discoveries-asu-study-hot-cars-can-hit-deadly-temperatures-within-one-hour), [Prusa ASA guidance](https://help.prusa3d.com/article/asa_1809), [ASTM D648, significance and use](https://store.astm.org/d0648-18.html).

### 3. Clarify that PLA is for pieces on furniture

**Script, 0:05:** “For desks, shelves and display pieces, PLA is hard to beat.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION, based on OBSERVED FACT**  
**Evidence type: Manufacturer documentation and supplied companion script.**

**Why:** “For desks, shelves” can mean printing furniture or its structural supports. The companion instead recommends objects that sit on a desk or shelf, and separately discusses a light-duty PETG shelf bracket with load restrictions. Prusa supports PLA for models, figures, and prototypes without demanding mechanical requirements. This is a scope ambiguity, not a claim that PLA can never carry a load.

**Replacement narration:**

> For desk toys, shelf ornaments and display pieces, PLA is hard to beat.

**Visual:** No factual correction needed; an ornament would make the intended application clearer than a spool alone.

**Sources:** [Prusa PLA guidance](https://help.prusa3d.com/article/pla_2062). Local comparison: companion.md, 1:10, 8:15, and 10:05.

### 4. Name the comparator for “tougher”

**Script, 0:28:** “For parts that get knocked around, PETG is tougher.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION, based on OBSERVED FACT**  
**Evidence type: Manufacturer documentation.**

**Why:** The intended comparison with ordinary PLA is supported by the manufacturers' descriptions of PLA's brittle impact behavior and PETG's toughness and flexibility. Because the preceding section also recommends ASA, naming PLA would avoid implying that PETG beats every material just mentioned. This is a clarification, not a demand to hedge a useful general recommendation.

**Replacement narration:**

> For parts that get knocked around, PETG is tougher than standard PLA.

**Visual:** The flexing bracket fits the narration as an illustration. Flexing alone would not measure impact toughness.

**Sources:** [Prusa PLA guidance](https://help.prusa3d.com/article/pla_2062), [Prusa PETG guidance](https://help.prusa3d.com/article/petg_2059).

### 5. Describe the freezer check as screening

**Script, 0:46:** “The full video has the cheat sheet, a freezer test for cold weather, and the two spools I'd keep on the shelf.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION, based on OBSERVED FACT**  
**Evidence type: Supplied companion script and standards documentation.**

**Why:** The promise is accurate: the companion's outdoors chapter describes leaving a part in a freezer overnight and knocking it. The Short does not explicitly claim certification or measured results, so this is not a false promise. “Screening” would make clearer that such a check can expose a weakness but cannot establish winter durability or a minimum operating temperature. Even ASTM's controlled brittleness test limits extrapolation to applications with similar deformation conditions.

**Replacement narration:**

> The full video has the cheat sheet, a freezer screening test, and the two spools I'd keep on the shelf.

**Visual:** The full-video card needs no change.

**Sources:** [ASTM D746, significance and use](https://store.astm.org/standards/d746). Local comparison: companion.md, 2:55 outdoors chapter, 9:30 cheat sheet, and 10:05 two-spool answer.

## 3. Claims that check out

| Script claim or visual | Label and evidence type | Verification |
|---|---|---|
| 0:00: Choose by the job; four spools labeled PLA, PETG, ASA, TPU. | INTERPRETATION; manufacturer documentation. | A reasonable selection framework. All four are real filament categories; the title and question mark introduce no numerical or technical claim. [Prusa material guide](https://help.prusa3d.com/filament-material-guide) |
| 0:05: PLA for display pieces; softening around 140°F (60°C); avoid hot places. Thermometer: 140°F / 60°C. | OBSERVED FACT; manufacturer documentation. | Supported as an approximate guide for ordinary PLA, not a guaranteed service limit. Prusa documents display/model applications and softening near this temperature; its safety data sheet identifies a nearby glass-transition range. Narration and graphic agree, with Fahrenheit first. [PLA guidance](https://help.prusa3d.com/article/pla_2062), [Prusament PLA SDS, section 9.2.2](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2024/01/787ddae1-sds_prusament_pla_en.pdf) |
| 0:14: Cars can become extremely hot; hot-car graphic. | OBSERVED FACT; institutional summary of an original measurement study. | Measured cabin and surface heating supports the warning. No car temperature is claimed in the Short. [ASU study summary](https://news.asu.edu/20180516-discoveries-asu-study-hot-cars-can-hit-deadly-temperatures-within-one-hour) |
| 0:14: “ASA is my outdoor pick too.” | INTERPRETATION; manufacturer documentation. | Clearly a recommendation, with documented UV and temperature resistance behind it. It agrees with the companion's outdoors chapter and cheat sheet. [Prusa ASA guidance](https://help.prusa3d.com/article/asa_1809) |
| 0:14: Watch PLA in the cold because of brittleness; illustrated cracked hook. | OBSERVED FACT for studied PLA behavior; INTERPRETATION for the recommendation; original studies. | Research supports more brittle behavior at lower test temperatures, including subzero tests. That supports caution, not a prediction that every hook will crack or a universal ranking of all blends. Retain the specified “illustration only” qualification visibly. [Luo et al., study abstract in institutional repository](https://opus.lib.uts.edu.au/handle/10453/167351), [Karimi et al., full study, conclusions](https://ris.utwente.nl/ws/portalfiles/portal/349123309/1-s2.0-S2352492823008656-main.pdf) |
| 0:28: PETG for knocks; flexing bracket. | INTERPRETATION supported by OBSERVED FACT; manufacturer documentation. | A sound ordinary-PLA comparison, subject to finding 4. The illustration fits PETG's documented flexibility and toughness. [Prusa PETG guidance](https://help.prusa3d.com/article/petg_2059) |
| 0:28: TPU for rubbery parts; bouncing tire. | INTERPRETATION supported by OBSERVED FACT; manufacturer documentation. | TPU is a flexible elastomer filament; small/RC tires are an explicitly documented application. “Anything rubbery” works as a material-selection shorthand here, not a rating for every seal, temperature, or load. No bounce height is asserted. [Prusa flexible-material guidance](https://help.prusa3d.com/article/flexible-materials_2057?product=mini) |
| 0:35: PLA/PETG can print openly; check requirements for ABS/ASA/nylon; corresponding labels. | OBSERVED FACT; manufacturer documentation. | The guide lists no enclosure requirement for PLA/PETG and recommends one for ABS/ASA/nylon. The Short correctly asks viewers to check requirements rather than claiming that all nylons need identical conditions. Emissions qualification remains necessary under finding 1. [Prusa material guide](https://help.prusa3d.com/filament-material-guide) |
| 0:46: Full video includes cheat sheet, freezer test, and two-spool answer. | OBSERVED FACT; supplied companion documentation. | All three are present: freezer advice within 2:55, cheat sheet at 9:30, and PLA/PETG as the author's two choices at 10:05. The Short supplies no contradictory names or numbers. |
| “It's on my channel”; full-video/channel card; like/share/subscribe request. | OBSERVED FACT about supplied material; publication status supplied by user. | The user states that the companion is published. The call to action is not an empirical claim. Actual channel placement and the final card are UNVERIFIABLE from these files alone; no web search for the companion was performed. |

**Internal-consistency assessment — INTERPRETATION:** Apart from the narrowed qualifications and wording issues above, the material names, recommendations, temperature, and proposed graphics agree with the companion. The Short contains no angles, slicer settings, menus, dated events, or numerical strength rankings to reconcile. The stated illustrations are not experimental evidence.

## 4. Calculations rechecked

**CALCULATION — independent arithmetic, executed during this review:**

- Fahrenheit from Celsius: F = (C × 9/5) + 32 = (60 × 9/5) + 32 = 108 + 32 = **140°F**.
- Reverse check: C = (F − 32) × 5/9 = (140 − 32) × 5/9 = 108 × 5/9 = **60°C**.

Thus **140°F (60°C)** is an exact unit conversion. “Around” and “about” properly describe the approximate material behavior, not uncertainty in the conversion. Both the spoken order and the thermometer satisfy Fahrenheit-first formatting.

**OBSERVED FACT — supplied script:** There are no other scientific calculations, quantitative comparisons, or angle conventions in the Short. The four opening spools match the four listed labels. Section timestamps are editorial cues; final narration duration cannot be established from the text alone.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE for the depicted part:** The particular PLA hook cracks in the depicted cold conditions. A material study cannot establish that outcome without its filament formulation, geometry, layer direction, temperature, and applied load. An animation may illustrate a possible failure but cannot prove it occurred. [Original PLA temperature study](https://ris.utwente.nl/ws/portalfiles/portal/349123309/1-s2.0-S2352492823008656-main.pdf)
- **HYPOTHESIS; UNVERIFIABLE for the depicted parts:** The exact PETG bracket survives a particular impact, the TPU tire rebounds as animated, or an ASA part lasts in a particular car. Those outcomes require representative parts and controlled conditions. Hand-flexing measures neither a numerical impact-toughness value nor long-term load capacity. [PETG documentation](https://help.prusa3d.com/article/petg_2059), [flexible-material documentation](https://help.prusa3d.com/article/flexible-materials_2057?product=mini), [ASTM D648 scope and limitations](https://store.astm.org/d0648-18.html)
- **INTERPRETATION; documentation-based limit on the advertised demonstration:** A freezer-and-knock check can reveal failure of that sample under that check. It cannot establish a cold-weather service rating, winter lifespan, or a general PLA/PETG/ASA ranking. A useful comparison would need matched geometry and layer direction, documented temperatures and impacts, unchilled controls, and repeat samples. Eye protection is appropriate when deliberately breaking specimens. These are limits on what the Short may imply, not a separate fact-check of the published companion. [ASTM D746 limitations](https://store.astm.org/standards/d746), [NIOSH protection guidance](https://www.cdc.gov/niosh/bulletin/2024/safe-3d-printing.html)
- **OBSERVED FACT; review limitation:** Only visual directions were supplied. The final video's labels, visible “illustration only” notice, animation timing, and spoken delivery remain UNVERIFIABLE without the rendered video.
