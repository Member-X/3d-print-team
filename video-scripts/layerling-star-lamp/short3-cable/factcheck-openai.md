# Fact-check: Hide the Cable Under a 3D Printed Lamp

## 1. Overall verdict

The Short's nominal dimensions and three-feature design agree with the supplied companion, and Layerling's documentation supports the Hull explanation. Fix the opening's mistaken link between a side exit and rocking, and make the cutting step and physical demonstration clearer. The personal measurements and successful assembly remain UNVERIFIABLE from the supplied text alone, although their arithmetic is consistent.

Reviewed on November 24, 2026. Scope: all Short narration and visual directions; companion.md only for coverage and consistency. Setup headers were not treated as evidence of measurements or successful tests. No CAD files, assembly photographs, HULL clips, finished video, or physical parts were supplied; no slicer, printer, or experiment was run. Findings: **1 MUST FIX, 2 SHOULD FIX, 2 OPTIONAL**.

## 2. Findings ordered by severity

### 1. The opening identifies the wrong cause of rocking

**Quote:** “A lamp with the cable hanging out the side rocks on the table.”

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer assembly documentation, plus comparison with the supplied companion.**

A side exit alone does not establish rocking. IKEA's ÅRSTID assembly drawing shows a cable exiting the base sideways through a retained underside route. The relevant problem is a cable protruding below the supporting surface. The Short's solution also exits at the back edge, so “out the side” versus “underneath” is a misleading distinction. The companion correctly describes preventing the lamp from sitting on its cable.

**Replacement:** “A cable trapped under a lamp can make it rock on the table. I gave mine a hidden route with three simple features.”

**Visual adjustment:** If illustrating the problem, show a cable caught below the base, not merely a cord leaving its side. The current plug-at-hole photo does not establish rocking.

**Source:** [IKEA ÅRSTID assembly instructions, page 9, step 4](https://www.ikea.com/gb/en/assembly_instructions/arstid-table-lamp-nickel-plated-white__AA-990690-7-100.pdf). Local comparison: companion.md, “THE LIGHT” and “HULL THE CABLE CHANNEL.”

### 2. Hull makes the cutting shape; Group cuts the base

**Quote:** “In Layerling that's two small round holes and the Hull tool, which wraps them into one long slot.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official software documentation.**

The description of Hull is correct, but it omits the operation that turns that hole-shaped slot into a channel in the base. Layerling documents that holes subtract material when grouped with intersecting solids. The companion includes this step. A Short can compress the process, but its clip or narration should retain this essential operation.

**Replacement:** “In Layerling, Hull joins two round holes into a slot. Group that with the base to cut the channel.”

**Visual adjustment:** Include the Group operation in HULL2/HULL3, or add “GROUP WITH BASE” after the existing Hull pill. Position the cutter so the channel opens at the underside and reaches the back edge, as described in the companion.

**Source:** [Layerling user guide: Solids and holes, Grouping and Hull](https://layerling.com/guide/solids-and-holes.html). Local comparison: companion.md, “HULL THE CABLE CHANNEL.”

### 3. The planned visuals do not demonstrate the claimed fit and retention

**Quotes:** “...the base still sits flat”; “...the cable just presses in from underneath”; “...it clicks in past them and stays put when you pick the lamp up.”

**Visual:** “HULL4 clip zoomed on the bumps. Pill: ‘GAP 2.8 MM · CABLE 3 MM’. Then the lit lamp.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Physical outcome: UNVERIFIABLE. Evidence: manufacturer design documentation and the supplied visual plan.**

The dimensions make a retention feature plausible, but do not establish insertion force, an audible click, retention, or table clearance. Prusa explains that fit depends on geometry, calibration, settings, and material, and requires test prints. The planned CAD view and lit-lamp shot cannot demonstrate the stated lifting result. The companion reports success, but a repeated report is not independent verification.

**Replacement, if the footage confirms success:** “The gap's slightly narrower than my cable. Mine presses past the bumps and stays put when I lift the lamp.”

**Replacement if no physical result is available:** “The gap's slightly narrower than my cable. It's meant to hold it in, but the fit needs a test print.”

**Visual adjustment:** Replace part of the CAD/lit-lamp sequence with the actual cable being pressed in, the lamp resting on a flat surface, and an underside-visible lift. Keep the cable unsupported during the lift. This verifies immediate behavior on this specimen, not long-term durability or every viewer's print. Keep “the base still sits flat” only if the actual assembly supports it; otherwise use “The channel gives the cable room underneath the base.”

**Source:** [Prusa: Modeling with 3D printing in mind, Tolerances and Iterations of your design](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). Local comparison: companion.md, “HULL THE CABLE CHANNEL” and “ASSEMBLY AND REVEAL.”

### 4. Specify which distance is 2.8 mm

**Quote:** “Last, three pairs of tiny bumps along the edge, two point eight millimeters apart.”

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: supplied script and companion documentation; arithmetic.**

“Apart” could describe spacing between the three pairs along the channel. The intended measurement is the clear opening between opposing bumps within each pair. The on-screen word “GAP” and the following sentence already help, so this is a clarity improvement, not a numerical contradiction.

**Replacement:** “Last, three pairs of tiny bumps along the edges. Each pair leaves a gap of two point eight millimeters.”

**Visual adjustment:** Put the 2.8 mm dimension arrow across opposing inner faces, not between bump centers or successive pairs.

**Sources:** script.md, “THE BUMPS”; companion.md, “HULL THE CABLE CHANNEL.” No external URL is needed to establish this internal wording issue; the numerical comparison is rechecked below.

### 5. Add units to the hole and box graphics

**Visual quote:** “BOX 15.8 × 14.7”, “HOLE 17 × 16”.

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: supplied narration and visual labels.**

The numbers agree with the narration after rounding, but these two pills omit units. Other dimension pills include millimeters. Explicit units make the graphics self-contained for silent viewing.

**Replacement graphics:** “BOX 15.8 × 14.7 MM” and “HOLE 17 × 16 MM”. Narration can remain unchanged.

**Sources:** script.md, “THE HOLE”; companion.md, “HULL THE CABLE CHANNEL.” This is an internal units check, so no external URL applies.

## 3. Claims that check out

“Checks out” below distinguishes documented software behavior, correct arithmetic, and agreement between scripts. It does not certify the unseen build.

| Claim or visual | Label and result | Evidence |
|---|---|---|
| Three features: drop hole, underside channel, retaining bumps | OBSERVED FACT: these are the three features described in both scripts. “Simple” is subjective. | Supplied scripts, corresponding sections; local documentary evidence. |
| Both plug and button box must pass through the drop hole; plug first, then box | INTERPRETATION: consistent with the specified intact cable assembly and the companion's assembly sequence. Actual passage still requires verification. | companion.md, “HULL THE CABLE CHANNEL” and “ASSEMBLY AND REVEAL”; supplied documentary evidence. |
| “About sixteen by fifteen” versus “BOX 15.8 × 14.7” | CALCULATION: correct rounding to whole millimeters. | Arithmetic in section 4; stated measurements agree with companion narration. |
| Hole 17 × 16 mm; cable 3 mm; channel width 3.7 mm; three pairs; gap 2.8 mm | OBSERVED FACT: no numerical contradiction between Short narration/graphics and companion narration/graphics. | Supplied scripts. Measurement accuracy is separately UNVERIFIABLE. |
| Hull joins the two round hole shapes into a slot; “HULL: TWO HOLES → ONE SLOT” | OBSERVED FACT: supported for the described parallel, equal cylinder holes. Hull is the correct tool name, and an all-hole selection produces a hole. | [Official Layerling documentation](https://layerling.com/guide/solids-and-holes.html). |
| Channel “just a bit bigger” than the cable; gap “a little narrower” | CALCULATION: 3.7 > 3.0 and 2.8 < 3.0. These comparisons are supported without extra hedging. | Section 4. |
| Bottom-open channel running to the back; insertion from underneath | INTERPRETATION: coherent design geometry and consistent with the companion. The actual cutter placement and print are unseen. | companion.md, “HULL THE CABLE CHANNEL”; [Layerling's hole/group documentation](https://layerling.com/guide/solids-and-holes.html). |
| “Measure your own cable first” | INTERPRETATION: sound advice; measurement does not replace testing the fit. The plug and button box also need measuring when adapting the design. | [Prusa's manufacturer guidance on fit and tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). |
| “The full moon lamp build is on the channel” | OBSERVED FACT for coverage: the supplied companion includes the base, cable routing, moon shade, printing, and assembly. Publication is accepted from the user's statement, not independently checked online. | companion.md throughout; no web search for the published video was performed. |

**Other checks:** “HIDE THE CABLE” reasonably describes concealing the route through the base, not making the external power cable disappear. The moon-lamp closing image matches the companion's subject. HULL1–HULL4 are asset references, not verified footage. “Like, share and subscribe” makes no factual claim. The Short contains no temperatures or angles, so there is no Fahrenheit/Celsius ordering or angle-reference error to correct. No additional false category, product-name discrepancy, or unsupported frequency claim was found beyond the opening.

## 4. Calculations rechecked

All entries are **CALCULATION**, independently recomputed from the stated dimensions. These are nominal geometric allowances, not measured printed clearances.

| Check | Arithmetic | Meaning and limits |
|---|---|---|
| Spoken box rounding | 15.8 → 16; 14.7 → 15 | Both round correctly to the nearest whole millimeter. |
| Hole allowance across box width | 17 − 15.8 = **1.2 mm**; 1.2 ÷ 2 = **0.6 mm per side** | Assumes centered, aligned cross-sections. |
| Hole allowance across box thickness | 16 − 14.7 = **1.3 mm**; 1.3 ÷ 2 = **0.65 mm per side** | Rounded corners, entry orientation, and printed dimensions still affect passage. |
| Allowance using rounded spoken sizes | 17 − 16 = **1 mm**; 16 − 15 = **1 mm** | Consistent with the more precise allowances above; do not describe this as 1 mm on each side. |
| Plug dimension from companion | 16 − 14.3 = **1.7 mm** | Checks only that one stated span against the smaller hole dimension. A second cross-sectional dimension and shape are needed to prove fit. |
| Channel width versus cable | 3.7 − 3.0 = **0.7 mm**; 0.7 ÷ 2 = **0.35 mm per side** | Correct away from the retaining bumps, assuming a centered circular cable. |
| Channel depth from companion | 4.2 − 3.0 = **1.2 mm** | Nominal spare depth in an unobstructed channel. This alone does not prove clearance at the retaining features or at the bend. |
| Retention opening versus cable | 3.0 − 2.8 = **0.2 mm**; (0.2 ÷ 3.0) × 100 ≈ **6.7%** | The opening is 6.7% smaller than nominal cable diameter. This is not a measured cable strain or insertion force. |
| Symmetric intrusion needed at the narrowest opening | (3.7 − 2.8) ÷ 2 = **0.45 mm per side** | Geometric inference if the gap is centered. The companion's 2 mm bump width is not necessarily its inward projection. |
| Number of bumps | 3 pairs × 2 = **6 bumps** | Matches the companion's three-pair design. |

No numerical contradiction was found. Do not subtract the full bump height from channel depth and declare failure without inspecting the bump profile and cable position: that assumes a continuous shelf the scripts do not specify.

## 5. What cannot be verified without a real demonstration

- **Personal dimensions: UNVERIFIABLE.** Caliper views are needed for the button box's 15.8 × 14.7 mm cross-section and the cable's 3 mm diameter. CAD dimensions or measurements are needed for the hole, channel, and gaps. The [Bambu manufacturer listing](https://bambu-lab-global.myshopify.com/products/led-lamp-kit-001) does not establish these particular accessory dimensions. Targeted searches did not locate manufacturer confirmation of the button-box measurements. A [Reddit report of a 3 mm cord](https://www.reddit.com/r/BambuLab/comments/17slxpl) is a **forum report, weak evidence**, and cannot verify this specimen.
- **Assembly passage: UNVERIFIABLE.** Show the actual plug and button box passing through the printed hole. The planned assembly photos could support completed passage, but they were not supplied. Bounding dimensions alone do not resolve rounded-corner clearance or the required insertion orientation.
- **Press-in fit, retention, and flat seating: UNVERIFIABLE.** Show the demonstration described in finding 3. A lit lamp establishes illumination, not cable retention. A single successful lift supports that immediate claim only; no force rating or durability claim is justified.
- **Safety at the cable contact points: UNVERIFIABLE.** Inspect the printed entry and bumps for rough edges, then inspect the cable jacket after insertion. The 0.2 mm interference alone proves neither damage nor safety. Manufacturer cable-clamp guidance identifies avoiding pinching and protecting insulation from friction as relevant design concerns: [HellermannTyton's manufacturer demonstration and description](https://www.youtube.com/watch?v=V9XOvPKgZ1s). This is an INTERPRETATION applied to the proposed print, not evidence that this lamp is unsafe. If the cable scrapes or requires excessive force, revise the fit before presenting it as successful.
- **Actual edited visuals: UNVERIFIABLE.** The report checks written directions only. Confirm that the hole, gap arrows, underside opening, six bumps, and moon lamp shown match the stated design. Do not substitute CAD animation for evidence of physical performance.

The Short does not instruct viewers to modify mains wiring, cut the cable, or substitute a hot bulb. Its focus does not require repeating the companion's entire electrical and heat discussion; the material missing for this Short is evidence of the specific fit and handling claims.
