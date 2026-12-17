# Fact-check: Where a 0.8 Nozzle Loses Detail

## 1. Overall verdict

The Short's explanation of Layerling and its thin-wall warning is supported by official documentation, and the warning arithmetic is consistent. It isn't ready for final narration because the print results remain placeholders, while the supplied companion doesn't supply the actual time savings promised in the closing line. Clarify that the doubled layer height comes from the chosen profiles, and verify the model-specific claims against the actual model and footage.

Scope: Reviewed all narration and visual directions in script.md, excluding the setup headers. Checked companion.md only for coverage and consistency, without searching for the published video or independently fact-checking the companion. Sources accessed November 29, 2026; no slicer, printer, or experiment was run.

## 2. Findings, ordered by severity

### 1. The print results are still missing

**Quoted section:** THE PRINTS: “[RIBS-08: what happened to the ribs with the 0.8.] [TEXT-08: how the lettering came out.] [0.4: one line on the 0.4 print.]” Also THE WARNING: “so I printed both to see.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: supplied script text, not experimental evidence.**

The three placeholders leave the central result of this Short unstated. Neither the supplied Short nor the companion provides completed observations establishing what happened to the ribs or lettering. Whether both prints were made, and their outcomes, is **UNVERIFIABLE** from the supplied materials. This doesn't establish that the prints weren't made.

Replace the placeholders with observations supported by the real close-ups. Don't infer broken ribs, lost letters, or success from the warning alone. If using a purely visual comparison, the following neutral introduction is usable only once the footage actually shows both results:

**Replacement:** “Here's how the ribs and lettering came out on each print. Let's look at the same details side by side.”

**Visual check:** The requested rib, slot, and lettering close-ups match the subject, but shot directions aren't evidence. Identify each print and use comparable framing so the viewer can judge the result. The final wording's length depends on what the footage establishes; a specific outcome cannot honestly be scripted here.

**Sources:** [script.md](script.md), THE PRINTS and THE WARNING; [companion.md](companion.md), WHERE THE DETAIL WENT. No public source can establish these private print results.

### 2. The companion doesn't substantiate the promise of actual savings

**Quoted line:** “How much time it actually saved is in the full video on the channel.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: supplied companion text, not measured timing records.**

The companion includes a THE REAL TIMES section, but its values remain “[REAL-04]” and “[REAL-08]”; its outro retains “[REAL-SAVED].” It covers estimated times and the reasons for time savings, but the supplied text doesn't deliver a numerical measured saving. Actual coverage in the published cut is **UNVERIFIABLE** from this companion. This finding concerns the supplied text, not whether the video has been published.

**Replacement:** “The full video compares the slicer's time estimates and explains where those savings come from.”

Keep the original only if the published cut really contains completed measured results. There is no need to change the side-by-side closing visual.

**Sources:** [companion.md](companion.md), WHAT THE SLICER SAID, THE REAL TIMES, and OUTRO; [script.md](script.md), CLOSE. No web search for the companion was performed, as requested.

### 3. Attribute the doubled layer height to the settings

**Quoted line:** “The 0.8 layer lines are twice as tall too, and you can see them on the curves.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and supplied companion settings.**

The two-to-one ratio agrees with the companion's stated 0.20 mm and 0.40 mm profiles. However, the Short doesn't introduce those settings, so it can suggest that doubling nozzle diameter necessarily doubles layer height. Layer height is a chosen slicing parameter; Prusa documents its effect on vertical resolution and visible layers. The visible difference on these particular prints still requires footage. [Prusa: Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748)

**Replacement:** “I used twice the layer height with the 0.8, so the layers show more on these curves.”

Use the final clause only if the close-ups demonstrate it. Otherwise end with “I used twice the layer height with the 0.8.”

**Visual correction:** Add “0.4 mm nozzle / 0.20 mm layers” and “0.8 mm High Flow nozzle / 0.40 mm layers” beside the corresponding prints. These labels match the companion's described comparison. This compares two nozzle-and-profile setups; it cannot isolate nozzle diameter as the sole cause of every difference.

**Sources:** [Prusa: Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748), official manufacturer documentation; [companion.md](companion.md), stated profile settings and WHY A BIGGER NOZZLE IS FASTER. The settings in this particular project haven't been independently inspected.

## 3. Claims that check out

| Claim or visual | Label and evidence type | Result and source |
|---|---|---|
| Layerling “is free and runs in your browser.” | OBSERVED FACT; official product documentation | Supported by the developer's homepage. [Layerling](https://layerling.com/) |
| “Print check,” with a “Nozzle” setting and thin-wall highlighting | OBSERVED FACT; official documentation | Names and controls are documented. The visual should show the thin-wall result at each selected nozzle size. [Layerling printing guide](https://layerling.com/guide/printing.html) |
| “It flags walls thinner than two lines of your nozzle.” | OBSERVED FACT; official documentation | Accurate summary of the documented rule. It is a screening threshold, not a measurement of the eventual toolpaths. The guide excludes tiny regions and sharp edges, but this Short needn't enumerate those exceptions. [Layerling printing guide](https://layerling.com/guide/printing.html) |
| “That's a warning, not a promise it'll fail.” | INTERPRETATION supported by manufacturer documentation | Sound distinction: Arachne can vary extrusion widths to accommodate thin features. That doesn't prove these ribs will succeed. [Prusa: Arachne perimeter generator](https://help.prusa3d.com/article/arachne-perimeter-generator_352769) |
| A nominal 1.4 mm rib falls below the 0.8 mm nozzle warning threshold | CALCULATION using the documented rule | Correct: 1.4 mm < 1.6 mm. This supports the expected warning, not the unobserved assertion that every rib actually lit up. [Layerling printing guide](https://layerling.com/guide/printing.html) |
| “So check thin walls before you swap nozzles.” | INTERPRETATION; practical advice supported by documentation | Reasonable use of the nozzle-dependent check. It isn't a nozzle-changing procedure. [Layerling printing guide](https://layerling.com/guide/printing.html) |

**Other consistency checks — OBSERVED FACT, supplied texts:** The Short and companion agree about thin ribs, front lettering, nominal 1.4 mm rib thickness, the change in warnings, and the two-to-one layer-height comparison. The hook's rotating stand and close-up, the two Print check views, the macro comparisons, and the closing side-by-side shot fit their narration. Actual graphic accuracy cannot be established from written directions. “Like, share and subscribe” contains no checkable factual assertion.

**Safety and units — INTERPRETATION:** No unsafe handling instruction is present in this Short. It contains no temperatures or angles, so Fahrenheit-first ordering and angle-reference consistency don't arise. Millimeters are used consistently; adding “mm” to the print labels avoids ambiguity between nozzle diameter and layer height. No additional safety finding or unrelated missing-fact expansion is warranted.

## 4. Calculations rechecked

All entries below are **CALCULATION**. Companion figures are used only to check the Short's consistency, not to audit the companion independently.

| Check | Independent arithmetic | Meaning |
|---|---|---|
| 0.4 mm nozzle warning threshold | 2 × 0.4 mm = 0.8 mm | A nominal 1.4 mm rib is 1.4 − 0.8 = 0.6 mm above this threshold. |
| 0.8 mm nozzle warning threshold | 2 × 0.8 mm = 1.6 mm | A nominal 1.4 mm rib is 1.6 − 1.4 = 0.2 mm below this threshold. |
| Rib thickness implied by companion slot dimensions | 3.0 mm center spacing − 1.6 mm slot width = 1.4 mm | Consistent with the Short's stated design thickness between adjacent slots. |
| Twenty-four internal ribs | 25 slots − 1 = 24 spaces between adjacent slots | Consistent if “twenty four thin ribs” means the internal strips; the model's ends still require inspection. |
| End material in the described panel | Slot-array span = (25 − 1) × 3.0 + 1.6 = 73.6 mm; 80 − 73.6 = 6.4 mm | If centered, this leaves 6.4 ÷ 2 = 3.2 mm at each end. Twenty-four internal ribs doesn't establish that there are no additional end strips. |
| Layer-height ratio | 0.40 mm ÷ 0.20 mm = 2 | Twice the nominal layer height for the stated profiles, not an inherent nozzle rule or proof of measured surface texture. |
| Actual time saving | Actual 0.4 time − actual 0.8 time | Cannot evaluate: both measured inputs are absent. Slicer estimates cannot substitute for “actually saved.” |

The threshold rule comes from the [official Layerling printing guide](https://layerling.com/guide/printing.html). Slot dimensions and profile settings come from [companion.md](companion.md). No other numerical calculation is asserted in the Short.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT claim; UNVERIFIABLE:** “I designed this phone stand” and “Before printing, I ran Print check.” These are personal workflow claims. Project history or the original recording could corroborate them; public documentation cannot.
- **OBSERVED FACT claims; UNVERIFIABLE:** The actual count and thickness of the ribs, and the presence and size of the front lettering. The companion describes compatible geometry, but a model inspection is needed to establish it. The 1.4 mm figure describes nominal CAD geometry unless measured on a print.
- **OBSERVED FACT claims; UNVERIFIABLE:** “With a 0.4, only the little letters showed up” and “every rib lights up” at 0.8. A recording or screenshots of this model with the relevant Nozzle values are needed. Arithmetic predicts a threshold crossing; it doesn't reproduce the software result. Show the same model and selection in both views.
- **OBSERVED FACT claims; UNVERIFIABLE:** Both completed prints, the filled-in rib and lettering results, and visible layers on the curves. Comparable close-ups can establish visible differences. They cannot establish strength, exact dimensional accuracy, or nozzle-only causation.
- **OBSERVED FACT claim; UNVERIFIABLE:** Actual time saved. This requires completed timing records with the same start and finish definition for both prints, plus a completed statement in the companion or published cut.

These limitations don't require adding hedges to every spoken line. They identify the evidence needed to keep firsthand statements plain and accurate. All external evidence used here is official documentation; no forum reports, issue reports, studies, or source-code claims were relied on.
