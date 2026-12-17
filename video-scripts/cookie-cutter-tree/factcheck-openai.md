# Fact-check: drawing to Christmas-tree cookie cutter

## 1. Overall verdict

The core Layerling workflow, cutter defaults, mirroring explanation and imprint arithmetic are supported by current official documentation and source code. Before publication, fix the food-contact assurance, tracing instructions, short-ring demonstration and extrusion-line claim, and substantiate the first-person print and bake results. The remaining changes concern overstated guarantees, measurement references and visual clarity, rather than the video's central idea.

Reviewed on 24 November 2026. Scope: every factual assertion in the narration and every proposed visual, excluding setup-header claims as independent evidence. Only `script.md` and `prompt.md` were present; no drawing, model, slicer project, screenshots or baking clips were available. I searched the web and read official sources and public source code; I did not run Layerling, a slicer, a printer or a baking experiment. The Layerling code links below pin commit `247df6cdf7bae0a6e54063fd1139b800a896edda`, dated 24 November 2026. A documented feature is not proof that this particular project used it successfully.

**Finding counts: 5 MUST FIX, 9 SHOULD FIX, 3 OPTIONAL.** Labels distinguish sourced observations, independent calculations, interpretations and untested hypotheses. Manufacturer blogs and baking-company articles are identified as such; they are guidance, not independent controlled studies. No forum or issue report is used to establish a finding.

## 2. Findings, ordered by severity

### M1. Food-contact precautions do not establish that this cutter is safe

**Script:** KEEP IT FOOD FRIENDLY: “A cookie cutter is one of the lowest risk things you can print for the kitchen.” Also the filament/nozzle/washing paragraph and its checklist; OUTRO repeats hand washing.

**Grade: MUST FIX. Label: INTERPRETATION.**

**Why:** The comparative risk ranking is **UNVERIFIABLE**: no comparative study or quantified risk assessment was found. Brief contact is relevant, but does not establish safety. Bambu explicitly distinguishes compliant filament ingredients from the suitability of a finished print, which depends on equipment cleanliness, processing and use. Prusa's manufacturer guidance identifies nozzle contamination and difficult-to-clean surfaces as additional concerns. Neither is a test of this cutter. Stainless steel can address one contamination source; it does not certify the print. Filament paperwork must cover the actual formulation/color and intended contact conditions, rather than merely identifying the base polymer. The supplied narration provides no such paperwork for the cutter shown.

Warm soapy washing is supported as ordinary cleanup, but the checklist currently reads as a sufficient food-safety recipe. Raw flour and dough can carry pathogens; baking footage cannot establish cleanability or chemical migration safety. Do not substitute the equally unsupported claim that every FDM print is inherently unsafe or that layer lines invariably harbor bacteria.

**Replacement for the section's safety advice:**

> This cutter only touches dough briefly, but that doesn't prove it's food safe. Choose filament with food-contact documentation covering its color and intended use. A clean stainless steel nozzle helps avoid contamination from brass that can contain lead. Filament paperwork doesn't certify the finished cutter. Its surface and cleaning matter too. Wash it before and after use, rinse well, and don't reuse it if food remains trapped or the surface is damaged. Keep PLA out of the dishwasher. It softens around 140 degrees Fahrenheit, or 60 Celsius. Raw dough can carry germs, so don't taste it.

**Visual correction:** Add “FILAMENT PAPERWORK ≠ FINISHED-PART CERTIFICATION” and “CLEAN BEFORE AND AFTER USE.” Keep Fahrenheit first. The earlier companion video may provide detail, but cannot replace this distinction in the present video.

**Sources:** [Bambu manufacturer blog: material certification versus finished prints](https://blog.bambulab.com/introducing-bambu-lab-pla-pure-a-filament-made-for-printing-where-you-live/); [Prusa technical documentation: food-safe FDM printing](https://help.prusa3d.com/article/food-safe-fdm-printing_112313); [Prusa manufacturer blog: nozzle contamination](https://blog.prusa3d.com/how-to-make-food-grade-3d-printed-models_40666/); [FDA documentation: contact conditions](https://www.fda.gov/food/packaging-food-contact-substances-fcs/food-types-conditions-use-food-contact-substances); [FDA documentation: handling flour safely](https://www.fda.gov/food/buy-store-serve-safe-food/handling-flour-safely-what-you-need-know).

### M2. A marker outline can trace as a hollow shape, and Apply is missing

**Script:** TRACE THE DRAWING: “Draw it with a thick, dark marker on white paper…”; “Then click Trace”; “When it looks right, finish the sketch.” Visual ends with “a flat tree body.”

**Grade: MUST FIX. Label: INTERPRETATION.**

**Why:** Layerling traces contrasting regions, not the intended meaning of a drawing. A thick closed marker line surrounds a white region. With holes retained, that can become a narrow ring rather than a filled tree, producing an unintended inner cutter wall. The documentation also specifies **Apply** to transfer the preview into sketch geometry. The current sequence skips it. This is a workflow risk inferred from documented behavior, not an observed failure in the absent project.

**Replacement spans:**

> Draw a solid dark silhouette on white paper, then photograph or scan it.

> Click Trace and choose Dark shape. For this solid tree, switch Keep holes off and check the preview.

> When the outline looks right, click Apply, then finish the sketch.

**Visual correction:** Show a filled silhouette, “Keep holes” off for this tree, the Apply click, and the resulting filled body. Retain genuine holes when demonstrating the later letter example.

**Sources:** [Layerling documentation: reference images and tracing](https://layerling.com/guide/sketches.html); [Layerling source code: cutter construction from inner and outer outlines](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts).

### M3. The short test ring cannot establish full-cutter dough performance

**Script:** TEST THE OUTLINE FIRST: “Turn the cutter's height down to two or three millimeters…”; “It prints in a few minutes”; “Lay it on your drawing, or press it into some dough, and see if the size and the thin parts look right.”

**Grade: MUST FIX. Label: CALCULATION.**

**Why:** With a 2 mm rim left unchanged, a 3 mm wall projects only 1 mm beyond the rim, and a 2 mm wall projects zero. Neither can cut the earlier 5 mm dough fully without the rim contacting it. If the entire bundle is scaled vertically instead, the rim and other geometry change too, so it still isn't the final cutter's release or stiffness test. The specified tool panel has no general cutter-height control: height is edited afterward through part properties. “A few minutes” is **UNVERIFIABLE** without a slice or timed print.

The overlay also needs the same scale and handedness. A mirrored cutter viewed rim-down will not align with an unmirrored drawing. A paper overlay checks shape and dimensions, not whether the neck survives lifting or baking.

**Replacement:**

> For a quick size check, print a shallow outline ring. Check its estimated time in your slicer. Compare it with a full-size drawing, facing the same way. This checks the outline, not how the finished cutter releases dough. Test the full-height cutter before judging the thin parts.

**Visual correction:** Label “SIZE CHECK ONLY,” use a verified 100% scale drawing, show matching orientation, and identify exactly which part's height changes. Do not depict a 3 mm cutter cleanly cutting through 5 mm dough with an unchanged 2 mm rim.

**Sources:** [Layerling source code: dimensions, rim and height limits](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts); [Layerling panel source: available controls](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/components/workplane/CookieCutterPanel.tsx); [Layerling documentation: checking dimensions on paper](https://layerling.com/guide/printing.html). Arithmetic appears in section 4.

### M4. The cutting edge is about one extrusion line wide

**Script:** PRINT IT: “The cutting edge is only a couple of lines wide…”

**Grade: MUST FIX. Label: CALCULATION.**

**Why:** The stated edge is 0.4 mm. Bambu Studio's common profile specifies 0.42 mm outer-wall width, inherited through the P2S Standard profile chain. Thus 0.4 / 0.42 ≈ 0.95 line widths, not two. Exact top-layer paths depend on the taper, layer positions and wall generator, so do not promise an exact path count without viewing the actual slice. The thicker 1.2 mm wall below must not be confused with the cutting edge.

**Replacement:**

> The cutting edge is about one extrusion line wide, so check that the final layers form a clean, continuous edge.

**Visual correction:** Show actual top-layer toolpaths. Do not draw two ordinary-width beads inside a 0.4 mm edge.

**Sources, all source code:** [Bambu common process settings](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_common.json); [single-extruder parent](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_single_common.json); [0.20 mm parent](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_single_0.20.json); [P2S Standard profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20P2S.json).

### M5. First-person results and the bake-test promise await evidence

**Script:** HOOK: “Twenty minutes of printing later, it was a cookie cutter.” ONE TOOL: “the defaults made a good cutter on the first try.” PRINT IT: “Mine only flagged the tiny steps in the fillets”; “the estimate was about nineteen minutes and ten grams.” THE BAKE TEST contains an unfilled narration placeholder. Corresponding visuals promise actual prints, slicer results and cookies.

**Grade: MUST FIX. Label: INTERPRETATION. Status: UNVERIFIABLE for this production.**

**Why:** These are personal observations that public sources cannot confirm. A slicer estimate isn't a measured print time; a plausible rounded duration doesn't supply the missing evidence. Source code confirms stepped fillet geometry, but not the warning output for this model. “Good cutter” and “first try” require the actual result and production history. The bake chapter cannot remain a placeholder in a finished narration.

**Replacement pending evidence:**

> This drawing is designed to become a cookie cutter in about twenty minutes of printing.

> These are the starting settings. The bake test will show how this shape works with our dough.

> Run Print check, inspect any warnings, then check your slicer's time and filament estimates.

For the final bake chapter, write only what the supplied clips establish. There is no honest outcome sentence to supply yet. Keep the original first-person statements if matching records later substantiate them; do not turn these provisional alternatives into claims of completed tests.

**Visual correction:** Use captured results for the actual final model. Mark time and mass as estimates. Do not animate an invented successful test or warning panel as evidence.

**Sources:** Primary evidence required is the creator's project, slice and footage, none supplied. [Layerling documentation describes Print check, not this project's result](https://layerling.com/guide/printing.html); [source code confirms stepped fillets only](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts).

### S1. “Any shape you can draw” overpromises

**Script:** HOOK: “you can do the same with any shape you can draw.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code.**

**Why:** The implementation requires usable closed outlines and rejects excessively complex footprints. Dough handling adds constraints already explained later. This does not need a long caveat, just a narrower promise.

**Replacement:**

> You can do the same with a simple shape of your own.

**Visual correction:** Keep examples consistent with the later advice about sturdy connected details.

**Source:** [Layerling source: closed-outline filtering and complexity limit](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts).

### S2. The minimum-width conversion is loose, and the threshold is not validated

**Script:** DRAW A SHAPE: “nothing narrower than about half a centimeter, that's about a quarter of an inch.”

**Grade: SHOULD FIX. Label: CALCULATION.**

**Why:** Half a centimeter is 5 mm, or 0.197 inches. A quarter inch is 6.35 mm, 27% wider. That is a consequential difference in a minimum-width recommendation. No source established 5 mm as a general survival threshold for cookie necks. The script already calls this a rough guide, which is appropriate; present it as a design starting point rather than a validated limit. Baking guidance supports the broader concern about fragile cutouts, not this numerical threshold.

**Replacement:**

> As a starting point, aim for details at least five millimeters wide, about a fifth of an inch. Test delicate parts with your dough.

**Visual correction:** Mark the narrowest neck width numerically in millimeters. “Little finger” is a personal comparison, not a measurement; “should survive” remains a hypothesis until tested.

**Sources:** [NIST documentation: exact inch definition](https://www.nist.gov/pml/owm/si-units-length); [King Arthur test-kitchen blog: fragile cutout handling](https://www.kingarthurbaking.com/blog/2021/11/29/holiday-cookie-baking-tips). The 5 mm threshold itself is **UNVERIFIABLE** as a general rule.

### S3. The cookie outline is not the cutter's print-bed footprint

**Script:** DRAW A SHAPE: “Mine is about fifty six millimeters wide and eighty nine tall…”; “it fits easily on any print bed.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** “Any” is unsupported. Small printers exist: Toybox documents a 70 × 80 mm bed. More importantly, the narration gives the outline size, while the cutter adds wall and rim outside it. With the stated defaults, its nominal footprint is about 66.4 × 99.4 mm before slicer additions. Actual fit depends on the exported shape, orientation and usable bed area. This does not establish whether a particular rotated tree fits a particular small printer.

**Replacement:**

> The outline is about fifty-six by eighty-nine millimeters, roughly two and a quarter by three and a half inches. Check the finished cutter fits your bed, including its rim.

**Visual correction:** Label 56 × 89 mm as “DRAWING OUTLINE.” Show finished cutter dimensions separately. The conversions are otherwise reasonable spoken approximations.

**Sources:** [Toybox manufacturer specifications](https://maketoys.zendesk.com/hc/en-us/articles/10346083270548-What-are-the-printer-s-specs); [Layerling source: rim width equals wall plus rim extension](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts); [NIST length conversion](https://www.nist.gov/pml/owm/si-units-length).

### S4. Doubling width gives quarter yield only with proportional scaling

**Script:** SIZE IT RIGHT: “A cutter that's twice as wide gives you about a quarter as many cookies…” Visual tiles small and big cutters across dough.

**Grade: SHOULD FIX. Label: CALCULATION.**

**Why:** The previous Keep proportions instruction supplies the intended assumption, but the comparison should state it. Doubling both planar dimensions gives four times the area; doubling width alone gives twice the area. Quarter yield also assumes equal dough thickness and comparable use of the sheet. Borders, gaps and rerolled scraps affect actual counts.

**Replacement:**

> Double the width and height, and each cookie uses four times the dough area. At the same thickness, that's roughly a quarter as many.

**Visual correction:** Double both dimensions, keep dough thickness fixed, and label the count “approximate.” In the separate 56-to-70 mm demonstration, the other dimension must become 111.25 mm, not remain 89.

**Sources:** [Layerling documentation: Keep proportions](https://layerling.com/guide/shapes.html); [King Arthur test-kitchen blog: thickness, yield and efficient cutting](https://www.kingarthurbaking.com/blog/2016/12/11/rollout-sugar-cookie-tips). Area arithmetic is independently derived in section 4.

### S5. Image width and shape width need the same reference

**Script:** TRACE THE DRAWING: “Calibrate it with two points you know the distance between, or just type in the width you want.” Visual: reference-image width set.

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** Reference-image dimensions include any surrounding white margin. Setting the photograph's width to 56 mm does not make the tree 56 mm wide unless the frame matches the tree's bounds. A two-point scale also does not undo perspective distortion. The later shape-size check helps, but the initial instruction and graphic should not imply equivalence.

**Replacement:**

> Photograph it straight on. Calibrate between two points a known distance apart, then check the traced tree's width before building the cutter.

**Visual correction:** Show the calibration points and known span, or crop to the outline before using image width. Preserve the final traced-body size check.

**Source:** [Layerling documentation: image scaling, calibration and cropping](https://layerling.com/guide/sketches.html). The margin and perspective conclusions are geometric interpretations, not a test of the supplied image.

### S6. Reinforcement and extra height do not guarantee strength

**Script:** ONE TOOL: “They stop thin parts of the wall from snapping off at the base.” ADJUST IT: “A taller wall uses a little more filament and takes a little longer to print, and that's about it.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** Reinforcement can improve strength but does not guarantee that a thin printed wall cannot snap. Increased unsupported height can also increase sideways flexibility. A beam analogy supports that direction, not a numerical prediction for this closed cutter. “A little” time/material increase is also unmeasured. For thick dough, check usable clearance to the rim and any internal plate or bridges, rather than total model height alone.

**Replacement spans:**

> The small slopes reinforce the wall where it meets the rim, helping thin sections resist snapping.

> Taller walls use more filament and take longer. They can also flex more, so check stiffness and leave clearance above your dough.

**Visual correction:** Distinguish overall height from usable dough clearance. Show the rim above the dough at full cutting depth, with any internal supports included.

**Sources:** [Layerling source: reinforcement and component heights](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts); [Stratasys manufacturer FDM design documentation: reinforcement](https://www.stratasys.com/siteassets/sdm/resources/design-guidelines/fdm/fdm_design_guidelines_2017-1.pdf); [UCSB educational documentation: length and sideways deflection](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/32.30.html).

### S7. Troubleshooting advice is more certain than the evidence

**Script:** DRAW A SHAPE: “Round them a little, and your cookies come out cleaner.” ADJUST IT: chilling/flouring “make a bigger difference than any setting.” WHEN A CUTTER DOESN'T WORK: “usually easy to spot”; rough print “often” causes ragged cookies; sticking “probably” means a tight corner; bending means the shape “is too long and skinny.”

**Grade: SHOULD FIX. Label: HYPOTHESIS.**

**Why:** These are plausible causes, not established frequency rankings or diagnoses. Dough recipe, temperature, thickness and handling can also change release and edge definition. Cutter stiffness also depends on wall thickness, material and print quality. No comparative source supports baking fixes outperforming every setting, or a specific corner radius reliably curing sticking. Chilling and light flouring themselves are well supported and can remain plain advice.

**Replacement spans:**

> Rounded corners can help delicate shapes release, but try them with your dough.

> Chilling soft dough and lightly flouring the cutter can help it release and hold its shape.

> If the edge looks ragged, check both the printed edge and the dough. If it sticks, try chilling and light flouring before changing the outline. Tight corners may need rounding. If the cutter flexes, check wall thickness, print quality and narrow sections before redesigning it.

**Visual correction:** Present the three cards as checks, not certain cause-and-effect diagnoses: “RAGGED → CHECK EDGE AND DOUGH”; “STICKS → CHILL, LIGHTLY FLOUR, CHECK CORNERS”; “BENDS → CHECK WALL AND SHAPE.”

**Sources:** [King Arthur test-kitchen blog: chilled cutout dough](https://www.kingarthurbaking.com/blog/2023/12/14/things-bakers-know-the-secret-to-cut-out-cookies-that-hold-their-shape); [Betty Crocker manufacturer guidance: floured cutters and handling](https://www.bettycrocker.com/how-to/tipslibrary/baking-tips/using-cookie-cutters); [Prusa technical documentation: wall design and printing constraints](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). The proposed comparative rankings remain **UNVERIFIABLE**.

### S8. Sanding advice needs a food-contact cleanup step

**Script:** WHEN A CUTTER DOESN'T WORK: “Light sanding can smooth a few blobs.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** Removing a blob does not establish a clean, intact food-contact surface. Sanding can leave debris and change the narrow edge. The script currently moves straight from repair to use. This is a practical consequence of material removal and the documented need to clean utensils, not evidence that sanding necessarily makes every cutter unsafe.

**Replacement:**

> If you smooth a blob, wash and rinse away all debris. Don't use a cutter with a damaged or shedding edge.

**Visual correction:** Show cleaning and inspection after repair, or omit the sanding suggestion and show a corrected reprint.

**Sources:** [FDA documentation: utensil cleanup](https://www.fda.gov/food/buy-store-serve-safe-food/handling-flour-safely-what-you-need-know); [Prusa technical documentation: food-contact surface limitations](https://help.prusa3d.com/article/food-safe-fdm-printing_112313).

### S9. Dimension callouts omit units and measurement directions

**Script visual:** “WALL 1.2 · HEIGHT 15 · CUTTING EDGE 0.4 · RIM 4 × 2 · FILLETS”; “Inner walls lower by: 3.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** Narration supplies millimeters, but standalone graphics do not. “RIM 4 × 2” also needs to distinguish the 4 mm extension beyond the wall from total radial width. The defaults themselves are confirmed. A 2 mm imprint diagram must measure from the dough surface to the inner-wall tip, with the outer tip touching the work surface.

**Replacement graphic wording:**

> WALL 1.2 mm · TOTAL HEIGHT 15 mm · EDGE 0.4 mm · RIM EXTENSION 4 mm · RIM HEIGHT 2 mm

> INNER WALLS 3 mm SHORTER · 5 mm DOUGH · 2 mm IMPRINT

**Visual correction:** Put dimension arrows across the relevant section. Keep drawing width/length in the workplane distinct from cutter height perpendicular to it.

**Sources:** [Layerling source: dimensional definitions and defaults](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts); [Layerling UI source: imprint control](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/messages.en.ts).

### O1. Clarify connected shapes and separated letters

**Script:** OR BUILD IT FROM SHAPES: “Group them”; “leave a little space between them, or join them so the cookie comes out in one piece.”

**Grade: OPTIONAL. Label: INTERPRETATION.**

**Why:** The final clause already points toward the correct distinction. Make it visible: grouping separated solids doesn't fill the gaps between them, and a connected cutter handle doesn't necessarily produce connected dough. The house/star examples should overlap on the workplane; a roof raised above it may not contribute the intended footprint. Text should lie flat for the documented curve-based route.

**Replacement:**

> Overlap the shapes on the workplane for one outline. Spaced letters make separate cookies; join their outlines if you want one word-shaped cookie.

**Visual correction:** Show actual overlap and flat text, then distinguish separate letter cookies from a single connected word.

**Source:** [Layerling documentation: grouping and cutter footprints](https://layerling.com/guide/solids-and-holes.html).

### O2. Keep the mirroring animation's viewpoint consistent

**Script:** WHY IT'S BACKWARDS: “Look at the cutter from above…”; “Flipping it over mirrors the shape.” Visual flips a name cutter.

**Grade: OPTIONAL. Label: INTERPRETATION.**

**Why:** The core explanation is correct. “Above” initially needs to mean the print-bed view with the cutting edge up; the later view is rim up, ready to cut. Preserve a page-up reference and use a sideways turnover so the animation shows the intended left-right reversal. A spin within the workplane is not the same operation.

**Replacement:**

> Seen from above while it's on the print bed, the outline looks backwards. Turn it over to cut, and it faces the right way.

**Visual correction:** Label “PRINT: RIM DOWN” and “CUT: RIM UP”; retain an orientation arrow through the turnover. No numerical angle in the narration needs correction.

**Source:** [Layerling source: left-right coordinate reflection and rim-down design](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts).

### O3. Chapter timestamps run backward

**Script sections:** PRINT IT @7:10, followed by WHEN A CUTTER DOESN'T WORK @7:00 and KEEP IT FOOD FRIENDLY @7:05.

**Grade: OPTIONAL. Label: CALCULATION.**

**Why:** In written order, the timeline goes backward by 10 seconds, then forward by 5. These are production markers rather than spoken factual claims, but they cannot all be chapter starts in the final sequence.

**Replacement:** No narration change. Re-time these chapter labels against the final audio, preserving the intended order.

**Visual correction:** Use final timeline positions for chapter graphics and description timestamps.

**Source:** `script.md` itself; no external URL applies to an internal ordering check.

## 3. Claims that check out

This table groups related claims to keep it short. Project-specific results remain pending even where the underlying feature is documented.

| Section / claim | Label and result | Evidence and source |
|---|---|---|
| HOOK / PROMISE: Layerling is free browser CAD; drawing-to-cutter workflow exists | **OBSERVED FACT.** Supported. The promised sequence is an editorial plan, not proof of completion. | Official [product documentation](https://layerling.com/). |
| DRAW A SHAPE: delicate dough can tear during transfer | **OBSERVED FACT.** Supported as practical baking guidance. The tree's actual outline, finger-width neck and survival are **UNVERIFIABLE**; survival is a **HYPOTHESIS**. | King Arthur [test-kitchen blog](https://www.kingarthurbaking.com/blog/2021/11/29/holiday-cookie-baking-tips). |
| TRACE: image reference, calibration, Trace, contrast threshold, corner control, speck filtering | **OBSERVED FACT.** Documented. UI names are correct; “Leave out specks” is acceptable spoken shortening. See M2 and S5 for missing steps/references. | [Official guide](https://layerling.com/guide/sketches.html) and [English UI source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/messages.en.ts). |
| SIZE: Keep proportions and dimension editing | **OBSERVED FACT.** Correct. “Comfortable everyday size” is an **INTERPRETATION**, reasonably presented as design advice rather than a formal standard. | [Official guide](https://layerling.com/guide/shapes.html). |
| BUILD: Cookie cutter / Build cookie cutter; wall 1.2 mm, height 15 mm, edge 0.4 mm, rim extension 4 mm, rim height 2 mm | **OBSERVED FACT.** All confirmed. Settings for support, imprint, fillets and mirroring are in the construction panel; wall dimensions are edited afterward. | [Construction source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts), [panel source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/components/workplane/CookieCutterPanel.tsx), [UI labels](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/messages.en.ts). |
| BUILD: rim provides a pressing surface and bed footprint; edge narrows | **OBSERVED FACT** for geometry; **INTERPRETATION** for comfort and cleaner cutting. Reasonable explanations, not measured performance. | [Official product documentation](https://layerling.com/) and [construction source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts). |
| HOLES: inner walls, default Bridges, optional Plate, reduced-height imprint | **OBSERVED FACT.** Confirmed. Bridges are on the hand/rim side. A plate blocks rear push-through; improved steadiness/adhesion is a documented design benefit, not a measured comparison here. | [Official guide](https://layerling.com/guide/solids-and-holes.html), [defaults and geometry source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts). |
| HOLES: 15 mm wall, 5 mm dough, 3 mm reduction gives 2 mm imprint | **CALCULATION.** Correct if the outer edge bottoms out and the dough thickness is maintained. | Independent arithmetic below; [UI source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/messages.en.ts). |
| ADJUST: chill soft dough and lightly flour cutter | **OBSERVED FACT.** Supported baking guidance. Fifteen millimeters is ample for the cited thin rolled-cookie examples, not all dough thicknesses. | [King Arthur test-kitchen guidance](https://www.kingarthurbaking.com/blog/2023/12/14/things-bakers-know-the-secret-to-cut-out-cookies-that-hold-their-shape), [Betty Crocker manufacturer guidance](https://www.bettycrocker.com/how-to/tipslibrary/baking-tips/using-cookie-cutters). |
| PRINT: Print check, export and slice; rim-down orientation | **OBSERVED FACT** for tools and intended orientation. **INTERPRETATION:** upright walls and inward taper make support-free printing plausible. Actual support requirements and edge quality remain **UNVERIFIABLE** without the model and slice. | [Official printing guide](https://layerling.com/guide/printing.html), [cutter source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts). |
| PRINT: a standard profile and inspection of the final layers are sensible | **INTERPRETATION.** Reasonable starting advice, not a guarantee that every draft profile fails. The P2S Standard profile exists. | [Bambu profile source](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20P2S.json). |
| FOOD: brass can contain lead; stainless avoids that particular alloy concern | **OBSERVED FACT.** Supported manufacturer guidance, not a measurement of the creator's nozzle or exposure. | Prusa [manufacturer technical blog](https://blog.prusa3d.com/how-to-make-food-grade-3d-printed-models_40666/). |
| FOOD: PLA softens around 140°F / 60°C; avoid dishwasher | **OBSERVED FACT** for the approximate material behavior; **INTERPRETATION** for care advice. Bambu PLA Basic lists glass transition at 140°F / 60°C, Vicat softening at 134.6°F / 57°C, and load-dependent deflection lower still. Thus 140°F is not a guaranteed safe washing ceiling. Fahrenheit-first order already passes. | Bambu [manufacturer technical data sheet](https://store.bblcdn.eu/s8/default/073e722a4aa44f7cbfdc419d597475cc/Bambu_PLA_Basic_Technical_Data_Sheet.pdf). |
| WHY BACKWARDS: default mirroring, rim-down printing, turnover for cutting, disabling mirroring | **OBSERVED FACT.** Correct. Lettering makes the effect visible. The tree's actual handedness needs its image or file. | [Panel source](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/components/workplane/CookieCutterPanel.tsx), [reflection code](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts). |

The remaining PROMISE and OUTRO language is an outline of the video, advice already assessed above, or audience calls to action. The hook and bake/outro cookie visuals are pending footage, not independent confirmation. No person, historical date or place is asserted in the narration. The companion-video claim and the actual description link are **UNVERIFIABLE** here: opening [the supplied YouTube link](https://www.youtube.com/watch?v=v0EuWurVl1U) failed, and no transcript was available. Verify the title/card, content coverage and final description before publication.

## 4. Calculations rechecked

**All rows are CALCULATION.** Constants: one inch = exactly 25.4 mm ([NIST](https://www.nist.gov/pml/owm/si-units-length)); Fahrenheit-to-Celsius conversion uses `(F − 32) × 5/9` ([NIST](https://www.nist.gov/pml/owm/si-units-temperature)). Geometry inputs are script values, cross-checked against the [Layerling defaults](https://github.com/henmedia/layerling/blob/247df6cdf7bae0a6e54063fd1139b800a896edda/apps/web/src/lib/cookieCutter.ts), not measurements of an available model.

| Item | Independent arithmetic | Verdict / limitation |
|---|---|---|
| Half centimeter | 0.5 × 10 = 5 mm; 5 / 25.4 = 0.19685 in | About one fifth inch. |
| Quarter inch comparison | 0.25 × 25.4 = 6.35 mm; (6.35 − 5) / 5 × 100 = 27% | Too loose for the stated minimum-width guide. |
| Drawing size | 56 / 25.4 = 2.20472 in; 89 / 25.4 = 3.50394 in | “Roughly 2¼ × 3½ inches” is acceptable. Actual dimensions still need the file. |
| Suggested everyday range | 6 cm = 60 mm; 60 / 25.4 = 2.36220 in. 9 cm = 90 mm; 90 / 25.4 = 3.54331 in | “About 2½ to 3½ inches” is usable rough advice; use 2.4–3.5 in if showing precise equivalent labels. |
| Visual scaling, 56 to 70 | Scale = 70 / 56 = 1.25. Other dimension = 89 × 1.25 = 111.25 mm. Return factor = 56 / 70 = 0.8 | Both planar dimensions must change. Area becomes 1.25² = 1.5625 times the original. |
| Doubling both planar dimensions | New area = (2w)(2h) = 4wh. Ideal yield = N / 4 | Same thickness and comparable packing assumed. Width-only scaling gives 2wh and N / 2. |
| Imprint | Inner height = 15 − 3 = 12 mm. Inner tip remains 15 − 12 = 3 mm above the board. Penetration = 5 − 3 = 2 mm | Correct when the outer tip reaches the board. Real compression and penetration require demonstration. |
| General imprint condition | Penetration = max(0, dough thickness − tip-height difference), capped by dough thickness | A lower inner wall can still cut thin/thick dough differently; use the actual thickness and gap. |
| Default rim clearance | 15 − 2 = 13 mm between the cutting tip and the rim's dough-facing surface | Plate/bridge examples can have different internal clearance. A 3 mm bridge gives 15 − 3 = 12 mm before considering adjoining fillets. |
| Short test ring | With unchanged rim: 3 − 2 = 1 mm clearance; 2 − 2 = 0 mm | Inadequate for the earlier 5 mm dough example. If the whole model is scaled, recalculate every component. |
| Raising height 15 to 20 | Increase = 5 mm; 20 / 15 = 1.3333 | A uniform wall's height-dependent volume rises about one third, but total filament and print time do not follow directly. |
| Nominal finished footprint | External offset = 1.2 + 4 = 5.2 mm per side. Width = 56 + 2 × 5.2 = 66.4 mm. Length = 89 + 2 × 5.2 = 99.4 mm | Assumes the stated outline dimensions and default outside rim construction. Check exported bounds and slicer additions. |
| Edge versus line width | 0.4 / 0.42 = 0.95238; two nominal 0.42 mm lines total 0.84 mm before overlap considerations | One-line scale, not two. This arithmetic does not substitute for actual slicing. |
| Nineteen versus twenty minutes | 19 × 60 = 1,140 s; 20 × 60 = 1,200 s; difference = 60 s | Reasonable rounded descriptions can coexist, but an estimate cannot verify an actual duration. |
| Header duration, conversion only | 18 × 60 + 37 = 1,117 s; 1,117 / 60 = 18.6167 min, rounding to 19 min | Included only to check rounding. The setup header is not evidence that this slice or print occurred. |
| Ten grams | No derivation is supplied. Volume, material density and sliced paths would be needed to independently reproduce it | **UNVERIFIABLE**, not an independently checked mass calculation. |
| PLA temperature | 140°F: (140 − 32) × 5/9 = 60°C exactly | Correct conversion and Fahrenheit-first ordering in narration and visual. |
| Chapter sequence | 7:10 = 430 s; 7:00 = 420 s; 7:05 = 425 s | Written sequence includes a −10 s jump. |

No numerical angle is asserted in the narration or visual instructions. The source's reinforcing slopes are 45 degrees; at that angle, horizontal and vertical references coincide numerically. Do not introduce unspecified slicer overhang angles into the graphic, because different interfaces can use different reference directions.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT sought, currently UNVERIFIABLE:** The particular drawing, its 56 × 89 mm bounds, neck width, holes, actual trace quality and exported cutter dimensions. Supply the original image/model or a legible measured screen recording.
- **OBSERVED FACT sought, currently UNVERIFIABLE:** The actual Print check findings, generated edge geometry, support-free toolpaths, slicer version/profile, 19-minute and 10-gram estimates. Capture the final project's check and slice, not a recreated illustrative panel.
- **OBSERVED FACT sought, currently UNVERIFIABLE:** Actual print duration, mass, successful first attempt, edge finish, stiffness and comfort. A slicer screenshot proves only its estimates; timing and weighing require measurements.
- **HYPOTHESIS:** The finger-width neck and hanging ornament survive cutting, release, transfer and baking. Show the full-height cutter with measured dough thickness, recipe and temperature/handling conditions. A successful cookie establishes that example, not a universal minimum width.
- **HYPOTHESIS:** Rounding a corner, changing height, chilling or flouring improves this design. Comparative claims need reasonably matched trials. Attractive before-and-after clips alone do not isolate the cause.
- **CALCULATION awaiting physical confirmation:** The nominal 2 mm imprint. Show the outer edge reaching the board and measure the indentation; a side-view animation explains the geometry but does not measure dough compression.
- **INTERPRETATION:** The shallow ring can check footprint and scale. It cannot establish full-height release, thin-cookie survival, cutting force or baking behavior. A correctly scaled paper outline can check intended size before printing, as documented by [Layerling](https://layerling.com/guide/printing.html).
- **OBSERVED FACT sought, currently UNVERIFIABLE:** Whether the finished cutter is suitable for the intended food contact and reuse. Kitchen footage cannot establish chemical migration or cleaning effectiveness. Those questions require applicable material/process evidence and, where necessary, appropriate testing.
- **OBSERVED FACT sought, currently UNVERIFIABLE:** The final bake outcome, companion-video contents and published description/card. Replace the placeholder from actual clips and verify the outgoing link during publication QA.

An additional, sourced technique worth considering for this delicate tree is cutting on parchment and moving the sheet, which reduces handling of the narrow neck. This is optional supporting advice, not an extra finding or a claim that the tree has passed: [King Arthur's test-kitchen guidance](https://www.kingarthurbaking.com/blog/2021/11/29/holiday-cookie-baking-tips).
