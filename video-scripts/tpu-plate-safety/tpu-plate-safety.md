# How to Print and Release Flexible TPU Without Ruining Your Plate (Long, ~10 min)

Voice: Azure en-GB-Ryan:DragonHDLatestNeural, rate +10% (azure_narrate.py). Style: sketch scenes + Lottie icon pop-ins.
STATUS: fact-checked 2026-11-08 (2 split checkers + 1 second-opinion checker), fixes applied. Letter names written "P-E-I", "A-M-S", "P-L-A" so the voice spells them.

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
TPU is a flexible filament. It sticks to itself really well, so layers bond strongly and parts come out tough. It also barely warps, so it rarely lifts at the corners the way A-B-S can. But it grips your build plate hard too. And here's where it gets tricky. With P-L-A, you flex a spring steel sheet and the stiff print pops free. TPU mostly just bends along with the sheet. There's often no snap, so the usual trick doesn't work, and people end up pulling harder and harder.
**[VISUAL]** TPU layers fusing; a PLA part pops off a flexed sheet while a TPU part bends right along with it. *Pop-in: bulb.*

## WHICH TPU ARE YOU PRINTING? (2:10–3:30)
**[NARRATION]**
Not all TPU is the same, and the number on the spool changes the rules. That number is the hardness on the Shore scale, and on the A scale, lower means softer. Ninety-five A is the firm, easy one, about as firm as a phone case, and it's where most people start. Ninety A and eighty-five A are softer and more rubbery, and they're much harder to feed. In fact, Bambu lists its eighty-five A as not compatible with its A series printers, so on an A1, ninety A is as soft as Bambu's own TPU goes. Seventy-five A is softer still, closer to the rubbery feel of a running shoe sole. Bambu's TPU seventy-five A doesn't even come in the usual one point seven five millimeter size. It's a thicker two point eight five millimeter filament that only runs on Bambu's H-3-C with a dedicated hot end, so it isn't something you can load into an A1 or a P2S. At the other end, there's Bambu's TPU for A-M-S. It's rated sixty-eight on the Shore D scale. The D scale is a different ruler made for harder materials, and ninety-five A is only about forty-five D, so sixty-eight D is a lot stiffer than anything else here. As a rule, the softer the TPU, the slower you print, and the shorter the path from the extruder to the nozzle needs to be.
**[VISUAL]** Hardness ladder: 75A (shoe sole) → 85A → 90A → 95A (phone case); separate D-scale ruler with 68D "TPU for AMS" far stiffer (95A ≈ 45D). A1 with "85A ✗". 75A spool tagged "2.85 mm, H3C only". *Pop-ins: cross, check.*

## WHICH PLATES ARE SAFE (3:30–4:30)
**[NARRATION]**
So let's go plate by plate. Smooth P-E-I is the risky one. Prusa says soft TPU can stick to it so strongly that it damages the sheet when you pull it off, and it says to use a separating layer on smooth and satin sheets. Textured P-E-I is the usual pick, and it's the plate that comes with the P2S. Those little bumps mean less surface for the TPU to grab, so it usually releases more easily. It's safer, though, not bulletproof. Hackaday covered tests where TPU welded itself to a textured plate when the glue was skipped. Bambu's Cool Plate SuperTack is a hard no. The plate's own page says printing TPU on it will damage it, so even if you see SuperTack listed somewhere else, trust the plate's own warning. And if you're on glass, never print TPU on it bare. It can grab so hard it pulls little chips out of the glass, so always put glue down first. Whatever plate you have, check its maker's chart before your first TPU print.
**[VISUAL]** Four plates: smooth/satin PEI (warning), textured PEI (check, small "safer, not bulletproof"), SuperTack (big X), glass (X when bare, check with glue); maker's chart pinned up. *Pop-ins: warning sign, check, cross.*

## THE RELEASE LAYER (4:30–5:25)
**[NARRATION]**
The simplest plate protector is a glue stick. A thin, even layer gives the TPU something to stick to that isn't your plate. When it's time to remove the print, the part lets go at the glue layer instead of tearing the coating underneath. Prusa recommends exactly this on smooth and satin sheets, and Bambu lists glue on the spec sheets for its own TPUs, even the firmer ninety-five A. On textured plates, plenty of people skip it, but since TPU can still weld itself to textured, a thin swipe of glue is cheap insurance. Keep it thin. Big wet streaks leave lumps on the bottom of your part. And because glue stick is water-washable, cleanup afterward is just warm water and a little dish soap. (pause) Now, the glue protects the plate. The next part is getting TPU to print at all.
**[VISUAL]** Glue stick swiping a thin layer; cutaway PLATE / GLUE / TPU with a "breaks here" arrow at the glue; sink rinse. *Pop-in: check.*

## DIAL IN THE BED (5:25–6:15)
**[NARRATION]**
TPU doesn't want a hot bed. Bambu's TPU spool sheets, including the ninety-five A H-F, the ninety A and the eighty-five A, list about eighty-six to ninety-five Fahrenheit, that's thirty to thirty-five Celsius, with glue. Bambu's plate chart goes a little warmer for TPU, up to about a hundred and thirteen Fahrenheit, that's forty-five Celsius. A hotter bed makes the bond even stronger and can make the bottom layers squishy. And don't mash the first layer down hard like you would with P-L-A, because extra squish just means extra grip. Always start from your filament maker's numbers, since different TPUs vary a lot. If your bed ever runs above that hundred and thirteen Fahrenheit on an enclosed printer like the P2S, Bambu says to open the door or lift the top glass, especially in a warm room, because trapped heat can soften TPU before it reaches the nozzle. And because TPU doesn't warp much, you usually don't need a brim. (pause) Coming up, the mistake that jams more TPU prints than anything else. It isn't the plate at all.
**[VISUAL]** Thermometer label "86–95°F / 30–35°C + glue" with a faint top mark "113°F / 45°C max"; squished vs gentle first layer; enclosed printer door opening above 113°F; brim crossed off. *Pop-in: clock.*

## PRINT IT WITHOUT A JAM (6:15–7:15)
**[NARRATION]**
Soft filament behaves like a wet noodle. Push it too hard and it buckles before it ever reaches the nozzle. That's why softer TPU likes slow print speeds, and why printers with the extruder right above the hot end, called direct drive, handle it much better than ones that push filament down a long tube. The high-flow grades, the ones marked H-F, are built to print faster, but still start slow. On a Bambu, feed TPU from the external spool holder unless the spool says it's made for the A-M-S. Bambu says even its ninety-five A is too soft for the A-M-S and the A-M-S lite. The newer A-M-S H-T can take its eighty-five A and ninety A, but only if you follow Bambu's feeding steps exactly. Skip the point two nozzle too. Bambu's own chart says the clog risk is extremely high. Keep retractions short or off, since pulling soft filament back and forth is another way to jam it. And dry your TPU before printing. Bambu says seventy Celsius, that's a hundred and fifty-eight Fahrenheit, for eight hours. Wet TPU strings and bubbles.
**[VISUAL]** Noodle buckling in a tube; direct-drive vs long-tube diagrams; AMS with X over 85A/90A/95A, "TPU for AMS" check; external spool holder check; 0.2 nozzle crossed out; filament dryer "158°F / 70°C · 8 h". *Pop-ins: cross, check, drop.*

## ON A SNAPMAKER PRINTER (7:15–8:05)
**[NARRATION]**
If you're on a Snapmaker U1, the same rules apply, with a few specifics. For the U1, Snapmaker offers two TPUs of its own, a ninety-five A H-F and a ninety A, and Snapmaker Orca has profiles tuned for both, so start with those. Anything softer than ninety A is outside what Snapmaker tests. Snapmaker is blunt about loading. Load TPU by hand, and don't use the automatic feeder. It also says to skip the point two nozzle for both of its TPUs, and to keep the spool dry and sealed for the whole print. Its own drying guidance is about six hours at roughly a hundred and fifty to a hundred and sixty Fahrenheit, that's about sixty-five to seventy Celsius. The U1 prints on flexible steel plates with a P-E-I surface, and Snapmaker lists both of its TPUs as fine on them, so everything about plates in this video applies there too. And when a TPU part is hard to remove, Snapmaker suggests spraying a little alcohol right where the part meets the plate while you peel.
**[VISUAL]** Snapmaker U1-style printer; two spools "95A HF" and "90A" with Orca profiles; hand feeding filament, auto-feeder crossed out; 0.2 nozzle crossed out; sealed dry box; alcohol spray at the part edge. *Pop-ins: check, cross.*

## GETTING IT OFF SAFELY (8:05–8:55)
**[NARRATION]**
Now for the moment that ruins most plates. First, wait. Let the plate and the part cool all the way down to room temperature before you try anything. On a textured sheet, Prusa says TPU usually lets go by itself once it's cool. Just don't throw the sheet in the freezer to speed things up, because Prusa says never to do that. Then take the plate off the printer and set it on the bench. Instead of yanking straight up, find a corner and peel slowly, low and close to the plate, rolling the print back on itself like a sticker. That spreads the force out, instead of putting it all on one tiny spot of coating. If a corner won't start, slide a plastic scraper just under the edge, gently, and never dig in with a metal blade. And if you feel the coating start to lift with the print, stop right there. Pulling harder is how a small problem turns into a torn plate.
**[VISUAL]** Clock while plate cools; freezer with a big X; hand peeling a TPU part from the corner at a low angle, rolling it back; force arrows spread across the bottom; plastic scraper sliding under; metal blade digging crossed out; STOP sign. *Pop-ins: clock, check, cross.*

## IF IT'S ALREADY STUCK (8:55–9:40)
**[NARRATION]**
So what if it's already welded on? Don't keep pulling. Prusa's trick is to heat the bed back up to printing temperature for a few minutes, then let it cool all the way down again, and a stubborn part often lets go on its own. A little isopropyl alcohol wicked in under a lifted edge helps too. If you printed on glue, glue stick washes off with warm water, so a little time under the warm tap with a drop of dish soap can soften the glue layer, and the part should peel more easily. Just don't leave the plate sitting in water, since some sheets aren't waterproof. Afterward, check the plate under a bright light. If a patch of coating came off, prints may not stick well over that spot anymore. On a double-sided plate, you can flip to the other side. If not, a new plate may be the only real fix.
**[VISUAL]** Stuck part; bed warming then cooling with a clock; alcohol dripping under a lifted edge; warm water over the glued edge, part peels; flashlight showing a torn patch; plate flips. *Pop-ins: clock, drop, bulb.*

## THE TPU CHECKLIST (9:40–10:10)
**[NARRATION]**
Here's the short version. Know your hardness, and on a Bambu, feed TPU from outside the A-M-S unless the spool says it's made for it. Print on textured P-E-I with a thin swipe of glue, or always glue on smooth, satin and glass, and never on SuperTack. Keep the bed cool and the first layer gentle. Print slow, skip the point two nozzle, and dry the spool. When it's done, wait for the plate to cool, then peel low and slow.
**[VISUAL]** Checklist board ticking off each line. *Pop-in: star.*

## PAYOFF (10:10–10:35)
**[NARRATION]**
So, back to the question from the start. Why are the best things about TPU so dangerous for your plate? Because TPU grips and stretches. That grip is what makes layers bond so well and parts so tough. And the stretch is why it doesn't pop off when you flex the sheet. It holds on and pulls, and the weakest thing in that tug-of-war is your plate's coating. Give it the right surface and a little glue, and you get all of the good parts and a lot fewer scars.
**[VISUAL]** Tug-of-war between TPU and the plate coating; the glue layer steps in and takes the strain.

## OUTRO (10:35–10:55)
**[NARRATION]**
Next time you print something squishy, think about the plate before you hit print. What's the coolest thing you've made with TPU? Tell me in the comments, and subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** TPU items pop in: phone case, gasket, bumper, tire; subscribe button. *Pop-in: heart.*
