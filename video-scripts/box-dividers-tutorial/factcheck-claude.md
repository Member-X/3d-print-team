# Fact-check: box-dividers-tutorial.md (Claude)

Checked 2026-12-16 against the local Layerling source at C:/Users/steve/layerling (origin/main). The script file was not edited.
Paths below are short forms: `msg` = apps/web/src/lib/messages.en.ts, `guide` = docs/guide/en/06-edges-and-hollowing.md, `limits` = apps/web/src/lib/shellGridLimits.ts, `ShellPanel` / `LidPanel` / `ShellWallsEditor` / `ShellWallsOverlay` = apps/web/src/components/workplane/*.tsx, `lidTool` = apps/web/src/lib/lidTool.ts, `Editor` = apps/web/src/components/LayerlingEditor.tsx.

## Summary: what must change

| # | Problem | Severity |
|---|---|---|
| A | Dividers are not just "scroll down". They sit inside a folded section called **Box extras**, and you switch them on with a **Dividers** button. | NEEDS FIX (viewers won't find it) |
| B | USB stand: **Depth of the last pocket** changes only the newest pocket. Every new pocket starts at the part's full height, so you have to set 20 mm again for each slot. | NEEDS FIX (wrong result if copied) |
| C | USB stand: Layerling already adds **0.3 mm of play all round** each shaped pocket. Adding 0.5 mm to the stand-in as well gives about 0.8 mm per side. The narration suggests you have to add the play yourself. | NEEDS FIX |
| D | Desk tray: a 140 mm deep box has about 136 mm inside. Pens (BIC Cristal ~144–149 mm) and a 15 cm ruler (~160 mm overall) won't lie flat in a front-to-back wedge. | NEEDS FIX (real-world size) |
| E | The toy box is built with 1.2 mm dividers, then "Before you print" says a toy box needs thicker ones. The two sections contradict each other. | NEEDS FIX (framing) |
| F | Battery box "By hand from the start": switching Dividers on gives 1 across + 1 along. The first By hand switch turns those into two walls, including one running left to right that you don't want for lanes. | Missing step |
| G | The CHAPTER LIST runs to 9:50, but the voiceover is 8:50. Re-time it from the audio before it goes in the description. | NEEDS FIX (description) |
| H | "Five boxes from one panel": the lids, labels and split lids come from the Lid tool, not the Hollow panel. | Wording |

Everything else checks out against the source. Details follow.

---

## 1. Hollow panel and Dividers (0:35)

| Claim | Verdict | Evidence |
|---|---|---|
| Select box, click Hollow | VERIFIED | `msg:1396` "editor.tool.hollow": "Hollow" |
| "Wall thickness" | VERIFIED | `msg:1444` |
| Top stays open (on by default) | VERIFIED | `guide:74` "Top is already on when the tool window opens" |
| "Scroll down and you'll find Dividers" | **NEEDS FIX** | Dividers sit inside a `<details>` section "Box extras" (`ShellPanel:437-438`, `msg:1442`), which is folded until something in it is used (`ShellPanel:303-307`). You switch Dividers on with a button that starts at 1 across + 1 along (`ShellPanel:516-531`). Dividers, scoops and pockets only appear when the **top is the only open side** and walls grow inward (`Editor:29633`, `msg:7834`). |
| Even grid is the quick way; one slider across, one along | VERIFIED | `msg:7842,7819,7820`; `ShellPanel:556-577` |
| Up to eight each, evenly spaced | VERIFIED | `limits:41` MAX_SHELL_DIVIDERS = 8; `msg:7821` |
| Each compartment shows its size on the box while the panel is open | VERIFIED | `msg:7863` shell.onBoxHint |
| "Divider thickness", 1.2 mm to begin with | VERIFIED | label `msg:5204`; `gridfinityGeometry.ts:400` = 1.2 |
| Max 3 (used in Before you print) | VERIFIED | `gridfinityGeometry.ts:402` = 3 (min 0.8, line 401) |
| Quick buttons 25/50/75 % and Flush (to the rim) | VERIFIED | `ShellPanel:616-627`; `msg:7825-7826` "The dividers reach the rim, flush with it." |
| A slider for any height | VERIFIED | `ShellPanel:591-605` "Divider height" (`msg:5205`), 3 mm minimum, 0.5 mm steps (`msg:7823`) |
| By hand, where you place every wall yourself | VERIFIED | `msg:7843`, `guide:96` |

Small ordering note: in the panel the **Even grid / By hand** buttons sit directly under the Dividers switch, above the sliders (`ShellPanel:537-552`). The narration presents By hand last. That's fine as narration, but don't let the VISUAL suggest By hand is below the height buttons.

**Replacement for line 24:**
> Scroll down, open Box extras, and click Dividers. Even grid is the quick way. One slider sets the dividers across, the other the dividers along, up to eight each, evenly spaced. (pause)

## 2. Toy box (1:25)

| Claim | Verdict | Evidence |
|---|---|---|
| 180 x 120 x 50, 2 + 1 dividers = 6 compartments | VERIFIED (math) | 3 x 2 grid. Inside 176 x 116, so about 57.9 x 57.4 mm compartments |
| 50 % height | VERIFIED | inside height 48 mm, so dividers about 24 mm |
| A hand icon on each compartment | VERIFIED | `msg:7863`; `ShellWallsOverlay:315-316` (Hand icon) |
| Tap: floor curves up into the front; tap again, next side | VERIFIED | `ShellWallsOverlay:230` cycle = front, back, left, right, front+back, left+right, off. Wording nit: in the back row the "front" is a divider, not a wall. |
| "Scoop in every compartment" | VERIFIED | `msg:7875`; `ShellWallsEditor:220` adds a front scoop to every compartment that has none |
| Default scoop radius 12 mm | VERIFIED | `limits:79` SHELL_SCOOP_RADIUS = 12 (2–60, lines 80-81); label "Scoop radius" `msg:7871` |
| Lid > Slide-in, like a wooden pencil box | VERIFIED | `msg:855,911,919` |
| Grooves in three walls, slides in over the fourth | VERIFIED | `guide:214` |
| "Slides in from" picks the wall, Front by default | VERIFIED | `msg:966`; `guide:214` "(the front to begin with…)" |
| Click bumps: bump under the lid's end clicks past the wall | VERIFIED | `guide:214` "a small bump under the lid's end clicks past the cut wall" |
| Handle > Finger notch = four thumb grooves | VERIFIED | `msg:1129,1208`; `guide:214` "four grooves across its top near that end, for your thumb" |
| Inner dividers are cut down under the lid | VERIFIED | `guide:214` "Walls inside the box are cut down under the lid too." |
| 50 % dividers well clear of the lid | VERIFIED | lid underside ~46 mm above the floor vs 24 mm dividers. Scoops are in the floor and don't interfere with a slide-in lid. Slide-in needs straight upright walls, which a plain box has (`guide:214`). |

**Line 36 nit (optional):**
> Tap it, and the floor of that compartment curves up into its front side. Tap again, and it moves to the next side. (pause)

**Fix for item E (add after line 35, about +4 s):**
> And since this box is going to get dropped, I set Divider thickness to two millimeters. (pause)

Then line 100 stays consistent (see section 8).

## 3. Card box (3:10)

| Claim | Verdict | Evidence |
|---|---|---|
| Most trading cards 63 x 88 mm = 2.5 x 3.5 in | VERIFIED | MTG/Pokémon/Lorcana 63 x 88 ([tcgstacked](https://www.tcgstacked.com/mtg/guides/sleeves-and-sizes), [cardshopfinder](https://thecardshopfinder.com/guides/card-supplies/sleeve-sizes-explained/)). Yu-Gi-Oh is smaller (59 x 86), so "most" is fair. |
| Standard sleeves about 66 x 91; they vary | VERIFIED | Ultra Pro 66 x 91; Dragon Shield 66 x 92 to 66.5 x 92.5 ([Dragon Shield](https://www.dragonshield.com/collections/standard-size-sleeves), [printninja](https://printninja.com/card-dimensions/)) |
| 217 x 120 x 105 leaves room above the cards | VERIFIED | inside height 103 mm vs 91–92.5 mm sleeved card leaves about 10–12 mm |
| Even grid 2 dividers gives 3 lanes about 70 mm | VERIFIED (math) | (213 − 2 x 1.2) / 3 = 70.2 mm. That's the **Dividers across** slider (across walls run back to front: `ShellWallsEditor:26`). Say "two dividers across" to remove the ambiguity. |
| First switch to By hand takes the even dividers over as walls | VERIFIED | `ShellPanel:547-548`; `guide:96` |
| Plan view, back at the top | VERIFIED | `msg:7844-7845` |
| Click a compartment + "Wall across" splits only that one | VERIFIED | `msg:7845` "Click a compartment and a new wall splits just that one"; `msg:7849` splits it through the middle; `ShellWallsEditor:62-66,106`. "Wall across" splits the lane front/back, which is right for a shorter stack. |
| 50 % holds cards upright and the tops stand clear | VERIFIED (math) | ~51.5 mm dividers vs 91 mm cards, so ~40 mm stands clear |
| Over the top: rim goes round the outside, nothing reaches inside | VERIFIED | `msg:905,913`; `guide:137`. (A Push in lid's 4 mm lip would also clear the cards, so this is a choice, not a necessity. Fine as worded.) |
| "Labels for the compartments" | VERIFIED | `msg:1132` |
| Numbered compartments, a text line each | VERIFIED | `LidPanel:1216-1233` (rows "Compartment N", `msg:1136`); `guide:150` |
| Outside cuts into the lid top, cut in not raised, prints flat | VERIFIED | `msg:1134,1139`; `guide:150` |
| Change the dividers later: lid remade, labels follow | VERIFIED | `guide:150` "the lid is made again in its place… and every label stays with its compartment" |
| Labels work with Over the top? | VERIFIED yes | `lidTool:1170-1171` lidLabelsFit = plug, cap, both, flat |
| Print box and lid as two jobs | VERIFIED as advice | Layerling puts the lid 10 mm to the **right** of the box (`lidTool:987,6069-6070`), about 217 + 10 + ~221 = ~448 mm wide, so the pair as placed won't fit any common bed. Turned to sit front-to-back they need about 120 + 10 + 124 = ~254 mm, only just inside a 256 mm bed and over a 220/235 mm one. Saying why helps. |

**Replacement for line 49:**
> I start with Even grid and two dividers across. That gives three lanes, each about seventy millimeters wide, so a sleeved card goes in with a little room. (pause)

**Replacement for line 56 (adds the reason):**
> At this size, the box and the lid won't fit side by side on most printers, so print them as two separate jobs.

## 4. Battery box (5:00)

| Claim | Verdict | Evidence |
|---|---|---|
| AA about 14.5 across, 50 long | VERIFIED | IEC LR6 max 14.5 x 50.5 ([Conrad](https://www.conrad.com/en/c/14716.html), [Wikipedia AA](https://www.wikipedia.org/wiki/AA_cell)). Spoken "fifty" vs card "50.5" is fine. |
| AAA 10.5 x 44.5 | VERIFIED | same sources (LR03) |
| 9V 26.5 x 17.5 x 48.5 | VERIFIED | same sources (6LR61) |
| 32 mm lane = two AA rows | VERIFIED (math) | 2 x 14.5 = 29, so 3 mm slack |
| 24 mm = two AAA rows | VERIFIED (math) | 21 + 3 slack |
| 30 mm = 9V | VERIFIED (math) | 26.5 across + 3.5 slack (17.5 along the lane) |
| Box ~124 wide leaves a lane for coin cells | VERIFIED (math) | inside 120 − 32 − 24 − 30 − 3 x 1.2 ≈ 30 mm |
| 65 tall with a Push in lid clears standing AAs | VERIFIED | inside 63 mm (floor = wall 2). Default lip depth **4 mm** (`lidTool:395` LID_DEFAULTS depth: 4, label "Lip depth" `msg:928`). 63 − 4 = 59 > 50.5, about 8.5 mm clear. The lid gets one lip per compartment, clear of the dividers (`guide:148`). |
| Flush so a battery can't lean into the next lane | VERIFIED | Flush = to the rim |
| "By hand from the start" | **Missing step (F)** | The Dividers switch starts at x:1, z:1 (`ShellPanel:531`), and the first By hand switch converts those into two walls, one of them running left-right (`ShellWallsEditor:24-28`). Either remove that wall or click **Remove all walls** (`msg:7862`) before adding lanes. |
| Split the lid > One per compartment | VERIFIED | `msg:1140,1142`; `guide:152` |
| Hinge at back, Outside | VERIFIED | `msg:1042,1055`. Outside and back are already the defaults (`lidTool:397` hingeSide "back", hingeStyle "outside"). A split lid **requires** Outside (`msg:1153`; `lidTool:4070`). |
| Each lid its own knuckles in one line, one filament pin | VERIFIED | `guide:152`; default Pin diameter 1.75 mm = filament (`lidTool:397`, `guide:170`) |
| Hinge works with Push in | VERIFIED | `guide:170` "A hinge goes with a lid that pushes in…" |
| Split lid needs compartments in a row? | VERIFIED: it splits along one row | With the hinge at the back the row runs left to right (`lidTool:1361-1363`). Compartments that overlap along the row count as one column (`lidTool:1366-1371`). Over a grid each lid spans the whole depth (`msg:1150`). Split works for Push in / Over the top / Both sides / Flat only (`lidTool:1351`). |
| By hand lanes work for a split lid? | VERIFIED | columns come from the measured compartment outlines (`LidPanel:1177-1187`), not from Even-grid counts. Four full-depth lanes give four lids. |
| "Dividers as a loose insert", a tray you lift out | VERIFIED | `msg:1170,1172` |
| Outer wall ends 4.5 mm below the rim so a lid fits | VERIFIED | `msg:1172`; `shellInsert.ts:48` SHELL_INSERT_LID_ROOM = 4.5 (lip 4 + 0.5). The dividers keep their height and the lid's lips stand beside them (`shellInsert.ts:45-46`). |

Missing fact worth one clause: an insert can't have **finger scoops or shaped pockets**. Those need fixed dividers (`msg:1172`; `ShellPanel:659-660`). That doesn't matter for this box, but viewers may try it on the toy box.

**Replacement for line 64:**
> I switch Dividers on, pick By hand, and clear the starting walls. Then I add walls and drag each one into place. Thirty-two millimeters for the AAs, that's two rows. Twenty-four for the triple As. Thirty for the nine volts. And the last lane for coin cells and spares. (pause)

**Optional for line 67:**
> I add a hinge at the back, and leave it on Outside. Every lid gets its own knuckles, all in one line, so one piece of filament goes through them all as the pin. (pause)

## 5. USB stand (6:40)

| Claim | Verdict | Evidence |
|---|---|---|
| Needs a second part placed over the box | VERIFIED | `msg:7887` |
| Box hollowed with top open | VERIFIED, **required** | pockets live in the same section as dividers, shown only when the top is the only open side (`ShellPanel:446,696`; `Editor:29633`). The box must also lie flat (`msg:8178`), and there can be no Gridfinity floor or loose insert (`ShellPanel:696`). |
| "Open Hollow on it again" | VERIFIED | `msg:7887` "…then open Hollow on the box again." |
| "Shaped pocket for this part" fills the box, cuts the outline from above, as deep as the part is tall | VERIFIED | `msg:7879,7886`; depth = part height (`Editor:18557`) |
| "Depth of the last pocket" 20 mm | VERIFIED label (`msg:7883`) but **NEEDS FIX (B)** | It edits only the newest pocket (`ShellPanel:733-741`). Every new pocket starts at the part's full height (`Editor:18557-18558`). For 8 slots + SD slots you set the depth after **each** click. |
| 45 − 20 = 25 mm stands up, "more than half" | VERIFIED (math) | 25 > 22.5 |
| Stand-in = stick + 0.5 mm each way | **NEEDS FIX (C)** | Layerling grows each pocket outline by **0.3 mm all round, with rounded corners** (`Editor:18547` passes 0.3 to `shellPocketOutlines`; `shellWalls.ts:412-419` "grown by the play all round"). With +0.5 total on the stand-in you get ~0.55 mm per side; with +0.5 per side, ~0.8 mm. Either works for a USB stick, but the narration should say the tool already adds play. |
| Up to 48 pockets | VERIFIED | `limits:65` MAX_SHELL_POCKETS = 48; counter `msg:7880` |
| SD card 32 x 24 x 2.1 mm | VERIFIED | SD Association full-size SD spec (32 x 24 x 2.1) |
| "Filling height"; at full height the top is one flat face | VERIFIED | `msg:7881-7882` |

Missing fact: the stand-in parts stay in the design after the pockets are cut (they're only read for their outline). **Delete or hide them before export**, or they print too.

**Replacement for line 77:**
> I make a box the size of the stick. Layerling adds a little play round every pocket by itself, so it won't be too tight. Then I stand it on its end, over the box I'll cut the slots into. (pause)

**Replacement for line 80:**
> That's too deep for a stick standing up. So I set Depth of the last pocket to twenty millimeters. Now the stick drops in, and more than half of it stands up to grab. That setting only changes the newest pocket, so I set it again after each one. (pause)

**Replacement for line 82:**
> And a row of thinner slots for SD cards. Those are thirty-two by twenty-four millimeters, and just over two thick. (pause)

**Optional add after line 83:**
> Then delete the stand-ins, so they don't print with it.

(These additions add roughly 8–10 s, which also helps the 8:10 minimum.)

## 6. Desk tray (8:10)

| Claim | Verdict | Evidence |
|---|---|---|
| Pull a wall's end off its line, or type a Slant | VERIFIED | `guide:96`; `msg:7856`; `ShellWallsEditor:114-128` (Slant is a slider with a value field) |
| "Mirror left ↔ right" adds a mirror copy of every wall | VERIFIED | `msg:7859,7861`; `ShellWallsEditor:138`. Spoken "Mirror left to right" is fine. It copies **every** wall present, so do it before adding the middle square, as the script does. |
| Sticky notes 3 x 3 in ≈ 76 mm; compartment ~78 | VERIFIED | 3 in = 76.2 mm (Post-it 76 x 76) |
| Scoop in the paper-clip compartment | VERIFIED | hand works with By hand walls too (`msg:7863`) |
| Wedge "for pens and a ruler" in a 220 x 140 tray | **NEEDS FIX (D)** | Inside depth 136 mm. A BIC Cristal is ~144 mm uncapped / ~149 mm capped ([wowpencils](https://wowpencils.com/how-long-ballpoint-pen/), [jbhifi listing](https://www.jbhifi.com.au/products/bic-cristal-original-ballpoint-pen-assorted-10-pieces)). A 15 cm ruler is ~155–165 mm overall. Neither lies flat in a front-to-back wedge. |

**Fix: make the tray deeper (fits a 256 mm bed, and needs no extra narration time).** Replacement for line 89:
> The box is two hundred and twenty by a hundred and seventy-five, and sixty tall. That's deep enough for a pen to lie flat. By hand again. (pause)

Then the design note on line 9 and the VISUAL on line 95 change to 220 x 175 x 60. If the box must stay 140 deep, change line 90 to "…a narrow wedge on the left, for pencils, stubs and a highlighter…" and drop "ruler".

## 7. Lid fit (Before you print, 9:15)

| Claim | Verdict | Evidence |
|---|---|---|
| Tight 0.1 / Normal 0.2 / Loose 0.3 mm gap | VERIFIED | `lidTool:435` LID_FITS; `msg:923-927` ("Gap per side", so the gap is per side); `guide:156` |
| Print one small box with its lid first, take the next looser fit | VERIFIED | `guide:160` tip |
| Divider thickness goes up to 3 | VERIFIED | `gridfinityGeometry.ts:402` |

Wording: the gap is **per side**. Optional replacement for line 102:
> And third, print one small box with its lid first. If the lid's too tight, pick the next looser fit in the Lid panel. Normal leaves point two millimeters on each side, loose leaves point three. (pause)

**Replacement for line 100 (pairs with fix E):**
> First, divider thickness. One point two millimeters is fine for cards and small parts. For a box that gets dropped, like the toy box, go thicker. It goes up to three. (pause)

## 8. Framing and wording

- **Hook line 16 / Outro line 108, "one panel" (H).** Dividers, scoops and pockets do all come from the Hollow panel. The lids, labels and split lids come from the separate Lid tool. Line 16 ("every divider… comes from one panel") is accurate. Line 108 overstates it. Replacement:
  > So that's five boxes from one plain box. Even grid when you want it quick, By hand for exact sizes, scoops for small fingers, shaped pockets for odd shapes, and a lid for each compartment when you only want to open one. (pause)
- **"Layerling, a free CAD program that runs in your browser"**: VERIFIED. README line 39: "Free, no account, nothing to install: open https://layerling.com/".
- **Line 35, "deep, narrow pits"**: the compartments are ~58 x 57 x 48 mm, deep but not narrow. Optional: "Flush dividers make deep pits, and small hands have to dig."
- **Line 53**: fine. Don't imply a Push in lid would crush the cards; its 4 mm lip would clear them too.
- **Line 70, "things that leak… rinse it"**: fine for PLA/PETG.
- **CHAPTER LIST (G)**: it runs to 9:50 for an 8:50 voiceover. Re-time from the final audio, and keep chapters ≥10 s apart with the first at 0:00, or YouTube rejects them.

## 9. Important missing facts (ranked)

1. Dividers live under **Box extras** and need the **top as the only open side** (item A).
2. **Depth of the last pocket** applies only to the newest pocket (item B).
3. Shaped pockets get **0.3 mm play automatically** (item C).
4. **Delete the stand-in parts** before exporting the USB stand.
5. Loose insert means **no scoops or shaped pockets** in that box (`msg:1172`).
6. A split lid needs the **Outside** hinge, and works only with Push in / Over the top / Both sides / Flat. Slide-in can't be split (`lidTool:1351`; `msg:1153`).
7. Optional: a slide-in lid doesn't take magnets or a hinge (`guide:214`). Not needed unless viewers ask.

## Runtime note
The fixes above add roughly 20–25 s (lines 24, 35, 64, 77, 80, 83, 56) and remove none. The Long stays above 8:10. The only cut is "and a ruler" (optional).
