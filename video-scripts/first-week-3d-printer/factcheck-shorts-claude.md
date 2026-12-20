# Fact check: First Week Shorts (Claude), 2026-12-19

Scripts checked (NARRATION only, no files edited):
- short/where-to-find-models.md (159 words now)
- short2-holes/why-holes-print-small.md (164 words now)
- short3-first-layer/watch-first-layer.md (158 words now)

Compared against the Long (first-week-3d-printer.md) and its reports (factcheck-claude.md, factcheck-openai.md, factcheck-additions.md).
Grades: MUST FIX = wrong. SHOULD FIX = got misleading by being shortened, or a lost qualifier that matters. OPTIONAL = polish.

Result: **no MUST FIX** in any Short. Three SHOULD FIX items, all from cutting the Long down.

---

## Short 1: Where to Find 3D Models

### 1.1 "Printables is run by Prusa, and it has a huge library of models."
**VERIFIED.** Prusa's own count is over a million models. Third-party counts range from about 1 million to 1.5 million in 2026, so "huge" is safe. Don't put a number on screen. The counts don't agree.
Sources: https://stacksheriff.com/3d-printing/printables/ , https://www.fabbaloo.com/news/can-printables-catch-thingiverse-growth-analysis-suggests-a-long-road-ahead , https://help.prusa3d.com/article/where-to-get-3d-models_2179
No change needed. The Long's "slice it for your own printer, whatever brand" line is gone, but line 12 of the Short covers the same point.

### 1.2 Thingiverse, 2008, now run by MyMiniFactory
**VERIFIED** (the same wording as the fixed Long). It launched October 2008, and MyMiniFactory bought it from UltiMaker in February 2026.
Sources: https://en.wikipedia.org/wiki/Thingiverse , https://ultimaker.com/learn/myminifactory-acquires-thingiverse/
No change needed. Dropping "some older uploads haven't aged well" is fine, because line 13 tells viewers to check photos and comments.

### 1.3 MakerWorld built into Bambu Studio and Bambu Handy; Thangs "another big catalog, with free and paid models"
**VERIFIED** (same as the Long). Sources: https://wiki.bambulab.com/en/makerworld/faq , https://thangs.com/
No change needed.

### 1.4 "Any slicer can open an STL, and most can open 3MF files too. So a Bambu owner can print from Printables, and a Prusa owner can print from MakerWorld."
**VERIFIED.** Bambu Studio, OrcaSlicer, PrusaSlicer and Cura all open STL and 3MF. MakerWorld 3MF files open in PrusaSlicer. The shapes come through, though the Bambu settings may not, and a Prusa owner reslices for their own printer anyway.
Sources: https://wiki.bambulab.com/en/software/bambu-studio/3mf-compatibility , https://support.ultimaker.com/articles/Knowledge/1667411286871 , https://wiki.bambulab.com/en/makerworld/faq

**OPTIONAL (lost gloss).** The Short cut "the most common model format", so "STL" and "3MF" are never explained. For a beginner Short you could put a short gloss back in. It adds 4 words:
> You're not stuck with your printer's own site, either. Any slicer can open an STL, the most common model file, and most can open 3MF files too.

**OPTIONAL (from factcheck-additions item 3).** MakerWorld, and some Printables downloads, ask you to log in with a free account. Only add this if there's room:
> Some sites just ask you to make a free account first.

### 1.5 "look for photos from people who actually made it, and read the comments" / "plenty of free models on all four sites"
**VERIFIED.** All four sites have lots of free models. Only Thangs is called out as having paid models, but MakerWorld and Printables also have some paid ones. "Plenty of free models" is still true, so no change is needed.

### 1.6 Closing line "The full first-week guide is on the channel."
**OK.** The Long really is a first-week guide that covers model sites, picking a download, design tools, first design, holes, first layer, orientation and upkeep, so the line promises nothing the Long doesn't deliver. It is a pointer, not a like or subscribe ask, so the Shorts rule is fine.
One thing to check (scheduling, not facts): the Shorts must go out after the Long is public. If a Short is live before the Long, "is on the channel" isn't true yet. The release plan already does this (Shorts after the Long, Related video set once the Long is public).
The same note applies to Shorts 2 and 3.

---

## Short 2: Why Your Holes Print Too Small

### 2.1 Opener "You drew a five millimeter hole for a five millimeter peg, and now the peg won't go in."
**VERIFIED in practice, slightly absolute.** With zero clearance, a printed hole comes out undersized (cooling shrink plus STL facets). A same-size peg then won't go in, or only goes in when forced. This is the textbook beginner failure, and the guides recommend about 0.1 to 0.2 mm per side precisely because zero clearance doesn't work.
Sources: https://forum.bambulab.com/t/did-you-know-printed-holes-can-come-out-smaller-than-designed/261780 , https://wiki.cci.arts.ac.uk/books/digital-fabrication-lab/page/design-the-clearance-and-tolerance
**OPTIONAL hedge** (keeps the hook, covers the "it went in with a hammer" case):
> You drew a five millimeter hole for a five millimeter peg, and now the peg won't go in, or you have to force it. Almost every beginner runs into this.

### 2.2 Cooling shrinkage and STL straight edges
**VERIFIED.** This is the corrected wording from the Long, word for word, and it says "filament", not "plastic".
Sources: https://wiki.bambulab.com/en/knowledge-sharing/3d-prints-shrinkage , https://wiki.bambulab.com/en/software/bambu-studio/xy-hole-contour-compensation
No change needed.

### 2.3 "About two tenths of a millimeter on each side is a common place to start, but every printer is a bit different."
**VERIFIED.** 0.1 to 0.2 mm per side is the usual starting point, and "on each side" answers the OpenAI report's point about per side versus across the hole. The visual label 0.2 MM EACH SIDE matches.
Source: https://wiki.cci.arts.ac.uk/books/digital-fabrication-lab/page/design-the-clearance-and-tolerance
**OPTIONAL:** for the 5 mm example, the hole would then be 5.4 mm. A card reading PEG 5.0 MM · HOLE 5.4 MM would make "each side" unmistakable. This is a visual change only, with no narration change.

### 2.4 Test piece, then "Then the peg slides right in."
**SHOULD FIX (lost step).** The Long said what the test piece is for: "A fit test print tells you how much yours needs." The Short cut that, so it now goes straight from "print a test piece" to "the peg slides right in". That makes the test piece sound like the fix. Really it is the check that tells you whether to change the gap. A viewer whose test is still tight would have no next step.
Replacement for lines 11-12 (adds about 14 words, so the Short goes to about 178):
> So before you print the whole part, print a small test piece of just the part that has to fit, in the same filament and the same way up. If it's still tight, make the gap a little bigger and print it again.
> Then the peg slides right in.

### 2.5 Not in the Long, not needed
X-Y hole compensation (Bambu Studio and OrcaSlicer) was an OPTIONAL in the Long's check and isn't in the Long, so leave it out of the Short too. That keeps the two consistent.

---

## Short 3: Watch Your First Layer

### 3.1 Too high / too low signs
**VERIFIED** (same wording as the Long). Prusa: a nozzle that's too high leaves round lines with gaps between them, and one that's too low leaves flattened lines with ridges.
Source: https://help.prusa3d.com/en/article/first-layer-calibration_112364
No change needed.

### 3.2 "Automatic bed leveling helps, but a common cause is a dirty plate."
**SHOULD FIX (got misleading when shortened).** Yes, the short version is misleading, for two reasons:
1. It drops "it doesn't fix everything". As written, the line suggests auto leveling has nozzle height covered. In fact a wrong nozzle height (Z offset) can still give the too high or too low signs on a printer with auto leveling. The OpenAI report (item 9) made the same point.
2. "A common cause" now has nothing to point back to. It comes right after the too high and too low signs, so it reads as if a dirty plate causes round lines or scraping. A dirty plate actually causes lines that look fine but won't stick.

Replacement (adds about 12 words):
> Automatic bed leveling helps, but it doesn't fix everything. If the lines look fine but won't stick, a common cause is a dirty plate. Fingerprints leave skin oil, and oil stops filament from sticking.

Sources: https://help.prusa3d.com/en/article/first-layer-calibration_112364 , https://wiki.bambulab.com/en/general/textured-PEI-plate-not-working-as-expected

### 3.3 Plate cleaning: "For most plates, that's dish soap and warm water once it's cooled, then dry it and hold it by the edges."
**SHOULD FIX (lost qualifiers).** The method is right: Bambu recommends warm water and regular dish soap, then drying, and says not to use acetone on textured PEI. But shortening it lost two things the Long had:
- "taking it off". As written, someone could wash the plate on the printer. The sink in the visual helps, but the words should say it too.
- "now and then". Without it, the line sounds like a wash before every print, which most makers don't ask for.

"Then dry it and hold it by the edges" also reads as if holding by the edges only matters after drying, when it matters every time you handle the plate.

Replacement (the Long's wording, about the same length plus 6 words):
> Check your plate maker's cleaning advice. For most plates, that means taking it off once it's cooled and washing it now and then with dish soap and warm water. Dry it right away, and hold it by the edges.

Sources: https://wiki.bambulab.com/en/filament-acc/acc/pei-plate-clean-guide , https://forum.bambulab.com/t/ipa-or-soap-to-clean-bambu-build-plates/16300

### 3.4 Opener and closer
"Want fewer failed prints? Watch the first layer, at least for your first week." and "stop the print. You lose a few minutes instead of a few hours." are fine as advice. No temperatures appear, so the Fahrenheit-first rule doesn't apply.

### Length check
With 3.2 and 3.3 applied, the Short goes from 158 words to about 176, which is still under 185.

---

## House rules sweep (all three)
No em dashes. US spelling. "Filament" throughout, with no "plastic". No child-safety lines. No selling assumptions. No like or subscribe asks (the closing line is only a pointer). No temperatures.

## Summary per Short

**Short 1, Where to find models (159 words):** All claims check out. "Huge library" for Printables is safe at about 1 million or more models. Thingiverse 2008 and MyMiniFactory are correct. STL and 3MF are correct. A Prusa owner can print MakerWorld models. OPTIONAL: say STL is "the most common model file", and the free-account note. No MUST or SHOULD FIX.

**Short 2, Why holes print small (164 words):** The 5 mm opener, cooling shrink, STL facets and 0.2 mm per side are all verified. One SHOULD FIX: put back the "if it's still tight, make the gap bigger and print again" step, so the test piece is a check and not a magic fix (goes to about 178 words). OPTIONAL: "or you have to force it" in the opener, and a 5.0 / 5.4 MM card.

**Short 3, Watch the first layer (158 words):** The too high and too low signs are verified. Two SHOULD FIX items: (1) the auto leveling line has to say "it doesn't fix everything" and that a dirty plate causes lines that won't stick, or it reads as if a dirty plate causes the too high or too low look; (2) the cleaning line should say take the plate off and wash it "now and then", and hold it by the edges in general (goes to about 176 words).

**Closing line "The full first-week guide is on the channel":** accurate for all three, as long as each Short goes live after the Long is public.
