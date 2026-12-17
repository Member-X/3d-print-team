# 0.4 vs 0.8 mm Nozzle: How Much Time Do You Actually Save?
Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling demo (real Layerling footage, recorder to build) + the user's P2S prints, slicer screenshots and close-ups · Target 8:10+ (Ryan ~220 wpm)
Release: Wed 2026-12-02 8 AM. Thumbnail: two prints, two timers.
Print: the sound-wave phone stand (print-files/sound-wave-phone-stand.3mf), same filament and settings, only the nozzle + its profile changed. P2S.
Slicer (Footage/*.png, Bambu Studio): 0.4 = 2h5m printing, 7m2s prep, 2h13m total, 67.55 g, 22.29 m, cost 1.08. 0.8 High Flow = 1h6m printing, 7m1s prep, 1h13m total, 85.62 g, 28.25 m, cost 1.37 (re-sliced 2026-11-30 on the final model: Footage/Screenshot 2026-11-30 103626.png = 0.4, 104954.png = 0.8 HF). Saved 60 min total (59 printing), +18.07 g (+27%).
REAL 0.4 = 2h12m31s (finished 2026-11-30; ~0.5 min under the 2h13m estimate). BLANKS TO FILL AFTER THE PRINTS: [REAL-08] (actual times), [RIBS-08] [TEXT-08] [SLOTS-08] (what the 0.8 did to the detail), [PHONE] (phone + cable test). Outro savings line uses the REAL saved time.
CONFIRMED by user 2026-11-28: Bambu standard profiles (0.20 mm Standard on the 0.4, 0.40 mm Standard on the 0.8 High Flow); slicer cost is US dollars.
Pre-fact-check draft: nozzle-04-vs-08-long.pre-factcheck.md. Reports: factcheck-openai.md, factcheck-claude.md, review-independent.md.
Link in description: Nozzle Sizes video (strength, 0.6, hardened steel) + Which Layer Height.

## HOOK @0:00
**[NARRATION]**
These two phone stands came from the same file, on the same printer. I changed the nozzle and the slicer profile that goes with it, and nothing else. The slicer said the big nozzle would save me about an hour, nearly half the print. It also said that faster print would use about eighteen grams more filament. So I printed both, timed them, and looked closely at what the big nozzle did to the fine details.
**[VISUAL]** Both stands side by side, two timer overlays. Close-up of the ribs on each. Labels: 0.4 standard / 0.8 High Flow.

## PROMISE @0:25
**[NARRATION]**
I designed this stand in Layerling, a free CAD program that runs in your browser, and I built a detail test right into it. The back is a wave of thin ribs, and there's small lettering on the front. By the end you'll know how much time the 0.8 really saved on this stand, what it cost in filament, and which details it couldn't keep up with. And you'll have a good idea when it's worth swapping.
**[VISUAL]** Layerling opening, the stand rotating. Title card: 0.4 vs 0.8.

## THE STAND @0:55
**[NARRATION]**
Let's build it first, because the design is the test. The base is a rounded box, ninety by eighty five millimeters and twelve tall.
The back is one wide panel made with a Loft. A loft joins one outline to another, and in Layerling you can add sections in between, each one moved a little forward or back. I used nine of them to give the panel a wave. It leans back, bulges forward through the middle, then sweeps back again at the top.
The panel is eighty millimeters wide and five thick, and it rises about ninety millimeters above the base. Each section is the same flat rectangle, just shifted. Move one section back and the panel bends back there. Move the next one forward and you get the bulge. Then I set the loft to Smooth, so the panel curves through every section instead of joining them with straight pieces.
I kept most of the curve within forty five degrees of upright, so it prints without supports. Show overhangs is a quick way to check that. Only a thin strip at the very top leans a few degrees further, and I'll show you how that came out on both prints.
Then the ribs. I drew one thin slot, one point six millimeters wide, that follows the same curve, and set it to Hole. Pattern made twenty five of them across the panel, three millimeters apart, center to center. Group it, and the top two thirds of the panel turns into a comb of ribs, each about one point four millimeters thick. The bottom third stays solid, so the comb has something strong to grow out of.
The last detail is the small raised text on the front, "0.4 vs 0.8", about four millimeters tall. Small letters are one of the first things a big nozzle struggles with, so they're part of the test too.
**[VISUAL]** Rounded box 90 x 85 x 12. Loft with sections, the wave appearing; one section dragged back and forward. Smooth setting. Show overhangs: only the thin top strip flagged. Slot hole, Pattern row 25 x 3 mm, Group, the comb. Text "0.4 vs 0.8" on the lip.

## CHECKING THE PHONE AND CABLE @2:15
**[NARRATION]**
Before printing, I put a phone in it. Not a real one. I made a stand-in the size of a Pixel in a case, about one hundred fifty seven by seventy seven by twelve, and a USB-C plug about twenty two millimeters long. Plugs vary, but that's a fair middle size. Check clearance showed a problem straight away. In my first version the phone sat so low that the plug ran into the base, so the phone would have been sitting on its own charging cable.
The fix was two ledges that lift the phone twenty two millimeters, with a gap between them for the plug. The lip got taller, and the notch in it now runs all the way down, so the cable can bend and leave through the front. After that, nothing overlapped. The phone sits on the ledges and leans on the wave, and the plug has two millimeters of room on each side.
**[VISUAL]** Phone and plug stand-ins in the cradle, Check clearance showing the overlap. Ledges added, raised lip, notch, cross-section showing the plug path. Clearance: no overlaps, plug gap 2 mm.

## PRINT CHECK WITH TWO NOZZLES @3:15
**[NARRATION]**
Print check in Layerling has a nozzle setting. It flags any wall thinner than two lines of that nozzle. That's a warning, not a guarantee of failure. Modern slicers can squeeze thinner lines into a narrow wall, but those are the spots to look at closely.
With the 0.4 selected, the only thin spots are the little letters, about twenty square millimeters. Switch it to 0.8, and the flagged area jumps to about fifteen thousand square millimeters. Every rib lights up, because one point four millimeters is less than two lines of a 0.8 nozzle. So before printing anything, the software is already pointing at where the big nozzle might struggle.
**[VISUAL]** Print check panel, Nozzle 0.4: small warnings on the text. Nozzle 0.8: the ribs all flagged. Labels: thin-wall warning, ~20 mm² vs ~15,000 mm².

## WHY A BIGGER NOZZLE IS FASTER @4:00
**[NARRATION]**
So why is a bigger nozzle faster at all? It's about how much filament goes down with every move.
On a Bambu printer, a 0.4 nozzle lays a line a bit over four tenths of a millimeter wide, at a layer height of two tenths. The standard 0.8 profile lays a line about twice as wide, with layers twice as thick. Twice as wide times twice as tall is about four times the filament in every millimeter of line. So at the same speed, the same amount of filament could go down in about a quarter of the time.
It doesn't work out that way, though, and one big reason is melting. The hot end can only melt so much filament per second. Slicers call that the maximum volumetric speed. Push four times the filament through every millimeter of line, and the print head has to move slower to stay under that limit.
That's what High Flow hot ends are for. They're built to melt more filament per second. Bambu sells them in 0.4, 0.6 and 0.8 sizes for this printer, and the 0.8 I used is one of them. With a standard 0.8, expect to save a bit less time than I did.
**[VISUAL]** Diagram: two lines side by side, 0.42 x 0.2 vs 0.82 x 0.4 mm, "about 4x". Then a hot end with a gauge labelled "max volumetric speed, mm³/s" hitting its limit. Label: HIGH FLOW = MORE MELTING.

## WHAT THE SLICER SAID @5:05
**[NARRATION]**
Here are the slicer estimates. With the 0.4, the stand prints in two hours and five minutes, plus about seven minutes of preparation, so two hours thirteen in total. With the 0.8 High Flow, it prints in one hour and six minutes, an hour and thirteen in total.
So the bigger nozzle saves about an hour, a bit under half the printing time. That's a big win, but it's nowhere near four times faster. The flow limit is part of that. Part of it is that some of the job doesn't speed up at all. Both estimates include the same seven minutes of heating and calibrating, and both profiles use the same travel speed for moving between parts of the print.
**[VISUAL]** The two Bambu Studio "Slicing Result" screenshots side by side, the times highlighted. Bar chart: estimated total 2:13 vs 1:13. Small label: prep ~7 min both.

## WHERE THE REST OF THE TIME GOES @5:45
**[NARRATION]**
There's another thing that can slow a big nozzle down, and this stand is a good example. Look at the top of the ribs. Each layer up there is just a row of thin strips with very little filament in it.
Bambu Studio has a setting called slow printing down for better layer cooling. For PLA, it aims to give each layer about four seconds before the next one goes on top. When a layer is tiny, the printer slows down, to a set minimum speed, so it doesn't stack hot filament on hot filament and turn the ribs into mush. A thick 0.8 layer covers the same height in half the layers, but each of those small layers can still get slowed down. Big nozzles save the most time on big, chunky layers, and usually less on small, delicate ones.
**[VISUAL]** Bambu Studio cooling settings: "Slow printing down for better layer cooling", layer time 4 s, min speed. Slicer preview with the layer time colour scheme on the rib section. A tiny layer vs a big layer.

## THE FILAMENT SURPRISE @6:30
**[NARRATION]**
Now look at the filament. The 0.4 version uses sixty seven and a half grams. The 0.8 version uses eighty five and a half, about eighteen grams more for the exact same stand. That's a bit over a quarter more filament on this stand.
The ribs aren't where that comes from, because a one point four millimeter rib is solid with either nozzle. It's the rest of the stand. Both profiles use two walls, but two walls with a 0.4 are under a millimeter thick, and two walls with a 0.8 are about one point six. The base and the solid lower panel get those thicker walls all the way round, plus a floor that's twice as thick, because each of its layers is twice as tall, and a slightly thicker top. You save time, but you pay for it in filament.
In money it's small on one print. The slicer puts this stand at about a dollar and nine cents with the 0.4 and about a dollar thirty eight with the 0.8, at my filament price. How much extra you use depends on the part and your settings, but on parts with lots of walls and solid layers, a 0.8 will get through spools faster. If you want some of that back, keep two walls and lower the infill instead. One wall on its own is weak, as I said in my nozzle sizes video.
**[VISUAL]** Filament numbers highlighted: 67.55 g vs 85.62 g, +18.07 g (+27%, this stand). Slicer cross-sections of the base at the same height with each nozzle: wall, solid and infill colours.

## THE REAL TIMES @7:20
**[NARRATION]**
Then I printed both. The 0.4 stand actually took two hours and twelve and a half minutes, within a minute of the estimate. The 0.8 stand took [REAL-08]. [ONE LINE: how close each came to the estimate.]
**[VISUAL]** P2S timelapses of both prints side by side with running timers. Final times on screen, labelled "measured" vs "slicer estimate".

## WHERE THE DETAIL WENT @7:45
**[NARRATION]**
Here's what the big nozzle gave up. [RIBS-08: what happened to the ribs with the 0.8, from the real print.] [SLOTS-08: whether the gaps between the ribs stayed open.] [TEXT-08: how the small lettering came out.] [TOP: how the top strip of the wave printed on each.]
[0.4: one line on how the 0.4 ribs, gaps and letters came out.] The layer lines tell the story too. On the 0.8 print they're twice as tall, so you can see them on the curves.
**[VISUAL]** Macro close-ups of both stands: rib tops, slots, the "0.4 vs 0.8" lettering, layer lines on the wave.

## IS IT STILL A GOOD STAND? @8:25
**[NARRATION]**
To be fair to the big nozzle, it still works as a phone stand. [PHONE: the phone sits, the cable plugs in.] And it feels sturdier in the hand. That isn't because the layers stick together better. In my nozzle sizes video, the tests showed the big nozzle parts were stronger because there was more filament in the walls. This one's carrying about eighteen extra grams, so it should feel solid.
**[VISUAL]** Phone dropped into each stand, cable plugged in through the front notch.

## WHEN TO USE EACH @8:55
**[NARRATION]**
So when is the 0.8 worth it? Simple parts with long walls and lots of infill are where it shines: storage bins, planters, vases and quick prototypes, where you want something in your hand fast and nobody's looking at the fine details. Size alone doesn't decide it, though. A big part covered in fine detail still won't save much.
Keep the 0.4 for small parts, lettering, thin features and anything that has to look sharp. And if a design has walls under about one and a half millimeters, check the slicer preview before you print it with a 0.8.
One more thing. Both 0.8 hot ends Bambu sells for this printer are hardened steel, so they're also happy with carbon fiber and other filled filaments.
**[VISUAL]** Quick cards: 0.8 for bins, planters, vases, prototypes. 0.4 for text, small parts, thin walls. Hardened steel 0.8 hot end + CF spool.

## SWAPPING NOZZLES @9:40
**[NARRATION]**
If you do swap, a few things are worth knowing. First, safety. Unload the filament, let the hot end cool right down, and switch the printer off before you touch it. Then follow the hot end guide for your printer.
Next, tell the printer and the slicer. Set the new nozzle on the printer's screen, including whether it's High Flow. In the slicer, pick the printer with that nozzle and a print profile made for it. Otherwise the slicer still plans thin lines for the old nozzle.
Then run a flow dynamics calibration, so the first print comes out right. And run Print check with the new nozzle size before you print, like I did here. It takes a few seconds, and it shows you which walls to look at in the slicer preview.
If you're torn between the two, there's also the 0.6. It sits in the middle, quicker than the 0.4 while keeping more detail than the 0.8. Like I said in the nozzle sizes video, if you only buy one extra, make it a 0.6.
**[VISUAL]** Cool, power off, unplug card. P2S screen: Nozzle setting with High Flow option. Bambu Studio printer and nozzle dropdown, profile list. Flow dynamics calibration. Layerling Print check, Nozzle 0.8. A 0.6 nozzle card between 0.4 and 0.8.

## OUTRO @10:30
**[NARRATION]**
So on this stand, the 0.8 nozzle saved [REAL-SAVED]. It cost about eighteen grams of extra filament, and [ONE LINE: the detail it gave up]. The slicer and Print check told me most of that before I printed a thing.
What would you print with a 0.8? Tell me in the comments. If this helped, give it a like, share it with someone who's thinking about a bigger nozzle, and subscribe for more designs you can make in Layerling.
**[VISUAL]** Both stands together with phones in them, the two timers. End screen: Nozzle Sizes video.
