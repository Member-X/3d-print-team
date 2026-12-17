# Fact-check: Six New Things You Can Make in Layerling

## 1. Overall verdict

The script is substantially supported by Layerling's official documentation and version 1.194.0 source, but two workflow errors would prevent viewers following the demonstrations as written. Correct the tool-insert creation order and texture-pasting instructions, then address the fit, frame geometry, terminology and safety findings below. This was a web and source-code review on December 6, 2026, not a slicer run, printer test or live application demonstration.

Scope: all factual statements in the narration and all proposed visuals were reviewed; setup headers were not treated as evidence or instructions. Release notes establish advertised behavior; tagged code establishes implementation, not successful printing. No forum or issue report is used as decisive evidence. Suggestions and personal preferences, such as which feature makes a good gift, are opinions rather than factual claims.

## 2. Findings, ordered by severity

### 1. Create the insert after configuring its pockets

**MUST FIX | OBSERVED FACT | Evidence: source code.**

**Script:** A TRAY FOR EVERY TOOL: “Set the depth of the pockets, and click Make insert.” The next section begins: “Now click in the picture to add grip recesses.”

**Why:** In version 1.194.0, successful creation closes the Tool insert panel. The picture, grip controls, pocket exclusion, bevel and smoothing settings shown in the following section belong to that panel. The resulting group can be edited, but that is a different workflow.

**Replacement:** “Set the pocket depth. Before you click Make insert, let's add finger recesses and tidy up the pockets.” At the end of TOOL INSERT SETTINGS: “Now click Make insert to put the finished tray on the workplane.”

**Visual correction:** Keep the panel open through both sections. Show the Make insert click immediately before the finished 3D tray.

**Sources:** [Creation callback, lines 16177–16182](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/LayerlingEditor.tsx#L16177); [Tool insert panel](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ToolInsertPanel.tsx).

### 2. Paste texture requires an already textured destination

**MUST FIX | OBSERVED FACT | Evidence: documentation and source code.**

**Script:** “Then select another body and click Paste texture. It gets the same pattern with all the same settings.” Visual: “a second body: Copy texture on the first, Paste texture on the second.”

**Why:** Copy and Paste buttons appear only when a texture has already been applied. A fresh destination starts with the remembered settings, but requires Apply texture. Pasting onto an existing texture preserves the destination's face selections, regions and other texture groups; those are not copied from the source.

**Replacement:** “Click Copy texture, then select another textured body and click Paste texture. It copies the pattern settings into that body's existing textured area. On a body without a texture, open Surface texture and click Apply texture.”

**Visual correction:** Give the second body a texture before demonstrating Paste, or show Apply on the fresh body. Show both routes if retaining both claims.

**Sources:** [Texture instructions](https://layerling.com/guide/shapes.html); [Button visibility, lines 10823–10841](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShapeInspector.tsx#L10823); [Settings preserved during copying and pasting](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/surfaceTextureMemory.ts).

### 3. The frame's support-free claim needs a print check

**SHOULD FIX | INTERPRETATION | Evidence: source code, developer documentation and printer-manufacturer documentation.**

**Script:** “The frame lies face up on the plate and prints without supports.”

**Why:** The face-up orientation is correct, and the release notes make the same support-free claim. However, the implemented rabbet has a horizontal ceiling projecting inward by overlap plus 0.5 mm, or 4.5 mm at the default overlap. This is a real unsupported lip, not a 45-degree ramp. Its printability depends on toolpaths and settings; neither a rendered frame nor the release note proves that every allowed frame prints successfully without support. This review does not establish that every frame fails either.

**Replacement:** “The frame starts face up. Check the rabbet lip in your slicer before deciding whether it needs supports.”

**Visual correction:** Include a section through the rabbet or an actual sliced preview. Keep the existing face-up view.

**Sources:** [Frame cross-section, lines 202–210](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameGeometry.ts#L202); [Lip dimensions](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameSettings.ts#L224); [Developer's print claim](https://github.com/henmedia/layerling/releases/tag/v1.194.0); [Prusa's overhang and bridging guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135?product=prusaslicer).

### 4. Pegboard compatibility also depends on thickness and mounting

**SHOULD FIX | INTERPRETATION | Evidence: source code, developer documentation and IKEA documentation.**

**Script:** “any board with five by fifteen millimeter slots on a forty millimeter grid”; “four holes for four millimeter countersunk screws”; “The hooks reach about four millimeters behind the board”.

**Why:** Slot dimensions and pitch alone do not guarantee compatibility. The hooks are designed around a board about 5 mm thick. The generated board has staggered slots, not simply one unstaggered square array. The screw description concerns the holes' intended screw diameter, not a complete wall-fastening specification. IKEA explicitly requires appropriate wall fixings. The rear projection is approximately described, but the generator's default stand-off is 8 mm; do not illustrate an exact 4 mm stand-off as universally sufficient.

**Replacement:** “These parts fit the Skådis slot layout on boards about five millimeters thick. Check other boards against those dimensions.” For mounting: “The printed board has holes for four-millimeter countersunk screws. Choose screws and wall plugs for your wall, and leave room behind the hooks.”

**Visual correction:** Show board thickness and the staggered layout if diagramming compatibility. Show the generated stand-offs rather than inventing a 4 mm mounting gap.

**Sources:** [Hook and board dimensions](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts); [Wall-System guide](https://layerling.com/guide/threads-and-mechanics.html); [IKEA mounting warning](https://www.ikea.com/us/en/p/skadis-pegboard-wood-70347173/).

### 5. Photo correction and smoothing do not guarantee a tool fits

**SHOULD FIX | INTERPRETATION | Evidence: documentation and source code.**

**Script:** “The paper is how Layerling knows the scale”; “It only ever makes a pocket bigger, never smaller, so the tool still fits.”

**Why:** Paper calibration and corner correction are supported, as is the smoothing operation's outward-only intent. The missing distinction is that calibration is accurate on the paper plane: elevated tool surfaces can appear enlarged, while shadows or missed light surfaces can corrupt the outline. Enlarging an incorrect outline does not guarantee fit. The official guide also identifies even lighting, sensitivity and clearance as relevant controls. The proposed small test print is useful, but proves only the tested pockets fit under those conditions.

**Replacement:** In the photo instructions: “Use even light without hard shadows. The paper sets the scale, but thick tools can look oversized, so check a known measurement.” For smoothing: “It fills rough dents without shrinking the detected pockets. Check Room all round for clearance, then test-print a pocket before making the whole tray.”

**Visual correction:** Compare a known tool dimension with the preview. Show Room all round and a representative test pocket if presenting the result as a verified fit.

**Sources:** [Photo limitations and clearance guidance](https://layerling.com/guide/threads-and-mechanics.html); [Pocket detection, smoothing and clearance implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts).

### 6. Closing the edge pattern does not align it to every corner

**SHOULD FIX | CALCULATION | Evidence: source code plus independent arithmetic.**

**Script:** “with no half scallop in a corner.” Visual: “Close-up of a corner where the pattern meets.”

**Why:** The algorithm rounds the repeat count over the entire perimeter. It does not separately align repeats to corners. A corner can fall partway through a scallop; the arithmetic example in section 4 demonstrates this. Seam closure is supported, corner alignment is not.

**Replacement:** “Layerling adjusts the spacing so the pattern joins up evenly around the whole frame.”

**Visual correction:** Show the continuous perimeter. Do not depict corner-aligned scallops as guaranteed for arbitrary dimensions.

**Source:** [Perimeter-based edge function, lines 217–236](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameGeometry.ts#L217).

### 7. With a mat, the frame opening and visible photo size differ

**SHOULD FIX | OBSERVED FACT | Evidence: source code.**

**Script:** “Overlap is how far the frame reaches over the edge of the picture”; the size line tells you “how much of the picture will show”. Visual: “Mat on. Zoom to the hint line”.

**Why:** Without a mat, that explanation works. With Mat on, the frame overlaps the mat's outside edge; a separate mat window overlaps the photo by 2 mm per side. The general Visible dimensions include the mat border. The separate Mat window dimensions describe the photo opening. Calling the general dimensions visible photo size while showing Mat on is misleading. The glass/backing dimensions are also labelled as maximum dimensions, not prescribed tight cutting tolerances.

**Replacement:** “Without a mat, Overlap hides the photo's edges. With a mat, check Mat window for the visible photo size. The other hint gives the frame opening and maximum glass and backing size.”

**Visual correction:** Highlight both size hints and distinguish FRAME OPENING from PHOTO WINDOW. See the worked dimensions below.

**Sources:** [Dimension calculations, lines 224–252](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameSettings.ts#L224); [English size and mat-window labels](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L3542).

### 8. Space for clips does not mean clips are supplied

**SHOULD FIX | OBSERVED FACT | Evidence: developer release documentation.**

**Script:** “plus room for the clips that hold them in”; WHICH ONE FIRST presents the frame as a ready gift.

**Why:** The generator reserves clip space, but version 1.194.0's release notes list clips and a stand as planned features. Viewers need a separate way to retain the backing and display the frame. This matters especially if the demonstration includes real glass.

**Replacement:** “It leaves room for retaining clips, but this version doesn't make them. You'll need a separate way to secure the backing.”

**Visual correction:** Do not animate generated clips or a generated stand. Show separately supplied retention hardware only if it is actually used.

**Source:** [Picture frame release notes](https://github.com/henmedia/layerling/releases/tag/v1.194.0).

### 9. The pegboard feature family is an expansion, not entirely new

**SHOULD FIX | OBSERVED FACT | Evidence: tagged source code and release documentation.**

**Script:** “Three are new shapes: the picture frame, the pegboard parts and the tool insert.”

**Why:** The Skådis hook already exists in version 1.191.0. The new J-hook styles, additional functionality and Wall-System grouping justify the hook teaser, but not describing the whole pegboard family as newly introduced. Six feature groups remains a valid editorial count.

**Replacement:** “We'll cover the new picture frame and tool insert, expanded pegboard parts, open walls, partial shapes, and new texture options.”

**Visual correction:** Keep the six-item checklist. Label the pegboard entry as an update if adding NEW badges.

**Sources:** [Version 1.191.0 interface catalogue](https://github.com/henmedia/layerling/blob/v1.191.0/apps/web/src/lib/messages.en.ts); [Version 1.194.0 Wall-System changes](https://github.com/henmedia/layerling/releases/tag/v1.194.0).

### 10. Use exact labels where viewers must find controls

**SHOULD FIX | OBSERVED FACT | Evidence: version 1.194.0 interface source and documentation.**

**Script:** “the J opening”; “One setting to know before you print is the clearance”; visuals identifying library entries as “Hook plate” and the frame option as “Oval”; “a shadow pocket disappears”.

**Why:** The J-hook control is Curve width, and hook clearance is Room in the slot. Library tiles are Nordic Hook, Nordic Box, Nordic Cup and Nordic Board; Hook plate, Bin, Round cup and Pegboard are Part choices. The frame option is Oval or circle. An excluded pocket is dashed in the setup preview, then omitted from the generated tray, so it does not simply disappear from that picture.

**Replacement:** “Arm length, Arm thickness, Tip height and Curve width adjust the hook.” “Room in the slot controls the clearance on each side.” “Click an unwanted pocket to leave it out. Its outline turns dashed; click again to restore it.”

**Visual correction:** Use the actual tile and option names. Spoken shorthand such as “bin” is fine when it is not presented as an exact menu label.

**Sources:** [English interface catalogue](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts); [Tool insert exclusion behavior](https://layerling.com/guide/threads-and-mechanics.html).

### 11. Tube angle alone produces a solid half-tube, not a gutter

**SHOULD FIX | INTERPRETATION | Evidence: release documentation.**

**Script:** “at one eighty you're left with the lower half, flat on top, like a gutter bent into a circle. And the Hollow switch turns the tube into a pipe”.

**Why:** The angle behavior is correct, but the gutter comparison comes one step early. A solid torus with Tube angle 180 has a solid semicircular cross-section. Hollow makes the channel. The proposed visual also retains Ring angle 180, making the final example a half-ring channel rather than a complete circular gutter.

**Replacement:** “At one eighty, the solid tube keeps its lower half, flat on top. Turn on Hollow to make that half-tube an open channel.”

**Visual correction:** Keep Ring angle at 180 and call it a half-ring channel, or reset Ring angle to 360 before describing a complete circle.

**Source:** [Torus angle and hollow behavior](https://github.com/henmedia/layerling/releases/tag/v1.192.0).

### 12. “Any body” is broader than the implementation guarantees

**SHOULD FIX | OBSERVED FACT | Evidence: source code.**

**Script:** “add a vase shape, or any body you like”; “It works on any body, not just a vase.”

**Why:** The feature is not restricted to vases, but the implementation can reject a cut and caps the generated cells at 1,500. Its floor protection preserves a floor or foot; it does not close a bottom deliberately opened by the Hollow settings. A solid first layer is not proof that all the lattice above it is printable.

**Replacement:** “You can use other bodies too, including egg shapes. If the cut fails, try larger cells or a narrower web.”

**Visual correction:** Keep the bottom closed in the demonstrated Hollow settings. Show a successful egg preview before presenting it as a completed example.

**Sources:** [Open-wall limits, floor protection and failure paths](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts); [Failure guidance and floor hint](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L1395).

### 13. Specify a suitable light source for the lantern example

**SHOULD FIX | INTERPRETATION | Evidence: printer-manufacturer tutorial, published as a blog; practical guidance, not a safety certification.**

**Script:** “A lantern, a lampshade, or even an egg with a little scene inside.”

**Why:** A printed lantern can suggest a real candle. Prusa recommends LEDs for printed lighting and warns that incandescent bulbs and powerful LEDs can produce problematic heat. The script gives no material or thermal test that would establish safe operating conditions.

**Replacement:** “Try an LED lantern or an egg with a scene inside. Keep flames away, and check that your light source won't overheat the print.”

**Visual correction:** If lighting is shown, use an LED tea light or an appropriate low-power LED unit. Do not show a candle flame inside the print.

**Source:** [Prusa's printed-lighting tutorial](https://blog.prusa3d.com/3d-printing-lamps-and-embedding-led-lights_29712/).

### 14. Attribute the one-second estimate

**OPTIONAL | OBSERVED FACT | Evidence: developer release documentation; no independent timing measurement.**

**Script:** “It only takes a second or so.”

**Why:** This estimate is supported by the developer's description of changing cells while reusing the hollowed body. It is not a hardware-independent benchmark or a promise about the initial hollowing operation. The claim is therefore not invented, but attribution would be more precise.

**Replacement:** “Layerling says a fresh layout takes about a second when the hollowed body is already ready.”

**Visual correction:** If footage is sped up or an artificial cursor is used, do not present that edit as measured processing time.

**Source:** [Cached hollowing and layout timing](https://github.com/henmedia/layerling/releases/tag/v1.192.0).

### 15. Make the angle reference visible

**OPTIONAL | INTERPRETATION | Evidence: release documentation and the proposed visual sequence.**

**Script:** “starting at twelve o'clock and going clockwise”; visuals changing cylinder Angle and torus Ring angle.

**Why:** The reference is a top view. In a rotated perspective view, twelve o'clock on the screen need not be the generator's starting direction. The numerical examples are otherwise consistent. Both 45-degree examples are unambiguous numerically because 45 degrees from horizontal is also 45 degrees from vertical.

**Replacement:** “Seen from above, the slice starts at twelve o'clock and runs clockwise.”

**Visual correction:** Use a fixed top view with a start marker for cylinder and ring angles. Use a section view for Tube angle. Label the coaster “100 mm diameter × 6 mm high” rather than an unexplained “100 × 6 mm”.

**Source:** [Angle definitions](https://github.com/henmedia/layerling/releases/tag/v1.192.0).

## 3. Claims that check out

All rows below are **OBSERVED FACT** unless labelled otherwise. “Supported” means supported by the stated evidence, not physically reproduced during this review. Findings above qualify the affected parts of these groups.

| Claim group | Result and evidence |
|---|---|
| Browser program, free use, no installation required | Supported by the [official homepage](https://layerling.com/). This describes software access, not free materials or printing. **Documentation.** |
| Recent update scope | Versions [1.192.0](https://github.com/henmedia/layerling/releases/tag/v1.192.0), [1.193.0](https://github.com/henmedia/layerling/releases/tag/v1.193.0), and [1.194.0](https://github.com/henmedia/layerling/releases/tag/v1.194.0) document the featured additions. The new J hook in the hook teaser is supported. **Release documentation.** |
| Frame library location and options | Decorative outlines, Picture frame, common sizes, Own size, glass/film/acrylic choices, Mat, nine named profiles and five outer-edge styles all match the [interface catalogue](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts). **Source code.** |
| Frame construction | A rear rabbet, 4 mm default overlap, allowances for the stack, and automatic increases in moulding dimensions are implemented in [frameSettings.ts](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameSettings.ts). Ogee is labelled as an S curve. Splitting an oversized frame is explicitly documented in the [release notes](https://github.com/henmedia/layerling/releases/tag/v1.194.0). **Source code and documentation.** |
| Pegboard controls | Six hook styles, adjustable arms/tips, separate outer and inner rounding, label holder, Label part, and left/front/right grip notches match the [interface source](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts). **Source code.** |
| Pegboard geometry | Per-side clearance direction, rounding limit, screw holes, rear bosses and front-notch exclusion are supported by [skadisGeometry.ts](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts). The label-holder underside is designed at 45 degrees; pin supports are advised in the [interface hints](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L4243). **Source code.** |
| Affiliation and strength wording | Layerling states it is unaffiliated with IKEA. The script correctly attributes the reduced-breakage statement to Layerling's note. That attribution is supported, but strength improvement is not independently measured here. [Interface hints](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L4233). **Source code containing developer statements.** |
| Photo/SVG insert workflow | Photo or SVG input, paper presets including Letter and A4, four-corner correction, outline tracing and closed SVG outlines are supported by [editorToolInsert.ts](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/editorToolInsert.ts), [paperPhoto.ts](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/paperPhoto.ts), and [ToolInsertPanel.tsx](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ToolInsertPanel.tsx). **Source code.** |
| Insert adjustments and sizing | Box/drawer and Gridfinity output, pocket depth, straight/round grip recesses, reversible exclusions, bevel and smoothing are implemented. Visual values 1.5 mm bevel and 1 mm smoothing are in range. [toolInsert.ts](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts). **Source code.** |
| Open walls | Through-wall cells, Cell size, Web between the cells, Another layout, retained rim/floor, mesh conversion and Undo guidance are supported. [Implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shellOpenWall.ts), [interface text](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L1395). Finish shape changes first is reasonable **INTERPRETATION**, not a claim that meshes cannot be resized. |
| Partial shapes | Cylinder 360/270/90, ring 180, lower tube half at 180, hollow wall default 1 mm, and initial box-frame bars 2 mm agree with the [1.192.0 notes](https://github.com/henmedia/layerling/releases/tag/v1.192.0). **Documentation.** |
| Tree-ring image | Off-centre pith, irregular rings, radial cracks, bark and centring of the round image match the procedural preset in [surfaceTextureImages.ts](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/surfaceTextureImages.ts). This is a synthetic wood-like image, not measured growth history. **Source code.** |
| Counting, units and continuity | **CALCULATION/INTERPRETATION:** The hook promises four examples and the main checklist contains six feature groups; those counts do not conflict. Continuation sections retain their preceding model. The 102 × 152 visual matches the narration's rounded conversion. No temperatures occur, so Fahrenheit-first formatting needs no correction. |

The remaining visuals are illustrative proposals rather than recorded results. The SCREWS tag text, photo choice, egg scene and gift recommendation introduce no additional verifiable numerical claim. Support-free upright printing of the label holder has explicit developer support; actual success still belongs in the demonstration checks below. No blanket hedge is needed for ordinary, well-supported menu descriptions.

## 4. Calculations rechecked

These are **CALCULATION**, independently recomputed from the cited constants. They are not results from running Layerling or a slicer. Unspecified choices are stated explicitly.

| Item | Arithmetic and conclusion |
|---|---|
| Four-by-six-inch photo | 4 × 25.4 = **101.6 mm**; 6 × 25.4 = **152.4 mm**. Rounding to whole millimetres gives **102 × 152 mm**, as spoken and shown. Errors are +0.4 mm and −0.4 mm. The script says “about”, so this is acceptable. [NIST exact conversion](https://www.nist.gov/pml/owm/si-units-length). |
| Photo opening without a mat | For the entered 102 × 152 and overlap 4: 102 − 2 × 4 = **94 mm**; 152 − 2 × 4 = **144 mm**. Rabbet width/height add 0.5 mm per side to the entered photo size: **103 × 153 mm**. This leaves 1.4 mm total width and 0.6 mm total height around an exact 101.6 × 152.4 print. [Frame settings](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameSettings.ts). |
| Same photo with Mat on | Assuming the unchanged defaults, the mat overlaps the photo by 2 mm per side: **98 × 148 mm** window. The default 30 mm border gives (98 + 60) × (148 + 60) = **158 × 208 mm** frame opening. Adding twice (4 + 0.5) gives a maximum rabbet size of **167 × 217 mm**. This is why the general Visible figure is not the photo window. [Frame settings](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameSettings.ts). |
| Rabbet depth | With default 1 mm acrylic, 0.3 mm photo and 2 mm backing: 2.6 clip allowance + 2 + 0.3 + 1 + 0.3 depth clearance = **6.2 mm**. Mat on adds default 1.2 mm: **7.4 mm**. Each extra millimetre of selected glazing adds one millimetre to the stack. This is an example, since the visual does not specify the final glass choice. [Frame settings](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameSettings.ts). |
| Rabbet overhang | Default overlap 4 + side allowance 0.5 = **4.5 mm** horizontal inward projection. At allowed overlap 15, projection becomes **15.5 mm**. Geometry alone therefore does not certify the support-free assertion across the full settings range. [Cross-section](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameGeometry.ts#L202). |
| Whole repeats versus corners | Illustrative rectangle without a mat: perimeter = 2 × (94 + 144) = **476 mm**. At default 20 mm edge spacing, count = round(476 ÷ 20) = **24**, actual period = 476 ÷ 24 = **19.8333 mm**. The path starts at the bottom midpoint; its first corner is 94 ÷ 2 = **47 mm** away. 47 ÷ 19.8333 = **2.36975 repeats**, not a repeat boundary. [Outline and edge functions](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/pictureFrame/frameGeometry.ts). |
| Hook clearance and rounding | At default per-side clearance 0.2: tab width = 5 − 2 × 0.2 = **4.6 mm**. Maximum outer rounding = min(3 mm lip, 5 mm tab height, 4.6 mm width) ÷ 2 = **1.5 mm**. Behind a nominal 5 mm board, the modeled reach beyond its back is 2 × 0.2 + 3 = **3.4 mm**. “About four” is reasonable; it is not a precise installation clearance. [Hook geometry](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts). |
| Cylinder and torus angles | 360 ÷ 360 = **one whole turn**; 270 ÷ 360 = **three quarters**; 90 ÷ 360 = **one quarter**; 180 ÷ 360 = **one half**. Ring angle concerns travel around the ring; Tube angle concerns its cross-section. Applying 180 to both gives a half-ring with a half-tube section, not two alternative descriptions of the same cut. [Angle definitions](https://github.com/henmedia/layerling/releases/tag/v1.192.0). |
| Forty-five-degree slopes | tan(45°) = **1**, so ideal horizontal run equals vertical rise/drop. A nominal 1.5 mm pocket bevel has a 1.5 mm run for a 1.5 mm drop before implementation limits or stepped construction. The label-holder underside also uses 45°, but that angle alone cannot certify a particular print. [Insert implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts), [pegboard implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts). |
| Gridfinity rounding | Implementation uses 42 mm horizontal pitch and 0.25 mm clearance on each outside edge: an n-cell outside dimension is **42n − 0.5 mm**. For example, 3 cells gives 126 − 0.5 = **125.5 mm**, not a 126 mm solid block. Required count rounds upward after accounting for pocket span, rim and clearance. Exact counts cannot be computed without the actual detected outlines. [Sizing formula](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts#L586), [grid constants](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/gridfinityGeometry.ts#L214). |
| Enumerated options | Profiles: **9**; frame outline choices: **4**; outer-edge choices: **5**; hook styles including Standard: **6**. These counts agree with the narration. The example **2 mm** frame bars, **1 mm** torus wall and **1 mm** smoothing are dimensions/settings, not derived measurements. [Interface catalogue](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts), [shape defaults in release notes](https://github.com/henmedia/layerling/releases/tag/v1.192.0). |

No other numerical calculation is asserted in the narration. Chapter times are estimates; a nine-minute finished runtime cannot be verified without the actual narration audio and edit.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE | HYPOTHESIS:** The chosen phone photo yields a usable pocket for every tool. No photo, tools or resulting model was supplied. Corner alignment tests the calibration plane; it does not measure raised tool surfaces or establish actual pocket fit.
- **UNVERIFIABLE | HYPOTHESIS:** A small tray sample predicts the entire tray's fit. Test representative outlines and depths, including a thick or reflective tool. A successful sample establishes local fit only; independently compare full tray size with the drawer or baseplate.
- **UNVERIFIABLE | HYPOTHESIS:** The chosen frame prints face up without support, retains real glass securely, and fits the selected photo, mat and backing. This needs the actual export, slicing settings, print and retention hardware.
- **UNVERIFIABLE | HYPOTHESIS:** Hooks fit the viewer's board, hold the proposed headphones, hair dryer or other load, or become measurably stronger with rounded corners. A fair strength comparison needs otherwise identical material, orientation, settings and loading. A render or one successful hanging example is not a load rating.
- **UNVERIFIABLE | HYPOTHESIS:** The upright bin and label holder print cleanly without supports, the pin rack's supports remove cleanly, and the label slides into the particular printed holder. These are documented design intentions, not reproduced results.
- **UNVERIFIABLE | HYPOTHESIS:** The selected Voronoi vase or egg succeeds, prints cleanly and is stable. A protected bottom does not establish printability of the bars above it. The cell option also excludes a stacking foot and loose insert, as the [release documentation](https://github.com/henmedia/layerling/releases/tag/v1.192.0) explicitly states; show neither combination.
- **UNVERIFIABLE | HYPOTHESIS:** Another layout takes about one second on the recording machine. Measure an unsped screen capture and distinguish initial processing from changing only the layout.
- **UNVERIFIABLE | HYPOTHESIS:** The intended coaster texture looks like the teaser after slicing and printing, all six examples fit one physical build plate, or an LED installation stays acceptably cool. A staged end card can be a montage, but should not imply a tested single-plate print.
- **UNVERIFIABLE | INTERPRETATION:** Actual cursor paths, screen labels, empty-workplane resets, chapter timestamps and footage-to-narration synchronization. Only written visual directions were provided. Confirm these during recording; the documented workflow corrections above apply even if the cursor is animated.

Final finding count: **2 MUST FIX, 11 SHOULD FIX, 2 OPTIONAL**.
