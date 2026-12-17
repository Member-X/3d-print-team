# Fact check and independent review: three sketch Shorts

Checked 2026-12-05 against Layerling 1.191.0 source (C:/Users/steve/layerling) and the companion Long. No script files were edited.

Abbreviations:
- GUIDE = C:/Users/steve/layerling/docs/guide/en/07-sketches.md
- MSG = C:/Users/steve/layerling/apps/web/src/lib/messages.en.ts
- INSP = C:/Users/steve/layerling/apps/web/src/components/workplane/ShapeInspector.tsx
- PRINT = C:/Users/steve/layerling/docs/guide/en/11-printing.md
- LONG = video-scripts/layerling-sketch-extrude-revolve/layerling-sketch-extrude-revolve.md
- S1 / S2 / S3 = the three Short scripts

Narration word counts (spoken lines only): S1 132, S2 132, S3 121. All three are inside the 120-140 target. The replacements below keep each Short at or under 140.

---

## Findings by grade

### MUST FIX

**M1. S2 TIP: the overhang is on the wrong part of the vase (S2 line 18)**
> "Where the side comes back in steeper than about forty-five degrees from upright, it may need supports."

- Layerling only marks faces that point down: "Every face that points down more steeply than 45° is then hatched red and white" (PRINT:47). Print check uses the same figures (PRINT:100).
- The vase in this Short is a solid revolve. Its waist and neck get narrower as they rise, so those faces point up and print fine. The overhang is on the belly, where the side swings out again above the waist. The underside of that bulge faces down.
- On a hollow vase, or one printed in vase mode, an inward-leaning neck also overhangs, on the inside of the wall. The Short's own close sends viewers to thin walls, so that case matters too.
- This also contradicts an earlier channel script. 7-print-fails/7-print-fails.md line 80 says: "A good rule of thumb is that anything leaning out more than about forty-five degrees needs support." The Short says "comes back in".
- The 45-degree rule itself is correct as a rule of thumb: [Snapmaker 45-degree rule](https://www.snapmaker.com/blog/45-degree-rule-3d-printing/), [All3DP supports guide](https://all3dp.com/1/3d-printing-support-structures/).
- The Long has the same wording at LONG:82, and its VISUAL at LONG:84 says "Print check overhang colours on the neck". The Long is already voiced, so the narration may have to stay. If Print check is recorded on the solid vase, though, the hatching will show under the belly, not on the neck. The S2 TIP VISUAL ("Print check") will show the same thing.

Replacement (22 words to 29, so S2 becomes 139 with M1 and S2-1):
> Keep the slopes gentle. Where the side swings out steeper than about forty-five degrees from upright, it may need supports. Hollow it, and the neck counts too.

VISUAL: if Print check or Show overhangs is shown, frame the hatching under the belly.

---

### SHOULD FIX

**S1-1. S1 HOW: the back rest seems to start at the end of the base (S1 line 13)**
> "So ninety, Tab, zero gives a base ninety millimeters long. Seventy at sixty-five degrees makes a back rest that leans back a little."

- In the Long, two lines come between these: "6<90" and "30<180" (LONG:28, LONG:31). Heard back to back, these two lines sound like the back rest starts at the far end of the base.
- Drawn that way, the back rest would end at about x = 90 + 70·cos65° ≈ 120 mm, about 30 mm past the back of the base. That is the exact problem review-independent.md S1 fixed in the Long.
- The angle itself is right. With the Long's lines, the back rest runs from (60, 6) to about (89.6, 69.4). That is up and toward the +x end, away from the slot and lip at x = 25-45, so it leans back as stated (25° from upright). Angle convention: GUIDE:213 ("0° to the right, 90° up, 180° to the left, 270° down").

Replacement (+4 words):
> So ninety, Tab, zero gives a base ninety millimeters long. Two short lines later, seventy at sixty-five degrees makes a back rest that leans back a little.

VISUAL: flash the "6<90" and "30<180" entries while "Two short lines later" plays.

**S1-2. S1 FINISH: "lying on its side" when the narration never says this is a side view (S1 line 18)**

The narration never says the outline is the stand seen from the side. "It becomes a solid lying on its side" only makes sense if you know that. What happens in the app is correct: Finish sketch stands the outline as a body on the workplane, and the height is set in its settings (GUIDE:251). The Long covers this at LONG:26 ("I'm drawing it from the side") and LONG:53-54.

Replacement (20 words to 23):
> Click Finish sketch, and this side view of the stand becomes a solid lying on its side, which is how it wants to print.

S1 total with S1-1 and S1-2 is 139.

**S2-1. S2 HOW: the bottom line has to start on the axis, and the sentence is a fragment (S2 line 13)**
> "A Line along the ground for the bottom."

- The Long starts this line "on the axis where it meets the ground" (LONG:80). That matters because the outline closes by coming "down the axis" to the first point.
- Closing means clicking the first point again (GUIDE:61). If the first point isn't on the axis, "down the axis to close it" can't happen.
- It is also a verbless fragment, one of the spoken-English tells this channel avoids.

Replacement (8 words to 10):
> Use Line from the axis along the ground for the bottom.

---

### OPTIONAL

**O1. S1 HOW: give viewers the full outline.** "Keep going" skips 9 of the 11 lines, so nobody can copy the stand. VISUAL only, no word cost: hold the Long's number card listing all 11 lines (LONG:31) for about 2 seconds over "Keep going". Also add inch labels as the Long does: 90 mm ≈ 3.5 in, 70 mm ≈ 2.8 in.

**O2. S2 HOW: the narration never says how the vase becomes a body.** It goes from the preview straight to the tip, and Finish revolve (MSG:5992 "Finish revolve") only appears in the VISUAL. If there is room (+5 words, so trim elsewhere):
> The 3D preview shows the whole vase as you draw, and Finish revolve builds it.

**O3. S2 HOW: the "Smooth Curve" and closing sentences are fragments (S2 line 13).** "Then Smooth Curve up the side: …" and "Then a Line across the top and down the axis to close it." Switching tools mid-chain carries the line on (GUIDE:62), so "switch to" is accurate. This costs about +4 words, so take it only with O2 left out:
> Then switch to Smooth Curve and click up the side: in for the waist, out for the belly, back in for the neck. Then switch back to Line, across the top and down the axis to the first point.

**O4. S3 PRINT: say what vase mode does.** Plant-pot-drainage glossed it as "prints a few bottom layers and then one wall in a spiral" (plant-pot-drainage.md:45). S3 has room (121 words). The slicer behaviour is confirmed by the [Bambu Lab wiki, Spiral vase](https://wiki.bambulab.com/en/software/bambu-studio/spiral-vase): one wall, no infill, no top. Replacement (+6 words):
> Print it in your slicer's vase mode, which prints one spiral wall, and it comes out as a vase.

Don't add a water claim. A single wall isn't reliably watertight, and the plant-pot video already said so.

**O5. S3 PRINT: "drag the star's points later" skips opening the sketch (S3 line 18).** The Long says "you can open it later". Opening it is Edit sketch or a double-click (GUIDE:257, MSG:3153). Replacement (+2 words):
> The sketch is still there, so you can open it later and drag the star's points, and the taper and twist stay on.

**O6. S3: star size.** A star from Add sketch shape starts 20 mm across (GUIDE:86). At 20 mm across and "tall" (the Long's VISUAL uses height 120), a tapered star is a thin spike that may wobble in vase mode. Check the footage. If the star was enlarged, fine. If not, consider "make it bigger and tall" (+2 words).

**O7. S1/S3 CLOSE wording.** Both close with "The full sketch walkthrough is on the channel. Like, share and subscribe." That passes the like/share/subscribe rule. If you want it less clipped: "If this helped, like, share and subscribe." (+3 words, fits all three Shorts).

---

## Claim-by-claim verification

### Short 1: typed lines

| Claim | Verdict | Evidence |
|---|---|---|
| "In Layerling's sketch mode" | VERIFIED | MSG:1871 "Sketch" (mode switch), GUIDE:10 |
| Line tool | VERIFIED | MSG:5950 "Line" |
| Click a starting point, then type the length, Tab, angle, Enter | VERIFIED | GUIDE:211: after the first point "just type a number: two fields open… Length… Angle. [[<]] or [[Tab]] moves to the angle… [[Enter]] sets the point". MSG:5692-5693 |
| 0 right, 90 up, 180 left | VERIFIED | GUIDE:213 |
| "ninety, Tab, zero gives a base ninety millimeters long" | VERIFIED | GUIDE:211-213. Matches LONG:28 |
| "Seventy at sixty-five degrees… leans back a little" | VERIFIED as drawn, but see S1-1 | Long outline: back rest (60,6)→(89.6,69.4), leaning toward the back (+x), away from the slot/lip at the front (x 25-45). 25° from upright |
| Click the first point to close | VERIFIED | GUIDE:61 "To close the outline, click the first point again at the end." GUIDE:64 a body comes only from a closed outline |
| Finish sketch makes a solid lying on its side | VERIFIED (see S1-2 for wording) | MSG:6020 "Finish sketch". GUIDE:251 "The outline stands as a body on the workplane". The outline is the side view, so the body lies on its side |
| Height 70 = width of the stand | VERIFIED | GUIDE:251 "In its settings you change the height". The extrusion depth runs across the stand |
| "how this stand wants to print" | VERIFIED (general printing) | Every layer is a full side profile, so the bend isn't across a layer line. Same as LONG:54, and consistent with walls-vs-infill and infill-patterns-truth ("every layer is a full L") |

### Short 2: revolve vase

| Claim | Verdict | Evidence |
|---|---|---|
| Open Sketch, choose Revolve sketch | VERIFIED | MSG:1871, MSG:6025 "Revolve sketch" |
| Axis down the middle | VERIFIED | GUIDE:279 "with the axis standing at the middle" |
| Draw half the side view to the left of the axis | VERIFIED | GUIDE:279 "you draw half the cross-section **to the left of the axis**" |
| Line, then Smooth Curve, then Line | VERIFIED | MSG:5950, 5953. GUIDE:62: switching tool mid-chain carries on from the last point. This order avoids the bowed closed curve problem (GUIDE:56; earlier factcheck-claude.md item 14). Start-on-axis is missing (S2-1) |
| Live 3D preview shows the whole body as you draw | VERIFIED | GUIDE:279 "Next to it you see a 3D preview of the revolve. It shows at once what the body will look like." |
| Steeper than about 45° from upright may need supports | Rule VERIFIED, location WRONG (M1) | PRINT:43, 47. Snapmaker / All3DP links above |
| "The full video shows two ways to give it thin walls" | VERIFIED | LONG:88-90 (Hollow tool, then Stroke). GUIDE:281 (hollow a revolved body), GUIDE:312 (stroke in a revolve) |

### Short 3: twisted star

| Claim | Verdict | Evidence |
|---|---|---|
| Open Sketch, Extrude sketch, Add sketch shape | VERIFIED | MSG:6023 "Extrude sketch", MSG:5969 "Add sketch shape" |
| Set the number of points at the bottom of the menu first, then add the star | VERIFIED | GUIDE:83-85: "At the bottom of the menu, Sides / points sets… the number… of points of the star… Both apply to the next shape you add… ordinary corner points afterwards". MSG:5982 "Sides / points", MSG:5981 "Star". SecondaryToolbar.tsx:1920. "First" matches the Long's correction (the point count can't be changed after the star is placed) |
| Finish sketch, make it tall | VERIFIED | MSG:6020. GUIDE:251 |
| Taper makes the top smaller than the bottom | VERIFIED | MSG:3422 "Taper". INSP:6727 card with Top/Bottom length and width fields (INSP ~5683-5705) |
| "Twist and Lean" turns the shape as it goes up | VERIFIED | MSG:3423 "Twist & Lean" is the card title (INSP:6746). The field inside is "Twist" (MSG:3962, INSP:5730) |
| 120 degrees | VERIFIED (in range) | INSP:5732-5734: extrudeTwist min -720, max 720 |
| Slicer vase mode prints it as a vase | VERIFIED | [Bambu wiki spiral vase](https://wiki.bambulab.com/en/software/bambu-studio/spiral-vase): one wall, no infill or top, from a solid model. Consistent with plant-pot-drainage.md:45 and adaptive-layer-height.md:115 |
| Drag the star's points later and taper and twist stay | VERIFIED | C:/Users/steve/layerling/apps/web/src/lib/editorSketchCad.ts:233-238 `withExtrudeDeformsKept` ("A sketch body built again after its sketch was edited keeps its taper, twist and lean"). GUIDE:320. GUIDE:85 (points are ordinary corner points) |

---

## Independent review

- **Contradictions with the Long:** none in S1 or S3. They use the Long's corrected wording: "leans back a little", "set the number of points… first", "drag the star's points", "vase mode". S2 repeats the Long's overhang wording, which is the M1 error. The Long's "Print check will show you" (LONG:82) would show the belly, not the neck.
- **Contradictions with earlier channel scripts:**
  - 7-print-fails.md:80 "anything leaning out more than about forty-five degrees needs support" vs S2:18 "Where the side comes back in steeper than about forty-five degrees… may need supports". M1 fixes this.
  - Vase mode: S3 is consistent with plant-pot-drainage.md:45 and adaptive-layer-height.md:115.
  - The 45° rule elsewhere (adaptive-layer-height.md:26, layerling-star-lamp) is consistent.
- **AI tells:** no em or en dashes in any of the three. No "not X but Y". No punchline closers. The fragments are S2 "A Line along the ground for the bottom." (S2-1) and the two in O3.
- **Close:** all three ask to like, share AND subscribe. Pass.
- **Things viewers didn't see:** none. "The full video" and "full sketch walkthrough" point to the real Long. Nothing mentions AI images, tools or process.
- **Plain language:** fine overall. "Vase mode" isn't explained in S3 (O4). "Axis" is clear from the visual.
- **Filament vs plastic:** "plastic" doesn't appear in any of the three. Pass.
- **Units:** all metric. Consider the inch labels the Long uses on screen (O1).

---

## Summary per Short

- **Short 1 (typed lines):** All UI names and behaviour check out against 1.191.0. The 65° back rest does lean back in the Long's left-to-right drawing. Two SHOULD FIXes for listeners: say "two short lines later" so the back rest doesn't sound like it starts at the end of the base (S1-1), and say "this side view of the stand" so "lying on its side" makes sense (S1-2). 139 words with both.
- **Short 2 (revolve vase):** One MUST FIX. The 45° overhang on a solid vase is where the side swings out (the belly), not where it comes back in. This contradicts 7-print-fails, and Print check on the footage will show the belly (M1). One SHOULD FIX: start the bottom Line on the axis, and drop the fragment (S2-1). The same overhang wording sits in the voiced Long (LONG:82, VISUAL LONG:84). Only the Long's VISUAL can still change: show the hatching where it really is. 139 words with M1 + S2-1.
- **Short 3 (twisted star):** All claims verified, including "set the points first" (the point count can't be changed later) and taper/twist surviving a sketch edit (editorSketchCad.ts:233). Only optional polish: gloss vase mode (O4), "open it later and drag" (O5), and check the star isn't still the 20 mm default size (O6). Room to grow from 121 words.
