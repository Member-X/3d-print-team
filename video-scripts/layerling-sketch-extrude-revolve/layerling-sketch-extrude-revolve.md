# Draw Your Own Parts in Layerling: Sketch, Extrude and Revolve

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling demo (menus + fake cursor, same flow as layerling-new-lid-features)
Layerling version: 1.191.0. Button names from apps/web/src/lib/messages.en.ts: Sketch (mode switch, beside 3D editor), Extrude sketch, Revolve sketch, Sweep sketch, Select, Line, Arc, Smooth Curve, Add sketch shape > Rectangle / Circle / Star (Sides / points field at the bottom), Fillet corner, Chamfer corner, Mirror > Left-right, Construction line, Stroke (Build as a stroke, Width), Finish sketch, Finish revolve, Edit sketch, Separate Parts, Taper, Twist & Lean, Smoothness (Fine / Extra fine), Pitch, Export. Behaviour from docs/guide/en/07-sketches.md.
v2 2026-12-04: Claude fact check (factcheck-claude.md, vs 1.191.0 source) + independent review (review-independent.md) + Codex (factcheck-openai.md) merged.
Recording notes: don't fillet the stand in 3D before the Separate Parts demo (edge treatments block it). Pitch coil: circle about 5 mm across with Pitch 8 (a 20 mm circle melts into a tube). On-screen inch labels: stand about 90 x 70 x 70 mm (3.5 x 2.8 x 2.8 in).

## HOOK (0:00)
[NARRATION]
Boxes, cylinders and spheres will only get you so far. Sooner or later you want a part with your own outline. A phone stand that leans back at just the right angle. A vase with a curve you picked. In Layerling, you draw that outline flat, and then you either pull it up into a solid, or spin it round like a pot on a wheel. Neither takes long once you know where things are.
[VISUAL] Fast cuts: a side outline of a phone stand being drawn, then pulled up into a solid; a half vase profile, then the 3D preview spinning it into a vase.

## SETUP (0:25)
[NARRATION]
In this video, we'll make two parts from scratch. First, a phone stand, drawn by typing lengths and angles, with rounded corners and holes cut through its side. Then a vase, drawn as half a side view and turned into a round body. Along the way, I'll show you how to change a sketch after it's already a solid, why some outlines won't build, and the one setting that gets rid of flat facets on round parts. And stick around for the end, because one sketch can become either kind of body with one quick switch.
[VISUAL] Checklist pops in: SKETCH MODE · LENGTHS BY NUMBERS · ROUND CORNERS · HOLES · TAPER & TWIST · REVOLVE · THIN WALLS · SMOOTHNESS.

## SKETCH MODE (1:00)
[NARRATION]
At the top of the editor, there's a switch between 3D editor and Sketch. Click Sketch. In the ribbon, three buttons sit side by side, and they decide what your outline will become. Extrude sketch pulls the outline straight up, like squeezing icing through a shaped nozzle. Revolve sketch spins it around an axis, like a lathe. Sweep sketch pulls it along a path, for things like a cable channel that turns a corner. We'll stick to the first two today.
Pick Extrude sketch, and you get a flat sheet with a grid. That's your drawing surface. It sits on the workplane, so if you want to draw on top of another part, put the workplane on that face first, then start the sketch.
[VISUAL] Mode switch 3D editor / Sketch at the top. Ribbon: Extrude sketch, Revolve sketch, Sweep sketch highlighted in turn. Click Extrude sketch: grid sheet appears.

## LINES BY NUMBERS (1:40)
[NARRATION]
Here's the phone stand. I'm drawing it from the side, the way you'd see it on a desk. Pick the Line tool. You can just click points, and every click snaps to the grid. Hold Shift, and the line snaps in fifteen degree steps, so flat and upright lines are easy.
For exact sizes, though, type them. Click the first point, then type a number. Two little fields pop up next to the line, length and angle. Type the length, press Tab, type the angle, then Enter. Angles count from the right and go round counter-clockwise. Zero is right, ninety is straight up, one eighty is left, and two seventy is down.
So I type ninety, Tab, zero, Enter, for a base ninety millimeters long. Then six, Tab, ninety, for the back of the base. Then thirty, Tab, one eighty, to come back along the top. Now the back rest. It's seventy millimeters long at sixty-five degrees, so it leans back a little, and its top still sits over the base. Fifteen at one eighty makes its flat top, and seventy at two forty-five brings the front face back down. Two forty-five is just sixty-five plus one eighty, the same line going the other way. Then a fifteen millimeter slot for the phone, a small lip so it can't slide off, and the rest of the base to the front. All the numbers are on screen.
You can even type sums, like forty plus twelve point five, and Layerling works it out. Leave the angle empty, and the line just follows your mouse, so you only give the length and point the way. Press Escape to close the fields without ending the line.
If you need a curve in the middle of all those straight lines, there's the Arc tool. Click the two ends, then a third point the arc should pass through. An end clicked on an existing point joins it.
[VISUAL] Line tool. Shift held, snapping. First click at origin; typed "90" Tab "0" Enter; "6<90"; "30<180"; back rest "70<65"; top "15<180"; front face "70<245"; slot "15<180"; lip "10<90", "5<180", "10<270"; "25<180". Number card listing all 11 lines. Length and angle fields close up. Quick Arc demo on a spare sheet.

## CLOSING THE OUTLINE (3:00)
[NARRATION]
To finish, click the first point again. That closes the outline, and a closed outline is what fills in as a solid. Later on, I'll show you the one way to build from an open line. If you want to stop a chain of lines without closing it, right-click without moving the mouse, or double-click the last point.
Now pick the Select tool, the arrow, and click any corner. Layerling shows the lengths of the lines that meet there, and the angle between them. Click a number, and you can type a new one. So if the back rest should lean a bit more, click the angle and change it. You don't have to redraw anything.
[VISUAL] Click back on the first point: outline closes (fill shading). Select tool. Click a corner: two lengths and an angle arc. Click the angle value, type a new one, the back rest turns.

## ROUNDED CORNERS (3:35)
[NARRATION]
Sharp inside corners are where printed parts like to crack, so let's round a few. Click a corner, and choose Fillet corner. Type the radius, and confirm with the tick. Want to do several at once? Hold Shift and click each corner, or drag a box around them, then choose Fillet corner from the bar. They all get the same radius. If you'd rather have a flat bevel, Chamfer corner works the same way.
This works on corners where two straight lines meet. It won't round a point on a curve. To smooth a join there, drag the curve's handles instead.
[VISUAL] Click the inside corner behind the back rest (where it meets the base top): Fillet corner, radius 3, tick. Shift-click the corner at the bottom of the front face and the lip corners; Fillet corner from the bar. Quick look at Chamfer corner.

## HOLES (4:10)
[NARRATION]
Now let's take some filament out of the stand. A hole in a sketch is just a second outline drawn completely inside the first. Open Add sketch shape, pick a circle, and drag it into the back rest. Then pull its handles to size it, or type the width and height. Because we're drawing the side of the stand, that hole will run straight through it, from one side to the other. To put it in an exact spot, use the X and Y fields in the bar above the sketch. They say where the middle of the selection is, in millimeters from the sketch's origin.
One thing catches people out. If two outlines only overlap, you don't get a hole. You get two shapes that merge into one solid. The hole only appears when the inner outline sits completely inside the outer one.
[VISUAL] Add sketch shape menu: Circle. Drag it into the back rest, size 6 mm; duplicate a second one further up; X and Y fields. Side example: a circle half over the edge, labelled MERGES, then moved fully inside, labelled HOLE.

## FINISH SKETCH (4:55)
[NARRATION]
Click Finish sketch, and the outline becomes a solid, lying flat on the workplane. The height of that solid is how wide the stand will be, so set the height in its settings, the same as any other shape. I'll make it seventy millimeters.
And there's a bonus. The stand is lying on its side, exactly how you'd want to print it. Every layer is a full side view of the stand, so the joint between the back rest and the base can't split along a layer line. And those holes run straight up, so they need no supports.
If Layerling won't build it, the message tells you why. Open ends get a red ring, so you can see exactly where the outline has a gap.
There's no save button, by the way. Layerling saves your design in the browser after every change. When you're ready to print, click Export, pick STL or 3MF, and open the file in your slicer.
[VISUAL] Finish sketch: the side profile becomes a solid lying flat. Height set to 70. Orbit around; label 90 x 70 x 70 mm (3.5 x 2.8 x 2.8 in). Short cut: a sketch with a gap, Finish sketch, red rings on the open ends. Export: STL / 3MF.

## CHANGING IT LATER (5:50)
[NARRATION]
Now, what if the stand needs to change after it's a solid? Select it, and click Edit sketch, or just double-click it. You're back in the sketch, at its current size. Drag a point, type a new length, and finish again. The solid is rebuilt from the new outline.
Rounded edges you added in 3D come back too, as long as the shape still has the same number of edges. Add or remove a corner, and Layerling tells you how many it had to leave out. Undo brings everything back if you change your mind.
And if you drew a few separate outlines in one sketch, they all end up as one body. Select it and click Separate Parts, before you round any edges in 3D, and each outer outline becomes its own body, with its own sketch, so you can raise or move them one at a time.
[VISUAL] Double-click the stand: sketch opens. Drag the top of the back rest up; Finish sketch; solid rebuilds taller. Message line about edge treatments. Separate Parts on a two-outline sketch.

## TAPER AND TWIST (6:35)
[NARRATION]
Extrude has a couple more tricks. Open Add sketch shape, set the number of points at the bottom of the menu, and add a star. Finish it, and make it tall. In its settings, Taper makes the top smaller than the bottom, and Twist and Lean turns the shape as it goes up. Together you get a twisted star from one flat star. Print it in your slicer's vase mode, and it comes out as a vase. And because the sketch is still there, you can open it later and drag the star's points to reshape it, and the taper and twist stay on.
[VISUAL] Add sketch shape: Sides / points field at the bottom, then Star. Finish sketch, height 120. Taper: top shrinks. Twist & Lean: the star spirals. Orbit around the twisted star.

## MID-VIDEO RE-HOOK (7:10)
[NARRATION]
So that's extrude. Now the part I use most for anything round. Vases, cups, knobs, plant pots. And after that, the setting that makes those curved walls come out smooth instead of faceted.
[VISUAL] Phone stand and star slide aside; a vase outline fades in.

## REVOLVE (7:25)
[NARRATION]
Go back to Sketch, and this time choose Revolve sketch. Now there's an axis down the middle of the sheet, and you draw half of the side view, to the left of it. Think of cutting a vase in half from top to bottom and tracing one side.
Next to the sketch, there's a live 3D preview. As you draw, it shows the body you'll get. You can turn it and zoom it with the mouse.
I'll start with the Line tool. Click on the axis where it meets the ground, and draw out along the ground for the bottom of the vase. Now switch to Smooth Curve, and the line carries on from that point. Click your way up the side: in for the waist, out for the belly, and back in for the neck. Then switch back to Line, draw straight across to the axis for the top, and down the axis to the first point to close it. Flat bottom, flat top, and a smooth side in between.
The horizontal line through the middle of the sheet is the ground, so draw your vase sitting on it. The further a point is from the axis, the wider the vase is there. Want it bigger? Just move the profile further out. Any other parts in your design show up from the front, next to the axis, so you can draw a lid that matches a pot you already made.
Keep the slopes gentle. Where the side swings out, like under the belly, steeper than about forty-five degrees from upright, it may need supports. Print check will show you.
Click Finish revolve, and there's your vase.
[VISUAL] Revolve sketch: axis line, 3D preview panel beside the sketch. Line along the ground from the axis; switch to Smooth Curve: waist, belly, neck; switch to Line: across to the axis, down the axis, close. Preview updates live. Finish revolve: solid vase on the plate. Print check overhang hatching under the belly.

## THIN WALLS (8:40)
[NARRATION]
Right now that vase is solid all the way through. There are two easy ways to make it hollow.
The first is the Hollow tool, the same one you'd use on a box. A revolved body is an exact solid, so it hollows like any other shape. One catch. If you edit the sketch later, the hollow is dropped, and you have to hollow it again. The second way doesn't have that problem.
The second is done in the sketch. Draw the wall as one open line, to the left of the axis, without closing it. Start on the axis with the Line tool and run along the ground for the floor, then switch to Smooth Curve for the side. Then click Stroke. Build as a stroke is already ticked, so just set a width, say two millimeters. Layerling builds the line itself at that thickness, so you get the wall and the floor in one go, and the revolve spins that thin band. Because the wall is part of the sketch, it stays when you edit. And if it's going to hold real flowers, fill a printed one with water and check for leaks first.
[VISUAL] Hollow tool on the vase, wall 2 mm, top open; section view showing the wall. Then a new revolve sketch: Line from the axis along the ground, Smooth Curve up the side, open end; Stroke window (already ticked), Width 2; preview shows a thin-walled vase.

## SMOOTHNESS (9:30)
[NARRATION]
Now the setting I promised at the start. A revolved body is cut into lots of small flat pieces for the screen, and for the STL or 3MF file you export and print. On a big pot, you can sometimes see those flat facets on the finished print. Select the body, find Smoothness in its settings, and set it to Fine, or Extra fine. The round faces get cut into smaller pieces. The catch is that the model gets a lot more of those little pieces, so the design gets a bit slower. I only turn it up on big round parts.
And if you want something fun, give a revolved body a Pitch above zero. Instead of closed rings, the outline winds up as a spiral, like filament on a spool. That coil is a mesh, though, so Hollow won't work on it.
[VISUAL] Large pot, facets visible close up. Smoothness dropdown: Fine, Extra fine; facets shrink. Quick cut: a 5 mm circle profile, Pitch 8, it becomes a coil.

## ONE SKETCH, TWO BODIES (10:05)
[NARRATION]
Now the switch I mentioned at the start. At the top of every sketch is a badge that says what it becomes, Extrude sketch or Revolve sketch. Click it and pick Revolve sketch, or Extrude sketch to go back. It works on a body you made earlier too. Just open it with Edit sketch first. A flat outline becomes a round part, and the other way round. So a logo you imported as an SVG can become a knob or a vase.
[VISUAL] Mode badge at the top of the sketch: click, menu, switch Extrude to Revolve. The outline turns into a round body in the preview.

## TIPS (10:30)
[NARRATION]
A few things that save time. Use as few points as the shape needs. Every extra point is one more place a curve can pick up a bump, so use just enough to get the shape. Dashed construction lines help you line things up, and they never become part of the solid. Draw half of a symmetrical part, select it, and use Mirror to make the other half. Points that sit right on the mirror line are shared, so a half outline whose ends touch the line comes back as one closed outline. And if you've got a drawing or a photo, you can put it under the sketch and trace it.
[VISUAL] Smooth Curve with few points vs many. Construction line dashed. Half bracket mirrored Left-right. Picture under the sketch, faded.

## PAYOFF (11:00)
[NARRATION]
So that's sketching in Layerling. Draw a closed outline, by clicking or by typing lengths and angles. Round the corners you'll be printing. Put holes completely inside. Then Extrude for parts with a flat outline, like the stand, and Revolve for anything round, like the vase. And you can open the sketch and change it whenever you like.
[VISUAL] Stand and vase side by side, both sketches shown faintly behind them.

## OUTRO (11:20)
[NARRATION]
What would you draw first? Tell me in the comments. If this helped, give it a like, share it with someone who's stuck on boxes and cylinders, and subscribe for more Layerling and slicer how-tos.
[VISUAL] End card: Layers Explained, subscribe button, two video tiles.

---
YouTube chapters (from the v3 voiceover .srt, 10:46):
0:00 Intro
0:45 Sketch mode
1:20 Lines by numbers
2:57 Closing the outline
3:28 Rounded corners
3:57 Holes
4:36 Finish sketch and export
5:21 Changing it later
6:02 Taper and twist
6:41 Revolve
7:54 Thin walls
8:47 Smoothness
9:25 One sketch, two bodies
9:49 Tips
10:17 Recap

Alternative titles:
1. Draw Your Own 3D Print Parts in Layerling: Sketch, Extrude and Revolve
2. Make a Phone Stand and a Vase From a Sketch (Free Browser CAD)
3. Layerling Sketch Mode for Beginners: Extrude and Revolve

Thumbnail text: DRAW IT, PRINT IT
Tags: layerling, sketch extrude revolve, beginner cad, 3d printing design, free browser cad
