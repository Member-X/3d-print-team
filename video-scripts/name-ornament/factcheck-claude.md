# Fact-check: name-ornament-long.md (Claude)

Checked 2026-11-28 against the Layerling source (C:/Users/steve/layerling), the recorder `layerling-recorder/ornaments-long.mjs`, the v2 build `layerling-recorder/gyro-v2-build.mjs`, the v1 recorder backup `ornaments-long.v1-gyro.mjs.bak`, the exported STLs, and web sources. No script file was edited.

The narration is currently **1,858 spoken words**, which is only 8 over the 1,850 minimum. Every fix below keeps the length the same or adds a few words. None of them shortens the script.

## Summary

- **3 fixes that matter for viewers who follow along:**
  1. Cut out's Clearance field starts at **0**, so the narration has to say "set Clearance to 0.4".
  2. The branch turn is typed as **minus** 60.
  3. Several values set off camera are never spoken: the star fillets, the arm and branch positions, the cone's Z of 0.5, the inner pin positions, and the Narrow End dropdown.
- **2 overstatements:**
  1. "Every number I type is on screen." Several parts are placed off camera through the MCP.
  2. The tree "every surface leans in gently". The upright star's side arms and the horizontal ribbon hole are real overhangs, and Print check may flag them.
- **The gyroscope numbers all hold.** That covers the radii, the gaps, the 1.9 mm reach, the 1.3 mm worst case and the v1 figure of about 1 mm. The section below shows the working.
- **Science claims:** the 45 degree rule, the 45 degree cone and the gimbal wording are verified. Change "snowflakes almost always have six arms" slightly, because most real snowflakes are irregular.
- **No contradictions** with past channel scripts. Watch one thing: 0.4 mm is the default for **Flexi joints** (flexiJoints.ts:51), not for Cut out. Cut out starts at 0, and its hint says 0.2 mm is usual. Do not call 0.4 "the default" in this video.

## A) Layerling UI and tool claims

| # | Claim (line) | Verdict | Source |
|---|---|---|---|
| A1 | Star from the shapes panel, Points / outer / inner (L22) | VERIFIED, but the wording differs from the UI | messages.en.ts:3802-3804 ("Points", "Outer dimension", "Inner dimension"); shape.star :3276 |
| A2 | Star 7 / 46 / 38 / 62 (L22) | VERIFIED against the recorder | ornaments-long.mjs:120-123 |
| A3 | Rounded star points are on screen but never mentioned | NEEDS FIX (missing step) | ornaments-long.mjs:124 sets starOuterFillet 2 and starInnerFillet 3 through the MCP; the fields exist at messages.en.ts:3805-3806 ("Outer fillet", "Inner fillet") |
| A4 | Taper: top length and width, 4 each, narrows the top while the bottom stays (L28) | VERIFIED | messages.en.ts:3154 "Taper", :3424/:3652 "Top Length"/"Top Width"; ornaments-long.mjs:132-135 |
| A5 | Twist under "Twist and Lean", 150 degrees, turns a little at each height (L29) | VERIFIED | messages.en.ts:3155 "Twist & Lean", :3666 "Twist"; linear twist `twistRadians = deg * t` at workplaneShapes.ts:269; recorder :142-144 |
| A6 | Band cylinder 46 x 10, tree lifted 10 (L35) | VERIFIED | recorder :155-161 |
| A7 | Text: Jaxon, 6.5 mm letters, 1.2 raised (L36) | VERIFIED | recorder :168-170; "Letter size" messages.en.ts:4147 |
| A8 | Wrap around a cylinder, Diameter 46, Wrap button; letters stand up on the wall after you move the text onto the band (L36-37) | VERIFIED | messages.en.ts:2982-2987. The hint itself says "What lies flat on the plate stands up on the wall ... Then centre it on the cylinder." |
| A9 | Top star: 5 points, 18, inner 8, 5 thick, 90 about X (L42) | VERIFIED | recorder :189-194; "About X" messages.en.ts:3660 |
| A10 | Ribbon hole 3.5 x 12, 90 about X, Hole cuts away instead of adding (L43) | VERIFIED | recorder :199-206; "Hole" messages.en.ts:2896 |
| A11 | Group joins everything and the hole cuts through (L48) | VERIFIED | standard Group behaviour; recorder :213 |
| A12 | Print check "looks for thin walls, parts floating in the air, and overhangs past forty five degrees" (L48) | VERIFIED but incomplete | messages.en.ts:1231: "Looks for thin walls, parts in the air, small contact with the plate, overhangs and open meshes." Overhang default is 45 degrees from vertical, adjustable from 30 to 70 (overhangLimits.ts:2-8). |
| A13 | "The tree prints standing up, with no supports, because every surface leans in gently" (L48) | NEEDS FIX (overstated) | The upright 5-point star's side arms have undersides about 50 degrees from vertical (my trig on a 9 mm / 4 mm star, before fillets), and the horizontal 3.5 mm hole has a flat roof. Both are small enough to print by bridging, but "every surface" is not true and Print check may flag them. The twisted ridges are fine: their worst trailing flank faces down only about 30-35 degrees. |
| A14 | About 80 mm tall with the star (L49) | VERIFIED | the exported twisted-tree-Jaxon.stl measures 46.0 x 47.2 x 80.2 mm |
| A15 | Green tree with a white name and star (L49) | UNVERIFIABLE (the user must check) | Already flagged in the header note. Also, the TREE7 on-screen caption (recorder :216) says "Swap filament at the band top for a two-colour name". One filament swap at the band top cannot give a white name on the band and also a white star on a green tree. If the print used AMS painting, re-record or change that caption. |
| A16 | Polygon, 6 sides, "Flat side in front", 30 x 30 x 6.5 (L54) | VERIFIED | messages.en.ts:3796, :3721; recorder :229-234 |
| A17 | Arm box "thirty four long, nine wide, six tall" (L59) | VERIFIED as numbers, but the field names differ | The recorder types **Width** 34 and **Length** 9 (:242-243). A viewer who hears "34 long" will type 34 into Length. Name the fields. The arm's position (X 25) is set off camera (:245) and never spoken. |
| A18 | Narrow Along, End width 1.6 on the outer end (L60) | VERIFIED, step missing | messages.en.ts:3177-3181 ("Narrow Along", "Narrow End", "End Width"; the hint says 0 makes a point). The recorder picks **Narrow End: Right** from a dropdown (:51-58, :247), and the narration never says so. |
| A19 | Slope Along lowers the sides and keeps the middle high, Sides lowered 4.5 (L61) | VERIFIED | messages.en.ts:3156, :3171, :3173 ("Lowers both longer sides evenly ... the middle keeps the full height") |
| A20 | Branch 14 x 6 x 4.5, narrow 1.2, sides 3.3, "turn it sixty degrees" (L66) | NEEDS FIX | The recorder types **-60** in "About Z (height)" (:270). A viewer who types +60 turns the branch inward. The branch position (X 29, Y about 5.6) is set through the MCP (:271) and is never shown or spoken. |
| A21 | Control D copies, then turn the copy the other way (L66) | VERIFIED as a shortcut, but the footage is not real | Ctrl+D = duplicate (LayerlingEditor.tsx:21625; messages.en.ts:1563, 1620). The recorder does **not** press Ctrl+D: it creates the copy through the MCP at the mirrored position (:273). The duplicate also lands beside the original ("on a free spot", messages.en.ts:1563), so a viewer has to move it to the mirrored spot. |
| A22 | Pattern, Circle, count six, centre 0,0, Create (L67) | VERIFIED | messages.en.ts:2610-2644 ("Pattern", "Circle", "Count (with original)", "Centre X/Y", "Create"); recorder :283-291 |
| A23 | Snow text 6 / 1.2 / Z 6.5, turned to read upright (L72) | VERIFIED | recorder :304-309 (rotation 270 set through the MCP; the turn angle is not spoken) |
| A24 | 9 mm loop with a short neck (L73) | VERIFIED as dimensions, but made off camera | recorder :311-312 (tube 9 mm, wall 2.2, 3 tall; neck 8 x 3 x 3) |
| A25 | Snowflake prints flat with no supports; "the only warning was about the sharp ridges" (L73) | UNVERIFIABLE | There is no recorder log. Print check has no "ridge" check, so the warning would have to be **Thin walls**. Watch SNOW5 and say which check fired. |
| A26 | Tube 70, wall 4.5, 7 tall; 59.8; 49.6; disc 39.4 (L80) | VERIFIED | recorder :333-344; gyro-v2-build.mjs:23-34 |
| A27 | Cone base radius 3, top 0, height 3, -90 about Y, X 29.5 (L85) | VERIFIED, step missing | recorder :354-360. The recorder also types **Z (height) 0.5** (:361) to centre the pin on the 7 mm ring, and the narration skips it. Without it the pin sits on the plate, off centre. |
| A28 | Pattern Circle count 2 centred on 0 (L87) | VERIFIED | recorder :365-372 |
| A29 | Cut out: the pivots stay, the ring gets a hollow "0.4 mm bigger on every side" (L92) | VERIFIED as behaviour; NEEDS FIX as an instruction | "Part (stays)" / "Body to cut" (messages.en.ts:1381-1382). The clearance is a true surface offset (`offsetShape(part, clearance, ..., "round")`, LayerlingEditor.tsx:8967-8968), and the hint says "larger than the part on every side" (messages.en.ts:1385). **But the panel opens with clearance 0** (LayerlingEditor.tsx:8999), and the hint calls 0.2 mm "usual". At 0 the pins fuse. The narration must tell viewers to type 0.4. |
| A30 | Section view through the middle, a gap of air around the cone (L93) | VERIFIED | "Section view" messages.en.ts:5136; recorder :407-419 |
| A31 | Inner pins "across" into ring 3, then "back along X" into the disc (L106) | VERIFIED as geometry; values missing | The pins are made through the MCP (recorder :434-440): across at Y about ±24.4, and along X at ±19.3. Neither value is typed or spoken. Same cone, same Z. |
| A32 | Lailani 8 mm letters, 1 mm raised, on top of the disc (L107) | VERIFIED | recorder :453-457 (Z 7) |
| A33 | "Lailani is the longest of the three names, so she got the biggest space" (L107) | NEEDS FIX (wrong comparison) | Lailani is the longest name (7 letters against 5 and 6), but the 39.4 mm disc is not the biggest space. The tree band is 46 mm across with about 144 mm around it. What she got is the **biggest letters** (8 against 6.5 and 6). |
| A34 | Print check: 4 pieces, no warnings (L107) | UNVERIFIABLE from files | It is a caption in the recorder (:464), and the real `layerling_check_print` result goes to the console only (:467-468), with no saved log. Check the GYRO5 clip for "Nothing found". The sideways cones sit right at 45 degrees, and the source deliberately does not flag exactly 45 (overhangLimits.ts:17-22). The rounded tip of each socket is slightly steeper, so a warning is possible. |
| A35 | "Every number I type is on screen" (L17) | NEEDS FIX (overstated) | These are set through the MCP and never typed: the star fillets, the arm and branch positions, the branch copy, the snowflake text turn, the loop and neck, ring 3 and the disc (shown in captions only), the inner pin positions, and the outer ribbon loop. |

## B) General 3D printing and science claims

| # | Claim | Verdict | Source |
|---|---|---|---|
| B1 | Slopes up to about 45 degrees from straight up print without supports (L86, L48) | VERIFIED. Matches print-in-place-hinges and Layerling's own default. | [Snapmaker 45-degree rule](https://www.snapmaker.com/blog/45-degree-rule-3d-printing/), [All3DP overhangs](https://all3dp.com/2/3d-printing-overhang-how-to-master-overhangs-exceeding-45/); overhangLimits.ts:2-6 |
| B2 | A cone whose height equals its base radius has 45 degree sides (L85) | VERIFIED | trig: atan(3/3) = 45 degrees, so the side is 45 degrees from the axis and 45 degrees from the base |
| B3 | "Snowflakes almost always have six arms, because of the way ice crystals form" (L67) | NEEDS FIX (wording) | The six-fold symmetry comes from the ice lattice, but "irregular crystals ... are by far the most common type" ([Libbrecht, snowcrystals.com](http://www.snowcrystals.com/science/science.html)). "Almost always" only holds for well-formed star-shaped crystals. |
| B4 | Print in place: supports off, skip the brim so nothing fills the gaps, push each ring gently until it turns (L108) | VERIFIED as reasonable practice | General brim and first-layer guidance: [Prusa Skirt and Brim](https://help.prusa3d.com/article/skirt-and-brim_133969). Missing: first-layer squish (elephant's foot) can weld the 0.6 mm gaps at the plate; see the missing facts below. |
| B5 | Pivots that alternate direction at every ring let the middle turn in every direction (L106) | VERIFIED, with a small hedge | Three nested gimbals with perpendicular pivot axes let the inner object stay independent of its support ([Wikipedia: Gimbal](https://en.wikipedia.org/wiki/Gimbal)). The axes here run X, then across, then X again, each at right angles to the one before. In a few positions two axes line up (gimbal lock), so "almost any direction" is the more precise phrasing. Calling it a "gyroscope" is the usual name for this ornament, though it has no spinning rotor. |

## C) Gyroscope arithmetic (gyro-v2-build.mjs:23-29)

**v2 radii.**
- Ring 1 (r1) runs from an outer radius of 35 to an inner radius of 30.5, a 4.5 mm wall.
- Ring 2 (r2) has an outer radius of 30.5 - 0.6 = **29.9**, so its outer diameter is 59.8. Its inner radius is 25.4.
- Ring 3 (r3) has an outer radius of 25.4 - 0.6 = **24.8**, so its outer diameter is 49.6. Its inner radius is 20.3.
- The disc has a radius of 20.3 - 0.6 = **19.7**, so its diameter is 39.4.

All match the narration: **VERIFIED**. The 0.6 mm gap is the same between every pair.

**Pivot position.**
- `ctr(a) = a + 0.5 - R/2` with R = 3. For ring 1's inner radius of 30.5 this gives x = **29.5**, which matches the narration and the recorder.
- The cone is 3 long, so it runs from x = 31 (the base, buried 0.5 mm in ring 1) to x = 28 (the tip).
- Ring 2's outside is at 29.9, so the tip reaches 29.9 - 28 = **1.9 mm** into ring 2: **VERIFIED**.
- Check: 0.5 buried + 0.6 gap + 1.9 into ring 2 = 3.0, the cone's length.
- The other pivot pairs: 25.4 - 1 = 24.4 and 20.3 - 1 = 19.3, the same 1.9 mm reach into ring 3 and the disc.

**"Still about 1.3 at full slide": VERIFIED as a worst case.**
- If a ring slides the whole 0.6 mm rim gap toward one pivot, the far pivot keeps 1.9 - 0.6 = **1.3 mm** of grip.
- With perfectly rigid parts, the near cone's tip would touch the end of its rounded socket after 0.4 mm. That would leave 1.5 mm.
- Printed tips are blunt and rings flex, so 1.3 is the honest, safe number to quote.

**Swing clearance (not in the script, but it checks out).**
- When ring 2 turns on its X pivots, its corner sweeps a radius of sqrt(29.9² + 3.5²) = 30.10. That stays inside ring 1's 30.5.
- Ring 3: sqrt(24.8² + 3.5²) = 25.05, inside 25.4.
- Disc: sqrt(19.7² + 3.5²) = 20.01, inside 20.3.
- So the rings can turn all the way round without hitting.

**v1 (ornaments-long.v1-gyro.mjs.bak:325-360).**
- Rings were 70 / 61 / 52, the disc 43, walls 3.5, height 6.
- Ring 1's inner radius is 31.5 and ring 2's outer radius is 30.5, so the gap was **1.0 mm**.
- The cone had a base radius of 2.5 and a length of 2.5, centred at x = 30.75. It ran from 32 to 29.5, so it reached 30.5 - 29.5 = **1.0 mm** into ring 2.
- "A full millimeter of gap, thinner walls, smaller cones that only reached about a millimeter": **VERIFIED**.
- "A ring can slide sideways by the whole gap ... pulls a millimeter out, which was all the grip it had" is the worst case (1.0 - 1.0 = 0). Rigid geometry would leave about 0.6 mm. Flex and blunt tips make the worst case realistic, so a small hedge is enough (replacement R11).

## Exact replacement lines (for speech, no em dashes)

**R1 (L17, A35)**
- Was: "Every number I type is on screen, so you can follow along and put in any name you like."
- Now: "All the key numbers are on screen, and I'll say every one of them, so you can follow along and put in any name you like."

**R2 (L22, A1 + A3)**
- Was: "Set the outer size to forty six millimeters and the inner size to thirty eight."
- Now: "Set the outer dimension to forty six millimeters and the inner dimension to thirty eight. I also rounded the points, with an outer fillet of two and an inner fillet of three."

**R3 (L48, A12 + A13)**
- Was: "It looks for thin walls, parts floating in the air, and overhangs past forty five degrees. The tree prints standing up, with no supports, because every surface leans in gently as it goes up."
- Now: "It looks for thin walls, parts floating in the air, overhangs past forty five degrees, and a few other problems. The tree prints standing up, with no supports. The body leans in as it goes up, and the star and the ribbon hole are small enough for the printer to bridge."

**R4 (L59, A17)**
- Was: "It's just a box, thirty four millimeters long, nine wide and six tall."
- Now: "It's just a box. Width thirty four, length nine, and height six, then move it out to X twenty five so it overlaps the hexagon."

**R5 (L60, A18)**
- Was: "Narrow the outer end down to an end width of one point six millimeters."
- Now: "Set Narrow End to Right, the outer end, and give it an end width of one point six millimeters."

**R6 (L66, A20 + A21)**
- Was: "...and turn it sixty degrees so it angles outward. Press Control D to copy it, and turn the copy sixty degrees the other way."
- Now: "...and turn it minus sixty degrees about Z so it angles outward. Put it at X twenty nine, Y five point six, beside the arm. Press Control D to copy it, move the copy to Y minus five point six, and turn it plus sixty."
- Before voicing, check the Y signs against the editor, because the recorder sets these positions through the MCP (internal z = -5.6 for the minus sixty branch).

**R7 (L67, B3)**
- Was: "Snowflakes almost always have six arms, because of the way ice crystals form."
- Now: "When a snowflake grows into a neat star, it almost always has six arms, because water molecules lock together in a six-sided pattern as they freeze."

**R8 (L73, A25), once the SNOW5 clip is checked**
- Was: "The only warning was about the sharp ridges, and those are on purpose."
- Now: "The only warning was thin walls along the sharp ridges, and those are on purpose."

**R9 (L85, A27)**
- Was: "...and slide it out to X twenty nine point five, so its point reaches into the second ring."
- Now: "...slide it out to X twenty nine point five, so its point reaches into the second ring, and set Z to zero point five so it sits in the middle of the ring's height."

**R10 (L92, A29)**
- Was: "Select the pivots and the second ring, and pick Cut out. The pivots stay, and the ring gets a matching hollow, zero point four millimeters bigger on every side."
- Now: "Select the pivots and the second ring, and pick Cut out. Check that the pivots are the part that stays, and set Clearance to zero point four, because it starts at zero. The ring gets a matching hollow, zero point four millimeters bigger on every side."

**R11 (L99, C v1)**
- Was: "A ring can slide sideways by the whole gap."
- Now: "A ring can slide sideways by up to the whole gap."

**R12 (L106, A31 + B5)**
- Was: "The next pair of pivots points the other way, across the ring, and Cut out makes their sockets in the third ring. The last pair points back along X, into the name disc. That switch in direction at every ring is what lets the middle turn in every direction."
- Now: "The next pair of pivots points the other way, across the ring, at Y plus and minus twenty four point four, and Cut out makes their sockets in the third ring. The last pair points back along X, at plus and minus nineteen point three, into the name disc. Each pair sits at right angles to the pair before it, and that is what lets the middle turn in almost any direction."

**R13 (L107, A33)**
- Was: "Lailani is the longest of the three names, so she got the biggest space."
- Now: "Lailani is the longest of the three names, so she got the biggest letters."

**R14 (L108, B4 + missing first-layer fact)**
- Was: "Print it with supports off and skip the brim, so nothing fills the gaps."
- Now: "Print it with supports off and skip the brim, so nothing fills the gaps. And keep the first layer from squashing too wide, or it can weld the rings together at the bottom."

**Also re-record or change the TREE7 caption** "Swap filament at the band top for a two-colour name" if the tree was printed with multi-colour painting (A15).

## Framing and wording

- **Hook:** "the one rule that fixed it" (L11). v2 changed three things: the gap, the walls and the cones. The rule explains the main cause, and line 99 also credits the walls, so this is acceptable. "The one rule behind the fix" would be a little more exact.
- **Line 98:** "It spun really nicely, and then it came apart in my hand" is fine as a personal observation.
- **Lines 101 and 113:** the "pivot deeper than its gap" rule is sound and well supported by the numbers.
- **Line 80:** "zero point six millimeters all the way round, between every piece" is correct for the radial gaps. The rings all sit on the plate at the same height, so there is no vertical gap, and none is needed.

## Missing facts a viewer would expect

1. **The overall sizes of the snowflake and the gyroscope.** The snowflake STL is 91.5 x 73.6 x 7.7 mm. The gyroscope is 70 mm across plus the loop, and 7 mm thick.
2. **Print times and filament.** The v2 gyroscope time is still open in the header note. The v1 took 2 h 10 min and 44.5 g, and that could be said.
3. **Starting clearance for Cut out.** It is 0, and the in-app hint suggests 0.2. The narration should say 0.4 was chosen for print-in-place, and that people with loose printers can try 0.3. This is the cleanest way to tie in the hinges video without calling 0.4 Cut out's default.
4. **First-layer squish (elephant's foot)** is the most common reason print-in-place rings come out fused. R14 covers it.
5. **Where to get the files**, if they are linked: print-files/recorded/ has the STLs and the gyroscope 3MF.
6. **Hanging:** which ribbon or thread fits the 3.5 mm hole and the 9 to 10 mm loops (optional).
