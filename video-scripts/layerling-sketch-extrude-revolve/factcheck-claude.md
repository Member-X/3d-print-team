# Fact-check: layerling-sketch-extrude-revolve.md (Draft v1)

Checked against Layerling 1.191.0 source at C:/Users/steve/layerling.
Abbreviations: GUIDE = docs/guide/en/07-sketches.md, MSG = apps/web/src/lib/messages.en.ts.
The script itself was not edited.

## Summary

8 NEEDS FIX (3 matter, 5 are wording), 1 VISUAL that won't work as written, everything else VERIFIED.

The three that matter:
1. **Star points later (TAPER AND TWIST).** Wrong. The star's point count only applies when you add the star. After that the star is ordinary corner points.
2. **"Window through the back rest" (HOLES).** The app does what the script says, but the result isn't what the narration describes. A hole in a side-profile sketch becomes a tunnel that runs sideways through the whole 70 mm width of the stand. You can't see through it from the front.
3. **Closing the vase outline with Smooth Curve (REVOLVE).** If the closing run along the axis is drawn as a smooth curve, it bows across the axis. Then the body is built as a mesh, which can't be hollowed. Switch to the Line tool for the closing run.

---

## Claim by claim

### 1. Mode switch "3D editor" / "Sketch"; ribbon Extrude / Revolve / Sweep sketch: VERIFIED
- MSG:1870 `editor.modeGeometry: "3D editor"`, MSG:1871 `editor.modeSketch: "Sketch"`.
- MSG:6023 "Extrude sketch", MSG:6025 "Revolve sketch", MSG:5993 "Sweep sketch". These are in the Create group (MSG:5949).
- GUIDE:10-14 says the switch is at the top and the three buttons sit side by side, with the cookie cutter, lathe and cable channel examples.
- GUIDE:16 confirms "a sheet with a grid. That is your drawing surface".

### 2. Sketch lies on the workplane; to draw on a face, set the workplane there first: VERIFIED
- GUIDE:18.

### 3. Clicks snap to the grid; Shift gives 15° steps: VERIFIED
- GUIDE:28 (Shift, 15° steps) and GUIDE:31 ("Every point you click lands on the snap grid").

### 4. Lines by numbers: VERIFIED (all parts)
- GUIDE:211 covers these: type a number after the first point and two fields open, Length and Angle. Tab or `<` moves to the angle, Enter sets the point, and Esc closes the fields without ending the chain.
- GUIDE:213 covers the angles (0 right, 90 up, 180 left, 270 down, counterclockwise), the empty angle that follows the pointer, and sums like "40+12.5" in both fields.
- MSG:5692-5693 "Length" / "Angle", and MSG:5694 hint text matches.
- "Go round the other way to a clock" is a correct plain way to say counterclockwise.

### 5. Arc tool: VERIFIED
- GUIDE:35-38: click two ends, then a third point it runs through. "An end clicked on an existing point joins it." MSG:5951 "Arc".

### 6. Closing and ending: VERIFIED
- GUIDE:60-63: click the first point to close. To end an open chain, right-click without moving or double-click the last point. "A body comes only from a closed outline."

### 7. Click a corner to see lengths and angle; click the value to type: VERIFIED
- GUIDE:194 (lengths at a point) and GUIDE:227 (the angle shows where two straight lines meet; click the value and type a new angle; one line turns about the corner and keeps its length).
- MSG "sketch.clickToEditAngle".
- Small note: the angle only shows where exactly two straight lines meet (GUIDE:233). The back-rest corner qualifies, so the narration is fine.

### 8. Fillet corner / Chamfer corner: VERIFIED
- GUIDE:237-239 covers the radius field plus the check mark, Shift-click or a frame, choosing from the bar, the same radius for all, and corners between two straight lines only.
- MSG:601 "Fillet corner", MSG:603 "Radius", MSG:611 "Chamfer corner".

### 9. Holes, overlapping outlines, Add sketch shape, X/Y fields: VERIFIED on the app. The hole in the stand NEEDS FIX (see 9b)
- GUIDE:89-94: a hole only comes from an outline lying wholly inside another, and overlapping outlines merge.
- GUIDE:81 and SecondaryToolbar.tsx:131-142: Rectangle, Circle and Star are all in the menu (MSG:5969, 5972, 5973, 5981).
- GUIDE:113: the width and height pills can be typed into.
- GUIDE:123: "The X and Y fields show where the middle of the selection lies, in mm from the sketch's origin." MSG:629-630.

### 9b. "A window through the back rest": NEEDS FIX (design logic, not an app fact)
The stand is drawn as its side profile and extruded 70 mm, so any hole in that sketch runs along the extrusion, straight through the stand from its left side to its right side. A rectangle placed inside the back-rest strip of the profile becomes a tunnel through the inside of the back rest. Looking at the back rest from the front, you see no window. With a back rest only a few millimetres thick, as the VISUAL describes (the "short cap" sets its thickness), the hole also leaves paper-thin walls. A see-through window in the back rest would need a separate hole body in 3D, or a sketch on the back-rest face. That's outside this video's flow.

Replacement for the SETUP phrase:
> First, a phone stand, drawn by typing lengths and angles, with rounded corners and a hole cut through its side.

Replacement for the first HOLES paragraph:
> Now let's take some filament out of the stand. A hole in a sketch is just a second outline drawn completely inside the first. Open Add sketch shape, pick a rectangle or a circle, and drag it into the thickest part of the stand. Then pull its handles to size it, or type the width and height. Because we're drawing the side of the stand, that hole will run straight through it, from one side to the other. To put it in an exact spot, use the X and Y fields in the bar above the sketch. They say where the middle of the selection is, in millimetres from the sketch's origin.

VISUAL note: draw the stand with a solid wedge under the back rest, or with a back rest about 15 mm thick, so the hole leaves walls of 3 mm or more. Then place the hole in the wedge. Printed on its side, this hole runs straight up, so it needs no supports.

### 10. Finish sketch, height = extrusion, open ends ringed red: VERIFIED
- GUIDE:261: "The outline stands as a body on the workplane. In its settings you change the height... as with any other shape."
- GUIDE:262: "If the outline is not closed, the message says so and the open ends are ringed in red."
- MSG:6020 "Finish sketch". MSG:2403 "The outline is open at the {count} points ringed in red."

### 11. Edit sketch / double-click; fillets re-laid; Undo: NEEDS FIX (one word)
- MSG:3153 "Edit sketch". GUIDE:271 covers the double-click, and GUIDE:261 says the sketch opens at the size the body has.
- Fillets and chamfers are laid again if the new body has as many edges as before; otherwise they're left out (GUIDE:271).
- **But the message says how many were left out, not which ones.** See MSG:1808: "{skipped} of the {count} fillets and chamfers were left out ... Undo brings them back."

Replacement:
> Add or remove a corner, and Layerling tells you how many it had to leave out.

### 12. Several outlines = one body; Separate Parts: VERIFIED
- GUIDE:273: each outer outline becomes its own body, with its own sketch, and can be raised or lowered one by one. MSG:3401 "Separate Parts".
- Caveat for the recording: edge treatments block Separate Parts (GUIDE:273), so don't fillet the stand in 3D before demoing it.

### 13. Taper and Twist & Lean; kept after an edit; star points changeable later: NEEDS FIX
- Taper and Twist & Lean exist on an extruded sketch body: MSG:3422 "Taper", MSG:3423 "Twist & Lean", ShapeInspector.tsx:5634-5636 and 6718-6746. The sketch kind isn't in SHAPES_WITHOUT_TAPER (workplaneShapes.ts:148). VERIFIED.
- They stay when the sketch is edited and rebuilt: editorSketchCad.ts:232-256 `withExtrudeDeformsKept` ("A sketch body built again after its sketch was edited keeps its taper, twist and lean"). GUIDE:320 says the same. VERIFIED.
- **"Change the number of points later" is WRONG.** "Sides / points" (MSG:5982) is a field at the bottom of the Add sketch shape menu. It applies only to the next shape you add (GUIDE:83-84, SecondaryToolbar.tsx:1918-1925). sketchPrimitives.ts:294-304 turns the star into plain corner points with straight lines between them, and GUIDE:85 says "Like every sketch shape they are ordinary corner points afterwards." To get a different number of points, you set the field and add a new star.

Replacement for the TAPER AND TWIST narration:
> Extrude has a couple of tricks before we move on. Open Add sketch shape, set the number of points at the bottom of the menu, and add a star. Finish it, and make it tall. In its settings, Taper makes the top smaller than the bottom, and Twist and Lean turns the shape as it goes up. Together you get a twisted star vase, from one flat star. And because the sketch is still there, you can open it later and drag the star's points to reshape it, and the taper and twist stay on.

VISUAL update: show the "Sides / points" field at the bottom of the menu before clicking Star.

### 14. Revolve: axis, left side, live preview, ground line, other bodies, Finish revolve: VERIFIED, with one NEEDS FIX in the drawing steps
- GUIDE:279 covers all of these:
  - draw half the cross-section to the left of the axis
  - a 3D preview next to the sketch that you can turn, shift and zoom
  - the other bodies are shown from the front, with the axis at the middle
  - the horizontal line through the middle is the ground
  - a profile drawn above it stands higher, with its lowest point as the foot
  - move the profile further from the axis for a bigger radius
- MSG:5992 "Finish revolve".

**NEEDS FIX: "Then come back along the axis and close the outline" while still on Smooth Curve.** In a closed Smooth Curve outline every point bends (GUIDE:56). So the run back along the axis bows, and part of it crosses to the right of the axis. GUIDE:281 says "A profile that reaches across the axis cannot be built exactly and becomes a mesh." A mesh revolve can't be hollowed or filleted (MSG:1476), and that breaks the Hollow demo in THIN WALLS. Switching tools mid-chain carries on from the last point (GUIDE:62).

Replacement sentence:
> Then switch to the Line tool, which carries on from the last point, go straight in to the axis and down it, and click the first point to close the outline.

A straight top line also gives the vase the flat top face the Hollow tool needs to leave open (MSG:1474 "This body has no flat top face to leave open").

### 15. Smooth Curve lays a flowing curve through the points: VERIFIED
- GUIDE:53-55. MSG:5953 "Smooth Curve".

### 16. A revolved body is exact and can be hollowed: VERIFIED
- GUIDE:281: "A revolved body is an exact body... you can hollow it, for a cup or a vase." MSG:1376 "Hollow".
- This only holds if the profile stays left of the axis (see 14).

### 17. Stroke in a revolve: NEEDS FIX (two small wording points)
- GUIDE:303-312: Stroke is in the finish section, "Build as a stroke" (MSG:5666), and there's a "Width" field (MSG:5667). An open line to the left of the axis is turned as a thin band.
- Floor plus wall from one line: TRUE, if the line starts on the axis. sketchStroke.ts:230-233 clips the stroked band at the axis (x <= 0), and GUIDE:312 says "What reaches across the axis is cut off at it." So a line that runs from the axis along the ground and then up the side gives a solid floor disc plus the wall. A line that starts away from the axis would leave a hole in the middle of the floor.
- An open line's stroke is always centred on the line (MSG "sketch.strokeAlignHint"). Half the width sits below the ground line, so the body's lowest point becomes the foot (GUIDE:279). Nothing breaks.
- **Tick wording:** GUIDE:304 says the Stroke button switches the stroke on as it opens the window, so the tick is already set. "Tick Build as a stroke" isn't wrong, but on screen the box will already be ticked.

Replacement for the second THIN WALLS paragraph:
> The second is done in the sketch. Draw the wall as one open line, to the left of the axis, without closing it. Start on the axis, run along the ground for the floor, then go up the side. Then click Stroke. Build as a stroke is already ticked, so just set a width, say two millimetres. Layerling builds the line itself at that thickness, so you get the wall and the floor in one go, and the revolve spins that thin band. Where the band reaches the axis, it's simply cut off there.

VISUAL note: draw the floor with the Line tool, then switch to Smooth Curve for the wall. A Smooth Curve run along the ground would bow the floor.

### 18. Smoothness Fine / Extra fine: NEEDS FIX (scope)
- MSG:4019-4023 has "Smoothness": Standard / Fine / Extra fine, with the hint "more triangles and a slower design". GUIDE:283 covers the facets showing in the view, the export and the print.
- **It only exists on an exact revolved body.** LayerlingEditor.tsx:17415 says "revolveSmoothness is for an exact revolved sketch body; a helix or an older mesh revolve takes sides instead". ShapeInspector.tsx:1091 has it in the revolve settings. "A round body" suggests every round shape has it, including cylinders.

Replacement first sentence:
> Here's the setting I promised. A revolved body is cut into lots of small flat pieces for the screen, the export and the print.

### 19. Pitch makes a helix, "like filament on a spool": VERIFIED (narration). The VISUAL needs a change
- GUIDE:285: "a Pitch above 0 ... the outline winds up as a helix instead: one continuous strand, like filament on a spool or a coil." MSG:4053 "Pitch".
- **VISUAL problem:** "a small circle profile, Pitch 8, it becomes a coil." A circle from Add sketch shape starts 20 mm across (GUIDE:86). GUIDE:285 says "Turns closer than the outline is high melt into one body." So a 20 mm circle with pitch 8 melts into a solid tube and you won't see a coil. Shrink the circle to about 5 mm across, or use a pitch larger than the circle, such as a 6 mm circle with pitch 10.
- Also, a helix is a mesh: it can't be hollowed or filleted, and it uses Sides instead of Smoothness. The narration doesn't claim otherwise.

### 20. Mode badge switches Extrude/Revolve, also on an existing body; SVG to knob or vase: VERIFIED
- GUIDE:275. MSG:5997 "Extrude sketch", MSG:1805 "Revolve sketch" (the badge labels). The badge also offers "Sweep sketch" (MSG:5996), but the narration's "Extrude sketch or Revolve sketch" is fine as a simplification.
- Recording note: edge treatments are dropped when you switch (GUIDE:275).

### 21. Construction lines, Mirror, shared points, trace a picture: VERIFIED
- Construction lines: GUIDE:249 ("drawn dashed and never counts as outline"), MSG:5955.
- Mirror: GUIDE:245 ("Points that lie on the axis are shared, so a half outline whose ends sit on the axis becomes one closed outline"), MSG:569 "Mirror", MSG:573 "Left-right".
- Template picture: GUIDE:157-158 and GUIDE:335, MSG:5986 "Add Image".

### 22. Stand printed on its side: no layer lines across the bend: VERIFIED (general printing knowledge)
When the side profile is extruded upward from the bed, each printed layer is a full copy of the side outline. The bend where the back rest meets the base lies inside every layer as one continuous extrusion path. No layer boundary crosses that joint, so it isn't the weak direction. The layer lines run across the 70 mm width and show as lines on the two flat side faces. They don't run across the bend. This is the standard way to print a stand or bracket strong. Bonus: a hole in the profile runs straight up, so it needs no supports.

### 23. "Six well placed points print smoother than sixty": VERIFIED, with a caveat
- GUIDE:377: "An outline with a few well-placed points gives a smoother body than a tangle of many."
- GUIDE:346 (trace): "fewer give smoother curves".
- The print follows the body, so a wobbly curve prints wobbly. "Prints smoother" is a fair plain-spoken extension. If you want to match the guide word for word, use:
> A curve through six well placed points comes out smoother than one through sixty.

---

## Other narration checked: VERIFIED
- Sweep sketch "for things like a cable channel that turns a corner": GUIDE:14.
- "Drag a point, type a new length, and finish again. The solid is rebuilt": GUIDE:271.
- Typed sequence "ninety, Tab, zero, Enter" and "six, Tab, ninety": consistent with GUIDE:211-213.
- "Click a number ... if the back rest should lean a bit more, click the angle and change it": GUIDE:227.
- "Hollow tool, the same one you'd use on a box": MSG:1376, MSG:1676.

## Word count impact
The replacements for 9b, 13, 14 and 17 are each a little longer than the lines they replace. The others are about the same length. The Long's narration word count goes up slightly, not down.
