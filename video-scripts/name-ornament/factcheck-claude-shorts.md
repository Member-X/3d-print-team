# Fact-check: name-ornament Shorts 1-3 (Claude)

Checked 2026-11-28. I read only the [NARRATION] blocks and checked them against:
- the voiced Long, `name-ornament-long.md` (the source of truth for build numbers)
- the earlier Long fact-check, `factcheck-claude.md`
- the recorder, `layerling-recorder/ornaments-long.mjs`
- Layerling's UI labels, `C:/Users/steve/layerling/apps/web/src/lib/messages.en.ts`
- web sources, listed in each table

No script file was edited.

## Length (Ryan at about 220 wpm, target 190-210 words)

| Short | Spoken words | Approx. time | Status |
|---|---|---|---|
| 1 Gyroscope | 220 | 60 s | **Over.** The trims below bring it to about 209. |
| 2 Tree | 207 | 56 s | OK |
| 3 Snowflake | 223 | 61 s | **Over.** The trims below bring it to about 209. |

## Summary

- **Every build number in all three Shorts matches the Long and the recorder.** Nothing is wrong numerically.
- **All the Layerling tool and field names exist** with those labels.
- **Real fixes:**
  1. Gyro: "each one turning on two little cone pivots" is wrong for the outer ring, which carries the pivots and doesn't turn on any.
  2. Gyro: the Short never says to *set* Clearance to 0.4. It starts at 0.
  3. Snowflake hook: "one box, copied six times" leaves out the hexagon and the two branch boxes.
  4. Snowflake: "any printer" should be "almost any printer".
  5. Two Shorts are 10-13 words too long.
- **Small wording tweak:** Tree hook "Two settings did the rest" (the band, name, star and hole are added afterwards).
- **Science and physics:** the pivot rule, the sliding-ring explanation, the "don't scale it down" advice and the six-fold snowflake claim are all sound.

---

## Short 1: Gyroscope

| # | Claim | Verdict | Source |
|---|---|---|---|
| G1 | Four pieces that print already linked together: three rings and a name disc | VERIFIED | Long L86-87, L114; recorder :343-345, :464 ("4 separate pieces") |
| G2 | "...each one turning on two little cone pivots" | **NEEDS FIX** | Ring 1 (the outer ring) *holds* the first pair of pins (recorder :424, "Group the pins with ring 1") and hangs from the loop (:459-460). Only ring 2, ring 3 and the disc turn on pivots. |
| G3 | Cut out makes a socket for each pivot with 0.4 mm of air around it | VERIFIED as behaviour; **NEEDS FIX** as an instruction | Recorder :391 types Clearance 0.4. The panel opens at **0** (LayerlingEditor.tsx:8999, from the Long check A29). "Clearance" label: messages.en.ts:1384. A viewer who copies this Short and leaves the field at 0 gets fused pins. |
| G4 | "so nothing fuses while it prints" | Slight overstatement, acceptable | The Long says "shouldn't fuse" (L100). The Long also needs a clean first layer (L115). Covered by the G3 rewrite. |
| G5 | v1: a full millimeter of gap, cones reaching about 1 mm into their sockets | VERIFIED | factcheck-claude.md section C v1: gap 31.5 - 30.5 = 1.0, cone reach 30.5 - 29.5 = 1.0 (from ornaments-long.v1-gyro.mjs.bak:325-360); Long L105 |
| G6 | "A ring can slide sideways by up to the whole gap. Slide it one way, and the pivot on the far side pulls right out." | VERIFIED (worst case) | In v1 the worst case leaves 1.0 - 1.0 = 0 mm of grip. Rigid geometry would leave about 0.6 mm, but flex and blunt printed tips make the worst case realistic (factcheck-claude.md C). "Up to" carries the hedge. |
| G7 | Rule of thumb: the pivot reaches deeper into its socket than the ring can slide, plus extra for flex | VERIFIED, physically sound | Grip left at full slide = reach - slide. It stays positive only if reach > slide, and the margin covers wall flex and blunt tips. v2 numbers: 1.9 - 0.6 = 1.3 > 0. Long L107, L121. |
| G8 | v2: gap 0.6, thicker walls, bigger cones | VERIFIED | Recorder :325, :333-344 (wall 4.5 against 3.5 in v1), :327 (cone r3 against r2.5 in v1) |
| G9 | About 1.9 mm of reach, and about 1.3 mm when pushed all the way over | VERIFIED | Tip at x = 28, ring 2 outside at 29.9, so 1.9 mm. Then 1.9 - 0.6 = 1.3 mm (factcheck-claude.md C; recorder :327, :360) |
| G10 | No supports and no brim | VERIFIED | Long L115. A brim can fill the bottom of the 0.6 mm gaps. [Prusa: Skirt and brim](https://help.prusa3d.com/article/skirt-and-brim_133969) |
| G11 | "Don't scale it down, because the gaps shrink too" | VERIFIED | Slicer scaling is uniform. At 80 % the 0.6 gap becomes 0.48 and the 0.4 clearance becomes 0.32, below the 0.4 chosen to keep parts from fusing (Long L99, L115). |
| G12 | "This one's for Lailani, and it stays together" | VERIFIED | Long L116 (v2 printed and spun) |
| G13 | "The full build, plus a tree and a snowflake, is on the channel" | VERIFIED | The Long builds all three, start to finish (L20) |
| G14 | Hook: "spun perfectly", "it comes down to one rule" | Mild overstatement | The Long says "spun really nicely" (L105) and credits the thin walls too (L106). "The rule behind the fix" is more exact, and shorter. |

### Exact replacements (Short 1)

**HOOK (L7)**
- Was: "I worked out why, and it comes down to one rule."
- Now: "Here's why, and the rule behind the fix."
- 3 words shorter.

**BUILD (L12)**, fixes G2 and G3
- Was: "Three rings and a name disc, each one turning on two little cone pivots. In Layerling, Cut out makes a socket for each pivot, with zero point four millimeters of air around it, so nothing fuses while it prints."
- Now: "Three rings and a name disc, and each inner piece turns on two little cone pivots. In Layerling, Cut out makes a socket for each pivot. Set Clearance to zero point four millimeters, so there's air around it and it doesn't fuse."
- 3 words longer.

**WHAT WENT WRONG (L17)**, a trim only
- Was: "...and the cones only reached about a millimeter into their sockets. A ring can slide sideways by up to the whole gap. Slide it one way, and the pivot on the far side pulls right out."
- Now: "...and the cones reached only a millimeter in. A ring can slide sideways by up to the whole gap. Slide it, and the far pivot pulls right out."
- About 10 words shorter.

**THE FIX (L23)**, a trim only
- Was: "...so even pushed all the way over, it still holds about one point three."
- Now: "...so even pushed all the way over, it holds about one point three."

The net result is about 209 words.

### Missing facts (Short 1)
- **First-layer squish** is the most common reason print-in-place rings weld together, and the Long mentions it (L115). It's optional here, but the strongest addition if there's room: "Watch the first layer, because a squished one can join the rings."
- **Give each ring a gentle push** when it comes off the plate (Long L116). This is already implied by the spinning clip.
- The small-parts warning is an on-screen caption (L8). Keep it.

---

## Short 2: Tree

| # | Claim | Verdict | Source |
|---|---|---|---|
| T1 | Hook: "started as a plain star shape. Two settings did the rest." | **Minor fix** | Taper and Twist make the tree shape, but the band, the name, the star and the hole come afterwards. The Long says "two settings turn it into a tree" (L28). |
| T2 | Star, 7 points | VERIFIED | Recorder :120; "Star" messages.en.ts:3276; "Points" :3802 |
| T3 | 46 mm across, inner 38, shallow points like ridges | VERIFIED | Recorder :121-122; "Outer dimension" / "Inner dimension" messages.en.ts:3803-3804; Long L27 |
| T4 | 62 tall | VERIFIED | Recorder :123 |
| T5 | Taper, top 4 x 4, narrows almost to a point | VERIFIED | Recorder :133-135; "Taper" messages.en.ts:3154, "Top Length" :3424, "Top Width" :3652 |
| T6 | Twist 150 degrees, the top turns against the bottom, ridges curl into a spiral | VERIFIED | Recorder :143-144; "Twist" messages.en.ts:3666, inside the "Twist & Lean" section (:3155); the twist is linear with height (workplaneShapes.ts:269, from the Long check A5) |
| T7 | Band cylinder, 46 across and 10 tall, with the tree on top | VERIFIED | Recorder :155-161 (the tree is lifted 10 mm) |
| T8 | Type the name, then Wrap around a cylinder with the band's diameter, and the letters bend to follow the curve | VERIFIED | Recorder :172-178; "Wrap around a cylinder" messages.en.ts:2982, "Wrap" button :2987. The step that moves the text onto the band (recorder :179) isn't spoken, which is fine in a Short. |
| T9 | Star on top sunk into the tip so it doesn't print as a loose piece; small ribbon hole | VERIFIED | Recorder :195 (star at elevation 70 on a 72 mm body), :198-206 (3.5 mm Hole); Long L47-48 |
| T10 | Group, then Print check | VERIFIED | "Group" messages.en.ts:771; "Print check" :1228; recorder :213-215 |
| T11 | Prints standing up with no supports | VERIFIED | Long L53; recorder caption :216. The small overhangs on the star are bridgeable (Long check A13). |
| T12 | Name and star printed white with a multi-colour unit | VERIFIED (confirmed by the user) | Long header L7 and L54. The recorder caption now agrees (:216, "Name and star in a second colour with a multi-colour unit"). |
| T13 | "The full build, with a snowflake and a gyroscope, is on the channel" | VERIFIED | Long L20 |

### Exact replacement (Short 2)

**HOOK (L7)**
- Was: "Two settings did the rest."
- Now: "Two settings turned it into a tree."
- 2 words longer, which leaves the Short at 209.

### Missing facts (Short 2)
- **The name is on the band's wall,** so a single filament swap can't make it a second colour. Either a multi-colour unit or slicer painting is needed. The script already says a multi-colour unit, which is enough.
- **Overall size,** about 80 mm tall with the star (Long L54). This is optional, and handy for anyone sizing it for a tree.

---

## Short 3: Snowflake

| # | Claim | Verdict | Source |
|---|---|---|---|
| S1 | Hook: "really one box, copied six times" | **NEEDS FIX** | What gets copied is three boxes: the arm plus two branches (recorder :282, :295). The hexagon, the name and the loop aren't copied at all. The Short itself contradicts the hook at L17 ("Two smaller boxes... Select all three"). |
| S2 | Six-sided polygon, 30 mm across | VERIFIED | Recorder :229-235 (6 sides, Flat side in front, 30 x 30, 6.5 tall); "Polygon" messages.en.ts:3303 |
| S3 | Box with width 34, length 9, height 6 | VERIFIED | Recorder :242-245. The field names match the UI. |
| S4 | Narrow Along squeezes the outer end to 1.6 mm, a blunt point | VERIFIED | Recorder :246-251 (Narrow End: Right, End Width 1.6); "Narrow Along" / "Narrow End" / "End Width" messages.en.ts:3177-3179 |
| S5 | Slope Along lowers the sides by 4.5 and keeps the middle high, so the top becomes a ridge | VERIFIED | Recorder :249-251; "Slope Along" messages.en.ts:3156, "Sides Lowered" :3171, and the hint at :3173 ("the middle keeps the full height") |
| S6 | Two smaller boxes, shaped the same way and angled 60 degrees outward | VERIFIED | Recorder :260-273 (14 x 6 x 4.5, narrowed to 1.2, sides lowered 3.3, turned -60 and +60) |
| S7 | Select all three, Pattern, Circle, count 6, centred on the middle | VERIFIED | Recorder :282-291; "Pattern" messages.en.ts:2610, "Circle" :2620, "Count (with original)" :2622 |
| S8 | "A neat, star-shaped snowflake almost always has six arms, because water molecules lock into a six-sided pattern as they freeze" | VERIFIED | Water molecules join into a lattice of hexagonal rings, which gives the crystal six-fold symmetry ([University at Buffalo, 2018](https://www.buffalo.edu/ubnow/stories/2018/01/benedict-snowflakes.html); [Smithsonian](https://www.smithsonianmag.com/smart-news/snowflakes-may-have-different-designs-but-they-always-have-six-sides-172052136/); [PBS NewsHour](https://www.pbs.org/newshour/science/the-science-of-snowflakes)). The symmetry is only approximate, and most real crystals are irregular ([Libbrecht, snowcrystals.com](http://www.snowcrystals.com/science/science.html)), so the "neat, star-shaped" and "almost always" hedges are right. |
| S9 | Name on top and a loop on one arm tip; prints flat with no supports | VERIFIED | Recorder :303-318 (text at Z 6.5, 9 mm loop and neck, caption "Prints flat on its back, no supports"); Long L80 |
| S10 | "The name is all on top, so you don't need a multi-colour unit. Add a filament change where the letters start..." | VERIFIED | Hexagon 6.5 tall and arms 6 tall (recorder :234, :244), letters from 6.5 to 7.7 (:306-309). Every layer above 6.5 is name only, so one colour change at that height gives a two-colour print. |
| S11 | "...and any printer can do red and white" | **NEEDS FIX** (overstatement) | A mid-print colour change needs the slicer to insert a pause or a filament change. Bambu Studio, PrusaSlicer and Cura all support it ([Prusa: Insert pause or custom G-code at layer](https://help.prusa3d.com/article/insert-pause-or-custom-g-code-at-layer_120490)). Most printers can do it, but not literally any printer. |
| S12 | "The full build is on the channel, with a twisted tree and a spinning gyroscope" | VERIFIED | Long L20 |

### Exact replacements (Short 3)

**HOOK (L7)**, fixes S1
- Was: "This snowflake ornament is really one box, copied six times."
- Now: "This snowflake is really one arm, made of boxes, copied six times."
- 3 words longer.

**THE ARM (L12)**, a trim only
- Was: "The arm starts as a box, with a width of thirty four, a length of nine and a height of six."
- Now: "The arm starts as a box: width thirty four, length nine, height six."
- 7 words shorter.

**THE ARM (L12)**, a trim only
- Was: "Together they make a faceted arm that catches the light like a crystal."
- Now: "That gives a faceted arm that catches the light."
- 4 words shorter.

**PATTERN (L18)**, a trim only, still verified
- Was: "A neat, star-shaped snowflake almost always has six arms, because water molecules lock into a six-sided pattern as they freeze."
- Now: "Star-shaped snowflakes almost always have six arms, because frozen water locks into a six-sided pattern."
- 6 words shorter.

**NAME AND PRINT (L23)**, fixes S11
- Was: "The name is all on top, so you don't need a multi-colour unit. Add a filament change where the letters start, and any printer can do red and white."
- Now: "The name is all on top, so skip the multi-colour unit. Add a filament change where the letters start, and almost any printer can do red and white."
- 1 word shorter.

The net result is about 208 words.

### Missing facts (Short 3)
- **Where to put the change.** The letters start at 6.5 mm, which falls in the middle of a 0.2 mm layer. Put the change on the first layer in the slicer preview that shows only letters. This belongs in the pinned comment or the description, not the narration.
- **Overall size,** about 92 x 74 x 8 mm (Long check, missing fact 1). Optional.

---

## Framing across all three Shorts

- The three calls to action all describe the Long correctly, and each names the other two ornaments.
- No Short mentions anything viewers won't see, such as concept images or the MCP.
- The gyro Short is the only one that covers safety. Keep the small-parts caption over the gyroscope footage (L8).
- **Words to check for TTS:**
  - "multi-colour" is spelled the UK way, which suits the UK Ryan voice.
  - Make sure pronunciations.json applies to the Shorts too: Lailani as "Lay-lah-nee", Alijah spoken as "Elijah", Jaxon as "Jackson".
