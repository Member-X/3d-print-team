# Fact-check: Shaped Boxes in Layerling

## 1. Overall verdict

The script needs corrections before recording because several steps would produce different geometry or behavior from what the narration promises. The biggest problems are the round box's blocked flip-top, the triangle's Slant units and cutting method, and incorrect descriptions of two latch mechanisms. Most of the underlying Layerling features are real, but printability, durability, fit, and ease of use need evidence from the actual models.

Reviewed on 2026-12-17 against official web documentation and Layerling source at commit `db7c51b32f8d6e015ffc046478a055eb76be0f13`, whose [package metadata](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/package.json) identifies version 1.205.0. The narration and every visual direction were reviewed; setup headers were not treated as evidence or instructions. No CAD application, slicer, printer, or physical experiment was run. Source-code tests cited below were read, not executed. No forum or issue report is used as decisive evidence.

**Finding count: 9 MUST FIX, 9 SHOULD FIX, 1 OPTIONAL.** Replacement passages below replace the quoted spans, not whole sections. Their visual corrections belong in the same edit.

## 2. Findings ordered by severity

### 1. The round box's center divider conflicts with its flip-top

**Quote, ROUND TWIST BOX:** “One divider across, and it's trimmed to the curve on both ends.” Later: “Then one more option, Flip-top. ... I set the Opening to twenty millimeters.”

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: source code.**

Unset divider height means full height. One evenly spaced divider crosses the cylinder's center. The flip-top planner places its opening at the cap's center and requires clearance within the opening measured just below the rim. That center lies in the full-height divider, so the code predicts rejection, rather than the shown working flap. This is a code-based diagnosis, not a reproduced error.

**Replacement:** “I lower the divider so it ends five millimeters below the rim, leaving room beneath the flip-top.”

**Visual correction:** Explicitly set the divider height before making the lid. With a normal 2.4 mm floor and 60 mm body, a 52.6 mm divider leaves 5 mm below the rim. Confirm the resulting cap is accepted and parts can pass. Low dividers also allow contents to cross between compartments when shaken.

**Sources:** [Divider height behavior](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/cadShellGrid.ts#L267-L276); [rim and opening measurement](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L4760-L4772); [flip-top clearance check](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L3004-L3013); [the planner receives that opening](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L5223-L5231).

### 2. Slant is a distance, and the triangle layout does not establish equal sections

**Quote, TRIANGLE BOX:** “Then two more from where it stops, each with a Slant of thirty degrees, running to the two front walls. Now it's three equal sections, one in each corner.”

**Grade: MUST FIX. Labels: OBSERVED FACT and CALCULATION. Evidence: UI source code and independent geometry.**

The Slant control is a length field. It specifies the sideways displacement between endpoints, in millimeters in this project, not an angle. Entering 30 does not mean 30°. The two branches also need opposite slopes.

Equal corner regions require specified junction and wall endpoints. For the ideal outer triangle, a junction at the centroid and endpoints at the three side midpoints produce three equal areas. “Where it stops” does not define that construction. Finite wall thickness and the inner outline require checking the actual usable areas.

**Replacement:** “I join the three side midpoints to a central junction. Slant sets an offset in millimeters, not degrees. That gives three corner compartments.”

**Visual correction:** Show the endpoint positions and a millimeter unit beside Slant. If showing a 30° construction angle, draw its horizontal reference separately. Do not label the finished compartments equal without checking their areas.

**Sources:** [Slant UI, explicitly marked as a length](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/ShellWallsEditor.tsx#L109-L127); [endpoint calculation](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/shellWalls.ts#L316-L337). Arithmetic appears in section 4.

### 3. Three full-plane cuts do not directly make the three Y-shaped lid regions

**Quote, TRIANGLE BOX:** “...cut it myself with the Split tool, once along each divider ... That gives three lid pieces that each cover one section.” Also: “It takes a minute longer, but it works on any shape.”

**Grade: MUST FIX. Labels: OBSERVED FACT and CALCULATION. Evidence: official documentation and independent geometry.**

Split cuts the selected body through a whole plane. It cannot stop at the central junction like a finite divider. Extending all three arms of the intended Y through the whole lid makes six sectors, not three corner covers. Cutting selected pieces can produce other counts, but the script provides no selection, trimming, or regrouping sequence that gives the claimed regions.

A manual split also needs clearance between adjacent covers. Native split-lid behavior should not be assumed for manually cut pieces. Neither “a minute” nor “any shape” is established.

**Replacement:** “I make three copies of the lid. On each copy, I use two cuts to keep one corner section. I leave clearance between neighboring lids, then check each piece over its compartment.”

**Visual correction:** Demonstrate the retained side of every cut and remove the offcuts. Show three separate corner covers with their locating lips intact and gaps between neighboring edges. This proposed replacement workflow still needs an actual CAD check.

**Sources:** [Official Split behavior, “Splitting” section](https://layerling.com/guide/solids-and-holes.html#splitting); [native split-lid implementation](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L4241-L4354).

### 4. Hook clasps are described backwards

**Quote, CAPSULE PENCIL BOX:** “A hook on the lid catches a bar on the front of the box, like on a toolbox.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code.**

Layerling's Hook clasps put the pivoting hook on the box. Its slot engages a stud on the lid. The current line reverses the attachment points and resembles a different latch mechanism.

**Replacement:** “A hook on the box swings up around a stud on the lid, like on a small treasure chest.”

**Visual correction:** Animate the hook pivoting from the box wall. Show its slot engaging the lid stud.

**Source:** [Hook clasp construction and movement](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidHookClasp.ts#L3-L19).

### 5. The hexagon divider ends 8 mm below the rim, not 10 mm

**Quote, HEXAGON BOX:** “...the height to forty, so they stop ten millimeters under the rim.”

**Grade: MUST FIX. Label: CALCULATION. Evidence: source code establishing the measurement reference.**

Divider height starts at the inside floor. With the stated 50 mm body and ordinary 2 mm floor, the divider top is 42 mm above the underside. The remaining gap is 8 mm.

**Replacement:** “I set Divider thickness to one point six, and height to thirty-eight, leaving ten millimeters below the rim.”

**Visual correction:** Change height 40 to **38 mm**, or keep 40 and change the narration to **eight millimeters**. Do not change just one.

**Sources:** [Height tooltip](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/messages.en.ts#L7914-L7917); [floor and divider-top calculation](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/cadShellGrid.ts#L267-L276).

### 6. The star settings are given in an invalid or ambiguous order

**Quote, STAR BOX:** “...I raise Inner dimension to fifty-five. ... Then Outer fillet at eight and Inner fillet at six...” Only afterward: “The box is a hundred and seventy across...”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code.**

The factory star starts with outer dimension 40 mm and inner dimension 20 mm. At that size, the inner dimension is capped at 39.9 mm, so 55 cannot be entered as described. Resize first, then set the inner dimension and fillets. Resizing with proportions preserved scales the inner dimension too, so a proportionally enlarged default star would have an 85 mm inner dimension at 170 mm outer dimension. Changing that to 55 makes it more pointed, not chunkier.

The “almost nothing left” statement is also not a demonstrated result for a specified starting star.

**Replacement:** “First I type the outer size as a hundred and seventy, with Keep proportions off. Then I raise Inner dimension from twenty to fifty-five. Outer fillet is eight, and Inner fillet is six.”

**Visual correction:** Show that exact order and the starting inner value. Use a before-and-after comparison at the same outer size.

**Sources:** [Defaults, bounds, and resizing behavior](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/starGeometry.ts#L5-L113); [Outer and Inner dimension controls](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/ShapeInspector.tsx#L2628-L2669).

### 7. The capsule's named wall directions conflict with the shown dimensions

**Quote, CAPSULE PENCIL BOX:** “A wall across near each end ... Then one Wall along, between those two...” **Visual:** “220 x 80 x 40.”

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: source code.**

Taking the visual dimensions in the same width × depth × height order as the other builds, the capsule's long axis is left to right. In By hand, Wall across runs left to right; Wall along runs front to back. Therefore end cups need two Wall along dividers, while the central separator needs Wall across. The stated directions fit an 80 × 220 footprint instead, but that orientation leaves the back at a rounded end, conflicting with the intended long straight hinge side.

**Replacement:** “At two hundred and twenty by eighty, I add a Wall along near each end. Then Wall across divides the middle.”

**Visual correction:** Label width and depth, show the long straight wall at the back, and click the correct buttons.

**Sources:** [Capsule long-axis selection](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/slotGeometry.ts#L33-L55); [manual wall directions](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/shellWalls.ts#L490-L504); [button-to-direction mapping](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/ShellWallsEditor.tsx#L101-L107).

### 8. Switching to By hand preserves grid walls; a grid can also make just one divider

**Quote, HEART BOX:** “An even grid would put walls across it too, so I switch to By hand and add one Wall along...” Also applies to the capsule and triangle's transitions to By hand.

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code.**

Both grid counts can be zero independently. One across and zero along gives the heart's single front-to-back divider. More importantly, switching to By hand converts existing grid walls into manual walls; it does not clear them. Enabling Dividers initially creates a 1 + 1 grid in the inspected source. Simply adding the narrated walls can leave extra compartments.

**Replacement, heart:** “An even grid can make one wall too. I'll use By hand, choose Remove all walls, then add one Wall along.”

**Replacement insertion, capsule and triangle:** “In By hand, I choose Remove all walls before adding this layout.”

**Visual correction:** Show the cleared plan before adding each manual layout. For the triangle, describe the grid preview as one unwanted arrangement, not proof that every grid must leave unusable slivers.

**Sources:** [Grid defaults, conversion, and zero-valued controls](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/ShellPanel.tsx#L530-L576); [Remove all walls action](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/ShellWallsEditor.tsx#L140-L143); [exact label](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/messages.en.ts#L7955).

### 9. Click bumps engage dimples, not merely the box's edge

**Quote, STAR BOX:** “Small bumps on the inside of the rim click under the edge of the box...”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code.**

For Over the top, the bumps are inside the cap's rim, as stated. Their matching seats are dimples cut into the box wall. Omitting those seats misexplains how the feature holds.

**Replacement:** “Small bumps inside the rim snap into matching dimples in the box wall, holding the cap shut.”

**Visual correction:** Show the matching wall dimples in a cutaway, rather than a hook beneath an unsupported rim edge.

**Source:** [Click-bump mechanism](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L69-L71).

### 10. Set a latch count before choosing its kind

**Quote, HEXAGON BOX:** “Then under Latches, Kind, I pick Clips, and the clip goes...” The capsule similarly jumps to “Kind, Hook clasps.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: UI source code.**

The default latch count is zero. Kind is displayed only after a positive count is set. Selecting a type alone is not the missing enabling step.

**Replacement, hexagon:** “I set Latches to one, then choose Clips under Kind. It goes on the right, opposite the hinge.”

**Replacement, capsule:** “I set Latches to one, then choose Hook clasps under Kind.”

**Visual correction:** Include the count change in both recordings.

**Sources:** [Default count](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L423-L431); [Kind visibility and count control](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/LidPanel.tsx#L993-L1015).

### 11. Overall capsule length does not establish pencil capacity

**Quote, CAPSULE PENCIL BOX:** “Two hundred and twenty long, eighty wide ... which fits pencils and pens.” Later, the rounded ends become separate cups.

**Grade: SHOULD FIX. Labels: CALCULATION and HYPOTHESIS. Evidence: geometry and manufacturer documentation.**

The relevant measurement is the clear middle compartment after the two end walls are positioned. If the cups occupy the semicircular ends, their tangent-to-tangent separation is only 220 − 80 = 140 mm before divider thickness. Even a generous 140 × 80 mm rectangle has a diagonal of only about 161.25 mm. STAEDTLER documents a 175 mm pencil, so the stated outer size alone does not prove the advertised use. Shallower end cups could leave more length; their positions are unspecified.

**Replacement:** “I make it two hundred and twenty long, then position the end walls so the middle compartment fits my pencils.”

**Visual correction:** Dimension the clear storage length and show the actual pens, pencils, eraser, and sharpener fitting. Keep ERASERS / PENS / PENCILS / SHARPENER as explanatory overlays, not purported generated lid labels.

**Sources:** [Capsule geometry](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/slotGeometry.ts#L33-L55); [STAEDTLER 175 mm pencil specification](https://www.staedtler.com/intl/en/products/pencils-and-accessories/graphite-pencils/staedtler-148-40-carpenter-pencil-148-40/).

### 12. Separate print jobs do not solve an individually oversized part

**Quote, BEFORE YOU PRINT:** “...on a smaller printer, print them as two jobs.” **Visual:** 256 × 256 bed with capsule and star; smaller bed with box and lid on separate plates.

**Grade: SHOULD FIX. Labels: INTERPRETATION and CALCULATION. Evidence: official documentation and layout arithmetic.**

Separate jobs help only when each individual part fits. Include hinges, latches, lid rims, and any brim in that check. The nominal capsule and star bounding rectangles can fit together on 256 × 256, but a simple 80 + 170 mm arrangement leaves just 6 mm across that direction before additions and spacing. This is not proof that the finished assemblies or their lids fit together.

**Replacement:** “Check each finished part in the slicer. Print the box and lid separately if each fits, but they don't fit together.”

**Visual correction:** Show finished, scaled meshes on the actual printer profile. An individually oversized part needs a changed orientation or design, or a separate splitting operation.

**Source:** [Layerling printing guide, choosing a printer and fit warnings](https://layerling.com/guide/printing.html#when-something-does-not-fit).

### 13. The no-support claim needs its print orientation

**Quote, ROUND TWIST BOX:** “The lugs and slots slope underneath, so both print without supports.” **Visual:** “SLOPED 45°: NO SUPPORTS.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source-code geometry tests and manufacturer documentation.**

The intended support-free geometry is documented for the body upright and the cap upside down, on its outer plate. A closed-box animation does not show that orientation. The 45° geometry is supported; universal printing success is not. Prusa explains that overhang capability depends on nozzle and settings.

**Replacement:** “The forty-five-degree slopes are designed to print without supports, with the box upright and the cap upside down.”

**Visual correction:** Show both printing orientations. Change the card to “45° SLOPES · DESIGNED FOR NO SUPPORTS.” Draw the angle from the horizontal build plate; at 45°, its complement from vertical is also 45°.

**Sources:** [Bayonet geometry test, read but not run](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/tests/e2e/lidBayonet.e2e.ts#L309-L351); [Prusa's overhang guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135#overhangs-and-support-material).

### 14. Filament advice is reasonable, but the fatigue claims are too definite

**Quote, ROUND TWIST BOX:** “In PLA, that strip breaks after a few bends.” **BEFORE YOU PRINT:** “PLA is fine for the boxes, the clips and the hinges. The flip-top is the one part that needs PETG or polypropylene...”

**Grade: SHOULD FIX. Labels: OBSERVED FACT and HYPOTHESIS. Evidence: product UI wording and manufacturing guidance, not a controlled study of these parts.**

Layerling's own tooltip recommends PETG or PP and repeats the PLA warning. That verifies the recommendation's origin, not a measured failure life. Protolabs explains that printed living-hinge performance depends on geometry, orientation, material, calibration, and layer thickness. The exact “few bends” claim is **UNVERIFIABLE** for this print.

Pin hinges and bending strip hinges behave differently. PLA suitability for a box does not establish reliable repeated flexing of every clip. Nor are PETG and PP the only possible hinge materials.

**Replacement, round box:** “Layerling recommends PETG or polypropylene for this bending strip. PLA can crack, so test the flap before relying on it.”

**Replacement, before printing:** “PLA can work for the boxes and pin hinges. Test the clips. For the flip-top, start with Layerling's PETG or polypropylene recommendation.”

**Visual correction:** Replace the absolute material card with “BOXES / PIN HINGES: PLA CAN WORK · FLIP-TOP: PETG OR PP RECOMMENDED · TEST MOVING PARTS.”

**Sources:** [Layerling's recommendation](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/messages.en.ts#L984-L986); [Protolabs Network living-hinge design guidance](https://www.hubs.com/knowledge-base/how-design-living-hinges-3d-printing/); [Prusa PLA material guidance](https://help.prusa3d.com/article/pla_2062).

### 15. Add magnet retention and ingestion precautions

**Quote, HEART BOX:** “...press the magnets into the box first ... and press the lid down onto those.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official product documentation and government safety guidance.**

The polarity-setting method is supported. The missing issue is retention: a demonstration of attraction does not establish that every magnet stays in its pocket. Layerling distinguishes press-fit pockets from looser pockets intended for glue. Small loose magnets present a serious ingestion hazard, especially when more than one is swallowed.

**Replacement:** “Stack each pair to match polarity, then fit the lid magnets. Secure any loose magnets, and keep small magnets away from children.”

**Visual correction:** Show a retention check after assembly. If using glue, follow its product instructions and avoid bonding the lid to the box. A safety caption can preserve narration length.

**Sources:** [Layerling magnet fitting guidance](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body); [CPSC magnet hazard guidance](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Magnets).

### 16. “Over the top is easier” is an untested comparison

**Quote, STAR BOX:** “On a shape with this many corners, a lid that goes over the outside is easier to put on than one that has to line up inside.” **Visual:** “OVER THE TOP: EASY ON.”

**Grade: SHOULD FIX. Label: HYPOTHESIS. Evidence: documented geometry only; no comparative experiment.**

Both lid styles must align with the star. The documented rim arrangement does not establish lower insertion force or easier placement. Fit, lead-in geometry, warping, and bump strength matter. A cap-lowering animation cannot test that comparison.

**Replacement:** “I'm using Over the top here. Its rim wraps around the star, and I'll check the fit with a test print.”

**Visual correction:** Change the card to “OVER THE TOP: OUTSIDE RIM.” Keep an ease-of-use claim only if supported by a fair physical comparison.

**Sources:** [Documented lid styles](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body); [Prusa on fit and design iteration](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 17. The default hinges need a separate pin

**Section:** HEXAGON BOX and CAPSULE PENCIL BOX hinge creation, plus their opening animations.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code.**

The inspected default is an outside hinge with a 1.75 mm pin hole, not a snap-in hinge. The pin is not printed unless requested. The script never supplies or inserts it, so the animation skips a necessary assembly step.

**Replacement insertion:** “After printing, I join the hinge with a piece of one point seven five millimeter filament as the pin.”

**Visual correction:** Show insertion into aligned knuckles, or explicitly enable and demonstrate Print the pin too. Do not depict the default as a one-piece working hinge.

**Source:** [Hinge assembly model and defaults](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L81-L86), [default pin settings](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L423-L426).

### 18. Claims about the companion videos remain unverified

**Quotes:** “If you saw my box dividers video, the panels are the same ones.” “I went over the hook clasp in more detail...” “My every-lid video has a small fit test print...”

**Grade: SHOULD FIX. Label: HYPOTHESIS. Evidence: supplied links; primary video content unavailable. Status: UNVERIFIABLE.**

The YouTube pages could not be retrieved, and searches did not establish the exact promised content. A third-party social-post aggregator mentions the new-lid video, but that is weaker evidence and was not treated as a transcript. This does not show that any video is missing or incorrect.

**Replacement if the content cannot be checked:** “The controls are in Hollow and Lid.” / “That's how the hook clasp closes.” / “Start with a small box and lid to check the fit on your printer.”

**Visual correction:** Check the actual videos and published description before displaying their end cards. If confirmed, retain the original cross-references. A small fit test is a starting point, as the script says; it cannot certify the full-sized star, hinge fatigue, or every latch.

**URLs requiring content checks:** [Every-lid video](https://www.youtube.com/watch?v=CsmECflPWLI); [new lid features](https://www.youtube.com/watch?v=sjjDZY6e4SU); [box dividers](https://www.youtube.com/watch?v=uCQSObYvt5M). Independent support for the generic test recommendation: [official printing and fit-test guide](https://layerling.com/guide/printing.html#your-printers-play-the-fit-test).

### 19. Mention polypropylene's bed-adhesion requirements

**Quote, ROUND TWIST BOX:** “Print this one in PETG or polypropylene.”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

PP is a supported recommendation, but it is not a drop-in substitute for PLA on every bed. Prusa documents poor adhesion on ordinary PEI and significant warping. A short note helps a general audience follow the recommendation successfully.

**Replacement:** “Layerling recommends PETG or polypropylene. For polypropylene, follow the filament maker's bed-surface instructions.”

**Visual correction:** A brief “PP: CHECK BED SURFACE” caption is enough. This can accompany finding 14's material correction.

**Source:** [Prusa polypropylene guidance](https://help.prusa3d.com/article/polypropylene-pp_167126).

## 3. Claims that check out

“Checks out” here means supported by the cited documentation or inspected code, not independently printed. Chosen dimensions are design inputs; the script alone cannot establish that a finished model has those dimensions.

| Section / claim | Label and evidence type | Result and source |
|---|---|---|
| Hook: free browser CAD; shapes from a library | OBSERVED FACT, official documentation | Supported by the [project README](https://github.com/henmedia/layerling). Six listed builds are six non-square outlines; that count is internally consistent. |
| Hollow, Wall thickness, Even grid, By hand, Divider thickness / height, Wall across / along | OBSERVED FACT, UI source code | These controls exist. See [ShellPanel](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/ShellPanel.tsx) and [manual editor](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/components/workplane/ShellWallsEditor.tsx). Their units and state transitions require the corrections above. |
| Dividers follow curved and angled boundaries | OBSERVED FACT, source code | The implementation clips divider solids to the body's geometry: [cadShellGrid](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/cadShellGrid.ts#L246-L326). This supports the curved-wall close-ups, subject to successful generation. |
| Push in lip; Over the top outer rim; lids follow the body outline | OBSERVED FACT, official documentation | Supported by the [lid guide](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body). “Exact shape” is acceptable as outline-following language, not a zero-clearance claim. |
| Polygon with 6 or 3 sides; Cylinder, Capsule, Heart, Star; Heart in Decorative | OBSERVED FACT, source code | Supported by [shape catalog](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/shapeCatalog.ts) and [library sections](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/shapeLibrarySections.ts#L31-L45). |
| Hexagon can have flat left/right sides and front/back points | OBSERVED FACT, source code | The default polygon footprint has that orientation: [polygon construction](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/regularPolygonFootprint.ts#L14-L40). The 150 × 130 dimensions stretch it; no regularity claim is made. |
| Clips opposite a hinge; two-pin clip that hangs from the lid | OBSERVED FACT, source code | Supported by [clip construction](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidLatch.ts) and [UI description](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/messages.en.ts#L1093-L1097). Camera-battery-box analogy is reasonable. |
| Screw on is threaded; Bayonet uses outside lugs, internal L-slots, clockwise closing and a detent | OBSERVED FACT, source code and test source | Supported by [bayonet tests](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/tests/e2e/lidBayonet.e2e.ts#L88-L180) and [lid type implementation](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts). The round-body restriction is appropriate for these selected custom lids. |
| Three lugs; 45° slopes; Flip-top with a round opening and bending strip | OBSERVED FACT, source code and test source | Supported by [bayonet tests](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/tests/e2e/lidBayonet.e2e.ts) and [flip-top tests](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/tests/e2e/lidFlipTop.e2e.ts). The requested 20 mm opening remains a build input until the divider conflict is fixed. |
| Heart's paired magnet pockets and polarity-stacking method | OBSERVED FACT, official documentation | Supported by the [magnet instructions](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body). A successful default layout uses four paired positions, not one magnet at each literal heart “corner”; see [placement code](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L2320-L2370). |
| Full-height heart divider permits separate compartment labels; Outside engraves the lid top | OBSERVED FACT, source code | Labels are derived from openings near the rim: [room detection](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L6992-L7015). Outside/Inside and recessed lettering are confirmed by [UI strings](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/messages.en.ts#L1137-L1171). HIS / HERS are user-entered examples. |
| Increasing inner dimension at fixed outer size broadens the star; fillets round its corners | OBSERVED FACT, source code | Supported by [star geometry](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/starGeometry.ts). The change must start from the stated smaller inner value, not a proportionally scaled default. |
| Roof is a triangular prism lying on its side | OBSERVED FACT, source code | Confirmed by [Roof asset and orientation](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/shapeCatalog.ts#L536-L571). Polygon is suitable for an upright triangular box. |
| Automatic split lids follow straight rows rather than this Y layout | OBSERVED FACT, source code | Supported by [row grouping](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/lidTool.ts#L1490-L1532). It is not a square-only feature; outline shape and divider arrangement are different restrictions. |
| Looser Fit increases clearance; a small box-and-lid test is useful | OBSERVED FACT, official documentation | Supported by the [lid guide](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body) and [printing guide](https://layerling.com/guide/printing.html). A starting-point test is a reasonable claim. |
| Number and unit agreement across narration and visuals | CALCULATION, script comparison | 150 × 130 × 50; 100 × 100 × 60; 140 × 130 × 40; 220 × 80 × 40; 170 × 170 × 40; 180 × 156 × 40 match the spoken inputs. Divider, lug, fillet, and opening numbers also match; errors concern meaning or feasibility, not transcription. |
| Temperatures and non-factual lines | INTERPRETATION, scope review | No temperatures occur, so Fahrenheit-first is satisfied without conversion. All degree references are geometric angles. Preferences, promises to demonstrate, questions, and subscribe requests need no factual hedge. The outro inherits the build corrections above. |

## 4. Calculations rechecked

All entries in this section are **CALCULATION**. Numerical arithmetic was independently recomputed. Assumptions are stated rather than presented as measurements.

1. **Hexagon rim gap.** With ordinary inward hollowing, floor thickness = wall thickness = 2 mm. Divider top = 2 + 40 = 42 mm. Rim gap = 50 − 42 = **8 mm**. For a 10 mm gap, divider height = 50 − 2 − 10 = **38 mm**. Sources for the reference: [divider construction](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/cadShellGrid.ts#L267-L276).

2. **Other divider heights.** The star's 30 mm divider over a 2 mm floor leaves 40 − 2 − 30 = **8 mm** below the rim. A 25 mm capsule divider in a 40 mm body leaves **15 − floor thickness** mm; it is 13 mm if the floor is 2 mm. The capsule's wall/floor thickness is not specified, so 13 mm is conditional. For the proposed round-box correction, 60 − 2.4 − 5 = **52.6 mm** from the inside floor.

3. **Compartment counts.** Two full crossing grid dividers in one direction and one in the other give (2 + 1) × (1 + 1) = **6** cells when all strips intersect the hexagon interior. One divider each way gives (1 + 1) × (1 + 1) = **4** regions for the intended connected star layout. One complete wall makes 1 + 1 = **2** heart or cylinder compartments. Two end walls create three capsule regions; splitting only the middle gives 3 + 1 = **4**. These are topology counts, not claims of equal area. Unintended inherited walls change them.

4. **Triangle's dimensions and 30° geometry.** An equilateral triangle of side 180 mm has height 180 × √3 ÷ 2 = **155.8846 mm**. The script's 156 mm is close, but not exactly that height. Using outer vertices (−90, 0), (90, 0), (0, 156), the centroid is (0, 52). The two side midpoints are (−45, 78) and (45, 78). Each branch has horizontal run 45 mm and vertical offset 78 − 52 = **26 mm**. Angle from horizontal = atan(26 ÷ 45) = **30.0184°**. Slant 30 mm with the same run instead gives atan(30 ÷ 45) = **33.6901°**. These are outer-outline coordinates, not ready-to-enter dimensions for the inset cavity.

5. **Triangle area and the equal-region condition.** Outer area = 180 × 156 ÷ 2 = **14,040 mm²**. Joining the centroid to the three side midpoints divides this ideal area into thirds: 14,040 ÷ 3 = **4,680 mm²** each. For the top corner, two triangles each have area 45 × (156 − 52) ÷ 2 = 2,340 mm²; together, 4,680 mm². Wall material and finite divider thickness are excluded. Those require actual inner-area checks.

6. **Triangle cut count.** Three distinct whole lines through an interior junction create 2 × 3 = **6 sectors**. Three finite arms from that junction to the perimeter create **3 regions**. A whole-plane Split must not be animated as the latter operation.

7. **Star sizing.** Default inner/outer ratio = 20 ÷ 40 = **0.5**. At outer size 40 mm, the inner limit is 40 − 0.1 = **39.9 mm**. Uniform enlargement to 170 mm gives scale factor 170 ÷ 40 = **4.25**, and inner dimension 20 × 4.25 = **85 mm**. At outer size 170 mm, inner dimension 55 gives 55 ÷ 170 = **0.3235**. Thus 20 → 55 broadens a star only when the same 170 mm outer size is held fixed; 85 → 55 narrows it. [Source](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/starGeometry.ts#L87-L113).

8. **Capsule capacity.** For equal semicircular ends, radius = 80 ÷ 2 = **40 mm**. Straight middle length = 220 − 2 × 40 = **140 mm**. An intentionally generous zero-thickness diagonal bound is √(140² + 80²) = √26,000 = **161.2452 mm**, already shorter than the cited 175 mm pencil. Actual walls and the middle divider reduce usable space. Shallower end cups give a different result.

9. **Nominal bed layout.** Place the capsule's 220 mm axis parallel to one bed axis and the star beside its 80 mm dimension: required bounding rectangle = max(220, 170) × (80 + 170) = **220 × 250 mm**. On 256 × 256, the spare dimensions are 256 − 220 = **36 mm** and 256 − 250 = **6 mm**. This excludes hardware, cap rims, margins, and brims; it does not validate the proposed final plate.

10. **Fit is per side.** The documented Tight / Normal / Loose gaps are 0.1 / 0.2 / 0.3 mm per side. Across two opposing sides, they give 2 × gap = **0.2 / 0.4 / 0.6 mm** total nominal difference. Moving Normal → Loose adds 0.1 mm per side, or **0.2 mm across**. Physical results need testing. [Source](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body).

11. **Hexagon proportions are not a factual error.** For a regular hexagon with points front/back, width/depth = √3 ÷ 2 ≈ **0.8660**. The script uses 150 ÷ 130 ≈ **1.1538**, so the outline is stretched. It remains a hexagon; the script never calls it regular. Its six-sided description and flat-side orientation need no correction merely for this reason. [Coordinate source](https://github.com/henmedia/layerling/blob/db7c51b32f8d6e015ffc046478a055eb76be0f13/apps/web/src/lib/regularPolygonFootprint.ts).

12. **Angles versus temperatures.** A 45° slope from horizontal is 90° − 45° = **45°** from vertical as well. The triangle angle needs an explicit horizontal reference, and Slant needs millimeters. There are **no temperature conversions** to perform.

## 5. What cannot be verified without a real demonstration

These are **HYPOTHESIS** items unless otherwise labeled. They are not additional graded findings.

- **Exact build success: UNVERIFIABLE from the script.** Record all six from a known initial state, including units, inherited settings, wall clearing, hinge orientation, latch count, and final dimensions. The supplied folder has no model or recording to inspect. The code predicts behavior; it does not prove these exact builds succeeded.
- **Round dispensing: UNVERIFIABLE.** Confirm the corrected divider height permits the cap and flap. Show actual parts passing through the 20 mm opening. A CAD flap animation cannot establish dispensing, jamming, or whether contents mix over the lowered divider.
- **Triangle lids: UNVERIFIABLE.** Complete the revised trimming process. Check three separate solids, locating lips, edge clearances, independent removal, and coverage. If retaining “equal,” measure the usable compartment areas with the actual wall thickness.
- **Star: UNVERIFIABLE.** Confirm the requested 8 mm outer and 6 mm inner fillets, 2 mm hollowing, four compartments, and click bumps generate successfully together. A settings field alone does not show that the geometry operation succeeded. Compare physical lid types before claiming one is easier.
- **Heart magnets and labels: UNVERIFIABLE for this exact shape.** Source code attempts four paired positions unless the two-corner option is enabled. Confirm their actual placement, posts, magnet size, separation, lid thickness, and two label regions. The code does not substitute for this heart's preview or a retention test.
- **Capsule storage and ergonomics: UNVERIFIABLE.** Measure the clear compartments and use the intended items. The 25 mm divider input cannot prove that a pencil is easy to roll over or retrieve.
- **Support-free printing and moving-part performance: UNVERIFIABLE.** A geometry preview can show slopes and collisions. A slicer preview can show generated paths and supports. Neither measures printed overhang quality, clip retention, pin fit, detent torque, flap fatigue, or cycle life.
- **Test scope: INTERPRETATION.** One small box-and-lid print can establish a useful starting clearance for that setup. It cannot establish fit for every shape, enlarged parts, another filament, print-in-place joints, or long-term wear. The [official fit-test guide](https://layerling.com/guide/printing.html#your-printers-play-the-fit-test) specifically distinguishes some independently printed fits from print-in-place gaps.
- **Companion-video content: UNVERIFIABLE because primary content was inaccessible, not because a physical test is needed.** Inspect the three videos and the final description for the promised demonstrations and links.
- **Finished visuals: UNVERIFIABLE until produced.** The opening montage, colored triangle pieces, hinge/clip/hook animations, engraved labels, bed layouts, and outro should use the corrected models. Animation is evidence of what is illustrated, not proof that the printed mechanism works.

