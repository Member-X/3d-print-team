# 0.4 vs 0.8 mm Nozzle: How Much Time Do You Actually Save?
Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling demo (real Layerling footage, recorder to build) + the user's P2S prints, slicer screenshots and close-ups · Target 8:10+ (Ryan ~213-220 wpm)
Release: Wed 2026-12-02 8 AM. Thumbnail: two prints, two timers.
v3 2026-11-30: compares TWO stands. The first truss 0.4 slice (3h37m) had a non-standard setting; the fair standard slice is 2h0m (confirmed by a CLI slice on Bambu's stock profiles: 1h53m33s / 48.68 g). Story is now "both stands saved about 45%". The running slow 0.4 print is NOT used; the 0.4 truss is reprinted from the 3:44 slice. Earlier versions: *.wave-only.md and fact-check v2 reports.
USER RULE: NO close-ups of the wave stand print (low print quality). Wave stand = Layerling footage, slicer screenshots, the P2S timelapse clip (Footage/video_2026-11-30_23-54-38.mp4, wide). All close-ups are of the truss stand.
Stand 1, WAVE: 0.4 = 2h5m printing, 7m2s prep, 2h13m total, 67.55 g, $1.08 (Footage/Screenshot 2026-11-30 103626.png). 0.8 HF = 1h6m printing, 7m1s prep, 1h13m total, 85.62 g, $1.37 (104954.png). Saved 60 min (45%), printing 125 vs 66 min (1.9x). Real 0.4 time 2h18m start-to-end (job history 10:48-13:06, Screenshot 154908.png), same basis as the truss times; the old 2h12m31s figure is no longer used. Not printed with the 0.8.
Stand 2, TRUSS v3 (support-free redesign 2026-12-01, 75 x 95 x 125 mm; zero support even with supports switched on, second opinion PASS): 0.4 = 1h50m printing, 7m2s prep, 1h57m total, 50.19 g, 16.56 m, $0.80 (Footage/v2/0.4-No supports-Screenshot 2026-12-01 105854.png, Line type 0.4-line-...110211.png). 0.8 HF = 56m26s printing, 7m2s prep, 1h3m total, 70.61 g, 23.30 m, $1.13 (Footage/v2/0.8-no supports-...105818.png, 0.8-line-...110144.png). Saved 54 min (46%), printing 110 vs 56.4 min (1.95x), +20.42 g (+41%). Standard (non-HF) 0.8, CLI slice on stock profiles: 1h12m23s printing, 70.70 g (needs a GUI screenshot for the card). OLD v1 truss numbers (2h0m/1h6m, 48.59/67.25 g, real 2h06/1h09) are VOID - v1 prints sagged.
Truss time breakdown (Line type, v3): 0.4 walls 48m29s (inner 18m3 + outer 30m26, 41.6%, 30.08 g), sparse infill 25m21 (21.7%), internal solid 5m13, bridge 3m24, travel 23m7 (19.8%). 0.8 walls 29m41s (11m50 + 17m51, 46.7%, 52.09 g), sparse infill 6m19 (10.0%), internal solid 2m35, bridge 37s, travel 14m39 (23.1%). Walls -39% time / +73% filament, sparse infill -75%, travel -37%.
Layerling Print check (thin-wall warning area): wave 0.8 = every rib (~15,000 mm2). Truss 0.4 = no thin-wall warnings; truss 0.8 = only the lettering and the narrowest grooves (~93 mm2).
TRUSS v3 REAL PRINTS (filled 2026-12-01): 0.4 = 12:33-14:36, 2h03m, 50.19 g (Footage/v2/0.4-history-...145807.png); 0.8 HF = 11:03-12:09, 1h06m, 70.61 g (0.8-history-...123444.png). Real saving 57 min (46%). Photos Footage/v2/photos, left stand = 0.4. Detail/feel lines from the boss: 0.4 crisper, 0.8 serviceable. Label all slicer numbers on screen "slicer estimate".
CONFIRMED by user 2026-11-28: Bambu standard profiles (0.20 mm Standard on the 0.4, 0.40 mm Standard on the 0.8 High Flow); slicer cost is US dollars.
Link in description: Nozzle Sizes video (strength, 0.6, hardened steel) + Which Layer Height.

## HOOK @0:00
**[NARRATION]**
I designed two very different phone stands. One has a back made of thin ribs, and the other is built from chunky bars. I sliced each one twice, once with a standard 0.4 hot end and once with a 0.8 High Flow, using Bambu's profile for each. I expected very different savings. Instead, the slicer said the big nozzle would save about forty five percent on both, roughly an hour each. The slicer's own breakdown shows why, and it tells you which parts are worth swapping for.
**[VISUAL]** The two stands in Layerling side by side, then the slicer numbers popping up: "−45%" on each, labelled "slicer estimate". Labels: 0.4 standard / 0.8 High Flow.

## PROMISE @0:30
**[NARRATION]**
I built both stands in Layerling, a free CAD program that runs in your browser. Each one has a detail test built in. By the end you'll know what the slicer predicted for both, how long the second stand really took, what the bigger nozzle cost in filament, and which details it couldn't keep up with.
**[VISUAL]** Layerling opening, both stands rotating. Title card: 0.4 vs 0.8.

## STAND ONE: THE WAVE @0:55
**[NARRATION]**
The first stand has a back made from one wide panel, built with a Loft. A loft joins one outline to another, and you can add sections in between, each one moved a little forward or back. Nine of them give the panel a wave. Then I cut twenty five thin slots into the top of it, using Pattern, so the top two thirds turns into a comb of ribs, each about one point four millimeters thick.
It looks great on screen, but those ribs turned out to be a poor shape to print. Every layer up there is two dozen tiny separate strips, so the nozzle keeps stopping, moving across and starting again. My 0.4 print strung between the ribs, even after I dried the filament, and the tall thin ribs moved as the nozzle went past. So I designed a second stand.
**[VISUAL]** Wave stand in Layerling: loft sections, the wave appearing, slot hole, Pattern row, the comb. The P2S timelapse clip of the wave printing (wide, no close-up). Text: "Thin, separate ribs = lots of stops and moves".

## STAND TWO: THE TRUSS @1:55
**[NARRATION]**
The second stand is a truss, like a little bridge. Two side frames, joined by cross bars. Every bar is about seven millimeters thick and joined at both ends, so nothing thin stands on its own.
Most of it is plain boxes. For the two rails the phone leans on, I shifted the top of the box back, so they lean back twenty two degrees from upright. The diagonals are done the same way. Two seats hold the bottom of the phone, with a gap between them for the charging plug. Each seat sits on a solid wedge at forty five degrees, and every bar that crosses open air has a pointed arch or a sloped corner under it. So the whole stand prints without supports.
The detail test is on the front and the sides. The lip has a raised "0.4" on one half and "0.8" on the other, about seven millimeters tall. And on the outside of each base rail there's a row of grooves, from four tenths of a millimeter wide up to one point six. Narrow grooves are a good test, because a wide nozzle tends to fill them in.
**[VISUAL]** Truss build in Layerling: boxes, the lean on the rail with a "22° from vertical" guide, diagonals, Group. Seats, gap, 45° wedges under the seats, pointed arches under the top and middle bars. Lettering on the lip. Groove ladder holes on the rail, labels 0.4 / 0.6 / 0.8 / 1.0 / 1.2 / 1.6 mm.

## CHECKING THE PHONE AND CABLE @3:00
**[NARRATION]**
Before printing, I added a model of a phone to the design, for display and to check the fit. It's the size of a Pixel in a case, with a USB-C plug about twenty two millimeters long. Check clearance showed no unwanted overlaps around the seats and rails. The real phone still gets a fit test at the end.
The cable was the real problem. In my first version, the end of the plug sat only about fourteen millimeters above the desk. That looked far too tight for a charging cable to curve. A cable that's forced into a tight bend pushes back on the plug, and that can strain the port or lift the phone. So I raised the seats fifteen millimeters, to leave more room under the plug. Then I cut a small arch into each low cross bar, so the cable can run straight out the back.
**[VISUAL]** Phone and plug models in the stand. Check clearance: no overlaps. Side view: tight bend in the low first version, gentle curve after raising the seats. Cable running out the back through the arches.

## PRINT CHECK WITH TWO NOZZLES @3:55
**[NARRATION]**
Print check in Layerling has a nozzle setting. It highlights walls thinner than two lines of that nozzle. A flagged wall might still print fine, but it shows you where to look.
On the wave stand, set to 0.8, almost the whole comb lights up, about fifteen thousand square millimeters, because every rib is thinner than two lines of a 0.8. On the truss, the 0.4 gives no thin-wall warnings at all. Switch it to 0.8, and only the lettering and the edges of the narrowest grooves show up, under a hundred square millimeters. So for detail, the truss looks like the better fit for a big nozzle. Speed turned out to be a different story.
**[VISUAL]** Print check, wave stand, Nozzle 0.8: ribs flagged, "thin-wall warning area ~15,000 mm²". Truss, Nozzle 0.4: no thin-wall warnings. Truss, Nozzle 0.8: lettering and grooves only, ~93 mm².

## WHY A BIGGER NOZZLE IS FASTER @4:40
**[NARRATION]**
So why is a bigger nozzle faster at all? It's about how much filament goes down with every move.
On a Bambu printer, a 0.4 nozzle lays a line a bit over four tenths of a millimeter wide, at a layer height of two tenths. Bambu's 0.8 profile lays a line about twice as wide, with layers twice as thick. Twice as wide times twice as tall is about four times the filament in every millimeter of line. That can make a part print a lot faster, but the final time also depends on the walls, the moves, and how much filament the profile adds.
And the hot end can only melt so much filament per second. Slicers call that the maximum volumetric speed. Push four times the filament through every millimeter, and the head has to slow down to stay under that limit. High Flow hot ends are built to melt more, and the 0.8 I used is one of them.
In my nozzle sizes video, a 0.6 only cut the print time by about a fifth, because my printer is already fast. This time it's a bigger nozzle and a High Flow hot end, so let's see what that buys.
**[VISUAL]** Diagram: two simplified lines side by side, 0.42 x 0.2 vs 0.82 x 0.4 mm, "about 4x material per mm". Hot end with a gauge, "max volumetric speed, mm³/s". Label: HIGH FLOW = MORE MELTING. Card: Nozzle Sizes video, 0.6 saved ~1/5.

## WHAT THE SLICER SAID @5:40
**[NARRATION]**
Here are the estimates. Each one includes about seven minutes of preparation, heating and calibrating.
The wave stand: two hours thirteen with the 0.4, an hour thirteen with the 0.8. That's an hour saved.
The truss: just under two hours with the 0.4, and an hour and three with the 0.8. That's fifty four minutes saved.
Two completely different shapes, and both came out at about forty five percent less time. Leave out the prep, and the printing itself is close to twice as fast on both. That's a big win, but a long way short of four times.
**[VISUAL]** The four Bambu Studio "Slicing Result" screenshots, each labelled "slicer estimate". Bar chart: wave 2:13 vs 1:13 (−45%), truss 1:57 vs 1:03 (−46%). Label: estimated prep ~7 min on all four.

## WHERE THE TIME GOES @6:25
**[NARRATION]**
Bambu Studio can show you why. Set the color scheme to Line type, and it lists how long each kind of line takes.
On the truss, the walls take about forty eight minutes with the 0.4, and thirty with the 0.8. That's only about forty percent less time. Both profiles trace two walls round every bar, and the 0.8's walls are twice as thick. So they need about seventy percent more filament, and that eats most of the gain. Travel, the moves between bars, drops by about a third.
The big win is the infill inside the bars. It falls from about twenty five minutes to just over six. That's about three quarters less. But on a stand made of bars, walls and travel are most of the job, so the total lands near half. I didn't break down the wave, but its thin ribs are mostly wall as well, so landing in the same place isn't a surprise.
So the more of your part is infill, the more a big nozzle should save. On wall-heavy parts like these two, expect something nearer half.
**[VISUAL]** Both truss Line type tables side by side, walls, sparse infill and travel highlighted: walls 48.5 → 29.7 min, infill 25.4 → 6.3 min, travel 23.1 → 14.7 min (Footage/v2 line screenshots). Truss preview in Line type colours.

## THE FILAMENT COST @7:25
**[NARRATION]**
Now the filament. On the wave, the slicer said the 0.8 would use about eighteen grams more. On the truss, about twenty grams more, fifty grams with the 0.4 and seventy one with the 0.8. That's about forty percent more filament for the exact same stand.
Most of it goes into the walls. Two walls with a 0.4 are under a millimeter thick, and two walls with a 0.8 are about one point six. On a bar that's only seven millimeters wide, those thicker walls take up a big share of it. The 0.8 profile's thicker top and bottom layers add some too. In money it's small on one print, eighty cents against a dollar thirteen at my filament price. But with these settings, the 0.8 uses more filament on every part like this.
**[VISUAL]** Truss numbers, labelled "estimated": 50.19 g vs 70.61 g, +20.4 g (~+41%). $0.80 vs $1.13. Slicer cross-section of one bar with each nozzle: thin walls vs wide walls.

## THE REAL TIMES @8:15
**[NARRATION]**
Then I printed the truss with both nozzles. The 0.4 took two hours and three minutes. The 0.8 took an hour and six minutes. Both ran a few minutes over the slicer's estimate, six on the 0.4 and three on the 0.8. So the real saving was fifty seven minutes, a bit under half. For the record, the wave stand with the 0.4 took two hours and eighteen minutes, five minutes over its estimate.
**[VISUAL]** P2S timelapses of both truss prints side by side as illustration. Final times from the printer's job history on screen (start to end), labelled "measured" vs "slicer estimate". Small card: wave 0.4 measured 2:18 (job history 10:48-13:06, Footage/Screenshot 2026-11-30 154908.png).

## WHERE THE DETAIL WENT @8:45
**[NARRATION]**
Here's what the big nozzle gave up on the truss. On the 0.4 stand, all six grooves are clean, square slots. On the 0.8, all six are still there, but the narrowest one is barely more than a line, and every groove has rough edges. The raised lettering on the lip is sharper on the 0.4 too. Overall the 0.8 print is still tidy, just a little softer, and neither one strung between its bars.
The layer lines show too. On the 0.8 print they're twice as tall, so you can see little steps on the leaning rails and diagonals.
**[VISUAL]** Macro close-ups of both TRUSS prints only: the groove ladders side by side (Footage/v2/0.4-PXL_20261201_202254455 and 0.8-PXL_20261201_202222117), the "0.4" and "0.8" lettering (photos-closeups), layer steps on a leaning rail. Photos: Footage/v2/photos (left stand = 0.4).

## IS IT STILL A GOOD STAND? @9:20
**[NARRATION]**
To be fair to the big nozzle, it still does the job. The phone sits securely in both, and the cable runs out through the arch at the back. In the hand, they both feel solid. The 0.8 doesn't have the crisp detail, but for a phone stand it's perfectly serviceable. In my nozzle sizes video, I covered CNC Kitchen's tests, which put stronger big nozzle parts down mostly to more filament in the walls. This one has about twenty extra grams.
**[VISUAL]** Phone dropped into each truss stand, cable plugged in and running out the back.

## WHEN TO USE EACH @9:50
**[NARRATION]**
So when is the 0.8 worth it? It's worth trying on chunky parts with lots of infill, and on quick prototypes, especially when fine detail doesn't matter. Think bins, planters and blocky brackets, where you want something in your hand fast. On wall-heavy parts like these stands, plan on saving a bit under half the time.
Keep the 0.4 for small parts, lettering and thin features. And if a design has walls under about one point six millimeters, look at the slicer preview before you print it with a 0.8.
The High Flow matters too. I sliced the truss with a standard 0.8 as well. It came out at an hour and twelve minutes of printing, against fifty six with the High Flow. In Bambu's PLA profiles, the High Flow is allowed to melt about twice as much filament per second, so a standard 0.8 saves less. Both 0.8 hot ends Bambu sells for this printer are hardened steel, which resists abrasive fillers like carbon fiber. Still, check your filament's compatibility with your exact hot end, especially with High Flow.
**[VISUAL]** Quick cards: 0.8 for bins, planters, brackets, prototypes. 0.4 for text, small parts, thin walls. Slicer card (NEEDS a new GUI screenshot of the v3 truss on the standard 0.8; CLI says 1h12m23s printing, ~1h19m total): standard 0.8 ≈ 1h12m printing vs High Flow 56m26s / 1h3m (truss, slicer estimate). The old 164934.png is the v1 model. Max volumetric speed card: PLA Basic 21 mm³/s standard vs 40 mm³/s High Flow. Hardened steel 0.8 hot end, "check compatibility" card.

## SWAPPING NOZZLES @10:50
**[NARRATION]**
If you do swap, a few things are worth knowing. First, safety. Unload the filament and let the hot end cool to room temperature. Then switch off and unplug the printer before you touch it, and follow the hot end guide for your printer.
Next, tell the printer and the slicer. Set the new nozzle on the printer's screen, including whether it's High Flow. In Bambu Studio, pick the printer with that nozzle, set the High Flow option there too, and use a print profile made for it. Otherwise the time estimate won't match. Then run a flow dynamics calibration, so the first print comes out right.
If you're torn between the two, there's also the 0.6. Like I said in the nozzle sizes video, if you only buy one extra, make it a 0.6.
**[VISUAL]** Unload, cool, switch off, unplug card. P2S screen: Nozzle setting with High Flow option. Bambu Studio printer and nozzle dropdown with High Flow. Flow dynamics calibration. A 0.6 nozzle card between 0.4 and 0.8.

## OUTRO @11:35
**[NARRATION]**
So two very different stands, and the slicer said the 0.8 would save about forty five percent on both. When I printed the truss, the real saving came out the same, just under half. The walls hold it back, and the infill is where a big nozzle wins. Check the Line type breakdown on your own part, and you'll know before you swap.
What would you print with a 0.8? Tell me in the comments. If this helped, give it a like, share it with someone who's thinking about a bigger nozzle, and subscribe for more designs you can make in Layerling.
**[VISUAL]** Both stands together (wave in a wide shot), the truss with phones in it, the timers. End screen: Nozzle Sizes video.
