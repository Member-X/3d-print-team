# Watertight Printed Jars: Screw-Top vs Twist-Lock (Layerling)
Narration: one · Voice: ryan-uk-hd (rate +10%, same as the lid video) · Length: long+short · Style: Layerling demo (menus + fake cursor, same flow as layerling-bin-with-lid) + the user's real prints and water test · Target 8:10+
Flow copies the lid video (hook on the pain, promise, short click-by-click steps with Transparent / Section view checks, a "still coming up" re-hook, Print check, printing tips, "which one", outro) to see if it holds viewers the same way.
v2 2026-12-01: fact-checked (Codex factcheck-openai.md, Claude factcheck-claude.md, independent review-independent.md in video-scripts/watertight-jar/); fixes merged.
Design: video-scripts/watertight-jar/print-files/watertight-jars.lyl. Jar 70 x 75 mm, 128 sides, Hollow 2 mm top open. Screw on: Thread pitch 3, Turns 3, Gap per side 0.2, Lid thickness 2.5, Top edge Rounded 1. Bayonet: Lugs 3 (turn auto = 40°), Rim depth 10, Lid thickness 3, gap 0.2, Gap in height 0.3 (default), Top edge Rounded 1. Lid made BEFORE the ridge. Sealing ridge: Tube 69 across, wall 1, height 0.8, elevation 74.8, grouped with each jar (stands 0.6 proud). Gasket: Tube 69.8 across, wall 3.9 (hole 62), 1.5 thick, TPU for AMS (Shore 68D). Gasket pocket: Cylinder 70.2 x 1.7 tall as a Hole at elevation 1.5 in the bayonet cap (pocket 1.5 deep, 1.5 of top left). Nominal overlap with the ridge: 0.3 mm locked, 0.6 mm pushed down (geometry, not measured squeeze).
Checks: Bambu Studio CLI with supports ON (critical regions only, and every overhang) = 0 support on all parts. Layerling Print check flags ~117 mm² of small overhang in the bayonet cap (Layerling's own lug slots).
TEST PROTOCOL (for the blanks): no-gasket run on the SCREW-TOP jar (the bayonet would leak anyway into its empty pocket). Dry the outside, one towel per jar, same fill (3/4, food colouring), same time, a few hours minimum, overnight if possible. Card: QUICK CHECK, NOT A LONG-TERM TEST.
BLANKS: [PRINT] [SETTINGS-CONFIRM] [TEST-TIME] [TEST-A] [TEST-B] [NO-GASKET] [TIGHTEN] [TWIST] [RESULT-LINE]
Consistency: wall-leak wording follows plant-pot-drainage + "Why 3D Prints Leak" Short; TPU for AMS "sixty-eight on the Shore D scale" matches tpu-plate-safety; flip-top "presses shut" matches the lid video. Link the plant pot, lid and food-safe videos in the description.

# PART 1 INTRO

## HOOK @0:00
**[NARRATION]**
Screw a printed cap onto a printed jar, turn it upside down, and wait. Even with the cap on tight, there's a gap running round the thread, and water can follow it. The thread's job is to hold the cap on. Sealing it takes one more part, and a little trick on the rim.
**[VISUAL]** Real clip: the screw-top jar without a gasket, flipped onto a paper towel ([NO-GASKET] result). Then a quick montage: thread cutaway, the black TPU ring, the twist-lock turning.

## PROMISE @0:15
**[NARRATION]**
Today I'll build two jars in Layerling, a free CAD program that runs in your browser. One gets a screw-top, and one gets a bayonet, the push and twist kind. Both get a flexible gasket printed in TPU. Then I fill them with water, flip them over, and leave them on a paper towel, to see if they stay dry, and what happens without the gasket.
**[VISUAL]** Title card: WATERTIGHT JARS. Chips: SCREW-TOP · TWIST-LOCK · TPU GASKET · WATER TEST.

# PART 2 THE SCREW-TOP JAR

## THE JAR @0:40
**[NARRATION]**
Start with a cylinder, seventy millimeters across and seventy five tall. Set the sides to a hundred and twenty eight. The rim is where the seal happens, so it's worth making it properly round.
**[VISUAL]** Cylinder; Width 70, Length 70, Height 75; Sides 128.

## HOLLOW @0:52
**[NARRATION]**
Next, Hollow. Two millimeter walls, open at the top, and the cylinder becomes a jar. I'll make a second one exactly the same, for the twist-lock later.
**[VISUAL]** Hollow panel, Wall thickness 2, Top, Hollow. Duplicate the jar to the side.

## SCREW ON @1:05
**[NARRATION]**
Select the first jar, open the Lid tool, and pick Screw on. Thread pitch is how far the cap climbs in one full turn. Three millimeters is the default. Shop jars are often a bit coarser, but three works well for printing. I'm giving it three turns instead of two, so plenty of thread is still holding on once a gasket sits inside the cap. Gap per side stays at Normal, two tenths of a millimeter. And I'm rounding the top edge by a millimeter, because the cap prints upside down, and that edge sits on the bed.
**[VISUAL]** Lid, Screw on, Thread pitch 3, Turns 3, Normal 0.2, Top edge Rounded 1, Make lid. Cap appears beside the jar, top down.

## YOUR PRINTER'S GAP @1:40
**[NARRATION]**
Two tenths is a good starting gap, but every printer comes out a little different. If threads usually come out tight or sloppy on yours, print the fit test from my lid video, and type your number into Printer play. Then make the lid again, so it picks up your number.
**[VISUAL]** Workspace settings, Workplane, Printer play field. Card: Lid video, fit test.

## PUT IT ON @1:55
**[NARRATION]**
To check the fit, I'll flip the cap over and lower it onto the jar. Then select the cap and turn on Transparent. You can see its thread wrapped around the jar's thread, all the way down.
**[VISUAL]** Cap flips and drops onto the jar (manual move). Transparent ticked; low orbit.

## THE LEAK PATH @2:10
**[NARRATION]**
Turn Transparent off, and open Section view, cutting front to back. Zoom in on the thread. The cap's thread sits in the jar's groove, with a small gap all round, so it can turn. That gap runs round and round the jar, a spiral path from the inside to the outside. Turn the jar over, and water can creep along it. These threads need room to turn freely, so tightening them isn't a reliable way to seal that path. The thread holds the cap on, and something else has to do the sealing.
**[VISUAL]** Section view, Y axis, keep back half, hide the cutting plane. Zoom on the thread cross-sections. Then a separate see-through 3D schematic with a blue helix labelled "possible leak path".

## THE GASKET @2:45
**[NARRATION]**
That something is a gasket, a flexible ring squeezed between the rim and the cap. Make a Tube, sixty nine point eight millimeters across, with a three point nine millimeter wall, so the hole in the middle is sixty two. Make it one and a half millimeters thick. It's just narrower than the inside of the cap, so it drops in flat, and wide enough to cover the sealing ridge we're about to add, all the way round.
**[VISUAL]** Tube; size 69.8; wall 3.9; height 1.5; black colour. The ring drops into the cap (section view).

## HARD TPU @3:10
**[NARRATION]**
I'm printing it in Bambu's TPU for AMS, a flexible filament that can go through their automatic filament changer. It's rated sixty eight on the Shore D scale. That's much harder than the common ninety five A TPU. Pressing a flat ring of it evenly across the whole rim takes a lot of force, and if the squeeze isn't even, water finds the spot that's loose.
**[VISUAL]** Card: TPU FOR AMS · SHORE 68D · HARDER THAN 95A. Flat ring on a flat rim, arrows pressing down, one low spot glowing.

## SEALING RIDGE @3:35
**[NARRATION]**
So instead of pressing the whole rim into the gasket, I'll press a thin line. Make another tube, sixty nine millimeters across, with a one millimeter wall, eight tenths of a millimeter tall. Lift it to seventy four point eight, so it starts just inside the top of the rim and stands six tenths of a millimeter proud. Then group it with the jar. The ridge has about half the area of the flat rim, so the same push from the cap gives roughly twice the pressure, which should help it press into a hard gasket.
**[VISUAL]** Tube 69, wall 1, height 0.8, Elevation 74.8; zoom on the ridge on top of the rim; Group with the jar. Section view: ridge under the gasket. Schematic load arrows (not measured).

## NO TPU? @4:05
**[NARRATION]**
If you can't print TPU for AMS, a softer ninety five A TPU, fed from an outside spool, should seal with less squeeze. No TPU at all? You can try a soft silicone gasket with the same inner and outer size. Check its thickness too, especially on the twist-lock.
**[VISUAL]** Card: SOFTER 95A TPU · OR A SILICONE GASKET · MATCH INSIDE, OUTSIDE AND THICKNESS. Calipers on a gasket.

## SCREW-TOP SQUEEZE @4:20
**[NARRATION]**
With a screw-top, how hard the ridge presses depends on how far you turn the cap. Hand tight is the goal. Crank it as hard as you can, and you can crush the gasket or strip the thread. [TIGHTEN: one line on how the real cap felt closing on the gasket.]
**[VISUAL]** Section view, cap lowered onto the gasket; overlay arrow "turn = squeeze". Real hands closing jar A.

## NO FLIP-TOP @4:35
**[NARRATION]**
One thing to leave off. Layerling can add a flip-top to a screw cap, but that's a second opening, and its flap just presses shut, with no gasket on it. For a jar that has to hold water upside down, keep the top solid.
**[VISUAL]** Flip-top checkbox shown, then unticked. Card: WATERTIGHT? SOLID TOP.

# PART 3 THE TWIST-LOCK JAR

## BAYONET @4:50
**[NARRATION]**
Now the second jar. Lid tool, Bayonet. Three lugs is the default, and on a jar this size, the twist to lock comes out at forty degrees. Layerling sizes the lugs from the jar's diameter, and the lugs and the ledges that catch them slope at forty five degrees underneath, so they're designed to print without supports. I'm setting the rim depth to ten millimeters, for a longer collar that keeps the cap straight. And the lid thickness goes to three, for a reason you'll see in a moment. Then add the same sealing ridge to this jar, at the same height, and group them.
**[VISUAL]** Second jar; Lid, Bayonet, Lugs 3, Turn 0 (automatic), Rim depth 10, Lid thickness 3, Top edge Rounded 1, Make lid. Zoom on a lug and an L-shaped slot. Second ridge: Tube 69, wall 1, height 0.8, Elevation 74.8, Group.

## A FIXED STOP @5:30
**[NARRATION]**
A bayonet behaves differently from a thread. Push the cap down, twist it, and it stops in the same place each time. A small rib behind each lug clicks past as it locks, so the cap resists turning back by itself. That means how far the ridge presses into the gasket is set by the design, not by your wrist. But right now there's nowhere for the gasket to go. With a ring sitting in the cap, the cap can't get down far enough to lock.
**[VISUAL]** Section view: cap pushed down and twisted (arrow overlay), the lug sliding onto the ledge past the detent rib. Label: FIXED LOCKING POSITION. Then a gasket added: the cap stops too high, red X.

## GASKET POCKET @6:00
**[NARRATION]**
So the cap gets a pocket. Make a cylinder seventy point two millimeters across and one point seven tall, and switch it to Hole. Lift it to one point five, then group it with the cap. That cuts a pocket one and a half millimeters deep into the inside of the top, and leaves one and a half millimeters of top behind it. That's why the lid needed to be three millimeters thick. The gasket sits in the pocket.
**[VISUAL]** Cylinder 70.2 x 1.7, Hole, Elevation 1.5; Group with the cap. Cap from above: the pocket ring; gasket drops in.

## THE SQUEEZE @6:30
**[NARRATION]**
Here's how the numbers work out. When the cap is locked, Layerling leaves three tenths of a millimeter of room in height, so it turns without binding. With that, the ridge overlaps the gasket by about three tenths of a millimeter. While you're pushing down to lock it, it's up to twice that. If it leaks at the rim, and the gasket isn't squeezed enough, try one a tenth or two thicker. Just check it still locks without forcing it.
**[VISUAL]** Section view zoom: cap top, pocket, gasket, ridge. Labels: "nominal overlap: ~0.3 mm locked, ~0.6 mm pushed down". Card: RIM LEAK? CHECK THE SEAT · TRY 0.1-0.2 mm THICKER · MUST STILL LOCK.

## RE-HOOK @7:00
**[NARRATION]**
Still coming up, the water test, and what happened without a gasket. But first, a quick check, and the settings that keep the walls from leaking.
**[VISUAL]** Quick teaser: two jars upside down on paper towels.

## PRINT CHECK @7:10
**[NARRATION]**
Put each cap back beside its jar, top down, clear the selection, and run Print check. It looks for thin walls, floating parts, and overhangs. It flagged a small overhang inside the bayonet cap, in the lug slots. So I sliced everything in Bambu Studio with supports switched on, and the slicer still didn't add any, on any part. That's the slicer's prediction. The real print shows how those slots come out.
**[VISUAL]** Caps moved back beside the jars; Print check results panel. Bambu Studio with supports enabled (settings visible): no support in the preview. Close-up of the printed slot undersides.

## THE WALLS @7:40
**[NARRATION]**
A perfect seal on the lid won't help if water gets out through the sides. I covered this in my plant pot video. A printer builds a part from flattened lines of filament. Tiny gaps can stay between the lines, at the seam where each layer starts, or where the floor meets the wall. The biggest fix is more walls, so water has to get through several lines instead of one or two. Add a few more bottom layers too. I printed both jars in PETG, with four walls and five bottom layers. [SETTINGS-CONFIRM] PETG is what I used for the saucer in that video, and it held water there. The extra walls give it more margin.
**[VISUAL]** Bead drawing from the plant pot video (three leak paths). Slicer card: PETG · WALL LOOPS 4 · BOTTOM SHELL LAYERS 5. Card: Plant pot video.

## PRINTING @8:15
**[NARRATION]**
Export the jars, caps and gaskets, and send them to your slicer. [PRINT: slicer time and grams for the jars and caps in PETG, and the gaskets in TPU.] Print the gaskets on their own plate, with Bambu's TPU for AMS profile. Use dry filament for both, because damp filament can leave tiny bubbles and gaps in the lines. And check the top of the sealing ridge. If the seam leaves a little bump there, trim it flat.
**[VISUAL]** Export; real P2S timelapse of the jars; gaskets coming off the plate. Slicer card with [PRINT] numbers, labelled "slicer estimate". Close-up of the ridge top.

## SEAT THE GASKET @8:40
**[NARRATION]**
Before you close a jar the first time, check both faces of the gasket and the seat in the cap for rough lines or gaps. They need to seal too. Then press the gasket into the cap with your thumb, all the way round, so it lies flat. A twisted gasket, or one caught on the thread, can leave a leak path even when the design is right. On the twist-lock, it sits down in its pocket, which keeps it centred.
**[VISUAL]** Close-ups of both gasket faces and the cap seat. Real hands pressing the black ring into each cap. Close-up: ring flat in the bayonet cap's pocket.

## THE TEST @9:05
**[NARRATION]**
Then the test. The paper towel is the judge here, because even a few drops show up on it, especially coloured ones. I filled both jars about three quarters full, with a drop of food colouring in the water, and closed them. I dried the outside of each one, and gave each its own towel. Then I stood them upside down for [TEST-TIME]. [TEST-A: what the screw-top did.] [TEST-B: what the twist-lock did.] [NO-GASKET: the screw-top closed without a gasket.]
**[VISUAL]** Real clips: filling with coloured water, closing both, drying the outside, flipping each onto its own labelled towel, timer card, lifting each jar, close-up of each towel. Card: QUICK CHECK, NOT A LONG-TERM TEST.

## WHICH ONE @9:45
**[NARRATION]**
So which one? A screw-top lets you keep turning until it seals, so it's forgiving if the gasket comes out a little thin. A twist-lock takes a short turn and closes to the same position each time. But the gasket thickness still matters. [TWIST: one line on how the twist-lock felt to close.] [RESULT-LINE: which one you'd use for what, from the test.]
Whichever lid you pick, remember there are two leaks to stop. The gasket seals the lid, and the extra walls seal the jar. If it's going to hold a liquid, or it might tip over in a bag, you want both. For dry things like screws or beads, the gasket matters most, so nothing spills if it gets knocked over. And if it always stands upright with a lid that just keeps the dust out, like a pot liner, extra walls on their own will do.
**[VISUAL]** Cheat sheet: SCREW-TOP · turn to tighten · forgiving. TWIST-LOCK · short turn · fixed locking position · gasket thickness matters. Then a 3-row table card: LIQUIDS / MIGHT TIP → GASKET + EXTRA WALLS · DRY THINGS → GASKET · STANDS UPRIGHT, DUST LID → EXTRA WALLS.

## TIPS @10:15
**[NARRATION]**
A few last tips. Print a couple of spare gaskets while you're at it, one at one and a half millimeters and one a bit thicker, so you've got another thickness to test. Don't seal fizzy drinks or anything fermenting in it, because the gas can build up more pressure than a printed jar is made for. Keep the gasket and the rim clean, because a single hair or crumb can let water past. Test every new jar over the sink before you trust it with anything that matters. And if it's going to hold food or drink, the gasket touches it too, so check both filaments. My food safe video covers that.
**[VISUAL]** Cards: SPARE GASKETS · NO FIZZY OR FERMENTING CONTENTS · CLEAN RIM · TEST OVER THE SINK · FOOD? SEE THE FOOD SAFE VIDEO.

## OUTRO @10:50
**[NARRATION]**
A thread to hold the cap, a gasket to seal it, and a thin ridge to help a hard TPU press in. What would you keep in a jar like this? Tell me in the comments. If this helped, give it a like, share it with someone whose prints always leak, and subscribe for more designs you can make in Layerling.
**[VISUAL]** Both jars side by side on their towels (the real result); LIKE / SHARE / SUBSCRIBE. End screen: lid video + plant pot video.

CHAPTERS (estimated, recompute from the .srt): 0:00 Intro · 0:40 The jar · 1:05 Screw on · 2:10 The leak path · 2:45 The gasket · 3:35 Sealing ridge · 4:50 Bayonet · 6:00 Gasket pocket · 7:10 Print check · 7:40 Watertight walls · 9:05 The water test · 9:45 Which one
Titles: "Watertight 3D Printed Jars: Screw-Top vs Twist-Lock" · "Why Printed Jar Lids Leak (and the Fix)" (lead with this if both jars stay dry) · "I Water-Tested a Screw Cap and a Bayonet Cap"
Thumbnail text: DOES IT LEAK?
Tags: watertight 3D printed jar, 3D printed screw cap, bayonet lid, TPU gasket, Layerling
