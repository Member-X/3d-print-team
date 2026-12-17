# 0.12 vs 0.2 vs 0.28: Which Layer Height Should You Use?

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: motion
STATUS: fact-checked 2026-11-24 (Codex + Claude fact-checker + independent reviewer), fixes applied; not voiced yet.
Data: every print time is a real Bambu Studio estimate (CLI slice, installed Bambu Studio, P2S 0.4 nozzle, "0.20mm Standard @BBL P2S" with only layer_height changed, Bambu PLA Basic @BBL P2S unless noted). Files: slices/slice_heights.py, slices/times_plabasic.json, slices/times_generic.json, slices/out/*/plate_1.gcode. Label every time chart "Bambu Studio estimate".
Companion videos to link, not re-explain: Adaptive Layer Height (adaptive-layer-height), Nozzle Sizes (nozzle-sizes), Walls vs Infill (walls-vs-infill), Print-in-Place Hinges (print-in-place-hinges), Tree vs Normal Supports (tree-vs-normal-supports).

## 0:00 HOOK

**[NARRATION]**
I sliced the same little dome three times. At point one two millimeters, Bambu Studio says it takes twenty minutes. At point two, about thirteen. At point two eight, just under ten. (pause) So the thick layers win, right? Then I sliced a plain block, and going from point two to point two eight saved less than a minute.

**[VISUAL]** Real Bambu slices of the dome side by side, 0.12 / 0.20 / 0.28, with "Bambu Studio estimate" time labels counting up: 20:22, 12:50, 9:47. Then the block: 13:14 vs 12:19, the "saved" pill shows 55 s.

## 0:25 SETUP

**[NARRATION]**
Layer height is one of the first settings you see in your slicer. In this video we'll look at what it changes and what it doesn't. That covers time, looks, strength and fit. Then I'll give you a pick for each kind of print. And by the end, you'll know why the thick layers saved so little time on that block.

**[VISUAL]** Slicer process panel mockup, layer height box highlighted. Four pills pop in: Time, Looks, Strength, Fit.

## 0:45 WHAT LAYER HEIGHT IS

**[NARRATION]**
Your printer builds a part out of flat slices, one on top of another. Layer height is how tall each slice is. For a quick estimate, divide the part's height by the layer height. A part two centimeters tall gets about a hundred layers at point two. At point one two, that's about a hundred and sixty seven. At point two eight, about seventy one.

One exception is the very first layer. Bambu Studio keeps it at point two whatever you pick, because a thicker first layer sticks to the plate better. So your slicer's count can be off by one.

It's easy to mix this up with nozzle size. The slicer's line width sets how wide each line is, side to side, and the nozzle size decides what widths make sense. Layer height sets how tall the line is. I covered nozzles in their own video, and it's linked in the description.

There's a limit to how thick you can go. A common rule of thumb is to keep layers under about three quarters of the nozzle width. With the standard point four nozzle, that's around point three. Bambu Studio's own limit for that nozzle is point two eight, so point two eight is right at the ceiling.

**[VISUAL]** A stack of slices builds up a 20 mm block; counter labeled "approximate" shows 100, about 167, about 71. A thicker first layer glows at the bottom: "always 0.20". Then a nozzle cross-section: width arrow (line width) vs height arrow (layer height). A bar: "about 0.30, rule of thumb", with Bambu's 0.28 limit marked.

## 1:45 THE PRESETS

**[NARRATION]**
Bambu Studio gives these heights names, and the names depend on your printer. On the X1, P1 and A1 printers, point one two is Fine and point two is Standard. Point two four is Draft, and point two eight is Extra Draft. Newer printers like the P2S use names like High Quality and Standard, and their list stops at point two four. You can still type your own value into the layer height box, anywhere from point zero eight to point two eight. Go past that and Bambu Studio warns you.

One thing to know before you compare presets. Picking a different preset can change more than the layer height. On the P2S, for example, the point one two preset also slows the walls right down. So for my tests, I started from the point two Standard profile and changed only the layer height. That way, the differences come from the layer height, not from other preset changes.

**[VISUAL]** Preset dropdown labeled "X1 / P1 / A1, 0.4 mm": 0.08 Extra Fine, 0.12 Fine, 0.16 Optimal, 0.20 Standard, 0.24 Draft, 0.28 Extra Draft. Next to it the P2S list: 0.08 to 0.20 High Quality, 0.16 to 0.24 Standard. A layer height box with 0.30 typed in and a warning icon. Then a "one change only" card: same profile, only Layer height edited.

## 2:35 THE TIME TEST

**[NARRATION]**
Here's the dome. It's thirty millimeters across and thirty tall, sliced for PLA on a point four nozzle. These are all Bambu Studio's estimates. At point two, it says twelve minutes and fifty seconds. Drop to point one two and it goes up to twenty minutes and twenty two seconds. That's about sixty percent longer. Go all the way down to point zero eight, and it's almost thirty minutes.

Going thinner costs time in a fairly steady way. Smaller layers mean more of them to print. Dropping from point two to point one two added about sixty percent on both test parts. The block went from thirteen minutes to twenty one, just like the dome.

The filament barely changed on the dome. The slicer estimated just under seven grams at every height. Other shapes can shift a little more, and we'll see why in a moment.

These are slicer estimates for one printer and two simple parts. Your numbers will be different, so it's worth slicing your own and comparing.

**[VISUAL]** Real Bambu slice of the dome at 0.20, then 0.12, then 0.08, with time bars growing: 12:50, 20:22, 29:53, each tagged "Bambu Studio estimate". Gram labels under each, all about 6.7 to 6.9 g. Block bars: 13:14 vs 21:00.

## 3:35 WHY THICKER DOESN'T ALWAYS SAVE

**[NARRATION]**
Now the other direction. On the dome, going from point two up to point two eight cut the time from twelve minutes fifty to nine minutes forty seven. That's about a quarter of the time gone. On the block, the same change saved less than a minute, out of thirteen.

The main reason is a limit on how fast filament can be melted. Bambu Studio has a setting called max volumetric speed for each filament. It's the profile's limit for how many cubic millimeters the hot end melts every second. For Bambu's own PLA Basic profile it's twenty one.

A thicker layer puts down more filament for every millimeter the nozzle moves. So once the printer is already at that limit, a thicker layer just makes the nozzle move slower. It's like filling buckets from a tap that's already turned all the way up. A bigger bucket doesn't fill any faster. It just takes longer.

The block is mostly infill, walls and solid top and bottom, and those print fast. At point two they were already close to the limit, and at point two eight they hit it.

There's a second, smaller reason. Top and bottom skins are set as a number of layers, five on top in this profile. Thicker layers make those skins thicker. So the block at point two eight actually used a little more filament, not less.

The dome is different. Each of its layers is small and only takes a few seconds. The filament profile makes the printer spend at least four seconds on every layer, so each one can cool. So the dome never came near the flow limit. Its time depends mostly on how many layers it has, and fewer layers saved real time.

**[VISUAL]** Tap-and-bucket animation: a gauge reading mm³/s with a line at 21 labeled "Profile flow limit". A thin line runs fast; a thick line reaches the limit and the nozzle slows. Block bars: 0.20 13:14, 0.24 12:54, 0.28 12:19, plus a top-skin cross-section 1.0 mm vs 1.4 mm and grams 11.6 g vs 12.3 g. Dome: a per-layer cooling timer ticking to 4 s on each small layer. Dome bars: 12:50, 11:02, 9:47.

## 5:05 THE FILAMENT PROFILE MATTERS MORE

**[NARRATION]**
I also tried Bambu's generic PLA profile. Its flow limit is twelve instead of twenty one, and it waits longer on each layer to cool. Everything got slower. At point two, the block went from about thirteen minutes to almost nineteen and a half. Point two eight only won back a little over two minutes of that. So the filament profile changed the time more than the layer height did. Check your print time in the preview before you give up quality for speed.

And there's one more thing thick layers change that's easy to miss. That's the fit, and we'll get to it in a minute.

**[VISUAL]** Generic PLA gauge, line at 12. Block bars: PLA Basic 13:14 at 0.20 next to Generic 19:25 at 0.20, then Generic 17:05 at 0.28 with a "2:20 back" pill. "Check the preview" pill. Teaser card: "Fit".

## 5:40 WHAT YOU CAN SEE

**[NARRATION]**
So what do thin layers buy you? Mostly, smoother slopes and curves.

On a straight wall, every layer sits right on top of the one below, so there's no staircase at any height. You'll see finer lines at point one two if you look closely, and the light catches them a bit differently. But a vertical wall still looks clean at point two eight.

Slopes are where it shows. Every time the shape steps in, it leaves a little ledge. On a forty five degree slope, each ledge sticks out about as far as the layer is tall. On a gentle slope near the top of a dome, the ledges get much wider. Thinner layers make every one of those ledges smaller, so curves look smoother.

Flat tops don't have that staircase. If yours look rough, check the top shell and the flow first. Ironing can smooth them too, but it adds time.

And if only part of your model has curves, you don't have to pick one height for the whole thing. Adaptive layer height uses thinner layers at the heights where the shape needs them, and thicker layers everywhere else. I made a whole video on it, and it's linked in the description.

**[VISUAL]** Real Bambu slice side profiles of the dome at 0.28, 0.20 and 0.12, zoomed on the top: the stair steps shrink. A 45 degree slope (angle labeled "from the bed") with one horizontal ledge arrow labeled "about 1 layer height". Flat top with "Top shell, Flow, Optional ironing". Thumbnail card for the Adaptive Layer Height video.

## 6:45 DOES IT CHANGE STRENGTH?

**[NARRATION]**
You'll hear people say thin layers are stronger, and you'll hear the opposite. Between about point one and point two, tests usually find only small differences. But very thick layers can bond worse. In one CNC Kitchen test, point three layers held only about half the load across the layers.

How well layers stick also depends on temperature, cooling and the filament itself. And the biggest win is turning the part on the plate, so the load doesn't pull the layers apart. After that come more walls and the right infill, which I covered in an earlier video.

So for a part that has to hold weight, stay at point two or a little under. Then handle the rest with the part's direction on the plate, its walls and its infill. And if it really matters, print one and test it.

**[VISUAL]** Two bars, one printed flat and one standing up, with load arrows; the standing one snaps along a layer line (label "illustration"). A chart card: "CNC Kitchen test: 0.3 mm layers held about half the load". Checklist pops in: orientation, walls, infill, layer height 0.20 or under. Walls vs Infill video card.

## 7:35 FIT, DETAIL AND OVERHANGS

**[NARRATION]**
Here's the fit thing I promised. With fixed layers, every flat surface in your part has to land on a layer. So a step or the top of a slot can shift by up to about half a layer. At point two eight, that's about a seventh of a millimeter.

That won't matter much side to side. Most lids and push fits depend on line width and flow, not layer height. But a gap above or below a part is different, like the gap in a print-in-place hinge. A flat gap like that needs at least one full layer of air. At point two eight, the gap you drew can come out tight or too loose. I covered that in the print-in-place hinges video, and it's linked in the description.

Small details work the same way. A detail about a millimeter tall, like raised text on the side of a part, gets roughly three or four layers at point two eight. At point one two, it gets about eight. Text facing straight up is different. Its outline depends on line width, so thinner layers won't make it much crisper.

Overhangs get a small boost from thin layers. Each layer sticks out a little less past the one below, so a borderline overhang can come out cleaner. It won't save a steep one, though. Past about forty five degrees, you'll usually still want supports.

And if you change layer height on a print with supports, check the support gap too. A good gap is about half a layer to one full layer, so a gap that worked at point two can act differently at point two eight. My supports video goes into it.

**[VISUAL]** A slot's top edge snapping to the nearest layer line, label "one surface: up to half a layer", 0.14 mm at 0.28, 0.06 mm at 0.12. A push-in lid with a side gap arrow "line width and flow". A hinge with a flat gap above and below, "at least 1 full layer". Raised letters about 1 mm tall on a vertical face: 3 to 4 thick layers vs 8 thin ones. Text on top with "line width" label. Overhang with a vertical reference line, angle labeled "from vertical", thin vs thick layer lips. Support gap close-up with the tree supports video card.

## 9:05 WHICH ONE SHOULD YOU USE?

**[NARRATION]**
So here's my pick for each job.

Point two is my starting point for most things. Brackets, boxes, organizers, everyday parts. It's the default on Bambu's printers, it looks good, and it's quick.

Use point one two for prints people will look at closely. Figures, miniatures, busts, anything with gentle curves or small details on its sides. You'll pay for it in time, so save it for the parts where it shows. And if you print in several colors, every layer with two colors means filament swaps. So thin layers mean more swaps, more waste and a much longer print.

Use point two eight for big, plain parts where looks don't matter much, and for a quick first test print. Just skip it for parts that have to hold weight. And check the preview first. If the part is mostly infill and walls, your printer may already be close to its flow limit. Then point two eight might not save you much, and point two four is a good middle step.

And for parts with a gap above or below, like print-in-place hinges, stay at point two or thinner. That way, the heights land closer to where you drew them.

**[VISUAL]** Three cards slide in: 0.20 "Most prints" (bracket, box), 0.12 "Close-up looks" (figure, bust) with a small multicolor swap icon, 0.28 "Big and plain, test prints" (bin) with "not for load-bearing" and "check the preview" pills. Small 0.24 tag between 0.20 and 0.28. Hinge with "0.20 or thinner".

## 10:10 TRY THIS

**[NARRATION]**
You can compare print times without printing anything. Load a part you print often. Slice it at point two and write down the time. Then change only the layer height to point one two and slice again, then point two eight. If the point two eight time is barely shorter, the thicker layers aren't buying you much on that part, and you're probably better off staying at point two.

If you do want to print something, try a small dome or a figure's head at point one two and point two. Hold them side by side under a lamp, with the light coming in from the side. That's where you'll see the difference.

**[VISUAL]** Slicer mockup: three slices of the same part, times written on a sticky note. Then two printed domes under a side lamp.

## 10:45 PAYOFF

**[NARRATION]**
So, back to that block. Point two eight saved less than a minute because the block was already close to the flow limit at point two. Thicker layers mostly meant the nozzle had to move slower. And they made the solid top and bottom thicker, which added a bit of filament back. Thinner layers cost time on every part. Thicker layers save the most when the printer isn't already near that limit. So the preview is worth checking every time.

**[VISUAL]** The block's three bars again, with the flow gauge close to the line, and the thicker top skin. "Check the preview" pill.

## 11:10 OUTRO

**[NARRATION]**
What layer height do you print at most, and have you tried going thicker? Tell me in the comments. If this helped, give it a like. Share it with a friend who prints everything at point two eight, and subscribe for more simple answers to the settings in your slicer.

**[VISUAL]** End card with the three layer heights and the subscribe button.

---

## CHAPTER LIST (estimated; replace with real times from the .srt)
0:00 Intro
0:45 What layer height is
1:45 The presets
2:35 The time test
3:35 Why thicker doesn't always save
5:05 The filament profile matters more
5:40 What you can see
6:45 Does it change strength?
7:35 Fit, detail and overhangs
9:05 Which one should you use?
10:10 Try this
10:45 Back to the block

## Alternative titles
1. Which Layer Height Should You Use? I Timed Them All
2. Thicker Layers Don't Always Save Much Time
3. 0.12 vs 0.2 vs 0.28: The Real Difference

## Thumbnail text
THICKER = BARELY FASTER?

## Tags
layer height, 3d printing layer height, bambu studio settings, 3d print speed, print quality
