# Turn a Sketch Into a Christmas Cookie Cutter in Free Browser CAD (Layerling)

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling screen recording (fake cursor) + motion graphics + the baker's real clips
STATUS: fact-checked 2026-11-24 (Codex + Claude fact-checker + independent reviewer), fixes applied. Print check (final sketched cutter): 1 warning, thin walls only (cutting edge); no overhangs, floating parts or open mesh. v3 outline 2026-11-25 (round ornament, neck tapers 10 -> 5 mm). Bambu Studio estimate (P2S, 0.20 Standard, Generic PLA profile): 20 min 4 s, 9.33 g. Print file: print-files/tree-cutter-sketched.stl (64.5 x 95.5 x 15 mm; sketched outline 54.1 x 85.1). Print check re-run on v3: same result (thin walls only). Footage: footage/*.mp4 from layerling-recorder/cookie-long.mjs. Still to fill: [FILAMENT/NOZZLE ACTUALLY USED] in PRINT IT and the BAKE TEST chapter (from the baker's clips). Then re-time, re-check the new lines, voice.
Design: an original whimsical Christmas tree (wavy, leaning tiers, a top that flops over to one side with a round ornament), sketched in Layerling's sketch editor with Smooth Curve. Never name any film, TV or book character in narration, title, thumbnail, tags or description.
Files: print-files/tree_points.json (outline points), the sketched body and its cutter (re-export after recording: sketched outline about 54 x 85 mm). Cookie cutter defaults (cookieCutter.ts): wall 1.2, height 15, rim 4 beyond the wall, rim height 2, edge 0.4 (45° chamfer), fillets 1, mirrored, inner walls on, bridges. Re-slice the final cutter for the time and filament numbers.
Companion: food-safe filaments https://youtu.be/v0EuWurVl1U (stay consistent: PLA Pure or certified PETG, a stainless nozzle used only for food, natural color, purge, warm soapy water, no dishwasher, replace when worn).

## HOOK @0:00
**[NARRATION]**
This cookie started as a quick sketch of a crooked little Christmas tree, with its top flopped over and an ornament hanging off the tip. About twenty minutes of printing later, it was a cookie cutter. I designed it in a free CAD program that runs in your browser. You can do the same with a simple shape of your own.
**[VISUAL]** Baker's clip: the cutter pressed into dough, lifted, the tree cookie on the tray. Then the outline being sketched, then the printed cutter.

## PROMISE @0:20
**[NARRATION]**
In this video, we'll go from a sketch to a finished cutter in Layerling. First, what makes a shape easy to cut. Then sketching the outline and building the cutter with one tool, plus the settings worth knowing. After that, keeping it food friendly, printing it, and a real bake test. And there's one thing about the finished cutter that looks wrong at first, because it's backwards. By the end, you'll know why that's on purpose.
**[VISUAL]** Steps pop in: SKETCH · BUILD · PRINT · BAKE. The cutter seen from above, mirrored, with a question mark.

## DRAW A SHAPE THAT CUTS @0:43
**[NARRATION]**
Start with the shape, because the dough decides what works. Cookie dough is soft, and thin parts tear when you lift the cutter or move the cookie. So keep every part of the shape chunky. As a starting point, aim for details at least five millimeters wide, about a fifth of an inch, and test delicate parts with your dough.
Dough can pack into tight corners and narrow gaps, so round them a little in your outline. Rounded corners can help delicate shapes release cleanly.
My tree pushes those rules on purpose, so it's a good test. The top is a long, bendy neck that flops over to one side, with the ornament hanging off the end. The neck starts wide and tapers to about five millimeters where it meets the ornament. That's right at the limit, so it's the part to watch in the dough.
**[VISUAL]** Thin vs chunky shapes; a thin neck tearing in dough (illustration). Sharp vs rounded inside corners. The tree outline with its neck width marked in mm.

## SKETCH THE OUTLINE @1:30
**[NARRATION]**
Now sketch it in Layerling. Open the sketch editor, and the plate becomes a flat drawing board with a millimeter grid. That way you draw the outline at its real size.
I drew the whole tree with the Smooth Curve tool. Each click adds a point, and the curve bends smoothly through them, so the wavy edges of the tiers take only a few clicks each. It also rounds off the corners between the tiers, which suits the dough. The ornament on the tip is part of the same outline, a round bulge at the end of the neck.
Keep going until you click back on the first point, so the outline closes. Then click Finish sketch. You now have a flat tree shape the size of your cookie, and that's all the cookie cutter tool needs.
If a point lands in the wrong place, switch to Select and drag it. Prefer paper? Add a photo of your drawing as a reference image, and trace it in the same editor.
**[VISUAL]** Layerling sketch editor: grid; Smooth Curve clicks along the tiers and up the bent top round to the ornament; the outline closes; Finish sketch; a flat tree body. Quick cut of a point being dragged with Select. Small card: "ON PAPER? REFERENCE IMAGE + TRACE".

## OR BUILD IT FROM SHAPES @2:45
**[NARRATION]**
You don't have to sketch anything, though. The cookie cutter tool works on shapes you build in Layerling too. Put a few library shapes together, a star on top of a circle, say, or a heart with a little tab. Select them together, and the tool uses the outline they make where they stand on the workplane.
That's handy for clean geometric cutters, like a gingerbread house made from a box and a triangle. It also works with text. Type a name, pick a chunky font, and the letters' own curves become the outline. Letters that touch are joined into one cookie. Letters with space between them become separate cookies, so overlap them a little if you want one piece.
**[VISUAL]** A star and a circle selected together; a house from a box and a triangular roof; a chunky name in a rounded font, letters overlapping. Each one turned into a cutter.

## SIZE IT RIGHT @3:30
**[NARRATION]**
Check the size before you build anything. Select your shape and look at its width and length. Mine came out about fifty-four by eighty-five millimeters, roughly two by three and a third inches. If it's off, scale it with Keep proportions switched on, so the tree doesn't get squashed.
Think about how many cookies you want from one sheet of dough, too. A cutter twice as big each way gives you about a quarter as many cookies, because each one uses four times the dough. Somewhere between five and nine centimeters, about two to three and a half inches, is a comfortable everyday size. The finished cutter is a bit bigger than the outline, because the wall and the rim sit outside it. Mine is about sixty-four by ninety-six millimeters.
**[VISUAL]** Inspector: width and length of the sketched tree, Keep proportions on, scaling up and back. A sheet of dough with small vs big cutters tiled across it.

## ONE TOOL BUILDS THE CUTTER @4:20
**[NARRATION]**
Select the shape and click Cookie cutter. A panel opens. Click Build cookie cutter, and Layerling builds the whole thing. It replaces your shape, so make a copy first if you want to keep the flat version.
Notice the tree now leans the other way. Hold that thought, we'll come back to it.
The default wall is one point two millimeters thick and fifteen tall, a little over half an inch. Most rolled cookie dough is about six millimeters thick, that's a quarter of an inch, so fifteen clears it easily. At the top, the wall narrows to a cutting edge about point four millimeters wide, so it cuts through the dough instead of squashing it.
The rim reaches four millimeters past the wall and stands two millimeters tall. It gives your palm something flat to press on, and it gives the print a wide footprint on the bed.
There are also small slopes where the wall meets the rim, called fillets. They reinforce the wall at its base, helping thin sections resist snapping. You can change the wall, edge, height and rim later under Properties, but the defaults are a sensible place to start.
**[VISUAL]** Cookie cutter button, the panel, Build cookie cutter. The cutter appears, mirrored. Callouts: WALL 1.2 MM · HEIGHT 15 MM · CUTTING EDGE 0.4 MM · RIM 4 × 2 MM · FILLETS. Section view through the wall showing the taper to the edge.

## HOLES AND DETAILS @5:30
**[NARRATION]**
My tree is one simple outline, but plenty of shapes have holes in them. Think of a letter O, or a heart with a window cut out. Layerling gives every hole its own inner wall, so the hole gets cut out of the cookie too.
Those inner walls need something to hold them in place. Layerling's default is bridges, little bars on the rim side, the side you press, that join them to the outer wall. The other choice is a plate that covers the whole back. A plate is steadier and sticks to the print bed better, but you can't push the dough out from behind.
And if you'd rather mark a detail than cut it, use the setting called Inner walls lower by. The inner walls come out shorter, so they press a line into the dough instead of cutting all the way through. With a fifteen millimeter cutter and dough five millimeters thick, lowering them by three presses about two millimeters deep.
**[VISUAL]** A letter O cutter with an inner wall; Bridges vs Plate side by side; "Inner walls lower by: 3" with a cross-section showing a 2 mm press.

## ADJUST IT FOR YOUR DOUGH @6:30
**[NARRATION]**
The defaults suit rolled cookie dough, but you can tune the cutter for other jobs. If you roll your dough thicker, raise the height so the rim stays clear of the dough. Taller walls use more filament and take longer. They can also flex more, so check that the cutter still feels stiff.
Chilling soft dough and lightly flouring the cutter can help it release and hold its shape. They cost nothing, and they help thin shapes a lot.
**[VISUAL]** Height raised from 15 to 20 mm with the rim clear of thick dough. Tips card: CHILL THE DOUGH · LIGHTLY FLOUR THE CUTTER.

## KEEP IT FOOD FRIENDLY @7:00
**[NARRATION]**
Before you print anything, set your printer up for the kitchen. This cutter only touches dough briefly, but that alone doesn't make it food safe.
Choose a filament with food contact paperwork, and if it doesn't cover its colors, pick a natural one. Print it with a stainless steel nozzle, ideally one you only use for food, because common brass nozzles can contain a little lead. Push some fresh filament through first, so nothing from the last spool is left in the hot end.
Wash the cutter before and after use in warm soapy water, and keep it out of the dishwasher. PLA starts to soften around a hundred and forty Fahrenheit, that's about sixty Celsius. A soft brush gets dough out of the corners. When it gets scratched or cracked, print a fresh one. The cutting edge is thin, but it isn't knife sharp, so kids can help. Just check it for stringy bits first. I covered all of this in my food safe filaments video, and it's linked in the description.
**[VISUAL]** Checklist: FOOD-CONTACT FILAMENT · NATURAL COLOR · STAINLESS NOZZLE, FOOD ONLY · PURGE · WASH BEFORE + AFTER, WARM SOAPY WATER · NO DISHWASHER (PLA ≈ 140°F / 60°C) · SOFT BRUSH · REPLACE WHEN WORN. Card: FILAMENT PAPERWORK ≠ A CERTIFIED FINISHED PART. Food-safe filaments video card.

## TEST THE OUTLINE FIRST @8:00
**[NARRATION]**
If you're not sure about a shape, try a quick test print before the real one. Select the wall and set its height to about five millimeters. That prints in a fraction of the time. Lay it on a printout of your outline, facing the same way, and check the size. This checks the outline, not how the finished cutter releases dough, so set the height back to fifteen for the real print.
**[VISUAL]** Wall part selected, height 5 mm; a shallow test ring printing; the ring laid over a printed outline, labelled "SIZE CHECK ONLY"; height set back to 15.

## PRINT IT @8:30
**[NARRATION]**
Run Print check before you export. Mine flagged thin walls, which is expected, because the cutting edge is meant to be thin. Nothing else came up. Then export it and slice it.
Print it rim side down. The wall goes straight up from there, so it needs no supports. On my printer, Bambu Studio estimated about twenty minutes and just over nine grams of filament. I printed mine in Bambu's PLA Pure in baby blue. Its food-contact paperwork covers the pigments too, so the color is fine. The nozzle is the printer's stock 0.4 hardened steel one, and I keep it just for PLA Pure. That isn't the stainless steel nozzle I suggested in the food-safe video, so if you want the safest setup, go with stainless. A cookie cutter only touches dough for a few seconds, which is about as low risk as food prints get.
Use a normal profile, not a draft one, and check the top of the wall in the slicer preview. The cutting edge is only about one line of filament wide, so you want those last layers printing neatly.
**[VISUAL]** Print check panel (real result); export; slicer preview, rim down, time and filament labelled "Bambu Studio estimate"; zoom on the top layers of the wall. Real print footage: footage/P2S/video_2026-11-26_06-50-44.mp4 (P2S timelapse, 7.1 s, 1920x1080, baby blue cutter growing rim-first). STILL NEEDED: lifting it off the plate (the user will reprint and film it). COLOR CARD, shown on "baby blue ... the color is fine": five swatches with labels, Baby Blue highlighted: MILKY PINK · BABY BLUE · APRICOT · PURE WHITE · ABSOLUTE BLACK. Title "PLA PURE COLORS", footer "Pigments covered by its EU food-contact paperwork (Bambu Lab)". Swatches are plain round color chips with no Bambu images. Colors sampled from the user's screenshot of Bambu's store (footage/P2S/Screenshot 2026-11-27 124626.png): Milky Pink #F7CDD7, Baby Blue #A5DAE8, Apricot #FFB672, Pure White #FFFFFF (thin grey outline so it shows), Absolute Black #000000 (thin light outline on a dark background).

## THE BAKE TEST @9:15 (PLACEHOLDER: write only what the baker's clips show)
**[NARRATION]**
[Describe exactly what the clips show: rolling the dough, pressing the cutter, how cleanly it came out, how the floppy top and the ornament held up, how it looked after baking.]
**[VISUAL]** Baker's clips only.

## WHEN A CUTTER DOESN'T WORK @9:55
**[NARRATION]**
If your first cutter doesn't cut cleanly, there are a few things to check. If the edge looks ragged, check both the printed edge and the dough. If the cookie sticks, try chilling the dough and lightly flouring the cutter before changing the outline. Tight corners may need rounding. And if the cutter flexes, check the wall thickness, the print quality and any narrow sections before you redesign it. If the edge prints rough, fix the settings and print it again, rather than sanding it, because sanding leaves scratches that are hard to clean.
**[VISUAL]** Three check cards: RAGGED → CHECK EDGE AND DOUGH · STICKS → CHILL, LIGHTLY FLOUR, CHECK CORNERS · BENDS → CHECK WALL AND SHAPE. "Reprint, don't sand".

## WHY IT'S BACKWARDS @10:25
**[NARRATION]**
So, back to the question from the start. Look at the cutter from above, and the tree leans the wrong way. That's on purpose. You print the cutter rim side down, but you cut with it the other way up, rim on top under your hand. Flipping it over mirrors the shape. So Layerling mirrors the outline first, and the cookie comes out the way you sketched it. For a tree you'd hardly notice. For letters or a name, mirroring decides whether the cookie reads the right way. If you ever want the cutter to match your sketch exactly as it sits on the bed, you can switch mirroring off.
**[VISUAL]** Cutter from above (mirrored), flipped over, the cookie matching the sketch. A name cutter with and without mirroring, same viewpoint throughout.

## OUTRO @11:00
**[NARRATION]**
Sketch it chunky, build it with one tool, print it rim down, and wash it by hand. What shape would you turn into a cookie cutter? Tell me in the comments. If this helped, give it a like, share it with someone who bakes, and subscribe for more free design builds.
**[VISUAL]** The steps recap over the finished cookies; like, share, subscribe.
