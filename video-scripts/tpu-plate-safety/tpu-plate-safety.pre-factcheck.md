# How to Print and Release Flexible TPU Without Ruining Your Plate (Long, ~10 min)

Voice: Azure en-GB-Ryan:DragonHDLatestNeural, rate +10% (azure_narrate.py). Style: sketch scenes + Lottie icon pop-ins.
STATUS: DRAFT, awaiting fact check (2 split checkers + 1 second-opinion checker). Letter names written "P-E-I", "A-M-S", "P-L-A" so the voice spells them.

---

## HOOK (0:00–0:30)
**[NARRATION]**
You just printed a perfect TPU phone case. It's soft, it bends, it fits like a glove. Then you try to pull it off the plate, and it doesn't pop free like P-L-A would. It stretches, it holds on, and when it finally lets go, there's a shiny scar in your build plate where a piece of the coating used to be. TPU is one of the most fun filaments you can print. It's also one of the easiest ways to wreck a plate.
**[VISUAL]** Rubbery phone case on a plate; stick figure pulls; the case stretches, then lets go, leaving a torn patch. *Pop-in: warning sign.*

## SETUP (0:30–1:15)
**[NARRATION]**
In this video we'll go through why TPU behaves so differently, how the number on the spool changes everything, which plates TPU is safe on and which ones it can ruin, and the simple release layer that protects your plate. Then we'll cover the bed and printer settings that keep it from jamming, including a few notes for Snapmaker owners, and the right way to get a finished print off without tearing anything. And if something's already stuck, you'll see what to do before you make it worse. (pause) Keep one question in mind. The things that make TPU so useful are exactly what make it dangerous for your plate. Why is that? We'll come back to it at the end.
**[VISUAL]** Checklist icons: spool with a number, plate, glue stick, thermometer, printer, peel arrow. A question mark over a stretchy part.

## WHAT MAKES TPU DIFFERENT (1:15–2:10)
**[NARRATION]**
TPU is a flexible filament. It sticks to itself really well, so layers bond strongly and parts come out tough. It also barely warps, so it rarely lifts at the corners the way A-B-S can. But that same stickiness goes for your build plate too. And here's where it gets tricky. With P-L-A, you flex a spring steel sheet and the stiff print pops free. TPU just bends along with the sheet. There's no snap, so the usual trick doesn't work, and people end up pulling harder and harder.
**[VISUAL]** TPU layers fusing; a PLA part pops off a flexed sheet while a TPU part bends right along with it. *Pop-in: bulb.*

## WHICH TPU ARE YOU PRINTING? (2:10–3:30)
**[NARRATION]**
Not all TPU is the same, and the number on the spool changes the rules. That number is the hardness on the Shore scale, and on the A scale, lower means softer. Ninety-five A is the firm, easy one, about as firm as a phone case, and it's where most people start. Ninety A and eighty-five A are softer and more rubbery, and they're much harder to feed. Bambu Lab says its own eighty-five A and ninety A aren't compatible with the A-M-S or the A-M-S lite, so they go on the external spool holder. Seventy-five A is softer still, close to a rubber band. Bambu's TPU seventy-five A doesn't even come in the usual one point seven five millimeter size. It's a thicker two point eight five millimeter filament made for a specific Bambu printer with a dedicated hot end, so it isn't something you can load into an A1 or a P2S. At the other end, Bambu's TPU for A-M-S is a much harder grade, sixty-eight on the Shore D scale. It's made to feed through the A-M-S, but it's a lot stiffer, so don't expect it to feel like a soft phone case. As a rule, the softer the TPU, the slower you print, and the shorter the path from the extruder to the nozzle needs to be.
**[VISUAL]** Hardness ladder: 75A (rubber band) → 85A → 90A → 95A (phone case) → 68D "TPU for AMS" (much stiffer). AMS with an X over 85A/90A; external spool holder with a check. 75A spool tagged "2.85 mm – special printer only". *Pop-ins: cross, check.*

## WHICH PLATES ARE SAFE (3:30–4:30)
**[NARRATION]**
So let's go plate by plate. Smooth P-E-I is the risky one. Prusa says TPU can stick to it so strongly that it damages the sheet when you pull it off, and they don't recommend smooth sheets for TPU without a separating layer. Textured P-E-I is the usual pick. Those little bumps mean less surface for the TPU to grab, so it releases more easily, and that's what most printers ship with now. Bambu's special Cool Plate SuperTack is a hard no. Bambu specifically warns never to print TPU on it, because TPU can damage that coating. And glass with a release layer can work too, since the print won't fuse to bare glass the way it can to P-E-I. Whatever plate you have, check its maker's chart before your first TPU print. It takes a minute, and it might save you a plate.
**[VISUAL]** Four plates: smooth PEI (warning), textured PEI (check), SuperTack (big X), glass + glue (check); maker's chart pinned up. *Pop-ins: warning sign, check, cross.*

## THE RELEASE LAYER (4:30–5:25)
**[NARRATION]**
The simplest plate protector is a glue stick. A thin, even layer gives the TPU something to stick to that isn't your plate. When it's time to remove the print, the part lets go at the glue layer instead of tearing the coating underneath. Prusa recommends exactly this if you print TPU on a smooth sheet, and Bambu lists glue for its softer eighty-five A and ninety A. On textured plates with ninety-five A, most people don't need it, but if your TPU ever grips harder than you'd like, add a thin layer anyway. Keep it thin. Big wet streaks leave lumps on the bottom of your part. And because glue stick is water-washable, cleanup afterward is just warm water and a little dish soap. (pause) Now, the glue protects the plate. The next part is getting TPU to print at all.
**[VISUAL]** Glue stick swiping a thin layer; cutaway PLATE / GLUE / TPU with a "breaks here" arrow at the glue; sink rinse. *Pop-in: check.*

## DIAL IN THE BED (5:25–6:15)
**[NARRATION]**
TPU doesn't want a hot bed. For its ninety-five A, Bambu suggests somewhere around ninety-five to a hundred and fifteen Fahrenheit, that's about thirty-five to forty-five Celsius. For the softer eighty-five A and ninety A, it goes even cooler, around eighty-six to ninety-five Fahrenheit, that's thirty to thirty-five Celsius, with glue. A hotter bed makes the bond even stronger and can make the bottom layers squishy. Always start from your filament maker's numbers, since different TPUs vary a lot. If you print on an enclosed printer like the P2S, crack the door open or lift the top lid, because trapped heat can soften TPU in the wrong places. And because TPU doesn't warp much, you usually don't need a brim. (pause) Coming up, the mistake that jams more TPU prints than anything else. It isn't the plate at all.
**[VISUAL]** Two thermometer labels: "95A: 95–115°F / 35–45°C" and "85A/90A: 86–95°F / 30–35°C + glue"; enclosed printer door opening, heat escaping; brim crossed off. *Pop-in: clock.*

## PRINT IT WITHOUT A JAM (6:15–7:15)
**[NARRATION]**
Soft filament behaves like a wet noodle. Push it too hard and it buckles before it ever reaches the nozzle. That's why TPU likes slow print speeds, and why printers with the extruder right above the hot end, called direct drive, handle it much better than ones that push filament down a long tube. Feed soft TPU from the external spool holder unless its maker says it's A-M-S compatible. Skip the point two nozzle too, because the tiny hole jams easily, and Bambu lists TPU as not recommended in one. Keep retractions short or off, since pulling soft filament back and forth is another way to jam it. And dry your TPU before printing. It soaks up moisture from the air, and wet TPU strings and bubbles.
**[VISUAL]** Noodle buckling in a tube; direct-drive vs long-tube diagrams; external spool holder with a check; 0.2 nozzle crossed out; filament dryer. *Pop-ins: cross, check, drop.*

## ON A SNAPMAKER PRINTER (7:15–8:05)
**[NARRATION]**
If you're on a Snapmaker, the same rules apply, with a few specifics. Snapmaker sells two TPUs of its own, a ninety-five A H-F and a ninety A, and Snapmaker's version of Orca Slicer has profiles tuned for both, so start with those. For the U1, Snapmaker's guidance points to TPU of ninety A and firmer, because softer grades can buckle in the extruder. Snapmaker also suggests feeding TPU by hand instead of through the automatic loading path, since soft filament can bend along the way. Skip the point two nozzle, which Snapmaker lists as not recommended for its ninety-five A, and keep the spool dry and sealed. The U1 prints on a flexible steel sheet with a P-E-I surface, so everything about plates in this video applies there too.
**[VISUAL]** Snapmaker-style printer; two spools "95A HF" and "90A" with Orca profiles; "90A AND FIRMER" tag; hand feeding filament; 0.2 nozzle crossed out; sealed dry box. *Pop-ins: check, cross.*

## GETTING IT OFF SAFELY (8:05–8:55)
**[NARRATION]**
Now for the moment that ruins most plates. First, wait. Let the plate cool all the way down before you try anything. Then take the plate off the printer and set it on the bench. Instead of yanking straight up, find a corner and peel slowly, low and close to the plate, rolling the print back on itself like a sticker. That spreads the force out, instead of putting it all on one tiny spot of coating. If a corner won't start, slide a plastic scraper just under the edge, gently, never a metal blade. And if you feel the coating start to lift with the print, stop right there. Pulling harder is how a small problem turns into a torn plate.
**[VISUAL]** Clock while plate cools; hand peeling a TPU part from the corner at a low angle, rolling it back; force arrows spread across the bottom; plastic scraper sliding under; metal blade crossed out; STOP sign. *Pop-ins: clock, check, cross.*

## IF IT'S ALREADY STUCK (8:55–9:40)
**[NARRATION]**
So what if it's already welded on? Don't keep pulling. If you printed on glue, glue stick washes off with warm water, so a little time under the warm tap with a drop of dish soap can soften the glue layer, and the part should peel more easily. Just don't leave the plate sitting in water, since some sheets aren't waterproof. If there's no glue, work slowly around the edges with a plastic scraper and keep peeling low. Afterward, check the plate under a bright light. If a patch of coating came off, prints will keep failing right over that spot. On a double-sided plate, you can flip to the other side. If not, a new plate may be the only real fix.
**[VISUAL]** Stuck part; warm water running over the edge, part peels; plastic scraper working around the edge; flashlight showing a torn patch; plate flips. *Pop-in: drop, then bulb.*

## THE TPU CHECKLIST (9:40–10:10)
**[NARRATION]**
Here's the short version. Know your hardness, and feed the soft stuff from outside the A-M-S. Print on textured P-E-I, or add glue on smooth, and never on SuperTack. Keep the bed cool and the door open on an enclosed printer. Print slow, skip the point two nozzle, and dry the spool. When it's done, wait for the plate to cool, then peel low and slow.
**[VISUAL]** Checklist board ticking off each line. *Pop-in: star.*

## PAYOFF (10:10–10:35)
**[NARRATION]**
So, back to the question from the start. Why are the best things about TPU so dangerous for your plate? Because TPU grips and stretches. That grip is what makes layers bond so well and parts so tough. And the stretch is why it doesn't pop off when you flex the sheet. It holds on and pulls, and the weakest thing in that tug-of-war is your plate's coating. Give it the right surface and a little glue, and you get all of the good parts and none of the scars.
**[VISUAL]** Tug-of-war between TPU and the plate coating; the glue layer steps in and takes the strain.

## OUTRO (10:35–10:55)
**[NARRATION]**
Next time you print something squishy, think about the plate before you hit print. What's the coolest thing you've made with TPU? Tell me in the comments, and subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** TPU items pop in: phone case, gasket, bumper, tire; subscribe button. *Pop-in: heart.*
