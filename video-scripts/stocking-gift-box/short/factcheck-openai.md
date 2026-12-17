# Fact-check: A Christmas Stocking Gift Box

## 1. Overall verdict

The core Layerling workflow and named controls are supported by official documentation, but the script needs a small food-contact safety correction. The white cuff needs a reproducible printing method, and the specific claims about snapping shut, hanging, and holding a gift card remain unverified. The size wording is acceptable rounding, with an optional adjustment to match the graphic exactly.

Reviewed on December 17, 2026. Setup metadata was excluded; the Build note was treated only as an unverified design specification. The folder contains no referenced SVG or LYL samples, photographs, or demonstration footage. This review used web searches and primary documentation; no slicer, CAD model, printer, or physical experiment was run. No forum/issue reports, studies, or source code were used as evidence.

**Finding totals: 1 MUST FIX, 4 SHOULD FIX, 1 OPTIONAL.**

## 2. Findings, ordered by severity

### 1. Specify wrapped candy

**Script:** “Fill it with candy or a gift card, and it's a present on its own.” Visual: “Box opened, candy inside”.

**Grade: MUST FIX. Labels: OBSERVED FACT and INTERPRETATION. Evidence: manufacturer documentation.**

**Why:** Prusa's food-contact guidance identifies uncertainty about filament pigments and additives, as well as cleaning concerns. Nothing supplied establishes that this particular printed box is suitable for direct food contact. The line and unspecified candy visual could encourage placing unwrapped sweets against the print. This does not establish that every printed container is unsafe; specifying intact wrappers resolves this project's ambiguity without a lengthy disclaimer.

**Replacement:** “Fill it with wrapped candy or a gift card, and it's a present on its own.” Apply finding 5's alternative if card fit remains untested.

**Visual replacement:** Show individually wrapped candy with intact wrappers.

**Source:** [Prusa, Food safe FDM printing, Materials and Application](https://help.prusa3d.com/article/food-safe-fdm-printing_112313).

### 2. Show how the white cuff becomes a printable part

**Script:** “Then the cuff. Import just the cuff's outline, make it two millimeters thick, and sit it on top of the lid in white.” Visual: “Cuff outline imported, 2 mm, colored white, placed on the lid.”

**Grade: SHOULD FIX. Labels: OBSERVED FACT and INTERPRETATION. Evidence: official software and manufacturer documentation.**

**Why:** Layerling documents that a generated lid is placed upside down for printing. Its upward-facing side is therefore not the finished exterior face. Placing the cuff requires identifying the exterior, rather than simply placing it above the newly generated lid.

Layerling supports exporting colored parts to 3MF and assigning their filaments in a slicer. A white CAD preview alone does not demonstrate the physical color workflow. Prusa documents layer-based filament changes, but a single swap affects subsequent extrusion generally, not one selected cuff region. If red geometry is still printing at those heights, it changes too.

**INTERPRETATION:** A raised cuff covering only part of the exterior also changes the lid's bed contact when printed exterior-down. A multicolor printer does not resolve that geometry by itself. The supplied visual does not show a suitable orientation, supports, or separate assembly. This is an incomplete production step, not proof the design cannot be printed.

**Replacement:** “Then the cuff. Import its outline and make it two millimeters thick. Print it separately in white, then glue it onto the lid's outside.”

**Visual replacement:** Show the separate cuff print and attachment to the exterior face. Alternatively, retain the original narration and show a verified combined print setup with white filament assigned to the cuff, plus the actual orientation and supports where needed.

**Sources:** [Layerling, A lid for an open body](https://layerling.com/guide/edges-and-hollowing.html); [Layerling, Exporting](https://layerling.com/guide/files-and-saving.html); [Prusa, Color change](https://help.prusa3d.com/article/color-change_1687); [Prusa, Modeling with 3D printing in mind, Overhangs and Splitting](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 3. Separate the documented snap feature from this print's unverified fit

**Script:** “the lid clicks shut”; “For the lid, pick Push in and tick Click bumps. The lid's lip follows the stocking's outline, heel and toe included, and it snaps into place.” Opening and closing visuals repeat the physical result.

**Grade: SHOULD FIX. Labels: OBSERVED FACT and INTERPRETATION. Evidence: official software and manufacturer documentation. Status of this specimen: UNVERIFIABLE.**

**Why:** The contour-following lid and click-bump mechanism are documented. Prusa explains that fit depends on geometry, calibration, material, and settings, and requires test prints. A CAD preview of a lid dropping into position demonstrates intended placement, not friction, elastic deflection, an audible click, or reliable retention.

Keep the direct wording if actual footage demonstrates it. Otherwise, describe the design intent once; no hedge is needed on every supported software step.

**Replacement, opening:** “This little gift box is shaped like a Christmas stocking, with a lid designed to click shut.”

**Replacement, lid section:** “For the lid, pick Push in and tick Click bumps. Its lip follows the stocking's outline, heel and toe included. Test the printed fit.”

**Visual replacement:** Show the printed lid closing and reopening, or label the movement “CAD PREVIEW”. Do not present an animated closure or added click sound as a physical test.

**Sources:** [Layerling, A lid for an open body](https://layerling.com/guide/edges-and-hollowing.html); [Prusa, Modeling with 3D printing in mind, Tolerances and Iterations](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 4. Show the loop's attachment and test the loaded box

**Script:** “Add a small ring with a hole for a ribbon, and it hangs on the tree.” Visual: “Ring 18 mm with a 7 mm hole added at the top. Finished box hanging on a ribbon.”

**Grade: SHOULD FIX. Labels: OBSERVED FACT and INTERPRETATION. Evidence: official software and manufacturer documentation. Status of load-bearing performance: UNVERIFIABLE.**

**Why:** Layerling can join contacting solids through Group. Merely placing a ring nearby does not establish a physical connection. The script does not identify whether the loop attaches to the body, lid, or cuff, or show the connecting geometry. Prusa also documents that print orientation affects mechanical strength.

**INTERPRETATION:** If the loop attaches to the removable lid, the closure must retain the loaded body. If it attaches to a separately glued cuff, that bond also carries the load. An empty hanging shot cannot establish performance after filling the box. This is not evidence that the proposed ring is too weak; dimensions alone cannot establish its strength.

**Replacement:** “Join a small ribbon loop to the box body, then test it hanging with your gift inside.”

**Visual replacement:** Show an overlapping, joined connection to the body, clear of the lid. Label “18 mm outer diameter / 7 mm hole diameter”. Show the completed box hanging with the intended contents.

**Sources:** [Layerling, Solids and holes, Grouping](https://layerling.com/guide/solids-and-holes.html); [Prusa, Modeling with 3D printing in mind, Orientation on the print bed](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135); [Layerling, Shape properties](https://layerling.com/guide/shapes.html). None verifies this particular loop's load capacity.

### 5. Verify gift-card fit inside the actual stocking

**Script:** “Fill it with candy or a gift card”. The visual shows only candy.

**Grade: SHOULD FIX. Labels: OBSERVED FACT and INTERPRETATION. Evidence: manufacturer specifications. Status of card fit: UNVERIFIABLE.**

**Why:** Kaway specifies its CR80 gift cards as 85.60 × 53.98 mm. That is a useful test size, not a claim that every gift card has those dimensions. The stocking's overall bounding dimensions do not establish an uninterrupted rectangular space inside its shaft, heel, and toe. The actual outline, inward walls, and lid intrusion matter. A candy shot does not verify card fit.

**Replacement if untested, also incorporating finding 1:** “Fill it with wrapped candy or a small gift, and it's a present on its own.”

**Visual replacement if retaining “gift card”:** Insert the intended card, close the lid fully, and reopen it. Show a bare card if that is what was tested, rather than implying its retail carrier fits too.

**Source:** [Kaway Group, Gift cards, Specifications](https://www.kawaygroup.com/product/gift-card-manufacturer). This source establishes an example card size, not the box's capacity.

### 6. Optionally align the spoken length with the graphic

**Script:** “Mine is about a hundred and fifteen by a hundred and seventy millimeters.” Visual: “115 x 172 mm”. Build note: “114.8 x 172 mm outline”.

**Grade: OPTIONAL. Label: CALCULATION. Evidence: supplied script, independently rechecked arithmetic.**

**Why:** The 2 mm difference is about 1.16% of 172 mm. “About” makes 170 mm reasonable spoken rounding, so this is not a factual error. Matching the graphic removes a minor distraction. Rounding 114.8 mm to 115 mm is also appropriate.

**Replacement:** “Mine is about a hundred and fifteen by a hundred and seventy-two millimeters.”

**Visual replacement:** Keep “115 × 172 mm”, preferably identified as the outline size rather than overall assembled size including the loop.

**Source URLs:** None needed for comparison of supplied numbers. The actual model dimensions remain unverified.

## 3. Claims that check out

These are supported capabilities or internally consistent specifications, not confirmation that the missing sample was successfully made.

| Claim or visual | Label and evidence type | Result and source |
|---|---|---|
| “Layerling, the free CAD program in your browser”; “FREE CAD” | OBSERVED FACT; official product documentation | Supported by [Layerling's site](https://layerling.com/). |
| Open a sketch and use “Import SVG” | OBSERVED FACT; official documentation | The sketch editor imports SVG outlines; a closed outline can become a solid. [Sketches](https://layerling.com/guide/sketches.html). |
| Put a picture under the sketch and trace it | OBSERVED FACT; official documentation | “Add Image” provides a reference image for tracing. [Sketches, A picture as template](https://layerling.com/guide/sketches.html). |
| Extrude the outline to 40 mm; make the cuff 2 mm thick | OBSERVED FACT; official documentation, with INTERPRETATION of script consistency | Extrusion and numeric dimensions are supported. The narration and visuals agree on both values. [Sketches](https://layerling.com/guide/sketches.html); [Shape dimensions](https://layerling.com/guide/shapes.html). Actual geometry is unverified. |
| “Hollow”, “Wall thickness”, 2 mm walls, top open | OBSERVED FACT; official documentation | Those controls and top opening are documented; narration and visual agree. [Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html). |
| “Push in”, “Click bumps”, lip following the outline | OBSERVED FACT; official documentation | Names and intended geometry are correct. Physical fit is finding 3. [Lid documentation](https://layerling.com/guide/edges-and-hollowing.html). |
| A ring with specified outer and hole diameters | OBSERVED FACT; official documentation | Ring diameter controls exist. The proposed 18 mm and 7 mm values are geometrically consistent. [Shape properties](https://layerling.com/guide/shapes.html). |
| “It's a present on its own”; “little”; “STOCKING GIFT BOX” | INTERPRETATION; editorial description | These are subjective framing or a design label, not measurable performance claims. No external citation is necessary. The actual stocking silhouette still needs visual confirmation. |

No temperature claims appear, so Fahrenheit-first formatting requires no correction. There are no angle claims, comparative statistics, or unsupported “always”, “never”, “most”, or “usually” assertions. No additional general safety warnings are warranted by the supplied narration.

## 4. Calculations rechecked

The script contains dimensions rather than explicit calculations. The following checks were independently evaluated; they do not measure an actual model.

| Check | Label and arithmetic | Conclusion |
|---|---|---|
| Width rounding | CALCULATION: 115 − 114.8 = 0.2 mm; 0.2 ÷ 114.8 × 100 ≈ 0.174% | Reasonable rounding from the Build note. |
| Spoken versus displayed length | CALCULATION: 172 − 170 = 2 mm; 2 ÷ 172 × 100 ≈ 1.163% | Reasonable approximation, optionally aligned under finding 6. |
| Ring material around its hole | CALCULATION: (18 − 7) ÷ 2 = 5.5 mm | Radial width, assuming concentric circular diameters. This is not the ring's vertical thickness or a strength rating. |
| Conditional open-box depth | CALCULATION: 40 − 2 = 38 mm | Only if the floor is 2 mm thick and flat, before accounting for lid intrusion. Layerling has an independent floor-thickness option, so verify that setting. [Hollowing documentation](https://layerling.com/guide/edges-and-hollowing.html). |
| Tempting but insufficient card-fit comparison | CALCULATION: 114.8 − 2 × 2 = 110.8 mm; 172 − 2 × 2 = 168 mm | These would be rectangular-box inner spans under uniform inward walls. They do not establish a clear 110.8 × 168 mm rectangle inside a stocking. Comparing them with an 85.60 × 53.98 mm card cannot prove fit. [Card specifications](https://www.kawaygroup.com/product/gift-card-manufacturer). |

The 40 mm body dimension is extrusion depth relative to the sketch plane. The 172 mm outline dimension runs within that plane; these are different axes, not conflicting heights. The 2 mm cuff, 2.4 mm lid plate in the Build note, and 3 mm loop height are different components. Adding them all to 40 mm would not establish an overall dimension without their placements and orientations.

## 5. What cannot be verified without a real demonstration

All items below are **INTERPRETATION**, with status **UNVERIFIABLE** from the supplied material. Documentation establishes possibilities, not this specimen's results.

- **Actual geometry:** The referenced SVG and LYL files were absent. A live CAD inspection or those files could establish the silhouette, dimensions, cuff alignment, ring connection, wall/floor settings, and generated lip. A physical print is not necessary just to verify these digital facts.
- **Closure:** Print the intended body and lid, close and reopen them, and show their retention. A single successful closure supports that specimen's operation, not durability or all printers. An animation cannot measure snap force or demonstrate a physical click.
- **White cuff:** Show the final slicing and filament assignments, or the separate cuff print and attachment. A CAD color swatch cannot prove the printed result. Verify that the chosen orientation produces the exterior decoration and a usable lid.
- **Gift-card fit:** Use the intended card and fully close the lid. Exact CAD containment could first establish nominal clearance, but physical insertion checks the manufactured result.
- **Hanging:** Test the assembled box with the intended gift and ribbon. An empty or briefly suspended sample does not establish long-term strength or a safe maximum load. No numerical load rating can be inferred from the supplied dimensions.
- **Food contact:** Neither a candy shot nor successful printing establishes food-contact suitability. Specific material and process evidence would be needed for that claim; intact candy wrappers avoid making it.

The proposed opening/closing and hanging shots can supply useful evidence if they show the real printed assembly. No release-wide demand for extra hedging is needed after those particular results are demonstrated.
