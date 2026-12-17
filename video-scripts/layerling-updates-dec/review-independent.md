# Independent review: layerling-updates-dec.md (v1, 2026-12-06)

Reviewer checked the script against the Layerling source (C:/Users/steve/layerling, messages.en.ts, whatsNew.json, pictureFrame/*.ts, skadisGeometry.ts, commit cc23e28a2) and the channel's earlier scripts. I did not edit the script.

**Word count:** narration = **1,887 words**, about 8:19 at 227 wpm. That is only 27 words over the 1,860 floor, so every fix below either keeps the length or adds to it. Nothing here cuts net words.

---

## MUST FIX

### M1. "Prints without supports" for the picture frame conflicts with what the frame's geometry does and with the supports video
Script, line 30: *"The frame lies face up on the plate and prints without supports."*

The cross-section in `pictureFrame/frameGeometry.ts` (`pictureFrameCrossSection`) has a **flat, horizontal rabbet ceiling** running from the sight opening out to `lipU`. `lipU` is the overlap plus 0.5 mm of play, so about **4.5 mm** at the default 4 mm overlap. When the frame is printed back-down, that lip is a flat ledge sticking into the open window, with air underneath it. The Layerling commit and the what's-new card both say "prints without supports". In practice a 4 to 5 mm ledge usually does print, but with some droop on its underside.

That contradicts the supports video (tree-vs-normal-supports.md, line 24): *"A long bridge, or an overhang with nothing on the other side, needs something underneath it."* It also contradicts 7-print-fails.md, line 80, and adaptive-layer-height.md, line 123: *"anything leaning out more than about forty-five degrees needs support."*

Replacement for line 30 (+27 words):
> The frame lies face up on the plate. Layerling says it prints without supports. The one tricky spot is the lip over the rabbet. It's a short flat ledge, about four and a half millimeters, so most printers bridge it fine, and if its underside sags a little, the picture hides it. If it's bigger than your printer's bed, the Split tool cuts it into pieces.

### M2. The frame comes with no clips, backing or stand. Say so.
Commit cc23e28a2 says: *"Splitting a frame larger than the bed with dovetails, clips, backing, mat and stand are left for a later change."* The script says Layerling leaves "room for the clips that hold them in" and never says where the clips come from. It also never says how to hang the frame or stand it up. A viewer who prints it will have a frame and no way to close the back or hang it.

Add after "...and tells you." on line 23 (+38 words):
> The frame itself is just the moulding. The clips, the backing and a hanger or stand are up to you. Store-bought frame clips and a sawtooth hanger work, or a piece of cardboard and a little glue.

### M3. Gridfinity is never explained (plain-language rule)
"Gridfinity" comes up four times (lines 55 and 57). No earlier released video explains it, since the drawer-dividers video was pushed back. Gloss it the first time it appears.

Line 55, replace *"It's in the shape library, next to Gridfinity."* with (+26 words):
> It's in the shape library, next to Gridfinity. If you haven't met Gridfinity, it's a free, open storage system of little bins that lock into a base on a forty two millimeter grid.

### M4. Button names that don't match the app (viewers will look for these words)
From messages.en.ts:
- Line 36 says *"the J opening"*. The field is called **Curve width** (`prop.skadisOpening`).
  → *"Arm length, arm thickness, tip height and the curve width are all adjustable."*
- Line 37 says *"There's a separate setting that rounds the corner above each hook"*. It's called **Rounded inner corners**. Name it:
  → *"A separate setting, Rounded inner corners, rounds the corner above each hook, where it leaves the plate."*
- Line 38 says *"the clearance"*. The field is called **Room in the slot**, and its default is 0.2 mm (`DEFAULT_SKADIS_CLEARANCE`).
  → *"One setting to know before you print is Room in the slot. That's the gap per side between the hooks and the slots, and it starts at two tenths of a millimeter."* (+8 words)

### M5. Tool insert: the fit setting is missing
The script tells viewers to test-print for fit (line 65), but it never mentions the setting that controls fit: **Room all round** (`toolInsert.clearance`). This is the first thing a knowledgeable viewer will ask about. **Sensitivity** is also left out, and it's the control the app's own "No tool was found" error tells you to use.

Replace line 65 (+45 words):
> Two more fields matter for the fit. Room all round is the gap around each tool. Make it bigger if tools stick, and smaller if they rattle. And if a light-colored tool or a shadow gets missed or picked up, change the Sensitivity. For the tightest fit, print a small part of the tray first and try your tools in it.

### M6. The pegboard paragraph has no visual (no-unseen-things rule)
Line 39 covers the printed pegboard, the screw holes, the bosses and the 4 mm gap. The VISUAL on line 40 only lists hook-plate shots. Line 37 also attributes a claim to "Layerling's note", and that note isn't shown either.

Add to the VISUAL on line 40:
> Room in the slot field + its hint. Rounded inner corners field + hint text on screen. Part: Pegboard; rotate to the back: screw holes, bosses; Distance from the wall field.

Also add to the VISUAL on line 59: *"SVG option in the file picker"*, which line 58 talks about.

---

## SHOULD FIX

### S1. The hook-section framing calls the Skådis hook "new"
whatsNew.json shows the **Nordic Hook for Skådis shipped in 1.191.0**. Only the hook styles, label holder and notches are new in 1.192 to 1.194. Line 10 says *"A hook for an IKEA Skådis pegboard ... All four are new in Layerling's last few updates."* The phrase "A hook for an IKEA ..." also reads like an IKEA product.

Replace in line 10:
> A J hook that fits IKEA Skådis pegboards.

Then line 10's ending: *"All four are new or upgraded in Layerling's last few updates, and they're all free."*

### S2. IKEA wording
Line 35, *"Layerling isn't connected to IKEA"*, is fine in spirit. Make it match the app's own disclaimer, "Not affiliated with IKEA", in plain words:
> Layerling isn't made by IKEA or connected with them. The parts are just made to fit those slots.

Also keep the IKEA name and logo out of the thumbnail art. In the title, description and tags, use "fits IKEA Skådis" or "Skådis-compatible". Never "IKEA hook".

### S3. Pronunciation: "Skådis"
The UK Azure voice will probably misread the å. Add `Skådis` → "SKOH-dis" to pronunciations.json, and check it in the voiceover before building the video.

### S4. Voronoi: say what to light it with, and how cell size affects printing
Line 72 suggests a lampshade and a lantern. A knowledgeable viewer expects a heat note, and the moon-lamp video used an LED kit. The tops of big cells in an upright wall are also short bridges.

Add after "...an egg with a little scene inside." (+43 words):
> If it's a lampshade, use an LED light, because a hot bulb can soften the filament. And the top edge of each cell is a little bridge, so if the tops come out droopy, make the cells smaller or the web a bit thicker.

### S5. Tool insert: explain *why* to shoot from high up, and the depth limitation
The app says to shoot "from as far up as you can", and the script doesn't explain why. Viewers also expect to hear that the photo only captures outlines, so every pocket gets the same depth.

Replace *"Then take the picture from straight above, from as high up as you can."* with (+22 words):
> Then take the picture from straight above, from as high up as you can, so the tops of thick tools don't look bigger than they really are.

After *"Set the depth of the pockets, and click Make insert."* add (+20 words):
> The photo only shows outlines, so every pocket gets that same depth. Set it for your thickest tool.

### S6. A US 4x6 print and the 10x15 preset
The script correctly says to type 102 x 152. It's worth saying why, because a US viewer will grab "10 x 15" from the list. That preset is 100 x 150 mm, 2 mm short on both sides.

Line 22, after "so type that in." add (+20 words):
> Don't pick ten by fifteen from the list. It's a couple of millimeters too small for a US print.

### S7. AI tells and contrast lines
- Line 23, *"Here's the part I like."* is a stock phrase you flagged yourself. → *"The clever bit is at the back."*
- Line 28, *"Now the fun part."* is a stock opener. → *"Next, the look of the frame."*
- Line 22, *"The first thing to set is the picture, not the frame."* is a "not X" contrast. → *"Start with the size of your picture."*
- Line 91, *"a drawer that rattles turns into one where every tool has its spot"* leans toward sales copy. → *"and a drawer full of loose tools ends up with a spot for each one."*
- No em dashes in the narration. No forced threes beyond the app's own lists, which are fine.

### S8. UK wording for a US channel (it also shows up in the captions)
- Line 22: *"shop-bought frames"* → *"store-bought frames"*; *"the same as in a frame from a shop"* → *"the same as a store-bought frame."*
- Line 29: *"all the way round"* → *"all the way around"*.
- Line 85: *"Annual rings round a slightly off-center middle ... a band of rough bark round the edge"* → *"Growth rings around a slightly off-center middle ... a band of rough bark around the edge"*.
- "Moulding" is the app's UI label (Moulding width/height), so keep it where it names the field. In ordinary sentences, line 23 *"If the moulding is too thin"*, use "molding" so the captions read as US. It sounds the same either way.

### S9. Point to earlier videos (all are in the channel's description links)
- **Holiday snack tray** (TYLiE6lMSlM): it traced a picture into a tray by hand. Add to line 56 (+22 words): *"In my snack tray video I traced a picture into a tray by hand. This tool does the tracing for you, at real size."* Link it in the description.
- **Every kind of lid** (https://youtu.be/CsmECflPWLI): it has the fit test, `Workspace settings > Workplane > Printer play > Make fit test`. Add to the Room in the slot line: *"My lids video has a quick fit test for your printer, linked in the description."* (+14 words)
- **Tree vs normal supports** (https://youtu.be/vaIQ2YV8C_M): link it from the pin-rack sentence and from the frame lip in M1.
- **Moon lamp** (Punch for patterns through a wall): mention it in the Voronoi section as the hand-made way to cut holes through a wall. Optional, one line.
- **Setup / Layerling description:** earlier videos say "a free CAD program that runs in your browser ... the link is in the description". This script says "a free 3D design program that runs in your web browser". That doesn't contradict anything, but add *"The link is in the description."* (+6 words)

---

## OPTIONAL

- **O1. Title.** "Six New Things You Can Make in Layerling" fits the frame, pegboard and tool insert. The last three are tool upgrades: partial shapes, open walls and textures. A better fit: **"6 New Layerling Features: Picture Frames, Pegboard Hooks and a Tray From a Photo"**. Or keep the current title and change the SETUP line to "six new things to make and try".
- **O2. Promise payoff.** The setup promises "which one I'd try first, and why", and line 91 answers it. The "why" is short, though, and there's room for it to land harder: *"The tool insert. You only need your phone and a sheet of paper, it measures your tools for you, and you can check the fit on a small test before printing the whole tray."*
- **O3. Units said clearly.** Line 78: *"At three sixty"* → *"At three hundred sixty degrees"*. Line 79: *"at one eighty"* → *"at a hundred and eighty degrees"*. Line 39: *"four millimeter countersunk screws"* → *"four millimeter countersunk screws, about a number eight screw in the US"*.
- **O4. Tree-ring coaster heat note.** If you keep "like a coaster": *"For hot mugs, print it in PETG, because PLA can start to soften around a hundred and forty Fahrenheit, that's sixty Celsius."* Fahrenheit comes first, per the house rule. (+24 words)
- **O5. Printed pegboard size.** The printed board is limited by your bed. The smallest real Skådis is 36 x 56 cm. *"A printed board is small, about the size of your bed, so it's best for a desk or the side of a shelf."*
- **O6. Voronoi limits.** The app says Open wall can't be combined with a stacking foot or a loose insert, and turning it on switches those off. One sentence would save confused viewers.
- **O7. Partial box frame.** whatsNew says Open frame is greyed out on sloped, narrowed or tapered boxes. Add *"It works on a plain box, not a sloped or tapered one"* if it fits.

---

## Checks that passed

- **Outro:** asks for like, share AND subscribe (line 96). OK.
- **"Filament" not "plastic":** no "plastic" in the narration. OK.
- **Temperatures:** none in the current text. If O4 or S4 adds one, put Fahrenheit first.
- **No selling or ownership assumptions.** "Makes a great gift" is fine.
- **Facts checked against source and found correct:** nine profiles; five outer edges with the count rounded; Overlap default 4 mm; glass options (film 0.5 mm, acrylic 1 and 2 mm, glass 2 and 3 mm); Round edges max 1.5 mm; pin rack needs supports (`skadis.pinsHint`); label holder at 45° prints standing without supports (`skadis.labelHint`); front notch drops while the label holder is on; four 4 mm countersunk screws, bosses, hooks reaching about 4 mm behind the board; Bevel at 45°; Smooth the outlines only grows pockets; Voronoi keeps the floor closed and the rim solid, and the body becomes a mesh that Undo restores; cylinder and torus angles start at twelve o'clock and run clockwise; Open frame bars 2 mm; paste onto an untextured body starts with the copied texture (`inspector.surfaceCopied`).
- **Consistency with earlier videos:** the only real contradiction is M1, the supports rule. The 45° statements for the label holder match the supports, print-fails and adaptive videos.

Sources: Layerling source tree (local); [IKEA Skådis listing](https://www.ikea.com/ca/en/p/skadis-pegboard-wood-90347172/); [MakerWorld 5 mm Skådis clone (board thickness)](https://makerworld.com/zh/models/208330).
