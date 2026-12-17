# Independent review: name-ornament Shorts 1-3

Reviewed 2026-11-28. Script files were not edited.
Speed check: the voiced Long has 2,332 narration words in 10:40, which works out to about 219 wpm. That matches the 220 wpm in the brief.

| Short | Words now | At 219 wpm | With the fixes below |
|---|---|---|---|
| 1 Gyroscope | 220 | ~60 s | 212 (~58 s) |
| 2 Tree | 207 | ~57 s | 209 (~57 s) |
| 3 Snowflake | 223 | ~61 s | 206 (~56 s) |

No em dashes, no temperatures, no behind-the-scenes references. All three say "filament" and never "plastic".

---

## Across all three

### A1. MUST FIX: no "like, share and subscribe"
Every earlier Short on the channel ends with "Like, share and subscribe" or "Like, share and subscribe for more". Examples: clearance-test-short.md:34, cone-hinge-short.md:35, moon-lamp-short.md:34 and leaks-short.md:30. None of these three has it, and the channel rule is that every outro asks for all three. Add this after each Short's last line:
> "Like, share and subscribe."

### A2. SHOULD FIX (MUST for Short 3): Layerling is never explained
Earlier Shorts always explain the program once: "Layerling, a free CAD program that runs in your browser" (cone-hinge-short.md:15) and "Layerling, free in your browser" (leaks-short.md:30). Short 1 and Short 2 say "In Layerling" with no explanation. Short 3 never names the program, so a viewer who only sees that Short can't follow along. Fixes are in each section below.

### A3. Check (voicing)
In the Long's hook, Layerling is spelled "Layer-Ling" so the voice says it right, and the three names have pronunciation entries (Lailani, Alijah said as "Elijah", Jaxon said as "Jackson"). Make sure the Short voiceovers use the same entries. I couldn't find a pronunciations.json under 3d-print-team, so confirm where it lives.

---

## Short 1: Why My Gyroscope Ornament Fell Apart (220 words)

**Hook:** Strong. "Spun perfectly. Then it fell apart in my hand" gets the story going in about 4 seconds. The point (pin depth > gap + margin) is clear, and the title matches the content.

**Consistency:** This Short agrees with the Long and with the print-in-place video. That video says "Too big, and ... the knuckle can pop out" (print-in-place-hinges.md:22), and "Skip the brim too" and "don't scale a print-in-place model down in the slicer. The gap shrinks with it" (lines 38 and 132). Short 1 says "no supports and no brim, and don't scale it down, because the gaps shrink too". No contradictions.

| Grade | Issue | Replace | With |
|---|---|---|---|
| SHOULD FIX | Gap numbers look contradictory: 0.4 of air, then "a 0.6 gap" with no word on where each one is. The Long explains it; the Short doesn't. | "Version two has a zero point six millimeter gap, thicker walls and bigger cones." | "Version two has a zero point six millimeter gap between the rings, thicker walls and bigger cones." |
| SHOULD FIX | "each one turning on two little cone pivots" is inaccurate: the outer ring carries pivots but doesn't turn on any. Layerling also needs explaining (A2). The sentence is 25 words. | "It's four pieces that print already linked together. Three rings and a name disc, each one turning on two little cone pivots. In Layerling, Cut out makes a socket for each pivot, with zero point four millimeters of air around it, so nothing fuses while it prints." | "It's three rings and a name disc that print already linked together, turning on little cone pivots. In Layerling, a free CAD program in your browser, Cut out makes a socket for each pivot. It leaves zero point four millimeters of air around the cone, so nothing fuses." |
| SHOULD FIX | Length (cuts to make room for A1) | "On my first one, the rings had a full millimeter of gap, and the cones only reached about a millimeter into their sockets. A ring can slide sideways by up to the whole gap. Slide it one way, and the pivot on the far side pulls right out. My rule of thumb now: a pivot has to reach deeper into its socket than the ring can slide, plus a bit extra for flex." | "On my first one, the rings had a full millimeter of gap, and the cones reached only a millimeter in. A ring can slide sideways by the whole gap. Slide it one way, and the far pivot pulls right out. So my rule is that a pivot must reach deeper than the ring can slide, plus a bit extra for flex." |
| SHOULD FIX | Length | "Each pivot reaches about one point nine millimeters in, so even pushed all the way over, it still holds about one point three." | "Each pivot now reaches one point nine millimeters in, so even with the ring pushed over, it still holds one point three." |
| MUST FIX | A1 | "...is on the channel." | "...is on the channel. Like, share and subscribe." |
| SHOULD FIX (visual) | Safety: the small-parts caption only shows in the hook (0:00-0:07). The Long shows it again over the finished v2, and the print-in-place Shorts showed it near the end. | VISUAL @0:38 | Add the caption again over the v2 Lailani spinning: SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS. |
| OPTIONAL | Missing tips that viewers who know print-in-place will expect, from the Long and the hinges video: free each ring with a gentle push, watch for elephant's foot, test your gap. Only add them if there's room. | (after "...gaps shrink too.") | "When it's done, give each ring a gentle push to free it." (+12 words) |
| OPTIONAL | "it comes down to one rule" is a slightly staged opener. My hook line above ("Here's why, and the rule that fixed it.") is shorter and plainer. | "I worked out why, and it comes down to one rule." | "Here's why, and the rule that fixed it." |

---

## Short 2: A Twisted Tree Ornament from One Star (207 words)

**Hook:** Weak. "Two settings did the rest" overclaims: the band, the wrapped name, the star and the hole are all more steps, and the Short shows them. The hook also skips the hook-worthy part, which is the name wrapped around the tree. The Short has one clear point (Taper + Twist), and the title matches.

**Consistency:** The Long says "A round hole this small bridges fine", and the moon-lamp Short pushes Teardrop holes for round holes in walls (moon-holes-short.md:30). Short 2 only says "a small hole", so nothing contradicts. The multi-colour line matches the Long (line 54).

| Grade | Issue | Replace | With |
|---|---|---|---|
| SHOULD FIX | Hook | "This twisted tree ornament started as a plain star shape. Two settings did the rest." | "This tree ornament, with a name wrapped around it, started as a plain star. Two settings turned it into a tree." |
| SHOULD FIX | A2 | "In Layerling, drop a Star with seven points." | "In Layerling, a free CAD program in your browser, drop a Star with seven points." |
| OPTIONAL | Length (makes room for A2), sentence of 24 words | "...with an inner size of thirty eight, so the points stay shallow, like the ridges on a tree." | "...with an inner size of thirty eight, so the points stay shallow." |
| SHOULD FIX | "four by four" has no unit | "Set the top to four by four, and the column narrows almost to a point." | "Set the top to four millimeters by four, and the column narrows almost to a point." |
| OPTIONAL | Length | "The top turns against the bottom, and the straight ridges curl into a spiral, like a tree wrapped in garland." | "The straight ridges curl into a spiral, like a tree wrapped in garland." |
| OPTIONAL | 25-word sentence | "Add a little star on top, sunk into the tip so it doesn't print as a loose piece, and a small hole for the ribbon." | "Add a little star on top, sunk into the tip so it doesn't print loose. Then a small hole for the ribbon." |
| MUST FIX | A1 | "...is on the channel." | "...is on the channel. Like, share and subscribe." |
| OPTIONAL | Single-colour viewers get nothing (channel rule: videos are for the wider community). The name is on the band wall, so a filament change can't make it white. A one-colour print still reads, because the letters are raised. | after "...multi-colour unit." | "In one colour, the raised name still stands out." (+9 words; only if room) |
| CHECK (visual) | The Long's header says the TREE7 caption "Swap filament at the band top for a two-colour name" is wrong. If this Short reuses TREE7, use the re-recorded version. | VISUAL @0:26 | Use the corrected TREE7. |

---

## Short 3: A Crystal Snowflake Ornament from One Box (223 words)

**Hook:** Short and visual, but "really one box, copied six times" isn't true, and the Short itself says so 18 seconds later ("Two smaller boxes ... make the side branches"). There are three boxes plus a hexagon, and the title repeats the "One Box" claim. The arm-copied-six-times idea is accurate and just as strong.

**Facts:** The snowflake line is sound and already hedged: a star-shaped (stellar) snowflake has six arms because ice crystals are hexagonal. "Any printer can do" a filament change is a slight overclaim. Most slicers put in an M600 colour change or a pause at a layer (Prusa help: https://help.prusa3d.com/en/article/color-change_1687), but some firmware needs custom pause code. "Most printers" is safer. The Long says "any printer" too, so this is a small wording drift, not a contradiction.

| Grade | Issue | Replace | With |
|---|---|---|---|
| SHOULD FIX | Hook contradicts the body | "This snowflake ornament is really one box, copied six times." | "This snowflake ornament is one crystal arm, copied six times." |
| SHOULD FIX | Title contradicts the body | "A Crystal Snowflake Ornament from One Box" | "A Crystal Snowflake Ornament: One Arm, Six Times" |
| MUST FIX | A2: Layerling is never named | "The middle is a six-sided polygon, thirty millimeters across. The arm starts as a box, with a width of thirty four, a length of nine and a height of six." | "I built it in Layerling, a free CAD program in your browser. The middle is a six-sided polygon, thirty millimeters across. The arm is a box, thirty four wide, nine long and six tall." |
| SHOULD FIX | Length, plus a mild inflated closer ("catches the light like a crystal") | "Narrow Along squeezes the outer end down to one point six millimeters, so it's a blunt point instead of a knife edge. Slope Along lowers the sides by four and a half and keeps the middle high, so the flat top becomes a ridge. Together they make a faceted arm that catches the light like a crystal." | "Narrow Along squeezes the outer end to one point six millimeters, a blunt point instead of a knife edge. Slope Along lowers the sides by four and a half, so the flat top becomes a ridge, like a crystal." |
| OPTIONAL | Length | "Two smaller boxes, shaped the same way and angled sixty degrees outward, make the side branches. Select all three and open Pattern. Pick Circle, set the count to six, and centre it on the middle." | "Two smaller boxes, angled sixty degrees outward, make the side branches. Select all three, open Pattern, pick Circle, set the count to six, and centre it on the middle." |
| OPTIONAL | Overclaim | "Add a filament change where the letters start, and any printer can do red and white." | "Add a filament change where the letters start, and most printers can do red and white." |
| OPTIONAL | 25-word run-on | "Add the name on top and a loop on one arm tip, and it prints flat with no supports." | "Add the name on top and a loop on one arm tip. It prints flat with no supports." |
| MUST FIX | A1 | "...with a twisted tree and a spinning gyroscope." | "The full build, with a twisted tree and a spinning gyroscope, is on the channel. Like, share and subscribe." |

---

## AI tells and spoken English
- None of the "not X, it's Y" contrasts, no "here's the thing", no em dashes.
- Staged or one-line closers: "Two settings did the rest." (S2 hook, fixed above), "it comes down to one rule" (S1, optional), "One arm becomes six." (S3). Keep that last one: it's the visual payoff.
- "This one's for Lailani, and it stays together." is a callback to the hook, not filler. Keep it.
- Long sentences (24-25 words) are listed in the tables. All the replacements stay under 25.

## Full replacement narration (word counts verified)
If every MUST and SHOULD fix above is applied, plus the optional trims needed for length, the counts are: Short 1 = 212, Short 2 = 209, Short 3 = 206. The exact lines are in the tables.
