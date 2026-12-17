# Independent review: Layerling updates (Dec) Shorts 1 to 3 (2026-12-06)

I checked the three Shorts against the companion Long, Layerling's own wording in `apps/web/src/lib/messages.en.ts` and `shellOpenWall.ts`, and the channel's earlier scripts. I did not edit any script.

**Word counts (narration only):** Tool tray 154, Hooks 154, Voronoi 149. That's about 48 to 50 seconds at 185 wpm, so all three are in range. Each Short stays at or under about 170 words after the fixes below.

**What passes in all three:**
- No em dashes, no "not X but Y", no sales words, no like/share/subscribe. Each one points to the full video on the channel.
- Every close ends on the item from its hook: the tray, the board with all five hooks, the shade.
- The payoff comes early. Each hook opens on the finished item (SHOW_TRAY, SHOW_BOARD, SHOW_LAMP).
- No temperatures, and no "plastic" anywhere.
- These button names match the app: Make insert, Room all round, Pocket depth, Hook style, Round edges, Room in the slot, Open wall, Voronoi cells, Cell size, Web between the cells, Another layout.

**One issue affects all three titles:** each title says "3D Printed". All the footage is Layerling screen recording, and nothing was printed on camera (footage/ holds only CAD clips). See T1, H1 and V1.

---

## Short 1: Tool tray (lupdec-tool-tray-short.md)

### SHOULD FIX

**T1. The title promises a printed tray, and none is shown.**
`Title: A 3D Printed Tool Tray From One Photo #Shorts`
-> `Title: A 3D Printable Tool Tray From One Photo #Shorts`
(Keep "Printed" only if a real printed tray appears in the Short.)

**T2. The photo instructions leave out two things the app depends on.** Layerling finds the sheet by its corners, and its own hint says "with the whole sheet in the picture". Tools that touch get traced as one pocket. The Short shows that failure but never gives the general rule.
Replace:
> Lay the tools on a sheet of paper, on a darker table, and shoot from straight above, as high up as you can.

with:
> Lay the tools on a sheet of paper, on a table darker than the paper, with space between them. Shoot from straight above, as high as you can, with all four corners in the shot.

**T3. One sentence runs 26 words, and its fix only covers editing the photo.** Replace:
> My pliers sat too close to the deburring tool, and the two became one pocket, so I removed that tool from the picture with image software.

with:
> My pliers sat too close to the deburring tool, so the two became one pocket. I took that tool out of the photo with image software.

**T4. "Every setting is in the full video" isn't true.** The Long skips Floor under the pockets, Rim round the pockets, Corner radius and Grip recess width.
Replace:
> Every setting is in the full video on the channel. And here's the tray, from one photo.

with:
> The rest of the settings are in the full video on the channel. And here's the tray, from one photo.

### OPTIONAL

**T5. US wording and the field name.** "add a little room all round" sounds British when spoken. It's the label of a field shown on screen, so name it as the label:
> Set the pocket depth for your thickest tool, and set Room all round, the gap around each tool. Then click beside a tool for a finger scoop.

**T6. "cuts a tray" could suggest a cutting machine.** Hook:
> One photo of your tools, and Layerling makes a tray with a pocket for each one.

**T7. Gridfinity.** A knowledgeable viewer will look for it, and "gridfinity tool tray" is already in the Long's tags. If the word budget allows, add after "pick the paper size":
> It can fit a drawer or a Gridfinity bin.

Approximate count with T2 to T5: about 166 words.

---

## Short 2: Hooks (lupdec-hooks-short.md)

### SHOULD FIX

**H1. The title says "3D Printed", and nothing was printed.**
-> `Title: 5 New 3D Printable Pegboard Hooks for IKEA Skådis #Shorts`

**H2. Supports are missing.** This was half of the Long's "BEFORE YOU PRINT A HOOK" chapter: the lips behind the board have nothing under them, and the pin rack's pins reach out sideways. Someone who prints a hook straight from this Short is the person who hits it. Add to THE BOARD, after "If it wobbles, make it smaller.":
> And check your slicer for supports, because the lips behind the board print over air.

To keep the length, change "Hang one of each hook, and you can see how far they stick out before you print a thing." to "Hang one of each, and you'll see how far they stick out before you print." (about +9 words net, total about 163).

**H3. One sentence runs 30 words, and "Drag in ..., and Hook style now has" reads awkwardly.** Replace:
> Drag in a Nordic Hook, and Hook style now has a J hook for headphones, a double hook, a fork for pliers, a small shelf, and a pin rack for keys.

with:
> Drag in a Nordic Hook. Its Hook style setting now has a J hook for headphones, a double hook, a fork for pliers, a small shelf, and a pin rack for keys.

### OPTIONAL

**H4. Search spelling.** Most people type "Skadis" without the ring. Keep "Skådis" in the title, but put "skadis" in the Short's tags and description, as the Long already does. Check the TTS reading against ikea-skadis-check.mp3 before voicing.

**H5. Load (consistent with the infill video).** infill-patterns-truth.md line 122 says: *"So use a printed bracket for light things only. Don't hang anything heavy or..."* The Short doesn't contradict that, since headphones, pliers and keys are light. If you want the reminder, put it on screen as a caption only: `LIGHT THINGS ONLY`.

---

## Short 3: Voronoi shade (lupdec-voronoi-short.md)

### SHOULD FIX

**V1. The title says "3D Printed", and the shade wasn't printed.**
-> `Title: A 3D Printable Voronoi Lamp Shade From a Cylinder #Shorts`

**V2. The light warning is weaker than the channel's earlier lamp video, and it drops the hot-bulb warning.**
This Short (line 18) says: *"And if you put a light inside, use an LED, never a candle."*
layerling-star-lamp-long.md line 104 says: *"Even a small LED makes some heat... PLA can start to soften at around a hundred and forty Fahrenheit... So stick with a small LED like this one, and don't put a hot bulb in a printed shade."* moon-lamp-short.md line 34 also says: *"Stick with a small LED like this one, never a hot bulb."*
"Use an LED" with no size, and no mention of bulbs, is looser than what the channel already taught. An Edison-style bulb is the most likely thing someone puts in a lamp shade.
Replace:
> And if you put a light inside, use an LED, never a candle.

with:
> And if you put a light inside, use a small LED, never a candle or a hot bulb.

Caption: `SMALL LED ONLY · NO CANDLE, NO HOT BULB`. Also update the Long's youtube-description.md line 26 to match ("Only put a small LED inside... never a candle or a hot bulb").

**V3. Print omission: the tops of the cells.** Layerling's open wall does nothing about overhangs. `shellOpenWall.ts` cuts plain convex Voronoi blocks, and the app's own vase check says "the printer bridges the top edge of every hole freely". The channel's moon lamp video spent a section on exactly this (layerling-star-lamp-long.md line 72): *"Every hole in a standing wall has a top edge, and the printer has to build across it. The flatter that edge is, the more it can droop."* Makers of printable Voronoi shades say the same thing: the cell overhangs need good cooling and chunkier cells ([Printables 439417](https://printables.com/model/439417-lamp-shade-voronoi-structure), [Printables 932616](https://www.printables.com/model/932616-lamp-shade-voronoi)). The Long doesn't cover this either, so the Short is the place to add it. Add to GOOD TO KNOW, after "...an open top keeps a solid rim.":
> Big cells have wide, flat tops for the printer to bridge, so print a short test ring first.

To keep the length, shorten in HOW:
> Those are the uneven, natural-looking holes you see on lamp shades and plant pots, cut right through the wall.

-> 
> Those are the uneven, natural-looking holes, cut right through the wall.

(Total with V2 and V3 is about 164 words.)

### OPTIONAL

**V4. "mesh" is jargon (plain-language rule).** Gloss it once:
> Once the cells are cut, the body becomes a mesh, a fixed shape, so finish the size and shape first, and cut the cells last.

**V5. The hook's second line reads like a reveal.** "One new button cut all those cells." Try:
> This lamp shade started as a plain cylinder, and one new setting in the Hollow tool cut all those cells.

**V6. Not a contradiction, but worth knowing.** plant-pot-drainage.md line 39 calls the Vase shape "made for vases, pots and lampshades", and the Vase has its own open wall. A returning viewer may ask why this Short uses a cylinder. The Long's notes say not to use the Vase here, and the cylinder fits the hook, so no change is needed.

---

## Consistency sweep (Skådis, pegboard, tool insert, Gridfinity, Voronoi, lamp shade, LED, candle)
- Skådis, pegboard, tool insert, Gridfinity and Voronoi: none of these appear in any earlier released script. Nothing conflicts.
- Lamp shade and LED: the only gap is V2, the hot-bulb warning. "Candle" appears elsewhere only as a figure of speech ("droop like a candle", "candlestick"), which doesn't conflict.
- Hooks: no conflict with the snap-hook and hook-clasp lid videos, which use "hook" for different parts. The load point is covered in H5.

## Priority
No MUST FIX items. The ones to do first: V2 (safety, matches the moon lamp video), H2 (supports), V3 (cell overhangs), then the three title changes (T1, H1, V1) if no print footage gets added.

Sources: [Printables: Lamp shade voronoi structure](https://printables.com/model/439417-lamp-shade-voronoi-structure), [Printables: Lamp shade (voronoi)](https://www.printables.com/model/932616-lamp-shade-voronoi)
