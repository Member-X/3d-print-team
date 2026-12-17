# Fact-check: Seven Settings Shorts (1-3)

Checked 2026-12-03 against the Long (`seven-settings.md`), its three reports (`factcheck-claude.md`, `factcheck-openai.md`, `review-independent.md`), and the Bambu Studio system profiles installed on this PC (`C:/Program Files/Bambu Studio/resources/profiles/BBL/process/`). Claims the reports had already checked were not checked again. No script was edited.

## Summary

| Short | Verdict | Narration words | Close OK? |
|---|---|---|---|
| 1 Ironing | **NEEDS FIX** (1 MUST) | 170 | Yes |
| 2 Holes | **VERIFIED** (1 OPTIONAL) | 156 | Yes |
| 3 Elephant foot | **NEEDS FIX** (1 SHOULD, 2 OPTIONAL) | 156 | Yes |

All three end with "full video on the channel" (Short 3 says "the full video is on the channel") and ask viewers to like, share and subscribe.

## New finding: the 10% ironing flow is not the default on every printer

The Long's reports confirmed 10% from `fdm_process_common.json` / `fdm_process_bbl_common.json`. That is the base value, but some printer profiles change it. In the installed 0.20mm Standard profiles:

| Printer profile | `ironing_flow` |
|---|---|
| P2S, X1C, P1P, A1, A1 mini | 10% (base value, not changed) |
| **P3C** | **23%** (`0.20mm Standard @BBL P3C.json` line 73) |
| H2S, H2C | 15% |
| H3C | 24% |

The channel owner prints on a P3C, so "Bambu Studio's default is ten percent" would be wrong on their own printer. **The Long has the same sentence in chapter 2.** If the Long is already published, consider a pinned comment. Filament profiles do not change ironing flow (no `ironing_flow` in `BBL/filament`).

---

## Short 1: Ironing (NEEDS FIX)

| Claim | Status | Evidence |
|---|---|---|
| Ironing passes the hot nozzle over the top layer slowly, pushing out a little filament | VERIFIED | Same as the Long's checked wording |
| "Bambu Studio's default is ten percent flow" | **NEEDS FIX (MUST)** | See table above: P3C 23%, H2S/H2C 15%, H3C 24% |
| Advanced, then Quality, then Ironing | VERIFIED | `ironing_type` is `comAdvanced`; Tab.cpp puts the Ironing group on Quality (factcheck-claude B, row "Quality > Ironing") |
| "Topmost surface irons the highest top of each object. Top surfaces irons every flat area that faces up." | VERIFIED | Exact labels; wording matches the replacement the Long's check approved (openai #8) |
| Adds time because the whole top is covered again slowly | VERIFIED | Long, checked |
| "It only really smooths flat tops, not curves or the sides" | VERIFIED | Matches the corrected Long wording (factcheck-claude E). It says "smooths", not "irons", so it is accurate |
| Can't fix a top that already has gaps | VERIFIED | Long, checked |
| Close: "six more settings… full video on the channel. Like, share and subscribe." | VERIFIED | Ironing is #2 of 7, so six more is correct (the bonus is not counted) |

**MUST.** Line 13. Current: "Bambu Studio's default is ten percent flow."
Replace with:
> "On most Bambu printers, the flow is set to just ten percent."

(Or, if the demo uses the P3C: "On my P3C it's set to twenty-three percent of normal flow, and on many Bambu printers it's just ten.") Also update the header note on line 4 ("flow 10%") to "flow 10% on most printers, P3C 23%". If the on-screen slice shows the panel, the number on screen must match whatever printer was used for the slice.

**OPTIONAL.** The Long's clog warning (long ironing passes can lead to a clog on some printers) is left out. That's fine for a Short. Adding it would cost about 15 words (170 to 185):
> "And on big tops, if you ever get a clog, turn it back off."

---

## Short 2: X-Y hole compensation (VERIFIED)

| Claim | Status | Evidence |
|---|---|---|
| STL stores a circle as short straight edges that sit just inside the real circle | VERIFIED | factcheck-claude §5 (chordal error) |
| "a little shrinking as the filament cools" | VERIFIED | Uses the wording approved in factcheck-claude H (Bambu wiki: material shrinkage) |
| Name "X-Y hole compensation"; Advanced, then Quality, then Precision | VERIFIED | `xy_hole_compensation` is `comAdvanced`; Tab.cpp Precision group |
| Zero by default | VERIFIED | `fdm_process_common.json` line 227 `"xy_hole_compensation": "0"`; no BBL 0.20 Standard profile changes it |
| Positive pushes hole edges outward on every side, so 0.05 gives about 0.1 mm wider | VERIFIED | Tooltip "Positive value makes holes bigger"; wiki "diameter will increase by twice the compensation value" |
| Only holes pointing straight up; a sideways hole stays the same | VERIFIED | Wiki: it only works on holes that are closed loops in a layer (factcheck-claude §5 missing fact) |
| Close: "one of seven settings in the full video on the channel. Like, share and subscribe." | VERIFIED | |

The wording matches the Long's checked chapter 5 throughout. "Bambu Studio has a setting for exactly that" is the Long's own wording, so no overclaim.

**OPTIONAL.** A viewer might ask about the "Auto circle holes-contour compensation" option next to it. No change is needed. If you want to cover it, add on screen only: "Bambu filaments: also see Auto circle compensation".

---

## Short 3: Elephant foot compensation (NEEDS FIX)

Profile values checked directly:

| Profile | `elefant_foot_compensation` | Source |
|---|---|---|
| Base (`fdm_process_common.json`) | 0 | line 29 |
| `fdm_process_single_0.20.json` | 0.15 | line 8, inherited by P2S, X1C, P1P (and H2S, A2L, H3C), which don't change it |
| `0.20mm Standard @BBL P3C.json` | 0.18 | line 19 |
| `0.20mm Standard @BBL A1.json` | 0.075 | line 12 |
| `0.20mm Standard @BBL A1M.json` | 0 | line 12 |
| Other single-nozzle layer heights (0.08–0.28) | 0.15 | so it is not just the 0.20 profile |

| Claim | Status | Evidence |
|---|---|---|
| "already switched on for most printers, and you've probably never touched it" | **NEEDS FIX (SHOULD)** | "Probably never touched it" is a guess about the viewer, and the Long's checked line does not say it. "Most printers" should say "most Bambu printers" (review-independent #2) |
| First layer squashed wider = elephant foot; box wider at the bottom; lid catches | VERIFIED | Long, checked |
| Shrinks the first layer a touch | VERIFIED | Tooltip "Shrink the initial layer on build plate…" |
| Advanced on, then Quality, then Precision | VERIFIED | `elefant_foot_compensation` is `comAdvanced` (factcheck-claude B); Bambu wiki path "Process → Quality → Precision → Elephant foot compensation" |
| "On most Bambu printers it's already set, at less than two tenths of a millimeter. On the A1 mini, it's zero." | VERIFIED | Largest value is P3C 0.18 < 0.2; A1 mini 0 |
| Visual table P3C 0.18 · P2S/X1C/P1P 0.15 · A1 0.075 · A1 mini 0 | VERIFIED | Profile files above (0.20mm Standard) |
| Change in small steps and print a test | VERIFIED / sound advice | Bambu wiki says the right value depends on the build plate |
| Close: "the bonus in my seven settings video, and the full video is on the channel. Like, share and subscribe." | VERIFIED | |

**SHOULD.** Line 8. Current: "There's a setting in Bambu Studio that's already switched on for most printers, and you've probably never touched it."
Replace with:
> "There's a setting in Bambu Studio that's already switched on for most Bambu printers, and you might not even know it's there."

(Same word count. Close to the Long's checked "it helps with a problem you might not even know you had".)

**OPTIONAL.** Line 18. Add "in the standard profiles" so the claim doesn't seem to cover custom presets:
> "On most Bambu printers, it's already set in the standard profiles, at less than two tenths of a millimeter."

**OPTIONAL.** Line 28. To match the other two Shorts word for word:
> "It's the bonus setting in the full video on the channel. Like, share and subscribe."

**OPTIONAL (title).** "This Bambu Studio Setting Is Already On" is false for A1 mini owners, though the narration covers it. A safer title: "This Bambu Studio Setting Is Probably Already On #Shorts".

---

## Things checked that need no change
- All three use the same UI path order as the Long (Advanced, then Quality, then Ironing or Precision). Advanced mode is correct for all three settings.
- Numbers are spelled out for TTS ("zero point zero five", "two tenths").
- No Short is scoped to the owner's own printers. Units are millimeters only, and no temperatures are mentioned.
- Word counts are within 150-200 and stay in range after the fixes (about 170 / 156 / 156-160).
