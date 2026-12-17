# The Truth About "Stronger" Infill Patterns

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: motion
Title A/B test (YouTube Test & Compare, set in Studio): A = The Truth About "Stronger" Infill Patterns · B = Gyroid vs Cubic vs Grid: Stronger at What?
STATUS: fact-checked 2026-11-16 (Codex + Claude fact-checker + independent reviewer), fixes applied; voiced 8:56.
Companion video: Walls vs Infill (walls-vs-infill). Point to it for walls, the two-bar test and orientation.

## 0:00 HOOK
**[NARRATION]**
Ask online which infill pattern is strongest and you'll get a flood of answers. Gyroid, cubic, honeycomb, triangles. People argue about it like it's a football team. The funny thing is that each of those answers can be right, for a different job. A pattern that holds up well when a weight presses on it can do much less when the same part bends. So the useful question is how the part gets loaded, and the pattern follows from that.
**[VISUAL]** A slicer's infill dropdown spills open; pattern names fly out as team scarves. A part gets squeezed from the top, then bent from the side; a different pattern lights up each time. Title: "STRONGER AT WHAT?"

## 0:30 SETUP
**[NARRATION]**
In this video we'll go through the patterns your slicer offers and what each one is good at. That covers the straight-line ones, the column ones, the three-dimensional ones and a couple of specialists. You'll also get a quick way to pick. And at the end I'll come back to one part, a wall-mounted shelf bracket, and tell you which pattern I'd give it and why.

One thing before we start. Infill is the inside of the print. If you haven't seen the walls versus infill video, it's linked in the description. The short version is that walls and top layers usually do more for strength than infill does. So think of everything in this video as the next step after you've sorted your walls.
**[VISUAL]** Pattern thumbnails line up on a shelf. A shelf bracket on a wall with a question mark. A small "WALLS FIRST" card with a link icon.

## 1:15 CHAPTER 1: HOW A PART GETS LOADED
**[NARRATION]**
To compare patterns fairly, you have to know what you're asking them to do. Most loads come down to a few kinds.

The first is squeezing, a weight pressing on the part, like the feet under a heavy planter.

The second is bending, where one end is held and the other end gets pushed, like a hook or a bracket. Bending puts most of the stress in the outer skin, which is why walls matter so much there.

The third is a straight pull along the part, like a strap. And then there are parts that get dropped and knocked around from all sides, like a phone stand that lives in a bag.

One more thing to keep in mind. The printer builds the infill in layers, from the bed up. So the direction that counts is how the load lines up with those layers, which isn't always the way the part sits once you use it.

Patterns also come in two rough families. Some, like grid and triangles, stack the same shape up the part, so they build straight columns from the bottom to the top. Others, like cubic and gyroid, change shape as they go up and build a lattice that leans in more than one direction.
**[VISUAL]** Icons pop in: SQUEEZE (planter foot), BEND (hook with a weight), PULL (strap), KNOCKS (phone stand tumbling). A build-direction arrow labeled "LAYERS BUILD UP". Two stacks: straight columns labeled "GRID EXAMPLE", a leaning lattice labeled "CUBIC / GYROID".

## 2:20 CHAPTER 2: LINES AND GRID
**[NARRATION]**
Let's start with the plain ones. Cura calls it lines and PrusaSlicer calls it rectilinear. It lays straight lines in one direction, then turns them ninety degrees on the next layer. Grid puts both directions on the same layer, so they cross.

Both print fast, because the nozzle mostly moves in long straight runs. And a printed line is strongest along its own length. The catch is that the normal version alternates, so half the layers always run the other way. If you want every layer lined up with one pull, PrusaSlicer, Bambu Studio and Orca have a pattern called aligned rectilinear that does exactly that. Most slicers also let you rotate the infill angle. Check a few layers in the preview to see what you actually got.

Grid has the problem I mentioned in the walls video. Where lines cross on the same layer, filament piles up a little, and the nozzle can catch on the bumps. That's annoying on a fast printer, and it can knock a tall, thin part loose.

So lines and grid are good for quick prints and simple parts.
**[VISUAL]** Top-down view: lines alternate direction layer by layer. Grid crossing points bulge; a nozzle bumps over one (warn). A separate "ALIGNED RECTILINEAR" stack with every layer parallel to a pull arrow. An "INFILL ANGLE" slider rotating both directions together.

## 3:20 CHAPTER 3: TRIANGLES AND HONEYCOMB
**[NARRATION]**
Triangles and honeycomb both stack into tall columns. When the squeeze runs along those columns, they hold up well, much like pillars holding up a building.

Triangles have another trick. A triangle resists changing shape within its own layer, so triangle infill helps flat parts stay stiff sideways, like a base plate. The thin printed sides can still bend, so it isn't magic. And there's a catch. Triangle lines cross on the same layer just like grid, three at a time, so they build up bumps too. If your slicer has tri-hexagon, it shifts the lines so they don't all meet at one point.

Honeycomb is the one that looks the most impressive in the preview. It does make strong columns. The cost is time. The nozzle changes direction constantly to trace all those hexagons, so honeycomb is one of the slowest patterns you can pick. For a lot of everyday parts, triangles or grid at a slightly higher percentage will do a similar job in less time. Compare the time estimate in your slicer and see.

What none of these patterns can do is stop a part from splitting between layers. That weak spot is in the bond between the layers themselves, and no infill pattern fixes it, including the ones coming up next. As the walls video showed, that comes down to how you turn the part on the plate.
**[VISUAL]** Columns rise under a weight pressing along them (check). A hinged triangle frame stays rigid when pushed in-plane; a hinged square frame folds. Triangle crossing points bulge (warn), then a tri-hexagon layer where the lines miss each other. A nozzle zigzags through hexagons while a clock spins. Layers peel apart, labeled "LAYER BOND: ANY PATTERN".

## 4:30 CHAPTER 4: CUBIC AND ITS COUSINS
**[NARRATION]**
Now the three-dimensional patterns, starting with cubic. Picture a stack of cubes tipped up on one corner. Each layer slices through those tilted cubes at a slightly different spot, so the lines shift as the print grows. The result is a lattice that braces the part from all three directions, instead of just along one.

That makes cubic a good all-rounder for parts that get pushed from different sides. It prints in straight lines, so it's fairly quick, though its lines do cross like grid.

Cubic also has cousins worth knowing. PrusaSlicer, Bambu Studio and Orca have adaptive cubic. It keeps the cubes small near the outside of the part and makes them bigger in the middle, where they do less work. Cura has a similar idea called cubic subdivision. You keep the dense support near the walls and save filament and time in the center.

Next up is gyroid, the pattern a lot of people swear by.
**[VISUAL]** Tilted cubes stack; a slicing plane moves up and the lines shift on each layer. Arrows push from three sides (check). Adaptive cubic cross-section: small cells at the edge, big cells in the middle, a filament gauge dropping. "Cura: Cubic Subdivision" tag.

## 5:20 CHAPTER 5: GYROID
**[NARRATION]**
Gyroid is the wavy one. It's based on a shape mathematicians call a minimal surface. In a print, it shows up as smooth curves that shift on every layer. Like cubic, it braces the part in all three directions, so it's a balanced choice when you can't predict how the part will get loaded. A printed gyroid part is still weakest across its layers, though, like any print.

It also has two practical perks. Its lines don't cross each other within a layer, so you don't get the buildup you see at grid or triangle crossings. And the spaces inside connect up, so air or liquid can pass through them, as long as there's a way in and out.

So is gyroid the strongest? There's no universal winner. In a lot of tests gyroid scores near the top when a part gets loaded from more than one direction, but it doesn't win them all. One study that squeezed small PLA cubes found a pattern called octet ahead of gyroid. In other tests, honeycomb came out ahead on pulling and impact. And lines lined up with a pull can carry that pull very well.

The curves can also print a little slower on some printers, since the nozzle is always turning.

Newer versions of Bambu Studio and Orca also list cross hatch, and a couple of wavy patterns called T-P-M-S that are gyroid's relatives. The same question about the load decides whether to use them.
**[VISUAL]** A gyroid surface rotates in 3D, then gets sliced into wavy layers. Support arrows in three directions, with a small "LAYERS STILL WEAKEST" tag. A nozzle traces a layer with no crossings. Air passes through, with an inlet and an outlet shown. A card "NO UNIVERSAL WINNER" with three examples tagged "IN SOME TESTS". Dropdown showing "Cross Hatch", "TPMS-D".

## 6:40 CHAPTER 6: THE SPECIALISTS
**[NARRATION]**
The last two patterns have more specialized jobs.

Concentric copies the outline of the part inward, ring after ring, like the growth rings in a tree. It's popular for flexible filament like TPU, for things like a soft phone case or a squishy foot. It can also do surprisingly well in a rigid part when the load runs along the rings. Push across them, though, and nothing inside ties one ring to the next, so the walls end up doing the work.

Lightning is the other extreme. It only grows little branches where the top surface needs something to sit on. That saves a lot of filament inside the part, and often a lot of time, depending on the shape. It's a great pick for a figurine or a display model, where the shell is strong enough on its own. Just don't count on it to reinforce anything, because there's very little inside.
**[VISUAL]** Concentric rings ripple inward on a soft phone case. An arrow pulls along the rings (check), then pushes across them (warn). Lightning branches grow up to hold a figurine's top; the figurine labeled "LIGHT DUTY". A hook labeled "LITTLE INSIDE".

## 7:30 CHAPTER 7: DOES THE PATTERN EVEN MATTER?
**[NARRATION]**
So how much does the pattern really change? In a lot of studies, infill percentage turned out to be the bigger factor. But not in all of them. In one compression test, twenty percent grid beat forty percent gyroid. So a pattern change can matter, and a higher percentage isn't always the answer.

You also don't have to use one setting for the whole part. Most slicers let you drop a modifier shape onto one area, like the corner of a bracket or the space around a screw, and give just that spot more infill. The rest of the part stays light and quick.

Results change with the filament, the printer and the test itself. So treat any single chart you see online as one data point, and that goes for any chart I show you too. If a part really matters, print a few of each version and test them the same way, under a load like the real one. And wear safety glasses when you break them.
**[VISUAL]** A "PERCENT" slider and a "PATTERN" switch, both with question marks. A card: "20% GRID > 40% GYROID (ONE COMPRESSION TEST)". A modifier box dropped on a bracket corner, denser infill inside it. A stack of charts, each stamped "ONE DATA POINT". Safety glasses.

## 8:30 CHAPTER 8: A QUICK WAY TO PICK
**[NARRATION]**
The quick way to pick comes down to one question. How does the part get loaded?

If it's squeezed along the build direction, like feet, risers and stands printed upright, start with a column pattern. Triangles or grid are quicker than honeycomb.

If it bends, sort the walls and the way it sits on the plate first. Then pick the infill.

If it gets loaded from different directions, or you're not sure, use gyroid or cubic.

If it's a pull in one known direction, try aligned lines.

If the part is soft TPU, try concentric or gyroid.

And if nothing pushes on it at all, use lightning and save the filament.
**[VISUAL]** A flow chart builds one branch at a time: SQUEEZED ALONG BUILD → triangles / grid; BENDS → walls + orientation first; MIXED or NOT SURE → gyroid / cubic; ONE PULL → aligned lines; SOFT → concentric / gyroid; NOTHING → lightning. Label: "STARTING POINTS".

## 9:15 PAYOFF: THE SHELF BRACKET
**[NARRATION]**
So, the shelf bracket from the start. It's screwed to a wall, and the shelf presses down on its arm. That looks like weight pressing down, but look at where it's held. The arm is fixed at one end and loaded along its length, so it bends. Bending is a job for walls first.

I'd print it on its side, so every layer is a full L shape. Then I'd give it four walls and an extra top and bottom layer. For the inside, I'd use gyroid or cubic at around twenty percent. A bracket also gets knocked and twisted as you load the shelf. That lines up with the starting settings from the walls video. I'd print it in PETG, like in the filament video.

Treat those as a starting point for a prototype, not a load rating. The shape, the screws and the wall fixings all matter, and plastic can slowly creep under a steady load. So use a printed bracket for light things only. Don't hang anything heavy or dangerous on it. And go easy on the screws, because on its side the screw holes run along the layers.
**[VISUAL]** The bracket on a wall; an arrow shows the arm bending. It flips onto its side on the build plate. Settings card: "PROTOTYPE STARTING POINT · ON ITS SIDE · 4 WALLS · +1 TOP/BOTTOM · GYROID OR CUBIC ~20% · PETG". A "LIGHT LOADS ONLY" tag.

## 10:15 OUTRO
**[NARRATION]**
If you take one thing from this, make it the question. Before you pick a pattern, ask how the part gets loaded. Which infill pattern do you use for almost everything, and has it ever let you down? Tell me in the comments. If this helped, give it a like, share it with someone who's still arguing about gyroid, and subscribe for the next one.
**[VISUAL]** The pattern thumbnails line up again with a comment bubble. Like, share and subscribe buttons pop in.
