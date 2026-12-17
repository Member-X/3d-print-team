# Fact-check + independent review: stacking-box Shorts 1-3 (Claude)

Checked 2026-12-09. Scripts not edited. Only [NARRATION] counts as a claim; VISUAL notes where they would show something wrong.

Sources (under `C:/Users/steve/layerling/`): `apps/web/src/lib/messages.en.ts` (msg:line), `docs/guide/en/06-edges-and-hollowing.md` (g06:line), `09-threads-and-mechanics.md` (g09:line), `lib/shellStackLimits.ts` (SSL:line), `lib/lidTool.ts`, `lib/latchShape.ts`, `components/workplane/ShellPanel.tsx`, plus the three Long reports in this folder.

## Word counts (ryan-uk-hd, about 188 wpm)

| Short | Now | After the fixes below | Hook length |
|---|---|---|---|
| 1 Foot | 138 (about 44 s) | about 140 | 17 words, about 5.4 s |
| 2 Dividers | 132 (about 42 s) | about 153 | 14 words, about 4.5 s |
| 3 Clips | 139 (about 44 s) | about 148 | 22 words. The clips are named in the first 15 words, about 4.8 s |

All three are slightly under the 140-170 target. Short 2 is the shortest, and the lid fix below adds words to it.

---

## SHORT 1: sb-foot-short.md (stacking foot)

| # | Claim | Status | Source |
|---|---|---|---|
| 1.1 | "It's one tick box in Layerling" / "Then tick Stackable" | **NEEDS FIX** | `ShellPanel.tsx:704-712`: Stackable is a toggle **button** (`aria-pressed`, `onClick`), not a checkbox. "Tick" is also UK wording. |
| 1.2 | Plain box with straight walls, click Hollow | VERIFIED | msg:1404 (straight walls), g06:85 ("needs walls that go straight up"), msg:1436 |
| 1.3 | Foot is a little narrower, so it drops into the opening below | VERIFIED | msg:1399; g06:85 ("narrower by the wall and 0.25 mm per side"); SSL:33-35 |
| 1.4 | Foot set to 4 mm (default is 3, range 1-10) | VERIFIED | SSL:13-15 |
| 1.5 | Widens back out at 45°, prints upright without supports | VERIFIED | msg:1399; g06:85; 45° rule: [Snapmaker](https://www.snapmaker.com/blog/45-degree-rule-3d-printing/), [Tom's Hardware](https://www.tomshardware.com/how-to/3d-print-without-supports) |
| 1.6 | A quarter of a millimeter of room on each side | VERIFIED | SSL:8 `SHELL_STACK_PLAY = 0.25`; g06:85 |
| 1.7 | "turn on elephant foot compensation in your slicer" | **NEEDS FIX** (contradicts an earlier video) | The setting name is right in Bambu Studio and PrusaSlicer ([Bambu wiki](https://wiki.bambulab.com/en/software/bambu-studio/parameter/elephant-foot), [Prusa help](https://help.prusa3d.com/article/elephant-foot-compensation_114487)). Cura calls it "Initial Layer Horizontal Expansion" ([Tom's Hardware](https://www.tomshardware.com/3d-printing/how-to-fix-elephant-foot-issues-in-3d-prints)). See C1 for the contradiction. Also, Layerling already bevels the foot's bottom edge by 0.4 mm against elephant's foot (SSL:10 `SHELL_STACK_FOOT_CHAMFER`). The advice is still good. |
| 1.8 | Title "Makes **Any** 3D Printed Box Stackable" | **NEEDS FIX** | g06:85: it needs the top as the only open side, straight walls, and a body clearly taller than the foot plus floor. |

### Fixes
- **MUST FIX (1.1)** HOOK: "These two boxes drop into each other and can't slide off. It's one click in Layerling."
  HOW, sentence 2: "Then click Stackable."
  Title: "One Click Makes a 3D Printed Box Stackable #Shorts". Cover: "ONE CLICK = STACKABLE". The VISUAL "Stackable ticked" becomes "Stackable button on".
  (Note for the caller: the Long also says "I tick Stackable" and "Now I tick Stacking top". For Stackable this is the same inaccuracy. It's minor because the button lights up on screen. Your call whether to re-voice.)
- **SHOULD FIX (1.7, C1)** FIT: "That's not much, so check that elephant foot compensation is on in your slicer, or a squished first layer can stop it fitting."
- **SHOULD FIX (1.8)** Title: drop "Any" (the replacement above already does).
- **OPTIONAL** The Short doesn't say that the apply button is also called Hollow. "Click Hollow" at the start opens the panel. Either the visual shows the second click, or the line becomes "...and click Hollow again to make it."

---

## SHORT 2: sb-dividers-short.md (dividers + lid plug)

| # | Claim | Status | Source |
|---|---|---|---|
| 2.1 | Dividers is in the Hollow panel | VERIFIED | msg:7186; `ShellPanel.tsx:471` (Dividers block, above Stackable at :702) |
| 2.2 | On Even grid, you say how many walls | VERIFIED | msg:7187-7189, 7209; g06:87 |
| 2.3 | Two across and one along gives six equal compartments | VERIFIED | 2 walls make 3 cells, 1 wall makes 2 cells, 3 × 2 = 6. Matches the Long factcheck (msg:7187-7189). |
| 2.4 | The walls start at 1.2 mm thick | VERIFIED | msg:7189; g06:87 |
| 2.5 | "switch to By hand and click each wall in wherever you want it" | **NEEDS FIX** | msg:7212, 7216-7218; g06:89. You click a compartment, press Wall across or Wall along (the new wall splits it through the middle), then drag the wall. You can't click a wall into a chosen spot. |
| 2.6 | Stackable box: the dividers stop just below the rim | VERIFIED | SSL:25-31 (`shellStackRoom` = foot + 0.25), `cadShellGrid.ts:252`, `cadModifier.worker.ts:1504`. That's 4.25 mm below the rim with the 4 mm foot. |
| 2.7 | "Then the lid's plug comes down to just above them" | **VERIFIED for this build, but NEEDS FIX as worded** | See the analysis below. |
| 2.8 | "so the nuts stay out of the washers" | VERIFIED (for this build) | The gap is about 0.05-0.25 mm, which is thinner than any washer or nut. |

### Lid-plug analysis (the question asked)
- With Push in + Stacking top, the underside is **one solid foot** cut from the whole opening (minus the 0.2 mm fit). It runs from `top - Lip depth` up to the rim (`lidTool.ts:4087-4090, 4204-4206`). There's no lip per compartment. g06:140 says a lip "stays clear" of dividers that end below the rim. Here it's one flat plug that ends above them.
- Lip depth defaults to 4 mm (`lidTool.ts:345` `depth: 4`, msg:904). Above the rim, the plug flares out from the lip outline. It touches the rim's inner edge once it has grown by the 0.2 mm fit, so the lid settles up to 0.2 mm lower than nominal (`lidTool.ts:3954-3961, 4207`).
- Result in this build: the plug's bottom ends 4.0-4.2 mm below the rim, and the divider tops are 4.25 mm below. That leaves a **gap of about 0.05-0.25 mm**. Nothing practical can slip between compartments. **"Just above" is accurate here.**
- **The catch:** this only works because the Foot height (4) matches the Lip depth (4), and nothing in the app links the two (there's no clamp: `stackFoot` uses `options.depth` as given). A viewer who follows this Short with the defaults (Foot height **3 mm**, from SSL:15) gets dividers 3.25 mm down under a 4 mm plug. The lid then sits on the dividers about 0.75 mm proud and won't close flush. The Short never names the lid settings, so as written it suggests this happens on its own.

### Fixes
- **SHOULD FIX (2.7)** LID: "Because this box is stackable, the dividers stop just below the rim. I made a Push in lid with a stacking top, and its lip is as deep as the four millimeter foot, so the plug comes down to just above the dividers. When it's closed, the nuts stay out of the washers."
  (+17 words, which helps the low count. If you'd rather keep it shorter, the second sentence alone could be: "My Push in lid's lip is as deep as the four millimeter foot, so its plug stops just above them.")
  It's worth confirming in the app with a section view (the VISUAL already shows one). The gap math above comes from the code, not a measured part.
- **SHOULD FIX (2.5)** HOW, last sentence: "If you need one long slot for a screwdriver, switch to By hand, click a compartment, add a wall, and drag it where you want it."

---

## SHORT 3: sb-clips-short.md (side clips / Latch trick)

| # | Claim | Status | Source |
|---|---|---|---|
| 3.1 | "so the bottom one comes along when you lift" | **NEEDS FIX** (strength framing) | No load test exists. The Long tells viewers to carry heavy stacks from underneath (Long, CHECK AND PRINT). factcheck-openai #4 graded carrying as UNVERIFIABLE. new-lid-features line 7: "No claims about how strong or durable they are". |
| 3.2 | The shape library has a shape called Latch | VERIFIED | `latchShape.ts:17-19`; g09:394-396; earlier video: "in the shape library, under the enclosure shapes, called Latch" (layerling-new-lid-features.md:50) |
| 3.3 | "Pins and clip" | VERIFIED | msg:4473 |
| 3.4 | The seam between the boxes runs between the two pins | VERIFIED | msg:4476; g09:396 |
| 3.5 | "Pin spacing" label, 24 mm | VERIFIED | msg:4479; max is 80 (`shapeSettingLimits.ts:23`); 24 is the saved v2 design value |
| 3.6 | Made for a lid that prints upside down, so the top pin is the other way up, and on an upright box it would hang in the air | VERIFIED (simplified) | `latchShape.ts:23-26` ("the lid's are the body's turned over, for a lid that prints upside down"); g09:398. Strictly, it's the top pin's cheeks that would have a flat, unsupported underside. "That pin would hang in the air" is a fair spoken shorthand. |
| 3.7 | Separate Parts, delete the top pin, copy the bottom pin, move it up 24 mm | VERIFIED | msg:4476 (three pieces: box pin, lid pin, clip); msg:4480 (Pin spacing is middle to middle, so +24 lands the copy exactly where the top pin was) |
| 3.8 | Group each pin with its box | VERIFIED | msg:4476; g09:396 ("Group each pin with its part") |
| 3.9 | Clips swing shut and click over the lower pins (VISUAL) | VERIFIED | g06:174: the clip "stays on the lid's pin and turns there, clicks onto the body's pin". The upper pin takes the lid's role. |

### Fixes
- **SHOULD FIX (3.1)** HOOK: "Two clips link these stacked boxes, so they can't come apart by accident. But there's one catch with the pins." (20 words.)
  CLOSE, add one line before the payoff so it still ends on the clips: "The full build is on the channel. With heavy stuff inside, still carry the stack from underneath. And here are the clips, swinging shut on the stack."
- **OPTIONAL (3.2)** HOW: "In Layerling's shape library, under the enclosure shapes, there's one called Latch." This matches new-lid-features.md:50 and tells viewers where to look.
- **OPTIONAL** The Short never says to do it on both sides (the hook says "two clips"). The visual can cover it: add "Same on the other side" as a label.

---

## Contradictions with earlier videos

**C1. Elephant foot compensation: "turn on" vs "already on" (SHOULD FIX, Short 1)**
- Short 1: "so turn on elephant foot compensation in your slicer"
- seven-settings/seven-settings.md:76-77: "So what about the setting that's already active? It's elephant foot compensation ... On most Bambu printers it's already on, at less than two tenths of a millimeter. The A1 mini is the one that has it set to zero."
- seven-settings/short3-elephant/seven-settings-elephant-short.md:18: "In the standard profiles for most Bambu printers it's already set..."
- The fix in 1.7 ("check that ... is on") agrees with both videos.

**C2. "tick" Stackable (minor, Short 1 and the Long)**
- The Long says "Next, I tick Stackable." The app has a toggle button (ShellPanel.tsx:704-712). Earlier videos use "turn on" for Dividers ("Turn on Dividers", holiday-snack-tray.md:78). "Click Stackable" fits the app and US wording.

**C3. By hand dividers (consistent once fixed)**
- holiday-snack-tray.md:85: "switch Dividers to By hand, and drag each wall around yourself". This matches the app, and fix 2.5 lines up with it. The current Short 2 wording ("click each wall in") doesn't match.

**No conflict:** 1.2 mm dividers (holiday-snack-tray.md:84), the camera battery comparison isn't used in these Shorts, and the clip behavior matches layerling-lids-long.md:164 ("a small clip that stays on the lid, turns, and snaps over a pin"). "Elephant foot" is spelled the way seven-settings spells it.

---

## Independent review

| Check | Short 1 | Short 2 | Short 3 |
|---|---|---|---|
| Hook item shown and named within about 5 s | Pass (stacking shown, said by about 3 s) | Pass (6 compartments, about 4.5 s) | Pass (clips named by about 2 s) |
| Ends on the hook's item | Pass (two boxes stacked) | Pass (six-compartment box) | Pass (clips swinging shut) |
| Title matches content | Fix "Any" and "Tick" (above) | Pass. "Six Compartments in Seconds (Free CAD)" fits. | Pass. "The Trick to Clipping Stacked Boxes Together" fits the THE CATCH section. |
| No like/share/subscribe ask | Pass | Pass | Pass |
| No em dashes in narration | Pass | Pass | Pass |
| "filament" not "plastic" | Pass (neither word used) | Pass | Pass |
| No behind-the-scenes refs | Pass | Pass | Pass |
| US wording | "tick", "tick box" (fix 1.1) | Pass | Pass |
| Plain language | Pass. "elephant foot compensation" is glossed by "a squished first layer". | "plug" isn't introduced. The 2.7 fix names it "Push in lid". | Pass |

**AI tells**
- **OPTIONAL: the same closer in all three.** "And here are the two boxes, stacked." / "And here's the box, six compartments, ready to fill." / "And here are the clips, swinging shut on the stack." Each is a "here's" pointer plus a short payoff, and run back to back as a series they read as a template. Varying one or two keeps the payoff and drops the pattern:
  - Short 1: "Stack them up, and they stay put."
  - Short 2: "Six compartments, ready to fill."
- No "not X but Y" contrasts, no forced triads ("screws, nuts and washers" is a real list), and no one-line dramatic closers apart from the pattern above. "But there's one catch with the pins" (Short 3) is a teaser that pays off at 0:25, so it's fine.

---

## MUST FIX summary
- **Short 1:** 1.1. Stackable is a button, not a tick box. Change to "It's one click in Layerling." / "Then click Stackable." and update the title and cover to "One Click". (SHOULD FIX: elephant-foot "check that it's on" (C1), drop "Any" from the title.)
- **Short 2:** No MUST FIX. SHOULD FIX: 2.7 (name the Push in + Stacking top lid and the matching 4 mm lip/foot, since defaults of a 3 mm foot and 4 mm lip leave the lid sitting on the dividers) and 2.5 (By hand works as click a compartment, add a wall, drag it).
- **Short 3:** No MUST FIX. SHOULD FIX: 3.1 (drop "the bottom one comes along when you lift" and add the carry-from-underneath line before the closing payoff).
