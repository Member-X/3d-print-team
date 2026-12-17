# Fact-check: Mold & die Shorts 1-3 (Claude)

Checked on 2026-12-14. I read only the [NARRATION] lines and did not edit any script.

Sources:
- `C:\Users\steve\layerling\apps\web\src\lib\messages.en.ts` (msg) and `C:\Users\steve\layerling\apps\web\src\lib\moldTool.ts` (mt), local copy.
- The Long's header and the earlier `factcheck-claude.md`.
- Web sources, listed with each claim.

**Overall:** Every Layerling claim in the three Shorts matches the code. I found **4 NEEDS FIX** items: "in one click" (Short 1), "six more kinds of molds" (Shorts 1 and 2), the PETG wording for hot wax (Short 2), and cutting leather and the 0.07 mm gap (Short 3). I also found one small visual mismatch: the narration says 60 °C, but Layerling's on-screen warning says 55 °C.

The rules are met in all three Shorts:
- None asks for a like, share or subscribe.
- Each one ends on the item from its hook (pawn mold, candle mold, star stamp).
- Fahrenheit comes before Celsius.

All three stay under 165 words after the fixes (about 162, 150 and 147).

---

## Short 1: One Click Makes a Two-Part Mold (about 159 words now)

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | "...in one click" (hook, plus the title "in One Click" and the cover "ONE CLICK = A MOLD") | **NEEDS FIX** | The next line of narration lists 4 or more steps: select, Split and shape, Mold and die, Two-part mold, then Make (Long line 23). The earlier Long fact-check already removed "one click" for this reason (factcheck-claude.md #1). |
| 2 | Menu path: Split and shape > Mold and die > Two-part mold | VERIFIED | msg:7462-7463; the ribbon group was checked on layerling.com (factcheck-claude.md) |
| 3 | Looks for a height where the cast comes out of both halves | VERIFIED | msg:7534 "Parted at {percent} % of the height, where the master comes out of both halves." |
| 4 | Rates each way it can open by how much undercut it leaves | VERIFIED | msg:7802 "rates all three directions and suggests the one with the least undercut" |
| 5 | Undercut = a spot where the cast hooks into the mold | VERIFIED (a fair plain-English definition) | msg:7524 "an undercut here, a cast would stick"; Smooth-On mold basics https://www.smooth-on.com/howto/basics-mold-making/ |
| 6 | The cones are keys that line the halves up; one is smaller so it closes one way | VERIFIED | msg:7474 "Keys (one smaller, so it only closes one way)"; mt:17-18 |
| 7 | The funnel on top is where you pour; vents let the air out | VERIFIED (default is "Lying, from the top") | msg:7467, 7475-7476, 7899 |
| 8 | Halves print parting face up | VERIFIED | mt:22-23; msg:7824-7825 (factcheck-claude.md) |
| 9 | At least three walls so thin resin can't seep into the infill | VERIFIED (common practice, and the Long says the same) | Long line 40. This is general FDM advice for liquid-tight prints. No single authoritative source. |
| 10 | "Six more kinds of molds" | **NEEDS FIX** | The tool has seven kinds (mt:48-49). The six others are five molds plus Stamp & die, and the Long itself says the die "isn't a mold at all" (Long line 90). |

**Replacements**
- Hook:
  > This chess pawn just got its own two-part mold, with keys and a pour funnel, in a few clicks.
  - Title: *Make a 3D Printable Two-Part Mold in a Few Clicks #Shorts*
  - Cover: *A FEW CLICKS = A MOLD*
- Close:
  > The full video covers six more, from silicone pour boxes to a leather stamp. Here's the pawn's mold, ready to print.

---

## Short 2: Candle Mold With a Wick Hole (about 147 words now)

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | Turn the candle upside down, so it's poured from its foot | VERIFIED | msg:7903 "Stand the candle upside down, so that it is poured from its foot." |
| 2 | Pick a sideways opening, like left and right | VERIFIED. Standing pour only works with sideways halves. | msg:7900, 7891 |
| 3 | "Poured: Standing, through the seam" moves the funnel into the seam | VERIFIED | msg:7898, 7900 "the sprue lies in the seam, half of it in each half" |
| 4 | Wick hole option | VERIFIED. The hole sits opposite the sprue. | msg:7901-7903; mt:204 |
| 5 | Notch across the funnel for the rod the wick hangs from | VERIFIED | msg:7903 |
| 6 | PLA starts to soften around 140 °F / 60 °C | VERIFIED, with a visual note | PLA Tg is about 55-65 °C (https://en.wikipedia.org/wiki/Polylactic_acid). Layerling's warning on screen says "55 °C" (msg:7885), so viewers will hear 60 and read 55. Either keep the narration and change the card to **PLA SOFTENS ~130-140°F / 55-60°C**, or frame the shot so the "55 °C" text isn't readable. |
| 7 | Hot wax can warp PLA | VERIFIED | Pillar wax pours at about 150-190 °F / 65-88 °C (https://lonestarcandlesupply.com/wax-general-guidelines). Soy container wax pours at about 135 °F / 57 °C (https://www.candlescience.com). Both are at or above PLA's softening point. |
| 8 | "So print this mold in PETG or ASA" | **NEEDS FIX** (a small wording change) | This is fair as "better than PLA", and it is what Layerling says (msg:7494, 7885). But PETG's heat deflection temperature is only about 154-158 °F / 68-70 °C (Prusament PETG datasheet, https://prusament.com). That is below the hotter pillar-wax pours. ASA is about 200 °F / 95-100 °C, so it is the safe choice for hot wax. Your "check your wax's pour temperature" line already covers this, but say it outright that ASA is the one for hot wax. |
| 9 | "Six more kinds of molds" | **NEEDS FIX** | Same problem as Short 1. The candle mold is a two-part mold, so the six others are five molds plus the stamp and die. |

**Replacements**
- Heat line:
  > So print it in PETG, or ASA for hotter wax, and check your wax's pour temperature against your filament first.
- Close:
  > The full video covers six more, from silicone pour boxes to a leather stamp. Here's the candle mold, wick hole and all.

---

## Short 3: Stamp and Die for Leather (about 135 words now)

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | "Press a star into leather, or cut it right out. One setting decides which." | **NEEDS FIX** (soften the claim) | The Use setting does switch between Form and Cut (msg:7485-7487), and Layerling says it cuts "leather, card, foil or thin metal" (msg:7470). In practice, though, a printed plastic die with a 0.07 mm gap is finer than most FDM printers can hold (typically ±0.1-0.2 mm). Cutting leather cleanly with one is doubtful. Card and foil are realistic. As written, the hook promises a clean leather cut-out. |
| 2 | Menu: Mold and die > Stamp and die | VERIFIED | msg:7466 |
| 3 | Form/emboss: the gap matches the sheet thickness, so the leather bends instead of getting crushed | VERIFIED | mt:369 (`mode !== "cut" ? material`); msg:7489 "pressed, not squeezed" |
| 4 | The stamp's edge is rounded because a sharp edge tears leather | VERIFIED. Rounding applies in Form mode only (default 1 mm). | mt:2569 (`dieMode !== "form" ? 0 : ...`), mt:230; msg:7504 "A sharp edge tears the sheet" |
| 5 | Cut: the gap is about 7 % of the sheet per side, so 0.07 mm for a 1 mm sheet | VERIFIED | mt:369 `Math.max(0.05, round(material*0.07))` gives 0.07 for 1 mm |
| 6 | The die is open underneath, so the piece drops through | VERIFIED (Cut mode) | msg:7490 "The die is open below, so the cut-out falls through." |
| 7 | Guide pins line the plates up | VERIFIED | msg:7493; mt:230 (pins 6 mm, 0.25 play) |
| 8 | "Six more kinds of molds" | VERIFIED. This one is correct here, because the other six kinds are all molds. | mt:48-49 |
| 9 | Spoken English | Small fix | "a one millimeter card" should be read as "a one-millimeter card". This is fine for TTS as it is. |

**Replacements**
- Hook:
  > This printed stamp and die can press a star into leather, or cut one out of thin card. One setting decides which.
  - Alternatively, keep the hook and fix the cut line below instead.
- Cut line, replacing "Try it on a scrap first." (+7 words):
  > That's tighter than most printers hold, so try it on a scrap first.

---

## Checks that passed in all three Shorts
- **Overstatements:** the only ones are "one click" (Short 1) and cutting leather (Short 3). Both are fixed above.
- **Tool behaviour:** the keys, sprue, vents, seam pour, wick, gaps and pins all match v1.201 code.
- **Closing line:** no like/share/subscribe in any Short. Each closing line shows the hook's own item.
- **Length:** after the fixes the Shorts come to about 162, 150 and 147 words, all under the 165-word cap.
