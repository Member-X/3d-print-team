# Fact-check: three name ornaments

## 1. Overall verdict

The basic CAD workflow is credible, and the ring-gap arithmetic checks out under the stated assumptions. Before recording, correct the snowflake generalization, reconcile the snowflake shaping instructions with the documented controls, and remove guarantees about support-free printing, fusion and pivot retention. The supplied folder contains no models or footage, so personal print results, exact checker outputs and the claimed failure mechanism remain unverified.

Reviewed on November 28, 2026. Scope: every [NARRATION] passage and the written [VISUAL] directions; setup metadata was not treated as evidence or instructions. Sources below are primary documentation or original researcher explanations, unless expressly identified otherwise. No source-code implementation, slicer run, printer run or physical experiment was verified or performed. Live documentation may differ from the recorded version.

**Finding totals: 5 MUST FIX, 6 SHOULD FIX, 2 OPTIONAL.** UNVERIFIABLE is an evidence status, not an assertion that a personal account is false.

## 2. Findings, ordered by severity

### 1. The retention rule is a useful design check, not a demonstrated cause or guarantee

**Grade: MUST FIX. Label: INTERPRETATION; failure explanation: HYPOTHESIS.**

**Script:** Hook: “I'll show you why, and the one rule that fixed it.” WHY MY FIRST ONE FELL APART: “A ring can slide sideways by the whole gap”; “A pivot has to reach deeper into its socket than the gap the ring can slide”; “it's still about one point three in.” Outro: “As long as each pivot reaches deeper than its gap.”

**Why:** The subtraction is correct for the simplified displacement assumed, but radial clearance between concentric rings does not establish the assembled mechanism's available movement. Opposed cones and sockets constrain translation; rotation, socket-mouth geometry and wall flex can change the escape path. Changing wall thickness, cone size and ring clearance together also fails to isolate which change prevented separation. A clip of the first print coming apart establishes the event, not its sole cause. Actual maximum travel, engagement and retention are **UNVERIFIABLE** without the model and a physical check.

**Replacement:**

> “My first version came apart, so I made the rings thicker, reduced the gap, and gave the pivots more reach.”
>
> “Here's the useful check: leave more pivot engagement than the movement that could pull it out, with room for flex.”
>
> “The new pivots reach about one point nine millimeters past the ring's outer edge. A zero point six millimeter shift leaves about one point three.”
>
> “That's the geometry on paper. The print test tells us whether it stays together.”

For the outro, replace its final condition with: “Then test that the rings turn freely and stay together.” Keep the 1.9 mm sentence only after confirming the coordinate assumption in calculation 3.

**Visual:** Label the displacement sketch “Simplified sideways-motion example.” Change the rule card to “ENGAGEMENT > WITHDRAWAL MOVEMENT + MARGIN” and add “Check flex and rotation.” Do not animate a 1 mm shift as measured behavior unless it was measured.

**Sources:** [Prusa's design guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation: fit depends on geometry, settings, calibration and material, and requires iteration. The mechanism-specific critique is a geometric interpretation of the script, not a result reported by Prusa.

### 2. A visible CAD gap cannot prove that a pivot won't fuse

**Grade: MUST FIX. Label: INTERPRETATION.**

**Script:** CUT OUT THE SOCKETS: “There's a thin gap of air all the way round the cone, so the pivot can't fuse to the socket while it prints.” Related promises: “spins straight off the print bed” and “pivots that print already working.”

**Why:** A section shows nominal geometry in one plane. It neither measures the finished gap nor establishes clearance everywhere in three dimensions. Layer discretization and first-layer spreading can close designed clearances. The later instruction to push each ring free also makes “already working” too absolute. A 0.4 mm setting is plausible, but this print's freedom of movement is **UNVERIFIABLE** from the supplied material.

**Replacement:**

> “The section shows the gap we've designed around the cone. Check the sliced layers too, because a drawn gap can still print closed.”

Use “a gyroscope-style ornament designed to print with moving rings” in the hook, and “pivots designed to print in place” in the outro. Actual immediate movement can remain a personal observation if the footage demonstrates it.

**Visual:** Show a dimensioned section through the pivot axis, then the relevant slicer layers. Caption “Designed clearance: 0.4 mm,” not “can't fuse.”

**Sources:** [Layerling clearance checking](https://layerling.com/guide/measuring-and-notes.html), official documentation, distinguishes within-layer and between-layer gaps; [Layerling section view](https://layerling.com/guide/view-and-workplane.html), official documentation, describes a visual cut; [Prusa elephant-foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487), manufacturer documentation, explains first-layer widening.

### 3. The described ridge controls don't match the documented Slope Along operation

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: official documentation.**

**Script:** A CRYSTAL ARM FROM A BOX: “Slope Along lowers the sides of the box and keeps the middle high. Lower the sides by four and a half millimeters”; SNOW2: “Slope Along, Sides lowered 4.5.” The branch repeats this with 3.3 mm.

**Why:** The guide describes Slope Along lowering one end, with Lower End, End Height and Slope controls. It does not document the claimed Sides lowered ridge control. Its existence in the filmed version is **UNVERIFIABLE** here. This is a reproduction blocker, not proof that an undocumented mode cannot exist.

**Replacement:** If using the documented operation:

> “Slope Along lowers one end of the box. Pick the outer end and set its height to one point five millimeters.”

For the branch, use “one point two millimeters.” This produces an end slope, so revise the ridge description and visuals accordingly. To retain the intended central ridge, first demonstrate the actual control and then name it exactly; do not substitute an invented menu label.

**Visual:** SNOW2 and SNOW3 must show the real mode, axis and field, with the resulting cross-section.

**Source:** [Layerling shape settings](https://layerling.com/guide/shapes.html).

### 4. Six arms are not an almost-universal snowflake shape

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: original researcher's educational explanation.**

**Script:** BRANCHES AND THE PATTERN: “Real snowflakes have little side branches”; “Snowflakes almost always have six arms, because of the way ice crystals form.”

**Why:** Sixfold ice-crystal symmetry explains the classic six-armed form, but snow crystals also form plates, columns and needles, and many are irregular. Side branches describe dendrites, not all snowflakes. Libbrecht specifically cautions that the highly symmetrical photographed examples are not representative.

**Replacement:**

> “Branching snow crystals can have little side branches, so we'll use the same trick at a smaller size.”
>
> “That classic six-armed shape comes from ice's crystal structure. Snow also forms plates, columns and plenty of irregular shapes.”

**Visual:** Six arms are appropriate for this stylized ornament. Do not label them as the shape of almost all snowflakes.

**Sources:** [Kenneth Libbrecht's Caltech snow-crystal FAQ](https://www.its.caltech.edu/~atomic/snowcrystals/faqs/faqs.htm); [Caltech's account of snow-crystal forms](https://calteches.library.caltech.edu/4751/). These explain research; neither is a prevalence measurement of this video's snowflake population.

### 5. The tree's support-free explanation ignores the lettering, star and hole

**Grade: MUST FIX. Label: INTERPRETATION.**

**Script:** GROUP AND CHECK THE TREE: “The tree prints standing up, with no supports, because every surface leans in gently as it goes up.”

**Why:** Even the cylindrical band has vertical sides rather than inward slopes. Raised side lettering, the upright star's widening sections and the roof of its horizontal hole need separate consideration. The tree body's taper does not establish their printability. The completed tree might print successfully without supports, but that result and the exact local overhangs are **UNVERIFIABLE** without its geometry and print evidence.

**Replacement:**

> “The tree body narrows upward. Check the lettering, star and ribbon hole separately in the slicer before printing it upright without supports.”

If confirmed by the print record, “Mine printed upright without supports” is a valid personal statement.

**Visual:** Inspect those three areas. Lifting the ornament by its star demonstrates that particular lift, not a measured attachment strength.

**Sources:** [UltiMaker design guidance](https://ultimaker.com/learn/design-for-fff-3d-printing-maximize-your-success/), manufacturer documentation on orientation and overhangs; [Prusa modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation on supports and short bridges. The identification of these features follows the script's geometry.

### 6. Cut out needs an explicit two-body selection workflow

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official documentation.**

**Script:** THE PIVOTS: “Pattern again, Circle, count two”; CUT OUT THE SOCKETS: “Select the pivots and the second ring, and pick Cut out.”

**Why:** Cut out is documented for two selected bodies. Two ungrouped pivots plus a ring are three objects. Pattern has a Group the copies option, but count two alone does not establish that it is enabled. The recorded selection and successful operation are **UNVERIFIABLE**.

**Replacement:**

> “Group the two pivots first. Select that group and the second ring, then choose Cut out with zero point four millimeters clearance.”
>
> “Check that the pivots stay and the ring gets the cavities.”

If that grouped cutter does not work in the recorded version, demonstrate Cut out once per pivot instead. Show the actual working sequence before voicing it.

**Visual:** Include the grouping checkbox or grouping step and the cutter/target preview in GYRO2–3. Afterwards, attach only the retained pivots to their parent ring.

**Sources:** [Layerling Cut out](https://layerling.com/guide/solids-and-holes.html); [Layerling Pattern](https://layerling.com/guide/select-and-arrange.html).

### 7. The follow-along promise needs several omitted settings

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Script:** PROMISE: “Every number I type is on screen, so you can follow along and put in any name you like.” Relevant visuals: SNOW3–5 and GYRO1–5.

**Why:** The written recipe specifies the first ring's wall and height but not those of the other rings or the disc's thickness. The 0.6 mm arithmetic requires all three ring walls to be 4.5 mm. Pivot height above the bed and inner-pivot coordinates are missing. Branch positions, loop wall/thickness/neck dimensions, text font and placement are also absent. These are not necessarily absent from the real footage, which is **UNVERIFIABLE** here.

Circular patterns also need copies to rotate with the pattern, a full 360° span, and zero rise/radius change. A branch at +60° must end at −60° for the stated opposite slant; rotating its duplicate back by only 60° gives 0°. The axes and absolute angles should be visible. Text length depends on the chosen font and name, so fixed letter sizes cannot promise that every name will fit.

**Replacement:**

> “I'll show the settings and positions on screen. Use your own name, then resize it if it doesn't fit.”

At the rings, add: “Keep all three ring walls four and a half millimeters thick.” At the branch: “Set the copy's Z rotation to minus sixty degrees.”

**Visual:** Display all omitted dimensions from the actual model, including ring/disc heights, pivot centers and loop necks. Show pattern rotation enabled. Do not invent missing values to match a desired result.

**Sources:** [Layerling rotation and pattern controls](https://layerling.com/guide/select-and-arrange.html); [Layerling text controls](https://layerling.com/guide/text.html), official documentation. The missing-information assessment comes from comparing the supplied narration and visual directions.

### 8. “A 0.6 mm gap everywhere” conflicts with the socket clearance

**Grade: SHOULD FIX. Label: CALCULATION.**

**Script:** GYRO1 caption: “a 0.6 mm gap everywhere”; narration: “a gap of zero point six millimeters all the way round, between every piece.”

**Why:** The diameters give 0.6 mm radial spacing between centered circular boundaries, assuming 4.5 mm walls. The pivot/socket interface is subsequently assigned a different clearance, 0.4 mm. Neither number describes every gap throughout movement.

**Replacement:**

> “That leaves zero point six millimeters between the circular edges while all four pieces are centered.”

**Visual:** Caption “Ring-edge gap: 0.6 mm per side.” Later show “Socket clearance: 0.4 mm.” Keep the graphic flat and concentric when illustrating the first measurement.

**Source:** [Layerling Cut out clearance definition](https://layerling.com/guide/solids-and-holes.html), official documentation; independent arithmetic in section 4.

### 9. Print check settings and claimed results need to be shown accurately

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official documentation.**

**Script:** “overhangs past forty five degrees”; “The only warning was about the sharp ridges”; GYRO5: Print check “4 pieces, no warnings.”

**Why:** The overhang threshold is adjustable. The documented thin-wall check excludes sharp edges and tiny areas, so the snowflake warning needs its actual category and highlighted location. A count of four pieces and a clean report do not establish movement or retention. All three actual checker results are **UNVERIFIABLE**.

**Replacement:**

> “Print check flags thin walls, floating parts and overhangs. Show the threshold here, then inspect any warnings before slicing.”

If the recorded threshold is confirmed, say “I've set the overhang warning to forty five degrees from vertical.” For the snowflake, use “I'll inspect the highlighted areas before slicing” until the exact warning is verified.

**Visual:** Capture the full live result, nozzle setting, threshold and highlighted features. Keep an editorial “four moving pieces” caption separate from any claimed verbatim software output.

**Source:** [Layerling Print check documentation](https://layerling.com/guide/printing.html).

### 10. Forty-five degrees is a printability guideline, not a universal pass

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

**Script:** THE PIVOTS: “Slopes up to about forty five degrees from straight up print fine with no supports, even lying on their side like this.”

**Why:** The vertical reference is clear and appropriate. However, nozzle size, cooling and print settings affect the result. The cone's angle calculation is valid; it does not guarantee a clean overhang or a free socket.

**Replacement:**

> “Forty five degrees from vertical is a useful starting point for unsupported slopes. The result still depends on your printer and settings.”

**Visual:** Draw the angle between the downward-facing sloping profile and a vertical line. If labeling the cone itself, say “45° half-angle”; its full apex angle is 90°.

**Sources:** [Prusa overhang guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135); [Polar3D's explicit vertical-angle explanation](https://s3.amazonaws.com/polar3d-content/html/polar-guide/tip-design-no-overhang.html).

### 11. The route from CAD to the colored print is missing

**Grade: SHOULD FIX. Label: OBSERVED FACT; omission assessment: INTERPRETATION. Evidence: official documentation.**

**Script:** “start to finish”; the transitions from Print check directly to finished colored ornaments; “Print it with supports off and skip the brim, so nothing fills the gaps.”

**Why:** Export, slicing and color assignment are consequential missing steps in a beginner follow-along. Layerling documents STL/3MF export and color handling, but the method used for these particular prints is **UNVERIFIABLE**. Turning off support and brim avoids those generated structures; it does not prevent every source of gap closure. Brims can also be configured selectively, so a global prohibition is a recipe choice, not a universal requirement.

**Replacement:**

> “Export the finished design as a 3MF, open it in your slicer, and assign the filament colors.”
>
> “For this design, turn supports and brim off. Check the layer preview for anything joining the moving parts before printing.”

Use the actual color workflow if it differed. Do not claim that a single height-based filament change made the tree's side lettering white without confirming it.

**Visual:** Add a brief export and slicer-preview shot. Show the actual material, nozzle, layer height and color method in a compact settings card. A small print-in-place pivot sample is a useful check before printing the entire ornament; a separately printed pin-and-hole fit test does not test a gap formed during the same print.

**Sources:** [Layerling export and color documentation](https://layerling.com/guide/files-and-saving.html); [Layerling's distinction between fit tests and print-in-place clearance](https://layerling.com/guide/printing.html); [Prusa brim documentation](https://help.prusa3d.com/article/skirt-and-brim_133969).

### 12. Six total arms means five additional copies

**Grade: OPTIONAL. Label: CALCULATION.**

**Script:** PROMISE: “a crystal arm, copied six times around the middle.” Later: Pattern count six and “One arm becomes six.”

**Why:** The intended result is clear later, but “copied six times” can mean seven arms including the original. Pattern counts the original.

**Replacement:** “The snowflake starts as a plain box, shaped into a crystal arm and repeated six times around the middle.”

**Visual:** Show “6 arms total.”

**Source:** [Layerling Pattern documentation](https://layerling.com/guide/select-and-arrange.html); arithmetic: 1 original + 5 copies = 6 arms.

### 13. Introduce “gyroscope” as a style name

**Grade: OPTIONAL. Label: INTERPRETATION.**

**Script:** “A gyroscope, with rings inside rings, and a name disc in the middle that spins every which way.”

**Why:** Nested pivoted rings describe a gimbal arrangement. The script does not demonstrate gyroscopic stabilization from a spinning rotor. “Gyroscope” is understandable as an ornament name, but “gyroscope-style” avoids teaching that freely swiveling rings alone establish gyroscopic behavior. The stated X/Y/X alternation supports multiple directions of rotation; unrestricted movement of this particular object remains untested.

**Replacement:** “A gyroscope-style ornament, with three nested rings and a name disc that turns on alternating pivots.”

**Visual:** Use “GYROSCOPE-STYLE ORNAMENT” on its introduction if adding a technical label.

**Source:** [NASA technical explanation of gyroscopes and gimbals](https://s3vi.ndc.nasa.gov/ssri-kb/static/resources/III.4.3.1_Space_Vehicle_Control_Systems.pdf), technical documentation. This naming refinement does not claim the ornament cannot exhibit any rotational effects.

## 3. Claims that check out

These are verified principles or internally consistent specifications, not certification of the unseen models.

| Claim or section | Label and evidence | Result |
|---|---|---|
| Layerling is free and runs in a browser | OBSERVED FACT, [official product documentation](https://layerling.com/) | Supported. |
| Taper changes top size; Twist turns sections with height | OBSERVED FACT, [shape documentation](https://layerling.com/guide/shapes.html) | Supported; 150° is a chosen design value. |
| Wrap around a cylinder uses the band's diameter | OBSERVED FACT, [shape documentation](https://layerling.com/guide/shapes.html) | Supported; center the wrap on the cylinder axis. |
| Polygon has six sides and a Flat side in front option | OBSERVED FACT, [shape documentation](https://layerling.com/guide/shapes.html) | Supported. A 30 × 30 frame does not prove a regular hexagon. |
| Ctrl+D duplicates; About X/Y/Z specify rotation | OBSERVED FACT, [shortcut documentation](https://layerling.com/guide/shortcuts.html) and [arranging documentation](https://layerling.com/guide/select-and-arrange.html) | Supported. |
| Hole subtracts material when grouped; connected solids can join | OBSERVED FACT, [solids and holes documentation](https://layerling.com/guide/solids-and-holes.html) | Supported. Grouping alone doesn't connect separated geometry. |
| Text size and extrusion height are separate controls | OBSERVED FACT, [text documentation](https://layerling.com/guide/text.html) | Supported. |
| Cut out keeps the cutter and makes an enlarged cavity | OBSERVED FACT, [Cut out documentation](https://layerling.com/guide/solids-and-holes.html) | Supported, subject to the selection issue above. |
| Section view can reveal a socket | OBSERVED FACT, [view documentation](https://layerling.com/guide/view-and-workplane.html) | Supported; it shows design geometry only. |
| Ring diameters, cone angle, pattern spacing | CALCULATION | Correct under the assumptions below. |
| Lailani is the longest supplied name | CALCULATION | 7 letters, versus Alijah's 6 and Jaxon's 5; rendered widths depend on font. |
| Written visual dimensions versus spoken dimensions | OBSERVED FACT, direct comparison of supplied text | Repeated numerical settings agree. The misleading gap caption and unsupported result labels are flagged above. |

**INTERPRETATION:** “Calmer,” “soft-serve,” “like garland,” “catches the light like a crystal” and “every tree needs a star” are aesthetic language, not claims requiring correction. The blunt arm tip is a reasonable design intention; it does not certify the entire ornament as free of sharp features. The flat-text explanation is geometrically reasonable when the text is tangent to the band's middle.

**OBSERVED FACT, supplied text:** No temperatures occur in the reviewed narration or visuals, so there is no Fahrenheit/Celsius ordering violation. No specific hazardous heating, chemical, cutting or electrical instruction appears. Do not present a gentle spin or lift as a durability or safety test.

## 4. Calculations rechecked

All entries in this section are **CALCULATION**, independently recomputed from the script. Dimensions are nominal millimeters. These are arithmetic and geometric checks, not measurements of printed objects.

### 1. Ring diameters and radial spacing

Assume concentric circular rings, each with a **radial** wall thickness of 4.5 mm:

| Interface | Enclosing ring's inside diameter | Radial gap |
|---|---:|---:|
| Outer ring to second ring | 70 − 2 × 4.5 = 61.0 | (61.0 − 59.8) ÷ 2 = **0.6** |
| Second ring to third ring | 59.8 − 2 × 4.5 = 50.8 | (50.8 − 49.6) ÷ 2 = **0.6** |
| Third ring to disc | 49.6 − 2 × 4.5 = 40.6 | (40.6 − 39.4) ÷ 2 = **0.6** |

Each outside-diameter step is 10.2 mm: 70 − 59.8 = 59.8 − 49.6 = 49.6 − 39.4 = 10.2. Equivalently, 2 × (4.5 + 0.6) = 10.2. The diametral clearance is 1.2 mm; the radial clearance is 0.6 mm.

### 2. Cone angle

For base radius r = 3 and axial height h = 3:

Half-angle to the cone axis = arctan(r/h) = arctan(3/3) = **45°**. Full apex angle = 2 × 45° = **90°**. With the axis horizontal, the axial section's lower sloping side is 45° from vertical as well. This checks the geometric angle, not print quality.

### 3. Claimed pivot reach

Assume X = 29.5 locates the midpoint of the cone's 3 mm axial extent after rotation, and the cone points toward decreasing X:

- Tip X = 29.5 − 3/2 = **28.0**.
- Second ring's outside radius = 59.8/2 = **29.9**.
- Nominal axial penetration past that circular edge = 29.9 − 28.0 = **1.9**.
- Under the assumed 0.6 mm withdrawal: 1.9 − 0.6 = **1.3** remaining.
- Old version's simplified example: 1.0 − 1.0 = **0**.

The new cone's base would be at X = 29.5 + 1.5 = 31.0. The outer ring's inner edge is at 61/2 = 30.5, giving 31.0 − 30.5 = **0.5 mm axial overlap** at the axis. Actual union geometry still needs inspection. If X refers to another reference point, the 1.9 mm derivation does not follow. Neither the old penetration nor actual ring travel was measured here.

### 4. Socket-clearance convention

The script's 0.4 mm is a per-side cavity enlargement, not 0.4 mm added to a diameter. For a cylindrical example, 2 × 0.4 = **0.8 mm diametral increase**. A conical offset should not be illustrated as an identical coordinate increment in every direction: ideal parallel 45° faces separated normally by 0.4 mm intersect a fixed horizontal or vertical line 0.4/cos(45°) = **0.566 mm** apart. This is an idealized geometric example, not a measurement of Layerling's resulting socket or its rounded end.

### 5. Pattern counts and rotations

- Six equally spaced positions: 360°/6 = **60°** apart; 1 original + 5 copies = **6 total**.
- Two opposite pivot positions: 360°/2 = **180°** apart.
- Opposite branch settings: +60° and −60° are separated by **120°**; changing +60° by −60° reaches 0°, not −60°.
- Tree twist: 150°/360° = **0.4167 turn**; for uniform twist over 62 mm, 150°/62 = **2.419° per mm**.
- A 90° X rotation takes a flat star's plane upright and a vertical cylinder's axis horizontal. The −90° Y rotation takes a +Z-directed cone axis toward −X in the usual right-handed coordinates. The actual pivot and final placement must match those assumptions.

### 6. Tree dimensions

- Inner/outer star-size ratio: 38/46 = **0.8261**, or **82.6%**. If both are diameter-like values, their radial difference is (46 − 38)/2 = **4 mm**, consistent with relatively shallow points.
- Tree and band top before adding the topper: 62 + 10 = **72 mm** above the bed.
- An 80 mm finished height therefore requires the topper's highest point to extend **8 mm** above the tree body: 80 − 72 = 8. Its actual upright extent and overlap are unspecified, so **80 mm is UNVERIFIABLE**, not disproved.
- Simplified untwisted taper envelope: radial reduction = (46 − 4)/2 = **21 mm**; arctan(21/62) = **18.71° from vertical**. This is not a maximum local overhang calculation for a twisted star or its attachments.
- Centered 12 mm hole cutter through 5 mm star thickness: (12 − 5)/2 = **3.5 mm excess at each end**. Sufficient length does not establish correct alignment or material around the hole.
- Band circumference: π × 46 = **144.51 mm**. Letter size alone cannot determine the wrapped word's width.

### 7. Snowflake dimensions and text

- Main arm: 6 − 4.5 = **1.5 mm** remaining height wherever a 4.5 mm lowering is applied.
- Branch: 4.5 − 3.3 = **1.2 mm** remaining height wherever that lowering is applied.
- Raised name top: 6.5 + 1.2 = **7.7 mm** above the bed, provided the text starts exactly at Z = 6.5.
- Narrowing endpoints of **1.6 mm** and **1.2 mm** are nonzero, so they do not mathematically end in a zero-width point. Other edges can remain sharp.
- A regular hexagon with 30 mm corner-to-corner width has across-flats height 30 × cos(30°) = **25.98 mm**. A 30 × 30 bounding frame can therefore describe a stretched hexagon. The script says hexagon, not regular hexagon, so no correction is required unless the visual implies exact regularity.

The nine-millimeter loop's bore, wall, height and connecting neck cannot be calculated from its outside size alone. The disc/name's overall height likewise cannot be calculated without the disc thickness. There are no checkable temperature conversions, print-time calculations, material-use calculations or speed calculations in the reviewed narration and visuals.

## 5. What cannot be verified without a real demonstration

Each item below is **UNVERIFIABLE** with the supplied files. The labels identify the claim type; they do not imply that a source supports the specific personal result.

| Claim type and scope | Evidence needed |
|---|---|
| OBSERVED FACT claimed: the author designed these three models in Layerling | Editable projects and a matching capture of the builds. |
| OBSERVED FACT claimed: menu labels, all typed numbers, default star orientation and exact resulting shapes | The recorded app version and uncropped controls. In particular, resolve Sides lowered and verify Outer/Inner field meanings. Documentation does not enumerate every pictured field. |
| OBSERVED FACT claimed: green/white tree, red/white snowflake, three-color second gyroscope, crisp lettering | Actual close-up footage and, for reproduction, the corresponding slicer project or print settings. Colors in a CAD preview are insufficient. |
| OBSERVED FACT claimed: the first gyroscope spun and came apart; the second spins and stays together | Continuous handling footage identifying each version. A short clip supports only the handling it shows, not long-term reliability. |
| HYPOTHESIS: the first version escaped specifically because its gap equaled pivot engagement and its walls flexed | Measured geometry, observed escape path and deflection. A controlled comparison would be needed to isolate the effect of each design change. |
| OBSERVED FACT claimed: no supports, no warnings, only ridge warnings, four separate linked pieces | Actual checker reports and sliced toolpaths for the same exported model. Inspect connectivity, attachment overlaps and all moving interfaces. |
| INTERPRETATION: a section proves a gap all around or a successful print | More sections or a full clearance check can inspect CAD geometry; only the sliced paths and print can establish the physical result. A top view alone is insufficient. |
| OBSERVED FACT claimed: approximately 80 mm tree height; 1.9 mm penetration; 1.3 mm residual engagement | Dimensioned model measurements tied to the relevant reference points. Residual engagement under real handling also requires a movement check. |
| INTERPRETATION: the name disc turns “every which way” | Sweep each joint through its intended range with the raised lettering and loop present; show any collision limits. |
| INTERPRETATION: these clearances work for the viewer's printer | A representative print-in-place joint coupon using the intended material, orientation, nozzle and layer settings. A separate pin-fit test does not establish break-free behavior. |
| OBSERVED FACT claimed: the snowflake hangs securely, and the tree can be lifted by its star | Show the finished attachment and the stated handling. That does not establish a rated load or suitability as a child's toy. |
| OBSERVED FACT claimed: the Layerling and earlier-video links are in the description, and the named end screen appears | The published description, linked videos and final edit. These are production checks, not web-verifiable personal facts in this folder. |

The geometric settings not challenged above are design choices, not independently established measurements of the unseen objects. Keep ordinary first-person observations once the corresponding footage confirms them; there is no need to hedge every descriptive sentence.
