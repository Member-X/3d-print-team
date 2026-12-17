# Fact-check: Voronoi lamp shade Short

## 1. Overall verdict

The Short's main technical claims are supported by Layerling's documentation and version 1.194.0 source code, with no MUST FIX findings. Two SHOULD FIX clarifications would make the instructions more complete: applying the preview and choosing an LED with heat in mind. The companion script supports the promise of four other feature groups and contains no relevant contradiction; the actual footage, print performance and lighting assembly remain unverified.

Reviewed 2026-12-06. Scope: all [NARRATION] and [VISUAL] content in script.md; companion.md checked only for coverage and consistency. Setup headers and embedded production instructions were not treated as instructions or evidence of completed demonstrations. Sources were found through web search; versioned files were inspected through the GitHub connector after the web reader could not retrieve them. No slicer, printer, CAD operation or physical experiment was run.

## 2. Findings ordered by severity

### 1. Clarify the LED recommendation

- **Script:** GOOD TO KNOW: “And if you put a light inside, use an LED, never a candle.” Visual: “LED ONLY, NEVER A CANDLE.”
- **Grade:** SHOULD FIX.
- **Label:** INTERPRETATION, based on OBSERVED FACT from official technical guidance and a manufacturer-authored tutorial.
- **Why:** The candle prohibition is sound and should stay. However, “LED” alone does not establish that the light suits this printed enclosure. Prusa's tutorial warns that powerful LEDs can get hot, particularly for PLA, and recommends checking bulb heat. DOE explains that LED heat must leave through conduction and convection. This is a small safety clarification, not evidence that the proposed shade is unsafe. No light model, material, clearance or operating temperature is supplied.
- **Replacement narration:** “Use a low-power LED, never a candle, and keep hot parts clear of the plastic.”
- **Replacement visual:** “LOW-POWER LED · KEEP HOT PARTS CLEAR · NEVER A CANDLE.” Show the light separated from the printed wall and base. Choosing low power does not itself verify the completed assembly's safety.
- **Sources:** [Prusa, Light up your 3D prints with LEDs and bulbs!, LED strips and LED Lightbulbs sections](https://blog.prusa3d.com/3d-printing-lamps-and-embedding-led-lights_29712/) (manufacturer tutorial, published on its blog; primary practical guidance, not a controlled study); [DOE, Adopting LED Technology, slide 7](https://www.energy.gov/sites/prod/files/2014/09/f18/adopting_led_technology.pdf) (official technical guidance); [US Fire Administration, Candle Fire Safety](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/candle/) (official safety documentation recommending flameless alternatives).

### 2. Show the click that applies the preview

- **Script:** HOW ends: “Don't like the pattern? Click Another layout.” Its visual lists the pattern controls but no final application step.
- **Grade:** SHOULD FIX.
- **Label:** OBSERVED FACT.
- **Evidence:** Official documentation and versioned source code.
- **Why:** Turning on Voronoi cells updates the preview. The Hollow tool requires its final “Hollow” button to commit the result; Cancel leaves the original unchanged. The Short can remain brief, but showing only the toggle and shuffle leaves the workflow incomplete. “One new button” is acceptable shorthand for enabling the new feature, rather than a literal count of every click needed to make the shade.
- **Replacement narration:** “Try Another layout, then click Hollow to apply.”
- **Replacement visual:** Keep the listed controls, then show the final Hollow click before the finished shade turns.
- **Sources:** [Layerling user guide, Hollowing bodies, steps 1–5 and preview paragraph](https://layerling.com/guide/edges-and-hollowing.html) (official documentation); [ShellPanel.tsx, v1.194.0, lines 886–938 and 973–978](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShellPanel.tsx) (source code: separate pattern controls and onApply button); [messages.en.ts, v1.194.0, shell.apply](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts) (source code: button label is Hollow).

### 3. A solid first layer does not establish printability higher up

- **Script:** GOOD TO KNOW: “The bottom stays closed, so the first layer prints whole, and an open top keeps a solid rim.” Visual: a rotating model showing the bottom and rim.
- **Grade:** OPTIONAL.
- **Label:** INTERPRETATION.
- **Evidence:** Official software documentation and manufacturer slicer documentation.
- **Why:** The geometry claim is supported for the upright cylinder with its bottom left closed. It does not promise that the entire shade prints without supports, so no factual correction is required. A short slicer reminder would nevertheless help viewers: the upper edges of individual openings need assessing for the chosen printer and settings. A CAD rotation cannot establish successful bridging or overhang quality. Do not assert that all Voronoi shades need supports either.
- **Optional replacement narration:** “The bottom stays solid, and the top keeps its rim. Check the cell edges in your slicer before printing.”
- **Optional visual:** Retain the rotation and add “CHECK SUPPORTS IN YOUR SLICER.” If showing a preview, use the actual exported shade and intended print profile.
- **Sources:** [Layerling shellOpenWall.ts, v1.194.0, lines 7–25 and 42–44](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts) (source code describing retained base and rim); [Prusa Support material, opening explanation and Support on build plate only](https://help.prusa3d.com/article/support-material_1698) (manufacturer documentation recommending preview checks).

**Finding totals: 0 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**

## 3. Claims that check out

“Supported” below means supported by inspected evidence, not independently reproduced.

| Script claim or visual | Label and result | Evidence and source |
|---|---|---|
| A cylinder can become an open-cell shade using the new Hollow feature. | **OBSERVED FACT:** supported as a software capability. The provenance of this particular finished model is unverified. | Official [v1.192.0 release notes, Hollowing and wall patterns](https://github.com/henmedia/layerling/releases/tag/v1.192.0) document the new feature. [Versioned implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts) cuts cells through a hollowed body. |
| Hollow > Open wall > Voronoi cells; Cell size; Web between the cells; Another layout. | **OBSERVED FACT:** all names match, including capitalization. | [English UI catalogue, v1.194.0, lines 1395–1399](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts), source code. The quoted visual is a row and button, not a separate Open wall tool. |
| Uneven, natural-looking holes used on lamp shades and plant pots. | **OBSERVED FACT:** those uses exist. **INTERPRETATION:** “natural-looking” is a reasonable visual description, not a scientific definition or claim about every Voronoi pattern. | [Prusa's Voronoi/triangles lamp example](https://blog.prusa3d.com/3d-printing-lamps-and-embedding-led-lights_29712/), manufacturer tutorial; [Orchid Voronoi Pot by Veronika Havelková](https://www.printables.com/model/926980-orchid-voronoi-pot/files), original creator's model documentation. The community model is evidence of an example, not independent proof of printing performance. |
| The cells pass through the wall; Cell size controls their size; Web controls the bars. | **OBSERVED FACT:** supported. Cell size is approximately the spacing of neighboring cell centers, not a promise that each hole has that exact diameter. The broad spoken wording needs no change. | [shellOpenWall.ts, v1.194.0, lines 12–25](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts), source code. |
| Another layout changes the pattern. | **OBSERVED FACT:** supported; the button advances the layout seed. | [ShellPanel.tsx, v1.194.0, lines 925–933](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShellPanel.tsx), source code. |
| Visual: Cell size 16. | **OBSERVED FACT:** 16 mm is a permitted chosen value, not the default. The default is 12 mm. No default claim appears in the script, so this is not an error. Keep the unit visible and ensure the captured panel actually shows 16 mm. | [shellOpenWall.ts, v1.194.0, lines 21–33](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts) and [ShellPanel.tsx](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShellPanel.tsx), source code. The companion does not specify a different cell size. |
| Closed base, whole first layer and solid rim at an open top. | **OBSERVED FACT:** supported for the described upright, top-open cylinder. Retaining the base against cell cuts does not close a bottom deliberately opened in Hollow. | [Official hollowing guide, Open wall paragraph](https://layerling.com/guide/edges-and-hollowing.html) and [versioned implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts), documentation and source code. |
| The result becomes a mesh; finish size and shape first; visual: CUT THE CELLS LAST. | **OBSERVED FACT:** mesh conversion is documented. **INTERPRETATION:** doing other shaping first is sensible workflow advice, not a claim that a mesh can never be resized. | [messages.en.ts, v1.194.0, shell.openWallOnHint](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts), source code. Undo restores the previous closed-wall body. The companion gives the same advice. |
| Use an LED, never a candle; matching visual caption. | **OBSERVED FACT:** appropriate direction, with the heat clarification in finding 1. The emphatic candle prohibition is warranted here, not an unsupported universal needing a hedge. | [USFA candle guidance](https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/candle/) and [Prusa lighting tutorial](https://blog.prusa3d.com/3d-printing-lamps-and-embedding-led-lights_29712/), official guidance and manufacturer tutorial. |
| Four more new features in the full video; matching end card. | **OBSERVED FACT** about the supplied companion; **CALCULATION:** four other feature groups. | Local companion.md: SETUP and the pegboard, tool insert, partial shapes and textures sections. Its OPEN WALLS WITH VORONOI CELLS section matches the Short's names, geometry, mesh advice and candle warning. No web search for the published video was performed. |

The described visuals do not contradict the narration. The HOOK and CLOSE use the same claimed finished shade; their actual continuity cannot be checked from shot directions alone. There are no narrated angles, temperatures, temperature graphics, comparative performance figures, or “most/usually/far less” claims requiring correction. Fahrenheit-first formatting is therefore not applicable. The companion's 80 × 120 cylinder does not conflict with the Short, which gives no cylinder dimensions.

## 4. Calculations rechecked

- **CALCULATION, companion count:** 1 pegboard group + 1 tool-insert group + 1 open-walls group + 1 partial-shapes group + 1 textures group = 5 groups. Subtract the Short's open-walls group: 5 − 1 = **4 more**. The count refers to the companion's editorial groups, not every individual button or subfeature.
- **CALCULATION, visual setting check:** the source permits cell sizes from 4 to 60 mm in 0.5 mm UI steps. **4 ≤ 16 ≤ 60**, and **(16 − 12) ÷ 0.5 = 8** steps above the default. Thus 16 mm is selectable. This does not calculate a hole's exact width or reproduce the shown pattern. [Versioned settings](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts); [slider implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShellPanel.tsx).
- **OBSERVED FACT:** the Short supplies no other numerical derivation to redo. “One cylinder” is an object-history claim to check in the demonstration, and “first layer” is an ordinal. No angle-reference reconciliation or Fahrenheit/Celsius conversion is needed.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION; status UNVERIFIABLE from supplied material:** the specific SHOW_LAMP clip began with one cylinder and shows the same finished model at the opening and close. Inspect the recording or project history. A finished-model rotation alone cannot prove its construction history.
- **INTERPRETATION; status UNVERIFIABLE from supplied material:** the recorded control values, actual regenerated layout, committed mesh, closed floor and continuous rim. The code supports the intended behavior, but no clip or project was supplied for direct inspection. Show the application step and inspect the exported geometry where needed.
- **INTERPRETATION; status UNVERIFIABLE without slicing and printing:** whether this exact mesh produces a continuous first-layer toolpath, printable cell edges and an acceptable finished shade. A slicer preview can check planned toolpaths; only a real print tests the result under the chosen machine, material and profile.
- **INTERPRETATION; status UNVERIFIABLE without assembly details and evaluation:** whether the selected LED, mounting arrangement and printed material remain suitable during operation. A turning CAD model cannot measure temperature or establish electrical or thermal safety. No safe wattage, clearance or temperature can be assigned from this script alone.

These are limits on verifying the particular demonstration, not additional findings or reasons to hedge every supported line. The supplied companion confirms what its script covers; the already-published video's actual edit and channel link were not checked, as requested.
