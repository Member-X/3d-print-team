# 0.2 vs 0.4 vs 0.6 vs 0.8: Which Nozzle Should You Use? (Long, ~9 min)

Voice: af_heart+af_kore (50/50 blend), speed 1.3. Style: sketch scenes + Lottie icon pop-ins.
STATUS: fact-checked 2026-11-08 (2 research agents), fixes applied; awaiting user approval.

---

## HOOK (0:00–0:30)
**[NARRATION]**
Your printer came with one nozzle, and there's a good chance you've never changed it. It's a little metal tip with a hole about as wide as four sheets of paper stacked together. Swap it for one that's just a little wider, and a big print can finish hours sooner. Swap it for a narrower one, and you can print text so small you'd need to squint to read it.
**[VISUAL]** Big close-up of the brass nozzle; four paper sheets stacked beside the hole; clock spins fast as a planter grows. *Pop-in: clock.*

## SETUP (0:30–1:15)
**[NARRATION]**
Almost every printer ships with a zero point four millimeter nozzle. Most people print with it forever, and for a lot of things that's fine. But the nozzle is one of the cheapest parts on the whole machine. On some printers, like Bambu Lab's, you swap the whole hot end instead of just the tip, and it's still one of the cheaper upgrades you can make. And it changes speed, strength and detail all at the same time. In this video we'll look at what nozzle size actually controls and the simple math behind why bigger prints faster. Then we'll see where big nozzles fall apart, and when the tiny point two is worth the wait. (pause) Keep one question in the back of your mind while we go. If bigger nozzles are faster and often stronger, why does nearly every printer still ship with a point four? We'll answer that at the end.
**[VISUAL]** Row of four nozzles labeled 0.2, 0.4, 0.6, 0.8; a big question mark over the 0.4.

## WHAT A NOZZLE ACTUALLY DOES (1:15–2:15)
**[NARRATION]**
Think about a fat marker and a sharp pencil. The marker fills a poster in a few strokes, but it can't write your name on a grain of rice. The pencil can, but filling that poster would take all afternoon. A nozzle works the same way. The size of its hole sets how wide each line of filament can be. Most slicers draw a line a little wider than the hole, so a point four nozzle usually lays lines somewhere around point four to point four five wide.
There's a second setting people mix up with it, and that's layer height. Layer height is how tall each line is, and it's a separate dial. A common rule of thumb is to keep your layers under about three quarters of the nozzle width, so a point four tops out around point three. So the nozzle sets the width, and the layer height sets the height. Width decides how fine the detail is from side to side. Layer height decides how smooth things look as the print climbs. Hang on to that, because the next part is all about width.
**[VISUAL]** Marker filling a poster vs pencil writing on a grain of rice; cut-through of one filament line with arrows: WIDTH (nozzle) and HEIGHT (layer).

## THE MATH OF GOING BIGGER (2:15–3:30)
**[NARRATION]**
Picture one line of filament cut in half, like slicing a noodle. With a point four nozzle and a point two layer, that slice is roughly point four five wide and point two tall. Now switch to a point six nozzle with a point three layer. The line is about point six five wide and point three tall. Multiply those out, and the bigger line carries a little over *twice* as much filament. Twice the filament in every pass means the printer needs far fewer passes to build the same part.
There's a catch, though. The hot end can only melt filament so fast. If your printer already runs close to that melting limit, a bigger nozzle can't just double your speed, because it would need to melt filament twice as fast to keep up. On older or slower printers the savings can come close to half. On fast printers they're smaller, but big chunky parts like bins, brackets and planters still finish noticeably sooner.
You can check this yourself in about thirty seconds. Slice the same file once with a point four profile and once with a point six profile, and compare the time estimates.
**[VISUAL]** Noodle-slice cross-sections, small vs big, "×2"; melting-pot gauge hitting its limit; slicer screen with two time estimates. *Pop-in: up arrow.*

## BIGGER CAN MEAN STRONGER (3:30–4:30)
**[NARRATION]**
This next one surprises a lot of people. You'd expect a bigger, faster nozzle to make sloppier, weaker parts, but it often goes the other way. Most of a part's strength lives in its walls, the lines that run around the outside edge. Slicers like Bambu Studio, Orca and PrusaSlicer set walls as a *number* of lines. So two walls with a point four nozzle add up to about point nine of a millimeter. Two walls with a point six make about one point three. You changed nothing in the settings, and almost half again as much filament is holding your part together.
When CNC Kitchen tested this, the big-nozzle parts took a lot more force to break. The layers didn't stick together any better, though. There was simply more filament in the walls. Match the wall thickness in millimeters, and the difference pretty much disappears. A point four with an extra wall is just as strong, and the big nozzle just gets there a lot faster. You can even fake some of this on a point four by turning up the line width in your slicer, and in those same tests it held up just as well. Still, for a shelf bracket, a tool holder, or anything that has to carry weight, a point six is a good friend to have.
**[VISUAL]** Two wall cross-sections, thin vs thick, "0.9 mm" and "1.3 mm"; stick figure hangs a heavy bag on a printed hook, it holds. *Pop-in: check.*

## THE TRADEOFF: MORE FILAMENT (CHALKBOARD SEGMENT)
**[NARRATION]**
That extra strength isn't free, though. A bigger nozzle uses more filament. Here's a real print I sliced on my own printer, model and supports together. With a point four at point two layers, it came to about a hundred and twenty grams, and the slicer said seven hours and thirty-one minutes. With a point six at point three layers, it came to about a hundred and seventy-seven grams, and six hours and two minutes.
So I got about an hour and a half back, and paid for it with about fifty-seven grams more filament. That's about forty-seven percent more. Most of the extra goes into thicker walls and thicker top and bottom layers, the same extra filament that makes the part stronger. And notice the time only dropped by about a fifth, because my printer is already a fast one.
So is it worth it? If your spool costs around twenty dollars a kilo, those fifty-seven grams cost a little over a dollar. For a bracket or a tool holder, an hour and a half back plus a tougher part is a pretty good deal. For a decoration that just sits on a shelf, probably not. And if you want the speed without all that extra weight, leave your walls at two. One wall on its own is weak, because any little gap in it goes straight through. For parts that don't need to be strong, try a little less infill instead, and check the weight in your slicer before you print. Also make sure switching to the point six profile didn't quietly raise your wall count or infill.
**[VISUAL]** CHALKBOARD (Manim): two columns, 0.4 @ 0.2 mm vs 0.6 @ 0.3 mm. Rows chalk in: Model 103.38 g / 156.60 g; Supports 17.15 g / 20.82 g; Total 120.54 g / 177.41 g; Time 7h31m / 6h02m. Then circled results: "−1h29m (about 20% faster)" and "+56.87 g (+47%)". A balance scale tips: TIME saved vs FILAMENT used; "≈ $1.14 at $20/kg". *Pop-in (back in sketch): coin, clock.*

## WHERE BIG NOZZLES STRUGGLE (4:30–5:25)
**[NARRATION]**
Of course there's a trade. Remember the marker. A wide line can't draw a really sharp corner, so corners come out a little rounder. Small text turns into blobs. Tiny holes shrink, or close up completely. Really thin walls can be a problem too. Newer slicers can squeeze in a skinnier line to save a wall that's a little too thin, but if it's way thinner than one line, the slicer just leaves it out. And supports get tougher. Thicker lines grab on harder, so supports from a big nozzle can be a real pain to pull off.
Layer lines show more too, because a point six usually runs taller layers. You *can* print thin layers with a big nozzle, but you give back a lot of the speed, and in CNC Kitchen's tests those prints often looked worse too. So a big nozzle is great for a storage bin and not so great for a figurine's face. (pause) And stick around after the next chapter, because the filaments that wear nozzles out have a rule of their own, and it's the one people get wrong most often.
**[VISUAL]** Side by side: crisp text from 0.4 vs blobby text from 0.8; a small hole closing up; a figurine face going mushy. *Pop-in: warning sign.*

## THE TINY POINT TWO (5:25–6:25)
**[NARRATION]**
Now picture printing a tabletop miniature, the kind that fits on your thumbnail. With a point four, the eyes and fingers melt into little bumps. With a point two, each line is about half as wide, so you can see buckles, fingers, even tiny letters on a shield.
The price is time. At the thin layers people usually pair with it, each line from a point two carries roughly a *quarter* of the filament of a point four line, so the same print can take several times longer. That's why most people save it for small things like miniatures, jewelry, fine text and little gears.
It's pickier too. A speck of dust or a burnt bit of filament can block a hole that small. Filaments with fibers or glitter mixed in can jam it fast. Bambu Lab says never to run carbon or glass fiber through a point two, and it lists flexible TPU as not recommended in one too. So treat it like a special tool for special prints.
**[VISUAL]** Thumb-sized miniature: blobby from 0.4, sharp from 0.2; tiny nozzle with a dust speck plugging it. *Pop-in: star.*

## BRASS, STEEL AND GRITTY FILAMENTS (6:25–7:25)
**[NARRATION]**
A lot of printers come with a brass nozzle. Brass is great at moving heat, but it's soft. Some filaments are mixed with carbon fiber, glass fiber, or the glowing powder in glow-in-the-dark filament. Those bits act like sandpaper running through the hole, and over time they wear a brass nozzle wider and wider. The signs are lines that look uneven, parts that come out a bit off size, or a tip that's worn rounded and shiny.
For those filaments you want hardened steel. Bambu Lab, for example, says you need a hardened steel nozzle for its carbon fiber, glass fiber and glow filaments. If you've got an A1, the stock nozzle is stainless steel, so swap in the hardened steel hot end first. And even then, Bambu only lists its own PLA and PETG carbon fiber as good picks on the A1. The P2S already comes with hardened steel. A lot of makers also pair fiber-filled filaments with a point six. The fibers are short and stiff, and a wider hole gives them room to pass without jamming. Steel doesn't move heat quite as well as brass, so some people bump the temperature up a little, about ten to twenty Fahrenheit, that's five to ten Celsius. And if you saw our food safe video, you'll remember brass often contains a little lead, so for food prints people use a stainless steel nozzle. Not hardened steel, stainless.
**[VISUAL]** Worn brass nozzle hole growing wider, sandpaper grit flowing through; steel nozzle swaps in; carbon fiber spool next to a 0.6 tag. *Pop-in: cross over worn brass, then check by steel.*

## SWAPPING WITHOUT THE HEADACHE (7:25–8:15)
**[NARRATION]**
Swapping a nozzle used to mean heating the hot end, wrestling with a wrench, and hoping you didn't strip a thread. On a lot of newer printers it's much easier. The Bambu Lab A1, for example, has a hot end you can swap by hand, without tools.
Whatever printer you have, two things matter after the swap. First, tell your slicer and your printer which nozzle is in. If they think it's a point four and you've put in a point six, the printer pushes out the wrong amount of filament for that hole, and the print looks messy. Bambu printers will even warn you when they don't match. Second, pick a profile made for that nozzle. Most slicers come with ready-made profiles for each size, so you don't have to work out speeds and retraction yourself. And keep your spares in a labeled bag. Once they're off the printer, a point four and a point six look almost exactly alike.
**[VISUAL]** Stick figure pops the hot end out by hand; slicer dropdown 0.4 → 0.6; two loose nozzles look identical, go into a labeled bag. *Pop-in: check.*

## WHICH NOZZLE FOR WHICH PRINT (8:15–8:55)
**[NARRATION]**
A simple way to choose. Use a point two for miniatures, jewelry, tiny text and little gears, when detail matters more than time. The point four is your everyday nozzle, for toys, gadgets and most of what you'll download. Grab a point six for big functional parts like brackets, bins, organizers and tool holders, and for fiber-filled filaments. The point eight is for big and simple prints, like planters, storage boxes and vases. In vase mode, a point eight lays a single wall about twice as thick as a point four, so the vase comes out a lot sturdier. If you only buy one extra, make it a point six. It covers the most prints you're likely to make.
**[VISUAL]** Cheat-sheet board, four rows, one per nozzle, each with a small printed object; sturdy vase from the 0.8. *Pop-in: star on the 0.6 row.*

## PAYOFF (8:55–9:25)
**[NARRATION]**
So, back to the question from the start. If bigger nozzles are faster and often stronger, why does almost every printer ship with a point four? Because it sits right in the middle. It's fine enough for most detail, fast enough for most parts, and it handles nearly every common filament without any fuss. It's rarely the *best* choice for a print, but it's almost never the wrong one. That makes it a great place to start, and it's also why owning one or two others is worth it.
**[VISUAL]** Seesaw: SPEED on one end, DETAIL on the other, the 0.4 balanced in the middle.

## OUTRO (9:25–9:45)
**[NARRATION]**
Next time your slicer says a print will take fourteen hours, take a second look at the nozzle before you hit start. What would you print first with a point eight? Tell me in the comments, and subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** Slicer shows "14h", nozzle swaps, time drops; subscribe button. *Pop-in: heart.*
