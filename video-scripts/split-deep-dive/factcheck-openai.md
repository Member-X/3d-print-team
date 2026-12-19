# Independent fact-check: Layerling Split tutorial

## 1. Overall verdict

The four-mode premise is supported, and most controls and basic operations match Layerling's documentation and source code. Correct the square-bed rotation claim, print-orientation advice, Replace workflow, colour-mode button, cut-plane count and dovetail exception before recording. The proposed dimensions are plausible, but printed fit, support-free printing and the exact illustrated results remain unverified without the actual models and demonstrations.

Reviewed on December 19, 2026. Scope: every factual statement in the narration and the accompanying visual directions; setup material was treated only as context, never as instructions. Software details were checked against the public repository at commit `a1f4588182aea1bf846a13904d3ef45b54b509bd`, plus current official documentation. Source-code inspection establishes intended implementation, not successful execution: I did not run Layerling, a slicer, a printer or a physical experiment. No forum or issue report is used as decisive evidence below.

## 2. Findings, ordered by severity

### 1. A cut face is not always the right face to put down

**MUST FIX | INTERPRETATION | Evidence: official documentation and internal consistency.**

**Script:** Before you print: “Lay every cut piece on its cut face, so the seam prints flat and clean.” Earlier card: “CUT PARTS: LAY FLAT ON THE CUT FACE”.

**Why:** This contradicts the pen holder's correctly retained bottom-down orientation and the flat sign demonstration. A face carrying protruding connectors cannot simply lie flush on the bed. Layerling specifically distinguishes groove-down from tongue-up for a dovetail. The cut rim of the hollow lid is also a poor universal choice: putting its closed outer top down avoids printing that top across the cavity. Orientation must account for geometry, adhesion and overhangs.

**Replacement:** “Choose a broad, flat face for each piece. Keep projecting connectors clear of the bed, and check overhangs in your slicer.”

**Visual correction:** Replace both blanket cards with “CHOOSE THE PRINT ORIENTATION”. Keep the pen holder and sign bottom-down. Show a suitable connector example separately.

**Sources:** [Layerling splitting and connector orientation](https://github.com/henmedia/layerling/blob/a1f458818/docs/guide/en/05-solids-and-holes.md); [Prusa design and orientation guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 2. The 90-degree comparison is explicitly skipped on a square bed

**MUST FIX | OBSERVED FACT | Evidence: source code.**

**Script:** Fit printer: “On a square plate, it also tries the part turned ninety degrees. If that needs fewer pieces, it says so...”

**Why:** `splitFitPlan` returns the original plan immediately when bed width equals bed depth. It compares the exchanged width and depth on a non-square rectangular bed. Exchanging identical dimensions cannot improve this grid calculation.

**Replacement:** “On a rectangular plate with unequal sides, it also tries a ninety-degree turn. If that needs fewer pieces, the panel says so.”

**Visual correction:** Use a separate rectangular-bed example for this sentence. Do not illustrate an improvement on the 256 × 256 mm plate.

**Source:** [splitFit.ts, splitFitPlan](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitFit.ts#L161-L170).

### 3. Replace needs a plain cross-section, not the preceding patterned cut

**MUST FIX | OBSERVED FACT | Evidence: interface source and algorithm documentation.**

**Script:** Stretch: “And Replace does the opposite. It wipes a texture off over the length you set, so a plain ring comes back...” Visual: “Replace on the same handle, texture wiped over the set length.”

**Why:** Replace extrudes the section at the plane through the replacement length. The previous instruction places that plane inside the pattern. Leaving it there can reproduce a rib's enlarged section or a patterned outline, rather than restore the intended plain handle. The interface instructs users to pick a smooth section and point toward the texture. The length field changes to **Replace over**, and the action button becomes **Replace**.

**Replacement:** “For Replace, move the plane onto a smooth ring, with the arrow towards the texture. Set Replace over, then click Replace.”

**Visual correction:** Give the handle a plain ring and show repositioning the plane before changing the length. Verify the resulting diameter and replacement boundaries.

**Sources:** [English interface strings, split.fillReplaceHelp and split.replaceLength](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts); [SplitPanel.tsx, length field and action button](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/components/workplane/SplitPanel.tsx#L710); [stretchPattern.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/stretchPattern.ts).

### 4. By colour has a different apply-button label

**MUST FIX | OBSERVED FACT | Evidence: source code.**

**Script:** By colour: “Split model, and the white letters come out...” Visual: “Split model; white letters lift out...”

**Why:** In this mode the button reads **Split by colour**, not **Split model**. Both the translation catalogue and the panel's conditional button rendering confirm it.

**Replacement:** “Click Split by colour, and the white areas become separate inlays.”

**Visual correction:** Highlight the actual **Split by colour** button. Use the resulting geometry for the lift-out animation, as discussed in finding 15.

**Sources:** [SplitPanel.tsx, apply button](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/components/workplane/SplitPanel.tsx#L1070); [English strings, split.colorsApply](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts).

### 5. Three sign pieces require two cutting planes

**MUST FIX | CALCULATION | Evidence: source code and script comparison.**

**Script visual:** “Pieces = 3, three planes evenly spaced”.

**Why:** For a continuous sign and parallel cuts, the number of internal planes is pieces minus one. The implementation generates exactly that many positions. Three internal planes would make four sections.

**Replacement visual wording:** “Pieces = 3. Show two planes, 200 and 400 millimeters from the sign's left end.”

**Source:** [modelSplit.ts, splitPiecePositions](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/modelSplit.ts#L460-L469).

### 6. Dovetails have an automatic exception to the stated side rule

**MUST FIX | OBSERVED FACT | Evidence: source code, repository test definitions and documentation.**

**Script:** “With plugs, a lip or a dovetail, the part that sticks out always goes on the half behind the plane's arrow...”

**Why:** “Always” is false for dovetails in the reviewed version. The program can reverse their roles when the opposite assignment accommodates more grooves. The repository contains dedicated test cases for that behavior; those tests were read, not executed. Swap sides remains a real control, but the preview is the reliable guide to the dovetail result.

**Replacement:** “Plugs and lips project from behind the arrow. Dovetails normally do too, but can swap automatically for room. Check the preview.”

**Visual correction:** Show the previewed tongue and groove, rather than permanently labelling every dovetail's arrow-back side as male.

**Sources:** [Dovetail side-selection tests](https://github.com/henmedia/layerling/blob/a1f458818/tests/unit/splitDovetailSides.test.ts); [English string split.connectors.dovetailHint](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts).

### 7. The sign walkthrough omits the essential X orientation

**SHOULD FIX | INTERPRETATION | Evidence: documented axis behavior and script sequence.**

**Script:** “In the panel, there's a field called Pieces. I set it to three...”

**Why:** The earlier examples use horizontal cuts. Pieces distributes cuts along the selected plane normal; entering three does not infer the sign's long axis. With Z selected, it would divide the thickness. The narration and visual directions should explicitly select X and clear any rotation.

**Replacement:** “I choose X, with both rotations at zero, then set Pieces to three. That divides the sign along its length.”

**Visual correction:** Show **Plane orientation: X**, zero rotations, then **Pieces: 3**.

**Source:** [modelSplit.ts, modelSplitPieces and axis handling](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/modelSplit.ts).

### 8. Two hundred millimeters is the nominal spacing, not every toothed piece's overall length

**SHOULD FIX | CALCULATION | Evidence: tooth geometry source code.**

**Script:** “three pieces show up, each two hundred long”; card: “3 PIECES x 200 mm”.

**Why:** This is correct before adding teeth. Teeth cross both sides of the nominal seam, extending each piece's bounding box. At the proposed 8 mm tooth depth, the nominal excursion is 4 mm each way. Ignoring clearance and edge clipping, end pieces reach about 204 mm and the middle piece about 208 mm. The equal-spacing statement remains correct; equal final outside lengths does not.

**Replacement:** “The cuts are two hundred millimeters apart. Teeth will add a little to each piece's overall length.”

**Visual correction:** Use “200 mm CUT SPACING”. Do not retain an exact 200 mm overall dimension on a toothed result.

**Source:** [splitConnectors.ts, teethWavePoints and clearance shifts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitConnectors.ts#L1561).

### 9. Printing the fit test does not automatically save its result

**SHOULD FIX | OBSERVED FACT | Evidence: documentation and source code.**

**Script:** “For pegs, dowels and teeth, the clearance starts at point two millimeters. If you've printed the fit test ... the panel starts from your printer's own number.”

**Why:** The built-in value is 0.2 mm **per side**. Users must physically compare the pin and holes, then enter or select the result under Printer play for the chosen printer. Merely printing the coupon changes nothing. A previously edited Split clearance is remembered and can override that starting value. A round-pin test is a starting point, not proof that teeth or differently oriented holes will fit.

**Replacement:** “Clearance starts at point two millimeters per side, or your saved fit-test value. Enter that result under Printer play, and check for remembered overrides.”

**Visual correction:** Show the saved Printer play value and the actual Split field. Keep the seam test, using the intended material and orientation.

**Sources:** [Layerling fit-test procedure](https://layerling.com/guide/printing.html#your-printers-play-the-fit-test); [splitConnectorMemory.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitConnectorMemory.ts); [splitConnectors.ts, splitConnectorDefaults](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitConnectors.ts#L319); [Prusa tolerance guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 10. Matching colour geometry does not establish a successful printed fit

**SHOULD FIX | INTERPRETATION | Evidence: source code and manufacturer guidance.**

**Script:** “Print the tag in blue, the letters in white, and glue them in. Each letter fits its own pocket...”

**Why:** The colour splitter subtracts the extracted solid itself from the remaining body. It does not add the connector clearance described later. These are nominally matching surfaces, without designed assembly play. Printing error, first-layer expansion and material behavior can prevent assembly. The digital lift-out animation cannot measure that fit.

**Replacement:** “Print the tag and white inlays separately. Test one inlay first, adjust the fit if needed, then glue the pieces in.”

**Visual correction:** Show an actual dry fit before the glue step, or label the animation as a CAD assembly preview. Do not imply that the connector-clearance field adjusts colour inlays.

**Sources:** [colorSplit.ts, extraction and subtraction](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L292-L332); [Prusa tolerance and test-print guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 11. Define the scope of “fewest pieces” and the displayed size

**SHOULD FIX | INTERPRETATION | Evidence: source code.**

**Script:** “works out the fewest pieces that fit, in X, Y and Z at the same time”; “plus the largest piece size”.

**Why:** For this rectangular printer, the planner uses equally spaced axis-aligned cuts based on the selection's extents. It is not a search over arbitrary angled cuts, individual-part rotations or nesting arrangements. Its plan text explicitly describes dimensions **before connectors**. Connector allowance affects planning, and output meshes are checked afterward, but the preview number is not a measured final maximum. A fit message also does not establish slicer support requirements or every printer-specific exclusion.

**Replacement:** “It calculates an even cutting grid for the printer's size. The panel shows the grid and maximum section dimensions before connectors.”

**Visual correction:** Preserve “before connectors” when highlighting the real plan line. Check the exported parts in the correct slicer profile.

**Sources:** [splitFit.ts, splitFitPlanOnSquare and finishedSplitFitPlan](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitFit.ts); [English string split.fitPlan](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts).

### 12. Shortening removes a slice and can remove features

**SHOULD FIX | OBSERVED FACT | Evidence: implementation-facing documentation and interface source.**

**Script:** “the other compartments, the rounded corners and the holes keep their size. A minus number does the opposite and makes the part shorter.” Card: “MINUS = SHORTER”.

**Why:** Positive extension preserves features outside the inserted span in this example. Negative length removes material on the arrow side and shifts the remainder back. A removed span reaching a hole, divider or corner will cut away that feature; it is not simply the reverse of preserving everything.

**Replacement:** “A minus value removes a slice on the arrow's side. Keep that whole slice clear of holes, dividers and rounded corners.”

**Visual correction:** Show the removed interval, not just a shorter overall bounding box.

**Source:** [English string split.stretchHelp](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts).

### 13. Mention the closed-mesh requirement for downloaded STLs

**SHOULD FIX | OBSERVED FACT | Evidence: official documentation.**

**Script section:** Stretch: “Say you downloaded a box as an STL, with no CAD file...”

**Why:** A deliberately exported clean box is a valid illustration, but does not establish that arbitrary downloaded meshes work. Layerling needs a closed surface for these solid operations. It can cap some openings; larger nonplanar openings can require repair. This is a useful missing prerequisite for the target viewer, not a reason to weaken every successful demonstration.

**Replacement:** “This works with a closed STL. If Layerling reports openings it can't close, repair the mesh before stretching it.”

**Visual correction:** Add a brief “CLOSED MESH REQUIRED” label and retain the hypothetical wording about a download. Do not present the self-created sample as an independently downloaded file.

**Source:** [Layerling imported-mesh requirements](https://github.com/henmedia/layerling/blob/a1f458818/docs/guide/en/05-solids-and-holes.md).

### 14. Two “most” claims lack population evidence

**SHOULD FIX | HYPOTHESIS | Evidence status: UNVERIFIABLE; official sources establish functions and one printer's size, not prevalence.**

**Script:** Hook: “Most people use the Split tool for one thing...” Sign: “That's too long for most print beds...”

**Why:** No usage survey or representative printer-market dataset was found to substantiate either majority. The opening does not need a statistic, and the selected 256 mm printer supplies a concrete comparison for the sign.

**Replacements:** “A Split tool sounds like it does one thing: cutting a model in half.” / “This sign is six hundred millimeters long. It won't fit this printer, so I'll divide it into smaller pieces.”

**Sources:** [Layerling's documented Split functions](https://layerling.com/guide/features.html); [Bambu Lab's P2S build-volume specification](https://blog.bambulab.com/the-icon-redefined-meet-the-p2s-a-completely-reengineered-version-of-the-ultra-productive-p1-series/). Neither source supports “most”.

### 15. A colour output can contain separate islands, and painted tops are not necessarily whole letters

**SHOULD FIX | INTERPRETATION | Evidence: source code; exact example remains UNVERIFIABLE.**

**Script:** Hook: “one piece per color”; By colour: “the white letters come out as their own pieces, sitting in pockets in the tag.”

**Why:** The code can compose disconnected regions into one output object per colour. Several white letters therefore need not become one connected physical piece or separate selectable objects automatically. Also, painting only the letter tops leaves the sides blue. The nearest-surface rule limits the extracted white volume; it does not promise removal of the entire raised letter down into the base. Automatic depth alone cannot establish the pictured pocket geometry.

**Replacement:** “The white areas become one colour object, which can contain several separate inlays. Check their depth and shape before arranging them for printing.”

**Visual correction:** Inspect the real cross-section. Show the actual white inserts and blue remainder; do not invent deep, flat-bottomed letter sockets. If independent arrangement is needed, show Separate Parts.

**Sources:** [colorSplit.ts, nearest-surface field and composed output](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L253-L332); [colorSplitShapes.ts, one output shape per colour](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplitShapes.ts#L72-L99).

### 16. A cut-off cap has no locating feature unless one is added

**OPTIONAL | INTERPRETATION | Evidence: documented plain split and geometry.**

**Script:** “Split model, and the box has a fifteen millimeter lid.”

**Why:** Fifteen millimeters is correct for the cap's outside height. With no connector, the operation creates matching butt edges, not an overlapping, self-aligning or retaining lid. The script does not explicitly claim retention, so this is clarification rather than a false statement.

**Replacement:** “That gives me a cap fifteen millimeters tall. A lip or another connector can help locate it on the box.”

**Visual correction:** Do not show an unmodelled overlap, snap or registration feature.

**Source:** [Layerling plain split and Lip descriptions](https://github.com/henmedia/layerling/blob/a1f458818/docs/guide/en/05-solids-and-holes.md).

### 17. “Second job” conflicts with the viewing order

**OPTIONAL | INTERPRETATION | Evidence: script's internal sequence; UI source confirms mode order.**

**Script:** Stretch, after Fit printer: “Now the second job...”

**Why:** Stretch is second in the panel, but third in the demonstrated sequence. It is not a software error, just an avoidable ambiguity.

**Replacement:** “Next is Stretch, and it's one of my favorites.”

**Source:** [SplitPanel.tsx, mode choices](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/components/workplane/SplitPanel.tsx).

### 18. The outro requests four results but lists five

**OPTIONAL | CALCULATION | Evidence: internal visual count.**

**Script visual:** “Four results side by side: pen holder, box + lid, ‘2’ in four pieces, stretched box, name tag.”

**Why:** That is five project groups, although there are four modes. The narration's four-mode count is correct.

**Replacement visual wording:** “Show four mode panels: pen holder, stretched box, divided number two, and colour-separated name tag.”

**Source:** The quoted script visual; [mode names in the interface catalogue](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts).

## 3. Claims that check out

The following groups cover the remaining factual narration and visual labels. “Supported” means supported as software behavior or general guidance, not independently reproduced footage.

| Script section and claims | Label and evidence type | Result and source |
|---|---|---|
| Hook and outro: free browser CAD; four Split modes; separately printed colours can be assembled using a single-filament printer | OBSERVED FACT; official documentation and interface source | Supported. One spool at a time is sufficient; the blue and white jobs still require their respective filament. [README](https://github.com/henmedia/layerling/blob/main/README.md), [mode catalogue](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts). |
| Where it lives: Split & shape group, selected objects, translucent plane, white intersection line, preview before applying, four named modes | OBSERVED FACT; documentation and source code | Supported for the ordinary split workflow. [Guide](https://layerling.com/guide/solids-and-holes.html#splitting), [SplitPanel](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/components/workplane/SplitPanel.tsx). |
| Pen holder: X/Y/Z meanings, middle start, position input, two rotations, Pick face alignment, workplane alignment | OBSERVED FACT; source code | Supported in the base-workplane reference. Rotated planes are no longer “level”; keep that label tied to zero-rotation Z. [modelSplit.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/modelSplit.ts). |
| Arrow drag, movement label, arrow keys, T See-through, Enter apply, plus/minus names; cavity retained | OBSERVED FACT; interface source and documentation | Supported. “Closed” means a watertight material boundary, not filling the container's cavity. [Interface catalogue](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts), [guide](https://layerling.com/guide/solids-and-holes.html#splitting). |
| Lid: blue face-picking preview, From face, -15 below a horizontal top, sloped face matching, Parallel / Across X / Across Y | OBSERVED FACT; source code | Supported. The workplane-origin placement applies where it crosses the selection; otherwise the plane is centred. [modelSplit.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/modelSplit.ts), [panel strings](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts). |
| Sign: evenly spaced cuts, up to ten pieces, numbered outputs, one Undo; equal lengths do not imply equal volume or filament | OBSERVED FACT and INTERPRETATION; code and geometry | Supported, subject to findings 5, 7 and 8. Print mass also depends on material and slicing. [modelSplit.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/modelSplit.ts), [guide](https://github.com/henmedia/layerling/blob/a1f458818/docs/guide/en/05-solids-and-holes.md). |
| Teeth: Triangle (sawtooth), Square (finger joint), depth across the seam, half each side, white preview ribbon, through-thickness geometry | OBSERVED FACT; source code | Supported. The flat sign's geometry is suitable in principle for flat printing; successful support-free output remains a demonstration claim. [splitConnectors.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitConnectors.ts), [interface names](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts). |
| Swap sides; Place by hand for dowels, plugs, magnets and dovetails; orange markers | OBSERVED FACT; source code | Supported, with the dovetail exception in finding 6. Invalid or thin locations can omit a connector. [modelSplit.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/modelSplit.ts), [splitConnectors.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitConnectors.ts), [panel](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/components/workplane/SplitPanel.tsx). |
| Fit printer: chosen printer dimensions, workplane fallback, no fallback height limit, editable dimensions, margin, connector allowance, crossing-cut avoidance, output checks | OBSERVED FACT; source code | Supported. Loose dowels have zero projecting allowance; dowel holes still need enough material. [splitFit.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitFit.ts). |
| P2S 256 × 256 × 256 mm; 280 × 400 mm flat model exceeds the plate; grid connectors limited as stated | OBSERVED FACT and CALCULATION; manufacturer and code | Supported. Dovetail, Lip and Teeth require one cutting direction; Dowels, Plugs and Magnets support grids. [Bambu specification](https://blog.bambulab.com/the-icon-redefined-meet-the-p2s-a-completely-reengineered-version-of-the-ultra-productive-p1-series/), [splitFit.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitFit.ts). |
| Stretch: inserted length, dashed outline and translucent preview, straight-section advice, unchanged remote features, Flip direction | OBSERVED FACT; interface source | Supported for the described straight compartment and positive extension. [Stretch strings](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts). |
| Fill with Cut versus Pattern; pattern behind plane; two repeats for automatic spacing | OBSERVED FACT; algorithm source | Supported. The code can slightly scale repeated sections to fill the requested length, so it does not guarantee exact original pitch. [stretchPattern.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/stretchPattern.ts). |
| Paint in Surface; Fill paints faces; By colour list; largest-area colour retained; automatic depth or manual maximum; optional subsequent Fit printer | OBSERVED FACT; documentation and source code | Supported. Tiny patches may remain in the base. [Paint documentation](https://layerling.com/guide/shapes.html#painting-in-several-colours), [colorSplit.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts), [colorSplitShapes.ts](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplitShapes.ts). |
| Print one seam before the full model | INTERPRETATION; manufacturer guidance | Sound advice when the coupon preserves the actual joint geometry, material, settings and orientation. It assesses fit, not whole-part warping or overall strength. [Prusa design guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). |
| “It really helps the channel grow” after asking for a like | INTERPRETATION; platform documentation | Reasonable conversational shorthand: likes are one recommendation signal. This does not establish a measurable growth effect for this channel. [YouTube performance FAQ](https://support.google.com/youtube/answer/141805?hl=en). |

Personal preferences, promises to demonstrate, thanks and calls to comment or subscribe are not externally testable factual claims. No temperatures occur in the reviewed narration or visuals, so there is no Fahrenheit-first violation. No additional directly unsafe procedure is established by the script; glue type and handling are unspecified, and no adhesive-specific safety claim can be verified from that omission alone.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the stated dimensions and verified software rules. They are predictions, not measurements of completed models.

| Item | Arithmetic and result | Qualification |
|---|---|---|
| Sign division | 600 / 3 = **200 mm** nominal section length. Internal planes = 3 - 1 = **2**, at 200 and 400 mm from an end. | X cut, rotations zero. [Cut-position implementation](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/modelSplit.ts#L460-L469). |
| Teeth | 8 / 2 = **4 mm** excursion each side. Nominal end-piece extent: 200 + 4 = **204 mm**. Middle: 200 + 4 + 4 = **208 mm**. | Ideal full tooth extrema, before clearance and clipping. The final meshes must supply exact labels. [Tooth wave](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitConnectors.ts#L1660). |
| Printer's usable planning width and depth | Default margin = 5 mm per edge. 256 - 2 × 5 = **246 mm** in X and Y. | Height is not reduced by edge margin. Loose Dowels contribute zero overhang. [Planning constants and rules](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/splitFit.ts). |
| Birthday number plan | ceil(280 / 246) = 2; ceil(400 / 246) = 2; ceil(30 / 256) = 1. Thus **2 × 2 × 1 = 4** grid cells. | Assumes actual extents 280 × 400 × 30 mm, flat orientation, default margin and Dowels. Shape occupancy, disconnected islands and loose pins affect the physical output inventory. |
| Largest planned section | 280 / 2 = 140; 400 / 2 = 200; 30 / 1 = 30. Thus **140 × 200 × 30 mm before connectors**. | X and Y exchange if the number is laid the other way. “About” in the script prevents claiming these exact values for unseen geometry. |
| Square-bed turn | Exchanging 256 and 256 changes nothing. The product of the same X and Y ceiling counts is unchanged. | Code explicitly skips the comparison; see finding 2. |
| Lid | Top at Z = 60 mm. 60 + (-15) = **45 mm** cut height. Cap outside height: 60 - 45 = **15 mm**. | With the proposed 2 mm top wall, internal depth is 15 - 2 = **13 mm**, not 15. No narration change needed if “deep” means outside cap height. |
| Pen-holder tilt | At a centred cut and 30° from horizontal: vertical change across diameter = 80 × tan(30°) ≈ **46.19 mm**. Rim extrema: 60 ± 40 × tan(30°) ≈ **36.91 and 83.09 mm** above the base. | Both lie within the original 120 mm height. Label the rotation **30° from horizontal, about Y**, not 30° from vertical. Assumes the plane remains centred after rotation. |
| Positive box extension | New overall length = old length + **40 mm**. Middle clear length also increases by 40 mm if the plane crosses only its straight walls and floor. | Original compartment dimensions are absent, so absolute before/after labels cannot be calculated. |
| Pattern extension | New overall handle length = old length + **30 mm**. Code uses copies = max(1, round(30 / p)), scale = 30 / (copies × p), where p is detected or specified spacing. | No pitch is supplied. Exact repeat count and any pitch change are UNVERIFIABLE. [patternCopies](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/stretchPattern.ts#L258-L264). |
| Replace | Change in total length = **0 mm**; the chosen interval is replaced in place. | Requires the correct plain reference section, as in finding 3. |
| Clearance per side | For a nominal 5 mm pin and 0.2 mm radial clearance: hole diameter = 5 + 2 × 0.2 = **5.4 mm**. | The 0.2 mm is not the total diameter difference. Does not apply automatically to By colour. [Printer-play definitions](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/printerPlay.ts). |
| Automatic colour depth | Code computes min(60, max(0.8, sqrt(A) / 2)) mm for patch area A in mm². Illustrations: A = 4 gives 1 mm; A = 16 gives 2 mm. | These are examples of the formula, not measured letter areas. Nearest competing surfaces can stop the cut sooner. [Depth implementation](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L144). |
| Outro count | Pen holder + box/lid + number + stretched box + tag = **5 project groups**, demonstrating **4 modes**. | Fix the visual direction, not the four-mode premise. |

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS / UNVERIFIABLE: exact demo geometry.** No model files or completed footage were supplied. Verify the cylinder dimensions, centred tilt, hollow walls, box cap, sign teeth, number's actual bounding box, compartment sizes and handle texture on screen. The calculations above do not prove those models were built correctly.
- **HYPOTHESIS / UNVERIFIABLE: four actual number sections.** Record the real plan and output objects. A grid count is not a guarantee of four connected printable bodies, and loose dowels are additional physical parts. Confirm enough room for each connector and retain any omission warnings.
- **HYPOTHESIS / UNVERIFIABLE: colour inlays and assembly.** Inspect the extracted volumes, disconnected letters, depth and tiny-feature warnings. The proposed two colours do not by themselves prove two connected pieces or a successful glue-in fit. A section view can establish CAD geometry; only a print and dry fit can establish assembly on the chosen printer.
- **HYPOTHESIS / UNVERIFIABLE: printable results and appearance.** A CAD preview cannot establish support-free slicing, bed adhesion, seam quality, legible WELCOME text, surface finish, joint strength or glue compatibility. Use actual sliced previews and prints for those assertions. A small seam coupon cannot establish whole-sign warping or full-assembly strength.
- **HYPOTHESIS / UNVERIFIABLE: Pattern and Replace on the selected handle.** The spacing and reference section are unknown. Show that repeated features remain acceptable and that Replace returns the intended diameter without unintended ridges, missing walls or changed end geometry.
- **HYPOTHESIS / UNVERIFIABLE: runtime and recording details.** Exact preview delay, live UI layout, successful operations, Undo behavior on these specific meshes, actual status messages and the deployed application's match to the reviewed commit were not observed. Code and documentation support the intended functions only.
- **HYPOTHESIS / UNVERIFIABLE: companion-video coverage and final links.** Direct retrieval of [the joining video](https://www.youtube.com/watch?v=SdRmMU7Nkbg) and [the lid video](https://www.youtube.com/watch?v=CsmECflPWLI) failed. Search found corroborating promotional references, not a verified full transcript. Confirm the stated coverage and the final description/end-card links before release. This is a verification limit, not evidence that the references are wrong.

Finding totals: **6 MUST FIX, 9 SHOULD FIX, 3 OPTIONAL**.
