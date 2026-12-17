# Fact-check: box-dividers Shorts 1-3 (Claude)

Checked 2026-12-16 against the local Layerling source at C:/Users/steve/layerling. Only the [NARRATION] blocks were checked. No script was edited.

Short forms: `msg` = apps/web/src/lib/messages.en.ts, `guide` = docs/guide/en/06-edges-and-hollowing.md, `limits` = apps/web/src/lib/shellGridLimits.ts, `ShellPanel` = apps/web/src/components/workplane/ShellPanel.tsx, `lidTool` = apps/web/src/lib/lidTool.ts, `Editor` = apps/web/src/components/LayerlingEditor.tsx, `gfGeo` = apps/web/src/lib/gridfinityGeometry.ts.

## Summary

| # | Short | Problem | Severity |
|---|---|---|---|
| 1 | Battery (line 13) | "Under Dividers I pick By hand, and drag each wall into place" skips two steps. You have to click the **Dividers** button inside **Box extras** first. Switched on, it starts with 1 across + 1 along. The first switch to By hand turns those into two walls, one of them running left to right, which would cut every lane in half. The Long fixes this with **Remove all walls**. The Short doesn't. | NEEDS FIX (viewers copying it get the wrong box) |
| 2 | USB (line 14) | "Open Hollow again, go to Shaped pocket": Shaped pocket sits inside the folded **Box extras** section. On a box with no extras yet, that section is closed. | NEEDS FIX (viewers won't find it) |
| 3 | Toys (line 15) | "the floor curves up into the wall": in the back row, the first tap curves the floor into the front **divider**, not a wall. | Wording nit (optional) |
| 4 | Battery (line 15) | "set to Outside, so one piece of filament runs through all the knuckles": Outside is required for a split lid. It isn't the thing that makes one pin run through all the knuckles. | Wording nit (optional) |

Everything else checks out. The "four more boxes" and "slide-in lid that clicks shut" promises match the Long.

---

## Short 1: Finger scoops (short/bd-scoops-short.md)

| Line | Claim | Verdict | Source |
|---|---|---|---|
| 8 | A scoop is one click | VERIFIED | Each compartment takes one tap on its hand, or one click on "Scoop in every compartment" does them all (`msg:7863,7872,7875`) |
| 13 | 180 x 120 x 50 box | VERIFIED (design) | Same as the Long, line 6 |
| 13 | "Hollow it, open Box extras, and click Dividers" | VERIFIED | `msg:1442` "Box extras"; folded until used (`ShellPanel:303-312, 436-438`); Dividers button `ShellPanel:513-534`, `msg:7818`. Needs the top as the only open side, which is the default (`msg:7834`) |
| 13 | Even grid; 2 one way + 1 the other = 6 compartments | VERIFIED | `msg:7842`; Even grid is the starting mode once Dividers is on (`ShellPanel:531,538`); sliders "Dividers across/along" 0-8 (`ShellPanel:556-577`, `limits` MAX_SHELL_DIVIDERS = 8). 3 x 2 = 6 |
| 14 | Dividers at 50 % | VERIFIED | Quick-height buttons 25 / 50 / 75 % + Flush (`ShellPanel:616-627`) |
| 14 | 2 mm thick is allowed | VERIFIED | Divider thickness 0.8 to 3 mm in 0.1 mm steps, 1.2 to begin with (`gfGeo:400-402`; `limits:36-38`; `ShellPanel:579-589`) |
| 14 | "so a kid can reach right over them" | VERIFIED (framing) | Inside height 48 mm, so dividers ~24 mm. The Long adds that pieces can hop low walls if the box tips. Leaving that out of a Short is fine. |
| 15 | Each compartment shows a little hand | VERIFIED | `msg:7863` "every compartment shows its size on the box, with a hand for a finger scoop" |
| 15 | Tap it and the floor curves up | VERIFIED, wording nit | `msg:7872` "Tap the hand… each tap goes on to the next side". First tap = front. In the back row the front side is a divider, so "the wall" is slightly off |
| 15 | "Scoop in every compartment", and they all get one | VERIFIED | `msg:7875` |
| 20 | Full video adds a slide-in lid that clicks shut | VERIFIED | Long lines 41-42 (Slide-in + Click bumps). Code: `msg:911` "Slide-in", `msg:971` "A small bump under the lid's end clicks past the inner edge of the wall… so the lid does not slide out by itself", `msg:1290` "A bump under the lid clicks it shut." |
| 20 | "plus four more boxes" | VERIFIED | Long builds five: toy, card, battery, USB, desk (Long line 16) |

Optional replacement for line 15:
> Now each compartment shows a little hand. Tap it, and the floor curves up into its front side. Or click Scoop in every compartment, and they all get one.

## Short 2: Battery box (short2-battery/bd-battery-short.md)

| Line | Claim | Verdict | Source |
|---|---|---|---|
| 8 | Every size gets its own lid, with its name cut in | VERIFIED | `msg:1142` "One per compartment"; `msg:1139` labels "Cut into the lid's top, not raised"; each label goes to the piece over its compartment (`lidTool:4110-4111`) |
| 13 | 65 tall so the batteries stand up | VERIFIED (math) | Inside 63 mm, Push in lip 4 mm by default (`lidTool:395`), leaving 59 mm. AA max length 50.5 mm (IEC LR6), so about 8.5 mm to spare |
| 13 | "Under Dividers I pick By hand, and drag each wall into place" | **NEEDS FIX** | The Dividers button switches on at x:1, z:1 (`ShellPanel:531`). The first By hand switch converts those into walls (`ShellPanel:547-548`), one of them left to right. Clearing needs **Remove all walls** (`msg:7862`), as the Long does (line 65). Box extras is also folded at this point (`ShellPanel:303-312`) |
| 13 | 32 mm for two rows of AA | VERIFIED (math) | AA up to 14.5 mm across (IEC 60086 LR6; [Wikipedia: AA battery](https://en.wikipedia.org/wiki/AA_battery)). 2 x 14.5 = 29, with 3 mm to spare |
| 13 | 24 mm for AAA | VERIFIED (math) | AAA up to 10.5 mm ([Wikipedia: AAA battery](https://en.wikipedia.org/wiki/AAA_battery)). Two rows = 21, with 3 mm to spare |
| 13 | 30 mm for 9 V | VERIFIED (math) | 9 V is 26.5 x 17.5 x 48.5 ([Wikipedia: Nine-volt battery](https://en.wikipedia.org/wiki/Nine-volt_battery)). 26.5 across a 30 mm lane |
| 13 | Last lane for coin cells | VERIFIED (design) | About 30 mm on a ~124 mm box (Long fact-check section 4). Practical note, no change: loose coin cells at the bottom of a 63 mm deep lane are hard to pick out. Keeping them in their card avoids that |
| 14 | Flush = right up to the rim | VERIFIED | `msg:7825-7826` |
| 15 | Push in, Split the lid, One per compartment | VERIFIED | `msg:904,1140,1142`; split works with Push in (`msg:1152`; `guide:152`) |
| 15 | Hinge at the back, Outside | VERIFIED | `msg:1042,1055`; hinge goes with a push-in lid (`msg:1100`); split lid **needs** Outside (`msg:1153`) |
| 15 | One piece of filament through all the knuckles as the pin | VERIFIED | `guide:152` "every lid gets its own knuckles, all in one line, so one pin - or a piece of filament - goes through them all; this needs the hinge Outside"; `msg:1068` "1.75 mm takes a piece of filament". Wording nit: "so" makes Outside sound like the cause |
| 15 | Back hinge + lanes gives lids side by side | VERIFIED | With the hinge at the back the lids run left to right (`msg:1149-1150`). By-hand lanes run back to front, so you get 4 lids |
| 16 | Labels only work with dividers that reach the rim | VERIFIED | The lid finds compartments from a slice just below the rim: `lidTool:6746` slices at `lidRimHeight` = top - min(0.3 mm, 2 % of height) (`lidTool:4029-4030`). Lower dividers don't cut that slice, so it reads as one opening (one label) |
| 16 | "Outside", names typed, cut into the lids | VERIFIED | `msg:1132,1134,1139`; one text line per compartment (`guide:150`); labels go to their own split piece (`lidTool:4110`). The Long's note says "VERIFY ON SCREEN: labels on split lids". The code supports it. Still check the recorded footage |
| 21 | Four more boxes in the full video | VERIFIED | Long has five |
| 21 | Open just the AAAs, the rest stay shut | VERIFIED | Separate lids, each with its own knuckles (`guide:152`) |

**Replacement for line 13** (about 2 s longer):
> In Layerling, I hollow a box sixty-five tall, so the batteries stand up. In Box extras I click Dividers, pick By hand, remove all walls, and add my own. Thirty-two millimeters for two rows of AAs, twenty-four for triple As, thirty for nine volts, and the last lane for coin cells.

Optional replacement for line 15 (same length):
> Then the lid. Push in, and under Split the lid, One per compartment. I add a hinge at the back, on Outside, and one piece of filament runs through all the knuckles as the pin.

VISUAL line 17 should show the Dividers button and "Remove all walls" being clicked before the walls are added.

## Short 3: USB stand (short3-usb/bd-usb-short.md)

| Line | Claim | Verdict | Source |
|---|---|---|---|
| 8 | Every slot is the shape of its stick | VERIFIED | Outline as seen from above, cut into the filling (`msg:7886`) |
| 13 | Stick about 45 x 18 x 8 mm | VERIFIED as a personal example | Typical small sticks are in this range (e.g. SanDisk Cruzer Blade ~41.7 x 17.6 x 7.5 mm). Framed as "mine", with a "measure first" warning, so no fix |
| 13 | Box that size as a stand-in, on end over a hollowed box | VERIFIED | `msg:7887` "A shaped pocket needs a second part in the design: put the part… over it, then open Hollow on the box again." The box must lie flat (`Editor:18529-18531`) with only the top open (`msg:7834`) |
| 14 | "Open Hollow again, go to Shaped pocket" | **NEEDS FIX** | Shaped pocket (`msg:7877`) is inside the Box extras section (`ShellPanel:436-438, 696-698`), and that section is folded until an extra is in use (`ShellPanel:303-312`). A plain hollowed box has none |
| 14 | Pick the stick, click "Shaped pocket for this part" | VERIFIED | `msg:7878-7879`; part picker `ShellPanel:703-709` |
| 14 | Fills the box and cuts the outline in | VERIFIED | `msg:7886`, `msg:7882` |
| 14 | Adds 0.3 mm of play around the pocket by itself | VERIFIED | `Editor:18547` passes 0.3 to `shellPocketOutlines`; `shellWalls.ts:414` "grown by the play all round with rounded corners" |
| 15 | Pocket starts as deep as the stick is tall | VERIFIED | `Editor:18557` depth = part height; `msg:7886`. The slider caps it at the filling height (`ShellPanel:734`), so on a 30 mm stand it simply runs to the floor. "Too deep" still holds |
| 15 | "Depth of the last pocket" 20 mm | VERIFIED | `msg:7883`; slider 0.5 mm up to the filling height (`ShellPanel:732-742`). On the Long's 30 mm-tall stand (28 mm inside), 20 is in range |
| 15 | More than half stands up | VERIFIED (math) | 45 - 20 = 25 mm above, 56 % of the stick |
| 16 | Move the stand-in, make the next, set the depth each time | VERIFIED | The slider changes only the newest pocket (`ShellPanel:741`), and each new one starts at the part's height (`Editor:18557-18558`) |
| 21 | Delete the stand-ins before export; test one slot first | VERIFIED (advice) | Stand-ins are separate parts and are only read for their outline (`Editor:18544`). They stay in the design |
| 21 | Full video has four more boxes | VERIFIED | Long has five |

**Replacement for line 14** (about 1 s longer):
> Open Hollow again, open Box extras, go to Shaped pocket, pick the stick, and click Shaped pocket for this part. Layerling fills the box and cuts the stick's outline into it. It even adds point three millimeters of play around the pocket by itself.

VISUAL line 17 should show Box extras unfolding before the Shaped pocket panel.

## Misleading framing

- None of substance. Each Short says what it shows and points to the Long for the rest.
- Short 1's "one click" means the scoop itself (one tap, or "Scoop in every compartment"). It doesn't mean the whole box, and the HOW section makes that clear.
- Short 3's "point three millimeters of play" matches the code exactly. The Long's design note still says the stand-in gets "+0.5 mm play each way" (Long line 9 and the VISUAL on line 89), but the Long narration says the stand-in can be the real size. If the USB footage was recorded with a +0.5 mm stand-in, the "45 x 18 x 8" card and the measured stand-in won't match. Check the clip before reusing it.

## Runtime

The two required fixes add about 3 s in total and remove nothing. All three Shorts stay well under 60 s.
