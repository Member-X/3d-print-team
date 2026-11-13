# Walls vs Infill: Where Strength Really Comes From (Long, ~9 min)

Voice: Azure en-GB-Ryan:DragonHDLatestNeural, rate +10% (azure_narrate.py). Style: sketch scenes + Lottie icon pop-ins.
STATUS: fact-checked 2026-11-09 (2 split checkers + 1 second-opinion checker), fixes applied; extended to 8:16 with checked facts. Letter names written "P-L-A", "P-E-T-G" so the voice spells them. Bars are "Bar One / Bar Two" (TTS reads "Bar A" badly).

---

## HOOK (0:00–0:30)
**[NARRATION]**
When a print breaks, most people turn up the infill. Twenty percent becomes forty, forty becomes eighty, and the print takes a lot longer. But the part of a print that holds the load is usually the *outside*. A couple of extra walls can do more than a pile of extra infill, and on a lot of parts they use less filament too.
**[VISUAL]** Infill slider climbing 20 → 40 → 80 while a clock spins. Cut to a cross-section where the outer shell glows. *Pop-in: up arrow, then clock.*

## SETUP (0:30–1:10)
**[NARRATION]**
So let's look inside a print. We'll cover what walls do, what infill does, and why the outer shell takes most of the stress. Then we'll go through which infill patterns are worth using. There's also a quick test you can run at home with two little bars and a bucket of water. And at the end, we'll answer the big one. (pause) When is high infill actually worth it?
**[VISUAL]** Print sliced open like a cake. Two bars and a bucket. A question mark over an "80%" label.

## INSIDE A PRINT (1:10–2:05)
**[NARRATION]**
A print is built from three kinds of lines. The walls are the loops that trace the outline on every layer. Depending on the slicer, they're called walls, perimeters or wall loops. The top and bottom layers are solid sheets that close the part off, like the lid and base of a box. Everything else is infill. That's the pattern inside, and the percentage is roughly how much of that inside space gets filled. So at fifteen percent, most of it is air.

Most slicers start you at two walls and fifteen to twenty percent infill. That's a sensible default for looks and speed, but it isn't tuned for strength. The test print in my nozzle video used those same two default walls, and it was fine for that job. A bracket holding up a shelf is a different story.
**[VISUAL]** Exploded part with labels: WALLS, TOP / BOTTOM, INFILL. Box-with-lid analogy. Slicer panel showing "2 walls / 15%". *Pop-in: bulb.*

## WHY THE OUTSIDE DOES THE WORK (2:05–3:20)
**[NARRATION]**
Grab a ruler and bend it. The top face stretches, the bottom face squeezes, and the middle barely does anything at all. That's how bending works in anything. The farther the material sits from the center, the harder it fights the bend.

That's why steel beams are shaped like a capital I. Most of the metal sits at the top and bottom, with a thin strip joining them. Putting the metal where the stress is lets the beam stay just as stiff with far less steel.

A print works the same way. Its outer shell, the walls plus the top and bottom layers, sits right where bending puts the most stress. Infill is like the thin middle strip of that I-beam. It holds the outer skins together, but it doesn't need to be thick to do that job.

There's one more reason walls win. Each wall is one unbroken line that runs the whole way around the part, so it pulls in the same direction as the load. Infill lines zigzag at angles and keep crossing, so they can't do that.

Twisting follows the same rule. A thick-walled tube resists twisting nearly as well as a solid rod with the same outside size, and it's a lot lighter. Take a rod and bore a hole down the middle that's half as wide as the rod. It keeps about ninety-four percent of its stiffness against twisting, and it loses a quarter of its weight. The middle just wasn't doing much.

Prusa's own guide says the same thing about prints. Strength comes mostly from the number of perimeters, not from the infill.
**[VISUAL]** Ruler bending with stretch and squeeze arrows. An I-beam cross-section. A bar bending with a stress heat map, red at the top and bottom faces and blue at mid-height. A wall line traced unbroken along the bar vs zigzag infill. Tube vs rod, same outer size. *Pop-ins: up on the shell, check on the infill web.*

## WHAT INFILL IS REALLY FOR (3:20–4:15)
**[NARRATION]**
That doesn't make infill useless. It has its own jobs.

First, it holds up the top layers. With too little infill, or too few top layers, the top surface sags between the lines and ends up lumpy. People call that pillowing. Second, it stops the walls from caving in when the part gets squeezed, like a foot you'll stand on or a part that gets clamped in a vise. And third, it backs up the walls around a screw hole.

Take infill all the way to zero and you'll see why it's there. The top layers have nothing to sit on, so they droop into the hollow, and the walls can flex in when you squeeze them. A little infill fixes both. A lot of infill mostly adds weight.

So think of infill as the scaffolding inside the part, while the outer shell carries most of the load.
**[VISUAL]** Top surface sagging and pillowing over sparse infill. A part being crushed in a vise with the walls buckling inward. A screw going into a hole with walls around it. *Pop-in: check after each job.*

## PICKING A PATTERN (4:15–5:25)
**[NARRATION]**
Your slicer offers a dozen infill patterns. Four of them cover most prints, plus whatever your slicer picks by default.

Grid is two sets of straight lines crossing on every layer. It's quick and decent. But where the lines cross, filament builds up into little bumps, and the nozzle can knock into them.

Gyroid is the wavy one. It's about as strong in every direction, and the nozzle never crosses itself on a layer. It's a great all-rounder for parts that need to work, though the curves can print a little slower.

Cubic stacks tilted cubes through the part, so it holds up from all three directions too. Like grid, its lines cross, so gyroid is the smoother choice.

Then there's lightning. It only grows branches where the top surface needs holding up. It prints really fast and uses almost no filament, but it adds almost no strength. It's great for a figure on a shelf, but it's the wrong choice for a hook.

The pattern does matter. It usually matters less than how many walls you have, though, and the test coming up is the easiest way to see that for yourself. The result surprises a lot of people.
**[VISUAL]** Four patterns animating from the top down: grid (bumps at crossings), gyroid, cubic, lightning. Lightning shown on a figurine (check) and on a hook (cross). *Pop-ins: check, cross, then star for the re-hook.*

## TRY THIS: THE TWO-BAR TEST (5:25–6:55)
**[NARRATION]**
Make a simple bar, about four inches long and half an inch square. In metric, that's about a hundred millimeters by twelve. Print it twice, in the same filament, both lying flat on the plate, with the same number of top and bottom layers. That last part matters. In this test, the top and bottom skins take a big share of the load, so if they're the same on both bars, the only thing you're comparing is walls against infill.

Give Bar One two walls and fifty percent infill. Give Bar Two four walls and fifteen percent infill.

Before you print, check what the slicer says about each bar's filament and time. On a bar this size, Bar Two should use about a fifth less filament.

Now test them. Clamp one end to a sturdy table so the bar sticks out over the edge. Hang a five-gallon bucket from the free end, just a few inches above the floor, and pour water in a little at a time until the bar snaps. A bar this thick can hold more than you'd think, so a small bucket might run out first. Keep your feet out from under it, and do this away from your printer and any power cords. And wear safety glasses, because P-L-A can break with a sharp crack and throw bits around. P-E-T-G is more likely to bend than snap, so with that one, compare how much water it took to bend.

In published break tests, the bar with more walls usually takes more load, even though it has less filament. Try it with your own filament and printer, because your numbers are the ones that count.
**[VISUAL]** Bar dimensions on screen: "4 in × ½ in / 100 × 12 mm". Slicer cards for Bar One and Bar Two with weight and time. Bar clamped to a table, five-gallon bucket hanging low over the floor, water pouring. Safety glasses. *Pop-ins: drop, warn, then check on Bar Two.*

## THE WEAK SPOT WALLS CAN'T FIX (6:55–7:55)
**[NARRATION]**
There's one weakness wall and infill settings can't fix, and that's the bond between layers. A print is strongest along its layers. It's weakest when the force tries to pull one layer off the next. In CNC Kitchen's tests, test pieces printed standing up held only about half as much as the same pieces printed flat. That's a bigger difference than most wall or infill changes will ever make.

Picture an L-shaped shelf bracket printed with one leg flat on the plate and the other pointing up. Put weight on the shelf and it can split right at the bend, along a layer line. Print the same bracket on its side, so every layer is a complete L, and it can take far more. Just go easy tightening screws in that one, because now the screw holes run along the layers.

Printing a little hotter, with less cooling fan, also helps the layers fuse better. So does dry filament. Wet filament bubbles as it melts, and those bubbles leave weak spots between the layers. But before you change any setting, look at how the part sits on the plate. Turn it so the load runs along the layers, not across them. Orientation comes first, then walls, then infill.
**[VISUAL]** Stacked layers being pulled apart. An L-bracket with one leg up splits at the bend (cross). The same bracket printed on its side holds (check). The order "ORIENTATION → WALLS → INFILL" builds on screen. *Pop-ins: cross, check, flame for hotter.*

## SETTINGS FOR PARTS THAT WORK (7:55–9:05)
**[NARRATION]**
Here's a good starting point for parts that have to hold up.

Use three or four walls. In Bambu Studio and Orca, that's Wall loops, under Strength. PrusaSlicer calls it Perimeters, and Cura calls it Wall Line Count. What really counts is how thick the walls end up. That's the number of walls times the width of each line, so most slicers also let you print the wall lines a little wider than the nozzle, and that helps too.

Set infill to fifteen to twenty-five percent, in gyroid or cubic.

Add a top and bottom layer or two beyond the default, so the skin is thicker.

Around screw holes or heat-set inserts, extra walls help the most, because that's where screws and inserts grip.

Extra walls do add print time. On bigger, chunkier parts, going from two walls to four usually costs less time than doubling the infill. On thin parts it can cost a bit more, but it still buys you more strength. And your results will change with the filament, so a P-L-A test won't match P-E-T-G.
**[VISUAL]** Slicer panel with each setting highlighted in turn. Wall count × line width = wall thickness. Close-up of a screw hole and a heat-set insert with thick walls around them. Time card: "2→4 walls" vs "15→30% infill" on a chunky part. *Pop-ins: check per line, clock at the end.*

## WHEN HIGH INFILL IS WORTH IT (9:05–9:50)
**[NARRATION]**
So when does high infill make sense? (pause) When the part gets crushed rather than bent. Think the feet under a heavy shelf, or a block you'll hit with a hammer. It also makes sense when you want the weight, like a counterweight or a paperweight, or for a part you'll drill or sand after printing.

And on tiny parts it barely matters, because a small part is almost all walls anyway. Four walls on each side of a thin clip can leave almost no room inside for infill at all.

You can check that yourself. Most slicers have a preview that colors each kind of line differently. Slice a small part, scrub through the layers, and see how little infill there really is.

For everything else, think about orientation first, then walls, and only then infill. Cranking infill to eighty percent mostly buys you a longer print and an emptier spool, for a lot less strength than the same filament spent on walls.
**[VISUAL]** Shelf feet being squashed (check). A paperweight (check). A drill bit going into a solid part. A tiny part that's almost all walls. Callback to the 80% slider from the hook, crossed out. *Pop-ins: check, check, then cross on 80%.*

## OUTRO (9:50–10:15)
**[NARRATION]**
Next time a part cracks, look at where it broke. If it split along a layer line, turn the part. If not, add a couple of walls before you touch the infill slider. What's your go-to wall count for functional prints? Tell me in the comments. And subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** Cracked part, magnifier on the break. Slicer: walls 2 → 4, infill unchanged. A comment bubble, then a subscribe button. *Pop-in: heart.*
