# Fact-check: layerling-new-lid-features.md (Layerling 1.191.0)

Checked against the local repo `C:/Users/steve/layerling` (HEAD e2a24e219, 2026-12-03, version 1.191.0 + Unreleased):
UI strings `apps/web/src/lib/messages.en.ts` (abbreviated **msg:LINE**), release notes `docs/CHANGELOG.md` (**CL:LINE**),
English guide `docs/guide/en/06-edges-and-hollowing.md` (**guide:LINE**), panel `apps/web/src/components/workplane/LidPanel.tsx`,
geometry `apps/web/src/lib/lidTool.ts`, `lidTurnButton.ts`, `lidDrawLatch.ts`, `lidHookClasp.ts`, and `tests/e2e/lidSlider.e2e.ts`.
The script was not edited.

Word count: the tagged narration is **1,867 words**. Line 79 adds 49 more, but it has no `[NARRATION]` tag (see fix 7), so the total is 1,916 once that's fixed. Every replacement below is the same length or longer, so the 1,860 floor holds.

---

## MUST fix (2)

### 1. Bolts move SIDEWAYS, not up (SLIDERS AND BOLTS, line 40)
**NEEDS FIX.** Layerling contradicts itself here. The panel hint (msg:6721), the status line (msg:6724), the MCP description (`scripts/layerling-mcp-tools.mjs:1263`) and the tile picture comment (`LidLatchPictures.tsx:60`) all say "push it up by its knob into the socket… turn the knob sideways onto the ledge". The geometry Layerling actually builds is different:
- `lidTool.ts:223-225`: "a barrel bolt as on a door, printed in place in a tube **along the body's wall below the rim, slid sideways by its knob into a keeper hanging from the lid, the knob tipped forward into a notch at either end** to keep it there."
- `lidTool.ts:4461-4535`: the bolt is a horizontal rod along the wall. The keeper sits "beside the tube's right end".
- `tests/e2e/lidSlider.e2e.ts:124-131`: "Slid right into the keeper: it fits, and the lid cannot come up… At either end the knob tips forward into its notch."
- `lidTool.ts:246`: `boltTravel` is "how far it goes into the keeper (it slides 2 mm more)".

Both the text and the geometry came in with the same commit (73e801e2d, PR #1848), so the UI wording has been wrong from the start. The 3D model on screen will show a horizontal bolt, so narration that says "push up" will contradict the footage. Check this once in the app before recording.
- Replace: "Bolts are a little barrel bolt, like on a garden gate, printed in place in a tube on the box's wall. Push the knob up, and the bolt goes into a socket in the lid. Turn the knob sideways onto its ledge, and it stays up. Turn it back, and it drops. The bolt starts at six millimeters across, and it pushes up four millimeters into the lid."
- With: **"Bolts are a little barrel bolt, like on a garden gate, printed in place in a tube that runs along the box's wall, just below the rim. Slide the bolt sideways by its knob, and its end goes into a keeper that hangs from the lid. Tip the knob forward into its notch, and the bolt stays put. Tip it back and slide it the other way, and the lid's free. The bolt starts at six millimeters across, and it goes four millimeters into the keeper."** (keep the next two sentences as they are)
- VISUAL line 41: change "bolt pushed up into the lid's socket" to "bolt slid sideways into the keeper on the lid, knob tipped into its notch". Don't zoom on the panel hint text, because it says "push it up".
- Defaults: 6 mm diameter and 4 mm travel are **VERIFIED** (`lidTool.ts:320`). "Tells you the height it needs" is **VERIFIED** (`lidTool.ts:4487`, `latchBodyLow` with the height, msg:1112).
- Optional: tell the Layerling developers that the bolt hint, status and MCP texts don't match the geometry.

### 2. "Sliders… print with no loose bits" is wrong (WHICH ONE, line 105)
**NEEDS FIX.** Sliders print as loose parts: "The sliders are printed flat beside the lid and slid into their rails from the right" (msg:6712). The status line says "slide each slider into its rail from the right" (msg:6716). Your own line 39 says the same thing. Only snap hooks have "nothing prints loose" (CL:914, guide:172).
- Replace: "For a box you open every day, snap hooks or sliders are quick, and they print with no loose bits."
- With: **"For a box you open every day, snap hooks or sliders are quick. Snap hooks print with no loose bits at all, and each slider just goes into its rail once."**

---

## SHOULD fix (7)

### 3. Turn button: "about a third of it reaches over the lid" (TURN BUTTONS, line 60)
**NEEDS FIX (small).** The guide says "about a third" (guide:176), but the code works out `overlap = length/2 − (width/2 + 0.4)` (`lidTurnButton.ts:76-88`). At the default 24 mm that is **6.2 mm, about a quarter**. The panel shows the exact figure: "It reaches {overlap} mm over the lid" (msg:6738).
- Replace: "The bar starts at twenty four millimeters long, and about a third of it reaches over the lid when it's turned."
- With: **"The bar starts at twenty four millimeters long, and about six millimeters of it reaches over the lid when it's turned. The panel tells you the exact amount."**

### 4. Turn button: "nothing to wear out" is a durability claim on an untested part (line 60)
The UI does say "Nothing bends, so it does not wear out" (msg:6738), so this is **VERIFIED as Layerling's own claim**. But CL:841 says turn buttons were "Checked in the kernel, not printed yet", and the script's honesty note rules out durability claims. Say it's Layerling's claim.
- Replace: "And because nothing has to bend, there's nothing to wear out."
- With: **"And because nothing has to bend, Layerling says there's nothing to wear out."**

### 5. Draw latch is also "not printed yet", but its section has no warning (DRAW LATCHES, line 66)
CL:840: "Checked in the kernel, not printed yet." The turn-button and clip sections warn viewers; this one doesn't. The honesty note on line 6 also lists only turn buttons and clips. Add draw latches there too.
- Append after "…for a twelve millimeter latch.":
- **"Like the turn button, it hasn't been test printed yet, so print one box and try it first."**

### 6. "Turn on Latches" (LATCHES, line 27)
**NEEDS FIX (small).** Latches isn't a checkbox. It's a number slider from 0 to 4, and the picture tiles only appear once it's above 0 (`LidPanel.tsx:909-930`; CL:1387 "Latches (0 to 4)").
- Replace: "Turn on Latches, set how many you want along the front, and pick a tile."
- With: **"Set Latches to how many you want along the front, and the tiles appear. Then pick one."**

### 7. Line 79 has no [NARRATION] tag
"There are two more hinge changes… doesn't stick into the inside of the box." sits between two `[VISUAL]` lines with no tag. A voice pass that reads `[NARRATION]` blocks would skip it, which would drop 49 words and leave you at 1,867. Put `[NARRATION]` on the line before it. The content itself is **VERIFIED** (CL:30, msg:1117, CL:198, msg:1122-1123, guide:162; the Wall-as-deep switch only shows for a Flush hinge, `LidPanel.tsx:891-903`).

### 8. Snap-in hinge: "Layerling tells you if you try it with another hinge type" (line 77)
The error exists (msg:1072, CL:29). But in the panel the switch only appears when the hinge type is Outside (`LidPanel.tsx:877-883`), so a viewer will never see that message. Only MCP or old settings can trigger it.
- Replace: "It only works with the hinge outside the box, so Layerling tells you if you try it with another hinge type."
- With: **"It only works with the hinge outside the box, so the switch only shows up when the hinge type is set to Outside."**

### 9. Printing advice: "The parts that bend, like the snap hooks and the clips, are made to work in PLA." (line 100)
Snap hooks are sized for PLA: "The arm is {arm} mm long, so it bends without breaking in PLA" (msg:6727). The code limits strain to 1.5% (`lidTool.ts:473-481`). No source says the clips were designed for PLA. The guide says they "hold by their shape and not by a tight fit" (guide:170).
- Replace with: **"Layerling makes the snap hooks long enough to bend without breaking in PLA, and the clips hold by their shape rather than a tight squeeze."**
- "PETG bends more before it cracks" is **VERIFIED**, both as general practice and in Layerling's own snap-fit text: "too much for PLA, fine for PETG or ABS (up to about 4 %)" (msg:4162).

---

## OPTIONAL (5)

10. **Hook (line 10), "every one of them prints with the box… no hardware".** In context "them" means the three features just named (draw latch, hook clasp, snap-in hinge), and all three are printed parts (CL:29, 31, 840). Magnets and corner screws come up later, so you could tighten it to **"every one of these three prints with the box."**
11. **Which one (line 105), "carried or knocked about".** This leans toward a strength claim for a latch that hasn't been printed yet. Softer: **"For a box that gets carried around, a draw latch pulls the lid down, like on a tool case."**
12. **Sliders (line 39), "grip ribs".** In the code they're grooves cut into the slider's face (`lidTool.ts:4909-4912`); the comment at 4456 calls them "grip ribs". Either word is fine. "OPEN" is the default text of an editable **Label** field (`lidTool.ts:320`, msg:6711), so you could say "the word OPEN, which you can change".
13. **Chapters/timestamps (lines 53, 58, 103, 109, 115).** RE-HOOK is at 4:55 but TURN BUTTONS is at 4:35, and OUTRO is at 9:40 but WHICH ONE is at 9:50. The chapter list puts "Which one" at 9:10, which is actually PRINT CHECK, and it leaves out "A latch on anything" (4:25). Fix these after timing the voiceover.
14. **Visual (line 29 and the Sliders shot).** At the default slider width of 22 mm, each slider takes about 48 mm of straight wall (`lidTool.ts:4829, 4863-4864`). Two sliders won't fit on the 80 mm front of a rounded box and will be refused with `latchSideShort` (msg:1111). Use 1 slider for that shot. The others fit: a hook clasp needs about 2 × 16 mm each (guide:178), and a bolt about 30 mm.
- Heads-up, **UNVERIFIABLE**: print-in-place parts (turn bar, draw lever, bolt) sit on a 0.3 mm gap, so Print check may list them as floating parts. Check this when you record the 9:10 scene before saying "see any thin spots or overhangs" over it.

---

## VERIFIED claims

| Claim (section) | Source |
|---|---|
| "Show a preview beside the box"; grey, see-through, sits where Make lid puts it, follows each change | msg:1100-1102; CL:916; guide:146 |
| Make lid button name | msg:1014 |
| Seven kinds: Clips, Sliders, Bolts, Snap hooks, Draw latches, Turn buttons, Hook clasps | `lidTool.ts:293-294`; msg:6707-6742; CL:31 ("seventh kind") |
| Picture tiles, each a side section of the closed latch | CL:842; `LidPanel.tsx:922-930` |
| Latches on the front / side opposite the hinge; same spot as a handle, one or the other | msg:1110-1111, 1108; `lidTool.ts:3843`; guide:170 |
| Six new lock kinds since the lid video (sliders/bolts 1.166, snap 1.178, draw/turn 1.179, hook 1.191; lid video was pinned at 1.164) | CL:1355, 914, 840-841, 31 |
| "Print the clips on the lid": printed on the pin at the lid's edge, closed ring, loose enough to turn, can't come off, print in one go, swing clips out before putting lid on | msg:1098-1099; CL:913, 968, 843 |
| Clips on the lid are new / test first | CL:968 "Not printed yet" (CL:843 suggests a community member has since printed and filed one) |
| Sliders: rail below rim, nose with pocket on lid, printed flat beside lid, slid in from the right, left holds / right frees | msg:6712; `lidTool.ts:4448-4457` |
| Slider arrow + OPEN label on the front | `lidTool.ts:253, 320, 4913-4917` |
| About 20 mm of wall below the rim for sliders | `lidTool.ts:4830-4842`: 7 + 0.3 + 9 + 4 = 20.3 mm at default play |
| Slider play default 0.3 mm per side ("Slider play per side") | `lidTool.ts:320`; msg:6710 |
| Snap hooks: printed with the lid, nothing loose, barb clicks under catch on wall, pull tab at foot outward | msg:6725-6727; CL:914; guide:172 |
| Arm long enough to bend without breaking in PLA | msg:6727; `lidTool.ts:473-481` |
| Undercut = how far the barb reaches under the catch; more holds tighter and makes the arm longer (default 1 mm) | msg:6726; guide:172; `lidTool.ts:296, 479-481` (arm grows with √undercut) |
| Latch shape in the library's enclosure section ("Enclosure parts"), named Latch; Separate Parts gives box pin, lid pin, clip | `shapeLibrarySections.ts:33`; msg:3596, 4169, 4173; CL:912 |
| Turn button: like a cupboard door, prints in place on its own pin, on a ledge just below the rim, quarter turn over lid edge, back along wall to open, clicks every quarter turn | msg:6736-6738; CL:841; guide:176 |
| Turn button default 24 mm ("Button length", 20–40) | `lidTurnButton.ts:16-18`; msg:6737 |
| Turn buttons "one of the newest… print a test first" | CL:841 "Checked in the kernel, not printed yet" |
| Draw latch: over-centre, lever on pin below rim, link with hook over pin at lid edge, push lever to wall, snaps past dead centre, pulls lid down, stays shut | msg:6732; CL:840; guide:174 |
| Clamp default 0.2 mm (0–0.8) | `lidDrawLatch.ts:28-30`; msg:6731; CL:840 |
| Draw latch prints in place, upright with the box, without supports | guide:174; `lidDrawLatch.ts:21-25` |
| About 25 mm of wall for a 12 mm latch (12 mm is the default width) | guide:174; `lidLatch.ts:18`; worked out from `lidDrawLatch.ts:114-156`: lowest point about 24 mm below the lid's pin |
| Hook clasp: newest, like an old jewellery box / small chest, flat hook printed in place on a pin below the rim, lid nose with stud, swing up so slot goes round stud | msg:6742-6744; CL:31; guide:178 |
| Pulling up on the lid can't turn the hook | CL:31 |
| Push the tab to the LEFT to open; standing upright, the hook's own weight keeps it shut | msg:6744 ("push the tab on the right to the left… the hook's own weight keeps it shut"); msg:6747; guide:178 |
| Snap-in hinge: Outside only, pin printed on the box's knuckles, lid knuckles are open clips, hold upright, set on from above, press until it clicks, pull up to remove, stays on when closed | msg:1070-1072; CL:29; guide:164 |
| Slot 0.3 mm narrower than the pin, 45° lead-in | CL:29; `lidTool.ts:446-453` |
| "A pin of 3 mm or more is strong enough" | msg:1071; guide:164 (the pin prints as a short bridge between knuckles) |
| Hinge on an Over the top cap | CL:30; msg:1116-1117; guide:158 |
| "Wall as deep as the hinge", for a flush hinge in a thin wall | msg:1122-1123; CL:198; guide:162 |
| "Only the two corners opposite the hinge" / "Only the two front corners" without a hinge; for narrow boxes; screws need the hinge outside | msg:1047-1050; CL:32; guide:156 |
| "Body flush with the cap": widens body to cap width down to the foot; screw lids only; not with a tether; ring from foot to just under cap rim, grouped like the thread; rounded/narrower foot filled out | msg:997-998, 1243-1244; CL:658; guide:190 |
| A screw cap is wider than the jar under it | guide:190 ("wider than the body by its thread, the gap and its wall") |
| Slide-in on a sloped rim up to 30°, grooves run down the slope, lid slides along it, steeper gets a message | CL:33; msg:1239; guide:202 |
| Make lid moves box and lid to the middle of the plate (checkbox "Move box and lid to the middle of the plate", on by default); a lid hinged at the back/front lies turned so its hinge is on the box's side | msg:1093-1095; CL:123, 35; guide:142 |
| "Print check" name; checks thin walls and overhangs | msg:1320, 1658 |
| Box upright, lid on its top, no supports on latch parts | guide:144 ("lid… turned over with its plate down… without support"), guide:172-178 (each latch prints without support); keeping supports out of print-in-place gaps is standard practice |
| PETG for parts opened a lot | msg:4162; general practice |

## UNVERIFIABLE (no source either way)
- Whether **hook clasps, the snap-in hinge, flush jars and sloped slide-in lids** have been test-printed. The changelog says nothing (CL:29-33). The script doesn't claim they have, and the closing "print one box and try it before you make ten" covers them. Keep that line.
- "More [clamp] holds tighter, but it's harder to close" (line 65). The first half is in the guide (guide:174, "how hard it pulls the lid down"). "Harder to close" is a reasonable mechanical inference but isn't stated anywhere.
