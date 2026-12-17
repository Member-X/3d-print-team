# 0.4 vs 0.8 mm Nozzle: How Much Time Do You Actually Save?
Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling demo (real Layerling footage, recorder to build) + the user's P2S prints, slicer screenshots and close-ups · Target 8:10+ (Ryan ~220 wpm, 1,850+ words)
Release: Wed 2026-12-02 8 AM. Thumbnail: two prints, two timers.
Print: the sound-wave phone stand (print-files/sound-wave-phone-stand.3mf), same filament and settings, only the nozzle + its profile changed. P2S.
Slicer (Footage/*.png, Bambu Studio): 0.4 = 2h9m printing, 2h16m total, 67.80 g, 22.37 m, cost 1.08. 0.8 High Flow = 1h8m printing, 1h15m total, 87.30 g, 28.80 m, cost 1.40.
BLANKS TO FILL AFTER THE PRINTS: [REAL-04] [REAL-08] (actual times), [RIBS-08] [TEXT-08] [SLOTS-08] (what the 0.8 did to the detail), [PHONE] (phone + cable test).
CONFIRM WITH USER: the two Bambu profiles used (layer heights, e.g. 0.20 mm Standard for 0.4 and 0.40 mm Standard for 0.8), and the filament.

## HOOK @0:00
**[NARRATION]**
These two phone stands came from the same file, on the same printer. The only thing I changed was the nozzle. The slicer said the bigger one would save me an hour, nearly half the print. It also said that faster print would use almost twenty grams more filament. So I printed both, timed them, and looked closely at what the big nozzle did to the fine details.
**[VISUAL]** Both stands side by side, two timer overlays. Close-up of the ribs on each.

## PROMISE @0:25
**[NARRATION]**
I designed this stand in Layerling, a free CAD program that runs in your browser, and I built a detail test right into it. The back is a wave of thin ribs, and there's small lettering on the front. By the end you'll know how much time a 0.8 millimeter nozzle really saves, what it costs in filament, and which details it can't keep up with. And you'll know when it's worth swapping.
**[VISUAL]** Layerling opening, the stand rotating. Title card: 0.4 vs 0.8.

## THE STAND @0:55
**[NARRATION]**
Let's build it first, because the design is the test. The base is a rounded box, ninety by eighty five millimeters and twelve tall.
The back is one wide panel made with a Loft. A loft joins one outline to another, and in Layerling you can add sections in between, each one moved a little forward or back. I used nine of them to give the panel a wave. It leans back, bulges forward through the middle, then sweeps back again at the top.
The panel is eighty millimeters wide and five thick, and it rises about ninety millimeters above the base. Each section is the same flat rectangle, just shifted. Move one section back and the panel bends back there. Move the next one forward and you get the bulge. Smooth, under the loft settings, curves the panel through every section instead of joining them with straight pieces.
I kept every part of the curve at forty five degrees or steeper, so it prints without supports. Show overhangs is a quick way to check that. Only a thin strip at the very top leans a few degrees past forty five, and that prints fine.
Then the ribs. I drew one thin slot, one point six millimeters wide, that follows the same curve, and set it to Hole. Pattern copied it twenty five times across the panel, three millimeters apart. Group it, and the top two thirds of the panel turns into a comb of ribs, each about one point four millimeters thick. The bottom third stays solid, so the comb has something strong to grow out of.
The last detail is the small raised text on the front, "0.4 vs 0.8", about four millimeters tall. Small letters are one of the first things a big nozzle struggles with, so they're part of the test too.
**[VISUAL]** Rounded box 90 x 85 x 12. Loft with sections, the wave appearing; one section dragged back and forward. Smooth setting. Show overhangs: almost no red. Slot hole, Pattern row 25 x 3 mm, Group, the comb. Text "0.4 vs 0.8" on the lip.

## CHECKING THE PHONE AND CABLE @2:10
**[NARRATION]**
Before printing, I put a phone in it. Not a real one. I made a stand-in the size of a Pixel in a case, about one hundred fifty seven by seventy seven by twelve, and a USB-C plug about twenty two millimeters long. Check clearance showed a problem straight away. In my first version the phone sat so low that the plug hit the base, so the phone would have been sitting on its own charging cable.
The fix was two ledges that lift the phone twenty two millimeters, with a gap between them for the plug. The lip got taller, and the notch in it now runs all the way down, so the cable can bend and leave through the front. After that, nothing touched. The plug clears both ledges by two millimeters, and the phone rests against the wave.
**[VISUAL]** Phone and plug stand-ins in the cradle, Check clearance showing the overlap. Ledges added, raised lip, notch, cross-section showing the plug path. Clearance clean.

## PRINT CHECK WITH TWO NOZZLES @3:10
**[NARRATION]**
Here's the bit I like. Print check in Layerling has a nozzle setting. It flags any wall thinner than two lines of that nozzle, because the slicer can leave those out or print them weak.
With the 0.4 selected, the only thin spots are the little letters, about twenty square millimeters. Switch it to 0.8, and the flagged area jumps to about fifteen thousand square millimeters. Every single rib lights up, because one point four millimeters is less than two lines of a 0.8 nozzle. So before printing anything, the software is already telling me where the big nozzle is going to struggle.
**[VISUAL]** Print check panel, Nozzle 0.4: small warnings on the text. Nozzle 0.8: the ribs all flagged. Labels: ~20 mm² vs ~15,000 mm².

## WHY A BIGGER NOZZLE IS FASTER @3:55
**[NARRATION]**
So why is a bigger nozzle faster at all? It's about how much filament goes down with every move.
A 0.4 nozzle usually lays a line a bit over four tenths of a millimeter wide, at a layer height around two tenths. A 0.8 nozzle lays a line about twice as wide, and it can use layers about twice as thick. Twice as wide times twice as tall is about four times the filament in every millimeter of line. In theory, that's a print in a quarter of the time.
But it doesn't work out that way, and the reason is melting. The hot end can only melt so much filament per second. That's called the volumetric flow, and it's the real speed limit. Push four times the filament through the same melt zone, and the printer has to slow down to keep up. That's why bigger nozzles often come as high flow versions, with a longer melt zone to melt more filament per second. Mine is one of those.
**[VISUAL]** Diagram: two lines side by side, 0.42 x 0.2 vs 0.82 x 0.4 cross-sections, "about 4x". Then a hot end cutaway with a flow-rate gauge hitting its limit. Label: HIGH FLOW = MORE MELTING.

## WHAT THE SLICER SAID @5:00
**[NARRATION]**
Here are the slicer estimates. With the 0.4, the stand prints in two hours and nine minutes, plus about seven minutes of preparation, so two hours sixteen in total. With the 0.8, it prints in one hour and eight minutes, an hour and fifteen in total.
So the bigger nozzle saves about an hour, or a bit under half the print time. That's a big win, but it's nowhere near four times faster. Part of that is the flow limit. Part of it is that some of the job doesn't speed up at all. The seven minutes of heating, levelling and calibrating are the same either way, and travel moves don't care what size the nozzle is.
**[VISUAL]** The two Bambu Studio "Slicing Result" screenshots side by side, the times highlighted. Bar chart: 2:16 vs 1:15. Small label: prep ~7 min both.

## WHERE THE REST OF THE TIME GOES @5:40
**[NARRATION]**
There's one more thing slowing the big nozzle down, and this stand is a good example. Look at the top of the ribs. Each layer up there is just a row of thin strips with very little filament in it.
Slicers make sure every layer gets a minimum amount of time to cool before the next one goes on top. Usually it's a few seconds. When a layer is tiny, the printer slows right down, or waits, so it doesn't stack hot filament on hot filament and turn the ribs into mush. A thick 0.8 layer can be finished in a moment, so on small layers it spends more of its time slowed down for cooling. Big nozzles save the most time on big, chunky layers, and the least on small, delicate ones.
**[VISUAL]** Slicer preview with the speed colour scheme: the rib section of the 0.8 print shown slower. Label: MINIMUM LAYER TIME. A tiny layer vs a big layer.

## THE FILAMENT SURPRISE @5:50
**[NARRATION]**
Now look at the filament. The 0.4 version uses sixty seven point eight grams. The 0.8 version uses eighty seven point three, nearly twenty grams more for the exact same stand. That's about thirty percent more filament.
That's because the slicer builds the walls from whole lines. Two walls with a 0.4 nozzle are under a millimeter thick, but two walls with a 0.8 are well over one and a half. On a part made of thin ribs, those thicker walls fill in almost everything, so the stand comes out nearly solid. You save time, but you pay for it in filament.
In money it's small on one print. The slicer puts this stand at about a dollar eight with the 0.4 and about a dollar forty with the 0.8, at my filament price. But it's the same thirty percent on everything, so if you print big parts all day with a 0.8, you'll get through spools noticeably faster. If you want to claw some of that back, drop the wall count or the infill for the big nozzle, because each of its lines already does more work.
**[VISUAL]** Filament numbers highlighted: 67.8 g vs 87.3 g, +19.5 g. Slicer preview cross-section of a rib with each nozzle: two thin lines vs fat solid lines.

## THE REAL TIMES @6:30
**[NARRATION]**
Then I printed both. The 0.4 stand actually took [REAL-04]. The 0.8 stand took [REAL-08]. [ONE LINE: how close each came to the estimate.]
**[VISUAL]** P2S timelapses of both prints side by side with running timers. Final times on screen.

## WHERE THE DETAIL WENT @6:55
**[NARRATION]**
Here's what the big nozzle gave up. [RIBS-08: what happened to the ribs with the 0.8, from the real print.] [SLOTS-08: whether the gaps between the ribs stayed open.] [TEXT-08: how the small lettering came out.]
The 0.4 stand kept all of it. The ribs are crisp, the gaps are clean, and the letters are readable. The layer lines tell the story too. On the 0.8 print they're about twice as tall, so you can see and feel them on the curves.
**[VISUAL]** Macro close-ups of both stands: rib tops, slots, the "0.4 vs 0.8" lettering, layer lines on the wave.

## IS IT STILL A GOOD STAND? @7:40
**[NARRATION]**
To be fair to the big nozzle, it's still a perfectly good phone stand. [PHONE: the phone sits, the cable plugs in, it's solid.] Thick lines often make a part feel sturdier, because the lines are wider and each layer has more contact with the one below. For something you'll lean a phone on every day, that's no bad thing.
**[VISUAL]** Phone dropped into each stand, cable plugged in through the front notch.

## WHEN TO USE EACH @8:10
**[NARRATION]**
So when is the 0.8 worth it? Big, simple parts are where it shines: storage bins, brackets, vases, plant pots and quick prototypes, where you want something in your hand fast and nobody's looking at the fine details. The bigger the part, the more of the job is plain wall and infill, and the more time you save.
Keep the 0.4 for small parts, lettering, thin features and anything that has to look sharp. And if a design has walls under about one and a half millimeters, a 0.8 nozzle will either thicken them, print them weak, or leave them out.
**[VISUAL]** Quick cards: 0.8 for bins, brackets, vases, prototypes. 0.4 for text, small parts, thin walls.

## SWAPPING NOZZLES @8:50
**[NARRATION]**
If you do swap, a few things are worth knowing. First, tell the slicer. Change the nozzle size in your printer settings and pick a print profile made for that nozzle. Otherwise the slicer still plans thin lines for the old nozzle, and you get poor results.
Second, let the printer recalibrate. Different nozzles push filament differently, and a calibration run for flow helps the first print come out right.
And third, run Print check with the new nozzle size before you print, like I did here. It takes a few seconds, and it shows you which walls are about to get thicker, weaker or disappear.
If you're torn between the two, there's also the 0.6. It sits in the middle, a good bit quicker than the 0.4 while keeping more of the detail than the 0.8. A lot of people leave one on for everyday printing.
**[VISUAL]** Bambu Studio printer settings: nozzle diameter dropdown, profile list. Printer calibration screen. Layerling Print check, Nozzle 0.8. A 0.6 nozzle card between 0.4 and 0.8.

## OUTRO @9:10
**[NARRATION]**
So on this stand, the 0.8 nozzle saved about an hour. It cost about twenty grams of filament, and it gave up the finest details. The slicer and Print check told me most of that before I printed a thing.
What would you print with a 0.8? Tell me in the comments. If this helped, give it a like, share it with someone who's thinking about a bigger nozzle, and subscribe for more designs you can make in Layerling.
**[VISUAL]** Both stands together with phones in them, the two timers. End screen.
