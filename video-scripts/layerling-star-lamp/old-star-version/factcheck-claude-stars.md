# Fact-check (Claude): layerling-star-lamp Long

Script checked: `scratchpad/layerling-star-lamp-long.md` (NARRATION lines only).
Sources:
- Layerling source at `C:\Users\steve\layerling`: `apps/web/src/lib/messages.en.ts`, `components/workplane/ShapeInspector.tsx`, `lib/loftGeometry.ts`, `lib/regularPolygonFootprint.ts`, `scripts/layerling-mcp-tools.mjs`
- The real model, read live with `layerling_list_objects` (editor 66968, objects "Lamp base", "Star shade", "Star punch (16 stars)", "LED lamp (59.5 x 8.3 + tape)")
- Web pages for the lamp kit, listed in section C

Summary: **5 MUST FIX, 9 SHOULD FIX, 6 OPTIONAL**

---

## A. MUST FIX

### M1. The Long is under the 8:10 floor
The narration is **1,487 words**. At 185 wpm that is **about 8:02**. The 8:10 floor needs at least 1,511 words, so aim for 1,530 or more. The chapter list ends at 10:50, which assumes pauses that the spoken words don't cover, and the +10% voice rate makes the read faster still.
**Fix:** M2, M4, S5 and S7 below add about 90 words in total, which is enough. Check the count again after editing. Re-time the chapters after the voiceover is made.

### M2. The base is never turned 22.5°, so a viewer's shade won't fit (NEEDS FIX)
In the real model the whole **"Lamp base" group is rotated 22.5°** (rotation y = 22.5), the same as the shade loft. The script only says to turn the shade.
- Layerling fits a polygon into its width × length box with a corner on each axis (`polygonPoints`, angle 0 gives a corner straight ahead). The 82 mm octagon is therefore 82 across the **corners**, and the ring is 76.6 across the corners.
- If you turn only the shade, the ring's corners (radius 38.3 mm) meet the inside flats of the shade (35.9 mm from the middle). The shade then can't drop on.
- With both turned, the gap is about 0.5 mm per side, at the corners and at the flats. That matches "a few tenths".

Replacement for LOFT THE SHADE, line 3:
> "Then turn it twenty two and a half degrees, so a flat face points straight at you. Turn the base the same twenty two and a half degrees too. If only one of them is turned, the two octagons don't line up and the shade won't drop on. That matters for the next step as well."

### M3. Wrong UI name: "Check print" (NEEDS FIX)
The tool is called **"Print check"** (`editor.tool.printCheck`, `printCheck.title`). Its help text says it "Looks for thin walls, parts in the air, small contact with the plate, overhangs and open meshes", so the advice itself is good.
Replacement (WHERE LOFT HIT ITS LIMITS, last line):
> "The lesson: after a loft, run Print check, or try one quick cut. If it reports open edges or the cut fails, simplify the loft before you build on top of it."

### M4. The base's bridge claim is wrong (NEEDS FIX)
In the model:
- The pocket is open at the top.
- The plug slot is a 40 mm tall hole from −1 to 39 that runs right through the 36 mm base, so it is open top and bottom.

Neither has a bridge. The only bridge in the base is the **roof of the cable groove**: 7 wide, cut 5 mm up into the bottom.
Replacement (PRINTING, line 1):
> "Export both parts. The base prints flat on its foot. The pocket and the plug slot are open at the top, so the only bridge is the roof of the cable groove underneath. At seven millimeters wide it's short enough to print without supports. I printed mine in a dark gray filament."

### M5. Can the button box pass through the slot? (UNVERIFIABLE, confirm with the real kit)
The script says the cable runs light → inline button box → USB plug. In ASSEMBLY the plug end is fed **down through the slot and out of the groove**. That means everything after the light has to pass through the 17.5 × 10.5 mm slot and its 36 mm long passage: the button box as well as the plug. No source gives the button box size.
- If the real footage shows it passing, keep the line and add the clause below, so viewers with a bulkier plug know what to measure.
- If it doesn't pass, the slot size or the assembly step is wrong.

Replacement (ASSEMBLY, line 2), worded for the case where it passes:
> "Feed the USB plug down through the slot, then the little button box after it, and lead the cable out along the groove."

---

## B. SHOULD FIX

### S1. "S-curve setting": the UI label is "Smooth transition (%)" (partly VERIFIED)
- The label is `prop.loftSmooth` = **"Smooth transition (%)"**, range 0 to 100, in steps of 5.
- The hint text (`loft.smoothHint`) says: "0 is a straight taper, like a cone. 100 gives an S-curve: the sides leave both ends straight up..."
- The script's "at zero … straight, like a cone" is VERIFIED.
- "The sides leave both ends straight up" is the description of **100**. At 60% they only partly do. The model's Base loft has loftSmooth 0.6, which is VERIFIED.

Replacement (LOFT THE BASE, line 3):
> "Now the Smooth transition setting. At zero the sides run straight, like a cone. At a hundred they make a full S-curve, leaving both ends straight up and bending in between. Sixty percent gives the foot a soft flare, like the bottom of a candlestick."

### S2. Loft field names (NEEDS FIX for on-screen accuracy)
The UI labels are:
- **Bottom Outline** and **Top Outline**, with the options **"Circle / ellipse"**, "Rectangle" and "Polygon"
- **Bottom Width / Bottom Length** and **Top Width / Top Length**, with no single diameter field
- **"Top Corners"** for the polygon count, not "sides"
- "Height"
- **"Wall Thickness (0 = solid)"**

Replacement (LOFT THE BASE, line 2):
> "A loft joins one outline at the bottom to a different outline at the top. Drop a Loft shape onto the workplane. Set Bottom Outline to Circle, one hundred and ten millimeters for both width and length. Set Top Outline to Polygon with eight corners, eighty two millimeters each way. Make it twenty four tall."

In LOFT THE SHADE, "Set the wall to two millimeters" is fine. The VISUAL callout should read "Wall Thickness 2".

### S3. Star field names (NEEDS FIX)
The labels are **"Points"**, **"Outer dimension"** and **"Inner dimension"** (`prop.starPoints/starOuterSize/starInnerSize`). The model uses 5 points, 8 outer and 3.8 inner, which is VERIFIED.
Replacement (STARS, line 1):
> "Now the stars. Drop a Star shape. Five points, outer dimension eight millimeters. Bring the inner dimension down to about four so the points get sharp, and stand it up so it faces the shade."

### S4. The second column isn't made with Pattern (wording)
Pattern's Row layout makes the 8 copies going up, using "Count (with original)" 8 and "Spacing Z (height)" 15, which is VERIFIED. The model confirms the rows 15 apart and the second column 14 over and 7.5 up (x −7 → +7, elevations 2.5 → 10). But "copy that row once more, 14 to the side, 7.5 up" is a plain copy and move, not a Pattern setting. Saying so stops viewers hunting for it in the Pattern panel.
Replacement (STARS, line 2, second sentence):
> "Then select the whole row, hold Alt and drag a copy, and move it fourteen millimeters to the side and seven and a half up, so the two columns zigzag."

### S5. Lamp kit specs need hedging (see table in C)
The 59.5 × 8.3 figures appear only on a third-party listing. Bambu-store and reseller listings give **D59 × H18 mm**, which probably includes the mount or cable exit. The **40 mm pad and the USB-A plug are not confirmed by any source**. The kit also ships **2 spare screws and spare double-sided tape**, so "no screw holes to line up" is true of this design but could read as if the kit has no screw option.
Replacement (THE LIGHT, line 1). This adds the measured framing and the 3 W / 5 V facts:
> "Everything starts with the part you're designing around. This is Bambu Lab's LED Lamp Kit. It's a three watt light that runs on five volts. The light itself is a flat disc. I measured mine at fifty nine and a half millimeters across and eight point three thick. It sticks down with a round adhesive pad on the back, so this design needs no screw holes. The cable comes out of the side edge, runs to a little button box, and ends in a USB plug."

### S6. The Loft-limits section overstates the problem (observed, not documented)
Nothing in the source documents either failure. Two things make the current wording misleading:
- Layerling's **default polygon is a hexagon** (`DEFAULT_LOFT.bottomSides: 6`).
- Its **default loft is a rectangle to a circle**. Changing from a polygon to a round outline is the normal use of the tool.

The source does confirm that a polygon is fitted into its width × length box (`regularPolygonFootprintScale`). Its own code comment says a hexagon is wider across the corners than across the flats, so width and length must be set in that ratio to keep it regular. That part of the script is VERIFIED.

Replacement (WHERE LOFT HIT ITS LIMITS, lines 1 to 3):
> "Now the part I promised. My first plan was a six-sided shade that turned round at the top. On the Layerling version I used, the base and shade came out with broken surfaces, and the cuts wouldn't go through. Two things caused it in my tests."
> "First, a loft polygon is fitted inside a box. A regular hexagon is wider across its corners than across its flats, and when I set the box to match that, my loft broke. Plain hexagons are fine; it was that combination that failed for me. An octagon fits a square box, so it just works."
> "Second, going from a polygon to a circle with a wall on it left open edges in my test, and the cuts also failed after I twisted the loft. So I kept the shade octagon to octagon with a plain taper, and saved the round-to-octagon change for the base, where it's solid and worked fine."

### S7. Missing: heat and charger note (adds words, helps the length floor)
The kit is 3 W at DC 5V. A viewer will ask whether the LED melts the shade. PLA softens at about 140°F (60°C). This is a low-power LED and the shade's top is open, but no source gives running temperatures, so don't claim one. Add after "Plug it into a USB charger.":
> "Any ordinary five volt phone charger will do. It's only about three watts, and the open top lets warmth escape, but feel the shade after the first hour anyway. PLA starts to soften around one hundred forty degrees Fahrenheit, sixty Celsius."

### S8. "Tuck the cable into the notch": no notch was ever named
The script calls this part the slot "biting into the wall". Replacement (ASSEMBLY):
> "Peel the pad on the light, press it into the pocket, and tuck the cable into the slot where it cuts into the pocket wall."

### S9. Shade printing claim: fair, but soften "bridge cleanly"
The star holes are 8 mm across in a 2 mm wall that stands upright and leans in about 3°. The top edges of each hole are short overhangs and bridges of a few millimeters. That is fair for no supports, but "cleanly" promises too much.
Replacement (PRINTING, line 2, last sentence):
> "The star holes are only eight millimeters across, so their top edges are short enough to print without supports. You may see a little droop on the upper points, but nobody notices once it's lit."

The claim that white or light filament glows and makes the stars stand out is VERIFIED as general practice and fair.

---

## C. Claim-by-claim table

| # | Claim | Status | Source / note |
|---|---|---|---|
| 1 | Free CAD that runs in the browser | VERIFIED | `welcome.lead`: "CAD for 3D printing, right in your browser … Free, no account, no installation"; AGPLv3 README |
| 2 | Kit is 59.5 mm across | NEEDS FIX (hedge as measured) | Only a third-party listing gives 59.5 × 8.3 ([Newegg](https://www.newegg.com/3dzwman-led-lamp-kit-001/p/1GS-0178-005D4)). [3DJake](https://3djake.com/bambu-lab/led-lamp-kit-001) and [Mindkits](https://mindkits.co.nz/LED-Lamp-Kit.aspx) say 59 × 18 mm. Model stand-in: 59.5 × 9 |
| 3 | 8.3 mm thick | NEEDS FIX (hedge as measured) | as above |
| 4 | Round 40 mm adhesive pad on the back | UNVERIFIABLE (40 mm) | Listings confirm spare double-sided tape is included; no size given ([3DJake](https://3djake.com/bambu-lab/led-lamp-kit-001)) |
| 5 | USB powered | VERIFIED | "DC 5V", "use a USB power supply" ([Mindkits](https://mindkits.co.nz/LED-Lamp-Kit.aspx)), 3 W, 1.5 m cable ([3DJake](https://3djake.com/bambu-lab/led-lamp-kit-001)) |
| 6 | Cable leaves from the side edge | UNVERIFIABLE | No listing says. Trust the user's real kit |
| 7 | Inline button box | UNVERIFIABLE (likely) | A [MakerWorld](https://makerworld.com/models/700955) lamp built on the kit mentions an on/off button; no official spec |
| 8 | USB plug is a flat oblong (USB-A) | UNVERIFIABLE | Plug type not stated anywhere. A typical USB-A overmold is about 15–17 × 7–9 mm, so it fits 17.5 × 10.5; very chunky ones won't |
| 9 | Loft base 110 round → 82 octagon, 24 tall, smooth 60% | VERIFIED | Model "Base" loft settings |
| 10 | Smooth 0 = straight like a cone; S-curve leaves both ends straight up | VERIFIED (describes 100, see S1) | `loft.smoothHint` |
| 11 | Ledge octagon 82 × 6, seat 76.6 × 6 | VERIFIED | "Shade ledge" at elevation 24, "Shade seat" at 30 |
| 12 | Inside of the shade about 78 across the points | VERIFIED | The wall shrinks the apothem by 2 (`insetSection`): 82 × (37.88−2)/37.88 = 77.7 |
| 13 | Ring 76.6 leaves a few tenths all round | VERIFIED (only if base and shade are both turned, see M2) | Gap about 0.53 mm at the corners and 0.50 at the flats |
| 14 | Cut out: Part (stays), Body to cut, Clearance, Cut out | VERIFIED | `cutOut.part/host/clearance/apply` |
| 15 | Clearance = how much bigger the hole is on every side | VERIFIED | `cutOut.clearanceHint` (Layerling suggests 0.2 as usual; 0.4 is the user's choice, fine) |
| 16 | Stand-in stays where it was | VERIFIED | `cutOut.help` "The part itself stays as it is" |
| 17 | Stand-in 59.5 × 9, top flush with the ring | VERIFIED | elevation 27 + 9 = 36 = ring top. Pocket made 60.3 × 9.8 |
| 18 | Hull wraps everything like shrink-wrap | VERIFIED | `welcome.moreHullBody`; the hull is convex |
| 19 | Two holes hulled give a hole slot | VERIFIED | MCP doc: "when all of them are holes, the hull is a hole itself, so two cylinder holes cut a slot" |
| 20 | Slot from 10.5 holes 7 apart = 17.5 × 10.5 | VERIFIED | "USB plug slot (hull)" 17.5 × 10.5 × 40; the arithmetic checks out |
| 21 | Slot bites into the pocket wall | VERIFIED | Slot center 29.06 from the middle, spans 23.8–34.3; pocket radius 30.15, so about 4 mm into the wall |
| 22 | Groove box across the bottom to the back | VERIFIED | "cable groove" 7 × 34 × 6 at −1, so 5 mm deep |
| 23 | Shade octagon 82 → 66, 140 tall, wall 2, open both ends | VERIFIED | "Shade" loft; `prop.loftWall` hint: "more makes a tube open at both ends" |
| 24 | Shade turned 22.5 so a flat faces front | VERIFIED | Loft rotation y 22.5; footprint 75.76 = 82·cos 22.5° |
| 25 | Star 5 points, 8 mm, inner reduced | VERIFIED | starPoints 5, size 8, starInnerSize 3.8 |
| 26 | Pattern row 8 copies, 15 apart; second column 14 over, 7.5 up; 16 stars grouped | VERIFIED | "Star punch (16 stars)" children (see S4 for the wording) |
| 27 | Punch: Punch (stays), Body to punch, Direction, Punch | VERIFIED | `punch.punch/target/axis/apply` |
| 28 | Select stars first, then the shade | VERIFIED | `status.punchSelectTwo`: "first the punch, then the body to punch" |
| 29 | Outline seen along one direction cut straight through | VERIFIED | `punch.help` |
| 30 | Stars don't have to touch | VERIFIED | MCP doc "the two need not touch"; the outline must still overlap the shade seen along that axis (`status.punchMiss`) |
| 31 | Goes all the way through, so the back face gets stars too | VERIFIED | MCP doc "cut through the whole target" |
| 32 | Y = front to back, X = side | VERIFIED | `punch.axisHint` "X runs left to right, Y front to back, Z up" |
| 33 | Rotate the shade 45 and punch twice more for 8 faces | VERIFIED | Model: inner group rotated 45 with two more outline cuts, four punches in all |
| 34 | Stars stay as they were; hide them | VERIFIED | Punch subtitle "the punch stays". The menu label is "Hide selected" |
| 35 | Loft polygon fits a box | VERIFIED | `regularPolygonFootprintScale`, `polygonPoints` |
| 36 | Hexagon with width ≠ length broke the loft | UNVERIFIABLE (observed in testing, not documented); overstated, see S6 | |
| 37 | Polygon → circle with a wall left open edges; twist broke the cuts | UNVERIFIABLE (observed, not documented); hedge, see S6 | |
| 38 | Print check finds problems | VERIFIED with the wrong name (M3) | `printCheck.help` includes "open meshes" |
| 39 | Base needs no supports, short bridges at slot and pocket | NEEDS FIX (M4) | Slot and pocket are open-topped; only the groove roof is a bridge (7 mm) |
| 40 | Shade upright, no supports, star points bridge | VERIFIED-ish; soften (S9) | |
| 41 | Light filament glows | VERIFIED (general) | |
| 42 | Hook: "one of those tools couldn't do what I asked", with a workaround | VERIFIED, paid off | 8:35 section and the octagon workaround |

---

## D. OPTIONAL

- **O1. PROMISE line:** "Stick around for the end" doesn't fit, because the limits section is at 8:35 and printing and the reveal come after it. Replacement: "Stick around, because later on I'll show you where Loft hit its limits and what I did instead."
- **O2. HOOK:** to match the S6 hedging, use "And one of those tools hit a limit on what I asked it to do. I'll show you the workaround." This keeps the same length.
- **O3. Cut out clearance:** optionally add "Layerling suggests point two for a normal fit; I went bigger because a pocket this wide is easier to fit with a bit of room." This adds words and is accurate (`cutOut.clearanceHint`).
- **O4. Hull:** "one smooth shape" could become "one smooth, convex shape" so viewers know it won't follow inward curves.
- **O5. Punch:** optionally add "If you don't pick one, Layerling chooses the direction the punch stands furthest from the body" (`punch.axisHint`).
- **O6. Chapters:** the estimated chapter times run to 10:50. Re-time them from the real voiceover before writing youtube-description.md.
