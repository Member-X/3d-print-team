# Independent review: Mold and Die Shorts (2026-12-14)

Scripts reviewed:
1. short/md-mold-short.md (two-part mold, pawn)
2. short2-candle/md-candle-short.md (candle mold)
3. short3-stamp/md-stamp-short.md (stamp and die)

Companion Long: layerling-mold-and-die.md. Read-only review; no script was edited.

## Overall

All three are tight and follow the Long closely. The tool facts match the Long and its fact-checks. Each opens on its item, ends on the same item, and has no like, share or subscribe ask. They say "filament" (no "plastic"), give temperatures F first, and contain no em dashes. The main problems:

- The candle Short says PETG or ASA solves hot wax, but pillar wax pours at 170 to 190°F, which is at or above the PETG range in our own filament video.
- The mold Short never mentions release agent, so resin can bond to the print.
- The stamp Short leaves out casing (dampening) the leather, which leatherworkers would expect, and its "cut leather" claim is shown on card.

Mold Short 1 is already about 58 s, so any line added there needs a trim to pay for it.

## Length (narration words at 165 wpm)

| Short | Words now | Time now | After the fixes below |
|---|---|---|---|
| 1 Mold | 159 | ~58 s | ~158 words, ~57 s (with the trims I give) |
| 2 Candle | 147 | ~53 s | ~152 words, ~55 s |
| 3 Stamp | 136 | ~49 s | ~151 words, ~55 s |

Short 1 has no slack. If you skip the trims in fix 1.1, it goes over 60 s once the release-agent line is added.

---

## Short 1: md-mold-short.md

**Framing.** Title "Make a 3D Printable Two-Part Mold in One Click" and cover "ONE CLICK = A MOLD" match the hook. The payoff (both halves) is on screen from frame one, and the Short ends on "the pawn's mold". Good.

### 1.1 SHOULD FIX: add release agent (and pay for it with trims)
Epoxy and other casting resins bond to bare printed filament. Our own fact-check lists "seal printed molds + use release agent" as verified common practice (factcheck-claude.md l.97, Smooth-On FAQ), and the Long says so at l.56. A maker watching only this Short would pour resin into a dry PLA mold and could lose both the mold and the cast.

Replace the DETAILS last sentence:
> Print both halves parting face up, with at least three walls, so thin resin can't seep into the infill. Spray release agent inside before you pour.

Label: add `RELEASE AGENT`.

To stay under 60 s, also make these two trims:
- HOW, first sentence: change "In Layerling, select the shape, open Split and shape, then Mold and die, and pick Two-part mold." to "In Layerling, select the shape, open Mold and die, and pick Two-part mold." (the ribbon footage still shows the path)
- HOW: delete "The big question is where the halves split." The next sentence already explains it.

Net is about 158 words, about 57 s.

### 1.2 OPTIONAL: "Six more kinds of molds"
The Long counts seven kinds, and one of them, stamp and die, "isn't a mold at all" (Long l.90). After the two-part mold, what's left is five molds and one press.
> Five more molds and a leather press are in the full video on the channel. Here's the pawn's mold, ready to print.

(+2 words; skip it if you skip the trims in 1.1.)

### 1.3 OPTIONAL: resin gloves
The Short shows no mixing, so you don't need to say this. If any resin-pour footage is cut in, add the card `NITRILE GLOVES · GOOD AIRFLOW` to match the Long l.50–51.

**Language:** clean. No AI tells, US wording.

---

## Short 2: md-candle-short.md

**Framing.** Title, cover and hook all match. The wick hole is the payoff and is said in the first sentence. Ends on "the candle mold, wick hole and all". Good. "Here's the setup." works as a short spoken handoff.

### 2.1 MUST FIX: PETG is not a guaranteed fix for pillar wax
The Short says: "So print this mold in PETG or ASA, and check your wax's pour temperature against your filament first."

Web check: pillar paraffin pours hot.
- CandleScience MP-137 pillar wax lists a 180°F pour.
- California Candle Supply Par #5 lists 190°F.
- IGI 4625 lists 170–180°F.
- Makers selling PETG candle molds say to pour paraffin at about 140–158°F (60–70°C), and one says PETG "is already operating at its temperature limit" there.

That conflicts with our own earlier video:
> which-filament-by-job.md l.23: "PETG is the first step up. Depending on the brand and the test, it handles roughly a hundred and fifty to a hundred and seventy-five Fahrenheit, about sixty-five to eighty Celsius"

So "PETG" plus a 180°F pour is past the limit we gave viewers before. The "check your pour temperature" clause is there, but the line reads as if PETG solves it. Also, "Now the important bit." is British ("bit") and a staged opener.

Replace HEAT narration:
> PLA starts to soften at around a hundred and forty Fahrenheit, that's about sixty Celsius, and pillar wax often pours hotter than that. So print this mold in PETG or ASA, and let the wax cool to the low end of its pour range before it goes in.

(about 44 words, so the Short stays about 53 to 55 s)

Label: `PLA SOFTENS ~140°F / 60°C · PETG OR ASA · POUR AT THE LOW END`.

If you'd rather stay closer to the Long's wording (Long l.55, l.61 "Print this one in PETG too"), at least keep "check your wax's pour temperature against your filament". Even then, also fix the Long's candle line to match, so the Long, this Short and the filament video agree.

### 2.2 OPTIONAL: seal the wick hole / release
Candle makers plug the wick hole with mold sealer or putty so wax doesn't run out, and wax grips layer lines. If it fits:
> Seal the wick hole with putty, and spray a little mold release inside.

(+13 words, about 58 s. That's tight, so only add it if 2.1 stays at about 44 words.)

### 2.3 OPTIONAL: "six more kinds of molds"
The candle mold is a setting of the two-part mold, so all seven kinds in the Long are still "more". Suggest:
> The full video on the channel covers every other kind of mold. Here's the candle mold, wick hole and all.

**Language:** "Now the important bit." is handled in 2.1. The rest is clean.

---

## Short 3: md-stamp-short.md

**Framing.** Title "3D Print a Stamp and Cutting Die for Leather" and cover "PRINT A LEATHER STAMP" match. The payoff is on screen from the start, and the Short ends on "the star stamp and its die". Good.

### 3.1 SHOULD FIX: case (dampen) the leather
Every leather-stamping guide (Tandy, the Hackaday 3D-printed leather press, the Instructables 3D-printed stamps) says to use vegetable-tanned leather, damp but not soaked, before stamping or embossing. Without that, a printed stamp leaves a faint mark, and a leatherworker will notice it's missing. Add to the end of FORM:
> For leather, use veg-tan and dampen it first, so the shape holds.

(+12 words.) Label: `DAMPEN VEG-TAN LEATHER`.

### 3.2 SHOULD FIX: the "cut" claim and print accuracy
The hook says the die can "cut it right out" of leather, but the Cut section's example is "a one millimeter card". Our own fact-check (factcheck-openai.md l.185) says no source supports a printed plastic die cutting card, foil or leather, and "nominal CAD clearance isn't measured printed clearance." At 0.07 mm per side the gap is smaller than most FDM printers can hold, so the parts may rub or bind.

Hook replacement:
> This printed stamp and die can press a star into leather, or cut it out of thin card. One setting decides which.

Replace the last CUT sentence:
> That's finer than most printers can hold, so try it on a scrap first.

(+7 words.) If you keep "leather" in the cut claim, it should at least be "thin leather", and the title could become "3D Print a Leather Stamp and Cutting Die #Shorts" so it promises the stamp first.

### 3.3 OPTIONAL: how to press
"Guide pins line the plates up when you press" doesn't say what to press with. The Hackaday build used a vise. Optional:
> Guide pins line the plates up when you squeeze them in a vise.

(+3 words; keeps fingers out from between the plates.)

### 3.4 OPTIONAL: "On Form or emboss"
It sounds like screen-reading. Spoken: "With Form or emboss, the gap around the stamp matches the sheet's thickness..."

**Language:** "One setting decides which." is a short dramatic closer, but it sets up the two halves of the Short, so keep it. "Bends instead of getting crushed" is a plain contrast, not a not-X-but-Y tell. US wording throughout.

---

## Consistency with past videos (grep of video-scripts/*/*.md)

| Topic | This batch | Earlier script | Verdict |
|---|---|---|---|
| PLA softening | Candle: "around a hundred and forty Fahrenheit, that's about sixty Celsius" | 7-filaments-one-printer l.17 "around a hundred and forty Fahrenheit, about sixty degrees Celsius"; cookie-cutter-tree l.72 same | Consistent |
| PETG heat | Candle: "print this mold in PETG or ASA" for hot wax | which-filament-by-job l.23 "roughly a hundred and fifty to a hundred and seventy-five Fahrenheit"; food-safe description "PETG handles more heat, around 175°F / 80°C" | Conflict in practice with 170–190°F pillar pours; fix 2.1 |
| ASA heat | Candle: ASA as the alternative | which-filament-by-job l.23 "roughly a hundred and eighty-five to two hundred and twelve Fahrenheit" | Consistent |
| Candles | Candle Short | layerling-updates-dec l.78 "use an LED, and never a candle" (lamp shade) | No conflict; that was a flame inside a print, this is a wax mold |
| Walls/infill | Mold: "at least three walls, so thin resin can't seep into the infill" | Long l.40 same; plant-pot-drainage says planters need thicker walls or a sealed finish | Consistent |
| Leather | Stamp Short | No earlier script covers leather beyond this Long | Nothing to compare |

## Channel rules check

- No like/share/subscribe in any Short. "Full video on the channel" close is used in all three. Pass.
- "Filament" not "plastic": pass (no "plastic" in any narration).
- F first: pass (candle Short; label `~140°F / 60°C`).
- No em dashes, no forced threes, no not-X-but-Y. Only one AI tell ("Now the important bit.", fixed in 2.1).
- Each Short ends on its hook's item: pass.

## Summary of grades

| # | Grade | Short | Fix |
|---|---|---|---|
| 2.1 | MUST FIX | Candle | PETG isn't a sure fix for 170–190°F pillar wax; pour at the low end; drop "important bit" |
| 1.1 | SHOULD FIX | Mold | Add release agent; trim two phrases to stay at about 57 s |
| 3.1 | SHOULD FIX | Stamp | Dampen veg-tan leather before stamping |
| 3.2 | SHOULD FIX | Stamp | Hook "cut it out of thin card"; 0.07 mm is finer than printers hold |
| 1.2, 2.3 | OPTIONAL | Mold, Candle | "Six more kinds of molds" count wording |
| 1.3, 2.2, 3.3, 3.4 | OPTIONAL | All | Gloves card, wick-hole seal and release, vise, spoken "With Form or emboss" |

## Sources
- [CandleScience paraffin pillar wax MP-137](https://candlescience.com/wax/paraffin-pillar-wax-mp-137)
- [California Candle Supply Par #5](https://calcandlesupply.com/content/Par5.pdf)
- [IGI 4625 pillar wax](https://www.theflamingcandle.com/candle-making-supplies/candle-wax/paraffin-wax/igi-4625-paraffin-pillar-wax/)
- [Lone Star wax guidelines](https://lonestarcandlesupply.com/wax-general-guidelines)
- [MakerWorld PETG candle mold notes](https://makerworld.com/models/1841971)
- [Tandy: how to case leather](https://tandyleather.com/blogs/tandy-blog/how-to-case-leather-for-tooling-and-wet-forming)
- [Tandy: how to stamp leather](https://tandyleather.com/blogs/tandy-blog/how-to-stamp-leather-a-beginner-s-guide)
- [Hackaday: leather working with a 3D printer](https://hackaday.com/2018/08/14/leather-working-with-a-3d-printer)
- [Instructables: 3D printed stamps for leather](https://www.instructables.com/3D-Printed-Stamps-for-Leather/)
- [The Fabricator: die clearance basics](https://www.thefabricator.com/article/stamping/die-basics-101-metal-cutting-process)
