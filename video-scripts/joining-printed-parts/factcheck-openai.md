# Fact-check: 9 Ways to Join 3D Printed Parts

## 1. Overall verdict

The nine-method explainer is broadly supported by Layerling's public documentation, but it isn't ready to record unchanged. The main corrections concern universal snap-fit breaking limits, the scope of the fit test, and small-magnet safety; several other lines turn useful design guidance into guarantees about printed parts. The arithmetic supports the tray example, while actual fit, strength, support requirements, and the promised demonstrations remain unverified.

Reviewed on December 8, 2026. Scope: every factual assertion in the narration and every proposed visual, including the closing recommendations. Setup metadata and promotional titles/tags were not treated as claims to audit. Public documentation establishes documented behavior, not independently reproduced software behavior. No editor, slicer, printer, or physical experiment was run; no source code was inspected. No finding relies on a forum or issue report. The cited Formlabs and K&J articles are manufacturer/supplier blogs, treated as weaker evidence than specifications or controlled studies; they don't establish universal numerical performance.

## 2. Findings ordered by severity

### 1. Snap-fit percentages aren't universal breaking limits

**MUST FIX | INTERPRETATION.** Evidence: manufacturer design documentation; the software guide is evidence of its advice, not a material test.

**Script:** SNAP-FIT: “PLA starts to break at about two percent. PETG and ABS can take about four.” Visual: “PLA ≈ 2 % · PETG / ABS ≈ 4 %.” Also: the panel “tells you how much the arm stretches.”

**Why:** The guide does repeat these numbers. That doesn't establish universal fracture thresholds for three material families. Allowable design strain, yield strain, and elongation at break are different quantities. Bayer's snap-fit guide distinguishes them and reduces allowable strain for repeated operation. Printed orientation and material behavior also matter. A CAD strain estimate is not a measurement of the printed arm. The exact 2%/4% failure limits are **UNVERIFIABLE** as stated.

**Replacement:** “The panel estimates bending strain. Those percentages are rough guide values, not breaking limits. Test your filament and print orientation.”

**Visual:** Replace the material-limit card with “ESTIMATED STRAIN · TEST YOUR PRINTED CLIP.” Don't present a green value as a tested safe limit.

**Sources:** [Layerling mechanics guide](https://layerling.com/guide/threads-and-mechanics.html); [Bayer, Snap-Fit Joints for Plastics, pp. 10–11 and 16, hosted by MIT](https://fab.cba.mit.edu/classes/S62.12/people/vernelle.noel/Plastic_Snap_fit_design.pdf) (manufacturer documentation, principally molded plastics, not an FDM material certification); [Formlabs snap-fit guide](https://formlabs.com/blog/designing-3d-printed-snap-fit-enclosures/) (manufacturer technical article, weaker than material-specific testing).

### 2. Small magnets need an ingestion warning

**MUST FIX | OBSERVED FACT.** Evidence: government safety documentation and magnet-supplier guidance.

**Script:** MAGNETS: “Like a figure you're painting, or a box that opens,” followed by small magnet sizes and gluing instructions.

**Why:** These examples can be handled as toys. Small powerful magnets that escape a print can cause severe internal injury if swallowed. Glue or a CAD pocket alone doesn't establish child-safe retention. This is a consequential missing fact, not a demand for a general safety disclaimer.

**Replacement/addition:** “Keep loose magnets away from children. Don't use this setup in toys where magnets could come loose.”

**Visual:** Add “SMALL MAGNETS: KEEP AWAY FROM CHILDREN.” Show the figure as an adult hobby model, without implying toy safety.

**Sources:** [Health Canada magnet safety](https://www.canada.ca/en/health-canada/services/toy-safety/magnets.html) (government documentation); [K&J magnetic closures](https://www.kjmagnetics.com/blog/making-magnetic-closures) (supplier technical article with a specific loose-magnet warning).

### 3. The fit test doesn't calibrate all nine methods

**MUST FIX | OBSERVED FACT.** Evidence: official software documentation.

**Script:** THREE KINDS: “Every one of them needs a little room to fit, called clearance.” “Print it once, and these tools start from your printer's own number instead of a guess.” Visual: “Then the Printer play field ‘From your fit test’.”

**Why:** The test measures a separately printed pin/hole fit. It seeds selected new settings, including dowels, dovetails, snap-fits, and nut clearance; magnets retain separate values. Existing objects don't update. It doesn't measure axial thread clearance, insert installation, or load capacity. An insert hole is deliberately smaller than the insert, so “clearance” isn't a universal description of all these fits. Material and process changes can require retesting. The attribution badge belongs beside an affected setting, rather than being the name of the Printer play field.

**Replacement:** “Different joints need different fits. Layerling's pin-and-hole test gives several tools a starting clearance. Test again when your material or settings change.”

**Visual:** Show entering Printer play, then the “From your fit test” badge beside a newly created supported clearance field.

**Sources:** [Layerling fit-test documentation](https://layerling.com/guide/printing.html); [UW–Madison insert design instructions](https://medesignlab.me.wisc.edu/3d-printing/heat-set-inserts/) (university technical documentation confirming interference fit).

### 4. “A lot stronger” isn't established for the glued bolt

**SHOULD FIX | HYPOTHESIS.** Evidence: original experimental study, with different specimens from this demonstration.

**Script:** PRINTED THREADS: “That way the layers run along the screw instead of across it, and it's a lot stronger.” Visual: “LAYERS ACROSS ✗ · LAYERS ALONG ✓.”

**Why:** Orientation affects FDM bolt strength, and upright bolts can fail between layers. But the cited study used printed shafts with subsequently machined threads, not these glued halves. It cannot establish the strength gain of this bolt under tension, bending, shear, or tightening torque. The graphic suggests a universal good/bad ranking. The exact improvement is **UNVERIFIABLE** without comparative tests.

**Replacement:** “That puts the screw's length along the layers. It can improve strength, but the print and glued joint still need testing.”

**Visual:** Show the load direction and layer planes. Replace the cross/check with “UPRIGHT” and “SPLIT AND GLUED.”

**Sources:** [Doğan and Kamer, 2022, A Novel Production Method of Polymer Bolts](https://dergipark.org.tr/en/download/article-file/2549416) (original study; the PDF's actual title differs from the search index title); [Layerling mechanics guide](https://layerling.com/guide/threads-and-mechanics.html) (documents the command, not independent strength validation).

### 5. An M3 preset and a green ring don't validate an insert installation

**SHOULD FIX | INTERPRETATION.** Evidence: insert-manufacturer, university, and software documentation.

**Script:** HEAT-SET INSERTS: “Choose the size, say M3”; “Green means there's enough plastic around and behind the hole”; “sized for common inserts.” Visual: “GREEN = ENOUGH WALL · RED = TOO THIN.”

**Why:** M3 specifies the internal thread, not one universal insert exterior or hole specification. Match the actual insert's recommended hole diameter, depth, and boss dimensions. The ring checks modeled geometry; it doesn't assess printed wall loops, infill, insertion quality, or pull-out strength. Red can mean insufficient depth as well as insufficient side wall. Heat installation applies to suitable thermoplastics; the narration's broad “3D printed parts” wording should not imply every resin print accepts it.

**Replacement:** “Choose your insert size, then check the maker's hole dimensions. Green checks the modeled space; print a test boss before installing it.”

**Installation line:** “Heat-set inserts go into thermoplastics with a heated tip. Keep clear of the hot metal, and let the insert cool.”

**Visual:** “GREEN = GEOMETRY CHECK PASSED · RED = WALL OR DEPTH SHORTFALL.” Show the actual insert specification alongside the preset.

**Sources:** [SPIROL hole-design white paper](https://www.spirol.com/resources/white-papers/how-to-design-the-proper-hole-for-heat-ultrasonic-inserts/); [SPIROL heat/ultrasonic insert specifications](https://shop.spirol.com/category/heat-ultrasonic-inserts); [UW–Madison installation instructions](https://medesignlab.me.wisc.edu/3d-printing/heat-set-inserts/); [Layerling insert tool](https://layerling.com/guide/select-and-arrange.html).

### 6. Show releasing and reclamping the Hirth joint

**SHOULD FIX | INTERPRETATION.** Evidence: supplier engineering documentation and official software documentation.

**Script:** HIRTH JOINT: “So you can turn it to an angle, and it clicks into place”; “a hinge you can set to any step.” Visual: copy “flipped and lowered onto it, turned one tooth”; “CLICKS EVERY TOOTH.”

**Why:** This is an indexed clamped coupling, not automatically a spring-loaded clicking hinge. Engaged teeth resist rotation; adjustment needs clearance to disengage them. A tightened bolt should not be shown remaining tightened during rotation. For Layerling's specific duplicate, the guide specifies a 180° flip about X; an arbitrary flip can leave the teeth misphased. Self-centering is supported, but industrial precision specifications don't transfer to a printed pair.

**Replacement:** “Loosen the bolt, lift the teeth clear, and turn one step. Seat the teeth again and tighten the bolt to hold that angle.”

**Visual:** “LOOSEN → LIFT → TURN → TIGHTEN.” Show the X-axis flip and the teeth seating without intersecting.

**Sources:** [FLOHR Hirth engineering description](https://www.flohr-industrietechnik.de/en/products/gears/hirth-tooth-profile-ground.php) (supplier documentation: self-centering and axial clamping); [Layerling Hirth instructions](https://layerling.com/guide/threads-and-mechanics.html).

### 7. Snap-fit angles don't guarantee permanence or easy release

**SHOULD FIX | INTERPRETATION.** Evidence: manufacturer snap-fit design documentation.

**Script:** “Set that face to ninety degrees and it holds for good. At forty-five, it can be pulled apart again.” Visual: “lead and retain angles labeled.”

**Why:** A square retaining face prevents the usual ramp-assisted release, but an accessible arm can still be deflected manually. A sloped face can aid release; required force also depends on friction and arm stiffness. Neither angle guarantees survival or permanence. Draw both angles from the insertion direction, not from different reference lines. The documented control names are Entry angle and Holding angle.

**Replacement:** “A ninety-degree holding face resists pulling apart. A forty-five-degree face helps it release, if the arm can flex enough.”

**Visual:** Use “ENTRY ANGLE” and “HOLDING ANGLE,” with an insertion-direction arrow and clearly drawn angle arcs.

**Sources:** [Bayer snap-fit guide, mating and separation force discussion](https://fab.cba.mit.edu/classes/S62.12/people/vernelle.noel/Plastic_Snap_fit_design.pdf); [Formlabs snap-fit guide](https://formlabs.com/blog/designing-3d-printed-snap-fit-enclosures/); [Layerling mechanics guide](https://layerling.com/guide/threads-and-mechanics.html).

### 8. A wider dovetail isn't automatically a tighter sliding fit

**SHOULD FIX | INTERPRETATION.** Evidence: documented geometry plus independent geometric reasoning.

**Script:** DOVETAIL: “A bigger angle makes a wider top, and it holds tighter.” Closing recommendation: “Want it to hold with no glue at all? Dovetail.”

**Why:** A wider top gives more geometric undercut. It doesn't by itself reduce the matching groove's clearance or prove higher strength. This straight sliding joint still has an escape direction, which the earlier narration correctly acknowledges. The summary shouldn't imply that it locks every direction.

**Replacement:** “A bigger angle makes a wider top. Clearance controls the sliding fit.”

**Summary replacement:** “Want a sliding joint that resists pulling straight apart? Dovetail.”

**Visual:** Show the blocked separation direction and the still-open sliding direction. Avoid a padlock graphic suggesting complete restraint.

**Source:** [Layerling dovetail geometry](https://layerling.com/guide/solids-and-holes.html) (official documentation). The distinction between undercut and fit is an interpretation, not a measured strength result.

### 9. Identify the dovetail angle reference and limit the support claim

**SHOULD FIX | INTERPRETATION.** Evidence: software and printer-manufacturer documentation.

**Script:** “That way the tongue leans out at just fifteen degrees, and it prints without supports.” Visual: “ANGLE 15°”; groove face down, tongue face up.

**Why:** In this orientation, the flank is 15° from vertical, equivalent to 75° above the bed. That is a modest local overhang, but it doesn't establish that the entire tray half needs no support. Its rim, cavity, bed contact, and other features still matter. A general angle card without a reference can invert the explanation.

**Replacement:** “The tongue then leans fifteen degrees from vertical, making its flanks easy to print. Check the rest of the part for supports.”

**Visual:** Draw vertical and bed references; label “15° FROM VERTICAL.” Show the real half's orientation, not only a floating joint diagram.

**Sources:** [Layerling split orientation](https://layerling.com/guide/solids-and-holes.html); [Prusa support-material documentation](https://help.prusa3d.com/article/support-material_1698) (requires checking the entire preview).

### 10. Give the thread values units and distinguish diameter from per-side clearance

**SHOULD FIX | OBSERVED FACT.** Evidence: official software documentation.

**Script:** “Layerling's guide suggests about point two to point three for clearance, and point two along the axis.” Visual: “Clearance (XY) 0.2, Play along the axis (Z) 0.2.”

**Why:** The suggested values are supported, but they are millimeters. Here XY means additional diameter, unlike the per-side number used elsewhere. Confusing the two doubles the intended radial gap. Present these as test starting values, not factory defaults or universal fits.

**Replacement:** “Start with point two to point three millimeters of extra diameter, and point two millimeters of axial play.”

**Visual:** “XY: +0.2 mm DIAMETER · Z: 0.2 mm AXIAL PLAY.” Select the nut when showing the axial control.

**Source:** [Layerling thread-clearance definitions and starting suggestions](https://layerling.com/guide/threads-and-mechanics.html).

### 11. Dowels don't guarantee perfect alignment or zero bottoming

**SHOULD FIX | INTERPRETATION.** Evidence: documented nominal geometry; physical outcome untested.

**Script:** “so they never bottom out”; “Dowels line the halves up perfectly.” PRINTED THREADS also says centering pins make the halves “line up exactly.”

**Why:** Designed end space is useful, but a nominal model cannot rule out printed errors, debris, glue buildup, or pin-placement error. Clearance also allows some movement. These absolute words promise more than either the design or a fit test establishes.

**Replacement:** “The shorter pins leave room at the ends, helping the halves close. They line things up while you glue.”

**Thread-pin replacement:** “Turn on centering pins to help line up the halves while you glue them.”

**Visual:** Keep the alignment demonstration; don't use a perfect-accuracy or zero-gap claim.

**Sources:** [Layerling dowel geometry](https://layerling.com/guide/solids-and-holes.html); [Layerling fit-test limitations](https://layerling.com/guide/printing.html).

### 12. Complete the magnet-marking instruction

**SHOULD FIX | INTERPRETATION.** Evidence: magnet-supplier assembly guidance; geometric reasoning about a paired stack.

**Script:** “Before you glue them in, snap each pair together and mark the outside face.” Visual: “MARK THE OUTSIDE FACE.”

**Why:** “Outside” could mean the outside of the temporary stack or the exposed face in the finished joint. The proposed technique works if both outer faces of the paired stack are marked and consistently buried. Marking alone doesn't say which way to install them. The claim that reversing just one magnet causes repulsion is correct for the intended axially magnetized disc pair.

**Replacement:** “Pair the magnets and mark both outer faces. Glue those marked faces into the pockets, then check attraction before the glue sets.”

**Visual:** Show two dots on the stack's outer faces, then both dots facing the pocket bottoms. Label sizes “DIAMETER × THICKNESS, mm.”

**Sources:** [K&J matched-pair magnetic closure assembly](https://www.kjmagnetics.com/blog/making-magnetic-closures) (supplier technical article); [Layerling magnet-pocket guide](https://layerling.com/guide/select-and-arrange.html) (documents the pocket and polarity tip).

### 13. Specify the screw head that matches the counterbore

**SHOULD FIX | OBSERVED FACT.** Evidence: official software documentation and fastener-supplier specifications.

**Script:** SCREW AND NUT: “A plain screw and nut works too”; “Set Screw size to M3, and the shaft and head pocket follow the standard”; “the screw head sits flush.” Visual: “M3 HEAD POCKET.”

**Why:** M3 alone doesn't specify the head shape. The documented counterbore is for a socket-head cap screw, not every M3 screw. Correct placement and depth are also necessary for a recessed head. The hex pocket restraining nut rotation is sound, provided the print fits the nut.

**Replacement:** “Use an M3 socket-head cap screw and a matching hex nut. The Counterbore preset recesses that screw head.”

**Visual:** Show a cylindrical socket head and label “M3 SOCKET-HEAD POCKET.” Preserve material between the head recess and nut pocket.

**Sources:** [Layerling counterbore and nut-pocket definitions](https://layerling.com/guide/threads-and-mechanics.html); [Würth ISO 4762 / DIN 912 M3 socket-head screw](https://eshop.wurth.nl/-/00833%20%2055.sku/en/US/EUR/) (supplier specification).

### 14. Frame the three columns as a teaching order

**OPTIONAL | INTERPRETATION.** Evidence: internal consistency, supported by the documented tools.

**Script:** “There are really three kinds.” Columns: “BUILT INTO THE CUT · HARDWARE · PRINTED.”

**Why:** These categories overlap: magnets are purchased hardware, dovetails and lips are printed, and the Hirth example later uses a bolt. This is a useful presentation order, not a complete or mutually exclusive classification of joints.

**Replacement:** “I'll group these by how we build them: split connectors, screw hardware, and printed mechanisms.”

**Visual:** Use those three headings; add “examples overlap” if needed. Keep the nine-method count.

**Sources:** [Layerling feature overview](https://layerling.com/guide/features.html); [Layerling mechanics guide](https://layerling.com/guide/threads-and-mechanics.html). Classification judgment is the reviewer's interpretation.

### 15. “One click” needs the prepared state visible

**OPTIONAL | OBSERVED FACT.** Evidence: official software workflow documentation.

**Script:** HOOK: “One click cuts it in half, and adds a dovetail.”

**Why:** This is accurate for the final apply action after setup. Starting from a selected tray requires opening Split and choosing/configuring a connector. The hook should show that prepared state or avoid promising the whole workflow in one click.

**Replacement:** “This split cuts it in half and adds a dovetail, so the two halves slide together.”

**Visual:** Begin with the connector preview ready, then show the apply action.

**Source:** [Layerling splitting workflow](https://layerling.com/guide/solids-and-holes.html).

### 16. The short test's print time is unverified

**OPTIONAL | HYPOTHESIS.** Evidence: the guide's estimate, not a sliced job or timed print.

**Script:** PRINTED THREADS: “Print a short test screw and nut first. It only takes a few minutes.”

**Why:** The general recommendation is good. Actual time depends on dimensions, printer, settings, and whether heating/calibration are included. There is no sliced job or timing evidence for this demonstration. The exact claim is **UNVERIFIABLE** here.

**Replacement:** “Print a short test screw and nut first, before committing to the full part.”

**Visual:** Don't display a time estimate unless it's obtained from the actual job and labeled as an estimate.

**Source:** [Layerling thread-test recommendation](https://layerling.com/guide/threads-and-mechanics.html) (official documentation; not a timing measurement).

### 17. A lip aligns the tube but doesn't promise retention or sealing

**OPTIONAL | INTERPRETATION.** Evidence: the documented joint geometry.

**Script:** A LIP FOR TUBES: “You just push them together.” Summary: “Hollow tube? Lip.”

**Why:** The described clearance-fit ring has no explicit latch. It's a valid joint feature, but the section shouldn't leave viewers assuming a permanent, pressure-tight, or watertight connection. No such performance is demonstrated. This is useful clarification, not a claim that the script explicitly promises a seal.

**Replacement:** “The lip lines up the tube halves. Add suitable glue if you want a permanent joint.”

**Visual:** Keep “PUSH TOGETHER”; don't add sealing or pressure-service imagery.

**Source:** [Layerling lip geometry](https://layerling.com/guide/solids-and-holes.html) (official documentation). Retention limitation is a geometric interpretation.

## 3. Claims that check out

These are documentary checks, not claims that the demonstrated prints were made successfully. Related limits appear in the findings above.

| Section / claim | Label and evidence | Result / source |
|---|---|---|
| Free, browser-based Layerling | OBSERVED FACT; official product documentation | Supported by [Layerling](https://layerling.com/). |
| Nine named methods | CALCULATION; script inventory | Four split methods + two screw-hardware methods + three printed mechanisms = nine. |
| Tray too large when printed flat; halves 150 mm | CALCULATION; supplied dimensions | Correct under the stated footprint assumptions; see arithmetic below. A 256 mm square build area is plausible: [Bambu A1 specification](https://store.bblcdn.com/8137fad1525a4454ac8a28502edbc919.pdf). The narrator's actual printer is unverified. |
| Split controls, translucent plane, white pin previews, automatic placement, 5 mm dowels, separate upright pins, 1.75 mm filament option | OBSERVED FACT; official documentation | Supported: [splitting](https://layerling.com/guide/solids-and-holes.html). Upright orientation is sensible, not a guarantee of perfect roundness. |
| Dovetail defaults: 6 mm width, 4 mm depth, 15° flank; sliding assembly and transverse interlock | OBSERVED FACT; official documentation | Supported: [splitting](https://layerling.com/guide/solids-and-holes.html). Verify the actual preview retains those sizes on this tray. |
| Lip ring/recess, smooth nominal bore and exterior, wall warning near 2 mm | OBSERVED FACT; official documentation | Supported: [lip](https://layerling.com/guide/solids-and-holes.html). “About two millimeters or a little less” is acceptable. |
| Paired magnet pockets, 2 × 1 through 12 × 3 mm presets, glue well/ledge, separate pocket tool and matching-part detection | OBSERVED FACT; official documentation | Supported with default options and eligible contacting faces: [magnet pockets](https://layerling.com/guide/select-and-arrange.html). |
| Brass heat-set inserts give reusable threads; soldering-iron installation | OBSERVED FACT; manufacturer documentation | Supported: [Prusa insert set](https://www.prusa3d.com/product/threaded-inserts-set-standard-200-pcs/). |
| Thread insert menu, M3 selection, green/red preview with shortfall, Make hole | OBSERVED FACT; official documentation | Supported: [insert tool](https://layerling.com/guide/select-and-arrange.html). |
| Screw boss, Counterbore, six-sided Polygon nut pocket, grouping cuts holes | OBSERVED FACT; official documentation | Supported: [mechanics](https://layerling.com/guide/threads-and-mechanics.html) and [boolean grouping](https://layerling.com/guide/solids-and-holes.html). |
| XY/Z thread adjustments, suggested test values, lengthwise split command, alignment pins | OBSERVED FACT; official documentation | Supported: [threads](https://layerling.com/guide/threads-and-mechanics.html). See units and strength qualifications above. |
| Snap hook/catch; longer or thinner arms and smaller undercuts reduce bending strain; orientation matters | OBSERVED FACT; manufacturer design documentation | Supported in the cantilever model: [Bayer guide](https://fab.cba.mit.edu/classes/S62.12/people/vernelle.noel/Plastic_Snap_fit_design.pdf) and [Formlabs](https://formlabs.com/blog/designing-3d-printed-snap-fit-enclosures/). |
| Hirth radial teeth, self-centering, finer indexing with more teeth | OBSERVED FACT; supplier documentation, plus CALCULATION | Supported: [FLOHR](https://www.flohr-industrietechnik.de/en/products/gears/hirth-tooth-profile-ground.php). Printed load capacity isn't established. |
| Closing choices and application examples | INTERPRETATION; application guidance | Reasonable selection advice after the findings are applied. Phone/camera/lamp examples are possible applications, not verified load ratings. |
| Temperature ordering | OBSERVED FACT; inspection of supplied text | No temperature values occur in narration or visuals, so there is no Fahrenheit/Celsius-order violation. No temperatures were added to replacement narration. |

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the stated dimensions or explicitly identified geometric assumptions. They aren't slicer results.

1. **Midpoint cut:** 300 mm ÷ 2 = **150 mm** of original body per half. 150 mm < 256 mm. A protruding connector can increase an individual half's bounding length; the 150 mm narration is exact for the dowel version, where the pins are separate.

2. **Flat tray fit, including rotation:** Assume the setup's rectangular 300 × 90 mm footprint and a usable 256 × 256 mm square. At rotation θ, the enclosing dimensions are X = 300 cos θ + 90 sin θ and Y = 300 sin θ + 90 cos θ, for 0° ≤ θ ≤ 90°. By symmetry, examine 0°–45°, where X ≥ Y. X has an interior maximum, so its minimum on that interval is at an endpoint: X(0°) = 300 mm; X(45°) = (300 + 90)/√2 = **275.77 mm**. Thus the smallest possible enclosing square is 275.77 mm per side, exceeding 256 mm by **19.77 mm**. The tray cannot fit flat at any in-plane rotation. This doesn't rule out tilting it in three dimensions.

3. **Why the bed diagonal alone isn't enough:** √(256² + 256²) = **362.04 mm**. A 300 mm line fits diagonally, but the tray has width. Conversely, the proposed tube's 300 × 50 mm horizontal bounding rectangle at 45° occupies (300 + 50)/√2 = **247.49 mm** in each direction, leaving 256 − 247.49 = **8.51 mm** total margin per axis before brims or exclusions. The tube is still a valid Lip demonstration; don't introduce a claim that its length alone makes splitting necessary.

4. **Dovetail angle and widening:** For an unscaled straight flank, width at the cut = 6 mm, protrusion depth = 4 mm, and flank angle = 15° from the cut-face normal. Top width = 6 + 2 × 4 × tan(15°) = **8.1436 mm**. With the cut face on top, 90° − 15° = **75° above the bed**. This verifies widening and the reference convention, not a strength gain. The actual connector may be resized by the tool; inspect its preview. Geometry definition: [Layerling split guide](https://layerling.com/guide/solids-and-holes.html).

5. **Thread clearance conversion:** Additional diameter 0.2 mm gives 0.2 ÷ 2 = **0.1 mm radial space per side**. Additional diameter 0.3 mm gives **0.15 mm per side**. A fit-test result of 0.2 mm per side instead corresponds to **0.4 mm additional diameter**. The separately entered axial play remains 0.2 mm; it isn't radial clearance. Definitions: [Layerling threads](https://layerling.com/guide/threads-and-mechanics.html) and [fit test](https://layerling.com/guide/printing.html).

6. **Hirth indexing:** For N equally spaced teeth, step = **360° ÷ N**. Doubling N halves the step. No actual tooth count is specified in the script, so no numeric step can be approved for the final visual yet. This is geometric indexing, not proof of an audible click.

7. **Count and halfway remark:** 4 + 2 + 3 = **9** methods. At the heat-set section, four methods are complete and the fifth begins, so “half way through” is acceptable conversationally. Its 4:40 cue is 280 seconds; 9:05 is 545 seconds; 280 ÷ 545 ≈ **51.4%**, before any outro duration. Actual running time is unverified.

The remaining numbers are dimensions, settings, or material claims rather than calculations. The 5 mm dowel, 1.75 mm filament, magnet sizes, lip-wall guidance, and thread starting values were checked against documentation. The 2%/4% breaking claims fail as universal material limits; no arm dimensions or model assumptions are supplied to independently calculate the panel's strain value. M3 and M10 are nominal thread designations, not clearance-hole diameters or strength ratings. There are no temperature conversions to redo.

## 5. What cannot be verified without a real demonstration

**INTERPRETATION: verification limits.** The following remain **UNVERIFIABLE** for this production from the supplied script and public sources. This list doesn't add separately counted findings.

| Claim / proposed demonstration | What would actually establish it |
|---|---|
| The shown tray, tube, printer, dimensions, and connector placement | The actual model and recording. Outer tray dimensions don't give wall or floor thickness. A nominal 5 mm pin needs material around it; a hollow tray may reject connectors or resize dovetails. Confirm the preview before showing default-size cards. |
| Exact recorded UI and defaults | A capture of the intended build, including remembered settings. The live public guide isn't an archived verification of the setup's claimed version or its translation file. No menu mismatch is asserted solely because spoken wording uses “and” instead of “&.” |
| Support-free parts and clean, round pins | Slice and print the exact geometry in the proposed orientations. A local flank-angle sketch cannot demonstrate whole-part support needs, bed adhesion, roundness, or surface quality. |
| Pins, lip, dovetail, threads, and magnets actually fit and close | Prints made with the intended material and settings, dry assembly, and inspection of gaps and interference. A rendered assembly demonstrates intended motion, not achieved tolerances. A pin/hole coupon cannot measure every other fit. |
| A glued split bolt is substantially stronger | Repeated comparison specimens with matched material, dimensions, print settings, adhesive and cure; controlled loading and measured failure loads. State whether testing tension, shear, bending, or torque. A nut turning freely measures fit, not strength. |
| A snap-fit survives, releases, and lasts | Actual assembly/disassembly cycles and the intended service load. One successful click doesn't establish a breaking strain or fatigue life. Checking the CAD strain display isn't an independent strain measurement. |
| Inserts survive repeated use; a nut pocket prevents spin | Installation and repeated fastening tests with the specified hardware and print. A green CAD ring only verifies its geometric rules. |
| A Hirth mount holds a phone, camera, or lamp at an angle | Test the actual arm length, payload, clamping method, and duration. A CAD tooth rotation doesn't establish holding torque, wear, creep, or safe payload. |
| The final lineup contains nine successfully joined prints | Actual builds or a clear label that this is a CAD lineup. A slow rendered turn isn't physical performance evidence. |
| The lid companion exists, covers the promised examples, and is linked below | The supplied [YouTube link](https://youtu.be/CsmECflPWLI) could not be retrieved by the web tool. Verify the video and final description/end-screen before publication. No other companion's contents were assumed. |

Safety checks found no temperature-order issue or explicit unsafe chemical instruction. Use an adhesive suitable for the actual plastic and magnet coating, following its product instructions; without a named adhesive, bonding performance and cure time cannot be verified. No structural, watertight, child-safe, or load-rated performance should be inferred from the CAD visuals.

**Finding totals: 3 MUST FIX · 10 SHOULD FIX · 4 OPTIONAL.**
