# 7 Print Fails and What Each One Is Telling You (Long, ~9 min)

Voice: af_heart+af_kore (50/50 blend), speed 1.3. Style: sketchbook, 16:9.

## HOOK (0:00–0:25)
**[NARRATION]**
You start a print before bed. In the morning, there's no part. There's a big tangle of plastic on the bed, and the nozzle is still drawing loops in the air. Almost everyone who owns a printer has woken up to this at least once. The good news is that a failed print isn't random. Every one leaves clues, and once you can read them, you'll know exactly what to change.
**[VISUAL]** A stick figure in pajamas walks up to the printer, coffee in hand, and finds a nest of plastic spaghetti. The mug drops.

## SETUP (0:25–0:50)
**[NARRATION]**
We're counting down seven of the most common print fails. For each one, you'll see what it looks like, what's going on inside the printer, and how to fix it. Some fixes are one setting in the slicer. Some are a two-minute clean.
Seven fails sounds like a lot to remember. By the end, though, you'll see that most of them come back to just two causes, and two simple habits that prevent them.
**[VISUAL]** Seven failed parts line up on a shelf with question-mark tags. Two empty boxes labeled "?" and "?" sit at the end.

## #7 GHOSTING (0:50–1:42)
**[NARRATION]**
Number seven is ghosting, sometimes called ringing. Look closely at a flat wall right after a sharp corner or a raised letter, and you'll see faint ripples, like an echo of the shape.
A lot of people blame the filament for this. It's really the printer shaking. Every time the print head changes direction fast, the frame wobbles for a moment, and the nozzle draws that wobble right into the wall.
So the fixes are all about the machine. Slow down the outer walls, or lower the acceleration in your slicer, which is how hard the head speeds up and stops. Tighten loose belts and screws. Put the printer on a heavy, solid table instead of a wobbly one.
Many newer printers also have a vibration check built in. They shake themselves on purpose, measure how the frame responds, and then adjust their moves to cancel most of the ripple. If yours has it, run it again after you move the printer.
Ghosting is mostly a looks problem. The next one can stop your parts from fitting together.
**[VISUAL]** A wall with ripples after a letter "A". A "MYTH: FILAMENT" tag gets crossed out. The head jerks and the frame wiggles. The printer moves onto a solid bench and the ripples fade.

## #6 ELEPHANT FOOT (1:42–2:37)
**[NARRATION]**
Number six is elephant foot. The bottom few layers bulge out wider than the rest of the part, like it's standing in a little puddle of plastic.
Say you print a box and a lid that are supposed to snap together. Everything measures right, except the bottom edge is a fraction of a millimeter too wide, and the lid won't go on.
Two things usually cause it. Either the nozzle sits too close to the bed on the first layer, so that layer gets squished and spreads out, or the bed is hot enough to keep the bottom layers soft while the rest of the print presses down on them.
To fix it, raise the nozzle a tiny bit for the first layer. That setting is usually called Z offset. You can also drop the bed temperature a few degrees. Most slicers have an elephant foot setting too, which shrinks the very bottom layer slightly to make up for the bulge. And if you design your own parts, a small bevel on the bottom edge hides it completely.
**[VISUAL]** A box with a flared base. An elephant foot stomps down beside it. The lid won't fit and a red X appears. The nozzle lifts a hair, the base straightens and the lid clicks on.

## #5 STRINGING (2:37–3:45)
**[NARRATION]**
Number five is stringing. Thin hairs stretch between the separate parts of your print, like a spider moved in overnight.
It happens during travel moves, when the nozzle hops across an open gap without printing. Melted plastic keeps oozing out of the tip, and the nozzle drags it along into a string. PETG is famous for this.
Start with temperature. Hotter plastic is runnier, so it oozes more. Try lowering the nozzle about ten degrees Fahrenheit, that's around five Celsius. Better yet, print a temperature tower. It's a small test tower that steps the temperature down every few layers, so you can see which level comes out cleanest.
Then look at retraction. That's when the printer pulls the filament back a little before a travel move, so less plastic leaks out. A bit more distance or speed often helps.
If stringing suddenly got worse on a spool that used to print fine, the filament has probably soaked up water from the air. You might even hear little pops at the nozzle. That's the water boiling. Drying the spool usually fixes it. For PLA, that's around a hundred and twenty Fahrenheit, about fifty Celsius, for a few hours in a filament dryer.
For strings that are already there, a quick pass with a heat gun shrinks most of them away.
**[VISUAL]** Two towers joined by cobweb strings, with a cartoon spider. The nozzle drips as it crosses the gap. A temperature tower shows the strings thinning level by level. A spool pops and crackles, then goes into a dryer labeled "120°F / 50°C".

## #4 UNDER-EXTRUSION (3:45–4:47)
**[NARRATION]**
Number four is under-extrusion. Picture a print that starts out great. Then, about halfway up, the walls start looking thin and see-through, there are gaps between the lines, and the top layer has holes in it. The printer thinks it's pushing out the right amount of plastic, and less is actually coming out.
Start with the simple stuff. Go look at the spool. If the filament is tangled or snagging on its way in, the extruder can't pull it through. That alone explains a lot of halfway-up failures.
Next, listen. A clicking sound from the extruder means its gear is slipping on the filament, usually because something further down is blocked. That points to a partial clog. A cold pull clears most of them. You heat the nozzle, push filament in, let it cool partway, then pull it out, and the gunk comes out stuck to the tip. If that doesn't work, nozzles are cheap, so just swap in a new one.
And watch your speed. The hot end can only melt so much plastic per second. Print faster than that and it falls behind, even with a perfect nozzle.
Wet filament can cause under-extrusion too. Keep that in mind, because it comes back at the end.
**[VISUAL]** A tower prints fine, then goes gappy halfway up. The camera pans to a tangled spool. A "click click" bubble comes from the extruder. A cold pull drags a gunky tip out. A new nozzle swaps in.

## MID-VIDEO RE-HOOK (4:47–4:55)
**[NARRATION]**
That's four down. The last three are the ones that can wreck a whole print, and number one is the one almost everybody has run into.
**[VISUAL]** The countdown board flips to "3". The spaghetti nest from the hook peeks in from the edge of the frame.

## #3 LAYER SHIFT (4:55–5:55)
**[NARRATION]**
Number three is layer shift. Partway up, the whole print suddenly steps sideways, like a stack of books somebody bumped. Everything below the shift looks fine, and everything above it looks fine. It's just in the wrong place.
One of the motors skipped. Most printers know where the nozzle is by counting motor steps, and they can't tell when a step gets lost. So the printer keeps going, totally confident, in the wrong spot.
There are a few usual reasons. A belt has gotten loose and slips. A tiny screw on a motor pulley has worked loose. You're printing faster than the motors can handle. Or the nozzle crashed into something, often a corner of the part that curled up.
To check, turn the printer off and slowly push the print head by hand in each direction. It should glide smoothly with no tight spots. Then pluck each belt like a guitar string. It should feel firm and give a little twang, not flop.
Tighten what's loose, bring the speed down a notch, and keep an eye out for curled corners. Those curled corners are where number two starts.
**[VISUAL]** A tower jogs sideways mid-print. A stack of books slides. A hand pushes the print head along its rails. A finger plucks a belt and a "twang" appears. The nozzle clips a curled corner.

## #2 WARPING (5:55–7:00)
**[NARRATION]**
Number two is warping. The corners of your part lift off the bed while it's still printing, and the bottom ends up curved like a potato chip.
Plastic shrinks as it cools. Each new layer cools and pulls inward, and that pull adds up across the whole part. Big flat parts get it worst, and the corners give first because that's where the pull is strongest.
Material matters a lot. PLA shrinks fairly little, so it mostly warps on big parts or a dirty bed. ABS and ASA shrink a lot more, and they're the classic warpers. Nylon is right up there with them.
Start with a clean bed. The oil from your fingers is enough to make plastic let go, so wash the plate with dish soap and water now and then, and try not to touch it. Make sure the bed is at the right temperature for your plastic. For PLA, that's usually around a hundred and forty Fahrenheit, about sixty Celsius.
Then add a brim. It's a thin ring of plastic printed around the bottom of the part that gives the corners more to hold on to, and it peels off afterward.
Watch out for drafts, too. An air conditioner or a fan blowing across the printer can be enough to start a curl. For ABS and ASA, an enclosure keeps the air around the print warm, so it cools slowly and evenly.
**[VISUAL]** A flat plate's corners curl into a potato chip shape. Side-by-side: PLA curls a little, ABS curls a lot. A fingerprint smudge gets washed off with soap and a sponge. The bed shows "140°F / 60°C". A brim ring appears. A fan's breeze lifts a corner. An enclosure drops over the printer.

## #1 SPAGHETTI (7:00–8:03)
**[NARRATION]**
And number one is the bird's nest from the start. Spaghetti happens when the part comes loose from the bed or tips over, and the printer has no idea. It just keeps going, laying plastic onto thin air, layer after layer, until it's a big tangled mess. Sometimes the mess even wraps around the hot end, and that's a much bigger cleanup job.
Most of the time it starts with grip. The first layer didn't stick well, the part warped a little, and the nozzle eventually knocked it loose. Tall, skinny parts are at extra risk, because they have a small footprint and a lot of leverage. A brim helps those a lot.
The other common cause is an overhang that needed supports. If part of your model sticks out over empty air at a steep angle, the printer has nothing to build on, and that section turns into noodles. A good rule of thumb is that anything leaning out more than about forty-five degrees needs support.
Watch the first layer of every print. It only takes a minute, and it catches most spaghetti before it starts. Some printers now have a camera that watches the print for you and pauses when it spots a mess. If yours has that, turn it on. It saves a lot of filament.
**[VISUAL]** A tall, thin part wobbles and tips over. The nozzle keeps drawing loops in the air. A blob wraps around the hot end. A 45° angle guide appears on an overhang and supports grow underneath. A camera icon blinks and a "PAUSED" tag pops up.

## PAYOFF (8:03–8:35)
**[NARRATION]**
Back to the question from the start. Line all seven up and the pattern shows.
Spaghetti, warping and elephant foot all start at the bed and the first layer. Layer shift often starts with a corner that curled up from warping, so that's the bed again. Stringing and under-extrusion both get a lot worse with wet filament.
That leaves ghosting as the odd one out, since that's just the printer shaking.
So the two habits that prevent most of these are kind of boring. Keep your bed clean and your first layer dialed in. And keep your filament dry, in a sealed box with a bag of desiccant, or in a dryer.
**[VISUAL]** The seven fails slide into the two boxes from the setup, now labeled "BED & FIRST LAYER" and "WET FILAMENT". Ghosting sits off to the side with a shaking icon. A clean bed and a dry box glow.

## OUTRO (8:35–8:50)
**[NARRATION]**
Next time a print fails, don't throw it in the trash right away. Pick it up and look at it. It's probably telling you exactly what to change. Which of these seven gets you the most? Let me know in the comments, and subscribe if you want more fixes like these.
**[VISUAL]** The stick figure pulls a failed part back out of the trash, studies it and nods. The seven fail icons appear with a "?" comment bubble.

---

**Other title options:**
1. Your Failed Print Is Trying to Tell You Something
2. 7 3D Printing Fails, Explained and Fixed
3. Why Did My Print Fail? 7 Clues to Look For

**Thumbnail text:** "WHY IT FAILED"
**Tags:** 3d printing fails, 3d print troubleshooting, stringing fix, warping fix, beginner 3d printing
**Length:** about 1,950 words, roughly 8:50 at speed 1.3
