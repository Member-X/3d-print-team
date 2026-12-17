# Fact-check: Print a Candle Mold With a Wick Hole

## 1. Overall verdict

The core candle-mold workflow matches Layerling's official guide and the supplied companion script. Before publication, replace the blanket PETG/ASA recommendation, add a brief sealing instruction, and describe the companion's other modes without calling the stamp and die a mold. The temperature conversion is correct, but documentation and planned graphics do not establish that this particular printed mold survives a wax pour without distortion or leaks.

Reviewed on December 14, 2026. Scope: every factual statement in the Short's narration and all planned visual labels/actions; setup headers excluded. The supplied companion was checked only for coverage and consistency, not independently fact-checked or searched for online. Evidence below is primary documentation, including manufacturer test data, unless explicitly identified as supplied script text; no forum/issue reports are relied upon. No slicer, printer, Layerling session, or casting experiment was run.

## 2. Findings, ordered by severity

### 1. Material names alone do not establish suitability for hot wax

**Grade: MUST FIX. Label: INTERPRETATION, supported by OBSERVED FACTS. Evidence: manufacturer documentation and technical datasheets reporting ISO 75 tests.**

**Script, HEAT:** “So print this mold in PETG or ASA, and check your wax's pour temperature against your filament first.”

**Visual:** “PRINT IN PETG OR ASA.”

**Why:** The final temperature check is good, but the imperative and unconditional graphic imply that either material is an adequate choice. Prusament's standard PETG datasheet lists a heat-deflection temperature of **154.4°F (68°C)** at 0.45 MPa. CandleScience's pillar tutorial pours at **170°F (76.7°C)**. Prusament ASA has a higher figure, **199.4°F (93°C)** at the same test stress, but that does not certify every ASA print for casting. These are grade-specific laboratory figures, not universal safe pour limits; the manufacturer expressly makes suitability dependent on printing and use conditions. The temperature comparison identifies a risk, not proof that every PETG mold will fail.

**Replacement narration:** “Choose your filament around your wax's pour temperature. PETG can still soften, so check the maker's heat-resistance data and test the mold first.”

**Replacement visual:** “CHECK WAX POUR TEMP + FILAMENT HEAT RESISTANCE · TEST FIRST.” Keep the existing PLA temperature label. Do not substitute nozzle or bed temperatures for heat-resistance data.

**Sources:** [Prusament standard PETG technical datasheet, version 1.1, pages 2–3](https://prusament.com/wp-content/uploads/2022/10/PETG_Prusament_TDS_2021_10_EN.pdf); [Prusament ASA technical datasheet, version 1.1, pages 2–3](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2024/05/bc8551ef-tds_prusament-asa_2024_en.pdf); [CandleScience pillar-candle tutorial, Step 3](https://www.candlescience.com/learning/how-to-make-a-pillar-candle/).

### 2. The wick hole needs sealing before a real pour

**Grade: SHOULD FIX. Label: INTERPRETATION, supported by OBSERVED FACTS. Evidence: supplier instructions and official software documentation.**

**Script, HOW:** “There's even a notch across the funnel for the rod the wick hangs from.” The setup then ends without addressing closure or the exit around the wick.

**Why:** This is a CAD overview rather than a complete candle-making tutorial, so a long safety digression is unnecessary. However, the featured hole is a potential exit for hot wax. CandleScience explicitly requires sealing around the wick; its pouring tutorial recommends a pan and an initial shallow pour to check for leaks. Layerling documents fasteners for holding the halves together. A rod notch holds the wick but does not seal its other end. The companion covers clamping and seam sealing, but the Short does not convey this essential preparation.

**Replacement narration for the quoted sentence:** “The funnel notch holds the wick rod. Before pouring, secure the halves and seal around the wick.”

**Replacement visual:** Show the assembled, secured mold and sealed wick exit. Add “SECURE HALVES · SEAL WICK EXIT”; show a catch pan if actual pouring appears. The wick should be held taut and centered.

**Sources:** [CandleScience: How to wick a pillar mold, Steps 2–4](https://www.candlescience.com/learning/how-to-wick-a-pillar-mold/); [CandleScience: How to make a pillar candle, first-pour leak check](https://www.candlescience.com/learning/how-to-make-a-pillar-candle/); [Layerling official guide, Molds and dies](https://layerling.com/guide/edges-and-hollowing.html).

### 3. “Six more kinds of molds” misclassifies the companion's press

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: supplied companion script, checked directly; official software documentation corroborates the categories.**

**Script, CLOSE:** “The full video on the channel covers six more kinds of molds.”

**Why:** The companion covers seven main modes. The candle is a configuration of the two-part mold, leaving six other modes: open mold, silicone pour box, silicone skin mold, core mold, two cases for mold halves, and stamp and die. The companion explicitly says in STAMP AND DIE, “The last one isn't a mold at all.” Pour boxes and cases also make molds rather than being direct casting molds themselves. The count works for tool modes, but the category does not.

**Replacement narration:** “The full video on the channel covers six other mold-making and pressing options.”

**Visual:** The full-video end card can stay. Any added category label should say “MOLDS AND PRESSES.”

**Sources:** Supplied `companion.md`, THE TWO-PART MOLD through STAMP AND DIE, particularly the quoted opening of STAMP AND DIE; [Layerling's official list of mold-and-die capabilities](https://layerling.com/guide/ai-with-mcp.html). The local companion has no supplied public URL and was not searched for online.

## 3. Claims that check out

| Script claim or planned visual | Label and evidence | Assessment |
|---|---|---|
| HOOK: a printed pillar-candle mold can include a wick hole; “CANDLE MOLD” label | OBSERVED FACT, official documentation: [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html) | Supported as a tool capability, not as proof of a successful physical cast. |
| HOW: Mold and die; upside-down master; pouring from its foot; “UPSIDE DOWN” | OBSERVED FACT, official documentation: [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html) | Correct. “Mold & die” is the written name; speaking “and” is accurate. |
| HOW: Left/right opening, Standing, through the seam, and Make; “THROUGH THE SEAM” | OBSERVED FACT, official documentation: [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html) | The mode requires sideways separation; Make generates the parts. |
| HOW: funnel/sprue in the seam, wick hole and rod notch; “WICK HOLE” | OBSERVED FACT, official documentation: [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html) | Supported. Enable the wick-hole option before generating the illustrated result. |
| HEAT: PLA softens around 140°F (60°C) | OBSERVED FACT, manufacturer documentation: [Prusa PLA guide](https://help.prusa3d.com/article/pla_2062) | Reasonable general-audience approximation for ordinary PLA; not a guaranteed service-temperature threshold. No extra hedge required. |
| HEAT: hot wax can warp PLA | INTERPRETATION based on manufacturer documentation: [Prusa PLA guide](https://help.prusa3d.com/article/pla_2062) and [CandleScience pillar tutorial](https://www.candlescience.com/learning/how-to-make-a-pillar-candle/) | Supported risk: the documented pour temperature exceeds PLA's softening region. “Can” is appropriate. |
| HEAT: check the wax's pour temperature against the filament | OBSERVED FACT, supplier/manufacturer documentation: [CandleScience pour-temperature guidance](https://support.candlescience.com/what-is-the-correct-pour-temperature-for-my-wax-HJTeU8fCWe) and [Prusament PETG datasheet](https://prusament.com/wp-content/uploads/2022/10/PETG_Prusament_TDS_2021_10_EN.pdf) | Sound advice when the comparison uses the exact filament's heat-resistance data, subject to Finding 1. |
| HEAT graphic: “PLA SOFTENS ~140°F / 60°C” | CALCULATION plus the Prusa documentation above | Matches the spoken numbers and correctly puts Fahrenheit first. |
| CLOSE and companion consistency | OBSERVED FACT, supplied `companion.md` | The companion includes the same candle orientation, seam pour, wick hole, notch and PLA estimate. Its heat chapter mentions PETG or ASA, while its candle chapter singles out PETG; the Short does not contradict those statements. Finding 3 corrects the coverage description. |

**INTERPRETATION, internal consistency:** Sideways describes how the mold opens; upside down describes the candle's orientation while pouring. They use different, compatible references. There are no numerical angles, dimensions, quantities of wax, or timing claims in the narration to reconcile. The planned labels agree with the narration except for the material recommendation addressed above. “Here's the setup” and “Now the important bit” are transitions, not independently testable claims.

## 4. Calculations rechecked

All entries below are **CALCULATION**. Temperature equations are independently supported by [NIST's temperature-conversion documentation](https://www.nist.gov/pml/owm/si-units-temperature).

| Item | Independent arithmetic | Result |
|---|---|---|
| Script's 140°F to Celsius | (140 − 32) × 5/9 = 108 × 5/9 = 60 | **140°F = 60°C exactly.** “About” reasonably describes the material estimate. |
| Reverse check | (60 × 9/5) + 32 = 108 + 32 = 140 | **140°F (60°C)**, matching both narration and graphic. |
| PETG comparison used in Finding 1 | (68 × 9/5) + 32 = 154.4 | **154.4°F (68°C)**. |
| Wax pour example | (170 − 32) × 5/9 = 76.666… | **170°F (76.7°C)** after rounding. |
| Difference between pour and PETG test figure | 170 − 154.4 = 15.6; 15.6 × 5/9 = 8.666… | Pour is **15.6°F (8.7°C)** higher. This is a temperature difference, not a predicted deformation or universal safety margin. |
| ASA comparison used in Finding 1 | (93 × 9/5) + 32 = 199.4 | **199.4°F (93°C)**. |
| Companion coverage | 7 main modes − 1 two-part mode used for this candle = 6 other modes | Six is correct when described as modes/options. Five remaining mold-related modes + one pressing mode = six. |

No other calculations appear in the Short. The published companion's unrelated calculations were outside scope.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE for this mold:** It will remain rigid, contain wax, release the candle cleanly, and tolerate repeated use. No identified filament grade, wax, print settings, dimensions, coating, or physical results were supplied. A representative casting trial must check leaks, distortion, wick placement and demolding. One successful trial would establish only those tested conditions. Manufacturer datasheets are comparison evidence, not such a trial.
- **INTERPRETATION; demonstration limit:** A Layerling screen recording can establish geometry and UI behavior. It cannot measure heat resistance or leak tightness. A generic Pexels pour cannot establish that wax was poured successfully into this printed mold. The Short proposes no quantified experiment, so there is no experimental arithmetic to validate.
- **OBSERVED FACT, documentation limit; UNVERIFIABLE in the intended recorded version:** The guide confirms the named seam-pour choice, but the exact field heading “Poured” and automatic hot-material warning on selecting Wax were not independently established from accessible source code or a live session. The companion repeats them, which establishes consistency only. Check the actual capture before using those specific UI shots; do not invent a warning graphic and present it as software output.
- **INTERPRETATION; UNVERIFIABLE from the supplied text:** The HOOK's finished halves, the HOW close-ups, the HEAT warning capture, the CLOSE's “Here's the candle mold, wick hole and all,” and the Pexels attribution depend on footage that was not supplied. Confirm that the shown parts actually contain the depicted hole and notch. Keep the credited reference pour visibly distinguishable from a demonstration of this print, and check the actual clip's credit against its source. The full-video promise was checked against `companion.md` as requested, not against an online upload or working end-card link.

Finding count: **1 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL.**
