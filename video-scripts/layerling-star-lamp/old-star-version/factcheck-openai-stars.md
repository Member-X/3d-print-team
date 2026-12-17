# Fact-check: Make a Star Lamp in Free Browser CAD

## 1. Overall verdict

The four main tool explanations are broadly supported, but the script isn't ready to publish as a reproducible build. The room-wide star projection, hardware dimensions, shade alignment, cable assembly, missing subtraction step, and claimed causes of loft failures need correction or direct evidence. There are **6 MUST FIX, 8 SHOULD FIX, and 1 OPTIONAL findings** below.

Reviewed on November 23, 2026. Scope: all narration and proposed visuals, excluding the setup header as requested. Only the script and prompt were present; no model, slicer project, photographs, or footage were supplied. Web searches, official documentation, manufacturer drawings, and repository source were inspected; no CAD application, slicer, printer, or physical experiment was run. Source-code links are pinned to the inspected commit, `e18280e94c08de24703a73bfd0f41b7e48c50b42`; they establish implementation, not successful execution of this particular model. “UNVERIFIABLE” identifies evidence gaps, not proof that a statement is false.

## 2. Findings, ordered by severity

### M1. The central promise of room-wide star projection is unverified

**Script:** HOOK: “This little lamp throws stars across the whole room.” REVEAL visual: “Stars across the walls and ceiling.”

**Grade: MUST FIX. Label: HYPOTHESIS. Evidence: university optics teaching documentation; manufacturer drawing. Status: UNVERIFIABLE for this lamp.**

An extended light source produces blurred shadow boundaries. The kit is a broad light disc, and the script supplies no optical measurements or footage establishing recognizable stars at room distances. Glowing star-shaped openings on the shade don't establish star-shaped projections on a wall. The open top permits direct ceiling illumination but doesn't itself create a star pattern. These are reasons to test the promise, not grounds to declare projection impossible.

**Replacement:** “This little lamp has a shade full of stars. Let's build it, then see how it lights the room.”

**Visual correction:** Show the real unaltered reveal. Retain the original promise only if the actual lamp clearly produces that result, with the wall distance apparent.

**Sources:** [University of Colorado, source size and shadow sharpness](https://physicslabs.colorado.edu/demos/optics/geometrical-optics/); [University of Washington, extended-source aperture diagrams](https://courses.washington.edu/phys428/2016/Lecture03.pdf); [Bambu Lab dimensional drawing](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_18831c7b-f488-4363-9d08-0e218969ae94.png?v=1735886651).

### M2. The precise hardware dimensions aren't established for the named kit

**Script:** THE LIGHT: “Bambu Lab's LED Lamp Kit ... fifty nine and a half millimeters across and eight point three thick.” Visual: kit photograph with measurements.

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation and drawing. Status: conflicting specifications; the script's exact dimensions are UNVERIFIABLE.**

Bambu's EU listing gives 59 × 8 mm, while its linked drawing gives diameter 60 mm and thickness 8 mm. Another manufacturer storefront still lists 59 × 18 mm. None establishes 59.5 × 8.3 mm. Don't silently replace the script with one conflicting nominal specification: measure the actual unit, including adhesive and cable exit, and identify its model. A photographed caliper measurement would justify unit-specific dimensions. The drawing does support a side cable, inline button unit, and USB-A plug. Adhesive mounting avoids aligning screws; that doesn't mean the hardware lacks screw mounting provisions.

**Replacement:** “I'm designing around this LED lamp kit. Measure your own disc and adhesive pad before copying the pocket dimensions. Kits and published measurements can differ.”

**Visual correction:** Label actual measurements as measured values, not manufacturer specifications. Show the product identity and the thickness measurement's reference faces.

**Sources:** [Bambu EU specifications and supplied tape](https://bambulab-eu.myshopify.com/products/led-lamp-kit-001); [Bambu drawing](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_18831c7b-f488-4363-9d08-0e218969ae94.png?v=1735886651); [conflicting Bambu global listing](https://bambu-lab-global.myshopify.com/products/led-lamp-kit-001).

### M3. Rotating only the shade prevents the intended octagonal fit

**Script:** LOFT THE SHADE: “Then turn it twenty two and a half degrees, so a flat face points straight at you.” ASSEMBLY: “Drop the shade over the ring.”

**Grade: MUST FIX. Label: CALCULATION. Evidence: polygon and loft source code; independent geometry.**

The earlier seat and ledge aren't rotated. Under the documented default corner-forward orientation, rotating only the shade by 22.5° puts seat corners against shade flats. The seat's corner radius is 38.3 mm, but the shade's inside apothem at its bottom is only 35.879 mm: about 2.421 mm of interference. The later 45° rotation doesn't remove this mismatch because an octagon repeats every 45°. The shade can fit only after its orientation is matched to the seat; the instruction and final assembly visual must show that.

**Replacement:** “Turn the shade twenty two and a half degrees around the vertical axis. Turn the whole base by the same amount so their octagons match.”

**Visual correction:** Show both parts sharing the same orientation in the assembly view. Use physical rotation, not a flat-forward sizing option that changes the dimension reference.

**Sources:** [Polygon dimensions and orientation](https://layerling.com/guide/shapes.html); [polygon footprint source](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/regularPolygonFootprint.ts); [loft inner-outline source](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/loftGeometry.ts#L602).

### M4. The assembly path must pass the button box as well as the USB plug

**Script:** HULL THE PLUG SLOT: “I'll feed the plug end down through the base and out the back.” ASSEMBLY repeats this. Slot: 10.5 mm circles, 7 mm apart.

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer drawing and independent assembly geometry. Status: successful passage is UNVERIFIABLE.**

For a permanently attached cable, feeding the plug through a closed hole also requires the inline button box to follow before the disc can sit in the pocket. The manufacturer drawing shows that box. Its 45 mm length alone doesn't prove it won't pass end-first, but neither its passing cross-section nor the plug's complete molded housing has been checked against this slot. The nominal slot is 17.5 × 10.5 mm only if 7 mm is the center spacing. Rounded ends further constrain what fits. The slot's height and position, underside groove width/depth, cable bend, and connection between cuts are unspecified. A round hole could pass a USB plug too; a slot is a compact choice, not a necessity.

**Replacement:** “The slot has to pass the whole plug and the inline button box. Measure both first, then check they pass before sticking the light down.”

**Visual correction:** Show both components passing through, followed by the cable settling below the foot. Dimension the final slot and groove. If the controller can't pass, redesign an open cable-loading route; don't imply viewers should cut the cable.

**Sources:** [Bambu cable and controller drawing](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_18831c7b-f488-4363-9d08-0e218969ae94.png?v=1735886651); [Hull implementation](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/editorBooleans.ts#L2513). Passage requirements are an inference from the assembly described, not a reported hardware test.

### M5. The slot and groove never get subtracted in the stated workflow

**Script:** HULL THE PLUG SLOT ends after positioning the hole slot and hole box. HALFWAY CHECK immediately says, “That's the whole base.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: official software documentation.**

A hole object doesn't remove material merely by overlapping a solid. The base was grouped before these new cutters existed. The workflow needs a final Group operation involving the base, slot, and underside groove, with cutters extending through the intended material. The proposed visual currently omits it too.

**Replacement:** “Extend the slot through the base and join it to the bottom groove. Select both holes and the base, then Group to cut them out.”

**Visual correction:** Show that selection and Group operation, then a section confirming an uninterrupted cable path.

**Source:** [Layerling, solids and holes: Grouping](https://layerling.com/guide/solids-and-holes.html).

### M6. The loft-failure section presents an unproven diagnosis as fact

**Script:** WHERE LOFT HIT ITS LIMITS: “Two things caused it ... when I set the box to match it, the loft broke. An octagon fits a square box, so it works.” Also the claims about open polygon-to-circle walls and failed twisted cuts; HOOK/PROMISE promise a tool limitation.

**Grade: MUST FIX. Label: HYPOTHESIS. Evidence: official documentation and source code; no supplied reproduction. Status: claimed incidents and causes are UNVERIFIABLE.**

The regular-hexagon bounding-box observation is valid in the usual orientation, but it doesn't establish a cause of failure. Current documentation supports mixed outlines, walls, and twist; the source handles polygon footprints and inner contours. That doesn't prove this particular attempt succeeded, nor does it rule out version-specific bugs. Broken-looking surfaces, open mesh edges, and failed Boolean cuts are different observations. A failed cut doesn't identify which feature caused it. No version, failing file, diagnostic output, or controlled comparison is provided. An unrelated issue report about an imported open STEP model isn't evidence for these loft claims.

**Replacement for the causal passage:** “My first plan was a six-sided shade with a round top. For this build, I'm using octagons at both ends instead. The base keeps the circle-to-octagon transition, where it's solid. A hexagon's rectangular bounding box doesn't, by itself, explain a failed loft. If a version gives you trouble, save the file and note the version number. Try changing one setting at a time. That helps separate a particular failure from a general limit of the tool.”

If actual failure recordings exist, retain the personal account with its version, but replace “Two things caused it” with “These changes got my particular design working.” Use that wording only after confirming the account. Update the hook and promise to match; otherwise say, “I'll also explain why I chose these simpler shapes.”

**Visual correction:** Show authentic failing geometry and its actual diagnostic, or remove the error-message reenactment. Don't use a display artifact as proof of open geometry.

**Sources:** [Layerling Loft documentation](https://layerling.com/guide/threads-and-mechanics.html); [loft construction source](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/loftGeometry.ts); [polygon footprint source](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/regularPolygonFootprint.ts). [Discussion #346](https://github.com/henmedia/layerling/discussions/346) is a weaker issue/discussion report about imported geometry, not confirmation of this script's diagnosis.

### S1. Clearance makes the pocket deeper, defeating the stated flush position

**Script:** THE LIGHT: “flush with the top.” CUT OUT: a 9 mm stand-in with its top aligned to the ring, using 0.4 mm clearance.

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: clearance documentation and independent arithmetic.**

Clearance grows the cutter on every side, including its bottom. With the ring top at 36 mm, the 9 mm stand-in starts at 27 mm; the enlarged cutter reaches 26.6 mm. The resulting recess is 9.4 mm deep. A light-plus-pad stack actually measuring 9 mm would sit 0.4 mm below the ring, not flush. The assumed pad thickness is itself unverified.

**Replacement:** “Measure the light with its adhesive pad. Give the stand-in that height, then raise its top point four millimeters above the ring before cutting.”

**Visual correction:** Show this vertical allowance and the resulting floor, rather than depicting only a sideways gap. Recalculate after confirming the real hardware.

**Source:** [Layerling Cut out clearance](https://layerling.com/guide/solids-and-holes.html).

### S2. The seat clearance varies over its height and doesn't guarantee an easy fit

**Script:** THE SHADE SEAT: “inside ... about seventy eight across the points ... seventy six point six ... a few tenths ... enough ... easily without rattling.”

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: loft source code; official fit-test documentation.**

“About 78” is a reasonable rounded description, but subtracting 4 mm from the corner diameter isn't the exact wall-offset calculation. The source offsets polygon sides inward. The inner corner diameter is approximately 77.670 mm. With matching orientations, the 76.6 mm seat has about 0.494 mm clearance per flat at the shade's bottom, falling to 0.178 mm at the top of the 6 mm seat because the shade tapers. That's not one uniform gap “all the way round” throughout the engagement. Nominal geometry alone can't establish easy assembly or absence of rattling.

**Replacement:** “The opening is about seventy seven point seven across the points. This seat leaves less clearance near its top, so print a short fit test.”

**Visual correction:** Replace the single generic gap label with “about 0.49 mm per flat at bottom; 0.18 mm at seat top.” Mark these as nominal CAD clearances.

**Sources:** [Loft polygon inset source](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/loftGeometry.ts#L602); [Layerling fit-test guidance](https://layerling.com/guide/printing.html).

### S3. The smoothing control's name and endpoint behavior need correction

**Script:** LOFT THE BASE: “Now the S-curve setting ... Turn it up and the sides leave both ends straight up ... Sixty percent...” Visual: “S-curve slider.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: English interface source and interpolation source code.**

The current English label is “Smooth transition (%).” Vertical endpoint tangents are the 100% endpoint behavior; 60% blends that curve with the straight transition and retains nonzero endpoint slope. A curved flare at 60% is supported. “Like a cone” is an acceptable analogy for a straight transition, but the circle-to-octagon result isn't literally a cone.

**Replacement:** “Now set Smooth transition to sixty percent for a soft flare. At one hundred percent, the sides leave both ends straight up.”

**Visual correction:** Use the actual control name and avoid drawing vertical end tangents at 60%. The other current names are “Circle / ellipse,” “Bottom Corners,” “Top Corners,” and “Wall Thickness (0 = solid).” Short explanatory labels are fine, but a recreated menu should match the interface.

**Sources:** [English interface labels](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/messages.en.ts); [smoothing interpolation](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/loftEase.ts).

### S4. Pattern placement and repeated Punch orientations need explicit references

**Script:** STARS: eight stars 15 mm apart, second column 14 mm sideways and 7.5 mm up. PUNCH: “Turn the stars to face the side ... Then turn the shade forty five degrees and punch both directions once more.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: Pattern documentation, Punch source code, and geometry calculations.**

The counts work, but horizontal centering and starting height are missing. The narrowest outer face is only about 25.26 mm wide. A centered two-column pattern occupies 22 mm; a first column on the face center followed by another 14 mm to one side spills past that face. The bottom stars must also clear the seat. After the X punch, the stars still face sideways: changing the Punch axis to Y alone would use their edge-on outline. Each pass needs a matching punch orientation and a centered pivot. Also set Punch clearance explicitly to zero to preserve the intended star outline.

**Replacement:** “Center the two columns together on the face, clear of the seat. For each punch, face the stars along the chosen axis. Keep clearance at zero.”

**Visual correction:** Show Count 8 including the original, vertical center spacing 15 mm, columns centered at −7 and +7 mm. One workable proposed placement puts the first star center 14 mm above the shade bottom and the second column 7.5 mm higher. Show 90° turns about the vertical axis and restored front-facing stars for each Y pass. These are geometric corrections, not tested application steps.

**Sources:** [Pattern controls](https://layerling.com/guide/select-and-arrange.html); [Punch projection source](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/punchTool.ts).

### S5. The support-free explanation misidentifies bridges and overpromises print quality

**Script:** PRINTING: “The tops of the cable slot and the pocket are short bridges, so it doesn't need supports ... The star points are small enough to bridge cleanly.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: printer-manufacturer bridging guidance and described geometry. Status: these prints are UNVERIFIABLE.**

An upward-open pocket has no roof to bridge. A vertical through-slot also has no roof across its open mouth. The underside cable groove may have a ceiling that needs bridging, depending on its final geometry. Star openings combine sloping overhangs and closing spans; “small points” alone doesn't establish clean printing. Printer, material, cooling, layer height, orientation, and the actual toolpath matter. A successful recorded print could support a specific first-person result.

**Replacement:** “The pocket and vertical slot are open at the top. Check the underside groove and star openings in the slicer, then test them without supports.”

If footage confirms success, use: “Both parts printed without supports on my setup. Here's how the cable groove and star openings came out.” Show the material and relevant settings.

**Visual correction:** Identify the underside groove ceiling in section, and show genuine close-ups of its underside and the star tips.

**Source:** [Prusa, Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802).

### S6. Use “Print check,” and don't equate one Boolean cut with a printability test

**Script:** “After a loft, run Check print, or try one quick cut. If it fails, simplify the loft...” Visual: “Check print panel.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official software documentation and interface source.**

The English command is “Print check.” It checks multiple geometric conditions, including open meshes, thin walls, and overhangs. A test cut checks one operation; it neither measures every printability issue nor establishes the cause of failure. A warning can concern orientation or support rather than a defective loft. Passing either check doesn't demonstrate physical fit, optical performance, or successful printing.

**Replacement:** “Run Print check and read any warning. A quick cut checks the Boolean operation. Inspect the slicer preview before committing to the full print.”

**Visual correction:** Show the actual warning category and command name, rather than treating any failure as proof that Loft is broken.

**Sources:** [Layerling printing checks](https://layerling.com/guide/printing.html); [English command and diagnostic labels](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/messages.en.ts#L1188).

### S7. Light color doesn't guarantee a glowing 2 mm wall

**Script:** PRINTING: “Print the shade in white or a light color, so the walls glow and the stars stand out.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: filament-manufacturer technical article. Status: this material's optical result is UNVERIFIABLE.**

Light transmission depends on the particular filament and printed thickness, not just its visible color. The source distinguishes different filaments' transmission and recommends translucent filament for backlighting. A glowing wall and a high-contrast projected pattern are also different goals; don't assume one establishes the other.

**Replacement:** “Try a translucent white filament, and test a two-millimeter sample with this light. The amount of glow depends on the filament.”

**Visual correction:** Show the actual material and sample at the stated thickness before promising the finished glow.

**Source:** [Prusa, filament transparency and backlighting](https://blog.prusa3d.com/lets-play-with-filament-transparency-how-to-make-amazing-lifelike-color-photos-with-just-a-simple-color-change_104338/).

### S8. Specify the power requirement and bound the material-safety claim

**Script:** ASSEMBLY: “Plug it into a USB charger.” PRINTING specifies color but no material.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer electrical/use specifications and filament guidance.**

The named kit is specified for 5 V DC, 3 W, indoor use at room temperature, and protection from water. State 5 V rather than leave power entirely implicit. The assembled lamp's operating temperature and actual filament are unknown, so this review can't establish thermal suitability. Prusa notes PLA can soften above 140°F (60°C); that isn't a measured temperature of this lamp or a universal safe operating threshold. There's no basis here to claim an imminent fire risk or to ban PLA categorically.

**Replacement:** “Use a five-volt USB supply rated for this kit. Keep it indoors and dry, and make sure the cable isn't pinched underneath.”

**Visual correction:** Show the specified supply and actual filament. Before release, check the assembled design's temperatures against that material and adhesive's limits; report any temperatures Fahrenheit first, then Celsius.

**Sources:** [Bambu electrical specifications and use notes](https://bambulab-eu.myshopify.com/products/led-lamp-kit-001); [Prusa PLA temperature limitation](https://help.prusa3d.com/article/pla_2062).

### O1. “Every part” from “four tools” is an overstatement

**Script:** HOOK: “Every part of it came out of four tools...” The tutorial also uses primitives, Pattern, Group, transforms, and purchased hardware.

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: internal script comparison; official software documentation.**

Four featured operations is a fair organizing device. “Every part” makes the claim unnecessarily literal, especially when the light is purchased.

**Replacement:** “We'll design the printed parts around four main tools in a free CAD program that runs in your browser.”

**Visual correction:** Keep the four-tool title card; it accurately identifies the featured operations.

**Source:** [Layerling overview and available tools](https://layerling.com/).

## 3. Claims that check out

These are source-supported, not independently demonstrated on the supplied design. Numerical build choices don't need external endorsement; their consequences are checked below.

| Claim or visual | Label and evidence | Result and source |
|---|---|---|
| Layerling is free browser CAD | OBSERVED FACT; official documentation | Supported by the [official site](https://layerling.com/). |
| Loft joins bottom and top outlines; circles and polygons are available | OBSERVED FACT; official documentation | Supported by the [Loft guide](https://layerling.com/guide/threads-and-mechanics.html). |
| A positive Loft wall makes a tube open at both ends | OBSERVED FACT; documentation and source code | Supported by the [guide](https://layerling.com/guide/threads-and-mechanics.html) and [inner-contour implementation](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/loftGeometry.ts#L602). Ceiling brightness remains a demonstration question. |
| An adhesive pad can avoid screw alignment; cable exits the side and includes a button unit and USB plug | OBSERVED FACT; manufacturer documentation/drawing | The [listing](https://bambulab-eu.myshopify.com/products/led-lamp-kit-001) supplies double-sided tape; the [drawing](https://cdn.shopify.com/s/files/1/0584/7236/6216/files/MH001_18831c7b-f488-4363-9d08-0e218969ae94.png?v=1735886651) shows the cable arrangement. |
| Cut out keeps the part and cuts an enlarged copy from the body | OBSERVED FACT; official documentation | [Supported](https://layerling.com/guide/solids-and-holes.html). Check panel roles; the smaller body is selected as the part automatically, rather than relying solely on click order. |
| Hull of two equal parallel cylinders gives a rounded slot; all-hole inputs remain a hole | OBSERVED FACT; source code and repository test definitions | Explicitly implemented in [editorBooleans.ts](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/editorBooleans.ts#L2513) and covered by [test definitions](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/tests/e2e/hull.e2e.ts). Tests were read, not run. Hull is a convex envelope, not a general fillet operation. |
| Five-point Star and inner-size adjustment exist | OBSERVED FACT; interface source | Current labels are “Points” and “Inner dimension” in the [English interface](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/messages.en.ts). Reducing the inner dimension deepens the notches. |
| Pattern can repeat vertically; eight plus eight gives sixteen | OBSERVED FACT and CALCULATION; official documentation | [Pattern](https://layerling.com/guide/select-and-arrange.html) supports vertical spacing; count includes the original. Arithmetic: 8 × 2 = 16. |
| Punch uses the projected outline, requires no contact, passes through, and preserves the punch | OBSERVED FACT; documentation and source code | Supported by the [guide](https://layerling.com/guide/solids-and-holes.html) and [projection implementation](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/punchTool.ts). X/Y direction labels match the script. |
| Cut out and Punch panel role labels | OBSERVED FACT; interface source | “Part (stays),” “Body to cut,” “Punch (stays),” “Body to punch,” “Clearance,” and “Direction” match the [English strings](https://github.com/henmedia/layerling/blob/e18280e94c08de24703a73bfd0f41b7e48c50b42/apps/web/src/lib/messages.en.ts). |
| Export for slicing is available | OBSERVED FACT; official documentation | [Official overview](https://layerling.com/) supports STL and 3MF export. The particular export and print remain unverified. |

## 4. Calculations rechecked

All entries below are **CALCULATION**, performed independently from the stated dimensions and inspected geometry rules. Dimensions are millimeters unless otherwise noted. Assume concentric regular octagons, identical wall settings at both ends, no twist, zero shade smoothing, and matched seat/shade orientation unless expressly stated otherwise.

1. **Vertical stack.** Loft: 0 to 24. Ledge: 24 to 24 + 6 = **30**. Seat: 30 to 30 + 6 = **36**. A shade resting on the ledge starts at 30, so its top is 30 + 140 = **170** above the table. The seat engages the shade's bottom 6 mm. The script's component-height graphics agree with this stack.

2. **Pocket diameter and depth.** Diameter after 0.4 mm clearance: 59.5 + 2(0.4) = **60.3**. Unexpanded stand-in bottom: 36 − 9 = **27**. Expanded bottom: 27 − 0.4 = **26.6**. Recess depth from the ring top: 36 − 26.6 = **9.4**. If the assembly is 8.3 + 0.7 = **9.0**, its top is 26.6 + 9 = **35.6**, or **0.4 below** the ring. The 0.7 pad thickness is only implied by the script, not verified. Raising the stand-in by 0.4 before applying clearance restores a nominal 9 mm recess.

3. **Octagonal inside dimension.** Let c = cos(22.5°) = **0.92387953**. Bottom outside apothem: (82/2)c = **37.879061**. Inside apothem with a 2 mm horizontal wall offset: 37.879061 − 2 = **35.879061**. Inside across flats: 2(35.879061) = **71.758122**. Inside across points: 2(35.879061)/c = **77.670431**, equivalently 82 − 4/c. The shortcut 82 − 4 = 78 overstates this corner diameter by **0.329569**.

4. **Seat clearance through the taper.** Seat apothem: (76.6/2)c = **35.384586**. Bottom flat clearance: 35.879061 − 35.384586 = **0.494475 per side**. At height 6, the shade's outside corner diameter is 82 − (82 − 66)(6/140) = **81.314286**. Its inside apothem is (81.314286/2)c − 2 = **35.562302**. Remaining flat clearance: 35.562302 − 35.384586 = **0.177716 per side**. At the bottom, the corner-radius difference is (77.670431 − 76.6)/2 = **0.535216**, a different reference from the flat-normal gap. Don't interchange those measurements.

5. **Misaligned seat.** With a relative 22.5° rotation, seat corners extend 76.6/2 = **38.3** from the center into shade flats. Bottom interference: 38.3 − 35.879061 = **2.420939**. At seat-top height it rises to 38.3 − 35.562302 = **2.737698**. This exceeds the intended clearance by millimeters.

6. **Polygon angles and references.** One octagon sector: 360°/8 = **45°**. Corner-forward to flat-forward: 45°/2 = **22.5°**. All these rotations are around the vertical axis through the shade center, not tilts from the workplane. For an ordinarily oriented regular hexagon, across-flats/across-points = cos(30°) = **0.8660254**; its rectangular bounding box is expected and isn't proof of invalid geometry.

7. **Shade taper.** Corner-radius reduction: (82 − 66)/2 = **8** over 140 mm. Flat-normal reduction: 8c = **7.391036**. The face slope is arctan(7.391036/140) = **3.022° from vertical**, or **86.978° from horizontal**. This supports “gentle taper”; it doesn't predict the star-opening overhangs.

8. **Hull slot.** With equal diameter d = 10.5 and center spacing s = 7, end-to-end length is d + s = **17.5**, width **10.5**, end radius **5.25**. If “7 apart” instead meant an edge gap, center spacing would be 10.5 + 7 = 17.5 and slot length would be **28**. Explicitly label center spacing. Neither calculation proves that a rectangular molded plug or controller fits the rounded opening.

9. **Pattern count and occupied height.** Eight centers at pitch 15 have seven intervals: (8 − 1)15 = **105**. With an 8 mm vertical envelope, one column occupies at most **113**. The second column's 7.5 mm offset gives a combined envelope of 105 + 8 + 7.5 = **120.5**. Remaining height: 140 − 120.5 = **19.5**, or **9.75** margin at each end if centered. With the proposed first center at 14, the lower edge is 14 − 4 = **10**, and the highest upper edge is 14 + 105 + 7.5 + 4 = **130.5**. Confirm the actual five-point star's measured bounding box rather than assuming “across” defines both axes.

10. **Pattern width and face coverage.** Two 8 mm envelopes with centers 14 apart occupy **22** across. Top outer face width is 66 sin(22.5°) = **25.257107**. Top inner corner diameter is 66 − 4/c = **61.670431**, giving inner face width **23.600252**. A centered zero-clearance pattern fits within these conservative widths; an offset pattern isn't guaranteed to. Two opposite faces per successful pass × four passes = **8 faces**. Sixteen complete holes per face × eight faces = **128 star openings**, provided cuts stay on their intended faces and don't overlap. The on-screen sixteen refers to the punch template, not the entire shade.

11. **Smoothing.** The source uses f(t) = (1 − s)t + s(3t² − 2t³). Thus f′(t) = 1 − s + s(6t − 6t²). At either endpoint, f′ = **1 − s**. For 60%, this is **0.4**, not zero; at 100%, it is **0**. Vertical end tangents therefore aren't the stated 60% behavior.

12. **Electrical and temperature arithmetic.** From the manufacturer's nominal 3 W and 5 V, I = P/V = 3/5 = **0.6 A**; this isn't a measurement of startup or controller behavior. The report's material example converts as 60 × 9/5 + 32 = **140°F (60°C)**. The script contains no explicit temperatures, so it has no Fahrenheit-first violation as written.

13. **Timeline consistency.** The section headings and chapter list agree where they share entries. The outro starts at 10:50 = **650 seconds**; the finished video must run longer if it includes that outro. No contradictory end time appears in the narration or visuals. Actual spoken duration and the “about a minute” assembly time aren't derivable from these chapter labels.

## 5. What cannot be verified without a real demonstration

The following are **HYPOTHESIS or unverified first-person reports**, unless identified as a calculation above. None was demonstrated during this review.

- **Optical reveal:** recognizable projected stars on walls and ceiling, room coverage, brightness, contrast, and 2 mm wall glow. Show the actual lamp, filament, wall distance, and unaltered result. Bright star holes seen directly aren't a projection test.
- **Hardware and assembly:** exact disc dimensions, pad thickness, controller/plug passage, cable exit and bending space, no pinching, a flat resting base, shade fit, rattling, easy removal, and the one-minute claim. Measure and dry-fit the actual complete cable assembly before applying adhesive.
- **Print outcome:** support-free success, clean star tips and groove bridges, bed adhesion, and the claimed dark-gray base print. A timelapse alone doesn't establish underside quality or tell viewers the settings. Supply close-ups and the slicer project/settings for the recorded print.
- **CAD outcome:** successful construction, cuts, export, and final closed geometry for these exact dimensions. Source-code inspection supports feature behavior, not this model's execution. The proposed menu graphics can be checked against current names, but their actual implementation in the finished video wasn't available.
- **Loft failures and causation:** provide the original failing files, application version, diagnostic messages, and a comparison changing one relevant variable at a time. A successful octagonal replacement doesn't by itself establish why a hexagonal version failed.
- **Stability and thermal suitability:** a 110 mm foot is dimensionally wider than an 82 mm shade base, but mass distribution and cable pull determine tipping behavior. Check operating temperatures in the complete lamp against the actual material and adhesive specifications. A brief reveal or touching the housing isn't a complete thermal assessment.

No additional demand to hedge supported basics is warranted. The subjective comparisons and invitations to comment aren't factual problems; the issues above concern identifiable claims, missing operations, geometry, and demonstrable results.
