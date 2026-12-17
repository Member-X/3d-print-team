# Independent review: layerling-sketch-extrude-revolve (Long, draft v1)

Reviewed against: docs/guide/en/07-sketches.md, 01-getting-started.md, 06-edges-and-hollowing.md, 11-printing.md, apps/web/src/lib/messages.en.ts (v1.191.0 labels), and past scripts in video-scripts/*/.
Script not edited. Word budget: the fixes below add roughly 110-140 words and remove about 40, so the narration stays above the 1,780-word floor (about 1,990 words after all MUST and SHOULD fixes).

UI labels checked and correct: Sketch / 3D editor, Extrude sketch, Revolve sketch, Sweep sketch, Smooth Curve, Add sketch shape, Fillet corner, Chamfer corner, Stroke, Build as a stroke, Finish sketch, Finish revolve, Edit sketch, Separate Parts, Taper, Twist & Lean, Smoothness (Fine / Extra fine), Pitch, Hollow, Select.

---

## MUST FIX

### M1. The phone stand outline, as written, doesn't hold a phone and may tip backwards
LINES BY NUMBERS: "So I type ninety, Tab, zero, Enter, for a base ninety millimetres long. Then six, Tab, ninety, for the back of the base. Then the back rest. It leans back at sixty-five degrees and it's seventy millimetres long."
VISUAL: "short cap; front face back down at 245°; along to a small front lip 10 mm high."

The problem: the back rest starts at the very back of the 90 mm base and rises at 65°, so its top ends at x ≈ 90 + 70·cos65° ≈ 120 mm. That's about 30 mm behind the base, over thin air. And the lip sits at the front of the base, about 60-80 mm in front of the back rest. A phone standing on that lip can't lean on the back rest's face, because the face runs parallel to it 60+ mm away. It would end up lying on the top of the back rest at roughly 30-35°, with most of its weight behind the base. Nothing has been recorded yet, so it's cheap to fix now.

A profile that works (all typed as length < angle, starting at the origin):
1. 90 < 0 (base bottom) → (90, 0)
2. 6 < 90 (back of base) → (90, 6)
3. 30 < 180 (short step back along the top) → (60, 6)
4. 70 < 65 (back rest, rear face) → (89.6, 69.4), which stays over the base
5. 8 < 180 (flat top of the back rest) → (81.6, 69.4)
6. 70 < 245 (front face of the back rest, back down) → (52.0, 6.0), landing exactly on the base top because it's the same 70 mm at the opposite angle
7. 15 < 180 (the slot the phone stands in) → (37, 6)
8. 10 < 90 (lip up) → (37, 16)
9. 5 < 180 (top of lip) → (32, 16)
10. 10 < 270 (lip down) → (32, 6)
11. 32 < 180 (front of base) → (0, 6)
12. Click the first point to close (6 mm down to the origin).

The phone rests in a 15 mm slot (about 13.6 mm measured square to the face, enough for most phones in a case) and leans back 25° from upright on the back rest's front face. Its centre of weight lands over the base. The 65° inside corner at step 3/4, behind the back rest, is the one to fillet in ROUNDED CORNERS, along with the corner where the front face meets the slot.

Replacement narration (LINES BY NUMBERS, from "So I type ninety..." to "...seventy millimetres long."):
> So I type ninety, Tab, zero, Enter, for a base ninety millimetres long. Then six, Tab, ninety, for the back of the base. Then thirty, Tab, one eighty, to come back along the top. Now the back rest. It's seventy millimetres long at sixty-five degrees, so it leans back a quarter of the way from upright, and its top still sits over the base. Eight at one eighty makes its flat top, and seventy at two forty-five brings the front face back down. Two forty-five is just sixty-five plus one eighty, the same line going the other way. Then a fifteen millimetre slot for the phone, a small lip so it can't slide off, and the rest of the base to the front. All the numbers are on screen.

Replacement VISUAL (LINES BY NUMBERS):
> Line tool. Shift held, snapping. First click at origin; typed "90" Tab "0" Enter; "6<90"; "30<180"; back rest "70<65"; top "8<180"; front face "70<245"; "15<180"; lip "10<90", "5<180", "10<270"; "32<180". Number card listing all 11 lines. Length and angle fields close up.

Also update ROUNDED CORNERS VISUAL: "Click the inside corner behind the back rest (where it meets the base top): Fillet corner, radius 3, tick. Shift-click the corner at the bottom of the front face and the lip corners; Fillet corner from the bar."

### M2. "Tick Build as a stroke" would switch the stroke off again
THIN WALLS: "Then click Stroke, tick Build as a stroke, and set a width, say two millimetres."
The guide says the Stroke button turns the stroke on as it opens the window, so the tick is already set. A beginner who follows the line clicks the box and unticks it.
Replace with:
> Then click Stroke. Build as a stroke is already ticked, so just set a width, say two millimetres.

### M3. Drawing the whole vase with Smooth Curve gives a curved floor and a top that won't open
REVOLVE: "I'll use Smooth Curve for the side of the vase. Click points, and it lays a flowing curve through them. Start on the axis at the bottom, go out for the foot, in for the waist, out again for the belly, and back in for the neck. Then come back along the axis and close the outline."

Three problems, all from the guide:
- In a closed outline, Smooth Curve bends every point the same way (07, line 56). So the floor and the edge along the axis come out curved too. A rounded floor rocks on the table, and a bulge across the axis turns the body into a mesh ("A profile that reaches across the axis cannot be built exactly and becomes a mesh", line 281). A mesh can't be hollowed.
- Nothing in the narration draws a flat top from the neck back to the axis. Without one, the vase closes in a point or a dome, and Hollow can't leave a point open (06, line 117: "Bodies that end in a point... have no flat face on top that could stay open").
- The guide's own fix is to switch tools partway: switching to Line or Smooth Curve mid-chain carries on from the last point (line 62).

Replace with:
> I'll start with the Line tool. Click on the axis where it meets the ground, and draw out along the ground for the bottom of the vase. Now switch to Smooth Curve, and the line carries on from that point. Click your way up the side: in for the waist, out for the belly, and back in for the neck. Then switch back to Line, draw straight across to the axis for the top, and down the axis to the first point to close it. Flat bottom, flat top, and a smooth side in between.

VISUAL: "Line along the ground from the axis; switch to Smooth Curve: waist, belly, neck; switch to Line: across to the axis, down the axis, close. Preview updates live."

The same applies to the open line in THIN WALLS ("floor along the ground, then up the side" drawn as one Smooth Curve). Replace "Draw the wall as one open line, to the left of the axis, without closing it." with:
> Draw the wall as one open line, to the left of the axis, without closing it. Use the Line tool along the ground for the floor, then switch to Smooth Curve for the side.

---

## SHOULD FIX

### S1. Saving and exporting are never mentioned
A first-timer's two obvious questions: "Where's the save button?" and "How do I get this to my printer?" Layerling saves automatically after every change, with no save button (01-getting-started, line 16), and Export in the File group gives STL or 3MF (11-printing, line 117). The lid and moon lamp videos both show Export, so this keeps the series consistent. Add to the end of FINISH SKETCH (about 45 words):
> There's no save button, by the way. Layerling saves your design in the browser after every change. When you're ready to print, click Export, pick STL or 3MF, and open the file in your slicer.

VISUAL: "Start page tile with preview. Export: STL / 3MF."

### S2. The mid-video re-hook promises the vase next, then two more extrude sections follow
MID-VIDEO RE-HOOK (5:15): "So that's extrude. Now the part I use most for anything round." Then CHANGING IT LATER opens with "Before the vase, though, one more thing about the stand", and TAPER AND TWIST comes after that, also before the vase. That's two broken "next up" promises in a row, which listeners notice.
Easiest fix: move the re-hook block so it sits after TAPER AND TWIST and before REVOLVE, and change CHANGING IT LATER's first line.
- CHANGING IT LATER, replace "Before the vase, though, one more thing about the stand." with:
> Now, what if the stand needs to change after it's a solid?
- TAPER AND TWIST, replace "Extrude has a couple of tricks before we move on." with:
> Extrude has a couple more tricks.
- Re-hook, unchanged, now just before REVOLVE: "So that's extrude. Now the part I use most for anything round..." Also cut "Back to Sketch, and" from the start of REVOLVE to "Go back to Sketch, and this time choose Revolve sketch." It reads fine either way.

### S3. "You can change the number of points later" isn't true
TAPER AND TWIST: "And because the sketch is still there, you can change the number of points later, and the taper and twist stay on."
The Sides / points setting only applies to the next shape you add. Once placed, the star is ordinary corner points (07, lines 83-85). Editing the sketch won't let you dial 5 points up to 7. Replace with:
> And because the sketch is still there, you can open it later and reshape the star, and the taper and twist stay on.

### S4. The star is called a "vase" but it's solid
TAPER AND TWIST: "Together you get a twisted star vase, from one flat star." It's a solid column. The plant pot video already explained that a solid body is what the slicer's vase mode wants ("Solid is for your slicer's vase mode, which prints a few bottom layers and then one wall in a spiral", plant-pot-drainage). Tie it to that:
> Together you get a twisted star from one flat star. Print it in your slicer's vase mode, and it comes out as a vase.

### S5. Edit sketch drops a Hollow, and the script never says so
PAYOFF says "you can open the sketch and change it whenever you like", and THIN WALLS offers the Hollow tool first. But the guide says that when you edit a sketch, "a hollowing, an offset or deleted faces always go" (07, line 271). A viewer who hollows the vase, then edits the curve, ends up with a solid vase and doesn't know why. This is also the best reason to show the Stroke method. Add after the Hollow-tool paragraph in THIN WALLS (about 25 words):
> One catch. If you edit the sketch later, the hollow is dropped, and you have to hollow it again. The second way doesn't have that problem.

Then the existing "The second is done in the sketch..." continues. Optional: end the stroke paragraph with "And because the wall is part of the sketch, it stays when you edit."

### S6. "Click any corner" while the Line tool is still active starts a new line
CLOSING THE OUTLINE: "Click any corner, and Layerling shows the lengths..." After closing, the Line tool is still picked. Clicking a corner with it starts another line. Dimensions, angles and Fillet corner all need the Select tool. Replace with:
> Pick the Select tool, the arrow, and click any corner. Layerling shows the lengths of the lines that meet there, and the angle between them.

### S7. Chapter timestamps don't match an 8:52 runtime
Headings run to OUTRO (9:35), but 1,918 words is stated as 8:52. Retime the headings from the voiceover before writing youtube-description.md chapters, or YouTube chapters will drift by up to 40 seconds.

### S8. Overhangs on the vase aren't mentioned
The vase has a waist, a belly and a neck that comes back in. Those inward slopes are overhangs. The channel taught the 45-degree rule in print-in-place-hinges ("The forty-five degree rule shows up in holes too") and Print check in several Layerling videos. One line in REVOLVE, after "Want it bigger? Just move the profile further out." (about 30 words):
> Keep the slopes gentle. Where the side comes back in toward the neck, steeper than about forty-five degrees from upright, it may need supports. Print check will show you.

### S9. "Single click" oversells the badge
SETUP: "one sketch can become either kind of body with a single click." It's click the badge, then pick from a menu, and on an existing body you first open Edit sketch. Also, the menu has three choices (Sweep too), so "pick the other one" is vague.
- SETUP, replace with: "...because one sketch can become either kind of body with one quick switch."
- ONE SKETCH, TWO BODIES, replace "Click it, and pick the other one, even on a body you made earlier." with:
> Click it and pick Revolve sketch, or Extrude sketch to go back. It works on a body you made earlier too. Just open it with Edit sketch first.

---

## OPTIONAL

### O1. Spoken clarity
- LINES BY NUMBERS: "Angles count from the right and go round the other way to a clock." That's hard to follow when heard. Use: "Angles count from the right and go round anticlockwise." (Ryan is a UK voice, so "anticlockwise" is natural.)
- FINISH SKETCH: "the outline stands up as a solid on the workplane". "Stands up" contradicts the next paragraph, where it's "lying on its side". Use: "Click Finish sketch, and the outline becomes a solid, lying flat on the workplane."
- REVOLVE: "The horizontal line through the middle of the sheet is the ground, so draw sitting on it. Draw above it, and the body stands higher, with its lowest point as its foot." The second sentence is confusing when heard. Use: "The horizontal line through the middle of the sheet is the ground, so draw your vase sitting on it."
- ROUNDED CORNERS: "Curves don't need it." It's a short closer and slightly misleading (it's a limit, not a choice). Use: "It won't round a point on a curve, but a curve is already round."
- SMOOTHNESS: "The catch is more triangles". Beginners won't know the screen model is made of triangles (see the plain-language rule). Use: "The catch is that the model gets more of those little pieces, so the design gets a bit slower."

### O2. Layer-line wording, kept in line with walls-vs-infill
This script: "Every layer is a full side view of the stand, so the back rest has no layer lines running across it where it bends."
walls-vs-infill: "Print the same bracket on its side, so every layer is a complete L, and it can take far more."
infill-patterns-truth: "I'd print it on its side, so every layer is a full L shape."
No contradiction, but "no layer lines running across it" isn't quite right, since the faces still show layer lines, and the stand doesn't "bend". Closer to the earlier videos:
> Every layer is a full side view of the stand, so the joint between the back rest and the base can't split along a layer line.

### O3. Possible AI tells (light; none are serious)
- "Here's the phone stand." Natural, keep it.
- "And here's a nice side effect." Slightly stock. Use: "And there's a bonus."
- "Here's the setting I promised." Fine as a callback. Plainer if wanted: "Now the setting I promised at the start."
- "If two outlines only overlap, you don't get a hole. You get two shapes that merge into one solid." This is a not-X-it's-Y shape, but it corrects a real mistake beginners make, so keep it.
- "Vases, cups, knobs, plant pots." A four-item fragment list. Fine when spoken.
- No em dashes, no "Here's the thing", and no inflated words found.

### O4. Metaphor clash
SKETCH MODE: "like pushing dough through a cookie cutter". Pushing dough through a shaped nozzle is extruding. A cookie cutter cuts. With the cookie-cutter-tree video coming soon, it reads oddly. Use: "like squeezing icing through a shaped nozzle" or "like toothpaste from the tube, in the shape you drew".

### O5. Inch equivalents
The plant pot and moon lamp videos give inches next to key sizes ("100 mm ≈ 4 in", "about seventeen centimeters tall, that's just under seven inches"). Add on-screen labels for the stand (about 90 × 70 × 72 mm ≈ 3.5 × 2.8 × 2.8 in) and the vase height. No narration change needed.

### O6. Spelling for captions
Past scripts spell "millimeter" (the lid, plant pot and lamp videos). This one uses "millimetres", "colour" style. Narration sounds the same either way. Only matters if the script text is reused for captions or the description.

### O7. Real flowers
If the vase is shown with water or flowers, add an on-screen note such as "For real water, print in vase mode or put a glass inside", since FDM prints often weep. Not a safety issue.

---

## Checks that passed
- Title matches the content: sketch, extrude and revolve are all covered, with two worked parts.
- Setup promises are paid off: SMOOTHNESS ("Here's the setting I promised") and ONE SKETCH, TWO BODIES ("Now the click I mentioned at the start"). See S9 for the "single click" wording.
- Extrude height is covered ("set the height in its settings... seventy millimetres"). Units are stated as millimetres throughout.
- The outro asks to like, share AND subscribe: "give it a like, share it with someone who's stuck on boxes and cylinders, and subscribe".
- Cookie-cutter-tree consistency: both use "Smooth Curve", "Finish sketch" and "click back on the first point" to close. No conflict. The cookie script says "Open the sketch editor" and "millimeter grid". That's the same feature, so no change needed.
- Hollow is described the same way as layerling-lids-long ("Two millimeter walls, open at the top").
- Facts checked against the guide: typed length/angle (Tab or <, sums, empty angle follows the mouse, Esc), right-click or double-click to end, overlap merges vs inside makes a hole, red rings on open ends, Edit sketch by double-click, fillets kept when the edge count matches, Separate Parts, live revolve preview, profile to the left of the axis, Smoothness Fine / Extra fine, Pitch makes a helix, mode badge on an imported SVG, Mirror shares points on the axis, construction lines, template picture.
- Safety: nothing hazardous. The M1 tipping issue is a usability problem, not a safety one.
