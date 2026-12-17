# Fact-check: Moon Lamp Short

## 1. Overall verdict

The Short's main CAD explanations are supported by Layerling's documentation, and the companion contains the promised full build. Clarify the Punch sequence, the claim of using only four tools, and the LED stand-in's dimensions. Actual printing, fit, flatness, and wall glow remain UNVERIFIABLE from the supplied scripts alone; they need the referenced footage or project evidence.

Reviewed on November 24, 2026. Scope: every factual statement in the Short's narration and every proposed visual; setup headers excluded. The companion was used only for coverage and consistency, not independently fact-checked or searched for online. Web evidence below is official documentation or original research, except the explicitly identified manufacturer search extract; no forum reports were used. No slicer, CAD build, printer, or physical experiment was run.

## 2. Findings ordered by severity

### 1. The Punch wording skips the operations needed to reach eight faces

**Script:** PUNCH, line 29: “Turn them, punch again, and all eight sides have moons.” Visual: “8 FACES”.

**Grade: MUST FIX. Label: CALCULATION.**

**Why:** In the companion's PUNCH section, the first pass cuts two opposite faces. The second cuts two more. Rotating the shade 45 degrees and making two further passes completes the eight faces. The Short reads as though one additional punch finishes the job. The final graphic is correct only after all four passes. This count applies to the described arrangement, not every possible punch geometry.

**Replacement:** “Four punches, from different directions, put moons on all eight sides.”

**Visual correction:** Show four passes, briefly counting 2, 4, 6, then 8 faces. Follow the companion's Y, X, rotate shade 45 degrees, Y, X sequence. Keep “8 FACES” for the completed result.

**Evidence:** Official documentation establishes directional through-cutting; the supplied companion establishes this build's sequence. Source: [Layerling: punching an outline](https://layerling.com/guide/solids-and-holes.html), plus `companion.md`, PUNCH. Arithmetic is in section 4.

### 2. “Just four tools” excludes operations the companion actually uses

**Script:** HOOK, line 9: “I designed it with just four tools, in a free program that runs in your browser.” Visual: “4 TOOLS. 1 MOON LAMP”.

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** Four tools are the video's focus, but the companion also explicitly uses Pattern and Group to construct the design. “Just” makes a stronger claim than the demonstrated workflow supports. This does not require counting every mouse action as a separate tool.

**Replacement:** “I designed it with four main tools, in a free program that runs in your browser.”

**Visual correction:** “4 MAIN TOOLS. 1 MOON LAMP”.

**Evidence:** OBSERVED FACT from the supplied companion, CUT OUT THE POCKET and MOONS WITHOUT SUPPORTS; official documentation independently identifies Pattern and Group as operations. Sources: [Layerling: selecting and arranging](https://layerling.com/guide/select-and-arrange.html), [Layerling: solids and holes](https://layerling.com/guide/solids-and-holes.html). The free/browser claim itself is supported by [Layerling's official site](https://layerling.com/).

### 3. The stand-in includes extra height for the adhesive pad

**Script:** CUT OUT, line 19: “I made a stand-in the size of the LED and cut it into the base.”

**Grade: SHOULD FIX. Label: OBSERVED FACT.**

**Why:** The companion reports an LED approximately 59.5 mm across and 8.3 mm thick, but makes its stand-in 59.5 mm across and 9 mm tall. It explicitly includes an allowance for the adhesive pad. The Short loses that distinction. These are compared script dimensions, not independently verified measurements of the kit.

**Replacement:** “I made a stand-in for the LED and its adhesive pad, then cut that into the base.”

**Visual:** Keep the section view and 0.4 mm label. That label describes the additional CAD clearance around the stand-in, not its pad allowance.

**Evidence:** Supplied production document: `companion.md`, THE LIGHT and CUT OUT THE POCKET. Official documentation confirms the separate clearance operation: [Layerling: Cut out](https://layerling.com/guide/solids-and-holes.html). No public URL can verify the creator's measured thickness or chosen pad allowance.

### 4. A brief heat reminder would help viewers copying the PLA lamp

**Script:** CLOSE, line 34: “Both parts printed in PLA with no supports, and the shade glows through its walls.”

**Grade: OPTIONAL. Label: INTERPRETATION.**

**Why:** The Short already specifies an LED and gives no instruction to use a hot bulb, so this is not evidence that the design is unsafe. However, the full video includes a relevant heat precaution that viewers of the Short alone will miss. Prusa's material documentation describes PLA softening and deforming above about 140°F (60°C); that is not a certified safe operating limit for this lamp.

**Replacement:** Keep the narration. Add a short on-screen note: “Small LED only. Keep hot bulbs away from PLA.” This preserves narration length and matches the companion's intended use.

**Evidence:** Official manufacturer material documentation: [Prusa: PLA](https://help.prusa3d.com/article/pla_2062). The supplied companion's ASSEMBLY AND REVEAL section contains the corresponding precaution. The actual lamp's operating temperature is UNVERIFIABLE here.

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**

## 3. Claims that check out

“Supported” below means the documented capability or agreement between scripts is confirmed. It does not certify an unseen physical result.

| Script claim or visual | Label and result | Evidence type and source |
|---|---|---|
| HOOK: free software running in a browser | **OBSERVED FACT:** Layerling explicitly offers both. | Official documentation: [Layerling](https://layerling.com/). |
| LOFT: joins outlines; round base to octagon; smooth flare | **OBSERVED FACT:** Loft supports circular and polygonal ends and a smooth-transition control. The companion specifies these choices. The candlestick comparison is a subjective description needing no correction. | Official documentation: [Layerling: Loft](https://layerling.com/guide/threads-and-mechanics.html); companion, LOFT THE BASE. |
| LOFT: tapered octagonal shade with a two millimeter wall | **OBSERVED FACT:** Matches the companion's eight-corner ends, 82 mm bottom, 66 mm top, and nominal Wall setting of 2 mm. “Two millimeter wall” is acceptable as the design setting, not a precision measurement of the print. | Official documentation: [Layerling: Loft](https://layerling.com/guide/threads-and-mechanics.html); companion, LOFT THE SHADE. |
| CUT OUT: pocket and “0.4 MM ROOM ALL ROUND” | **OBSERVED FACT:** Clearance enlarges the cavity per side. The companion uses 0.4 mm. A CAD section view supports this label; physical fit needs separate evidence. | Official documentation: [Layerling: solids and holes](https://layerling.com/guide/solids-and-holes.html); companion, CUT OUT THE POCKET. |
| HULL: two round holes become one slot; “TWO HOLES → ONE SLOT” | **OBSERVED FACT:** Documentation explicitly supports an all-hole hull making a slot. The companion groups it with the base to create the underside channel. | Official documentation: [Layerling: solids and holes](https://layerling.com/guide/solids-and-holes.html); companion, HULL THE CABLE CHANNEL. |
| PUNCH: cuts front and back in one pass | **OBSERVED FACT:** A directional through-cut is supported. Opposite shade faces are the intended intersections here. | Official documentation: [Layerling: solids and holes](https://layerling.com/guide/solids-and-holes.html); companion, PUNCH. |
| HOOK and CLOSE: crescent moons, two PLA parts, support-free printing | **OBSERVED FACT, document consistency only:** These descriptions agree with the companion. Support-free short bridges are technically plausible, but the particular print remains UNVERIFIABLE. | Supplied companion, MOONS WITHOUT SUPPORTS and PRINTING; official documentation: [Prusa: poor bridging](https://help.prusa3d.com/article/poor-bridging_1802). |
| CLOSE: light can pass through PLA shade walls | **OBSERVED FACT:** Original research measured transmission through printed PLA and found dependence on color and wall thickness. This supports plausibility, not this shade's brightness. | Original study: [Wang and Zhou, optical properties and lampshade applications](https://bioresources.cnr.ncsu.edu/resources/optical-properties-and-lampshade-design-applications-of-pla-3d-printing-materials/). |
| CLOSE: “The full build is on the channel” | **OBSERVED FACT, document coverage:** The companion covers the light, base, pocket, cable route, shade, moons, printing, assembly, and reveal. No promised topic is absent. Publication on the channel is accepted from the user's task statement, not independently checked. | Supplied `companion.md`; no web search for the published video was performed. |

**Visual consistency, INTERPRETATION:** The Loft and Hull pills match their narration. The 0.4 mm CAD label matches the companion; it must not be represented as a measured post-print gap. The hook title and Punch timing need the changes above. The lights-off reveal, underside clip, and moon-shade timelapse are appropriate proposed visuals, but their content was not supplied. A shade timelapse alone cannot establish that the base also printed without supports. “Like, share and subscribe” makes no factual claim.

**Universals and units, INTERPRETATION:** Apart from “just four,” there is no unsupported universal to soften. “Both parts printed” describes one build, not a promise about every printer. No temperature appears in the Short, so its Fahrenheit-first requirement is already satisfied; any added temperature should follow that order. No numerical angle is stated in the Short.

## 4. Calculations rechecked

All entries are **CALCULATION**, independently recomputed. Companion inputs are used only where needed to assess the Short, not to audit unrelated full-video calculations.

| Check | Arithmetic and conclusion |
|---|---|
| Four featured tools | Loft + Cut out + Hull + Punch = **4 named tools**. This is a focus count, not the total number of operations used. |
| Pocket clearance | 59.5 mm + 2 × 0.4 mm = **60.3 mm nominal cavity diameter**. (60.3 − 59.5) ÷ 2 = **0.4 mm radial gap**. Total diameter allowance is 0.8 mm. Source for per-side behavior: [Layerling](https://layerling.com/guide/solids-and-holes.html). |
| Stand-in height allowance | 9.0 mm − 8.3 mm = **0.7 mm extra height** before the separate clearance operation. This confirms the wording mismatch; it does not measure pad thickness. |
| Octagonal face coverage | 360° ÷ 8 = **45° between adjacent face directions**. 8 faces ÷ 2 opposite faces per described pass = **4 passes**. Two passes give 2 + 2 = **4 faces**, not 8. |
| Rotation reference | In the companion sequence, X and Y are perpendicular horizontal punch axes. The shade's additional **45° rotation is about its vertical axis**, not an overhang angle from vertical. Relative face directions can be represented as 0°, 45°, 90°, and 135°, each covering its opposite face too. |
| Shade taper | 82 mm − 66 mm = **16 mm reduction** in the specified outline size from bottom to top. This supports “tapers toward the top.” No exact physical wall thickness is inferred from it. |
| Cable channel plausibility | Using companion dimensions: 3.7 mm − 3.0 mm = **0.7 mm total lateral room**; 4.2 mm − 3.0 mm = **1.2 mm nominal height margin**. These support a recessed cable route, but do not prove flat seating, especially at the entry, exit, or retaining bumps. |
| Temperature used in this report | (60 × 9 ÷ 5) + 32 = **140°F (60°C)**. This conversion adds no operating-temperature measurement or safety certification. |

## 5. What cannot be verified without a real demonstration

These are evidence limits, not additional counted findings. There is no reason to replace truthful first-person observations with hedges once the relevant footage has been checked.

- **OBSERVED FACT claimed; UNVERIFIABLE here:** The specific lamp has the described moons and geometry. Inspect the actual model or CAD recording and the finished lamp from all sides. A single front view cannot establish all eight decorated faces or a 2 mm wall setting.
- **OBSERVED FACT claimed; UNVERIFIABLE here:** The LED “drops right in.” Show assembly with the actual pad and cable attached. A CAD section proves nominal modeled clearance, not printed tolerances or ease of assembly. Layerling itself recommends a fit test: [printing guidance](https://layerling.com/guide/printing.html).
- **OBSERVED FACT claimed; UNVERIFIABLE here:** The cable exits underneath and the lamp sits flat. Inspect the underside with the cable installed and show the assembled lamp on a flat surface. Nominal channel dimensions alone cannot establish the absence of rocking.
- **OBSERVED FACT claimed; UNVERIFIABLE here:** Both parts were printed in PLA without supports. Check material records and support settings for both jobs, plus printing footage or equivalent process evidence. A finished print cannot show whether supports were removed. Bridging depends on settings and cooling: [Prusa's documentation](https://help.prusa3d.com/article/poor-bridging_1802).
- **OBSERVED FACT claimed; UNVERIFIABLE here:** The shade visibly glows through its solid walls. Check the real lights-off footage, distinguishing transmission through plastic from light escaping the crescent openings. Research supports the mechanism, but not this filament, thickness, LED placement, or exposure: [original PLA optics study](https://bioresources.cnr.ncsu.edu/resources/optical-properties-and-lampshade-design-applications-of-pla-3d-printing-materials/).
- **HYPOTHESIS; UNVERIFIABLE here:** This assembled lamp remains thermally suitable during prolonged use. Neither a lights-off clip nor an unquantified touch check measures its hottest temperature. Any safety claim would need temperature measurements on the actual assembly during sustained operation. The manufacturer's indexed listing identifies the intended kit as DC 5 V, 3 W and recommends indoor room-temperature use, but does not certify this custom enclosure: [Bambu Lab listing](https://bambulab-eu.myshopify.com/products/led-lamp-kit-001) (manufacturer documentation, search extract; full page retrieval failed). The Short does not currently make a thermal-safety claim.
