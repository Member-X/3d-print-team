# One Tool, Four Jobs: The Layerling Split Tool, Start to Finish (Free CAD Tutorial)

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling screen recording (Playwright recorder + Remotion), NO music
Split & Shape series #3 (after Mold & die H6EKNQhp7VM and Stencil bridges + Support rib rlblzAL7np8).
Layerling labels from apps/web/src/lib/messages.en.ts and docs/guide/en/05-solids-and-holes.md + 03-shapes.md (origin/main a1f458818, 2026-12-19). Run update-layerling.ps1 before recording and name the version shown in the description.
Companions (link in description): joining parts (dowels, dovetail, lip, magnets, split bolt) https://youtu.be/SdRmMU7Nkbg, every lid (fit test) https://youtu.be/CsmECflPWLI.
Demo parts (build with the MCP first, then record; VERIFY each number on screen):
- Pen holder: Cylinder 80 x 80 x 120, Hollow 2.4 (open top). Split in two, Z, rotate 30° about Y, keep the lower part.
- Box to lid: Box 120 x 80 x 60, Hollow 2 (closed, all sides). Pick face on the top, From face -15. Two parts: box + 15 mm lid.
- WELCOME sign: Box 600 x 120 x 12 + raised text WELCOME 2 mm, joined. Pieces 3 along X, Connectors Teeth, Triangle, Tooth depth 8 (VERIFY it reads well), count 0.
- Birthday "2": text "2", bold font, about 400 tall x 280 wide x 30 thick, lying flat. Design printer = 256 x 256 x 256 (P2S), Fit printer, Margin to the edge default, Connectors Dowels 5 mm. Expect 2 x 2 x 1 = 4 pieces: VERIFY the plan line and say what it really shows.
- Stretch: a box with 3 compartments and rounded corners, exported as STL and imported (stands in for a download). Plane through the middle compartment, Longer by 40. Then a round handle with a knurl/rib texture: Fill with Pattern, Longer by 30. Replace only shown briefly, VERIFY it works on the same handle.
- Name tag: one body (tag 80 x 30 x 4 with raised letters joined in), letters' tops painted white with Paint > Fill. By colour, Depth 0. Expect 2 pieces.
Owner rules: no filament-as-pins (don't show Filament as dowels), no child-safety lines, °F first, labels below, footage ≤ 1.1x.

## HOOK @0:00
[NARRATION]
Most people use the Split tool for one thing: cutting a model in half. (pause)
But in Layerling, a free CAD program that runs in your browser, the same button has four jobs. (pause)
It cuts a part in two, at any angle. It makes a part longer, without stretching the parts that should stay the same. (pause)
It chops a model that's too big for your printer into pieces that fit. And it splits a painted model into one piece per color, so you can print it on a printer with one nozzle and one spool. (pause)
I'll show you all four, with real projects, and the settings that make each one work.
[VISUAL] Fast montage of the four results: angled pen holder, giant "2" in four pieces on a 256 plate, box stretched longer with a dashed outline, name tag splitting into blue + white. Labels pop in below each: SPLIT IN TWO · FIT PRINTER · STRETCH · BY COLOUR.

## WHERE IT LIVES @0:30
[NARRATION]
Split is in the toolbar, under Split and shape. Select one or more parts, click it, and a see-through plane shows where the cut will go. A white line marks where that plane meets the part. (pause)
Nothing changes until you click Split model, so you can move the plane around as much as you like. (pause)
At the top of the panel there's a Mode row with the four jobs: Split in two, Stretch, Fit printer, and By colour. (pause)
Everything I show today is in that one panel. The connectors, like dowels, dovetails and magnets, I covered in my joining parts video, linked in the description. Today I'll only show one new one, the teeth.
[VISUAL] Toolbar: Split & shape group, Split highlighted. Panel opens, translucent plane + white cut line on the part. Mode row highlighted, each button lit in turn: Split in two · Stretch · Fit printer · By colour. Small end card of the joining parts video.

## SPLIT IN TWO: THE ANGLED PEN HOLDER @1:15
[NARRATION]
Let's start simple. This is a cylinder, eighty across and a hundred and twenty tall, hollowed with an open top. I want a pen holder with a slanted rim. (pause)
Plane orientation has three choices. X cuts between left and right, Y between front and back, and Z makes a level cut, top from bottom. I pick Z. (pause)
The plane starts in the middle. You can drag the slider, type a number, or grab the arrow on the plane and pull it. The arrow keys nudge it too. (pause)
Now the fun part. Under the position there are two rotation sliders. I turn the plane thirty degrees, and the cut runs at a slant. (pause)
If the part hides the cut line, press T for See-through. It only changes the view, not the model. (pause)
Split model, or press Enter. Each part the plane crosses becomes two closed parts, named with a plus and a minus for their side. I delete the top, and there's my pen holder. (pause)
One tip for printing a cut part: lay it on its cut face with Lay flat on face. Here, though, the flat bottom is already on the plate, so it stays as it is.
[VISUAL] Cylinder 80 x 120, hollow, open top. Split panel: Plane orientation X / Y / Z, Z picked, labels below: LEFT-RIGHT · FRONT-BACK · LEVEL. Position: slider, typed value, arrow dragged (distance label beside the pointer). Rotation slider to 30°, plane tilts. Press T: See-through on (key cap "T"). Split model. Names in the list: "(Z+)" and "(Z-)". Top deleted, finished pen holder turns. Lay flat on face button shown, card: "CUT PARTS: LAY FLAT ON THE CUT FACE".

## PICK FACE: A LID FROM ANY BOX @2:40
[NARRATION]
That's the first job done. If this is useful so far, give the video a like. It really helps the channel grow, and it means a lot to us. (pause)
[VISUAL] Finished pen holder, slow turn. Small pill: "👍 LIKE IF THIS HELPS".

[NARRATION]
Next, a trick I use a lot. This box is hollow and closed on every side. I want to cut a lid off the top, exactly fifteen millimeters deep. (pause)
Click Pick face, then click the top of the box. A blue plane under the pointer shows which face it will take. The plane jumps onto that face, turned to match. (pause)
Now a new field shows up, called From face. It's how far the plane sits from the face you picked. I type minus fifteen, and the plane drops fifteen millimeters below the top. No sums needed. (pause)
Split model, and the box has a fifteen millimeter lid. (pause)
Pick face works on a sloped face too, so you can cut parallel to a slant without working out any angles. And if you've moved the workplane onto a face, an Align to workplane row lets you cut right there.
[VISUAL] Closed hollow box 120 x 80 x 60. Pick face clicked, blue plane under the pointer, click the top face, plane snaps to it. From face field appears at 0, type -15, plane moves down (card: "-15 = 15 mm BELOW THE FACE"). Split model, lid lifts up. Quick cut: Pick face on a sloped face of a Roof shape, plane lies on the slope. Align to workplane row: Parallel · Across X · Across Y.

## PIECES AND TEETH: THE LONG SIGN @4:05
[NARRATION]
This sign is six hundred millimeters long. That's too long for most print beds, so it needs more than one cut. (pause)
In the panel, there's a field called Pieces. I set it to three, and three pieces show up, each two hundred long. The planes are spaced evenly, so the pieces have the same length. That's length, not weight, so a part that's thicker at one end won't give you equal amounts of filament. (pause)
You can go up to ten pieces at once, and one Undo puts the whole thing back. The pieces are numbered along the cut, one of three, two of three, and three of three, so you know the order when you put them together. (pause)
For the seams, I'll use the new connector, Teeth. It turns each seam into a row of interlocking teeth that runs straight through the plate. The pieces mesh together and print flat, with no supports. (pause)
Tooth shape gives you Triangle, a sawtooth, or Square, for finger joints. I pick Triangle. Tooth depth sets how far the teeth reach across the seam, half into each side. A white wave on the plane shows where they'll be. (pause)
Add a little glue along each seam when you put the sign together. (pause)
With plugs, a lip or a dovetail, the part that sticks out always goes on the half behind the plane's arrow, and the hole or groove goes in the other half. Swap sides turns the plane round, so the two halves trade jobs without moving the cut. (pause)
One more thing for the other connectors. With dowels, plugs, magnets or a dovetail, Place by hand lets you click on the plane to put each one exactly where you want, like on the thick part of a model.
[VISUAL] WELCOME sign 600 x 120 x 12 on the workplane, both ends past the 256 plate outline (red). Pieces = 3, three planes evenly spaced, card: "3 PIECES x 200 mm". Card: "SAME LENGTH, NOT SAME WEIGHT". Card: "UP TO 10 · ONE UNDO". Connectors: Teeth. Tooth shape: Triangle (sawtooth) / Square (finger joint). Tooth depth field. White wave ribbon on the planes. Split model, the three pieces pulled apart and slid back together, top view of the zigzag seam. Quick cut: Connectors Dowels, Place by hand, orange crosses clicked onto a plane.

## FIT PRINTER: THE GIANT BIRTHDAY NUMBER @5:35
[NARRATION]
Cutting into even pieces is fine for a long, flat part. But what about something that's too big in two directions? (pause)
This is a birthday number two, about four hundred tall and two hundred and eighty wide. It's way too big for a two hundred and fifty-six millimeter plate. (pause)
Switch the mode to Fit printer. It takes the plate size from the printer chosen in the design's settings, and works out the fewest pieces that fit, in X, Y and Z at the same time. (pause)
Before you cut, the panel shows the plan. Here, that's two by two, so four pieces, plus the largest piece size. Each piece keeps a small margin from the edge of the plate. If there's no printer in the settings, it uses the workplane instead, with no height limit, and you can type your own plate size for this one cut. (pause)
On a square plate, it also tries the part turned ninety degrees. If that needs fewer pieces, it says so and tells you to lay them on the plate turned. (pause)
I add dowels to line the pieces up. A peg or a tongue that sticks out of a piece counts toward its size, so the piece that carries it still fits. And the connectors stay clear of the other cuts, so none gets cut in half. (pause)
Split model, and the status bar checks every piece again and tells you if they all fit. (pause)
One limit to know. A dovetail, a lip or teeth only work when the part is cut in one direction. For a grid like this, use dowels, plugs or magnets.
[VISUAL] Big "2" lying flat, 256 plate outline under it, much smaller. Mode: Fit printer. Plate width / Plate depth / Build height fields filled from the printer, Margin to the edge. Plan line highlighted ("2 × 2 × 1 = 4 pieces, each at most ..."): read the REAL line on screen. Grid of planes on the "2". Connectors: Dowels. Split model. Status bar message zoomed. Four pieces each dropped onto its own 256 plate. Card: "GRID CUTS: DOWELS · PLUGS · MAGNETS".

## STRETCH: MAKE A DOWNLOAD LONGER @7:05
[NARRATION]
Now the second job, and it's one of my favorites. Say you downloaded a box as an STL, with no CAD file, and the middle compartment is a bit too short. (pause)
Switch to Stretch. Put the plane through the part that can grow, here the middle compartment, and type the extra length in Longer by. I type forty. (pause)
A dashed outline shows where the far end will land, and a moment later the stretched box appears see-through over the old one. (pause)
Click Stretch. The straight walls and the floor get longer, and the other compartments, the rounded corners and the holes keep their size. A minus number does the opposite and makes the part shorter. And Flip direction turns the arrow round, so the box grows the other way, to the left instead of the right. (pause)
Keep the plane where the walls run straight. On a curve, the cut gets drawn out straight, and the shape changes. (pause)
For a pattern, like ribs or knurling on a handle, there's Fill with. Cut just draws the plane's cut out, which would turn the pattern into long stripes. Pattern repeats it instead, so the ribs stay ribs. Put the plane inside the pattern, with a couple of repeats behind it. (pause)
And Replace does the opposite. It wipes a texture off over the length you set, so a plain ring comes back, without moving anything.
[VISUAL] Imported STL box, 3 compartments, rounded corners, label "STL, NO CAD FILE". Mode: Stretch. Plane through the middle compartment. Longer by 40, dashed outline, then see-through preview. Stretch clicked; side by side before/after with dimension labels: the middle compartment +40, the others unchanged. Card: "MINUS = SHORTER". Curved part: plane on the curve (red X), on the straight run (green check). Handle with ribs: Fill with Cut (preview: stripes, red X), Pattern (ribs repeat, green check). Replace on the same handle, texture wiped over the set length.

## BY COLOUR: A TWO-COLOR NAME TAG @8:40
[NARRATION]
The last job is for anyone without a multi-color printer. (pause)
This name tag is one body. I used Paint, from the Surface group, with Fill, and clicked the top of each letter to paint it white. (pause)
Now Split, mode By colour. The panel lists the colors it found. The color with the most area stays as the main part, and every other color gets cut out of it. (pause)
Each color goes in as deep as its size suggests. Thin lettering goes a millimeter or two, and a big painted area goes deeper. Leave Depth at zero for that, or set your own limit. (pause)
Split model, and the white letters come out as their own pieces, sitting in pockets in the tag. Print the tag in blue, the letters in white, and glue them in. Each letter fits its own pocket, so they find their place by their shape. (pause)
If a piece is still too big for your plate, tick the box underneath, and it goes on through Fit printer, too.
[VISUAL] Name tag, one body. Paint panel, Paint with: Fill, click each letter top, white. Split > By colour: list "Colours found: 2" with swatches. Depth (0 = automatic). Split model; white letters lift out of their pockets, tag below. Print layout: blue tag, white letters on the plate. Checkbox "Then cut pieces too large for the printer to fit" highlighted.

## BEFORE YOU PRINT @9:40
[NARRATION]
A few quick things before you print. (pause)
Lay every cut piece on its cut face, so the seam prints flat and clean. (pause)
For pegs, dowels and teeth, the clearance starts at point two millimeters. If you've printed the fit test from my every-lid video, the panel starts from your printer's own number. (pause)
And print one seam first, before the whole model. It's a small print, and it can save you a big one.
[VISUAL] Pieces flipped onto cut faces with Lay flat on face. Clearance per side field: 0.2. End card of the every-lid video (fit test). One small test seam printed. Card: "TEST ONE SEAM FIRST".

## OUTRO @10:10
[NARRATION]
So that's the Split tool, with all four jobs. Split in two, at any angle or from a face. Stretch, to make a part longer without stretching the rest. (pause)
Fit printer, for models that are too big. And By colour, for multi-color prints on a single nozzle. (pause)
Which one will you try first? Tell me in the comments. (pause)
If this helped, give it a like, share it with someone who prints big projects, and subscribe for more free CAD tutorials. (pause)
See you in the next one.
[VISUAL] Four results side by side: pen holder, box + lid, "2" in four pieces, stretched box, name tag. Labels below each. End screen.

## Titles
- One Tool, Four Jobs: The Layerling Split Tool, Start to Finish (Free CAD Tutorial)
- Too Big for Your Printer? Split, Stretch and Fit It in Free CAD
- The Split Tool Does Way More Than Cut in Half

Thumbnail text: SPLIT IT 4 WAYS
Tags: layerling, split tool, cut model to fit printer, stretch stl, free cad tutorial
