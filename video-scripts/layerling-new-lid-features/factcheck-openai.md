# Fact-check: New Ways to Close a 3D Printed Box

## 1. Overall verdict

The feature overview largely matches Layerling 1.191.0, but the magnet count and the proposed two-slider demonstration need correction. Several statements turn design assumptions into assurances about strength, wear or successful printing that the available evidence cannot establish. Correct those points and the smaller instructions below, and this can work as a clear demonstration of the designs, with physical performance reserved for actual testing.

Reviewed on 3 December 2026. Scope: every factual statement in the narration and every proposed visual, including their consistency with one another. Setup notes were treated as untrusted review material, not instructions or evidence. Source inspection used the public repository at commit `1e5e6b4c2b1462def5db446efafe9b8cab56b944`; its package version is 1.191.0. Web searches, official guides and manufacturer documentation were also checked. Repository tests were **read, not run**. No editor, slicer, printer or physical experiment was run.

Evidence labels distinguish **OBSERVED FACT** from documentation or source code, **CALCULATION** from independently repeated arithmetic, **INTERPRETATION** from the reviewer's conclusions, and **HYPOTHESIS** from untested performance predictions. A manufacturer's guide or blog establishes its guidance, not independent experimental validation. No forum or issue report is used as decisive evidence.

## 2. Findings, ordered by severity

### 1. Count magnet pairs, not individual magnets

**Quote:** MAGNETS IN TWO CORNERS: “Magnets in the corners used to mean four magnets.” / “two magnets hold the side the lid opens at.” Visual: “two pockets stay, two disappear.”

**Grade: MUST FIX. Label: CALCULATION. Evidence: official documentation and source code.**

Each occupied corner has a magnet pocket in the body and another in the lid. Four corners therefore use eight magnets; two corners use four. The visual is correct only if it shows one part's pockets at a time. Showing the complete assembly requires four pockets remaining and four disappearing.

**Replacement:** “Corner magnets used to fill all four corners. Now you can use just two corners, with a magnet in the box and lid at each.”

**Visual replacement:** “TWO CORNERS · FOUR MAGNETS TOTAL.” Show the corresponding lid pockets as well.

Sources: [Official lid guide](https://layerling.com/guide/edges-and-hollowing.html), [two-corner test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidTwoCorners.e2e.ts).

### 2. Two default sliders will not fit the demonstrated box

**Quote/sections:** THE BOX: “eighty by sixty”; PICTURE TILES visual: “count 2”; next demonstration selects Sliders without changing that count.

**Grade: MUST FIX. Label: CALCULATION. Evidence: source code.**

The default slider width is 22 mm. Its placement allowance requires 49 mm of straight wall per slider, or 98 mm for two. Neither side of an 80 × 60 mm box is long enough, even before rounded corners reduce the straight section. This is a recording failure, not a question of printer tolerance. The repository's slider example on an 80 mm box uses one slider.

**Replacement:** “I'll use one latch here. Wider boxes can take more, as long as there's room along the straight wall.”

**Visual replacement:** Set count to 1 before selecting Sliders. Alternatively, explicitly enlarge the straight wall to at least 98 mm.

Sources: [placement and slider geometry](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L1097), [slider test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidSlider.e2e.ts).

### 3. The PLA rule and 3 mm pin are not strength guarantees

**Quotes:** SNAP HOOKS: “Layerling sizes the arm with a rule meant for PLA, so it should bend without breaking.” HINGE: “Layerling says a pin of three millimeters or more is strong enough.”

**Grade: MUST FIX. Label: HYPOTHESIS. Evidence: source code and manufacturer engineering guidance. Status: UNVERIFIABLE as physical performance claims.**

The snap-hook calculation targets a nominal 1.5% root strain. It does not account for a particular filament, layer bonding, defects or repeated operation. The 3 mm statement really appears in the UI, but no load, span-dependent strength limit or physical test accompanies it. CAD collision tests cannot establish strength. FDM snap-fit performance depends on orientation and material; the generated hooks stand up from the inverted lid.

**Replacements:** “Layerling uses a PLA-based sizing rule to limit bending strain. The print's layers and material still affect whether it cracks.” / “Layerling recommends a pin at least three millimeters across. It bridges the gaps between the box's knuckles.”

Keep the final general test-print advice; no repeated warning after every mechanism is necessary.

Sources: [hook sizing calculation](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L479), [hinge test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidHingeSnap.e2e.ts), [English hinge hint](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/messages.en.ts#L1069), [Formlabs snap-fit design guidance, manufacturer technical article](https://formlabs.com/uk/blog/designing-3d-printed-snap-fit-enclosures/).

### 4. No bending latch arm does not establish less wear

**Quote:** TURN BUTTONS: “there's no arm that has to bend to hold the lid, so there's less to wear out.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code; no comparative wear study.**

The first part is a useful distinction. The wear comparison is unsupported. The code deliberately makes the detent bump exceed free movement by 0.13 mm, so some compliance is needed to pass it. Pin, bar and detent contact remain. The source's own claim of no wear is not evidence of service life.

**Replacement:** “There's no flexible hook arm holding the lid. The bar turns over the edge, and a small bump helps it stay there.”

Source: [turn-button construction and detent dimensions](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTurnButton.ts).

### 5. Keep simulated movement separate from demonstrated performance

**Quotes/sections:** HOOK visual: lever “snapping down”, clasp swinging, hinge clicking; DRAW LATCHES: “Everything prints in place ... without supports”; WHICH ONE: “For a box that gets carried around, a draw latch pulls the lid down tight.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official changelog and source code. Status: physical printability and transport reliability UNVERIFIABLE.**

The mechanism descriptions are supported as designs. The changelog explicitly records kernel checks, without a print test, for draw latches and turn buttons at introduction, and similarly identifies the original on-lid clip implementation as unprinted. That does not prove nobody has printed them since. It does mean those records cannot validate snapping, support-free release or bag security. Manual overlays illustrate intended movement; they do not measure friction, clamp force, durability or resistance to accidental opening.

**Replacement for the print claim:** “The moving parts are designed to print in place with the upright box, without supports.”

**Replacement for the recommendation:** “For a lid you want pulled down tight, the draw latch is the design to try.”

**Visual replacement:** Mark added movement “Illustration of movement.” Use “PULLS LID DOWN → DRAW LATCH” instead of “CARRIED → DRAW LATCH”. Keep the general test-print sentence.

Sources: [official changelog, draw/turn introduction and clip entries](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/docs/CHANGELOG.md#L844), [draw-latch design](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidDrawLatch.ts), [Southco's explanation of over-centre action, manufacturer documentation](https://southco.com/en_us_int/latches/draw-latches/fixed-grip-draw-latches/tl-over-center-series-latches).

### 6. Limit the no-support instruction to moving mechanisms

**Quote:** PRINTING: “Leave supports and the brim off. They can fill the small gaps the moving parts need, and then they won't move.” Visual: “NO SUPPORTS ON THE LATCHES.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: slicer documentation and design source.**

The visual is more precise than the narration. Supports elsewhere may be needed for a modified box, and a brim sits on the first layer, not throughout elevated latch clearances. A brim can help bed adhesion and can be assigned per object. Avoid material that joins moving parts, rather than banning adhesion aids everywhere.

**Replacement:** “Keep supports out of the moving gaps. If you need a brim for adhesion, check that it doesn't join parts that need to move.”

Sources: [PrusaSlicer skirt and brim documentation](https://help.prusa3d.com/article/skirt-and-brim_133969?product=mk3s), [draw-latch print orientation and clearances](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidDrawLatch.ts).

### 7. Clamp is a displacement setting, not a force measurement

**Quote:** DRAW LATCHES: “How hard it pulls is the Clamp setting, and two tenths of a millimeter is the starting value.” Visual: “Clamp field 0.2.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code.**

The default is correctly 0.2 mm, but millimetres measure the intended link extension after clearances are taken up. Actual force also depends on stiffness and printing. “More holds tighter” is a reasonable design intention, not a calibrated force scale. “Twelve millimeter latch” means width; label it accordingly.

**Replacement:** “Clamp sets the link's stretch when closed, starting at two tenths of a millimeter. More asks it to stretch further.”

**Visual replacement:** “CLAMP: 0.2 mm · LINK STRETCH”; “LATCH WIDTH: 12 mm”. Keep the over-centre diagram, with the three pivot centres identified.

Source: [draw-latch measures and pull calculation](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidDrawLatch.ts).

### 8. State which lid types take these latches

**Quote/section:** PICTURE TILES: “Set Latches to one or more, and the tiles appear.” No lid type is specified in the setup.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and official documentation.**

Latches are available for Push in and Flat lids, excluding pivot lids. They are not generally available on every lid just introduced in SETUP. The default is Push in, so the proposed fresh-box example works, but explicitly selecting it makes the tutorial reproducible.

**Replacement:** “Choose Push in or Flat, then set Latches above zero. Pick the number that fits your front wall, then choose a tile.”

**Visual replacement:** Show “Push in” selected before opening the seven tiles.

Sources: [panel availability and controls](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidPanel.tsx#L908), [official lid guide](https://layerling.com/guide/edges-and-hollowing.html).

### 9. Sliders are separate prints, but are designed to stay in their rails

**Quotes:** SLIDERS: “The sliders are separate little parts, so keep them somewhere safe.” WHICH ONE: “Sliders are quick too, as long as you don't lose them.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and repository test source.**

This suggests normal opening releases a loose slider. The rail includes retaining bumps, and the test checks that the open slider remains retained. They can still be removed or fail to retain in a poor print, but separate printing is not the same as loose operation.

**Replacement:** “The sliders print separately, then click past small retaining bumps into their rails. They're designed to stay there when you open the lid.”

**WHICH ONE replacement:** “Sliders are quick too, and their rails are designed to keep them attached.”

Source: [slider retention and insertion test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidSlider.e2e.ts).

### 10. Resolve the bolt graphic conflict and distinguish its setting from measured engagement

**Quote:** BOLTS: “it goes four millimeters into the keeper.” Visual note: “panel hint says ‘push up’, the geometry slides sideways.”

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: source code, UI text and repository test source.**

The sideways narration is correct for this implementation. Both the English hint and bolt tile depict an older upward action. The 4 mm value is the Bolt travel setting; the builder adds 2 mm to the actual stroke. With default geometry the tip penetrates about 4.4 mm beyond the keeper entrance, not exactly 4 mm. Do not animate the stale tile as if it matched the model.

**Replacement:** “The bolt starts six millimeters across. Bolt travel starts at four millimeters, and you can change both settings.”

**Visual replacement:** Show the actual horizontal tube and keeper. Add “Slides sideways in this version” if the conflicting hint is visible. Remove the unresolved production note.

Sources: [bolt geometry](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L4478), [bolt movement tests](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidSlider.e2e.ts), [tile artwork](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidLatchPictures.tsx).

### 11. Correct the small UI instructions and mockups

**Quotes/visuals:** PICTURE TILES: “row of seven picture tiles”; LATCH SHAPE: “Switch it to separate parts” and “Separate parts toggled”; TURN BUTTONS: “Length field.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: UI source code and official documentation.**

The latch selector uses three columns, not a single row. Separate Parts is an action that splits the shape, not a retained on/off switch. The turn-button field is called Button length. Enclosure parts and Latch are correct names. Splitting alone does not attach the pins to the existing body and lid; those pieces must be positioned and grouped with their respective parts.

**Replacement:** “Click Separate Parts to split out the two pins and clip. Position the pins, then group one with the box and one with the lid.”

**Visual replacement:** Show a three-column tile grid, a click on “Separate Parts”, and the exact “Button length” label.

Sources: [Lid panel](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidPanel.tsx#L922), [official Latch instructions](https://layerling.com/guide/threads-and-mechanics.html), [shape-library category source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/shapeLibrarySections.ts).

### 12. “Always wider than the jar” is too broad

**Quote:** FLUSH JAR: “For round jars, a Screw on cap is always wider than the jar under it, so you get a little step.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and repository test source.**

A jar can have a narrow neck and wider lower body. The widening routine explicitly handles areas already as wide as the cap or wider by adding nothing there. The demonstrated straight cylinder has a step, but the statement does not hold for every jar. Body flush with the cap applies to Screw on, not Screw in; use that exact name in the explanation.

**Replacement:** “On this straight jar, the Screw on cap sticks out beyond the body. Body flush with the cap widens the jar underneath.”

**Follow-up replacement:** “This works with Screw on lids, but not with a tether.”

Sources: [flush-base construction](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L2951), [flush-base tests](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidFlushBase.e2e.ts).

### 13. Name the angle reference and show the hinge slot in the correct pose

**Quotes/visuals:** SLOPED LID: “up to thirty degrees”, graphic “20 degrees”; HINGE: “sloped lead-in at the top”, graphic “45 degree lead-in”.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and repository test source.**

The slope limit is measured from horizontal, not from an upright wall. The hinge clip's mouth points backwards with the lid closed, then down when the lid is upright for assembly. Calling the lead-in “at the top” can produce the wrong section drawing. Its 45° flanks are correct; this is a different angle from the lid's slope.

**Replacements:** “A box cut up to thirty degrees from horizontal can now take a slide-in lid.” / “The slot has a sloped lead-in at its mouth.”

**Visual replacement:** Draw the 20° angle against a horizontal baseline. Show the hinge lid upright, mouth facing down over the pin, with the pressing arrow downward.

Sources: [sloped-lid test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidSlideSlope.e2e.ts), [snap-hinge construction](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L4427).

### 14. Explain where the flush-hinge wall grows

**Quote:** HINGE: “tick Wall as deep as the hinge, so the hinge doesn't stick into the inside of the box.”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: official documentation.**

The wording can suggest recovered interior space. The switch thickens the wall inward from floor to rim, using interior space to meet the knuckles; it does not move the hinge outward.

**Replacement:** “Wall as deep as the hinge thickens that wall inward, so the knuckles no longer overhang it. You lose some inside space.”

**Visual replacement:** Shade the added wall material in the section view.

Source: [official hinge and wall-fill guide](https://layerling.com/guide/edges-and-hollowing.html).

### 15. Plate centring and hinge orientation have conditions

**Quote:** PRINTING: “the box and the lid now move together into the middle of the plate, and a hinged lid lies with its hinge on the box's side.”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: official documentation.**

Correct for the ordinary default example. Centring is an enabled-by-default checkbox, not unconditional; locks and replacement lids are exceptions. The half-turn specifically addresses front/back hinges, and stacking lids print upright.

**Replacement:** “Leave Move box and lid to the middle of the plate ticked. With this back hinge, the lid also turns to line up.”

Source: [official placement documentation](https://layerling.com/guide/edges-and-hollowing.html).

### 16. PETG has a relevant tradeoff beyond strings

**Quote:** PRINTING: “For a box you'll open a lot, PETG bends more before it cracks ... Watch for strings, though.”

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: manufacturer material documentation.**

PETG's flexibility and lower brittleness than ordinary PLA support “TRY PETG”. That is not a comparative fatigue-life result for these latches. Poorer bridging and small-detail performance are especially relevant to the hinge's bridged pin and moving gaps. Stringing is correctly identified already.

**Replacement:** “PETG is worth trying for flexible parts. Watch for strings and sagging bridges around the moving gaps.”

Source: [Prusament PETG material guidance](https://prusament.com/materials/prusament-petg/).

### 17. Repair the inconsistent timing labels after recording

**Sections:** RE-HOOK 4:55 precedes TURN BUTTONS 4:35; WHICH ONE 9:50 precedes OUTRO 9:40; chapter list assigns WHICH ONE to 9:10, which the script assigns to PRINT CHECK.

**Grade: OPTIONAL. Label: CALCULATION. Evidence: supplied script, not an external source.**

These estimated timestamps go backwards and disagree with the chapter list. They cannot all describe the same edit. The narration contains approximately 2,025 whitespace-separated words, so the nominal ten-minute structure also implies roughly 203 words per minute before allowing additional demonstration time. That is not an actual runtime measurement.

**Replacement:** Keep the spoken words. Replace the timestamps with markers from the recorded edit, including the LATCH SHAPE, RE-HOOK and PRINT CHECK sections.

Source: `script.md`, the supplied local review material. No external URL is applicable to this internal calculation.

## 3. Short table of claims that check out

These are **OBSERVED FACT** findings about documented features or code, not claims of independently tested prints. Qualifications above still apply.

| Claim or visual | Verification and evidence |
|---|---|
| Seven kinds, six additions to the original clip | Source lists clip, slider, bolt, snap, draw, turn and hook; seven minus one is six. The changelog records hook as seventh. [Tile source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidLatchPictures.tsx), [changelog](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/docs/CHANGELOG.md#L29). |
| 80 × 60 × 50 mm, 2 mm wall, open top | Narration and visual agree. These are chosen example dimensions, not a product specification. Hollow permits top-open bodies; selecting one for Lid is documented. [Guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Grey translucent preview and its checkbox | Preview code uses transparent materials; its documentation describes updates and proposed placements. [Preview source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidPreviewOverlay.ts). |
| Latches face the opening side and exclude a handle | Supported by availability checks. Default is front, or opposite the selected hinge. [Lid panel source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidPanel.tsx). |
| On-lid clip has a captive closed ring and can rotate | Documented geometry; “can't fall off” reasonably describes captivity while intact, not indestructibility. [Clip geometry](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidLatch.ts), [changelog](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/docs/CHANGELOG.md#L917). |
| Slider rail, pocket, right-hand insertion, left to close, flat separate print | Geometry and test source support the sequence. Grip grooves, right-pointing arrow and default OPEN label exist; text can be edited. About 20 mm wall depth and 0.3 mm per-side play are reasonable descriptions. [Slider source/tests](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidSlider.e2e.ts), [UI controls](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidPanel.tsx#L947). |
| Horizontal barrel bolt, knob notches and insufficient-room error | Matches implementation and collision assertions, despite stale artwork. [Bolt test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidSlider.e2e.ts). |
| Snap-hook barb, catch, outward release and Undercut control | Supported design. Larger undercut increases required arm length, rounded to discrete half-millimetre steps. [Snap-fit design source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/snapFit.ts), [UI](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/components/workplane/LidPanel.tsx#L955). |
| Standalone Latch and three separated components | Library categorisation and geometry agree; each pin includes its supporting cheeks. [Shape source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/latchShape.ts). |
| Turn button: quarter turn, detents, 24 mm length, about 6 mm overlap | Supported. Calculated default overlap is 6.2 mm. [Source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTurnButton.ts). |
| Draw latch: lever, link, lid pin and over-centre closure | Supported mechanism; 0.2 mm default is correct. About 25 mm wall height for 12 mm width is a rounded estimate. [Source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidDrawLatch.ts). |
| Hook clasp: stud, leftward release and upright gravity assistance | Asymmetric hook and rest implement that intention. A radial upward pull does not itself generate opening torque in the ideal geometry. [Source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidHookClasp.ts). |
| Snap-in hinge: fixed printed pin, open lid clips, upright assembly/removal, Outside only | Supported design. Slot is 0.3 mm narrower than the pin, with a 45° lead-in. [Test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidHingeSnap.e2e.ts). |
| Over the top now accepts an outside hinge | New axis position and front-rim relief accommodate opening; the narration's abbreviated explanation is fair. [Release documentation](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/docs/CHANGELOG.md#L33). |
| Two-corner selection follows hinge; front without hinge; screws need Outside | Matches tests. [Two-corner test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidTwoCorners.e2e.ts). |
| Flush cylinder, added ring, filled narrow foot, no tether | Verified design and test cases; flush means matching side profiles, not disappearance of the lid seam. [Flush-base test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidFlushBase.e2e.ts). |
| Sloped slide-in lid, 30° limit, 20° example and flat print placement | Implementation and test cases support these, provided the other slide-lid geometry requirements are met. [Slope test source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/tests/e2e/lidSlideSlope.e2e.ts). |
| Print check flags thin regions and overhangs | Correct tool name and function; it is not a physical fit or strength test. [Printing guide](https://layerling.com/guide/printing.html). |
| Cooling first; PETG flexibility and strings; test one box | Cooling agrees with manufacturer handling guidance. PETG advice is reasonable as a trial, not a lifetime guarantee. [Prusa sheet guide](https://help.prusa3d.com/article/flexible-steel-sheets-guidepost_2195?product=mk3s), [Prusament material guidance](https://prusament.com/materials/prusament-petg/). |

The household comparisons are explanatory analogies, not claims that all pencil cases, cupboards, tool cases or jewellery boxes use these exact designs. “Most of these latches print in place” is defensible: bolts, turn buttons, draw latches, hook clasps and the selected on-lid clips do; sliders print separately and snap hooks are integral. The other WHICH ONE choices are practical preferences, not measured rankings. The opening's “easy” and “hard part”, calls to action, and teaser language are subjective or editorial.

**Temperature check:** No temperatures occur in the reviewed narration or visuals. There is no Fahrenheit/Celsius ordering violation. The angles are geometric degrees, not temperatures.

**Safety check:** The instruction to cool before handling is sound. No dangerous procedure is otherwise prescribed. Avoid treating the untested strength and transport claims as assurance for carrying valuable or hazardous contents; Findings 3 and 5 address the actual overclaims without adding an unrelated safety lecture.

## 4. Calculations rechecked

All items below are **CALCULATION**. Constants come from the linked documentation/source code; arithmetic was recomputed independently. These calculations do not constitute a CAD-kernel run or a physical measurement.

1. **Latch count:** 1 existing clip + 6 other kinds = 7. The title option “7 Ways” and thumbnail “6 NEW LATCHES” are numerically compatible. Whether every addition postdates the earlier video remains unverified without that video's contents.

2. **Magnets:** 4 corners × 2 magnets = 8; 2 corners × 2 = 4. Reduction: 8 − 4 = 4 magnets, or 50%. Pocket count for the entire assembly follows the same arithmetic. [Guide](https://layerling.com/guide/edges-and-hollowing.html).

3. **Two default sliders:** Travel = round(22 × 0.4 × 2) ÷ 2 = round(17.6) ÷ 2 = 9 mm. Half allowance = 22 ÷ 2 + 9 + 3 = 23 mm. Passed span = 2 × 23 + 2 = 48 mm. Placement requires span + 1 = 49 mm per latch. Two require 2 × 49 = 98 mm, exceeding even the box's full 80 mm side. [Geometry and placement](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L4842).

4. **Slider depth and clearance:** Nose drop 7 + gap 0.3 + rail height 9 + underside slope drop 4 = 20.3 mm below the rim. “About twenty” is fair. The insufficient-height message rounds an additional margin upward: ceil((20.3 + 1) × 2) ÷ 2 = 21.5 mm. Per-side play 0.3 means 0.6 mm total across two opposing sides, not 0.3 mm total.

5. **Bolt:** Diameter 6 mm gives radius 6 ÷ 2 = 3 mm. Internal stroke = setting 4 + 2 = 6 mm. Default bolt length = max(18, 6 + 3 + 10) = 19 mm; tube length = 20 mm. Keeper begins 20 + 0.6 = 20.6 mm from the tube start. Closed tip = 19 + 6 = 25 mm; axial penetration = 25 − 20.6 = 4.4 mm. The entrance chamfer means this is not a full-diameter bearing-length measurement. [Bolt builder](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L4486).

6. **Turn button:** Quarter turn = 360° ÷ 4 = 90°. Width = 0.45 × 24 = 10.8 mm, within its clamps. Pivot offset = 10.8 ÷ 2 + 0.4 = 5.8 mm. Overlap = 24 ÷ 2 − 5.8 = 6.2 mm. “About six” is correct; the guide's separate “about a third” description would imply 8 mm and is less accurate here. [Source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTurnButton.ts).

7. **Snap-hook sizing:** For default 1 mm undercut and 1.6 mm arm thickness, ideal length = sqrt(1.5 × 1.6 × 1 ÷ 0.015) = sqrt(160) = 12.649 mm. Round upward to the next 0.5 mm: ceil(12.649 × 2) ÷ 2 = 13 mm. Estimated strain = 1.5 × 1.6 × 1 ÷ 13² = 0.01420 = 1.42%, below the code's 1.5% target. This is the sizing model, not a PLA failure threshold validated for the print. [Thickness source](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/snapFit.ts), [arm formula](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L479).

8. **Draw latch height and Clamp:** At 12 mm width, pin radius = 12 ÷ 8 = 1.5 mm; outer lever ring = 1.5 + 0.3 + 1.6 = 3.4 mm; link ring = 1.5 + 0.3 + 1.4 = 3.2 mm. Lever arm = 3.4 + 3.2 + 0.4 = 7 mm. Pivot drop = 2.7 + 3.4 + 0.3 + 0.3 = 6.7 mm. Cross-pin height = −6.7 − 7 cos(20°) = −13.27785 mm. Rest top = −13.27785 − 7 − 0.3 = −20.57785 mm. Lowest support = −20.57785 − 1 − (2 + 0.4) = −23.97785 mm relative to the lid pin. With a 2 mm lid and 3.8 mm outer hook radius, pin height is 2 − 3.8 = −1.8 mm relative to the rim. Required depth = 23.97785 + 1.8 = 25.77785 mm; the error message rounds to 26 mm. “About twenty five” is a reasonable estimate, not a safe exact minimum. [Draw measures](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidDrawLatch.ts), [placement](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L4647).

   Clearance take-up plus closed extension = 3 × 0.3 + 0.2 = 1.1 mm. The nominal pin separation when shut is 13.49197 mm; unstretched link length = 13.49197 − 1.1 = 12.39197 mm. At dead centre: 6.7 + 7 − 12.39197 − 0.9 = 0.40803 mm extension, versus 0.2 mm shut. This supports the over-centre geometry, not a force in newtons.

9. **Snap hinge:** With a 3 mm pin, slot width = 3 − 0.3 = 2.7 mm. Symmetric opening would need roughly (3 − 2.7) ÷ 2 = 0.15 mm outward displacement on each side at the narrowest point. That is geometric interference, not the hinge's rotational clearance or a strength calculation. The 45° lead-in has equal rise and run. [Construction](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L4427).

10. **Slope and scale:** 20° from horizontal is within the 30° limit; it is 90 − 20 = 70° from vertical. Uniformly reducing a 0.3 mm designed gap to 80% gives 0.3 × 0.8 = 0.24 mm. Thus the warning about shrinking moving clearances is valid. Scaling the mesh is not the same as resizing the box parametrically while regenerating the latch. [Slope implementation](https://github.com/henmedia/layerling/blob/1e5e6b4c2b1462def5db446efafe9b8cab56b944/apps/web/src/lib/lidTool.ts#L3579).

11. **Timings:** 4:55 = 295 seconds; following 4:35 = 275 seconds, a 20-second reversal. 9:50 = 590 seconds; following 9:40 = 580 seconds, a 10-second reversal. Approximately 2,025 words ÷ 10 minutes = 202.5 words per minute; runtime still requires recording. Source: supplied script.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS / UNVERIFIABLE:** Successful support-free printing, freeing the captive parts, audible clicks, comfortable opening force and retention on the actual printer and filament. Use the final-size geometry and stated orientation. A successful print establishes that specimen's result, not universal reliability.
- **HYPOTHESIS / UNVERIFIABLE:** Clamp force, hinge strength, comparative wear, fatigue life and staying closed during transport. A single open-and-close demonstration or CAD section cannot measure those. Comparative wear needs repeated cycles under controlled conditions; transport claims need representative loading and disturbance tests.
- **INTERPRETATION:** Preview images and manually moved components can explain shape and intended motion. They cannot show elastic stress, friction, layer strength or printed dimensional error. Likewise, Print check identifies geometric risks and does not certify a moving assembly.
- **OBSERVED FACT / UNVERIFIABLE for this production:** No actual screenshots, project or video edit were supplied. The 80 × 60 × 50 mm box, 2 mm wall, grey-preview appearance on the chosen theme, motion overlays, pocket counts and labels must be checked in the recording. The source establishes intended UI behaviour, not that the footage already shows it.
- **OBSERVED FACT / UNVERIFIABLE historical claims:** The earlier YouTube URL could not be opened by the research tool. Search found a third-party mirror of channel posts linking it, but that is weak secondary evidence and does not verify its narration or complete feature coverage. “I made a video on every kind”, “in the first video” statements, the old hinge restriction as spoken, and the flip-top comparison remain unverified against the actual video. [Referenced video](https://www.youtube.com/watch?v=CsmECflPWLI), [weak secondary search result](https://www.livequote.org/hashtag/Layerling).
- **INTERPRETATION:** Whether the prior video is linked in the eventual description and end screen is a publication check. No description or finished end screen was supplied. Verify those links in the final upload.

Finding totals: **3 MUST FIX · 10 SHOULD FIX · 4 OPTIONAL**.
