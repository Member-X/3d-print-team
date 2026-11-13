# Walls vs Infill: Where Strength Really Comes From (Long, ~9 min)

Voice: Azure en-GB-Ryan:DragonHDLatestNeural, rate +10% (azure_narrate.py). Style: sketch scenes + Lottie icon pop-ins.
STATUS: draft, awaiting fact-check. Letter names written "P-L-A" so the voice spells them.

---

## HOOK (0:00–0:30)
**[NARRATION]**
When a print breaks, most people turn up the infill. Twenty percent becomes forty, forty becomes eighty, and the print takes twice as long. But the part of a print that holds the load is usually the *outside*. A couple of extra walls can do more than a pile of extra infill, and on a lot of parts they use less filament too.
**[VISUAL]** Infill slider climbing 20 → 40 → 80 while a clock spins. Cut to a cross-section where the walls glow. *Pop-in: up arrow, then clock.*

## SETUP (0:30–1:10)
**[NARRATION]**
So let's look inside a print. We'll cover what walls do, what infill does, and why the outer shell takes most of the stress. Then we'll go through which infill patterns are worth using. There's also a quick test you can run at home with two little bars and a bucket of water. And at the end, we'll answer the big one. (pause) When is high infill actually worth it?
**[VISUAL]** Print sliced open like a cake. Two bars and a bucket. A question mark over an "80%" label.

## INSIDE A PRINT (1:10–2:05)
**[NARRATION]**
Every layer of a print has three kinds of lines. The walls are the loops that trace the outline. Depending on the slicer, they're called walls, perimeters or wall loops. The top and bottom layers are solid sheets that close the part off, like the lid and base of a box. Everything else is infill. That's the pattern inside, and at fifteen percent, most of it is air.

Most slicers start you at two walls and around fifteen percent infill. That's a sensible default for looks and speed, but it isn't tuned for strength. The test print in my nozzle video used those same two default walls, and it was fine for that job. A bracket holding up a shelf is a different story.
**[VISUAL]** Exploded layer with labels: WALLS, TOP / BOTTOM, INFILL. Box-with-lid analogy. Slicer panel showing "2 walls / 15%". *Pop-in: bulb.*

## WHY THE OUTSIDE DOES THE WORK (2:05–3:10)
**[NARRATION]**
Grab a ruler and bend it. The top face stretches, the bottom face squeezes, and the middle barely does anything at all. That's how bending works in anything. The farther the material sits from the center, the harder it fights the bend.

That's why steel beams are shaped like a capital I. Most of the metal sits at the top and bottom, with a thin strip joining them. Engineers aren't saving money there. They're putting the material where the stress is.

A print works the same way. Your walls and your top and bottom layers sit on the outside, right where bending puts the most stress. Infill sits in the middle, where there's the least. So when you add infill, you're adding filament to the part of the print that helps the least.

Twisting follows the same rule. A thick-walled tube resists twisting nearly as well as a solid rod of the same size, and it's a lot lighter.
**[VISUAL]** Ruler bending with stretch and squeeze arrows. An I-beam cross-section. The print cross-section with a stress heat map, red at the edges and blue in the middle. Tube vs rod. *Pop-ins: up on the walls, down on the infill.*

## WHAT INFILL IS REALLY FOR (3:10–4:05)
**[NARRATION]**
That doesn't make infill useless. It has its own jobs.

First, it holds up the top layers. With too little infill, the top surface sags between the lines and ends up lumpy. People call that pillowing. Second, it stops the walls from caving in when the part gets squeezed, like a foot you'll stand on or a part that gets clamped in a vise. And third, it gives screws something to bite into besides the walls around the hole.

So think of infill as the scaffolding inside the part, while the walls carry most of the load.
**[VISUAL]** Top surface sagging and pillowing over sparse infill. A part being crushed in a vise with the walls buckling inward. A screw going into a hole. *Pop-in: check after each job.*

## PICKING A PATTERN (4:05–5:10)
**[NARRATION]**
Your slicer offers a dozen infill patterns. Four of them cover most prints.

Grid is two sets of straight lines crossing on every layer. It's quick and decent, but the nozzle has to cross its own lines, and on tall prints it can scrape across them.

Gyroid is the wavy one. It's about as strong in every direction, and the nozzle never crosses itself on a layer. It's a great all-rounder for parts that need to work.

Cubic stacks tilted cubes through the part, so it holds up from all three directions too.

Then there's lightning. It only grows branches where the top surface needs holding up. It prints really fast and uses almost no filament, but it adds almost no strength. It's great for a figure on a shelf, but it's the wrong choice for a hook.

The pattern does matter. It usually matters less than how many walls you have, though, and the test coming up is the easiest way to see that for yourself. The result surprises a lot of people.
**[VISUAL]** Four patterns animating from the top down: grid, gyroid, cubic, lightning. Lightning shown on a figurine (check) and on a hook (cross). *Pop-ins: check, cross, then star for the re-hook.*

## TRY THIS: THE TWO-BAR TEST (5:10–6:25)
**[NARRATION]**
Make a simple bar, about four inches long and half an inch square. In metric, that's about a hundred millimeters by twelve. Print it twice, in the same filament, both lying flat on the plate.

Give Bar A two walls and fifty percent infill. Give Bar B four walls and fifteen percent infill.

Before you print, check what the slicer says about each bar's filament and time. On a bar this size, Bar B should come out a little lighter.

Now test them. Clamp one end to a table so the bar sticks out over the edge. Hang a bucket from the free end and pour water in a little at a time until the bar snaps. Wear safety glasses for this, because P-L-A can break with a sharp crack and throw bits around.

In published break tests, the bar with more walls usually takes more load, even though it has less filament. Try it with your own filament and printer, because your numbers are the ones that count.
**[VISUAL]** Bar dimensions on screen: "4 in × ½ in / 100 × 12 mm". Slicer cards for Bar A and Bar B with weight and time. Bar clamped to a table with a bucket hanging and water pouring. Safety glasses. *Pop-ins: drop, warn, then check on Bar B.*

## THE WEAK SPOT WALLS CAN'T FIX (6:25–7:20)
**[NARRATION]**
There's one weakness neither walls nor infill can fix, and that's the bond between layers. A print is strongest along its layers. It's weakest when the force tries to pull one layer off the next.

Picture an L-shaped shelf bracket printed standing up. Put weight on the shelf and it can snap clean along a layer line. Print the same bracket lying on its side, so the layers run around the bend, and it can take far more.

So before you change any setting, look at how the part sits on the plate. Turn it so the load runs along the layers, not across them. Orientation comes first, then walls, then infill.
**[VISUAL]** Stacked layers being pulled apart. An L-bracket standing up snaps at a layer line (cross). The same bracket lying flat holds (check). The order "ORIENTATION → WALLS → INFILL" builds on screen. *Pop-ins: cross, check.*

## SETTINGS FOR PARTS THAT WORK (7:20–8:15)
**[NARRATION]**
Here's a good starting point for parts that have to hold up.

Use three or four walls. In Bambu Studio and Orca, that's Wall loops, under Strength. PrusaSlicer calls it Perimeters, and Cura calls it Wall Line Count.

Set infill to fifteen to twenty-five percent, in gyroid or cubic.

Add a top and bottom layer or two beyond the default, so the skin is thicker.

Around screw holes or heat-set inserts, extra walls help the most, because that's where the threads bite.

Extra walls add some print time. On most parts, though, going from two walls to four costs less time than doubling the infill, and it buys you more strength.
**[VISUAL]** Slicer panel with each setting highlighted in turn. Close-up of a screw hole with thick walls around it. A time card: "2→4 walls" vs "15→30% infill". *Pop-ins: check per line, clock at the end.*

## WHEN HIGH INFILL IS WORTH IT (8:15–9:00)
**[NARRATION]**
So when does high infill make sense? (pause) When the part gets crushed rather than bent. Think the feet under a heavy shelf, or a block you'll hit with a hammer. It also makes sense when you want the weight, like a counterweight or a paperweight.

And on tiny parts it barely matters, because a small part is almost all walls anyway.

For everything else, think about orientation first, then walls, and only then infill. Cranking infill to eighty percent mostly buys you a longer print and an emptier spool.
**[VISUAL]** Shelf feet being squashed (check). A paperweight (check). A tiny part that's almost all walls. Callback to the 80% slider from the hook, crossed out. *Pop-ins: check, check, then cross on 80%.*

## OUTRO (9:00–9:25)
**[NARRATION]**
Next time a part cracks, add a couple of walls before you touch the infill slider. What's your go-to wall count for functional prints? Tell me in the comments. And subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** Slicer: walls 2 → 4, infill unchanged. A comment bubble, then a subscribe button. *Pop-in: heart.*
