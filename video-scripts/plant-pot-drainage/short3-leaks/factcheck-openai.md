# Fact-check: Why 3D Prints Leak

## 1. Overall verdict

The explanation of filament-print leakage and the main remedies is broadly supported, and the full-video promise matches companion.md. The wet-patch still needs an explicit illustration label because the companion describes deliberately spilled water, not a leaking saucer. Clarify the flow adjustment, retain coating safety guidance, and make the test long enough to look for the slow seepage mentioned earlier.

Review date: November 20, 2026. Reviewed every narration passage and visual direction in script.md; ignored its setup and previous fact-check assertions. Used companion.md only to check consistency and promised coverage, without searching for or independently fact-checking that video. No printer, slicer, physical experiment, or finished video was run or inspected.

**Finding totals: 1 MUST FIX, 3 SHOULD FIX, 2 OPTIONAL.**

## 2. Findings ordered by severity

### 1. Label the wet patch as an illustration, not evidence of leakage

**Quoted section:** THE TEST, [VISUAL]: “One still of the wet-patch towel (what a leak looks like); the dry-towel result stays in the saucer Short.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: supplied companion script, not independently verified footage.**

**Why:** In companion.md, THE REAL TEST explicitly says the towel was dry when the saucer was lifted, and water was then tipped onto it. A cropped wet-patch still under this Short's leakage explanation can misleadingly present that spill as an observed failure. The parenthetical production note is not an on-screen disclosure. The still also cannot identify a leak path or demonstrate that any proposed fix worked.

**Replacement visual wording:** Keep the still and add: **“SPILLED WATER: LEAK ILLUSTRATION.”** No extra narration is needed. If practical, show the deliberate pour briefly before the still.

**Source:** [companion.md, THE REAL TEST](companion.md). No public source URL is applicable to this local footage provenance; none was invented.

### 2. Separate nozzle temperature from extrusion quantity

**Quoted line:** “A little more temperature or flow, within the filament maker's range, helps the lines melt together.”

**Related visual:** “A LITTLE MORE FLOW/TEMP.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation.**

**Why:** Temperature can improve bonding, while the extrusion multiplier changes how much plastic is deposited and can close gaps. “Within the filament maker's range” does not identify a usable extrusion-multiplier range for the unspecified spool. It can also send beginners toward a manufacturer's maximum volumetric-flow specification, which controls printing throughput, rather than extrusion quantity. Those are different settings; raising the throughput limit too far can cause under-extrusion. This is an actionable ambiguity, not a demand to hedge the underlying advice.

**Replacement narration:** “Try slightly more extrusion, or a hotter nozzle within the maker's temperature range, to help close those gaps.”

**Replacement visual:** **“TUNE EXTRUSION MULTIPLIER · NOZZLE TEMPERATURE WITHIN MAKER'S RANGE.”** If a specific slicer is shown, use its actual equivalent setting label.

**Sources:** [Prusa: extrusion multiplier calibration](https://help.prusa3d.com/article/extrusion-multiplier-calibration_2257), [Prusa: maximum volumetric speed](https://help.prusa3d.com/article/max-volumetric-speed_127176), [Prusa: watertight prints](https://help.prusa3d.com/article/watertight-prints_112324). These are official documentation, not forum advice.

### 3. Give the water test an observation period

**Quoted line:** “Then test your print with water over the sink.”

**Related earlier line:** “sometimes right away, sometimes after hours.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: original research and supplied companion script.**

**Why:** The sink is a sensible place to contain leakage, but an unspecified quick pour does not test the delayed seepage the narration describes. The companion explicitly limits its demonstration to a quick check. A study of printed enclosures reported one design dry at ten minutes but wet after three hours; enclosure joints mean this is not proof of the same mechanism in a saucer. Separately, research on PETG vessels measured leakage over seven hours. Neither establishes a universal minimum test duration or a lifetime guarantee.

**Replacement narration:** “Then leave it filled over the sink for several hours, checking for seepage.”

**Replacement visual:** **“CHECK FOR SLOW SEEPAGE TOO.”** Show a dry exterior and dry paper underneath on a dry support over the sink. Keep splash water away from the paper. This is a practical screening suggestion, not a certified test protocol.

**Sources:** [Taylor et al., original enclosure study, Table 1](https://patpannuto.com/pubs/taylor2025enssysenclosures.pdf), [Romero, original study abstract: Manufacturing of Watertight Housing for Electronic Equipment by Fused Deposition Modeling](https://www.researchgate.net/publication/351040217_Manufacturing_of_Watertight_Housing_for_Electronic_Equipment_by_Fused_Deposition_Modeling), and [companion.md, THE REAL TEST](companion.md). Taylor's relevant text was available in indexed search extracts; direct PDF retrieval failed. Romero's abstract was available, but the publisher full text was not inspected. ResearchGate hosts the research abstract here; its unrelated recommendation text was not used.

### 4. Keep the coating safety instruction in the Short

**Quoted line:** “A coating can help as well, but try these first.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: coating-manufacturer documentation.**

**Why:** The claim that a suitable coating can help is sound, but the Short drops the companion's instruction to follow curing and safety directions. This matters when recommending coatings: a representative print-coating manufacturer's instructions require ventilation and protective equipment and warn of heat generated during mixing. The source demonstrates a real handling issue; it does not certify every coating for sustained water exposure or this application.

**Replacement narration:** “A suitable coating can help too. Follow its curing and safety instructions.”

The remedies still precede this line, preserving the advice to try print adjustments first. An on-screen **“FOLLOW PRODUCT INSTRUCTIONS”** can reinforce it without more speech.

**Sources:** [Smooth-On: XTC-3D COAT instructions](https://www.smooth-on.com/products/xtc-3d/) and [companion.md, WHY PRINTED PARTS LEAK](companion.md). Manufacturer documentation is used for handling precautions, not as an endorsement of this product for the pot.

### 5. “Biggest fix” is supported in some tests, not established for this print

**Quoted line:** “The biggest fix is more walls, because water then has to get through several lines instead of one or two.”

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: manufacturer test report and original study abstract.**

**Why:** This has meaningful support: Prusa ranked perimeter count highly in its tests, and Romero identified perimeter count and flow as the most influential factors in the tested PETG vessels. However, that does not rank the fixes for every defect or the pictured saucer. A bottom leak need not traverse every sidewall line. “Start with” preserves a useful recommendation without making an untested comparative claim. The two-to-three-wall drawing is acceptable as an example, not a guaranteed seal.

**Replacement narration:** “Start with more walls. They give water a longer path through the side, instead of just one or two lines.”

**Sources:** [Prusa's manufacturer blog reporting its own tests](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/), [Romero study abstract](https://www.researchgate.net/publication/351040217_Manufacturing_of_Watertight_Housing_for_Electronic_Equipment_by_Fused_Deposition_Modeling). Prusa's blog is useful first-party experimental evidence, but is less rigorous than a fully reported controlled study and does not establish a universal ranking.

### 6. Define the seam by the wall loop, rather than the whole layer

**Quoted phrase:** “at the seam where each layer starts”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

**Why:** A conventional perimeter loop has a start and end; those joins create seams. A layer may contain multiple loops and other toolpaths, so its first movement is not the precise definition of a wall seam. Spiral vase printing is also an exception. The current phrasing is familiar shorthand, but an equally short phrase is more accurate.

**Replacement phrase:** “at the seam where a wall loop joins”

**Source:** [Prusa: seam position](https://help.prusa3d.com/article/seam-position_151069).

## 3. Claims that check out

| Narration or visual | Label and assessment | Evidence and source |
|---|---|---|
| A solid-looking print can let water through. | **OBSERVED FACT:** supported; appearance alone is not a leak test. The hook is a question, not a claim that every print leaks. | Manufacturer documentation: [Prusa watertight prints](https://help.prusa3d.com/article/watertight-prints_112324). |
| Flattened filament lines are stacked in layers. | **OBSERVED FACT:** accurate for the filament-printing process being illustrated. A flattened bead cross-section is an appropriate schematic. | Software documentation: [Slic3r flow math](https://manual.slic3r.org/advanced/flow-math), especially extrusion on a surface and path spacing. |
| Lines may not fully join, leaving gaps. | **OBSERVED FACT:** supported. “Don't always” appropriately avoids claiming inevitable porosity or leakage. | Manufacturer documentation: [Prusa extrusion multiplier calibration](https://help.prusa3d.com/article/extrusion-multiplier-calibration_2257). |
| Gaps can occur between lines, at seams, and at the floor-to-wall junction. | **OBSERVED FACT:** supported possible locations. The three highlighted routes match the narration; draw connected openings from inside to outside, not isolated bubbles acting as through-holes. | Manufacturer test report, lower evidential weight than a controlled study: [Prusa watertight-printing tests](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/). |
| Leakage may become apparent over hours. | **OBSERVED FACT / INTERPRETATION:** delayed visible leakage is documented in printed enclosures; the timing of this specific saucer remains unverified. The script states a possibility, not a fixed time. | Original study, indexed Table 1: [Taylor et al.](https://patpannuto.com/pubs/taylor2025enssysenclosures.pdf). The study does not isolate filament gaps from enclosure seals. |
| More walls and additional bottom layers are reasonable measures. | **OBSERVED FACT:** supported recommendations, not guarantees. The graphic's three lines are consistent with the companion's recommended starting point; the Short does not claim that three were actually printed. | Manufacturer documentation: [Prusa watertight prints](https://help.prusa3d.com/article/watertight-prints_112324); test report: [Prusa bottom-layer discussion](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/); local consistency: [companion.md](companion.md). |
| A modest nozzle-temperature or extrusion adjustment can help. | **OBSERVED FACT:** supported, subject to the setting clarification in finding 2. | Manufacturer documentation: [Prusa watertight prints](https://help.prusa3d.com/article/watertight-prints_112324). |
| Damp filament can produce bubbles and poor bonding; use dry filament. | **OBSERVED FACT:** documentation confirms bubbling and low layer adhesion. **INTERPRETATION:** those defects can undermine a water barrier; not every bubble forms a through-hole. | Manufacturer documentation: [Prusa drying filament](https://help.prusa3d.com/article/drying-filament_332086). |
| A coating can help. | **OBSERVED FACT:** supported for suitable coatings; product suitability and handling remain necessary. | Manufacturer test/tutorial article: [Prusa postprocessing solutions](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/). |
| Layerling is free and runs in a browser. | **OBSERVED FACT:** confirmed by the project's official site at review time. | Official project documentation: [Layerling](https://layerling.com/). |
| The full video designs a pot and saucer in Layerling. | **OBSERVED FACT:** companion.md contains BUILDING THE POT IN LAYERLING and THE SAUCER, including laying out the saucer. The promise matches. | Supplied script: [companion.md](companion.md). No web search for the published video was performed. |

**INTERPRETATION, remaining visual audit:** The title, sink-test pill, cactus closing shot, and engagement prompts contain no additional measurable claim. The actual cactus image and rendered graphics were not supplied for inspection. Apart from the wet-patch provenance and refinements above, the described visuals agree with the narration. The Short does not repeat the companion's quick-test success as a long-term claim. Omitting other full-video detail is not itself a contradiction.

## 4. Calculations rechecked

- **CALCULATION:** The wall diagram changes from 2 to 3 lines: `3 - 2 = 1` additional line. Relative count increase: `(3 - 2) / 2 × 100 = 50%`. This is a line-count calculation only, not a 50% improvement in watertightness or a measured leak-path increase. Arithmetic was independently checked with PowerShell.
- **CALCULATION:** No other numerical calculation, dimensional conversion, angle, or numerical temperature appears in the Short's narration or visual directions. “A few more bottom layers” supplies no exact count to recompute. No temperature-order correction is needed; any future numerical temperature should be Fahrenheit first, then Celsius.
- **INTERPRETATION:** “Three leak paths” names three illustrative locations, not an exhaustive count of defects. No thickness in millimeters can be derived from the wall drawing without extrusion width and actual toolpaths. The companion's other dimensions and estimates were not independently recalculated because they are outside this Short's claims and the requested companion scope.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT, evidence limit: UNVERIFIABLE from supplied material.** The actual print's leakage, timing, and the appearance of the wet-patch still cannot be established from scripts alone. Companion.md supplies an account of a deliberate spill, not independently observed footage.
- **HYPOTHESIS: UNVERIFIABLE for this specimen.** Any suggestion that its water follows one of the three drawn routes requires physical observation or inspection. A wet towel shows transferred water; by itself it does not distinguish seam leakage, bottom leakage, a spill, or water left on the exterior.
- **HYPOTHESIS: UNVERIFIABLE for this setup.** Which adjustment works best, and whether two versus three walls changes leakage, requires comparable prints and recorded test conditions. Changing several settings together cannot identify the contribution of each one.
- **INTERPRETATION:** A dry towel supports only “no visible leakage detected during this observation.” It cannot certify months of repeated use. A longer fill test should record duration and fill level; water-level loss alone cannot separate leakage from evaporation without a control.
- **HYPOTHESIS: UNVERIFIABLE until specified and tested.** No coating product, preparation, cure, or immersion suitability is specified. No evidence here certifies a particular finished coating for this application.

No forum or issue report was needed as decisive evidence. No recommendation here should be read as a claim that I printed, sliced, coated, or water-tested a part.
