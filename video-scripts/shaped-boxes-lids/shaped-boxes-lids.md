# Shaped Boxes in Layerling: Six Shapes, Six Lids (Free CAD Tutorial)

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling screen recording (Playwright recorder + Remotion), NO music
Layerling labels from apps/web/src/lib/messages.en.ts and docs/guide/en/03-shapes.md + 06-edges-and-hollowing.md (local copy, 2026-12-17). Build settings: recipes.md (UPDATE it to v2 below before recording).
Companions (link in description): every lid video https://youtu.be/CsmECflPWLI, new lid features (hook clasp, snap hinge) https://youtu.be/sjjDZY6e4SU, box dividers https://youtu.be/uCQSObYvt5M.
v2 2026-12-17 after Codex + Claude + independent checks. Build changes vs recipes.md:
- Hexagon 130 W x 150 D x 50 (regular, Flat side in front OFF: flats left/right, points front/back), Divider height 38 (10 under rim), hinge Left, Pin diameter 3 + Print the pin too, Latches 1, Kind Clips (right).
- Round 100 x 60, NO divider (flip-top opening would sit over it), Bayonet 3 lugs, Flip-top 20.
- Heart: Even grid 1 across / 0 along (one wall down the middle), Flush, magnets (4 x 6x2 default: VERIFY where they land), labels HIS/HERS.
- Capsule 240 x 80 x 40 (pencils ~190 mm need the long lane), By hand: Remove all walls, ONE Wall across full length (two long lanes), height 25, hinge back, Pin 3 + Print the pin too, Latches 1, Hook clasps.
- Star: type size 170 x 170 FIRST, then Inner dimension 55, Outer fillet 8, Inner fillet 6; Even grid 1+1, Divider height 30; Over the top + Click bumps.
- Triangle: Polygon 3, By hand, Remove all walls, one wall from the back's middle to the center + two walls dragged off-line to the sides, Flush; Push in lid cut with Split along each wall (front comes out in 2 halves: select both, Group) = 3 lids. VERIFY Slant is mm (Codex: source code says offset in mm), don't say degrees.
Owner rules applied: no filament pin (printed pin), no child-safety/magnet-swallowing lines.

## HOOK @0:00
[NARRATION]
A hexagon with a hinged lid. A round box that locks with a twist. A heart that closes with magnets. (pause)
Plus a pencil capsule, a star, and a triangle with three lids. Six boxes, and none of them is square. (pause)
In Layerling, a free CAD program that runs in your browser, every one of them starts as a shape from the library. The dividers and the lid follow that shape for you. (pause)
I'll build all six, and show you which lid suits which shape, and why.
[VISUAL] The six finished boxes with lids on the workplane, camera passes each one. Labels pop in: HEXAGON · ROUND · HEART · CAPSULE · STAR · TRIANGLE.

## WHAT CHANGES ON A SHAPED BOX @0:30
[NARRATION]
If you saw my box dividers video, the panels are the same ones. (pause)
You pick a shape, click Hollow, set the wall thickness, and add dividers. Even grid for quick, evenly spaced walls, or By hand to place each one yourself. (pause)
On a shaped box, dividers stop at the wall, wherever the wall is. On a curve or a slant, each one gets trimmed to fit, so you never have to cut them yourself. (pause)
The lid follows the outline too. A Push in lid gets a lip in the exact shape of the opening, and an Over the top lid gets a rim that wraps the outside. (pause)
But some lids care about the shape. Screw on, Screw in and Bayonet need a round body. Clips need a straight wall to sit on. And when a lid splits into sections, it only cuts in straight rows. (pause)
Most of these boxes run into one of those, so let's start.
[VISUAL] Plain shape, Hollow panel, Wall thickness, Dividers: Even grid / By hand tabs. Close-up: a divider ending exactly at a curved wall. Lid panel list: Push in, Over the top, Screw on, Screw in, Bayonet. Cards: "SCREW + BAYONET: ROUND BODIES" · "CLIPS: STRAIGHT WALL" · "SPLIT LIDS: STRAIGHT ROWS".

## THE HEXAGON BOX @1:30
[NARRATION]
First, the hexagon. It's a Polygon from the library, with Sides set to six. (pause)
I make it a hundred and thirty wide, a hundred and fifty deep, and fifty tall. That keeps it a regular hexagon, with flat sides on the left and right, and points at the front and back. There's a switch called Flat side in front if you want it the other way round. (pause)
Hollow, two millimeter walls. Even grid, two dividers across and one along, so six compartments. I set Divider thickness to one point six. Divider height is measured from the floor, so at thirty-eight they stop ten millimeters under the rim. (pause)
Look at the compartments by the points. The dividers run right up to the angled walls and stop there. (pause)
Now the lid. Push in, then Hinge. A clip latch needs a straight wall, and it goes on the side opposite the hinge. With points at the front and back, those sides don't work for a clip. (pause)
So I set Hinge side to Left. I set the pin to three millimeters and tick Print the pin too, so the pin prints with the box. (pause)
Then I set Latches to one, and under Kind, I pick Clips. The clip lands on the flat right side, opposite the hinge. (pause)
It snaps over a pin under the rim and another on the edge of the lid, like a camera battery door. When it's open, it hangs from the lid, so you don't lose it.
[VISUAL] Library: Polygon, Sides 6. Size 130 x 150 x 50, top view: flat sides left/right, points front/back (arrows); Flat side in front switch highlighted. Hollow 2 mm, Even grid 2 + 1, Divider thickness 1.6, Divider height 38 (card: "38 + 2 mm FLOOR = 10 mm UNDER THE RIM"). Close-up: dividers meeting the angled walls. Lid: Push in, Hinge, Hinge side Left, Pin diameter 3, Print the pin too. Latches 1, Kind: Clips. Preview: hinge on the left flat, clip on the right. Clip closing animation.

## THE ROUND TWIST BOX @3:10
[NARRATION]
One box down, five to go. If you're finding this useful so far, give the video a like. It really helps the channel grow, and it means a lot to us. (pause)
[VISUAL] Finished hexagon box, lid closed, slow turn. Small pill: "👍 LIKE IF THIS HELPS".

[NARRATION]
Next, a round box. A Cylinder, a hundred across and sixty tall, hollowed with walls of two point four. (pause)
A round body opens up lids that the other shapes can't use. Screw on is a cap with a thread, like a jar. Screw in is a plug that screws into the opening. And Bayonet is a twist lock. I'm using Bayonet. (pause)
It puts lugs on the outside of the top of the box, and an L-shaped slot for each one inside the cap. Push the cap down over the lugs, turn it clockwise, and it clicks. Three lugs is the default, and I keep it. (pause)
The lugs and slots slope at forty-five degrees underneath. They're designed to print without supports, with the box upright and the cap upside down. And a small rib behind each lug, called the Detent, stops the cap from turning back by itself. (pause)
Then one more option, Flip-top. It cuts a round opening in the cap with a flap in it. I set the Opening to twenty millimeters. (pause)
That's why this box has no divider. It's a shaker, for small parts like beads or screws, and you tip a few out without taking the cap off. (pause)
A thin strip at the back of the flap is its hinge. Layerling recommends PETG or polypropylene for the cap. In PLA, that strip can crack after a few bends.
[VISUAL] Library: Cylinder, 100 x 100 x 60, Hollow 2.4. Lid list: Screw on, Screw in (hints), Bayonet picked. Lugs 3. Preview: lugs on the body, L-slots in the cap, cap pushed down and turned. Card: "45° SLOPES · BOX UPRIGHT, CAP UPSIDE DOWN". Detent highlighted. Flip-top ticked, Opening 20. Flap opening, beads tipping out. Card: "CAP: PETG OR PP".

## THE HEART BOX @4:45
[NARRATION]
Now a heart. It's in the library under Decorative outlines. I make it a hundred and forty wide, a hundred and thirty deep, and forty tall, and hollow it with two point four millimeter walls. (pause)
This one's for two people, so I want one wall straight down the middle. Even grid does that with one divider across and none along. (pause)
I set the height to Flush, right up to the rim. That matters for the labels in a minute. (pause)
For a heart, I don't want a hinge or a clip showing. So the lid is Push in, and I tick Magnets in the corners. Layerling puts four magnet pockets in the box, six by two millimeters by default, with matching pockets in the lid right above them. (pause)
When you fit them, press the magnets into the box first. Then put one more magnet on top of each, so it snaps on the right way round, and press the lid down onto those, with a drop of glue if they're loose. That way each pair pulls together instead of pushing apart. (pause)
Then labels. These dividers reach the rim, so Labels for the compartments works here. I pick Outside, and type HIS on one side and HERS on the other. You can type any names you like. (pause)
They're cut into the top of the lid, not raised, so it still prints flat.
[VISUAL] Library: Decorative outlines, Heart. 140 x 130 x 40, Hollow 2.4. Even grid: Dividers across 1, along 0, one wall down the middle. Height: Flush. Lid: Push in, Magnets in the corners ticked, preview of the four pockets in box and lid (card "6 x 2 mm"). Tip animation: magnets pressed in, second magnet stacked, lid pressed down. Labels: Outside, HIS / HERS typed, letters cut into the lid. Card: "ANY NAMES".

## THE CAPSULE PENCIL BOX @6:15
[NARRATION]
The fourth shape is a capsule, a long box with round ends. It's called Capsule in the library. (pause)
A regular pencil is about nineteen centimeters long, so the box needs length. I make it two hundred and forty long, eighty wide, and forty tall, and hollow it with two millimeter walls. (pause)
This time I switch to By hand, click Remove all walls, and add one Wall across, running the whole length. That makes two long lanes, pens in one and pencils in the other, and the round ends hold an eraser or a sharpener. (pause)
I keep the divider low, twenty-five millimeters, so you can roll a pencil over it and pick it up. (pause)
For the lid, Push in, with a Hinge at the back, a three millimeter pin, and Print the pin too. Then I set Latches to one, and under Kind, I pick Hook clasps. (pause)
A hook on the front of the box swings up and over a stud on the lid, like on a small treasure chest. I covered the hook clasp in more detail in my new lid features video, linked in the description.
[VISUAL] Library: Capsule, 240 x 80 x 40, Hollow 2. Card: "PENCIL ~190 mm". By hand: Remove all walls, Wall across, full length. On-screen captions (not lid labels): PENS · PENCILS. Divider height 25. Lid: Push in, Hinge at the back, Pin 3, Print the pin too. Latches 1, Kind: Hook clasps. Preview: hook on the box swinging over the stud. End card of the new lid features video.

## THE STAR BOX @7:30
[NARRATION]
Fifth, a star. It's a fun shape, but the default star has a problem for a box. (pause)
Its points are long and thin. Once the walls go in, there's almost nothing left inside each point. (pause)
So the order matters here. First I type the size, a hundred and seventy by a hundred and seventy, and forty tall. Then, in the star's settings, I raise Inner dimension from twenty to fifty-five. That makes the star chunkier, with fat points. Outer fillet at eight and Inner fillet at six round off the tips and the inside corners. (pause)
Hollow, two millimeter walls. Even grid, one divider each way, with Divider height at thirty, so four compartments. Each divider stops where it meets a wall, even in the notches. (pause)
For the lid, I pick Over the top, so its rim wraps around the outside of every point. Then I tick Click bumps. Small bumps inside the rim snap into matching dimples that Layerling cuts into the box wall, so the cap clicks on. (pause)
On a shape with this many points, I like a lid that wraps the outside, because there's no lip to line up inside each point. Check the fit with a test print, like every lid here.
[VISUAL] Library: Star, default (thin points, red marks). Size typed 170 x 170 x 40 FIRST, then Inner dimension 20 → 55, the star filling out; Outer fillet 8, Inner fillet 6. Hollow 2, Even grid 1 + 1, Divider height 30. Close-up: divider ends in a notch. Lid: Over the top, Click bumps ticked. Preview: bumps on the rim, dimples in the wall, cap lowered on.

## THE TRIANGLE BOX @8:45
[NARRATION]
Last, the triangle. It's a Polygon with Sides set to three. The Roof shape is also a triangle, but it lies on its side, so for a box I use the Polygon. (pause)
A hundred and eighty wide, a hundred and fifty-six deep, forty tall. Hollow, two millimeters. (pause)
Here, an even grid doesn't work well. Straight walls across a triangle leave thin slivers in the corners that you can't get a finger into. (pause)
So, By hand, and Remove all walls. One wall runs from the middle of the back toward the center. Then two more go from there out to the sides. I drag one end of each off its line, so they run at an angle. Now there's one section in each corner. I set them Flush, so each lid will rest on them. (pause)
I want a lid for each section, so you open only the one you need. Split the lid does that on a square box, but it only cuts in straight rows. (pause)
So I make one Push in lid, and cut it myself with the Split tool, once along each wall, turning the cut to match. The front section comes out in two halves, so I select both and Group them back into one piece. (pause)
That's three lids, one over each corner. It takes a minute longer, but the same trick works on any shape.
[VISUAL] Library: Polygon, Sides 3 (Roof shown lying on its side, "NOT THIS ONE"). 180 x 156 x 40, Hollow 2. Even grid preview: slivers in the corners highlighted red. By hand: Remove all walls, one wall back to center, two walls dragged off-line to the sides. Flush. Lid panel: Split the lid, note "STRAIGHT ROWS ONLY". Push in lid made, Split tool, cut turned to match each wall, two front halves selected, Group. Three pieces lift apart in different colors.

## BEFORE YOU PRINT @9:55
[NARRATION]
Before you print, three quick things. (pause)
First, size. The capsule is two hundred and forty long, so it needs a big bed. On a smaller printer, make it shorter in Layerling before you export, and use it for pens and markers. The box and lid can go on separate plates, but each part still has to fit. (pause)
Second, fit. Print one small box and its lid first. If the lid's too tight, pick a looser Fit in the Lid panel. My every-lid video has a small fit test print that gives you a starting point for your printer. (pause)
And third, filament. PLA can work for the boxes and the printed pin hinges, and it's worth testing a clip before you print a whole box. The flip-top cap is the one part where Layerling recommends PETG or polypropylene, because its strip bends every time you open it.
[VISUAL] Bed outline 256 x 256 with the capsule on it; smaller bed with a shorter capsule. Box and lid on separate plates. Lid panel: Fit options. End card of the every-lid video. Card: "PLA: BOXES + PRINTED PINS · TEST A CLIP · PETG / PP: FLIP-TOP CAP".

## OUTRO @10:35
[NARRATION]
So that's six shaped boxes. A hexagon with its clip on a flat side, and a round box with a twist lock and a flip-top. (pause)
A heart with magnets and names, a capsule for pencils, a chunky star with a click-on cap, and a triangle with three lids. (pause)
Which shape would you build first? Tell me in the comments. (pause)
If this helped, give it a like, share it with someone who loves a good organizer, and subscribe for more free CAD tutorials. (pause)
See you in the next one.
[VISUAL] The six boxes side by side, lids opening one after another. End screen.

## Titles
- Shaped Boxes in Layerling: Six Shapes, Six Lids (Free CAD Tutorial)
- Hexagon, Heart, Star: Design Shaped Boxes With Lids That Fit
- Not Every Box Is Square: Six Shaped Boxes in Free CAD

Thumbnail text: NOT SQUARE
Tags: layerling, shaped box, 3d printed box with lid, hexagon box, free cad tutorial
