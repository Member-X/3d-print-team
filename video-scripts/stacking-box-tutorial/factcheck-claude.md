# Fact-check: stacking-box-tutorial.md (Claude)

Checked 2026-12-08. Script not edited. Only [NARRATION] lines are treated as claims. Narration is about **1,562 words** now. The fixes below come to about +60 words net, so the Long stays over 1,550.

Main sources (all under `C:/Users/steve/layerling/`):
- `apps/web/src/lib/messages.en.ts` (UI labels, written below as msg:line)
- `docs/guide/en/06-edges-and-hollowing.md` (g06:line) and `09-threads-and-mechanics.md` (g09:line)
- Code: `lib/shellStackLimits.ts`, `lib/cadShellStack.ts`, `workers/cadModifier.worker.ts:1502-1504`, `lib/cadShellGrid.ts:252`, `lib/lidTool.ts`, `lib/latchShape.ts:24-29`, `components/workplane/ShellPanel.tsx`
- The saved design `print-files/stacking-box-v1.lyl` (project.json)

**Important:** where my findings disagree with `review-independent.md` (lips per compartment, labels), I give the code evidence. The saved design was built with **no labels** (`labelSide: "none"`), so the labels step was never tested on this box.

---

## MUST FIX

### 1. Labels for the compartments will most likely show ONE compartment, not six (THE LID, lines 104-106)
The lid tool finds compartments by slicing the box **0.3 mm below the rim** (`lidTool.ts:3602` `lidRimHeight` = top − min(0.3, 2 % of height); used by the panel in `lidRoomsForShapes`, `lidTool.ts:5929-5936`). In a stackable box the dividers stop `foot + 0.25 mm` below the rim (`shellStackLimits.ts:29`, `cadModifier.worker.ts:1503`, and 4.25 mm as measured). So at the slice height the inside is one open rectangle, and `lidRooms` returns one compartment. The panel would show the box with "1", and you could type only one label. The M3 · M4 · M5 · nuts · washers · springs shot cannot be recorded on this box.
(When Labels are used with Stacking top, they are cut into the tray on top, msg:1105, and Inside is not offered. That part is fine. The problem is only the compartment count.)
- **Action:** try it in the app before recording. If it shows one compartment (which the code says it will), replace lines 104-106 with:
  > "One thing this panel can't do here is name each compartment. Labels for the compartments needs dividers that reach right up to the rim, and in a stackable box they stop lower, to make room for the foot. (pause) So on a box that isn't stackable, you'd get a top view with every compartment numbered, and you could type a name for each one, cut right into the lid. Keep that in mind for your next box. (pause) For this one, I'll write the sizes on with a marker. Quick and easy, and I can change them later."
- Then change the hook/visual labels and the "Make it your own" visual "lid labels M3 · M4 · M5" to match (or show them on a non-stackable box).

### 2. The lid does NOT get "a separate lip for every compartment" (line 98)
With Stacking top and Push in, the lid's underside is one solid foot cut from the whole opening (`lidTool.ts:4204-4209`: `stackFoot(lip)` where `lip = opening.offset(-gap)`). Even without Stacking top, the opening at the rim is one rectangle here (see #1), so there would be one lip. The guide says per-compartment lips apply only to dividers that reach the rim, and that the lip "stays clear" of dividers that end lower (g06:140). Lip depth 4 mm (lid default, msg:904 "Lip depth") against dividers 4.25 mm down means the foot comes down to about 0.05 to 0.25 mm above the divider tops, so parts still can't wander.
- Replace line 98 with:
  > "And because I'm about to tick Stacking top, the part underneath becomes a solid plug, just like the foot of a box. It comes down to just above the dividers, so small parts stay in their own compartment."
  (Note: Stacking top is ticked on line 99, so either move this line after line 99 or keep the "because I'm about to" wording as written.)

### 3. The transport-latch cheeks on the ORANGE box will NOT print without support (lines 122-123, plus the hook "Everything prints without supports")
The Latch shape is built for a box plus a lid that prints **upside down**. `latchShape.ts:24-29`: "the lid's [cheeks] are the body's turned over, for a lid that prints upside down". The guide says the same (g09:398). In this build the upper pin goes on Box B, which prints **upright**. Its cheeks then have their 45° slope on top and a flat underside sticking straight out of the wall. That is an unsupported overhang about 6 mm deep. Only the lower pin (on Box A) prints cleanly.
- **Fix in the build (and on screen):** after Separate Parts, delete the upper pin, copy the lower pin, and move the copy straight up by the Pin spacing (24 mm). The pin stays the same distance from the wall, so the clip fits.
- Replace lines 122-123 with:
  > "Now Separate Parts splits each latch into three pieces: two pins and the clip. (pause) There's one catch. This shape is made for a lid that prints upside down, so the top pin's little cheeks are flipped. On a box printing upright, they'd hang in the air. (pause) So I delete the top pin, copy the bottom one, and move the copy straight up twenty-four millimeters. Now both pins have cheeks that slope into the wall at forty-five degrees, so they print fine on an upright wall. (pause) Then I group the lower pin with the blue box, and the upper pin with the orange box. The clip prints on its own."
- Also: "gets grouped" in the original line 122 suggests grouping happens by itself. It doesn't: "Group each pin with its part" (g09:396, msg:4476). The replacement above fixes that too.

### 4. Assembly instructions put the clips on the wrong way (lines 132-133)
The clip "stays on the lid's pin and turns there, clicks onto the body's pin" (g06:174). The socket on the lid end is narrower because it stays on. The transport clip works the same way, with the upper pin (orange box) taking the lid's role.
- Replace lines 132-133 with:
  > "Once it's printed, snap one end of each lid clip onto the lid's pin. That end stays on and swings. Put the lid on, swing the clip down, and press it over the box's pin until it clicks. (pause) The transport clips go the same way. Snap each one onto the orange box's pin, then swing it down and click it over the blue box's pin, and the stack lifts as one. To open a clip, pull its tab."

### 5. "Further down the panel, there's Dividers" is wrong (line 62)
In `ShellPanel.tsx`, the Dividers block (line 471) comes **before** Stackable (line 702), with the Gridfinity floor (405) above it. So the viewer has to scroll **up** from Grip recess.
- Replace line 62 with: "Back up in the same panel, just above Stackable, there's Dividers."

---

## SHOULD FIX

### 6. Elevation "about forty-one millimeters" and "just above the dividers" (lines 88-89)
The foot is inset by wall + 0.25 mm, and the 45° flare starts at the top of the foot (`cadShellStack.ts`, `shellStackInset`). So the flare meets the inner edge of A's rim 0.25 mm above the foot. In real life Box B rests with its bottom at **45 − 4.25 = 40.75 mm**. At 41 it floats 0.25 mm. The dividers' tops are also at 40.75 (`shellStackRoom` comment: "Dividers end there, or the box above would stand on them and not on the rim"). So the foot comes right down **to** the dividers, not "just above" them. 41 is fine for the demo, but say it plainly.
- Replace line 88: "I'll put the elevation at about forty-one millimeters. That's the blue box's height minus the four millimeter foot. In real life it settles a hair lower, onto the rim."
- Replace line 89: "And there it is. The foot sits down inside the blue box, right where the dividers stop, and the flare rests on the rim."

### 7. Camera battery "cover" (line 102)
The app says "camera battery **box**" (msg:1060, g06:174, g09:396), not "cover". A camera's battery door usually has a slide or lever lock, not a clip that hangs from the lid, so most viewers would picture the wrong thing. The closest everyday match is a snap-lock food container.
- Replace: "These work like the snap clips on a food storage container. A clip hangs from the lid and snaps over a pin on the box."

### 8. "it's what the stacking foot needs" (line 34)
Stacking works on any wall from 0.8 mm up (`SHELL_STACK_MIN_WALL = 0.8`, shellStackLimits.ts). The "too thin" message does exist (msg:1400, 1402).
- Replace: "Wall thickness, two millimeters. That's strong enough for a box this size, and plenty for the stacking foot. If the wall is ever too thin to stack, Layerling tells you."

### 9. Lid foot vs. dividers: missing gotcha (add after line 103)
The stacking-top plug is "Lip depth" deep (4 mm by default; `lidTool.ts` default `depth: 4`), and it is not cut back around the dividers (`stackFoot` from top − depth). The dividers stop at foot height + 0.25 mm. With this build's 4 mm foot it clears. But a viewer who leaves Foot height at its default of **3 mm** gets dividers 3.25 mm down and a 4 mm plug, so the lid sits on the dividers and won't close. Please confirm that in the app. If it happens, add:
  > "One thing to watch. Lip depth is four millimeters here, the same as the foot. If you use a shorter foot, make the Lip depth no deeper than the foot, or the lid will sit on the dividers."

### 10. "plenty for two fingers" (line 54)
Adult index-finger breadth is about 16-20 mm, so two fingers need roughly 32-40 mm. The recess is also only 4 mm deep by default (`DEFAULT_SHELL_STACK_GRIP_DEPTH = 4`), so it's a fingertip notch.
- Replace: "I'll make it thirty millimeters wide, which is plenty to get your fingertips under."

### 11. "The lid prints upright, standing on its lip" (line 108)
The app calls it the foot: "A stacking lid prints standing on its foot" (msg:1105). The rest is right: clips lie on their side (g06:174), and the lid's own latch cheeks grow out at 45° for upright printing (`lidTool.ts:3963-3970`).
- Replace: "The lid prints upright, standing on its foot, and the clips print lying on their side, so again, no supports."

### 12. "Everything's clear" from Check clearance (line 128): UNVERIFIABLE so far
The saved design still has both Latch shapes un-separated (`latchPart: "both"`), so the final check was never run. Unless the pins are grouped first, they overlap or touch the walls. Before grouping, Check clearance reports pairs as Overlap/Touching (msg:1253-1260). Run it on the recorded state. If anything shows, say what it is, or narrate: "Check clearance ... Everything that should move has its gap."

### 13. Labels line "so the lid still prints flat" (line 106)
Only relevant if the labels segment stays (see #1). A stacking-top lid doesn't print plate-down. Use "They're cut in, never raised, so the next box still sits flat on the lid." Also note that a box stacked on the lid hides Outside labels.

---

## OPTIONAL

- **Line 46 (Hollow foot):** the real trade-off is "less filament and more room inside" (msg:7166). Suggest: "There's also Hollow foot. It saves a bit of filament and gives you a little more room inside. I'll leave it off, so the foot stays solid."
- **Line 68 (By hand):** in By hand you click a compartment, press Wall across or Wall along, and the new wall splits it through the middle. Then you drag it (msg:7212, 7216-7218). Suggest: "switch to By hand. Then you click a compartment, add a wall across or along, and drag it wherever you need it, like one long slot for a screwdriver next to a few small ones."
- **Line 77 "either one can go on top":** true for the bare boxes. Once the transport pins are added, the latches only line up in this order.
- **Line 109 "in one click":** correct. Matching stacking lid is a button in the Stackable section (ShellPanel.tsx:825, msg:7164).
- **Hook "pick it up and carry it":** fine as long as fix #3 is in. Clip strength under a loaded box is untested, so no load claims.
- **Missing fact (elephant's foot):** the play is only 0.25 mm per side (g06:85). I agree with review-independent 1b: add the elephant-foot-compensation tip after line 90.

---

## VERIFIED
| Claim (line) | Source |
|---|---|
| Straight walls needed, bottom as wide as top (24) | msg:1404 |
| Hollow, Wall thickness, Open sides, Top on by default (32-35) | msg:1334,1374-1376; g06:71 |
| Apply button reads "Hollow" (36, 69, 80) | msg:1436 |
| Stackable; foot narrower by wall + play (41-42) | msg:1397,1399; g06:85 (0.25 mm/side) |
| Foot height label, 4 mm allowed (1-10) (43) | msg:1398; shellStackLimits.ts |
| 45° flare, prints standing on foot with no supports (44-45) | msg:1399; g06:85 |
| Hollow foot exists (46) | msg:7165 |
| Grip recess, Grip width 30 (default), middle of front, 45° ceiling, several sides (52-56) | msg:7168-7175; shellStackLimits.ts |
| Dividers, Even grid, Dividers across/along, 1×1 = 4, 2×1 = 6 (62-64, 78) | msg:7186-7189,7209 |
| Dividers 1.2 mm to start (65) | msg:7189; g06:87 |
| Stackable box: dividers stop below rim for the foot (66) | cadModifier.worker.ts:1503; shellStackLimits.ts:24-31 |
| Divider height can be pulled lower (67) | msg:7191 |
| By hand mode exists (68) | msg:7210; g06:89 |
| Section view label (90), play gap visible | msg:5917; 0.25 mm/side |
| Lid, Push in = plate with lip into opening (96-97) | msg:842,882,890 |
| Stacking top: tray on top, carries next stackable box, prints upright (99-100) | msg:7158-7159 |
| Latches, Latches on the back too; clips work with Stacking top (sliders don't) (101) | msg:1041-1042; lidTool.ts:3949 |
| Fit Normal = 0.2 mm (103) | msg:899-901; g06:146 |
| Make lid (107) | msg:966 |
| Matching stacking lid = flat lid with the same foot (109) | msg:7164,7176; g06:85 |
| Latch shape, Pins and clip, seam between the pins (117-119) | msg:4472-4476; g09:396 |
| "Pin spacing" label, 24 mm (120) (the VISUAL's "Latch spacing" should read Pin spacing) | msg:4479 |
| Separate Parts gives 3 pieces (122) | msg:3379,4476 |
| Check clearance finds overlap / too close (128) | msg:1241-1244; g10:80 |
| ~190 g PLA, 2 walls, 15 % (131) | measured (brief) |
| Dividers as a loose insert becomes a lift-out tray (141) | msg:1116,1118 |
| Sliders and draw latches exist in the lid tool (143) | msg:7118,7140 |
| 45° overhangs print without supports (general) | [Snapmaker](https://www.snapmaker.com/blog/45-degree-rule-3d-printing/), [Tom's Hardware](https://www.tomshardware.com/how-to/3d-print-without-supports), [All3DP](https://all3dp.com/2/3d-printing-overhang-how-to-master-overhangs-exceeding-45/) |
| 120 × 80 fits nearly any bed | yes, even 180 mm beds |

Finger breadth source: human-factors compilation, index finger breadth 50th pct 18 mm (5th-95th 16-20 mm): https://s3images.coroflot.com/user_files/individual_files/429958_COGfmXYQaClvmUqtejARC0gqW.pdf

## VISUAL notes (not claims, but they would show something wrong)
- Line 110: the label typing shot and "a separate lip per compartment" can't be shown (see #1, #2).
- Line 124: "Latch spacing 24" should be **Pin spacing**. Add the delete/copy/move-up-24 step (#3).
- Line 91: the elevation field reads 41. Fine.
