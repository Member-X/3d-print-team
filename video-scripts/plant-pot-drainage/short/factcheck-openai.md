# Fact-check: Does a 3D Printed Saucer Leak?

## 1. Overall verdict

The Short's general printing explanation is supported, and its promise that the full video designs both parts in Layerling matches companion.md. The poured-water comparison should be described as a wet-towel illustration, because it doesn't establish the appearance or detectability of a small leak. No definite MUST FIX error was found, but the claimed one-hour test and actual print settings remain UNVERIFIABLE from the supplied scripts alone.

Reviewed on November 20, 2026. Scope: every factual assertion in the Short's narration and every proposed visual; companion.md was checked only for coverage and consistency. Setup metadata was not treated as instructions or independently verified evidence. No slicer, printer, or physical experiment was run, and no footage was available for inspection. Counts: **0 MUST FIX, 1 SHOULD FIX, 2 OPTIONAL**.

## 2. Findings ordered by severity

### 1. The deliberate spill illustrates wet paper, not the sensitivity of the leak test

**Script:** THE RESULT: “Then I tipped the water out onto the towel, so you can see what a leak would have looked like.” Visual: “THIS IS WHAT A LEAK LOOKS LIKE”.

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** Supplied script documentation describing the demonstration; manufacturer documentation and manufacturer-reported testing for the printing context.

**Why:** The narration openly identifies the tipping action, so this isn't presented as footage of an actual leak. Nevertheless, the caption equates a deliberate spill with leakage. That comparison establishes only the towel's response to the poured amount. It doesn't establish the smallest detectable seep, its wet-patch size, or how long a small patch remains visible. A dry-looking towel supports “no visible leakage detected during this test”, not a measured zero leakage rate. The existing “It's one test” caveat is appropriate and doesn't need blanket hedging elsewhere.

**Replacement narration:** “Then I tipped the water onto the towel, so you can compare its wet and dry appearance.”

**Replacement visual:** “POURED WATER: WET TOWEL”. Keep the lift and dry-towel shot before the pour.

**Sources:** [script.md](script.md), THE RESULT, supplies the proposed procedure. [Prusa's watertight-print guidance](https://help.prusa3d.com/article/watertight-prints_112324) documents print variables affecting leakage. [Prusa's manufacturer test report](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/) discusses leak paths and geometry-dependent results. Neither source validates this towel procedure; the measurement limitation above is an interpretation of the described demonstration.

### 2. Identify the preset and label the dimensions and settings precisely

**Script:** THE SETTINGS: “That was PETG on standard settings, with two walls and no sealant.” Visual: “PETG · 0.20 MM · 2 WALLS · NO SEALANT”.

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence type:** Official manufacturer source code; supplied script documentation for the claimed settings actually used.

**Why:** “Two walls” is familiar slicer shorthand, and the values are consistent with the companion. However, “standard” depends on the printer profile, and “0.20 MM” doesn't say which dimension it represents. A wall-loop setting also isn't a measurement of the finished wall thickness. Naming the setting avoids confusion with the companion's separate CAD wall dimensions and improves reproducibility without implying that the current default proves what this print used.

**Replacement narration:** “That was PETG, using my P2S Standard preset with wall loops set to two and no sealant.”

**Replacement visual:** “P2S STANDARD · PETG · 0.20 mm LAYERS · WALL LOOPS: 2 · NO SEALANT”. If space permits, add “BOTTOM SHELL LAYERS: 3”, as reported in both files' test notes.

**Sources:** Bambu Studio's [P2S Standard profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P2S.json) inherits [the 0.20 mm process](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.20.json), which inherits [single-process defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_common.json), then [common defaults](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json). This current source-code chain specifies layer height 0.2, wall loops 2, and bottom shell layers 3. The actual project remains unverified.

### 3. A brief plant-care reminder would help viewers using the finished saucer

**Section:** CLOSE, cactus-in-pot visual; the Short doesn't mention emptying the saucer after watering.

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Evidence type:** University extension documentation; companion script documentation.

**Why:** Wisconsin Extension advises removing excess drainage water or keeping roots and soil above it. The companion already tells viewers to tip out the saucer after watering. The Short shows a water-holding test, so this is a useful omission to address, not a contradiction or evidence that the depicted cactus is being harmed.

**Replacement/additional on-screen wording:** “After watering, empty the saucer.” Place it over the cactus shot; no extra narration is needed.

**Sources:** [University of Wisconsin Extension: Houseplant Care, “How to water houseplants”](https://hort.extension.wisc.edu/articles/houseplant-care/); [companion.md](companion.md), THE SAUCER and PAYOFF.

## 3. Claims that check out

“Checks out” below distinguishes general external support from consistency between the supplied texts. It does not certify unseen footage.

| Claim or visual | Label and finding | Evidence |
|---|---|---|
| “Printed parts are stacks of squashed lines of filament” and the stacked-line graphic | **OBSERVED FACT:** A sound plain-language description of the filament printing shown here. It needn't describe every other 3D printing process. | Manufacturer documentation: [Prusa, Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748) explains layers and models deposited extrusion as a flattened cross-section with rounded ends. |
| “Water can sneak through tiny gaps between them” and an illustrative leak path | **OBSERVED FACT:** Supported as a possible mechanism. The graphic is a schematic, not a diagnosis of this saucer. | Manufacturer documentation: [Prusa, Watertight prints](https://help.prusa3d.com/article/watertight-prints_112324), including layer bonding and infill-to-perimeter overlap. |
| “The pot is meant to leak. The saucer isn't.” | **INTERPRETATION:** Accurate informal contrast between drainage holes and intended water retention. It doesn't claim unwanted leakage through the pot walls. | [Wisconsin Extension](https://hort.extension.wisc.edu/articles/houseplant-care/) describes drainage into a saucer; companion.md specifies those two functions. |
| “If it seeps, add walls and bottom layers before you reach for a coating.” | **OBSERVED FACT:** Supported troubleshooting advice, not a guarantee. More perimeters are supported; added bottom layers are a precaution, while floor-to-wall bonding can also matter. | [Prusa's manufacturer test report](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/), an original manufacturer experiment published as a blog, not a peer-reviewed study. |
| PETG product name and the plausibility of using it around water | **OBSERVED FACT:** Bambu PETG Translucent exists and its maker lists water resistance. This doesn't certify a printed vessel as watertight. | Manufacturer documentation: [Bambu PETG Translucent technical data sheet](https://store.bblcdn.com/15a97eb8434c419eb8c9cae9e6bbfc4d.pdf). |
| “It's one test, though, so test yours over the sink first” and the matching pill | **INTERPRETATION:** Appropriate limitation and practical containment advice. No unsupported universal success claim is made. | Geometry and settings dependence are documented in [Prusa's manufacturer tests](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/). |
| “Layerling, free in your browser” | **OBSERVED FACT:** Confirmed by the current official site. | Product documentation: [Layerling](https://layerling.com/). |
| “The full video designs both parts in Layerling” | **OBSERVED FACT, textual coverage only:** The companion contains BUILDING THE POT IN LAYERLING, DRAINAGE DONE RIGHT, and THE SAUCER, including laying out the saucer beside the pot. | Supplied documentation: companion.md. The published video was not searched or inspected. |
| Five drain holes, PETG, two wall loops, 0.20 mm, no sealant | **OBSERVED FACT, textual consistency only:** These agree across the scripts. The Short's new hour-long test doesn't contradict the companion's explicitly quick earlier test. | Supplied documentation: script.md and companion.md. Actual execution is unverified; see section 5. |

**Remaining visual and consistency checks — INTERPRETATION:** “1 HOUR” matches “an hour”; “TOWEL: DRY” matches the reported observation, subject to footage verification. The proposed pour, lift, tip, and wet-patch sequence matches the narration. The cactus photo and engagement buttons add no checkable numeric claim. There are no angles or temperatures in the reviewed Short, so no angle-reference conflict or Fahrenheit-first correction applies. No unsafe procedure is instructed; the sink advice limits spill damage. No coating application, curing method, food-contact claim, or printer-temperature change is prescribed. No forum or issue report was used as decisive evidence.

## 4. Calculations rechecked

**Label: CALCULATION.** The Short contains quantities, but no explicit arithmetic or unit conversions requiring correction.

| Check | Independent arithmetic and limit |
|---|---|
| One hour | 1 × 60 = 60 minutes; 60 × 60 = 3,600 seconds. This confirms the units, not the elapsed time of the actual test. |
| 0.20 mm versus the source-code value 0.2 | 0.20 = 20/100 = 2/10 = 0.2 mm. The values agree; this is layer height, not nozzle diameter. |
| Five holes versus the companion's arrangement | 1 central hole + 4 surrounding holes = 5. This establishes textual consistency, not the manufactured hole count. |

**INTERPRETATION:** Don't calculate finished wall thickness by multiplying two wall loops by 0.20 mm. Layer height measures the vertical direction; wall thickness depends on extrusion widths, overlap, geometry, and generated paths. [Prusa's layer and perimeter documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748) explains that even multiplying extrusion width by perimeter count misses overlap. No leak-rate calculation is possible because the script gives neither a measured leaked volume nor the towel test's detection threshold.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT, reported only; status UNVERIFIABLE:** “I printed a saucer”, filled it, and left it on a paper towel for one hour. The script's production note reports this, but a filename or endpoint clip doesn't independently establish the elapsed time or uninterrupted conditions. Check original footage and a contemporaneous timing record.
- **OBSERVED FACT, reported only; status UNVERIFIABLE:** Water ran out through five holes into the saucer. The scripts agree about five holes, but inspecting the actual underside and pour is needed to confirm count and flow. The stated empty-pot test doesn't measure drainage through potting mix.
- **OBSERVED FACT, reported only; status UNVERIFIABLE:** The towel was dry after lifting, and tipping produced the shown wet patch. Inspect the original sequence before accepting those as observed results. A visible dry patch supports a visual observation; a claim of zero moisture would require a defined measurement method.
- **OBSERVED FACT, reported only; status UNVERIFIABLE:** Actual PETG identity, preset, two wall loops, and absence of sealant. These require the saved slicer project or print records and the creator's material/finishing record. Current public defaults establish plausibility, not historical use.
- **HYPOTHESIS; status UNVERIFIABLE for this specimen:** More walls and bottom layers will fix any future seepage from this design. The advice is supported generally, but confirming an improvement requires reprinting and retesting under comparable conditions.
- **HYPOTHESIS; not claimed or established:** This saucer will remain watertight over months, repeated wetting, or different fill levels, or another viewer's print will behave identically. A single hour-long visual check cannot establish those outcomes. The existing one-test caveat is sufficient for the modest claim the Short actually makes.

These verification limits are not additional graded findings and don't imply that the creator's reported test is false.
