# The 7 Bambu Studio Settings Worth Changing

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: motion

Pictures: real Bambu Studio CLI slices (before/after for each setting) + settings-panel close-ups. Every picture of a PRINTED result (finish, fit, texture) is either a real print or labelled "Illustration". Time numbers are labelled "Slicer estimate". On-screen caption for panel shots: Bambu Studio version, printer, 0.4 mm nozzle, 0.20mm Standard preset actually used. Defaults quoted are from Bambu Studio's own system profiles (0.20mm Standard, 0.4 nozzle).

## HOOK (0:00)
[NARRATION]
It's easy to stick with the default settings. And honestly, they're a good starting point. But there are a handful of settings, a click or two away, that fix things the defaults can't. Like a seam that runs down the front of your print, a rough flat top, or a bolt that won't go through its hole.
[VISUAL] Three quick before/after splits (Illustration): visible seam line vs hidden, rough top vs ironed top, bolt stuck vs bolt sliding in.

## SETUP (0:20)
[NARRATION]
In this video, we'll go through seven settings in Bambu Studio that are worth knowing. For each one you'll see what it does, where to find it, and when to leave it alone. I'll show the sliced toolpaths for each setting. They show what the printer is told to do, but the real finish and fit still need a printed test. These settings are in OrcaSlicer too, often under the same names, and PrusaSlicer has most of them.
Quick tip before we start. Several of these settings only show up in Advanced mode, so flip the Advanced switch at the top of the print settings panel first. Otherwise you'll go looking for them and they won't be there, unless you've turned on Develop mode in the preferences, which shows everything and greys that switch out. Defaults can also change a little between printers and presets.
One more thing. In the same section as number five, there's a setting that's already active on most Bambu printers, and it helps with a problem you might not even know you had. By the end, you'll know what it is.
[VISUAL] Title card "7 SETTINGS". Bambu Studio logo, then Orca and Prusa icons. The Advanced switch being flipped on. A number field hidden under a question mark.

## 1. SEAM POSITION (1:00)
[NARRATION]
Every wall loop has to start and stop somewhere. Where it starts, there's a tiny bump or gap, and when those line up layer after layer, you get a seam: a thin line running up the side of the print.
You'll find it under Quality, then Seam. The default is Aligned, which tries to stack the seam in one tidy line, often in a corner. Back favors the back of the build plate, so turn your model to suit. It's great for anything with an obvious front, like a figure or a sign. Nearest still looks for a corner to hide the seam in, but if there isn't one, it puts the seam wherever the nozzle is closest, which saves travel. And Random scatters it all over, so there's no single line. The catch is that you get small bumps all over the surface instead.
Newer versions of Bambu Studio also have a scarf seam, and it's usually off. Instead of starting the loop at full height, it ramps the start in and overlaps the end, a bit like a scarf joint in woodwork. Normally it's set for each filament, in the filament settings. To switch it on for one print, go to the same Seam section, tick Override filament scarf seam setting, then set Scarf seam type to Contour. On smooth, curved walls, it can make the seam much harder to see. It won't make it vanish on every print, so try it on a round box first.
And if you want full control, Bambu Studio lets you paint the seam. Pick the seam painting tool, brush a line onto the model where you want the seam, like an inside corner or the back edge, and the slicer puts it there.
[VISUAL] Slice preview: a cylinder with seam dots stacked in a line (Aligned), then on the back with "BACK OF PLATE" marked (Back), then scattered (Random). Close-up of a seam line (Illustration). Scarf seam diagram: a ramped start overlapping the end. Panel close-ups: Quality > Seam, the override tick box, Scarf seam type. Seam painting brush on a model.

## 2. IRONING (2:15)
[NARRATION]
Next up, ironing. A flat top surface is made of lines laid side by side, and you can see and feel every one of them. Ironing sends the hot nozzle back over the top layer, very slowly, while it pushes out just a little filament. On most Bambu printers, that's set to ten percent flow. A few, like the P3C, use a bit more. That fills the tiny valleys between the lines and smooths the surface out.
It's under Quality, then Ironing, and it's off by default. Topmost surface irons the highest top of each object. Top surfaces irons every flat area that faces up. On a sign, a coaster or the lid of a box, the difference can be really obvious.
There are two catches. It adds time, because the nozzle has to cover the whole top again at a slow speed. And it works best on flat tops that sit level with the plate. On a curved or sloped top, it can touch the tiny steps between layers, but it can't smooth out the curve, so it mostly adds time. It does nothing for the sides of the print either. On some printers, long ironing passes can also lead to a clog, so if that happens, turn it back off for big tops.
Ironing also can't rescue a bad top layer. If the top already has gaps or pillowing, sort that first. That's actually our next setting.
[VISUAL] Slice preview: a flat-topped box, the ironing pass drawn as tight lines over the top layer. Before/after close-up of a top surface (real print or Illustration). Print time label growing (Slicer estimate). Panel close-up: Quality > Ironing.

## 3. TOP SHELL LAYERS (3:20)
[NARRATION]
This one fixes a problem lots of people blame on their printer. You print a box with low infill, and the top comes out with little bumps and gaps, almost like a quilt. That's called pillowing. The first top layers have to bridge across the gaps in the infill below. They can sag, curl or leave holes before the later layers cover them.
The fix is often just more top layers. It's under Strength, in the top and bottom shell section. Bambu's zero point two millimeter standard profile uses five top layers, or one millimeter, whichever is thicker. If you see pillowing, try six or seven. Each extra layer gets one more chance to cover the one before it. Raising the infill a little can help as well, because the gaps under the top get smaller. And check your cooling, because those first bridging lines need air to set.
If your tops already look clean, leave it alone. Extra top layers cost filament and time.
If you saw my walls versus infill video, you'll know top layers matter for strength as well. It's linked in the description.
[VISUAL] Slice preview at 10% infill: top layer lines spanning big infill gaps, then the stack of top layers. Diagram of bridging lines sagging and curling (Illustration). Counter: 5 → 7 top layers. Panel close-up: Strength > Top/bottom shells.

## 4. WALL GENERATOR (4:25)
[NARRATION]
So far that's seams, ironing and top layers. Next, we'll look at thin details, fit, texture, and printing several parts at once.
Number four is the wall generator. It's under Quality, and Bambu Studio's default is Classic. Classic uses fixed line widths for the outer and inner walls. That works well on most parts. But on thin features, like small lettering, a thin rib or a sharp point, those fixed lines don't fit neatly, and the slicer leaves gaps or tiny filler lines.
Arachne can change the width of each line to fit the space. Where a wall gets thin, the lines get thinner. Where it gets wide, they get wider. So thin details come out more solid and more complete. It's especially good for text and small, detailed parts. You can see it for yourself in the preview. Switch the view to line width, and Arachne's walls show up in different colors where the width changes.
It isn't better for everything. Some people find Classic gives more even outer walls on simple boxy parts. So a good rule is Classic for plain shapes, and Arachne when the preview shows gaps or missing bits in thin areas.
[VISUAL] Slice preview side by side, same settings otherwise: thin lettering in Classic (gaps, missing strokes) vs Arachne (solid, varying line widths shown in color). Panel close-up: Quality > Wall generator.

## 5. X-Y HOLE COMPENSATION (5:30)
[NARRATION]
Have you ever printed something with a hole for a bolt, and the bolt wouldn't go in? Holes in printed parts often come out a little smaller than designed. Part of the reason is the file itself. An STL file can't store a perfect circle, so a round hole is made of lots of short straight edges, and those edges sit just inside the real circle. Add a little shrinking as the filament cools, and a bolt that should slide in gets stuck.
Bambu Studio has a setting for exactly this: X-Y hole compensation. It's under Quality, in the Precision section, and it's set to zero by default. A positive number pushes the edge of each hole outward. It works on every side, so the hole gets about twice that much wider. Try zero point zero five millimeters first. That adds about zero point one to the width of a round hole. Then print a small test piece with your bolt or pin, and adjust from there.
One catch. It works on holes that run up through the layers, like one pointing straight up as the part sits on the plate. A hole lying on its side usually won't change, so don't think the setting is broken.
Right next to it is X-Y contour compensation. It does the same job for the outside of the part. Use it carefully, because it changes the size of the whole outside, so a part that fits into something else can end up too big or too small.
And if you design your own parts, the better fix is to add the gap in the model. My lid video shows how much gap to leave for a lid that fits, and it's linked in the description.
[VISUAL] Slice preview: a plate with vertical holes, the hole outline growing as the value goes from 0 to 0.05 mm (label: "setting +0.05 mm · hole about +0.1 mm wider", Not to scale). A sideways hole with "no change". A bolt stuck, then sliding in. Panel close-up: Quality > Precision, X-Y hole compensation highlighted.

## 6. FUZZY SKIN (6:45)
[NARRATION]
Number six is just fun. Fuzzy skin makes the nozzle wobble in and out as it prints the outer wall, so the surface comes out rough, a bit like felt or a stone texture. It hides layer lines really well, and it gives things like handles, pots and phone stands a grippy feel.
It's under Others, and it's off by default. You can choose Contour, which only does the outside, or Contour and hole, or All walls. Thickness sets how far the nozzle moves in and out. The default is zero point three millimeters. Point distance sets how far apart the bumps are.
Keep it off any surface that has to fit something else. A fuzzy outer wall is bumpier, so a lid or a peg that fitted before can stop fitting. And it only changes the walls, so flat tops and bottoms keep their normal finish.
[VISUAL] Slice preview: outer wall toolpath turning into a jagged zigzag. Before/after of a pot, smooth vs fuzzy (real print or Illustration). A lid that won't fit on a fuzzy box (Illustration, red X). Panel close-up: Others > Fuzzy skin.

## 7. PRINT SEQUENCE (7:40)
[NARRATION]
Last up, a handy option for printing several parts. When you print several parts on one plate, Bambu Studio's default is By layer. It prints layer one of every part, then layer two of every part, and so on. That's fine, but the nozzle travels between parts on every layer, which can leave strings. And if one part fails, the mess can knock the others over. Picture four small figures on one plate, with a string between every one of them.
Switch Print sequence to By object, under Others, and it prints one whole part, then moves on to the next. There's less travel between parts, and one failure doesn't have to ruin the whole plate.
There's a limit, though. The whole toolhead, and the parts of the printer around it, have to move past the parts that are already finished. So the parts need space between them, and only the last one can be really tall. How tall depends on your printer. Pick the right printer in Bambu Studio, spread the parts out, and fix every clearance warning it shows you before you print.
[VISUAL] Slice preview: four small parts, layer-by-layer animation vs one-part-at-a-time. Clearance diagram showing the toolhead body and gantry (Illustration). Real clearance warning captured from Bambu Studio. Panel close-up: Others > Print sequence.

## THE ONE ALREADY ON (8:40)
[NARRATION]
So what about the setting that's already active? It's elephant foot compensation, in the same Precision section as hole compensation.
The first layer gets pressed onto the plate, so it spreads out a little wider than the rest. That's elephant foot, and it's why a box can be slightly wider at the very bottom. This setting shrinks the first layer a touch to make up for it. On most Bambu printers it's already on, at less than two tenths of a millimeter. The A1 mini is the one that has it set to zero. If your lid catches only at the bottom edge, this is the number to look at. My seven print fails video covers the other fixes for it, and it's linked below too.
[VISUAL] Panel close-up: Quality > Precision, Elephant foot compensation value revealed (P2S 0.15 mm; small table: P3C 0.18 · P2S/X1C/P1P 0.15 · A1 0.075 · A1 mini 0). Diagram of a squashed first layer spreading out, then pulled back in.

## WRAP-UP (9:20)
[NARRATION]
So that's seven settings. Seam position and the scarf seam for a cleaner side. Ironing for flat tops. More top layers for pillowing. Arachne for thin details. Hole compensation for parts that have to fit. Fuzzy skin for texture and grip. And print by object when the parts have enough room.
I left out supports and wall count on purpose, because each of those has its own video on the channel, and brims came up in the seven print fails video.
None of these need to be on all the time. Change one, check the slicer preview, and print a small test before you trust it on a big print. Save the ones you like as your own preset, so you don't have to set them again.
Some of these can be changed for just one part, too. Select a part in the object list, right-click it and add a setting just for that part. So one part can get fuzzy skin and the lid next to it stays smooth. Print sequence is different, because it applies to the whole plate.
Which of these are you trying first? Let me know in the comments. And if this helped, give it a like, share it with someone who still prints everything on the defaults, and subscribe for more.
[VISUAL] Seven icons pop in as each is named. "Save preset" button click. Object list right-click > Add settings. End card with like, share and subscribe.

---

## CHAPTER LIST (estimated; real times from the .srt after voicing)
0:00 Intro
1:00 1. Seam position
2:15 2. Ironing
3:20 3. Top shell layers
4:25 4. Wall generator
5:30 5. X-Y hole compensation
6:45 6. Fuzzy skin
7:40 7. Print sequence
8:40 The one already on
9:20 Wrap-up

## Alternative titles
- 7 Bambu Studio Settings Worth Changing
- Beyond the Defaults: 7 Bambu Studio Settings
- 7 Slicer Settings That Fix Real Problems

## Thumbnail text
"7 HIDDEN SETTINGS"

## Tags
bambu studio settings, slicer settings, ironing, seam position, fuzzy skin
