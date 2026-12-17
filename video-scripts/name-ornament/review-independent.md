# Independent review: name-ornament-long.md

Reviewed 2026-11-28. Spoken words in [NARRATION] blocks: **1,858** (counted). That is only 8 words over the 1,850 floor, so every trim below comes with a replacement of the same length or longer. Most fixes below **add** words, which also gives the length more room.

No em dashes found. No temperatures in the script. The outro asks viewers to like, share and subscribe (PASS).

---

## Summary table

| # | Item | Grade |
|---|------|-------|
| 1a | How the white name/star/tri-colour were printed is never said, and Group merges everything into one body | **MUST FIX** |
| 1b | No "test your gap / don't scale it down / elephant's foot" line for the gyroscope | **SHOULD FIX** |
| 1c | Inner pivot positions (and inner ring walls) are never given as numbers, which breaks the "every number is on screen" promise | **SHOULD FIX** |
| 1d | Why the ring gap is 0.6 when the hinges video said start at 0.4 | **SHOULD FIX** |
| 1e | Filament choice (PLA fine, PETG for drops/heat) | OPTIONAL |
| 1f | Layer height for small text | OPTIONAL |
| 1g | Hanging hardware (ribbon/hook) | OPTIONAL |
| 1h | Snowflake: thin tips lifting, so brim OK here (unlike the gyro) | OPTIONAL |
| 2a | Hook payoff comes at 9:55, with no reminder in between | **SHOULD FIX** |
| 2b | Title undersells the gyroscope | OPTIONAL |
| 3 | Small-parts caption for the gyroscope, as the hinges video had | **SHOULD FIX** (caption, not narration) |
| 4 | AI tells / TTS (see list) | mixed, mostly SHOULD/OPTIONAL |
| 4-TTS | Names Lailani / Alijah / Jaxon need pronunciations.json entries | **SHOULD FIX** |
| 5 | Temps / outro | PASS |
| 6a | Tree's "every surface leans in gently" overclaims, and the round ribbon hole goes against the hinges video's teardrop advice | **SHOULD FIX** |
| 6b | "Slopes up to forty five degrees print fine" is less hedged than the hinges video | OPTIONAL |
| 6c | The header plans to link "Every Kind of Lid (fit test)", but the hinges video said that fit test does not apply to print-in-place | **SHOULD FIX** (link the hinges video's strip test instead) |
| 6d | Point to the moon lamp video for Cut out | OPTIONAL |
| 7 | Behind-the-scenes | PASS (one small note) |

---

## 1. Omissions

### 1a. MUST FIX: how the colours were printed
Three lines say what colour it came out ("green, with the name and the star in white", "red, with the name in white", "green, white and red"), but the script never says how. The header already flags this as CHECK BEFORE VOICING. A few points to settle when writing the line:

- **The tree's name cannot come from a simple filament change at a layer.** The letters sit on the side wall of the band, at the same heights as the green band. So the white name needs a multi-colour unit (AMS) with the letters as their own part or painted in the slicer. The star on top *could* come from a filament change at one height.
- **Group in Layerling joins everything into one body** ("That joins the tree, the band, the name and the star into one body"). If the export is a single body, the slicer can't tell the letters apart, so viewers will hit a wall. The line has to say what was actually done: keep the name as a separate part in a 3MF, or paint it in the slicer, etc.
- **The snowflake is the easy one for single-colour printers.** The name is raised on top, starting at 6.5 mm, so a colour change (pause) at that height works on any printer. This is worth saying for the wider community (memory rule: don't scope to the user's own printers).

Suggested shape (fill in the real method once confirmed, about 45 words, inserted after "Mine came out green..."):
> "I printed the name and the star in white with a multi-colour unit. To do that, keep the name as its own part when you export, or paint it in your slicer. No multi-colour unit? The snowflake's name is all on top, so a filament change at that height works on any printer."

### 1b. SHOULD FIX: gyroscope print-fit advice
The print-in-place hinges video drilled three points that matter just as much here, and a knowledgeable viewer expects them:
- **Test your gap.** The 0.4/0.6 numbers work on the user's printer. Others may fuse. The hinges video had a 0.3/0.4/0.5 strip test.
- **Don't scale it down.** The script invites people to "put in any name you like", and some will shrink the whole gyroscope to make a smaller ornament. The hinges video says: "don't scale a print-in-place model down in the slicer. The gap shrinks with it, and the joints fuse."
- **Elephant's foot.** All four rings start on the plate with 0.6 mm gaps between them, which is exactly where a squished first layer can bridge them.

Suggested addition at the end of INNER PIVOTS AND THE NAME, before "Mine came out green, white and red" (about 50 words):
> "If your rings stick, your printer may need a bigger gap, and my print-in-place video has a quick test for that. Watch the first layer too, because a squished bottom layer can join the rings. And don't scale it down in the slicer, because the gaps shrink with it."

### 1c. SHOULD FIX: missing numbers for the inner pivots and walls
The PROMISE says "Every number I type is on screen, so you can follow along." But:
- GYRO1 never says the second and third rings also have a **four and a half millimeter wall**. It is only implied later ("the walls are four and a half"). The gaps only work out to 0.6 if all the walls are 4.5.
- INNER PIVOTS gives no positions: "The next pair of pivots points the other way, across the ring" and "The last pair points back along X". The geometry suggests Y twenty four point four for pair two and X nineteen point three for pair three (same 3 mm cone, base sunk 0.5 mm, reaching 1.9 mm into the next piece). Please confirm against the recording before voicing.

Rewrite for GYRO1, second paragraph: "The next ring is fifty nine point eight, with the same four and a half millimeter wall, so its outside sits..."
Rewrite for INNER PIVOTS: "Same again, one ring in. Copy a pivot, turn it to point along Y, and put it at Y twenty four point four, then Pattern it to two. Cut out makes its sockets in the third ring. The last pair goes back along X, at nineteen point three, into the name disc." (Numbers to be confirmed.) Also make sure they show on screen in GYRO4.

### 1d. SHOULD FIX: 0.6 gap vs the hinges video's 0.4
The hinges video told viewers "Layerling starts at zero point four" and to start there. This script uses 0.4 for the sockets but 0.6 between the rings, with no reason given. A returning viewer will ask why. One sentence after "That leaves a gap of zero point six millimeters all the way round, between every piece.":
> "That's a little more than the zero point four I'd use for a hinge, because a ring rubs along its whole edge, so it needs a bit more room to spin freely."
(Adjust to the real reason if it differs.)

### 1e. OPTIONAL: filament
PLA is fine for a tree indoors. PLA starts to soften at about 130 to 140°F (55 to 60°C), so ornaments near a sunny window, an old hot bulb or in a car can droop. PETG survives a drop onto tile better. Suggested line (F first):
> "I used PLA, which is fine on a tree indoors. If an ornament will sit near a sunny window or old hot bulbs, PETG copes better with heat, above about one hundred and forty degrees Fahrenheit, sixty Celsius, and it's tougher if it gets dropped."

### 1f. OPTIONAL: layer height for the letters
Six millimeter letters at 0.2 mm layers come out fine (the script says "the letters came out crisp"), so this isn't required. A short pointer to the layer height video would work ("finer layers make small letters even sharper, and my layer height video compares them"), provided that video is public by upload day.

### 1g. OPTIONAL: hanging
The script makes a ribbon hole, a loop and a ribbon loop, but never says what goes through them (ribbon, thread, a metal ornament hook). A short clause would do: "...switch it to Hole. That's where the ribbon or a hook goes."

### 1h. OPTIONAL: snowflake tips
The snowflake has narrow 1.2 to 1.6 mm tips with very little plate contact. Ornament guides commonly say to add a brim if the tips lift. The script tells viewers to skip the brim on the gyroscope, so a viewer may skip it everywhere. Optional: "If the tips lift, a brim helps here. Just not on the gyroscope."

---

## 2. Framing

### 2a. SHOULD FIX: the payoff comes too late, with nothing in between
The hook promises "My first gyroscope fell apart in my hand, so I'll show you why, and the one rule that fixed it." The payoff itself (WHY MY FIRST ONE FELL APART @9:55) is clear and well built: the slide diagram, the rule card, and v1 vs v2 numbers. But it lands almost ten minutes in, after two full ornaments, with no reminder along the way. Viewers who came for the gyroscope may leave during the snowflake.

Fix: add two short reminders (they add words, which helps the length):
- End of the tree section: "Next, the snowflake. Then the gyroscope, and why my first one fell apart."
- Start of THE GYROSCOPE: "Ornament three is the fun one, and the one that went wrong first." (replaces "Ornament three is the fun one.")

It would also help to move the v1 story earlier inside the gyroscope part, so it is not the third gyroscope chapter. Putting WHY MY FIRST ONE FELL APART right before THE PIVOTS (around 8:20) means the rule is in the viewer's head while they watch the pivots being built. The PIVOTS and CUT OUT sections then read as applying the rule. The INNER PIVOTS opener "Back to the build." already suits a return from a detour. This is a bigger restructure, so it's a judgment call. The two reminders alone are enough to clear the SHOULD FIX.

### 2b. OPTIONAL: title
"Three Name Ornaments in Free Browser CAD" matches the content. "Name Ornaments" reads a little flat, though, and it hides the strongest element, the spinning print-in-place gyroscope. Options:
- "3 Personalized Christmas Ornaments in Free Browser CAD (One Spins!)"
- "Name Ornaments in Free CAD: Tree, Snowflake and a Print-in-Place Gyroscope"

---

## 3. Safety

- **SHOULD FIX (caption only):** the gyroscope is a toy-like spinning ornament with a loose-feeling centre. Its disc (39 mm) is bigger than the choke-test cylinder (about 1.25 in / 31.7 mm), but a snapped-off 6 mm pivot cone is not. The hinges video already used the caption "SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS". Use the same caption over the v2 gyroscope spinning (GYRO5 / print clip). No narration needed, so the length is untouched.
- The snowflake tips are already blunted on purpose ("a blunt point instead of a knife edge"). Good. Nothing more needed.
- The tree star: the script already explains the overlap so it doesn't snap off. Fine.

---

## 4. Spoken English and AI tells

| Line | Issue | Rewrite | Grade |
|---|---|---|---|
| "Why forty five degrees? The printer builds every layer on top of the one below." | Rhetorical question, then answer | "The forty five degrees comes from how the printer builds. Every layer sits on top of the one below." | SHOULD |
| "Think about what that gap means. A ring can slide sideways by the whole gap." | Staged opener | "The problem is that a ring can slide sideways by the whole gap." | OPTIONAL |
| "So here's the rule. A pivot has to reach deeper into its socket than the gap the ring can slide. And then a bit more, to be safe." | Staged opener plus fragment closer | "The rule is simple. A pivot has to reach deeper into its socket than the ring can slide, with a bit extra to be safe." | SHOULD |
| "Out it pops." | One-line dramatic closer | "...which was all the grip it had, so it popped out." | OPTIONAL |
| "Taper and twist turn one shape into a tree. Narrow, slope and a pattern turn a box into a snowflake. And Cut out gives you pivots that print already working. As long as each pivot reaches deeper than its gap." | Forced three in matching shapes, plus a fragment as the dramatic closer | "So that's three ornaments. The tree was all Taper and Twist, the snowflake came from one box copied around with Pattern, and the gyroscope used Cut out to make pivots that print already working, as long as each one reaches deeper into its socket than its gap." | SHOULD |
| "So that's three ornaments, and three ways to build in Layerling." | "three and three" setup for the triad | covered by the rewrite above | SHOULD |
| "Right now it's a tall star-shaped column. Two settings turn it into a tree." / "Two settings shape it." / "The first is Taper... The second is Twist" | The same "two settings" shape twice in a row | Snowflake: "Now one arm. It's just a box, thirty four millimeters long, nine wide and six tall, and we'll shape it with Narrow Along and Slope Along." | OPTIONAL |
| "Mine came out green..." / "Mine is red..." / "Mine came out green, white and red" | The same closer three times. Acceptable as a series pattern, but it will get rewritten by 1a anyway | vary one, e.g. "I printed the snowflake in red with a white name." | OPTIONAL |
| "That overlap matters." | Short punchy aside | "That overlap is important, because if the star only touches the tip..." (join the two sentences) | OPTIONAL |
| "catches the light like a crystal" | Mildly inflated, but fine for an ornament | keep | n/a |
| "and it finally looks like a snowflake" | fine | keep | n/a |

No "not X, it's Y" contrasts, no sales language, no em dashes.

**TTS checks:**
- **SHOULD FIX:** add `pronunciations.json` entries for **Lailani** (lie-LAH-nee), **Alijah** (ah-LIE-jah) and **Jaxon** (JAK-sun). Azure tends to stumble on Lailani in particular. Check them in the voiced audio.
- "put the centre at zero, zero": the double "zero, zero" can sound like a stutter. Use "put the centre at zero and zero" or "at the origin, zero, zero". OPTIONAL.
- "minus ninety degrees about Y" reads fine. "X twenty nine point five" works, but "set X to twenty nine point five" reads more naturally. OPTIONAL.
- Spelling mix: "centre"/"centred" (UK) next to "millimeters"/"color" (US) elsewhere. The voice doesn't care, but it shows in the description and captions. Pick one (the channel uses US elsewhere). OPTIONAL.
- "Press Control D" is fine.

---

## 5. Temperatures and outro
- There are no temperatures in the script. If the optional PLA heat line (1e) goes in, it is written F first.
- The outro has like + share + subscribe: "give it a like, share it with someone who's printing gifts this year, and subscribe". PASS.

---

## 6. Consistency with past videos

### 6a. SHOULD FIX: tree overhang claim and the round ribbon hole
- This script: "The tree prints standing up, with no supports, because every surface leans in gently as it goes up."
  - The raised letters stand 1.2 mm out from a vertical wall, so their undersides are small flat overhangs. A 150-degree twist on a 46 mm tree also leans the ridge flanks to about 44 degrees near the base, right at the limit. The star's side arms are about 50 degrees out from vertical. All of these are small enough to print, and they did, but "every surface leans in gently" is not true. The hinges and moon lamp videos were careful on this point. Moon lamp: "leaves only about four millimeters of top edge that's flatter than the printer likes. A gap that short is easy for the printer to bridge".
  - Rewrite: "The tree prints standing up, with no supports. Nothing leans out further than the printer can handle, and the bits that do hang out, like the bottoms of the letters, are tiny."
- The ribbon hole is a **round 3.5 mm cylinder lying on its side** (made with Hole). The hinges video said: "A round hole printed lying on its side has a ceiling that's almost flat at the very top, so it tends to sag. That's why you'll see teardrop holes... Layerling has a teardrop hole shape". The moon lamp repeated that. At 3.5 mm the sag is small and bridges fine, but a returning viewer will notice. Either switch to a Teardrop hole (if re-recording TREE6 is cheap) or add one line after "A hole cuts away instead of adding.":
  > "A round hole this small bridges fine. For a bigger one, use the Teardrop hole shape, so the top doesn't sag."

### 6b. OPTIONAL: hedge on 45 degrees
- This script: "Slopes up to about forty five degrees from straight up print fine with no supports, even lying on their side like this."
- Hinges: "Most printers can handle an overhang up to about forty-five degrees from straight up without support. Go much past that, and it gets harder, though the real limit depends on your printer and cooling."
- 7 print fails: "anything leaning out more than about forty-five degrees needs support."
- These don't contradict, but the new line is more absolute. Rewrite: "Slopes up to about forty five degrees from straight up usually print fine with no supports..."
- The "linked in the description" pointer to the print-in-place video here is good. Keep it.

### 6c. SHOULD FIX: which test to point to
- The header plans to link "Every Kind of Lid (fit test)". But the hinges video says: "that test is a pin in a hole, printed apart. These joints print together, so they need their own test, and Layerling's joints don't read that fit test number."
- So for the gyroscope gaps, point to the **print-in-place video's 0.3/0.4/0.5 strip test** (see 1b), not the lids fit test. Drop the lids link from the description, or keep it only as general "more Layerling".

### 6d. OPTIONAL: Cut out
- Moon lamp: "Select the stand-in, then the base, and pick Cut out. The stand-in is the Part, and it stays... Clearance sets how much bigger the hole is than the part, on every side. I'm using zero point four". This script: "Select the pivots and the second ring, and pick Cut out. The pivots stay, and the ring gets a matching hollow, zero point four millimeters bigger on every side." The two are consistent (same order, same value). Good.
- Optional pointer: "I used Cut out for the light pocket in my moon lamp video too." This is cheap and cross-links a recent upload.

### Other consistency checks (PASS)
- "Print it with supports off and skip the brim, so nothing fills the gaps" matches the hinges video ("supports turned off... Skip the brim too").
- "give each ring a gentle push until it turns freely" matches the hinges video ("work each joint gently").
- The v1 failure (1 mm gap, popped out) matches the hinges video's "Too big, and the joint wobbles and feels loose, or the knuckle can pop out." OPTIONAL nice tie-in: "In my print-in-place video I said too big a gap lets a joint pop out. This is what that looks like."
- The Print check description ("thin walls, parts floating in the air, and overhangs past forty five degrees") matches the earlier videos.

---

## 7. Behind-the-scenes rule
PASS. Nothing mentions AI concept images, the recorder script or the other ornament concepts. One small note: "Every number I type is on screen" is fine, as long as every number really shows in the footage. That ties back to 1c: the inner pivot positions are not voiced, and they need at least an on-screen value.

---

## Length check after fixes
Applying 1a (+45), 1b (+50), 1c (+30), 1d (+30), 2a (+20), 6a (+25) adds roughly 200 words, bringing the script to about 2,050 (around 9:20). The SHOULD FIX AI-tell rewrites are about length-neutral. Re-time the chapters after the edits.

Sources for the filament and ornament points: [Snapmaker ornament guide](https://www.snapmaker.com/blog/3d-printed-christmas-ornaments-and-cnc-laser-engraved/), [Tom's Hardware ornaments](https://www.tomshardware.com/features/ornaments-to-3d-print-for-christmas), [Alibaba personalized ornament guide](https://www.alibaba.com/product-insights/how-to-make-your-own-personalized-christmas-ornaments-using-3d-printing.html).
