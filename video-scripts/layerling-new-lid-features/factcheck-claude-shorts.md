# Fact-check + review: the three "new lid features" Shorts (Layerling 1.191.0)

Checked 2026-12-03 against the Layerling repo at `C:/Users/steve/layerling`: UI strings `apps/web/src/lib/messages.en.ts` (**msg:LINE**), `docs/CHANGELOG.md` (**CL:LINE**), the English guide `docs/guide/en/06-edges-and-hollowing.md` (**guide:LINE**), `apps/web/src/lib/lidLatch.ts`, `apps/web/src/components/workplane/LidPanel.tsx` and `scripts/layerling-mcp-tools.mjs` (**mcp:LINE**). I also used the Long's three reports (factcheck-claude.md, factcheck-openai.md, review-independent.md) and the earlier lid video `layerling-bin-with-lid/layerling-lids-long.md`. No script was edited.

Word counts (the narration lines only): **Short 1 is 164, Short 2 is 174, Short 3 is 135.** Short 3 is under the 150-word floor, and fix S3-1 brings it back up.

Rules check, all three Shorts: none of them says whether anything was printed or test-printed. None makes a strength claim (Short 3 leaves out the app's "strong enough", which is right). There's no "plastic", no em dash, and no "not X, it's Y". Every close says full video on the channel plus like, share and subscribe.

---

## Short 1: Hook clasp (`short/newlids-hook-clasp-short.md`)

### MUST

**S1-1. "one of seven new ways to close a box" is wrong (CLOSE).** There are seven kinds of latch, but the clip isn't new. It was in the first lid video ("Add latches on the front... like the battery door on a camera"). The Long says "Six new ways to lock a lid", and its thumbnail says 6 NEW LATCHES (CL:31 calls the hook clasp "a seventh kind of latch").
- Replace: "It's one of seven new ways to close a box in the full video on the channel."
- With: **"It's one of seven kinds of latch in the full video on the channel."**

### Verified
| Claim | Source |
|---|---|
| Like an old jewellery box; the Lid tool adds a hook clasp | msg:6742, 6744; CL:31 |
| Prints with the box (the hook is printed in place on the box) | msg:6744, 6747; guide:178 |
| A flat hook printed in place on a pin below the rim; the lid gets a nose with a stud | msg:6744; CL:31; guide:178 |
| Swing the hook up so its slot goes round the stud | msg:6744; guide:178 |
| Pulling up on the lid doesn't turn the hook ("shouldn't" is suitably soft) | CL:31 ("pulling the lid up cannot turn the hook") |
| Push the tab to the left to open, and the hook drops (hangs) down | msg:6744 ("push the tab on the right to the left; the hook lets the stud go and hangs down"); msg:6747 |
| Push in or Flat, then Latches, then the Hook clasps tile | msg:930, 933, 1089, 6742, 1109 ("Latches go on a Push in or Flat lid") |
| The grey preview shows it on the box before you make the lid | msg:1102 ("Grey: the lid these settings make, with its loose parts and what goes onto the box. Nothing is made until you press Make lid.") |
| Standing upright, the hook's own weight helps keep it shut | msg:6744; guide:178 (it leans onto a small rest) |

### SHOULD
None.

### OPTIONAL
- **Plain language (nose).** "Nose" is used without explaining it (see the jargon memory note). Replace "and the lid gets a nose with a stud on it" with **"and the lid gets a small block on its edge, with a stud sticking out of it."** That adds 4 words, for 168.
- **Title spelling.** "Jewellery-Box" is the UK spelling. US viewers search for "jewelry box". The narration is fine because the UK voice says both the same way. For the title, consider **"A Jewelry-Box Clasp for Your 3D Printed Box #Shorts"**. Layerling's own text uses "jewellery", so either spelling is defensible.

Hook strength: good. It asks a question in the first second and the visual answers it. One clear point: yes.

---

## Short 2: Draw latch (`short2-draw-latch/newlids-draw-latch-short.md`)

### MUST
None.

### SHOULD

**S2-1. The 25 mm figure needs its latch width (THE SETTINGS).** The guide gives 25 mm only "for a latch 12 mm wide" (guide:174), and the Long keeps that qualifier. A wider lever needs more wall. 12 mm is the default (`lidLatch.ts:18`, mcp:1260: "default 12", and draw latches run from 10 to 30).
- Replace: "It needs about twenty five millimeters of wall below the rim."
- With: **"At the standard twelve millimeter width, it needs about twenty five millimeters of wall below the rim."** (+6 words)

**S2-2. Name the lid kind (THE SETTINGS).** Draw latches only work on a Push in or Flat lid (CL:840, msg:1109). Short 1 says this and Short 2 doesn't, so a viewer with an Over the top lid won't see the tiles.
- Replace: "In the Lid tool, set Latches to one and pick Draw latches."
- With: **"In the Lid tool, pick Push in or Flat, set Latches to one, and pick Draw latches."** (+5 words)

**S2-3. The hook is slow for the first 2 seconds (HOOK).** "This is the kind of latch you find on..." spends its first words on filler.
- Replace: "This is the kind of latch you find on a tool case, and Layerling can now add it to a printed box for you."
- With: **"A tool-case latch, on a 3D printed box. Layerling's Lid tool can now add one for you, and it prints with the box."**

**S2-4. Make the close match Short 1's corrected count (CLOSE).** "Six more ways to close a box" is ambiguous. The full video also covers hinges, magnets and jars.
- Replace: "There are six more ways to close a box in the full video on the channel."
- With: **"The other six latches, and a hinge that clicks on, are in the full video on the channel."**

With S2-1 to S2-4 in, the Short is about 187 words.

### Verified
| Claim | Source |
|---|---|
| Tool-case latch, printed in place on the box | msg:6732; CL:840; guide:174 |
| A lever turns on a pin below the rim, and a link hangs from the lever with a hook at the top | msg:6732; guide:174 ("a link hangs from a cross pin low on the lever, and the hook at its top goes over a pin at the lid's edge") |
| Hook the link over the pin at the lid's edge and push the lever down to the wall | msg:6732, 6735 |
| It snaps past the middle point and stays shut, pulling the lid down | msg:6732 ("snaps past dead centre, pulls the lid down by the clamp and stays shut"); guide:174 |
| To open, pull the lip at the lever's foot outward | msg:6732; guide:174 |
| Tile name "Draw latches", field name "Clamp" | msg:6730, 6731 |
| Clamp = how much the link stretches/gives when shut; starts at 0.2 mm | guide:174; mcp:1266; CL:840 (0 to 0.8, 0.2 to begin with) |
| Designed to print in place, upright with the box, without supports | guide:174 ("prints upright with the box without support") |
| About 25 mm of wall below the rim | guide:174 (for 12 mm wide). factcheck-openai calculates 25.8 mm, and the refusal message rounds to 26. "About" covers that. |

### OPTIONAL
- **What Clamp does when you raise it.** mcp:1266 now states it: "More holds tighter and is harder to close". The Long's fact check had marked "harder to close" as unverifiable, and this resolves that. If you want it, add after the Clamp sentence: **"Raise it, and it pulls the lid in further, but it's harder to close."** Leave out "holds tighter", which edges toward a strength claim. It adds 14 words, which is still under 200 with the SHOULD fixes.
- Caption "OVER CENTRE = STAYS SHUT" is fine. "CENTRE" matches the UK voice and Layerling's own text.

One clear point: yes. The title and the cover (DRAW LATCH) are honest.

---

## Short 3: Snap-in hinge (`short3-snap-hinge/newlids-snap-hinge-short.md`)

### MUST

**S3-1. 135 words is under the 150 floor.** Add the line from the Long that explains the click. It's verified, and it gives the "slot 0.3 mm narrower" fact a reason to be there. After "...with a sloped lead-in at its mouth." add:
> **"Pressing down spreads the clip open just a little, until the pin pops into the round part behind it."** (+19 words, for 154. With S3-2 and S3-3 below, it's about 160.)

### SHOULD

**S3-2. The hook leads with negatives that a cold viewer can't place (HOOK).** "No pin to find and no filament to cut" only makes sense if you saw the first lid video, where a scrap of 1.75 mm filament was the pin. It's also a staged "No X, no Y" opener, and the actual point arrives in the second sentence.
- Replace: "No pin to find and no filament to cut. This printed hinge just clicks together."
- With: **"This 3D printed hinge just clicks together. There's no separate pin to lose, and no bit of filament to cut."** (+4 words)
- Source: CL:29 ("No pin is printed apart"). The filament-pin hinge is in layerling-lids-long.md:154 and msg:1088.

**S3-3. Use the panel's real wording (HOW IT WORKS).** "Hinge" is a tickbox and "Hinge type" is the setting (msg:1062, 1074, 1075). The first lid video said "Tick Hinge".
- Replace: "In Layerling's Lid tool, turn on Hinge with the hinge set to Outside, then tick Snap-in hinge."
- With: **"In Layerling's Lid tool, tick Hinge, set Hinge type to Outside, then tick Snap-in hinge."**

### Verified
| Claim | Source |
|---|---|
| Snap-in hinge, Outside only | msg:1070; CL:29; LidPanel.tsx:877-884 (the switch only shows for Outside); guide:164 |
| Pin printed on the box's knuckles, and the lid's knuckles become open clips | msg:1071; CL:29; guide:164 |
| Slot 0.3 mm narrower than the pin, sloped (45 degree) lead-in at its mouth | CL:29; mcp:197 (hingeSnapGrip default 0.3, not in the Lid panel, so the fixed value is correct for the panel) |
| Hold the lid upright, set it on the pin from above, press until it clicks | msg:1071; CL:29; guide:164 |
| Closed, it's designed not to pull off | msg:1071 ("Closed, it stays on"); CL:29 |
| To take it off, hold it upright and pull | msg:1071 ("pull it up to take it off"); guide:164 |
| Recommends a pin of at least 3 mm across | msg:1071; guide:164 (the pin prints as a short bridge between the knuckles). This matches the first lid video's "about three millimeters" for a printed pin. |

### OPTIONAL
- **Plain language (knuckles).** Explain it once: "The pin is printed right on the box's knuckles, **the round bits the pin goes through**, and the lid's knuckles become open clips." (+7 words)
- **Direction of the pull.** "To take it off, hold it upright again and pull." becomes **"To take it off, hold it upright again and pull it up."** This matches msg:1071.

One clear point: yes. The title and the cover (CLICK-ON HINGE) are honest.

---

## Consistency with the earlier lid video (layerling-lids-long.md)
- **Clips:** the first video already had clip latches, so the corrected "seven kinds of latch" (S1-1) agrees with it. "Seven new" didn't.
- **Hinge:** the first video used a filament pin or "Print the pin too, but make it about three millimeters, so it's strong enough". Short 3's "at least three millimeters" agrees with that and drops the strength wording. Nothing in the Shorts repeats the old "a hinge goes with a push-in or flat lid" limit, so there's no clash to explain.
- **Latches and handle / front side:** the Shorts don't mention these, so there's no conflict.
- **"Latches for things that get carried around"** (old WHICH ONE): Short 2 makes no carrying or transport claim, which is right given the no-strength rule.

## Summary of grades
| Short | MUST | SHOULD | OPTIONAL | Words now, then after MUST+SHOULD |
|---|---|---|---|---|
| 1 Hook clasp | 1 (S1-1) | 0 | 2 | 164, then about 162 |
| 2 Draw latch | 0 | 4 (S2-1 to S2-4) | 2 | 174, then about 187 |
| 3 Snap-in hinge | 1 (S3-1) | 2 (S3-2, S3-3) | 2 | 135, then about 160 |
