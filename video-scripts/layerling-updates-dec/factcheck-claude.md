# Fact-check: layerling-updates-dec.md (Layerling 1.194.0)

Checked against C:/Users/steve/layerling (package.json 1.194.0). Paths below are relative to that repo.
Shorthand: MSG = apps/web/src/lib/messages.en.ts, CL = docs/CHANGELOG.md, G9 = docs/guide/en/09-threads-and-mechanics.md, SI = apps/web/src/components/workplane/ShapeInspector.tsx.

Count: 9 NEEDS FIX, 3 small wording fixes, 2 UNVERIFIABLE. Everything else is VERIFIED.

## HOOK and SETUP

- "A picture frame with a scalloped edge ... room for the glass": VERIFIED. CL:47 (1.194 Picture frame); MSG:3546.
- "A hook for an IKEA Skådis pegboard ... All four are new in Layerling's last few updates": NEEDS FIX (small). The Nordic Hook existed before 1.192 (CL:116, 1.193 already changes the "Skådis hook"). The new part is the hook *styles* (J hook etc., CL:43). Replacement: "A J hook for an IKEA Skådis pegboard." (the rest of the hook can stay.)
- "free 3D design program that runs in your web browser. You don't install anything": VERIFIED. CL (1.192 Guide and FAQ, "no installers: layerling is only ever got from layerling.com"); CL (1.193 FAQ: donations pay for it, nothing earned from ads or data).
- "Its last three updates": VERIFIED. Covers 1.192.0, 1.193.0, 1.194.0 (CL:39, 101, 186).
- "Three are new shapes: the picture frame, the pegboard parts and the tool insert": NEEDS FIX. The pegboard parts are not new shapes. Nordic Hook, Box, Cup and Board already existed. 1.194 gave them their own library section plus hook styles, round edges, a label holder and grip notches (CL:43). Replacement: "Two are brand new shapes, the picture frame and the tool insert, and the pegboard parts got a section of their own and a big upgrade. The other three are upgrades to tools you might already use: open walls in the Hollow tool, partial cylinders and rings, and two new tricks for surface textures."

## PICTURE FRAME

- Under "Decorative outlines" in the shape library: VERIFIED. apps/web/src/lib/shapeLibrarySections.ts:41; MSG:3627. The shape is named "Picture frame" (MSG:3503).
- "Picture size has the common photo sizes in centimeters": NEEDS FIX (small). Most presets show as "9 × 13 cm" and similar, but the list also has A5, A4 and A3 paper sizes (frameSettings.ts PICTURE_FRAME_FORMATS; SI:1465). Replacement: "Picture size has the common photo sizes in centimeters, plus A5, A4 and A3, and Own size covers anything else."
- "Own size takes anything else ... type that in": NEEDS FIX (wording). "Own size" is the last choice in the Picture size list, and picking it does nothing on its own (SI:1484-1489). You type the numbers into **Picture width** and **Picture height** (MSG:3506-3507). Replacement: "For anything else, type it into Picture width and Picture height, and the size list switches to Own size. A four by six inch print is about a hundred and two by a hundred and fifty two millimeters, so type that in."
- 4x6 inch ≈ 102 x 152 mm: VERIFIED. The exact size is 101.6 x 152.4. The rabbet is the picture size plus 0.5 mm per side (frameSettings.ts PICTURE_FRAME_BUILD.paperPlay and rabbetWidth line 251), so 102 x 152 gives a 103 x 153 rabbet and a real 4x6 print fits. Useful extra: the "10 × 15 cm" preset is 2 mm too small for a 4x6 inch print (rabbet 101 x 151).
- Glass options: VERIFIED. MSG:3511-3516 lists No glass, Clear film 0.5 mm, Acrylic 1 mm, Acrylic 2 mm, Glass 2 mm, Glass 3 mm. The default is Acrylic 1 mm (frameSettings.ts PICTURE_FRAME_DEFAULTS). Optional: "acrylic one or two millimeters".
- Mat: VERIFIED. MSG:3518 "Mat" toggle, with Mat border and Mat thickness.
- "Overlap is how far the frame reaches over the edge of the picture at the front": VERIFIED. MSG:3509.
- Overlap default 4 mm: VERIFIED. PICTURE_FRAME_DEFAULTS overlap: 4 (range 2 to 15).
- Rabbet deep enough for glass, mat, photo, backing plus room for the clips: VERIFIED. pictureFrameDims rabbet = holderRoom 2.6 + backing + photo + mat + glass + 0.3 (frameSettings.ts). CL:47 says "deep enough for clips". **But** Layerling does not make the clips yet: CL:47 says "dovetails for that, clips, a stand and surfaces are planned". See missing facts.
- "Under the picture size, a line tells you the size to cut glass, mat and backing to, and how much of the picture will show": VERIFIED. The hint is attached to the Picture size field (SI:1466-1485). MSG:3551 reads "Glass, mat and backing at most W × H mm. Visible: … Rabbet depth: …". With a mat on, it also gives the mat window (MSG:3552).
- "If the moulding is too thin ... makes it taller or wider, and tells you": VERIFIED. frameSettings.ts height/faceWidth with Math.max; MSG:3553 raisedHint is shown under Moulding height (SI:1503).

## FRAME STYLES

- "Shape gives you a rectangle, rounded corners, an arch on top, or an oval": VERIFIED (small label note). MSG:3522-3526. The label is "Oval or circle". The VISUAL line "Oval" is fine.
- "Nine profiles" and their names: VERIFIED. MSG:3529-3537: Flat, Sloping inwards, Rising inwards, Cove, Half-round, Ogee (S curve), Steps, Flat band with bead, Channel. The default is Ogee.
- Moulding width, Moulding height, Relief depth: VERIFIED. MSG:3538-3541.
- Outer edge: Plain, Waves, Scallops, Pearls, Zigzag: VERIFIED. MSG:3543-3548.
- "rounds the count so the pattern meets itself evenly all the way round": VERIFIED. lib/pictureFrame/frameGeometry.ts:217-221 (count = round(length / pitch)).
- "with no half scallop in a corner": NEEDS FIX. The count is taken over the whole outline. The pattern starts at the middle of the bottom side (frameGeometry.ts:8) and runs straight through the corners, so a scallop can sit across a corner. The real promise is no half scallop where the pattern closes. Replacement: "Layerling rounds the count so the pattern meets itself evenly all the way round, so you never get a squashed half scallop where the ends join."
- Lies face up, prints without supports: VERIFIED. CL:47.
- Bigger than the bed, use Split: VERIFIED. CL:47 ("A frame larger than the bed is cut with Split").

## PEGBOARD PARTS

- Wall-System section exists: VERIFIED. MSG:3625; shapeLibrarySections.ts (wallSystem: skadis, skadisBin, skadisCup, skadisBoard).
- "5 x 15 mm slots on a 40 mm grid": VERIFIED. MSG:4246.
- "Layerling isn't connected to IKEA": VERIFIED. MSG:4246 "Not affiliated with IKEA."
- "a hook plate, a bin, a round cup, and the pegboard itself": NEEDS FIX (UI names). The library tiles are named **Nordic Hook, Nordic Box, Nordic Cup, Nordic Board** (MSG:3582, 4277-4279). "Hook plate / Bin / Round cup / Pegboard" only appear in the **Part** dropdown (MSG:4280-4284). The VISUAL line "Hook plate" needs the same fix. Replacement: "In the library they're called Nordic Hook, Nordic Box, Nordic Cup and Nordic Board, so a hook plate, a bin, a round cup, and even the pegboard itself, with screw holes in the corners."
- Screw holes in the corners: VERIFIED. They are on by default (shapeCatalog.ts:1861 only stores false). MSG:4300.
- "The hook plate got the biggest upgrade. Hook style picks what it holds out in front. Standard is a plain plate for your own holder": VERIFIED. MSG:4260-4261, 4273.
- "J hook is a curve for headphones or a coil of cable": VERIFIED. MSG:4275.
- "a fork for a hair dryer or a tool by its neck": NEEDS FIX. The guide says the Fork is "two prongs with a Fork gap for pliers or screwdrivers" (G9:250). Replacement: "Then there's a double hook, a fork with an adjustable gap for pliers or screwdrivers, a little shelf with a raised front edge, and a pin rack for keys."
- Shelf and Pin rack for keys: VERIFIED. MSG:4265-4266, 4274; G9:250.
- "Arm length, arm thickness, tip height and the J opening are all adjustable": NEEDS FIX (label). The J opening field is labeled **Curve width** (MSG:4271). There is also a **Fork gap** (MSG:4272). Ranges: arm 5-150 mm, thickness 2-15, tip 0-100, curve 2-150, fork gap 2-80 (CL:43). Replacement: "Arm length, arm thickness, tip height, the J hook's curve width and the fork gap are all adjustable."
- "Round edges ... up to one and a half millimeters, so they still pass through the slot and catch behind it": VERIFIED. MSG:4243-4244; G9:248 (at most 1.5 mm, half the 3 mm lip, default 0).
- "A separate setting rounds the corner above each hook ... less likely to break": VERIFIED, but name the setting. It is **Rounded inner corners** (MSG:4241-4242, "so the hook breaks less easily"). It came in 1.193 (CL:116), new hooks get 1 mm, the most is 2 mm, and the underside stays sharp. Replacement: "A separate setting, Rounded inner corners, rounds the corner above each hook where it leaves the plate. New hooks start at one millimeter, and Layerling's note says that makes the hook less likely to break there."
- "the clearance ... room per side ... hard to hang, bigger; wobbles, smaller": VERIFIED, but the label is **Room in the slot** (MSG:4238, hint MSG:4240). The default is 0.2 mm (G9:244). Replacement: "One setting to know before you print is Room in the slot. That's the room per side between the hooks and the slots, two tenths of a millimeter to start."
- "pin rack ... needs supports under the pins": VERIFIED. MSG:4274.
- "one heads-up on the pin rack" implies the other styles print without supports: NEEDS FIX (framing). The guide says a hook plate prints "lying on its front, the hooks pointing up, with supports for the lips that reach down behind the board" (G9:252). The pin rack hint talks about printing it "as it hangs" (MSG:4274), so the two texts disagree. Do a test slice before narrating. A safe replacement: "And one heads-up on supports. The guide prints the hook plate lying on its front, with supports for the lips that reach behind the board. The pin rack needs supports under its pins too, because they stick straight out sideways."
- Pegboard: four holes for 4 mm countersunk screws, bosses hold it off the wall, hooks reach about 4 mm behind: VERIFIED. MSG:4300-4301; G9:264 (Distance from the wall, 8 mm default).

## BINS WITH LABELS

- Label holder: slot open at top, slide label from above: VERIFIED. MSG:4247, 4251.
- 45° undersides, prints upright without supports: VERIFIED. CL:43; G9:258 ("The stop's underside slopes at 45°").
- New part Label, flat, can carry text: VERIFIED. MSG:4245, 4253 (text with the text tool, 2 mm clear of the sides). It is chosen as a **Part** of the Nordic Hook family.
- "print it in a different color": UNVERIFIABLE as a Layerling feature. It is ordinary multi-color printing and is fine to keep.
- Grip notches on bin AND round cup, left/front/right, U-shaped: VERIFIED. MSG:4254-4259; CL:43 ("Box and Cup: grip notches left, front and right"). They are off by default, with width 20 and depth 15 (G9:260).
- "The front notch goes away while the label holder is on": VERIFIED for the bin. MSG:4251; CL:43. Only the box has a label holder (G9:258), so this does not apply to the cup. The script's wording is fine because it doesn't claim the cup has a holder.

## TOOL INSERT

- In the library next to Gridfinity: VERIFIED. shapeLibrarySections.ts ("systems": gridfinity, toolInsert, …), in the section "Systems & templates" (MSG:3624).
- For a toolbox, drawer or Gridfinity block: VERIFIED. CL:108. Layerling's word is "bin".
- Photo on paper, darker table, straight above, as high as you can: VERIFIED. MSG:3926.
- Sheet sizes include Letter and A4: VERIFIED. CL:108 (A3 to A6, B5, Letter, Legal, Tabloid, Half Letter, Executive, own size). The field is "Sheet of paper under the tools" (MSG:3929).
- Finds corners, straightens, traces; drag a corner: VERIFIED. CL:108; MSG:3943.
- "Make sure the whole sheet is in the photo, with all four corners showing": VERIFIED as advice (MSG:3926). 1.194 also lets you drag a corner the photo cut off into the margin (CL:51), so this is a "best practice", not a requirement.
- "Box or drawer gives you a flat insert, and Layerling shows its size": VERIFIED. MSG:3965-3966, 3973. There is also "Set width and depth myself" (MSG:3968).
- "Gridfinity rounds it up to whole cells": VERIFIED. apps/web/src/lib/toolInsert.ts:595 (Math.ceil per 42 mm grid) and MSG:3974. The limit is 6 x 6 cells and 20 units (MSG:3978).
- "Set the depth of the pockets": VERIFIED. The label is "Pocket depth" (MSG:3956).
- "click Make insert": VERIFIED. MSG:3980.
- SVG: every closed outline becomes a pocket: VERIFIED. CL:108. Also, you type "Width of the drawing (mm)" (MSG:3933).

## TOOL INSERT SETTINGS

- Click in the picture to add grip recesses: VERIFIED. MSG:3946-3948 (the default mode is "Sets a grip recess", and a second click removes it).
- Grip recess shape Straight / Round: VERIFIED. MSG:3962-3964.
- "switch A click in the picture to Takes a pocket out ... click again to bring it back": VERIFIED. MSG:3947-3950.
- Bevel on the pockets, 45°: VERIFIED. MSG:3960-3961 (0 to 5 mm, default 0; CL:54).
- Smooth the outlines, pockets only grow: VERIFIED. MSG:3954-3955; CL:54.
- "For the tightest fit, print a small part of the tray first and try your tools in it": UNVERIFIABLE (not Layerling's advice). The guide says "Before printing a large insert, check one measure in the view against the real tool" (G9:236). The real fit setting is **Room all round** (MSG:3953), and the script never mentions it. Replacement: "For a good fit, check one measure in the view against the real tool before you print, and if the pockets are too tight, raise Room all round."

## OPEN WALLS WITH VORONOI CELLS

- "add a vase shape": NEEDS CHECK/FIX. A shape called **Vase** exists, in the section "Vessels, tubes & transitions" (MSG:3570, 3619; shapeLibrarySections.ts "vessels"). But the Vase shape is its own hollow vessel with a built-in **Voronoi** pattern (MSG:4940; SI:713, a relief with Cell depth). shellOpenWall.ts:8-10 says the vase already had its own open wall. So a Vase shape is a confusing demo for the new Hollow feature, and Hollow on an already hollow vase is untested here. Use a plain solid such as a Cylinder, Cone or Sphere stretched into an egg. Replacement: "Clear the workplane, and add a cylinder or a cone, or any solid body you like."
- "There's a new switch called Open wall, with Voronoi cells": NEEDS FIX (small). "Open wall" is a row heading. The thing you click is a button labeled **Voronoi cells** under it (ShellPanel.tsx:928-940). The panel title is "Hollow body" and the ribbon tool is "Hollow" (MSG:1361, 1324). Replacement: "Open the Hollow tool. There's a new row called Open wall, with a button that says Voronoi cells."
- Cell size, Web between the cells, Another layout: VERIFIED. MSG:1405-1407. The defaults are cell 12 mm and web 2.5 mm (shellOpenWall.ts DEFAULT_SHELL_OPEN_WALL).
- "Another layout ... about a second": VERIFIED. CL:190 ("a new layout takes about a second").
- Bottom stays closed; open top keeps a solid rim: VERIFIED. MSG:1409-1410; shellOpenWall.ts:43-45.
- Works on any body, lantern/lampshade/egg: VERIFIED. MSG:1408.
- Becomes a mesh, Undo gives back the closed one: VERIFIED. MSG:1409.

## PARTIAL CYLINDERS AND RINGS

- Cylinder Angle, 360 full, slice from twelve o'clock clockwise: VERIFIED. MSG:4135; CL:198 (1 to 360°).
- Torus Ring angle, arc with flat ends: VERIFIED. MSG:4134; CL:196.
- Tube angle cuts from the top, at 180 the lower half with a flat top: VERIFIED. MSG:4133; CL:196.
- Hollow + Wall thickness: VERIFIED. MSG:4146, 4132; the default wall is 1 mm (CL:196).
- Box Open frame, bars 2 mm to start: VERIFIED. MSG:4136; apps/web/src/lib/boxFrame.ts:37 DEFAULT_BOX_FRAME_BAR = 2. There is no "bar" field. You change the bars with Opening X/Y/Z (MSG:4137-4139). The switch is greyed out on sloped or tapered boxes (CL:200).

## TEXTURES

- Surface texture > Image > Tree rings: VERIFIED. MSG:3175, 4698, 4714.
- Off-center pith, cracks, bark, like a sawn log; centered on a round top: VERIFIED. CL:204.
- "click Copy texture. Then select another body and click Paste texture. It gets the same pattern with all the same settings": NEEDS FIX (works only if the second body already has a texture). Copy and Paste only appear on a body that already carries a texture (SI:10821-10840, `applied ?`). Paste puts the texture on the faces that body's own texture had (MSG:3231). The VISUAL "Paste texture on the second" fails if the second body is untextured.
- "if the other body doesn't have a texture yet, it simply starts with the one you copied": VERIFIED (MSG:3233), but there is no Paste button there. You open Surface texture and click **Apply texture** (MSG:3223). Replacement for the two sentences: "Then select another body that already has a texture and click Paste texture. It gets the same pattern with all the same settings, on the faces its own texture had. And if the other body doesn't have a texture yet, open Surface texture on it, and it starts with the one you copied, so you just click Apply texture."
- "format painter": VERIFIED. CL:132 ("like a format painter").

## Missing facts a viewer would need

1. The picture frame makes **no clips yet**. The rabbet leaves room for them, but clips, a stand and Split dovetails are "planned" (CL:47). Viewers will need bought turn-buttons or clips. Suggested line: "Layerling doesn't make the clips yet, so use small store-bought frame clips, or glue in the backing."
2. Don't pick the "10 × 15 cm" preset for a US 4x6 print. It is about 2 mm too small. Type 102 x 152.
3. With a mat on, the frame grows by the mat border, and the Overlap then reaches over the mat, not the photo (frameSettings.ts comment and dims).
4. Wall-System part names in the library are "Nordic Hook / Box / Cup / Board". Viewers searching for "hook plate" will not find it. Searching "skadis" also works (CL:43).
5. Supports for the hook plate's lips (G9:252). Test-slice to confirm.
6. Tool insert: **Room all round** (fit clearance) and **Sensitivity** (when shadows or light tools are missed, MSG:3951-3953). When no tool is found, Layerling says to raise the sensitivity (MSG:3975).
7. For an SVG you must type the **Width of the drawing (mm)** so the scale is right (MSG:3933).
8. Open wall cannot be combined with a stacking foot or loose insert. Turning one on turns the other off (MSG:1411). Also, too-small cells are refused above 1,500 cells ("Make the cells larger", MSG:1412).
9. Open frame is greyed out on sloped, narrowed or tapered boxes (CL:200). 1.193 also allows it on a Rounded box (CL:112).
