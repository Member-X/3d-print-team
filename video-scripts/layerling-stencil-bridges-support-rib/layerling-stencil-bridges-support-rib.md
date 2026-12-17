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
Cut the word BOOK through a plate, print it, and the middles of both O's and the B drop straight out. (pause) A few clicks in Layerling put tiny bridges in, so every letter keeps its middle. And in the second half, a part leaning on one thin edge, the kind that tips over halfway through a print, gets a rib that holds it up.

**[VISUAL]** Cold open: BOOK plate in Layerling, orbit; the O and B centers drop out and fall off the plate (animated). Click Create: bridges appear, centers snap back. Cut to a stencil-painting cutaway (Pexels, credited). Then a tilted hook in Layerling tips over (animated), rewind, rib appears under it. Label "LAYERLING v1.202 · FREE BROWSER CAD".

## SETUP (0:30–1:05)

**[NARRATION]**
Both of these live in Layerling's Split and Shape group, the same one we used for molds last time. Layerling is free. It runs in your browser, or you can download it from layerling.com. We'll start with stencils, because lots of fonts have this problem. Then the support rib, for a problem slicers usually solve with full supports. And stick around for the end, where I'll show how a rib that stays a hair away from your part can still hold it steady.

**[VISUAL]** Ribbon, Split & Shape group highlighted, the two buttons ringed. Chapter strip: STENCIL BRIDGES → SUPPORT RIB. Small card: "MOLD & DIE VIDEO: LINK IN DESCRIPTION". Lower third: "FREE · BROWSER OR DOWNLOAD · LAYERLING.COM".

## WHY LETTERS FALL OUT (1:05–1:55)

**[NARRATION]**
When you cut a letter right through a plate, some letters leave a piece completely surrounded by the cut. The inside of an O. The two holes in a B. The little triangle in an A. Those pieces aren't attached to anything, so the moment you lift the stencil, they stay behind. People call them islands.
It's not only O and B. Think of R and D, a lowercase e, or the numbers 6 and 8. So a lot of the words you'd type have at least one.
Stencil fonts get around this by drawing gaps into the letters. That's the broken look you see on crates and signs. It works, but you're stuck with those fonts. Stencil bridges let you keep the font you like and add the gaps yourself.

**[VISUAL]** Top view of BOOK plate; islands flash orange one at a time. Letters R, D, e, 6, 8 pop up with their islands highlighted. Example of a stencil font word next to a normal font word.

## WHERE IT IS AND FIRST RUN (1:55–2:50)

**[NARRATION]**
To make the plate, I typed the word as text, made it a hole, and grouped it with a thin plate so the letters go right through. Now select the plate. Open Split and Shape and pick Stencil bridges. You can also right-click the plate, or press Control K and type it.
The panel says it's looking for parts that would fall out. Then it tells you how many it found, and how many bridges will hold them. For BOOK, that's four islands. Two in the B, and one in each O. With two bridges each, that's eight bridges. Click Create.
Layerling looks at the plate from above, the same way a cutter or a laser would see it. Anything sitting inside a hole gets bridges. It spreads them around each piece and turns them to keep them short. Short bridges print cleaner, and they hide better in the letter.
One thing it won't do is bridge text that doesn't go all the way through. Engraved text is still one solid piece from above, so nothing can fall out. If you try it on that, the panel tells you nothing needs holding, and to cut the text right through the plate.

**[VISUAL]** Type BOOK, make hole, group with plate (sped up). Select plate → ribbon → Stencil bridges; also show right-click menu and Ctrl+K search briefly. Panel status line on screen: "4 PARTS WOULD FALL OUT · 8 BRIDGES". Click Create; orbit close-up of the bridges in each O. Then an engraved-text plate: panel message on screen.

## THE SETTINGS (2:50–3:50)

**[NARRATION]**
There are four settings. Width is how wide each bridge is. It starts at one and a half millimeters. Thinner bridges hide better, but too thin and they snap when you peel the stencil off your work. With a normal point four nozzle, one and a half is a good place to start.
Bridges per part goes from one to four. One bridge leaves the island hanging off one side, so it can flap or bend. Two holds it from both sides, and that's the default for a reason.
Height is how thick each bridge is. It starts at the plate's full thickness. Lower it, and the last setting, Position, decides where the bridge sits: at the bottom, the middle, or the top of the plate.
Why bother? First, know which side goes down on your work. Lay the stencil bed side down, so top means up off the surface, and bottom means right against it. A bridge at full height blocks paint all the way down, so you get a clear gap in the letter. A raised bridge leaves a little space under it, and spray may reach in there and make that gap less obvious. It can blur the edge, too, so compare both on scrap first.
If a gap is too narrow for the width you set, the panel says how many parts it couldn't reach. Make the bridges narrower and try again.

**[VISUAL]** Width slider 1.5 → 0.8 → 3 on the O, close-up. Count 1 → 2 → 4. Height field: lower it; position switches bottom / middle / top with a section view through a bridge each time. Remotion side diagram: stencil bed side down on the work, TOP/BOTTOM labelled; full-height bridge vs raised bridge, "POSSIBLE" paint path under it. Card: "COMPARE ON SCRAP". Narrow-letter example: panel shows its unreachable-parts line (caption exactly what it says); width lowered, fixed.

## THEY'RE JUST BOXES (3:50–4:30)

**[NARRATION]**
Every bridge is a plain box, grouped with the plate. So if one lands somewhere you don't like, open the group and move it, delete it, or copy one and add your own. If you change the text, run Stencil bridges on the group again. It swaps out the bridges it made before and puts new ones in, so you don't end up with two sets.
And if your stencil is going to a laser or a vinyl cutter instead of a printer, Layerling's DXF and SVG export can add bridges for you there too.
Want a pattern instead of words? The Patties pattern plate in the shape library has a stencil mode, with dots, flowers, stars and more. You can even use a picture of your own, and Layerling fills in any holes inside it, so there's nothing to fall out in the first place.

**[VISUAL]** Open group, drag one bridge, delete one, duplicate one. Change BOOK to BOOKS, run again: panel line "THE 8 BRIDGES MADE BEFORE ARE REPLACED" (match actual count). Export menu, DXF/SVG bridges option highlighted. Shape library → Patties → Stencil mode, a pattern cut through a plate.

## PRINTING AND USING A STENCIL (4:30–5:35)

**[NARRATION]**
Print the stencil flat on the plate. Bridges at the bottom or at full height start right on the bed. Bridges in the middle or at the top span the opening in the letter. Those spans are short, so most slicers bridge them in the air with no supports, but check the preview on a big letter.
For a flat stencil, try about one millimeter thick and test the result. A thinner stencil hugs the surface better, so paint has less room to creep under. PLA is stiff, which keeps letters straight. PETG bends a little more, so for a curved surface like a flowerpot, go thinner and try PETG.
When you paint, hold the stencil flat or tape it down. Use very little paint, and dab straight down rather than brushing across, so paint doesn't get pushed under the edges. With spray paint, a few light coats beat one heavy one. Spray outside or somewhere well ventilated, and follow what the can says.
Stencils aren't only for paint, either. People use them to dust powdered sugar or cocoa on a cake. The sugar touches the stencil too, so check your filament and printer first. The food-safe video linked in the description covers what to look for.
OK, that's stencils. The support rib solves a completely different problem, and it's the smarter of the two.

**[VISUAL]** Slice preview (Bambu Studio CLI) of the stencil: layer view at a top bridge, bridge lines crossing the gap. Card: "FLAT STENCIL: TRY 1–2 MM · CURVED: THINNER". Card: "SPRAY: VENTILATE · FOLLOW THE CAN". Pexels cutaways (credited): stencil taped down + sponge dabbing; light spray coats; powdered sugar through a cake stencil. Card: "FOOD-SAFE VIDEO: LINK IN DESCRIPTION". Transition card: SUPPORT RIB.

## WHY TILT A PART (5:35–6:25)

**[NARRATION]**
Some parts print better tilted. Take this hook. In this position, part of it hangs out in the air, and Layerling's overhang view shows it in red. Tilt it over onto one edge, and the overhangs drop under about forty-five degrees, a common starting point for printing without supports. Your filament, cooling and the shape decide the real limit, so check it in your slicer.
The catch is that it's now standing on one thin edge. As it gets taller, it can start to wobble, especially if the nozzle catches it. Sometimes it tips right over. A brim helps a lot with sticking to the bed, and it's worth using here too. The rib adds bracing higher up, where a brim can't reach.
You could let the slicer fill the space underneath with supports. That works, but it uses more filament and can leave marks on the face it holds. The support rib is one thin wall, and only tiny bridges touch the part.

**[VISUAL]** Hook in its first position: Layerling overhang view, red areas. Hook tilted on one edge: red clears; angle drawn from vertical, "~45° = STARTING POINT". Remotion illustration (labelled): the tilted hook wobbles, then tips. Brim shown at the foot. Slice preview comparison: tree supports vs the rib, grams labelled "SLICER ESTIMATE", same settings, rib foot + bridges included.

## MAKING A RIB (6:25–7:25)

**[NARRATION]**
Select the tilted part, and pick Support rib from the Split and Shape group. Then click the lower face, the one leaning out over the bed, right where you want the rib to stand.
Layerling builds a thin triangle under it. The foot sits on the bed, the back stands upright, and the sloped side runs along your part, a tiny gap away. Under it all is a thin oval plate. That gives the thin rib more grip on the bed, and with no sharp corners, it's less likely to lift. Good bed adhesion still matters.
Then come the bridges. Every three millimeters, a strip one layer high and about one nozzle wide reaches from the rib across that gap and into the part. If the part leans toward the rib, the slope catches it. If it starts to tip away, the bridges hold it back.
Before you click Create, set the nozzle, layer height and first layer to match your slicer. Layerling places every bridge on an exact layer. Use a fixed layer height in the slicer, not adaptive layers, and don't scale the part afterwards, or the bridges can end up off their layers or go missing.

**[VISUAL]** Select hook → Split & Shape → Support rib; click the lower face; status: "FACE PICKED". Rib appears; orbit around it; labels: FOOT · UPRIGHT BACK · SLOPE · OVAL PLATE. Section view through the gap and a bridge, zoomed: "GAP 0.2 MM · BRIDGE 1 LAYER". Remotion arrows: lean toward rib → slope catches; tip away → bridges hold. Card: "FIXED LAYER HEIGHT · DON'T SCALE AFTER". Settings panel: Nozzle 0.4, Layer height 0.2, First layer 0.2 highlighted. Status: "RIB X MM HIGH WITH N BRIDGES" (actual numbers).

## THE OTHER SETTINGS (7:25–8:15)

**[NARRATION]**
Rib height starts halfway up the face. A taller rib braces higher up, but adds more bridges to break off later. Bridges every sets how far apart they are, rounded to whole layers.
Under More settings, the rib's thickness, the gap and the bridge width all follow your nozzle unless you change them. With a point four nozzle, that's a rib point eight millimeters thick, a gap of point two, and bridges point four wide.
There's also a gap at the bridge ends. At zero, each bridge reaches right into the part. Set a small gap, and the bridges stop just short of it. The idea is that the slicer prints each one as its own little line, and the squash of that line grabs the part, with less of a mark when it breaks off. If you use it, widen Gap to the part too, or the panel will tell you the bridges would end inside the rib.
Bundle with the part is on by default. The rib and the part move together, and they go to the slicer side by side.

**[VISUAL]** Rib height field changed, rib grows. Bridges every 3 → 2 mm, more bridges appear. More settings opened; thickness, gap, bridge width show "follows the nozzle" hint. Gap to the part 0.2 → 0.3, then bridge gap 0 → 0.2 (also show the error first at 0.2/0.2): section zoom shows bridges stopping short, each gap drawn in its own direction. Move the bundled part: rib follows.

## WHEN IT SAYS NO (8:15–8:50)

**[NARRATION]**
The rib is picky about where it'll go, and the panel tells you what's wrong. The face has to lean between fifteen and seventy-five degrees, measured from the bed. That's the tool's allowed range, not a promise the part will be stable. The face has to be flat, so on a rounded part, click the flat face just above the rounding. It has to reach the bed, or stop within three millimeters of it at a rounded edge. And the part has to sit on the bed, so drop it to the workplane first.
Layerling's Print analysis can send you here too. When it finds an area without support, one of the fixes it offers is a Support rib button.

**[VISUAL]** Click a too-flat face: message on screen. Click a too-steep face: message. Click a curved face: message. Part floating: "DROP IT ONTO THE WORKPLANE FIRST". Print analysis panel: "Area without support" finding with its Support rib button. Label "3 MM" at a rounded bottom edge.

## PRINTING AND REMOVING THE RIB (8:50–9:40)

**[NARRATION]**
Export the part and the rib together and slice them as they are. If the rest of the model prints fine without supports, leave automatic supports off, so they don't fill the gap you wanted to keep. If other spots still need support, paint supports on just those.
In the slice preview, scroll through the layers and look for each bridge, a short path jumping from the rib to the part. If one's missing, check both layer heights, your line width, and any setting that drops thin details.
When it's done, let it cool, then remove the rib. Thin bridges in PLA often snap with your fingers. A tougher filament like PETG bends instead, so use flush cutters. The oval foot comes off the bed with the rib. For any nubs left on the face, hold the part steady and trim carefully, with your fingers clear of the blade.
One more thing so you don't mix them up. Layerling also has a Rib shape in its library. That one stays on your part to stiffen a floor or a wall. The Support rib is the opposite. It's only there for the print, and it comes off.

**[VISUAL]** Export dialog with rib + part. Bambu Studio CLI layer images stepping up, a bridge path highlighted with an arrow (caption only what the slice shows). Card: "CHECK ALL OVERHANGS FIRST". Illustration (labelled): bridges snap, rib + foot lift away; nub trimmed with the blade moving away from the holding hand, part on a mat. Shape library: Rib (straight / gusset) beside the Support rib result, labels "STAYS" vs "COMES OFF".

## THE PAYOFF (9:40–10:10)

**[NARRATION]**
So how does a rib that stays a hair away from your part still hold it? The slope stays a gap away the whole way up, so it never prints onto that face. If the part leans toward it, the slope catches it after a fraction of a millimeter. If it tips away, the little one-layer bridges hold it back, and they're the only bits that touch. The aim is a tilted part that stays steady, with small marks where the bridges were.
And for the stencil, keep the font you like, add bridges, and check that every loose middle is held.

**[VISUAL]** Slow orbit of hook + rib, the gap glowing; then the two arrows again (lean in → slope, tip away → bridges). Split screen: BOOK stencil with bridges | hook with rib.

## OUTRO (10:10–10:35)

**[NARRATION]**
Next in the Split and Shape series, a deeper look at the Split tool itself. What word would you make into a stencil? Tell me in the comments. If this helped, give it a like, share it with someone who paints or bakes, and subscribe so you catch the rest of the series.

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
