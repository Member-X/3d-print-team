# Fact-check: moon lamp narration

## 1. Overall verdict

The build is plausible, and primary sources support the main CAD operations and the lamp kit's electrical specifications. Before publication, fix the overhang demonstration, the blanket claim about support-free printing, and the inference that a three-watt LED cannot get hot. The fit explanation also needs more precise geometry, while the claimed print results, software failures, measurements and lighting effects remain unverified without the creator's evidence.

Scope: all 15 `[NARRATION]` sections and their `[VISUAL]` directions were reviewed. Setup/header material was excluded as evidence and instructions. Research used web search, official product pages, developer documentation and public source code; no slicer, CAD model, printer or physical experiment was run. The folder supplied no model files, measurements, footage or print logs. Source code was inspected at commit `36eec9bfe9f81a2dd979f1741f6a00683707e5ae`, whose package version is 1.171.0; this does not establish the version used in the video. [Version source](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/package.json).

**Finding totals: 3 MUST FIX, 6 SHOULD FIX, 2 OPTIONAL.** Unverifiable production details are also listed in section 5, without counting each as another finding.

## 2. Findings, ordered by severity

### M1. Low wattage does not establish a safe operating temperature

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: government technical documentation and manufacturer material data.**

**Script, ASSEMBLY AND REVEAL:** “This is a low-power LED, so it runs warm, not hot.” Also: “So stick with a small LED like this one”.

**Why:** The conclusion does not follow from the power rating. LEDs generate heat, and temperature depends on heat removal, mounting and the surrounding enclosure. The temperature of this puck and the adjacent printed pocket is **UNVERIFIABLE** here. Feeling the exposed lamp or running it for a fixed hour would not, by itself, measure the hottest plastic contact point or establish thermal equilibrium. The PLA line's approximately 140°F (60°C) warning is reasonable, but it is not a universal safe-use boundary: Bambu's PLA guide gives a heat-deflection result of approximately 135°F (57°C) under a specified test load.

**Replacement for the heat paragraph:** “Even a small LED produces heat, so check the temperature where it touches the print. PLA can soften around a hundred and forty Fahrenheit, or sixty Celsius. Keep it well below that, and don't use a hot bulb.”

**Visual correction:** If retaining a claim about this lamp's temperature, show a suitable contact-temperature measurement at the puck and nearby plastic, with the shade fitted. Record room temperature and readings until stable. Put Fahrenheit before Celsius. Do not substitute a touch test for a temperature reading or present one build's result as certification of every printed lamp.

**Sources:** [U.S. Department of Energy, Thermal Management of White LEDs](https://www1.eere.energy.gov/buildings/publications/pdfs/ssl/thermal_led_feb07_2.pdf) (technical documentation; used for heat-management principles, not its dated efficiency percentages); [Bambu filament guide](https://cdn1.bambulab.com/filament/FilamentGuide-EN-2.pdf) (manufacturer data); [Prusa PLA guidance](https://help.prusa3d.com/article/pla_2062) (manufacturer documentation).

### M2. The proposed overhang comparison examines the wrong geometry

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: developer documentation and source code.**

**Script, MOONS THAT PRINT CLEAN:** “Before you punch anything, though ... turn on Show overhangs. It paints red anywhere the printer would have to lay filament over thin air.”

**Visual:** “Crescent shape from the library ... red across its top.” Then the newly grouped crescent, with “only a sliver of red at the top.”

**Why:** The tool tests downward-facing surfaces against a selected angle. It is not a simulation of every unsupported extrusion. More importantly, a solid crescent and a crescent-shaped hole have opposite material sides along the same outline. Highlighting the standalone punch does not demonstrate the overhangs around the resulting hole. A normal upward-facing top is not an overhang. The actual punched wall, in its printing orientation, is the relevant comparison.

**Replacement:** “Turn on Show overhangs, then try each moon as a hole in a test wall. Red marks faces beyond the chosen angle, where printing may need extra care.”

**Visual correction:** Punch each candidate through identical upright test walls, hide the cutters, and compare the walls at the same threshold. Label it “45° from vertical” if that is the setting used. The code's convention is 0° for a vertical wall and 90° for a downward horizontal underside. Keep material, wall thickness, orientation and threshold fixed.

**Sources:** [Layerling overhang implementation](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/overhang.ts) (source code); [Finding overhangs](https://layerling.com/guide/printing.html#finding-overhangs) (developer documentation).

### M3. A short curved opening is not guaranteed to print without supports

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer printing documentation.**

**Script, MOONS THAT PRINT CLEAN:** “A short arch like that prints without supports, the same way a small round hole does.”

**Why:** Neither an arch nor a small horizontal round hole is automatically support-free. Success depends on the actual toolpaths, span, layer height, extrusion width, cooling, filament and printer. Prusa's bridging guidance explicitly ties results to short spans and cooling. A red patch is not a measured bridge span, and less red does not establish a clean print. This is stronger than the later first-person claim about one completed print.

**Replacement:** “That short curved opening is a good candidate for printing without supports. I'll test it with this filament and check how the top comes out.”

**Visual correction:** Show a printed test or the real final opening before asserting success. If that evidence exists, the stronger, specific wording “These moons printed cleanly on my setup without supports” is acceptable. Do not use a CAD screenshot or slicer estimate as proof of surface quality.

**Source:** [Prusa, Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802) (manufacturer documentation).

### S1. Specify the USB supply instead of saying “any” charger

**Grade: SHOULD FIX. Labels: OBSERVED FACT and CALCULATION. Evidence: manufacturer product documentation.**

**Script, ASSEMBLY AND REVEAL:** “Then plug it into any USB phone charger.”

**Why:** Bambu specifies a 5 V USB supply. At the stated 3 W, nominal required current is 3 ÷ 5 = 0.6 A. The charger must also have a compatible connection. The manufacturer specifies indoor use at room temperature and protection from splashes and immersion; those are useful, confirmed limits for a general-audience lamp build.

**Replacement:** “Use a compatible five-volt USB supply rated for at least point six amps. Keep the lamp indoors and dry.”

**Visual correction:** Show the supply's 5 V output rating and the actual connector. A 5 V, 1 A supply meets the nominal current requirement; its rating does not force one amp through the lamp.

**Source:** [Bambu Lab EU, LED Lamp Kit collection](https://bambulab-eu.myshopify.com/products/led-lamp-kit-001) (manufacturer documentation). The current regional store URL could not be fetched; the accessible Bambu storefront page was used.

### S2. Explain the tightest fit, not just the opening's approximate diameter

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: developer geometry source code.**

**Script, THE SHADE SEAT:** “The shade wall will be two millimeters thick, so the inside of the shade is about seventy eight across the points ... seventy six point six. That leaves a few tenths of a millimeter of room.”

**Visual:** “shade wall 2 mm, starting gap of a few tenths.”

**Why:** “About seventy eight” is a fair rounding, but subtracting two wall thicknesses from an across-points dimension is not the exact polygon calculation. Layerling insets the octagon's sides. The bottom opening is approximately 77.67 mm across points, giving 0.49 mm per side at the flats around a 76.6 mm seat. The shade also tapers over the seat's 6 mm height: the tightest nominal gap there is only about 0.18 mm per side. That is the relevant fit limitation. These are ideal geometric clearances, not predicted printed tolerances.

**Replacement:** “The opening is about seventy seven point seven across the points. I'm making the seat seventy six point six. The taper leaves about two tenths per side at the seat's top, so test the fit first.”

**Visual correction:** Label “Seat: 76.6 mm across points” and “Minimum nominal gap: about 0.18 mm per side at seat top.” Keep the existing advice to print a fit test. Show a section or a short, full-height seat test rather than a gap measured only at the bottom opening.

**Sources:** [Layerling polygon insetting, `insetSection`](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/loftGeometry.ts#L602) (source code); [Polygon footprint conventions](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/regularPolygonFootprint.ts) (source code). Arithmetic appears in section 4.

### S3. The crescent comparison needs exact geometry and a defined four-millimeter measurement

**Grade: SHOULD FIX. Labels: OBSERVED FACT and INTERPRETATION. Evidence: source code; the claimed trial result is UNVERIFIABLE.**

**Script, MOONS THAT PRINT CLEAN:** “The built-in crescent has a flat stretch right across the top”; “no matter how I tilted it, the red didn't go away”; “Slide it to the right and a little up”; “That small tilt ... keeps the flat part ... down to about four millimeters.”

**Why:** The inspected Crescent implementation constructs two curved boundaries, with optional tip rounding and polygonal approximation. It does not establish a fixed straight top across every crescent. Two intersecting circular outlines also produce curved edges, not a literal four-millimeter flat. “Nearly horizontal section” may describe what the creator saw, but it needs the actual orientation and model. The narration and visuals omit the bite's center offsets, the moon's initial height and the pattern's horizontal placement. Two circle diameters alone do not determine the crescent or its unsupported span. “About twenty one and a half” versus the visual's 21.6 mm is harmless rounding, not a separate error.

**Replacement for the comparison:** “The library crescent left a shallow section at the top of my test hole. Tilting it didn't remove the warning in the versions I tried.”

**Replacement for the four-millimeter claim:** “Offset the larger circle using the measurements on screen. This leaves a shorter, nearly horizontal section at the top of the hole.”

**Visual correction:** Supply measured horizontal and vertical center offsets, both cylinders' orientations and sufficient overlap, the first moon's height, and the columns' placement relative to the face center. If retaining “four millimeters,” dimension the actual span and state whether it is horizontal width or arc length. An area in mm² or cm² is not an edge length. Keep the pattern inside the tapered faces and clear of both rims. Do not invent missing dimensions for the final video.

**Source:** [Layerling Crescent geometry](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/crescentGeometry.ts#L80) (source code). No public source or supplied model verifies this project's tilt trials or four-millimeter result.

### S4. Separate observed Loft failures from an unproved explanation

**Grade: SHOULD FIX. Labels: HYPOTHESIS and INTERPRETATION. Evidence: developer documentation and source code; personal failures are UNVERIFIABLE.**

**Script, WHERE LOFT HIT ITS LIMITS:** “When I set the box to match that, the loft stopped working with the other tools. An octagon fits a square box, so it was happy.” Also the polygon-to-circle gaps and failed twisted cuts.

**Why:** The box-sizing distinction is valid for the stated orientations. It does not establish that a nonsquare box caused the failed cuts, or that an octagon inherently avoids them. Current documentation describes hollow, mixed-outline and twisted lofts as supported features. It cannot disprove a failure in an earlier build, but a release number, exact dimensions and reproducible operations are needed to verify that history. An unrelated imported-mesh issue is not evidence for these three claims.

**Replacement:** “My hexagonal version failed when I tried cutting it. I couldn't pin down the cause. The octagonal version worked in this build. My hollow round-top and twisted versions failed too, so I simplified the design.”

**Visual correction:** Show the tested release or commit, each actual error and its matching geometry. Retain “in my tests,” which already limits the claim appropriately. Present the Vase suggestion as an alternative workflow, as the script does, rather than a verified cure for a diagnosed bug.

**Sources:** [Layerling Loft documentation](https://layerling.com/guide/threads-and-mechanics.html#loft) (developer documentation); [Polygon sizing implementation](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/regularPolygonFootprint.ts) (source code); [Vase capability in project README](https://github.com/henmedia/layerling/blob/main/README.md) (developer documentation). No forum report is treated as confirmation of these particular failures.

### S5. Print check is a screening tool, not proof of an error-free print

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: developer documentation.**

**Script, PUNCH:** “It looks for thin walls, floating parts and broken surfaces ... All that's left is a little red at the top of each moon.”

**Visual:** “Print check panel: no broken surfaces, small overhangs at the moon tops.”

**Why:** The feature exists, but the documented surface category is “Open mesh,” not a general guarantee against all broken CAD surfaces. Its checks have thresholds and exclusions. The claimed result for this shade is **UNVERIFIABLE** without the model and actual panel. Check the separate part in its intended print position, with cutters hidden and the intended object selected; the assembled shade is elevated 30 mm, whereas the printed shade starts on the bed.

**Replacement:** “Run Print check to flag thin walls, floating parts, open meshes and overhangs. Then check the exported shade in your slicer before printing.”

**Visual correction:** Show the real result with the nozzle and overhang settings used. Use the panel's actual category names. Do not draw a clean result from the narration alone.

**Source:** [Layerling, Checking the print](https://layerling.com/guide/printing.html#checking-the-print) (developer documentation).

### S6. Keep first-person print results only when the real record supports them

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: no production record supplied; UNVERIFIABLE.**

**Script, PRINTING:** “I printed them in PLA ... two walls and fifteen percent infill. No supports on either part”; “It took a bit over an hour”; “on my printer it took a bit over two hours”; “The moons printed clean”.

**Why:** These are checkable claims about an event, not consequences of the CAD dimensions. A slicer summary can establish selected settings and an estimated time, but not actual elapsed time or print quality. The planned real footage is suitable evidence if it shows the same design. There is no need to hedge these statements once that evidence exists.

**Replacement if only slicer evidence exists:** “I'm using PLA, point two millimeter layers, two wall loops and fifteen percent infill, with supports off. The slicer estimates just over an hour for the base and just over two for the shade. The finished print will show how cleanly the moons come out.”

Use those estimated durations only if the actual slicer summary agrees. If print records support the existing past-tense wording, keep it and show the finished hole tops. Do not replace a failed print's close-up with a CAD rendering.

**Sources:** No source can verify this particular print without its project and record. [Layerling printing guide](https://layerling.com/guide/printing.html) (developer documentation) distinguishes design checks from slicer outputs; [Prusa bridging guidance](https://help.prusa3d.com/article/poor-bridging_1802) (manufacturer documentation) supports the need to assess the printed result.

### O1. “Smooth” is not the defining property of Hull

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: developer documentation.**

**Script, HULL THE CABLE SLIT:** “Hull wraps everything you select in one smooth shape, as if you'd shrink-wrapped it.”

**Why:** Hull makes a convex envelope. It can contain straight edges, sharp corners and visible facets. The two-cylinder slot example is valid; only the general explanation is loose. The outro's “smooth joins” can likewise become “rounded slots.”

**Replacement:** “Hull wraps the selected shapes in the smallest outer shape without dents, a bit like stretching a rubber band around them.”

**Visual:** The existing slot illustration works; no correction to the hole-only Hull behavior is needed.

**Source:** [Layerling solids and holes guide](https://layerling.com/guide/solids-and-holes.html) (developer documentation).

### O2. Match recreated UI labels to the recorded release

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: English interface source code.**

**Script/visuals, LOFT THE BASE and LOFT THE SHADE:** “Circle”; “Wall 2”; “Smooth transition”.

**Why:** These are understandable spoken abbreviations. The inspected interface labels are “Circle / ellipse,” “Wall Thickness (0 = solid)” and “Smooth transition (%).” Width and length are separate inputs. Recreated panels should not imply that a single size field sets both polygon dimensions. The Cut out and Punch field names in the script match the inspected source.

**Replacement where the menu is being read:** “Choose Circle slash ellipse, and set both dimensions to one hundred and ten.” For the shade: “Set Wall Thickness to two millimeters.”

**Visual correction:** Use the actual labels in the captured release, and show both polygon dimensions: 82 × 82 at the bottom and 66 × 66 at the top. An explanatory callout can still say “Wall: 2 mm.”

**Source:** [Layerling English UI strings](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/messages.en.ts) (source code).

## 3. Claims that check out

These are verified principles or documented features, not certification of the unseen model or footage. Design choices such as “looks like a hockey puck” and “a soft flare” are subjective, not factual errors.

| Claim or section | Label and evidence | Result and source |
|---|---|---|
| Layerling is free and browser-based | OBSERVED FACT; developer documentation | Supported by [Layerling's official site](https://layerling.com/). The four featured operations exist; using Group and Pattern as supporting operations does not contradict that framing. |
| Lamp kit: 5 V, 3 W, 1.5 m cable; conflicting listed sizes | OBSERVED FACT; manufacturer documentation | [EU listing](https://bambulab-eu.myshopify.com/products/led-lamp-kit-001) gives 59 × 8 mm; [global listing](https://bambu-lab-global.myshopify.com/products/led-lamp-kit-001) gives 59 × 18 mm. Measuring the actual unit is sensible. Neither verifies the creator's 59.5 × 8.3 mm measurement. |
| Adhesive mounting is available | OBSERVED FACT; manufacturer documentation | The [EU listing](https://bambulab-eu.myshopify.com/products/led-lamp-kit-001) includes double-sided tape and screws. Avoiding screw alignment when choosing tape is valid; the script need not claim the product lacks screw mounting. |
| Loft connects lower and upper outlines; smoothing endpoints; hollow Loft open at both ends | OBSERVED FACT; developer documentation | The [Loft guide](https://layerling.com/guide/threads-and-mechanics.html#loft) supports the 0% straight and 100% vertical-ended curved transition description and the open tube. A 60% setting is a design choice. |
| Group joins solids and subtracts holes; Cut out retains the part and allows clearance all around | OBSERVED FACT; developer documentation | Supported by [Solids and holes](https://layerling.com/guide/solids-and-holes.html). The selected Part/Body fields, rather than selection order alone, determine the Cut out roles. |
| Two equal upright cylinder holes can form a rounded slot using Hull; an all-hole Hull stays a hole | OBSERVED FACT; developer documentation | Explicitly supported by [the Hull description](https://layerling.com/guide/solids-and-holes.html). Equal heights and adequate intersection with the base are needed. |
| Pattern can repeat vertically; seven plus six gives thirteen | OBSERVED FACT and CALCULATION; developer documentation | [Pattern documentation](https://layerling.com/guide/select-and-arrange.html#patterns-row-and-circle) supports spacing along height and a count including the original. The arithmetic is correct. |
| Punch projects a silhouette through the target; no contact is needed; the punch stays | OBSERVED FACT; source code/UI specification | [English Punch strings](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/messages.en.ts#L1353) confirm the behavior and X left/right, Y front/back, Z up. |
| Octagon rotations and four opposed-face punches can cover eight faces | CALCULATION; geometry supported by source code | Correct for centered, correctly positioned patterns and the described octagon. The 45° turn preserves seat alignment. See calculations and [polygon footprint source](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/regularPolygonFootprint.ts). |
| White/pale filament can transmit light; a test is useful | OBSERVED FACT; manufacturer-authored practical article, weaker than a measured material study | [Prusa's lithophane article](https://blog.prusa3d.com/from-2d-to-3d-how-to-turn-a-picture-or-a-photo-into-a-3d-model_8882/) supports color and filament dependence. The existing caveat is adequate; this exact 2 mm shade still needs a lighting test. |
| PLA softening warning and Fahrenheit-first order | OBSERVED FACT and CALCULATION; manufacturer documentation | Approximately 140°F (60°C) is consistent with [Prusa's PLA guidance](https://help.prusa3d.com/article/pla_2062). The script already gives Fahrenheit first; conversion is exact. |

## 4. Calculations rechecked

All entries below are **CALCULATION**, using narration/visual dimensions as inputs. They are ideal geometry, not measurements of a generated or printed part. Polygon sizing and insetting are supported by the [inspected Loft implementation](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/loftGeometry.ts) and [footprint implementation](https://github.com/henmedia/layerling/blob/36eec9bfe9f81a2dd979f1741f6a00683707e5ae/apps/web/src/lib/regularPolygonFootprint.ts).

### Heights, pocket and adhesive allowance

- Loft: 24 mm high. Ledge: 24 + 6 = **30 mm** top elevation. Seat: 30 + 6 = **36 mm** top elevation.
- Shade bottom: **30 mm**, matching the ledge. Shade top: 30 + 140 = **170 mm** assembled height. It overlaps the seat over the first 6 mm, so adding 36 + 140 would be wrong.
- Stand-in bottom: 36 − 9 = **27 mm**. A 0.4 mm outward clearance lowers the pocket floor to 27 − 0.4 = **26.6 mm**.
- Pocket diameter: 59.5 + 2 × 0.4 = **60.3 mm**. Depth from rim: 36 − 26.6 = **9.4 mm**, not 9.8 mm: the offset above the open rim does not deepen the material there.
- Adhesive allowance implied by the narration: 9 − 8.3 = **0.7 mm**. If the actual compressed pad is 0.7 mm, the installed top is 26.6 + 8.3 + 0.7 = **35.6 mm**, or **0.4 mm below the rim**. With pad thickness `p`, recess is **1.1 − p mm**. The claimed recess therefore needs the real combined thickness, not just the puck measurement.

### Octagonal opening and tapered seat clearance

Assumptions: regular, concentric, aligned octagons; default corner-forward orientation before rotating; both bottom dimensions 82 mm; both top dimensions 66 mm; 2 mm wall at both ends; straight shade taper.

Let `c = cos(22.5°) = 0.9238795325`. For an octagon, across-flats size equals across-points size × `c`.

- Outer bottom across flats: 82 × c = **75.7581 mm**.
- Inner bottom across flats: 75.7581 − 2 × 2 = **71.7581 mm**.
- Inner bottom across points: 71.7581 ÷ c = **77.6704 mm**, also 82 − 4 ÷ c. The shortcut 82 − 4 = 78 is only approximate.
- Seat across flats: 76.6 × c = **70.7692 mm**.
- Bottom gap per side at the flats: (71.7581 − 70.7692) ÷ 2 = **0.4945 mm**.
- Across-points taper over the seat: (82 − 66) × 6 ÷ 140 = **0.6857 mm**.
- Inner across points at seat top: 77.6704 − 0.6857 = **76.9847 mm**.
- Gap per side at seat top: (76.9847 − 76.6) × c ÷ 2 = **0.1777 mm**.
- Total diametric gap and per-side clearance must not be interchanged. At the top these are about **0.3554 mm across flats in total**, or **0.1777 mm per side**.
- Shade slope at a face: arctan[((82 − 66) ÷ 2 × c) ÷ 140] = **3.022° from vertical**. That is a gentle taper; it does not prove that the hole tops will print cleanly.

### Rotation and polygon proportions

- Octagon vertex spacing: 360° ÷ 8 = **45°**. Half a step: 45° ÷ 2 = **22.5°**, converting a corner-forward orientation to a flat-forward orientation.
- With only one part turned 22.5°, seat points span **76.6 mm** against the shade's **71.7581 mm** inner flat-to-flat opening. Nominal interference is (76.6 − 71.7581) ÷ 2 = **2.4209 mm per side** in that direction. The warning that it will not fit is correct under these assumptions.
- Turning the shade a further 45° while punching advances by one full octagon step. It **does not** create the 22.5° fit mismatch described earlier.
- For the stated axis-aligned regular hexagon, short bounding dimension ÷ long bounding dimension = cos(30°) = √3 ÷ 2 = **0.8660254**. The corresponding octagon's axis-aligned bounding dimensions are equal. Those proportions alone say nothing about why a Boolean operation failed.

### Moon pattern and cable slot

- Moon count per face: 7 + (7 − 1) = **13**.
- Opposed faces per punch: **2**. Two perpendicular punches give **4** faces; two more after a 45° shade rotation give **8**, provided each pattern stays inside its intended face pair.
- Total expected openings: 13 × 8 = **104**. This is a design count, not a count inspected on a model.
- Seven centers at 17 mm spacing span (7 − 1) × 17 = **102 mm**. The stagger is 17 ÷ 2 = **8.5 mm**, as stated.
- A crescent cut from a 12 mm disc remains within that disc. A seven-moon column therefore spans at most 102 + 12 = **114 mm** vertically. A 140 mm shade leaves at least **26 mm total** for margins if that envelope is placed within it. The unstated starting height determines their distribution.
- For two equal, parallel 5 mm cylinders with center spacing `s`, the Hull slot is **5 mm wide** and **s + 5 mm long**. No center spacing is supplied, so slot length and complete exit through the base cannot be numerically checked.
- The “about 4 mm” top section cannot be independently calculated from diameters 12 and 21.6 mm alone. Center offsets, orientation and the definition of the measured section are missing.

### Electrical, temperature and print settings

- Current from the stated rating: 3 W ÷ 5 V = **0.6 A** nominal.
- 1.5 m × 1,000 = **1,500 mm** of cable; narration and product specification agree.
- Fahrenheit conversion: (140 − 32) × 5 ÷ 9 = **60°C**. Reverse: 60 × 9 ÷ 5 + 32 = **140°F**. Display as **140°F (60°C)**.
- Bambu's cited PLA heat-deflection value: 57 × 9 ÷ 5 + 32 = **134.6°F (57°C)**. This is a test result under load, not the lamp's measured operating temperature.
- At a hypothetical constant 0.2 mm layer height, 140 ÷ 0.2 = **700 layers** for the shade; 36 ÷ 0.2 = **180 layers** for the base. A different first layer or adaptive layers changes those counts. Neither count establishes an elapsed print time.
- “Two walls” is a slicer wall-loop setting, not the same quantity as a 2 mm CAD wall. Extrusion width and slicing decisions are needed to calculate the paths inside that wall. Fifteen percent infill is a selected setting, not a demonstrated overall solid-volume fraction for either part.
- The “bit over an hour,” “bit over two hours” and “about a minute” durations are reports requiring records, not calculations recoverable from the provided dimensions. Chapter timestamps are explicitly estimates; they must be matched to the final edit.

## 5. What cannot be verified without a real demonstration

Every entry here is **UNVERIFIABLE** from the supplied material. The labels distinguish a proposed observation from an inference; they do not turn missing evidence into an observed fact.

| Claim | Label and evidence needed |
|---|---|
| The creator designed this particular lamp using the demonstrated sequence | INTERPRETATION; provide the project and a screen recording. Documentation confirms the tools, not this design history. |
| Puck measures 59.5 × 8.3 mm; pad is already attached; side cable, inline button and USB connector match the described unit | INTERPRETATION; show the actual kit and caliper readings, including whether thickness includes tape. Manufacturer listings support the product category but not these unit-specific details. |
| A USB plug passed through the earlier opening but its button box would not | INTERPRETATION; show that earlier opening and measure or demonstrate both components. No opening or button-box dimensions were supplied. |
| The 5 mm slit accepts the cable, clears its bend, keeps the button outside and lets the assembled lamp sit flat | INTERPRETATION; test the actual cable and shade together. Show that neither the shade seat nor the tabletop pinches the insulation. An open CAD path establishes access, not actual cable fit. |
| The shade drops onto and lifts off the seat without sliding off | INTERPRETATION; a printed fit test must include the complete 6 mm engagement and taper. A generic pin-and-hole test helps calibrate clearance but does not directly measure this joint. |
| The puck is recessed as intended and the adhesive holds | INTERPRETATION; measure combined puck/pad thickness and show the installed part. The 0.7 mm pad allowance is inferred, not measured. |
| The built-in Crescent trials retain warnings; the custom moon leaves a four-millimeter difficult section | HYPOTHESIS until reproduced; compare actual punched walls, at identical settings, with exact dimensions and recorded orientations. A red surface-area readout alone cannot measure the unsupported edge span. |
| All eight faces receive thirteen intact moons, with sufficient material between holes and rims | INTERPRETATION; inspect the saved model or exported mesh and the actual print. Pattern count is mathematically consistent, but positions and Boolean results are missing. |
| Print check shows only small moon-top overhangs and no relevant defects | INTERPRETATION; show the real panel with the correct object and print orientation. A passed check is not equivalent to a successful slice or print. |
| The three Loft failures and successful workaround occurred in the version used | HYPOTHESIS as to cause; retain project files, version information and exact operations. Error footage establishes the occurrence, but not necessarily the cause. |
| PLA, profile, wall loops, infill, support settings, actual print times and clean moon tops | INTERPRETATION; inspect the slicer project, printer record and finished print. A time-lapse without timing information is not a clock, and a slicer estimate is not elapsed time. |
| Open top washes light onto the ceiling; pale walls glow; the moons produce the shown wall effect | HYPOTHESIS for this build; show real lights-off footage with the actual LED, filament, wall distance and exposure. The script wisely promises no specific sharp projected moon pattern; do not add one in graphics. |
| “Warm, not hot” in the assembled lamp | HYPOTHESIS; measure relevant contact temperatures with the finished shade installed, record ambient conditions and wait for readings to stabilize. A hand check cannot supply a temperature or validate a PLA service limit. |
| Assembly takes about a minute; prior lids/plant-pot videos and description links are available | INTERPRETATION; time the real assembly, and check the actual published videos and description. No URLs for those channel-specific claims were supplied. |

No additional unsupported warnings or broad material substitutions are needed. The confirmed missing details with practical consequences are the electrical supply requirement, actual assembled temperature, minimum tapered fit clearance, and repeatable moon placement already covered above.
