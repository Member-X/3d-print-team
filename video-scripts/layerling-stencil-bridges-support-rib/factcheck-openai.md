# Fact-check: Layerling stencil bridges and support rib

## 1. Overall verdict

The basic explanation is sound, and Layerling's published v1.202.0 source confirms most of the tools, defaults, and geometry. The script needs corrections to the no-contact claim, bridge-gap demonstration, slicer guarantees, two UI instructions, and several claims about printing performance. Keep the tutorial, but distinguish documented software behavior from physical results that have not been demonstrated.

Reviewed on December 14, 2026. Scope: all narration and proposed visuals, excluding the setup notes as evidence or instructions. The source review used the published **v1.202.0** tag, which exists in the [official release record][REL], plus web searches and primary documentation. No slicer, printer, paint test, or mechanical experiment was run. No forum or issue report is used as proof; performance assertions in source comments remain developer assertions, not experimental validation. Counts below treat related repetitions as one finding: **9 MUST FIX, 10 SHOULD FIX, 2 OPTIONAL**.

## 2. Findings, ordered by severity

### 1. The support cannot hold the part while never making contact

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: source code and official documentation; physical performance UNVERIFIABLE here.**

**Script:** SETUP: “a rib that never actually touches your part can still hold it up.” PAYOFF repeats this and says “All the holding is done by those little one-layer bridges.”

The script confuses the rib's sloping wall with the complete support, including its bridges. At the default end gap of zero, the source deliberately extends bridges into the part. At a positive end gap, any grip attributed to filament spreading still requires actual contact. A remaining clearance could also close when the part moves, but that is contact too. The documentation's claim about filament squash does not establish that the proposed printer and settings will achieve it.

**Replacement:** “The rib's sloping wall stays clear of the part. Tiny bridges make the contact that holds it steady, then break away afterwards.”

For the setup teaser: “At the end, I'll show how tiny bridges hold the part while the rib's sloping wall stays clear.”

**Visual correction:** Highlight the wall clearance separately from the bridge contacts. Do not animate force transfer across a permanently empty gap.

**Sources:** [Versioned rib generator][SR]; [official support-rib guide][PRINT].

### 2. The illustrated 0.2 mm bridge-end gap can prevent creation

**Grade: MUST FIX. Label: CALCULATION. Evidence: source code.**

**Script:** OTHER SETTINGS: “Set a small gap, and the bridges stop just short of it.” **Visual:** “Bridge gap 0 → 0.2,” following the earlier default “GAP 0.2 MM.”

The two gaps use different references. `Gap to the part` is perpendicular to the sloping face; `Gap at the bridge ends` is horizontal within a print layer. The generator requires a bridge to project at least 0.1 mm beyond the rib. At a 45° face, the default 0.2 mm normal gap allows only about 0.183 mm at the bridge ends. Setting 0.2 mm therefore produces `bridgeGapTooWide`, rather than the successful preview described. The guide explicitly says to widen the main gap as well. Arithmetic is in section 4.

**Replacement:** “To leave a gap at the bridge ends, widen Gap to the part too. Otherwise, the bridges can end inside the rib.”

**Visual correction:** At 45°, show `Gap to the part: 0.30 mm` and `Gap at the bridge ends: 0.20 mm`, then verify successful creation. This clears the geometric check, but does not prove adhesion in a print. Draw each dimension in its correct direction.

**Sources:** [Versioned rib generator, including `BRIDGE_MIN_REACH`][SR]; [official guide][PRINT]; [English setting labels and error message][EN].

### 3. A stabilizing rib is not a substitute for every overhang support

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: source code and slicer documentation.**

**Script:** WHY TILT: “a thin wall that does the same job”; PRINTING AND REMOVING: “Leave your slicer's automatic supports off ... because the rib is already doing that job.” **Visual:** “SLICER SUPPORTS: OFF.”

The rib is designed for a tilted part whose surfaces can already print, but whose narrow base needs stabilization. It does not provide continuous support beneath every unsupported surface elsewhere on a hook. A successful rib operation or a support-remedy button does not establish that all other support requirements have disappeared.

**Replacement:** “This rib steadies the tilted part. Leave automatic supports off only after checking that the rest of this model can print without them.”

**Visual correction:** Replace the unconditional card with “CHECK ALL OVERHANGS BEFORE TURNING SUPPORTS OFF.” Show the complete toolpath preview, not just the rib.

**Sources:** [Rib generator's design description][SR]; [Prusa support-material documentation][SUPPORT].

### 4. The hook's orientation and strength claims need the actual model

**Grade: MUST FIX. Label: HYPOTHESIS. Evidence: manufacturer engineering guidance and source code; specific result UNVERIFIABLE.**

**Script:** WHY TILT: “Lying flat, the curve ... needs supports”; “Standing up straight, the layers run the weak way”; tilted, “it prints without supports, and the layers run along the hook.” **Visual:** “LAYERS RUN ACROSS = WEAK,” then an overhang view clearing.

These outcomes depend on the hook geometry, tilt axis, toolpaths, and direction of loading. None is supplied. Tilting does not make horizontal print layers follow an entire curved hook. FDM strength is direction-dependent, but that alone cannot rank these three unspecified orientations. Layerling's overhang display measures an angle from vertical; its disappearance is a geometric threshold result, not proof of printability or strength.

**Replacement:** “Orientation changes the hook's overhangs and layer direction. I'll compare this model in the slicer, then test how it handles its intended load.”

For the angle sentence: “Around forty-five degrees from vertical is a starting point. Check the whole model, because cooling, material and geometry affect what prints cleanly.”

**Visual correction:** Show the actual model, a vertical angle reference, horizontal layer planes, and the intended load arrow. Remove the categorical strength label until supported by a relevant test.

**Sources:** [Stratasys engineering explanation of orientation and directional strength][STRENGTH]; [Layerling overhang-angle implementation][OVERHANG]; [Prusa bridging guidance][BRIDGING].

### 5. Nozzle-based dimensions do not guarantee an exact number of extrusion paths

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: source code and slicer documentation.**

**Script:** MAKING A RIB: “the slicer prints each one as one clean line”; OTHER SETTINGS: “a rib two lines thick ... bridges one line wide”; REMOVING: “you'll see each bridge as one short line.” **Visual:** “ONE LINE · ONE LAYER.”

The CAD defaults are 0.8 mm rib thickness and 0.4 mm bridge width for a 0.4 mm nozzle. These are dimensional targets, not a command to the slicer. Extrusion width, wall generator, feature filtering, and layer placement determine the output. Prusa explicitly documents variable-width Arachne paths and explains why two 0.45 mm paths need not make a 0.90 mm wall. Matching Layerling's first-layer and regular-layer settings is necessary for its intended layer grid, but does not guarantee path generation. A mismatch can alter or omit a bridge; it does not inevitably put every bridge “between layers.”

**Replacement:** “The defaults make a point-eight-millimeter rib and point-four-millimeter bridges. Match both layer heights, then check the preview for each bridge's actual path.”

For troubleshooting: “If bridges disappear, check both layer heights, line width and thin-feature settings. Use fixed layer heights for this setup.”

**Visual correction:** Label CAD dimensions as dimensions. Use “ONE PATH · ONE LAYER” only when an actual slice shows that result. Adaptive layers, scaling, rotation, or changed vertical placement after rib creation need a fresh check.

**Sources:** [Versioned dimensional and layer-grid code][SR]; [Prusa layers and perimeters][LAYERS]; [Arachne documentation][ARACHNE]; [variable-layer-height documentation][VARIABLE].

### 6. An oval foot can still warp

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: manufacturer troubleshooting documentation and source code.**

**Script:** MAKING A RIB: “An oval has no corners, so there's nothing to curl up off the bed as it cools.”

The source confirms an oval foot, but not immunity to lifting. Warping comes from thermal contraction and adhesion conditions, not solely the presence of corners. “No corners” does not mean “nothing can curl.”

**Replacement:** “The oval foot gives the thin rib more contact with the bed. It avoids sharp corners, but good bed adhesion still matters.”

**Visual correction:** Keep the oval label. Do not imply a guarantee against warping.

**Sources:** [Foot geometry][SR]; [Prusa warping documentation][WARP].

### 7. The stencil Height and Position instructions do not match v1.202.0

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code.**

**Script:** SETTINGS: “Leave it empty and the bridge is as thick as the plate. Make it lower, and the last setting appears: position.”

The panel displays a numeric full-height value initially. Position is rendered unconditionally, including at full height. Clearing the number is not a documented reset to full height: the shared input treats blank text as invalid and retains its current value. Internally `null` means full height, but that implementation detail is not the UI instruction.

**Replacement:** “Bridge height starts at the plate's thickness. Lower it, then use Position to put the bridge at the bottom, middle or top.”

**Visual correction:** Show Position already present. Restore full height by setting the displayed height to the plate thickness.

**Sources:** [Stencil panel][SP]; [shared numeric control][SLIDER]; [measurement parser][MEASURE]; [stencil settings][ST].

### 8. The remedy belongs to Print analysis, not Print check

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code and official documentation.**

**Script:** WHEN IT SAYS NO: “Layerling's print check can send you here too.” **Visual:** “Print check panel: ‘Support needed’ finding with the Support rib button.”

These are separate tools. `Print check` has summary rows such as Overhangs and Small contact with the plate. `Print analysis` displays layer findings and remedy buttons. Its unsupported-area and bridge findings can offer Support rib. “Support needed” is the beginning of remedy text, not the name of a Print check row.

**Replacement:** “Print analysis can send you here too. Some findings offer a Support rib button, though the face still has to meet the tool's rules.”

**Visual correction:** Show **Print analysis**, the actual finding, and its remedy button. Do not fabricate a Print check panel with these controls.

**Sources:** [Print analysis panel][ANALYSIS]; [action assignment][LC]; [Print check panel][PC]; [English UI strings][EN].

### 9. Food safety applies when powder touches the stencil, not just when the stencil touches the cake

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer food-use guidance.**

**Script:** STENCIL USE: “They're great for dusting powdered sugar or cocoa on a cake. If yours will touch food, the food-safe video ... covers what to check first.”

Sugar and cocoa passing through or landing on a stencil are themselves food contact. The wording can suggest that holding an ordinary print above the cake avoids the concern. A PLA or PETG material name alone does not establish suitability of the printed article, additives, manufacturing process, or cleaning method. The referenced channel video is not supplied and cannot carry the entire safety qualification.

**Replacement:** “For cakes, use a stencil made for food contact. Sugar and cocoa touch it too, even if you hold it above the cake.”

**Visual correction:** Use a dedicated food-contact stencil in the cake footage. Keep the linked-video card only after verifying the actual link and advice.

**Sources:** [Prusa food-safe FDM guidance][FOOD]; [culinary stencil manufacturer's product and dusting instructions][CAKE].

### 10. “Every font,” “almost any word,” and “any font, any word” overpromise

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: type designer documentation and source code.**

**Script:** SETUP: “the problem is the same in every font”; WHY LETTERS: “So almost any word you type has at least one”; PAYOFF: “any font, any word, and every letter keeps its middle.”

Stencil fonts already address enclosed counters. Ordinary uppercase words such as TEXT or SKY can have no enclosed islands. The long letter list is acceptable with its existing “depending on the font” qualification, but it does not establish the frequency claim. Layerling also records unreachable islands and may find fewer bridges than requested, so the ending promises more than its own earlier warning allows.

**Replacement:** “Lots of fonts leave loose centers when you cut their letters through a plate. Stencil bridges can connect those centers without changing fonts.”

For the ending: “Keep the font you like, add bridges, and check that every loose center is connected.”

**Visual correction:** Retain “DEPENDS ON THE FONT,” and make sure the actual glyphs shown have the highlighted counters. Use a conventional, non-stencil BOOK font for the four-island example.

**Sources:** [Type designer's stencil-font specimen][FONT]; [bridge search and unreachable-island handling][SB].

### 11. Stencil bridges are not guaranteed to print trouble-free

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer bridging documentation.**

**Script:** STENCIL PRINTING: bottom/full-height bridges “print without any trouble”; elevated bridges are “so short ... no supports needed.”

Bed-supported bridges avoid an unsupported span, but still depend on adhesion and printable feature size. Elevated bridges have a span set by the letter's stroke geometry and size, which the script never gives. Short spans are favorable, but cooling, material and settings still matter. A width of 1.5 mm does not state the distance being bridged.

**Replacement:** “Bottom and full-height bridges start on the bed. Raised bridges span the letter opening, so check their length and test your bridging settings.”

**Visual correction:** Label the actual unsupported span, not only bridge width. A slicer preview shows planned extrusion, not whether it will sag.

**Source:** [Prusa bridging guidance][BRIDGING].

### 12. The filament-saving comparison has no measurements yet

**Grade: SHOULD FIX. Label: HYPOTHESIS. Evidence: slicer documentation; proposed comparison UNVERIFIABLE.**

**Script:** SETUP: “slicers usually solve with a lot of extra filament”; WHY TILT: “a fraction of the filament.” **Visual:** tree supports versus rib, with CLI-derived grams.

No model, slice, profile, or gram values are supplied. Slicer-generated supports are not a single wasteful category: organic/tree supports are intended to reduce material and contact. The comparison can establish estimated consumption for one specified setup, not that ribs generally save a particular fraction or provide equal stabilization.

**Replacement:** “We'll compare the rib with slicer supports on this model. The slice estimates show the material difference for these settings.”

**Visual correction:** Label values “SLICER ESTIMATE.” Match the part, orientation, material, nozzle, layer heights and quality settings. Include the rib's foot and bridges. State whether values are total job mass or added support mass; compare equivalent quantities. Do not show placeholder grams as results.

**Sources:** [Prusa support-material documentation][SUPPORT]; [organic-support documentation][ORGANIC].

### 13. Nozzle impacts are conditional, and brims can help tall prints

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer troubleshooting and slicer documentation.**

**Script:** WHY TILT: “the nozzle bumps it on every layer”; “a brim doesn't stop a tall part rocking.”

Prusa documents possible impacts from raised or accumulated material, including crossings in grid infill. It does not describe an impact on every layer as inevitable. Its brim guidance specifically recommends brims for tall objects with small bases. A brim is not an upper brace, but dismissing its effect on rocking or tipping is too categorical.

**Replacement:** “A narrow base can let the part wobble, especially if the nozzle catches it. A brim helps adhesion; a rib adds bracing higher up.”

**Visual correction:** Mark the tip-over sequence as an illustration unless it reproduces a filmed failure. Do not animate routine nozzle collisions as unavoidable.

**Sources:** [Prusa infill-pattern documentation][INFILL]; [Prusa skirt and brim documentation][BRIM].

### 14. Explain the rib's angle reference and its missing face constraint

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code.**

**Script:** WHEN IT SAYS NO: “between fifteen and seventy-five degrees”; “Flatter ... a rib can't stand under it. Steeper ... it doesn't need one”; “click the flat face just above the rounding.”

These are software eligibility limits, measured from the bed, not universal physical limits on useful bracing. A near-vertical tall part can still be unstable. The selected downward-facing plane must reach the bed, or end no more than 3 mm above it at a rounded/chamfered bottom edge. A part merely touching the bed elsewhere is insufficient. The application can also reject a rib that intersects the part. Its messages can be generic, so “always tells you why” should not promise a diagnosis in every failure.

**Replacement:** “This tool accepts flat, downward-facing surfaces fifteen to seventy-five degrees from the bed. That's its allowed range, not a guarantee of stability.”

“The face must reach the bed, or stop within three millimeters at a rounded edge. The part itself must sit on the bed.”

**Visual correction:** Draw the angle from the bed here and from vertical in the overhang example. Label the 3 mm edge allowance. Present rejection messages as the tool's rules.

**Sources:** [Rib face validation and collision checks][SR]; [overhang angle reference][OVERHANG]; [English error strings][EN].

### 15. Paint reaching under a raised bridge is plausible, not a demonstrated improvement

**Grade: SHOULD FIX. Label: HYPOTHESIS. Evidence: official feature documentation and stencil-maker instructions.**

**Script:** SETTINGS: “a spray or a soft dab can creep in a little and soften that gap.” **Visual:** mist arrow under the raised bridge.

The official guide supports the geometric point that a top bridge leaves space beneath it. Whether useful paint coverage results depends on clearance, spray angle, paint, surface and technique. Manufacturer stencil instructions generally seek to limit paint spreading under edges. The script's scrap-test advice is good, but an animation cannot establish the amount, sharpness, or benefit of the effect, particularly for a soft dab.

**Replacement:** “A raised bridge leaves space underneath. Spray may reach into it, but it can blur the edge too. Compare both versions on scrap.”

**Visual correction:** Label the arrow as a possible paint path. Show a matched physical comparison before presenting a cleaner or softer result as observed.

**Sources:** [Layerling stencil guide][TEXT]; [Designer Stencils application guidance][PAINT].

### 16. The stencil thickness recommendation is a starting choice, not a verified optimum

**Grade: SHOULD FIX. Label: HYPOTHESIS. Evidence: manufacturer instructions and Layerling documentation; 1–2 mm recommendation UNVERIFIABLE as a general optimum.**

**Script:** STENCIL USE: “A thin plate makes a sharper stencil, because the paint brush can get right into the corners. Around one to two millimeters is a good range.” **Visual:** “1–2 MM THICK · PLA = STIFF · PETG = BENDS.”

Thinness alone does not guarantee sharper paint edges. Surface contact and paint loading matter. One to two millimeters may be a workable test range for a flat printed stencil, but the script also suggests curved mugs and flowerpots without specifying radius or stiffness. Layerling's own vessel-pattern guide suggests 0.6–1 mm for that separate application. PLA stiffness and PETG flexibility are reasonable general descriptions, not a promise that any PETG stencil will wrap around a mug.

**Replacement:** “For a flat stencil, try one to two millimeters and test the result. Curved surfaces may need a thinner stencil that fits closely.”

**Visual correction:** Use “FLAT STENCIL: TRY 1–2 MM.” Keep the PLA/PETG shorthand only with samples of the same dimensions, rather than implying material alone determines bending.

**Sources:** [Stencil application guidance][PAINT]; [Layerling vessel-pattern guidance][SHAPES]; [Prusa PLA documentation][PLA]; [Prusa PETG documentation][PETG].

### 17. Clean removal, extra height, and PETG stiffness are overstated

**Grade: SHOULD FIX. Label: HYPOTHESIS. Evidence: source code and manufacturer material documentation.**

**Script:** OTHER SETTINGS: “Taller holds better, but takes longer to snap off”; REMOVING: “Fingers usually do it. Flush cutters help on a stiff filament like PETG”; PAYOFF: “doesn't wobble,” “leaving only tiny marks.”

The generator can add more connections as rib height increases. That does not establish a universal improvement in stability or a predictable removal time. Stability, breakaway force, surface damage and one-piece removal need physical tests. PETG's toughness and flexibility explain difficult breakaway behavior more directly than calling it stiff, especially after presenting it as the more flexible stencil choice. Prusa lists PETG support removal as difficult.

**Replacement:** “A taller rib can add bracing and more connections to remove. Test the height and bridge size for your part and filament.”

“Let it cool, then gently remove the rib. Tough materials like PETG may need cutters, and the contact points may need cleanup.”

For the payoff: “The aim is a steadier print with small contact marks. A real print will show how easily this rib comes away.”

**Visual correction:** Mark the breakaway animation as illustrative. Do not use an animated clean surface as evidence of easy removal or minimal scarring.

**Sources:** [Rib height and bridge-count code][SR]; [Prusa PETG properties and removal cautions][PETG].

### 18. Add a brief spray-paint safety instruction

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer safety data sheet.**

**Script:** STENCIL USE: “With spray paint, a few light coats beat one heavy one.” **Visual:** spray-painting cutaway.

The light-coat advice is supported. The demonstration should also communicate the product's ventilation and ignition precautions, rather than imply that indoor spraying beside normal crafting equipment is safe.

**Replacement:** “Use light spray coats. Follow the can's ventilation and protection instructions, and keep the spray away from flames and sparks.”

**Visual correction:** Choose footage consistent with the product label. A short safety caption can carry the added words if narration timing is tight.

**Sources:** [Rust-Oleum safety data sheet][SPRAYSAFE]; [Testors/Rust-Oleum stencil-compatible fabric spray technical sheet][SPRAY].

### 19. The craft-knife animation needs safe hand placement

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer safety instructions.**

**Script:** REMOVING: “a quick pass of a craft knife.” **Visual:** animated knife pass over a nub.

The instruction leaves out the main control for the depicted operation: secure the work and keep the hand holding it out of the blade's path. This matters when trimming small, resistant plastic nubs. Do not show a quick freehand cut toward the fingers.

**Replacement:** “For leftover nubs, secure the part and trim carefully, with your fingers clear of the blade.”

**Visual correction:** Show a stable work surface and the blade moving clear of the supporting hand. Avoid forceful cuts.

**Source:** [OLFA's official cutter-use instructions][KNIFE].

### 20. The bridge-placement search does not prove a global shortest solution

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: source code.**

**Script:** FIRST RUN: “turns them so they're as short as they can be.”

The implementation samples rotations in 7.5° steps plus selected directions perpendicular to polygon sides. It favors complete bridge sets and retains an earlier orientation unless another is sufficiently shorter. That supports an effort to find short, distributed bridges, not an exact global optimum. This is a precision improvement rather than a change to the tutorial's main point.

**Replacement:** “It spreads bridges around each piece and looks for short routes to the surrounding plate.”

**Visual correction:** No change is needed unless the graphic labels the result “SHORTEST POSSIBLE.”

**Source:** [Bridge search, candidate angles and scoring][SB].

### 21. Distinguish factory defaults from remembered settings

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: source code and official documentation.**

**Script:** SETTINGS and OTHER SETTINGS repeatedly say “starts,” “default,” and “on by default.”

The quoted factory defaults are correct, but both tools retain settings in the browser. A repeat user may see their previous values instead. The stencil height is reset to the body's full height when settings are read; the other retained settings can differ.

**Replacement:** “These are the starting defaults. If you've used the tool before, check the settings it remembered.”

**Visual correction:** Reset the relevant settings before recording the default demonstration, or label them “FACTORY DEFAULTS.”

**Sources:** [Stencil settings storage][ST]; [rib settings storage][SR]; [official rib guide][PRINT].

## 3. Claims that check out

These are confirmations, not additional findings. “OBSERVED FACT” below means observed in the stated source, not in a printer experiment.

| Claim or visual | Label and evidence | Result and source |
|---|---|---|
| Layerling is free browser CAD; v1.202 is a real release family. | OBSERVED FACT; official website and release record. | Confirmed. Prefer `v1.202.0` for an exact version label. [Website][HOME], [release][REL]. |
| Enclosed letter centers become separate retained pieces when a letter is cut through a stencil; stencil bridges and stencil fonts address this. | OBSERVED FACT; type designer and tool documentation. | Correct. The islands may remain on the print bed when the plate is lifted; falling animations illustrate disconnection, not a measured event. [Type specimen][FONT], [stencil guide][TEXT]. |
| B can have two counters; O and A can have one; the expanded letters/numerals list is font-dependent. | OBSERVED FACT; documented glyph examples and stencil terminology. | Correct as examples with the existing font qualifier, not a guarantee for every font or word. [Stencil terminology reference][COUNTERS], [designer specimen][FONT]. |
| Text set to Hole and grouped through a plate; Stencil bridges in Split & shape, right-click, or Ctrl+K. | OBSERVED FACT; official documentation. | Confirmed workflow. “One click” is acceptable shorthand for applying the already-prepared tool, not the whole modeling workflow. [Stencil guide][TEXT]. |
| Stencil tool uses a top projection; engraved text gets no bridges; unreachable islands are reported. | OBSERVED FACT; source code. | Confirmed for the described flat plate. `project()` supplies the outlines; messages include the no-islands and unreachable cases. [Tool][ST], [strings][EN]. |
| Four settings; width defaults to 1.5 mm; count defaults to two and allows one to four; lower bridges can be bottom/middle/top. | OBSERVED FACT; source code. | Confirmed, subject to the Height/Position UI correction. The visual widths 0.8, 1.5 and 3 mm are within the tool's 0.5–5 mm range. [Tool][ST], [panel][SP]. |
| One connection leaves a cantilever-like attachment; two can attach opposite sides. | INTERPRETATION; bridge-placement source code. | Reasonable plain-language geometry. Actual bending or snapping is not measured. Requested directions are separated by 360° divided by bridge count, where feasible. [Algorithm][SB]. |
| Bridges are editable boxes; rerunning the ordinary generated group replaces marked bridges; SVG/DXF export can add bridges. | OBSERVED FACT; source code and documentation. | Confirmed for the demonstrated ordinary group. After manually deleting/copying bridges, use the actual replacement count, as the visual note already requests. [Tool][ST], [guide][TEXT]. |
| Pattern plate/Patties has Stencil mode, dots/stars/flowers, and an imported figure whose internal holes are filled. | OBSERVED FACT; source code and official documentation. | Confirmed. “Pattern plate” appears in the library search/menu text; it is not necessary to flag that wording as a wrong product name. [Strings][EN], [motif loader][MOTIF], [shape guide][SHAPES]. |
| Light paint loading, stencil positioning, dabbing and light spray coats. | OBSERVED FACT; stencil-maker instructions and spray technical sheet. | Supported practical advice. Dabbing is a valid technique, not the only valid stencil-brush technique. [Eaton Worx instructions][DAB], [Designer Stencils][PAINT], [spray sheet][SPRAY]. |
| Powdered sugar/cocoa can be applied through a cake stencil. | OBSERVED FACT; culinary stencil manufacturer instructions. | Confirmed, with the food-contact correction above. [Cake-stencil instructions][CAKE]. |
| Rib triangle, upright back, sloping clearance, oval foot; default 0.4 mm nozzle, 0.2 mm layers, 3 mm bridge spacing, roughly half-height, bundle on. | OBSERVED FACT; source code. | Confirmed geometry and defaults. A single operation makes one rib. Bridge spacing is vertical and rounded to layers; half-height is rounded to 0.5 mm. [Rib generator][SR], [panel][RP]. |
| A zero bridge-end gap extends bridges into the part; positive values trim them short; bundling preserves the paired CAD arrangement. | OBSERVED FACT; source code. | Confirmed CAD behavior, not guaranteed physical grip or slicer import behavior. Check relative placement after import. [Rib generator][SR]. |
| The library Rib is a permanent stiffening shape, unlike the removable Support rib. | OBSERVED FACT; source-code labels. | Confirmed: `Rib`, `Straight rib` and `Gusset` are actual labels, with floor/wall reinforcement descriptions. [English strings][EN]. |

**Coverage notes:** The opinion that the rib is “cleverer,” the invitation to comment/subscribe, and the announced next episode are not technical factual claims. The previous mold episode, future Split episode, food-safety video, description links and stock-clip credits are production assertions that cannot be verified from the supplied script alone. No temperatures occur in the narration or visuals, so the Fahrenheit-first, Celsius-second requirement currently passes without conversion. Chapter times are estimates, not measured runtime.

## 4. Calculations rechecked

All entries in this section are **CALCULATION**. Inputs come from the script unless explicitly identified as source-code constraints. None is a slicer or print result.

| Item | Independent arithmetic | Conclusion |
|---|---|---|
| BOOK islands | B: 2; first O: 1; second O: 1; K: 0. Total = 2 + 1 + 1 + 0 = **4**. | Correct for the conventional glyphs assumed. Confirm the actual font has those contours. |
| BOOK bridges | 4 islands × 2 bridges/island = **8 bridges**. | Correct requested count. Actual generation can be constrained by geometry. Adding S in an ordinary uppercase font adds no counter. |
| Bridge-direction spacing | 360°/1 = 360°; 360°/2 = **180°**; 360°/4 = **90°**. | Explains opposite-side placement for two and distributed placement for four, when all candidates fit. [Algorithm][SB]. |
| Nozzle-derived rib dimensions | 2 × 0.4 = **0.8 mm** thickness; 0.4/2 = **0.2 mm** normal clearance; 1 × 0.4 = **0.4 mm** bridge width. | CAD dimensions are correct; these are not guaranteed extrusion-path counts. [Generator][SR]. |
| Default foot thickness | First layer + regular layer = 0.2 + 0.2 = **0.4 mm**. | Confirmed derived value. The 8 mm foot width is a separate constant, not calculated from nozzle diameter. [Generator][SR]. |
| Bridge spacing | round(3/0.2) = 15 layers; 15 × 0.2 = **3.0 mm**. Changed setting: round(2/0.2) = 10; 10 × 0.2 = **2.0 mm**. | Correct. This is vertical pitch, not distance along the inclined face. [Generator][SR]. |
| Rounding when settings do not divide evenly | Illustrative input, not a script measurement: round(3/0.28) = round(10.714...) = 11; 11 × 0.28 = **3.08 mm**. | “Every 3 mm” is exact only when the layer spacing permits it. Use the panel's actual reported spacing. |
| First bridge, default unrounded face reaching bed | Layer bottom at index i≥1: 0.2 + (i−1)×0.2. First bottom at or above the 0.4 mm foot is i=2: **0.4 mm**. Next bottoms: 0.4+3 = **3.4 mm**, then **6.4 mm**. | First bridge is not necessarily at 3 mm above the bed. A raised face edge moves the start. The bridge occupies one 0.2 mm layer. [Generator][SR]. |
| Half-height default | For face high point H, code uses round((H/2)/0.5)×0.5, then clamps to allowed height. | Approximately half the vertical face height, not half its sloped length. No H is supplied, so the on-screen X mm and N bridges cannot be calculated. [Generator][SR]. |
| Angle references | Angle from vertical β = 90° − angle from bed α. Thus α=15° → β=75°; α=45° → β=45°; α=75° → β=15°. | The symmetric 15–75° range hides the reference reversal. Label both diagrams. [Rib][SR], [overhangs][OVERHANG]. |
| 0.2 mm bridge-end gap at a 45° face | Horizontal main gap = g/sin α = 0.2/0.70710678 = **0.28284271 mm**. Allowed end gap ≤ 0.28284271−0.1 = **0.18284271 mm**. Requested 0.2 is larger. | The proposed default-gap demonstration is rejected at 45°. [Generator][SR]. |
| Corrected geometric example | At g=0.30 mm and α=45°: 0.30/0.70710678−0.1 = **0.32426407 mm** maximum end gap. Requested 0.20 ≤ 0.32426407. | Passes this geometric condition. Other collision/face checks and physical printing remain unverified. |
| Why widening depends on angle | Required g ≥ (end gap+0.1)sin α. With a 0.20 mm end gap: at 45°, g≥0.30×0.70710678 = **0.21213203 mm**; at 75°, g≥0.30×0.96592583 = **0.28977775 mm**. | A single unlabeled “gap” dimension is misleading. |
| Stencil vertical position | For plate thickness T and bridge height h: bottom elevation 0; middle (T−h)/2; top T−h. At h=T, all three give **0**. | Supports the section-view geometry and explains why Position has no visible effect at full height. [Tool][ST]. |
| Filament saving | If total estimates are M_tree and M_rib, saving = M_tree−M_rib; percent saving = 100×(M_tree−M_rib)/M_tree. | No masses supplied. Do not invent a percentage. For support-only comparison, subtract the identical part contribution from both jobs first. |
| Estimated timeline | 30+35+50+55+60+40+65+50+60+50+35+50+30+25 = **635 seconds** = **10 minutes 35 seconds**. | Section endpoints are contiguous and arithmetically consistent. Spoken runtime still requires the recorded narration. |

The suggested stencil width 1.5 mm, plate thickness 1–2 mm, nozzle 0.4 mm, layer heights 0.2 mm, allowable face range and 3 mm edge allowance are dimensions/settings, not unit conversions. There are no numerical filament comparisons, temperatures or other numerical results to recompute beyond those listed.

## 5. What cannot be verified without a real demonstration

The following items are **UNVERIFIABLE from the supplied material**. The stated labels distinguish predictions from established observations.

- **INTERPRETATION, digital demonstration needed:** The chosen BOOK font's actual geometry, bridge placement, eight-bridge status and narrow-letter recovery. Record the actual UI; code confirms the mechanism but not the unspecified input. Modified-group replacement counts and successful file import likewise need the actual assets.
- **INTERPRETATION, slicer demonstration needed:** Bambu Studio's exact bridge paths, one-layer representation, unsupported spans, relative placement after export, and filament estimates. Use the actual exported model and recorded settings. A mesh slice or Layerling's Print analysis is not equivalent to a slicer's extrusion preview.
- **HYPOTHESIS, physical print needed:** Whether raised stencil bridges print cleanly, whether the rib prevents wobble/tipping, whether a positive end gap produces useful contact, and whether the foot stays attached. A preview cannot measure any of these. Compare the same model/profile with the relevant alternatives and report the specific observed result.
- **HYPOTHESIS, mechanical test needed:** Which hook orientation is stronger and whether a taller rib improves stability. For hook strength, use the same geometry, material and print settings with a defined loading direction and failure criterion. A color-coded overhang view cannot establish strength. A single successful print also cannot establish “usually” or a general failure-rate reduction.
- **HYPOTHESIS, physical removal needed:** Finger removal, one-piece rib/foot release, removal effort, nubs, scarring and whether the part remains usable. Record the actual filament and settings. Animated snapping cannot establish breakaway force or surface finish.
- **HYPOTHESIS, paint comparison needed:** Whether a raised bridge makes its painted interruption less visible, whether dabbing reaches underneath, and whether the proposed thickness improves sharpness or fits a mug. Compare matched stencils with controlled paint application on the same surface.
- **INTERPRETATION, documentation beyond a demo needed:** Food-contact suitability cannot be proved by showing sugar pass through a print. It requires evidence for the actual materials/process and intended use. Likewise, a cake clip cannot validate the linked food-safety video's advice.
- **INTERPRETATION, production assets needed:** Pexels clips, credits, previous/next episode claims and description links are not supplied. Confirm them before publication. Label conceptual fall-out, tip-over and breakaway animations as illustrations wherever they could be mistaken for observed performance.

[REL]: https://github.com/henmedia/layerling/releases/tag/v1.202.0
[HOME]: https://layerling.com/
[PRINT]: https://layerling.com/guide/printing.html
[TEXT]: https://layerling.com/guide/text.html
[SHAPES]: https://layerling.com/guide/shapes.html
[SR]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/supportRib.ts
[SB]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridges.ts
[ST]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridgeTool.ts
[SP]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/components/workplane/StencilBridgePanel.tsx
[RP]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/components/workplane/SupportRibPanel.tsx
[EN]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/messages.en.ts
[SLIDER]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/components/workplane/EdgeModifierPanel.tsx
[MEASURE]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/measurementUnits.ts
[ANALYSIS]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/components/workplane/LayerCheckPanel.tsx
[LC]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/layerCheck.ts
[PC]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/components/workplane/PrintCheckPanel.tsx
[OVERHANG]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/overhang.ts
[MOTIF]: https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/pattiesMotif.ts
[LAYERS]: https://help.prusa3d.com/article/layers-and-perimeters_1748
[ARACHNE]: https://help.prusa3d.com/article/arachne-perimeter-generator_352769?product=mk2s
[VARIABLE]: https://help.prusa3d.com/glossary/variable-schichthohe_124810
[SUPPORT]: https://help.prusa3d.com/article/support-material_1698
[ORGANIC]: https://help.prusa3d.com/article/organic-supports_480131
[BRIDGING]: https://help.prusa3d.com/article/poor-bridging_1802?product=mk3-9s
[WARP]: https://help.prusa3d.com/article/warping_2011?product=mini
[BRIM]: https://help.prusa3d.com/article/skirt-and-brim_133969
[INFILL]: https://help.prusa3d.com/article/infill-patterns_177130
[PLA]: https://help.prusa3d.com/article/pla_2062?product=mini
[PETG]: https://help.prusa3d.com/article/petg_2059
[FOOD]: https://help.prusa3d.com/article/food-safe-fdm-printing_112313
[STRENGTH]: https://www.stratasys.com/en/stratasysdirect/resources/articles/3d-printing-balanced-design-key-factors/
[FONT]: https://djr.com/pdf/nickel-stencils-djr-specimen.pdf
[COUNTERS]: https://s3.amazonaws.com/kajabi-storefronts-production/file-uploads/sites/98167/themes/2147939956/downloads/333b645-0080-a6e0-e716-dd407208b6_Stencil_Language.pdf
[PAINT]: https://www.designerstencils.com/pages/faq
[DAB]: https://www.eatonworx.com/pages/faq
[CAKE]: https://confectioncouturestencils.com/products/script-celebration-cake-stencil-set-by-designer-stencils
[SPRAY]: https://www.rustoleum.com/~/media/DigitalEncyclopedia/Documents/Testors/documents/TDS/TES-08_Testors_Craft_Fabric_Spray_Paint_TDS.ashx
[SPRAYSAFE]: https://www.rustoleum.com/MSDS/ENGLISH/7590838.PDF
[KNIFE]: https://www.olfa.co.jp/en/howto.html
