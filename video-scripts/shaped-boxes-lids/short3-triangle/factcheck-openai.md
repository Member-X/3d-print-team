# Fact-check: Three Lids on a Triangle Box

## 1. Overall verdict

The Short's main workflow is supported by Layerling's documentation, and its dimensions and promise of five other boxes agree with companion.md. Replace the universal claim about any shape, clarify which pieces receive the angled cuts, and make the grid comparison specific to the layout shown. The resulting three working lids remain unverified without the design or demonstration; this review used web sources and the supplied scripts, without running CAD, a slicer, or a printer.

## 2. Findings, ordered by severity

### 1. The closing universal exceeds the documented workflow

**Quoted line:** “That trick works on any shape.”

**Grade: MUST FIX**  
**Label: INTERPRETATION**, based on **OBSERVED FACT** from official documentation.

**Why:** The documented Push in workflow needs an open top and a continuous, level rim. Arbitrary shapes do not necessarily satisfy those requirements. Being able to cut a body does not establish that the resulting pieces make usable compartment lids. The same universal appears in the companion's triangle chapter, so this is a shared overstatement, not a contradiction between scripts.

**Replacement:** “You can adapt the cuts for other shaped boxes.”

**Visual:** Keep the demonstrated triangle on screen. Avoid an added label promising universal compatibility.

**Source:** [Layerling, A lid for an open body](https://layerling.com/guide/edges-and-hollowing.html), especially the rim requirements and Push in description. Evidence: manufacturer/developer documentation, not an experiment.

### 2. The three-lid result depends on selecting the right pieces for each cut

**Quoted lines:** “So I make one Push in lid, and cut it with the Split tool along each wall. The front comes out in two halves, so I Group them back into one piece.”  
**Related visual:** “Split tool cuts, Group, three lids spread out.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**, supported by **OBSERVED FACT** from official documentation and the **CALCULATION** below.

**Why:** Split acts through the selected objects with a plane; it does not stop at the end of a divider. The intended sequence is geometrically plausible if the back-to-center line first bisects the lid, then each angled cut affects only its corresponding half. Cutting every remaining piece along all three extended wall lines produces extra sectors. Group joins touching solids, so the front halves must retain their matching positions when reunited. This is an omitted selection step, not evidence that the technique cannot work.

**Replacement:** “I split one Push in lid down the middle, then cut each half along its angled wall. I Group the two front pieces together.”

**Visual:** Show the selected half before each angled cut. Keep the front pieces touching for Group, then spread out the three finished lids. Match cuts to divider centerlines in the lid's actual orientation, including its flipped printing position.

**Sources:** [Layerling, Splitting and Grouping](https://layerling.com/guide/solids-and-holes.html); [Layerling, lid placement and orientation](https://layerling.com/guide/edges-and-hollowing.html). Evidence: official documentation. The proposed piece count is independent geometric reasoning, not a reproduced software result.

### 3. The grid comparison needs a specific demonstrated layout

**Quoted line:** “An even grid leaves thin slivers in the corners.”  
**Related visual:** “even grid slivers.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION; UNVERIFIABLE for the particular preview.**

**Why:** The script provides no grid counts, divider thickness, or preview. A triangle alone does not establish how narrow its grid compartments will be. The general ability to place and angle dividers is documented, but that does not verify the claimed slivers. A real preview with the settings visible can support the case-specific observation without adding numerical measurements to the narration.

**Replacement:** “This grid leaves narrow spaces in the corners.”

**Visual:** Show the actual grid counts and highlight the resulting spaces. Keep the triangle dimensions and orientation unchanged when switching to the hand-placed layout. Do not use an illustrative graphic as evidence of the application's actual result.

**Source:** [Layerling, Hollowing bodies and manual dividers](https://layerling.com/guide/edges-and-hollowing.html). Evidence: official documentation for the controls; no external source or supplied footage verifies this particular grid. The companion describes the same comparison but is not independent evidence.

### 4. A brief fit reminder would help viewers using the Short alone

**Section:** HOOK's promise that each corner opens independently; HOW's final view of three lids.

**Grade: OPTIONAL**  
**Label: INTERPRETATION**, based on **OBSERVED FACT** from official documentation.

**Why:** A CAD separation animation cannot establish physical fit or independent removal after printing. Layerling documents printer-dependent clearances, and the companion already includes fit testing in BEFORE YOU PRINT. The Short need not repeat that whole section, but a short caption would preserve the practical qualification without extending the narration.

**Replacement caption:** “Test the fit before printing the full set.”

**Source:** [Layerling FAQ, My parts do not fit into each other](https://layerling.com/guide/faq.html). Evidence: official documentation, not a test of this triangle. Testing a generic fit sample alone would not establish the fit of every seam in this particular lid set.

## 3. Claims that check out

| Script claim or visual | Label and result | Evidence |
|---|---|---|
| Polygon with Sides set to three | **OBSERVED FACT:** Polygon supports three sides; the named shape and Sides control are documented. | [Placing and adjusting shapes](https://layerling.com/guide/shapes.html), official documentation. |
| 180 wide × 156 deep × 40 tall; 2 mm walls | **OBSERVED FACT:** These are design inputs, and all four match the companion's triangle chapter. Hollow provides a wall-thickness setting. Keep the dimensions in millimeters on screen. Actual model dimensions remain unverified. | companion.md, THE TRIANGLE BOX; [Hollowing](https://layerling.com/guide/features.html), official documentation. |
| By hand; dragging walls and their ends to form angled dividers | **OBSERVED FACT:** These capabilities and the By hand name are documented. | [Manual dividers](https://layerling.com/guide/edges-and-hollowing.html), official documentation. |
| “Split the lid only cuts in straight rows.” | **OBSERVED FACT:** This fairly summarizes the documented row-based automatic lid splitting. It does not describe the separate Split tool's full capabilities. | [Split the lid](https://layerling.com/guide/edges-and-hollowing.html), official documentation. |
| Make one Push in lid over the compartments | **OBSERVED FACT:** The documented lid includes separate compartment lips and accommodates slanted dividers. This supports the starting geometry, not the finished print. | [Push in lids over dividers](https://layerling.com/guide/edges-and-hollowing.html), official documentation. |
| Split tool and Group are the relevant operations | **OBSERVED FACT:** Plane cutting and joining touching solids are supported. The selection caveat is finding 2. | [Solids and holes](https://layerling.com/guide/solids-and-holes.html), official documentation. |
| “The full video has five more boxes.” | **OBSERVED FACT:** The supplied companion covers hexagon, round, heart, capsule, star, and triangle boxes. The five other chapters are present. | companion.md, its six named box chapters; supplied primary script, not web evidence. |
| Short versus companion: three corner sections, Flush, Push in, manual Split, and regrouping the front pieces | **OBSERVED FACT:** The two scripts agree on these instructions and names. Agreement alone does not independently verify the software behavior. | companion.md, THE TRIANGLE BOX. |
| HOOK label “3 LIDS, ONE PER CORNER,” HOW's three lids, and CLOSE's three lids | **INTERPRETATION:** The visual instructions agree with the narration's intended result. Verification of the actual result is conditional on the demonstration described below. | script.md and companion.md; textual comparison. |
| “Free CAD” in the supplied title | **OBSERVED FACT:** Layerling describes itself as free browser-based CAD. | [Official Layerling site](https://layerling.com/), developer documentation. |

**Scope and consistency:** All narration sentences and visual directions were reviewed. No numerical angles or temperatures appear in the Short, so there is no angle-reference mismatch or Fahrenheit/Celsius ordering issue. “At an angle” is qualitative; no unsupported degree value should be added to the graphic. No unsafe physical procedure is instructed. The end card is consistent with the companion reference; publication status was accepted from the user's brief, not independently searched. The companion was checked only for coverage and consistency, not fact-checked itself.

## 4. Calculations rechecked

The Short states no explicit equation. These checks cover its counts and relevant dimensional implications; arithmetic was independently evaluated.

1. **CALCULATION: five other boxes.** Six companion box chapters minus the triangle: **6 − 1 = 5**. Pass.

2. **CALCULATION: intended cut count.** Start with one lid. A center cut adds one piece; cutting each selected half once adds one each: **1 + 1 + 1 + 1 = 4 pieces**. Replacing the two front pieces with one joined piece gives **4 − 2 + 1 = 3 lids**. This assumes the wall layout shown in the script, cuts through the intended pieces, and a successful join.

3. **CALCULATION: why selection matters.** Three distinct lines passing through one interior junction divide a convex triangle into **2 × 3 = 6 sectors** when all sectors receive every applicable cut. Joining just one pair leaves **6 − 2 + 1 = 5**, not three. This is a geometric counterexample to an unrestricted cutting sequence, not a claim that the recorded workflow did this. Tool basis: [Layerling Splitting](https://layerling.com/guide/solids-and-holes.html).

4. **CALCULATION: triangle proportions, as a sanity check only.** For an equilateral triangle with a horizontal 180 mm base, the altitude is **√(180² − 90²) = √24,300 = 155.8846 mm**. Rounded to whole millimeters, that is **156 mm**; the difference is **156 − 155.8846 = 0.1154 mm**. The Short does not claim an exactly equilateral triangle, so no correction is needed. [Layerling's triangle FAQ](https://layerling.com/guide/faq.html) documents the corresponding width-to-length factor of approximately 0.866.

5. **CALCULATION: flush divider height, conditionally.** With a 40 mm external height and a 2 mm floor, height from the inside floor to the rim is **40 − 2 = 38 mm**. This assumes the ordinary matching floor thickness, with no separate floor override. It is not a measured model value and does not verify the exact Flush control. [Layerling FAQ](https://layerling.com/guide/faq.html) documents the ordinary equal wall and floor thickness.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE:** The exact hand-placed walls form three completely separated corner compartments. A top view must show all three branches meeting without gaps and reaching the boundary. Neither script supplies wall coordinates or the actual model.
- **HYPOTHESIS; UNVERIFIABLE:** The selected grid produces the claimed thin slivers. Show the actual preview and settings, as described in finding 3. No finger-access measurement is claimed in the Short; the companion's stronger wording was not imported into this review.
- **HYPOTHESIS; UNVERIFIABLE:** This lid can be split, regrouped, and exported as exactly three intended, connected pieces with intact lips. Show the cut selections, joined front piece, and exported geometry. An exploded animation alone cannot establish that the exported front lid is one connected part.
- **HYPOTHESIS; UNVERIFIABLE:** Each printed lid seats and lifts independently without disturbing its neighbors. Test the assembled printed triangle. CAD footage can establish nominal geometry but cannot establish real clearance, friction, or print distortion. No experiment or slicer run was performed in this review.
- **INTERPRETATION; UNVERIFIABLE as exact current UI wording:** The divider-height label “Flush” and command “Remove all walls” could not be confirmed from the accessible current documentation. The [English UI source](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/messages.en.ts) did not expose its current contents through the web reader; the accessible raw snapshot was older and insufficient. Confirm both in the recording's version. This is a source gap, not evidence that the script names are wrong. If necessary, use “level with the rim” and “clear the dividers” while showing the real controls.
- **OBSERVED FACT, supplied-material limitation:** Only the visual directions were supplied, not finished frames or footage. Their written numbers and counts are consistent with the narration; rendered labels, model orientation, and the final end-card destination remain unverified.

No forum or issue report was used as factual authority. The substantive external evidence is official documentation; no current implementation behavior is claimed to have been established through source-code inspection.
