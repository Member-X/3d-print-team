# Letters That Don't Fall Out and Parts That Don't Tip Over: Layerling's Stencil Bridges and Support Rib
Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling screen footage + Bambu Studio CLI slice previews + Pexels reference clips, edit in Remotion (house Layerling demo rules)
Series: Split & Shape tools, video 2 (Stencil bridges + Support rib). Layerling version shown: v1.202 (state it on screen and in the description).
Facts from Layerling's code (v1.202.0, 2026-12-14):
- Stencil bridges (stencilBridgeTool.ts, stencilBridges.ts, messages.en.ts): ribbon button, right-click or Ctrl+K; select a plate with text cut through. Finds parts that, seen from above, lie inside a hole. Defaults: width 1.5 mm (0.5 to 5), 2 bridges per part (1 to 4), height = full plate unless set (min 0.2), position bottom / middle / top for lower bridges. Bridges spread round the part and turned so together they are as short as possible. Panel reports "X parts would fall out; Y bridges hold them" and parts it can't reach at this width (make narrower). Bridges are ordinary boxes grouped with the plate; running it again on the group replaces the bridges it made. Engraved (not cut-through) text gets no bridge. DXF/SVG export adds bridges for a laser too.
- Support rib (supportRib.ts): for a part printed tilted on one edge. Click the lower face. Face must look down, slope 15 to 75 degrees from the bed, flat (not curved), reach the bed (or stop at most 3 mm above it at a rounded/chamfered edge); part must stand on the bed. Builds a thin triangle: foot on the bed, slope along the face a gap away, back upright, on an oval foot plate. Defaults with a 0.4 nozzle: rib 0.8 mm (two lines), gap 0.2 mm (half a line), bridges 0.4 wide and one layer high every 3 mm on exact layers, foot 0.4 mm thick (first layer + one) and 8 mm wide, height half way up the face. Bridge gap option (0 = into the part; >0 stops short, slicer prints each as its own path). Bundle with the part (on by default). Print check "Support needed" offers a Support rib button.
Masters: plate with "BOOK" cut through (stencil); hook / bracket tilted onto one edge (rib).
Reference clips (to find on Pexels, ask before download): spray paint through a stencil, sponge/dab stencil on wood or fabric, powdered sugar through a cake stencil.

---

## HOOK (0:00–0:30)

**[NARRATION]**
Cut the word BOOK through a plate, print it, and the middles of both O's and the B drop straight out. (pause) One click in Layerling puts tiny bridges in, so every letter keeps its middle. And in the second half, a part leaning on one thin edge, the kind that tips over halfway through a print, gets a rib that holds it up.

**[VISUAL]** Cold open: BOOK plate in Layerling, orbit; the O and B centers drop out and fall off the plate (animated). Click Create: bridges appear, centers snap back. Cut to a stencil-painting cutaway (Pexels, credited). Then a tilted hook in Layerling tips over (animated), rewind, rib appears under it. Label "LAYERLING v1.202 · FREE BROWSER CAD".

## SETUP (0:30–1:05)

**[NARRATION]**
Both of these live in Layerling's Split and Shape group, the same one we used for molds last time. Layerling is free, and it runs in your browser. We'll start with stencils, because the problem is the same in every font. Then the support rib, which fixes a problem slicers usually solve with a lot of extra filament. And stick around for the end, where I'll show how a rib that never actually touches your part can still hold it up.

**[VISUAL]** Ribbon, Split & Shape group highlighted, the two buttons ringed. Chapter strip: STENCIL BRIDGES → SUPPORT RIB. Small card: "MOLD & DIE VIDEO: LINK IN DESCRIPTION".

## WHY LETTERS FALL OUT (1:05–1:55)

**[NARRATION]**
Here's what's going on. When you cut a letter right through a plate, some letters leave a piece completely surrounded by the cut. The inside of an O. The two holes in a B. The little triangle in an A. Those pieces aren't attached to anything, so the moment you lift the stencil, they stay behind. People call them islands.
It's not only O and B. In capitals, A, D, P, Q and R all have one. In lowercase, a, b, d, e, g, o, p and q, and the numbers 0, 4, 6, 8 and 9, depending on the font. So almost any word you type has at least one.
Stencil fonts get round this by drawing gaps into the letters. That's the broken look you see on crates and signs. It works, but you're stuck with those fonts. Stencil bridges let you keep any font you like and add the gaps yourself.

**[VISUAL]** Top view of BOOK plate; islands flash orange one at a time. Grid card of letters with islands highlighted: A B D O P Q R / a b d e g o p q / 0 4 6 8 9 ("DEPENDS ON THE FONT"). Example of a stencil font word next to a normal font word.

## WHERE IT IS AND FIRST RUN (1:55–2:50)

**[NARRATION]**
To make the plate, I typed the word as text, made it a hole, and grouped it with a thin plate so the letters go right through. Now select the plate. Open Split and Shape and pick Stencil bridges. You can also right-click the plate, or press Control K and type it.
The panel says it's looking for parts that would fall out. Then it tells you how many it found, and how many bridges will hold them. For BOOK, that's four islands. Two in the B, and one in each O. With two bridges each, that's eight bridges. Click Create.
Layerling looks at the plate from above, the same way a cutter or a laser would see it. Anything sitting inside a hole gets bridges. It spreads them round each piece and turns them so they're as short as they can be. Short bridges print cleaner, and they hide better in the letter.
One thing it won't do is bridge text that doesn't go all the way through. Engraved text is still one solid piece from above, so nothing can fall out. If you try it on that, the panel tells you nothing needs holding, and to cut the text right through the plate.

**[VISUAL]** Type BOOK, make hole, group with plate (sped up). Select plate → ribbon → Stencil bridges; also show right-click menu and Ctrl+K search briefly. Panel status line on screen: "4 PARTS WOULD FALL OUT · 8 BRIDGES". Click Create; orbit close-up of the bridges in each O. Then an engraved-text plate: panel message on screen.

## THE SETTINGS (2:50–3:50)

**[NARRATION]**
There are four settings. Width is how wide each bridge is. It starts at one and a half millimeters. Thinner bridges hide better, but too thin and they snap when you peel the stencil off your work. With a normal point four nozzle, one and a half is a good place to start.
Bridges per part goes from one to four. One bridge leaves the island hanging off one side, so it can flap or bend. Two holds it from both sides, and that's the default for a reason.
Height is how thick each bridge is. Leave it empty and the bridge is as thick as the plate. Make it lower, and the last setting appears: position. That puts the lower bridge at the bottom, the middle, or the top of the plate.
Why bother? A bridge at full height blocks paint all the way down, so you get a clear gap in the letter. A lower bridge raised off the surface you're painting leaves room under it, and a spray or a soft dab can creep in a little and soften that gap. Test it on scrap first, because how much creeps under depends on your paint.
If a gap is too narrow for the width you set, the panel says how many parts it couldn't reach. Make the bridges narrower and try again.

**[VISUAL]** Width slider 1.5 → 0.8 → 3 on the O, close-up. Count 1 → 2 → 4. Height field: lower it; position switches bottom / middle / top with a section view through a bridge each time. Remotion side diagram: full-height bridge vs raised bridge over a surface, paint mist arrow going under it. Card: "TEST ON SCRAP FIRST". Narrow-letter example: panel says "1 PART CANNOT BE REACHED"; width lowered, fixed.

## THEY'RE JUST BOXES (3:50–4:30)

**[NARRATION]**
Every bridge is a plain box, grouped with the plate. So if one lands somewhere you don't like, open the group and move it, delete it, or copy one and add your own. If you change the text, run Stencil bridges on the group again. It swaps out the bridges it made before and puts new ones in, so you don't end up with two sets.
And if your stencil is going to a laser or a vinyl cutter instead of a printer, Layerling's DXF and SVG export can add bridges for you there too.
Want a pattern instead of words? The Pattern plate in the shape library has a stencil mode, with dots, flowers, stars and more, or a picture of your own. It fills in any holes inside each figure, so there's nothing to fall out in the first place.

**[VISUAL]** Open group, drag one bridge, delete one, duplicate one. Change BOOK to BOOKS, run again: panel line "THE 8 BRIDGES MADE BEFORE ARE REPLACED" (match actual count). Export menu, DXF/SVG bridges option highlighted. Shape library → Pattern plate → Stencil mode, a pattern cut through a plate.

## PRINTING AND USING A STENCIL (4:30–5:35)

**[NARRATION]**
Print the stencil flat on the plate. Bridges at the bottom or at full height sit right on the bed, so they print without any trouble. Bridges in the middle or at the top span the gap in the letter, but they're so short that your slicer just bridges them in the air, no supports needed.
A thin plate makes a sharper stencil, because the paint brush can get right into the corners. Around one to two millimeters is a good range. PLA is stiff, which keeps letters straight. PETG bends a little more, which helps on a curved surface like a mug or a flowerpot.
When you paint, hold the stencil flat or tape it down. Use very little paint, and dab straight down rather than brushing across, so paint doesn't get pushed under the edges. With spray paint, a few light coats beat one heavy one.
Stencils aren't only for paint, either. They're great for dusting powdered sugar or cocoa on a cake. If yours will touch food, the food-safe video linked in the description covers what to check first.
Right, that's stencils. The support rib solves a completely different problem, and it's the cleverer of the two.

**[VISUAL]** Slice preview (Bambu Studio CLI) of the stencil: layer view at a top bridge, bridge lines crossing the gap. Card: "1–2 MM THICK · PLA = STIFF · PETG = BENDS". Pexels cutaways (credited): stencil taped down + sponge dabbing; light spray coats; powdered sugar through a cake stencil. Card: "FOOD-SAFE VIDEO: LINK IN DESCRIPTION". Transition card: SUPPORT RIB.

## WHY TILT A PART (5:35–6:25)

**[NARRATION]**
Some parts print better tilted. Take this hook. Lying flat, the curve hangs out in the air and needs supports. Standing up straight, the layers run the weak way across the bend. Tilt it over onto one edge, and nothing hangs out at more than about forty-five degrees, so it prints without supports, and the layers run along the hook instead of across it.
The catch is that it's now balancing on one thin edge. As it gets taller, the nozzle bumps it on every layer, and it starts to wobble. Sometimes it tips right over. A brim helps it stick to the bed, but a brim doesn't stop a tall part rocking.
You could let the slicer fill the space underneath with supports. That's a lot of filament, and it leaves marks on the face it holds. The support rib is a thin wall that does the same job with a fraction of the filament, and it barely touches the part.

**[VISUAL]** Hook flat: Layerling overhang view, red underside. Hook upright: arrows across the bend, "LAYERS RUN ACROSS = WEAK". Hook tilted on one edge: overhang view clears. Remotion animation: the tilted hook rocks as a nozzle passes, then tips. Slice preview comparison: tree supports filling under the hook vs a thin rib (filament grams on screen from the CLI slice, both versions).

## MAKING A RIB (6:25–7:25)

**[NARRATION]**
Select the tilted part, and pick Support rib from the Split and Shape group. Then click the lower face, the one leaning out over the bed, right where you want the rib to stand.
Layerling builds a thin triangle under it. The foot sits on the bed, the back stands upright, and the sloped side runs along your part, a tiny gap away. Under it all is a thin oval plate. That's on purpose. An oval has no corners, so there's nothing to curl up off the bed as it cools.
Then come the bridges. Every three millimeters, a single line of filament, one layer high, reaches from the rib across that gap and into the part. That's what stops the part from leaning the other way.
Before you click Create, set the nozzle, layer height and first layer to match your slicer. Layerling places every bridge on an exact layer, so the slicer prints each one as one clean line. If those numbers don't match, the bridges land between layers.

**[VISUAL]** Select hook → Split & Shape → Support rib; click the lower face; status: "FACE PICKED". Rib appears; orbit around it; labels: FOOT · UPRIGHT BACK · SLOPE · OVAL PLATE. Section view through the gap and a bridge, zoomed: "GAP 0.2 MM · BRIDGE 1 LAYER". Settings panel: Nozzle 0.4, Layer height 0.2, First layer 0.2 highlighted. Status: "RIB X MM HIGH WITH N BRIDGES" (actual numbers).

## THE OTHER SETTINGS (7:25–8:15)

**[NARRATION]**
Rib height starts halfway up the face. Taller holds better, but takes longer to snap off. Bridges every sets how far apart they are, rounded to whole layers.
Under More settings, the rib's thickness, the gap and the bridge width all follow your nozzle unless you change them. With a point four nozzle, that's a rib two lines thick, a gap of half a line, and bridges one line wide.
There's also a gap at the bridge ends. At zero, each bridge reaches right into the part. Set a small gap, and the bridges stop just short of it. The slicer then prints each one as its own little line, and the squash of that line is enough to grab the part. You get less of a mark when it breaks off.
Bundle with the part is on by default. The rib and the part move together, and they go to the slicer side by side.

**[VISUAL]** Rib height field changed, rib grows. Bridges every 3 → 2 mm, more bridges appear. More settings opened; thickness, gap, bridge width show "follows the nozzle" hint. Bridge gap 0 → 0.2: section zoom shows bridges stopping short. Move the bundled part: rib follows.

## WHEN IT SAYS NO (8:15–8:50)

**[NARRATION]**
The rib is picky about where it'll go, and the panel always tells you why. The face has to lean between fifteen and seventy-five degrees. Flatter than that, a rib can't stand under it. Steeper, and it doesn't need one. The face has to be flat, so on a rounded part, click the flat face just above the rounding. And the part has to sit on the bed, so drop it to the workplane first.
Layerling's print check can send you here too. When it flags a part that needs support, one of its fixes is a Support rib button.

**[VISUAL]** Click a too-flat face: message on screen. Click a too-steep face: message. Click a curved face: message. Part floating: "DROP IT ONTO THE WORKPLANE FIRST". Print check panel: "Support needed" finding with the Support rib button.

## PRINTING AND REMOVING THE RIB (8:50–9:40)

**[NARRATION]**
Export the part and the rib together and slice them as they are. Leave your slicer's automatic supports off for this one, because the rib is already doing that job, and extra supports would only fill the gap you wanted to keep.
In the slice preview, scroll through the layers and you'll see each bridge as one short line, jumping from the rib to the part. If you can't find them, check the layer height in the slicer matches the one you set in Layerling.
When it's done, let it cool, then break the bridges. Fingers usually do it. Flush cutters help on a stiff filament like PETG. The rib comes away in one piece, and the oval foot peels off the bed with it. Any tiny nubs left on the face clean up with a quick pass of a craft knife.
One more thing so you don't mix them up. Layerling also has a Rib shape in its library. That one stays on your part to stiffen a floor or a wall. The Support rib is the opposite. It's only there for the print, and it comes off.

**[VISUAL]** Export dialog with rib + part. Bambu Studio CLI slice preview: layer slider stepping through, a bridge line highlighted with an arrow, "ONE LINE · ONE LAYER". Card: "SLICER SUPPORTS: OFF". Animated: bridges snap, rib + foot lift away, craft knife pass over a nub. Shape library: Rib (straight / gusset) beside the Support rib result, labels "STAYS" vs "COMES OFF".

## THE PAYOFF (9:40–10:10)

**[NARRATION]**
So how does a rib that never touches your part hold it up? The slope stays a gap away the whole way up, so the face it supports doesn't get scarred like it would with full supports. All the holding is done by those little one-layer bridges, and they're thin enough to snap off with your fingers. You get a part that prints tilted and doesn't wobble, and a rib that peels away, leaving only tiny marks.
And for the stencil, any font, any word, and every letter keeps its middle.

**[VISUAL]** Slow orbit of hook + rib, the gap glowing. Animated: bridges snap, rib falls away, part stands clean. Split screen: BOOK stencil with bridges | hook with rib.

## OUTRO (10:10–10:35)

**[NARRATION]**
Next in the Split and Shape series, the Split tool itself, past the connectors. What word would you make into a stencil? Tell me in the comments. If this helped, give it a like, share it with someone who paints or bakes, and subscribe so you catch the rest of the series.

**[VISUAL]** Both results side by side. Card: NEXT: SPLIT, THE DEEP DIVE. End card. Credits card for the reference clips.

---

## CHAPTER LIST (estimated)
0:00 Intro
0:30 Where they are
1:05 Why letters fall out
1:55 Stencil bridges: first run
2:50 Width, count, height, position
3:50 Bridges are just boxes
4:30 Printing and using a stencil
5:35 Why tilt a part
6:25 Making a support rib
7:25 Rib settings
8:15 When it says no
8:50 Printing and removing the rib
9:40 How the rib holds without touching
10:10 Outro

## Title options
1. Letters That Don't Fall Out and Parts That Don't Tip Over (Layerling Stencil Bridges + Support Rib)
2. Fix Stencil Letters and Wobbly Tilted Prints in One Free Tool
3. The Two Smallest Layerling Tools That Save the Most Failed Prints

## Thumbnail text
"KEEP THE MIDDLE" (BOOK stencil, O centers held by bridges) · alt: "NO MORE FALLING O's"

## Tags
3d printing stencil, stencil bridges, support rib, layerling, free cad
