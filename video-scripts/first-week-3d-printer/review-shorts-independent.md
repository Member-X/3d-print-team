# Independent review: First Week Shorts (2026-12-19)

Reviewed:
- short/where-to-find-models.md (Short 1)
- short2-holes/why-holes-print-small.md (Short 2)
- short3-first-layer/watch-first-layer.md (Short 3)

Against: first-week-3d-printer.md (the Long), the Long's fact checks, and past scripts in video-scripts/*/*.md and */short*/*.md. No script files were edited.

## Checks that pass for all three

- No like, share or subscribe asks. No child-safety lines. No selling assumptions.
- No em dashes, no "Here's the thing", no "not X, it's Y" contrasts. US spelling throughout (millimeter, catalog). "Filament" is used, never "plastic".
- Length (narration only, counted at 197 wpm):

| Short | Words | Time |
|---|---|---|
| 1 Where to find models | 159 | about 48 s |
| 2 Why holes print small | 164 | about 50 s |
| 3 Watch the first layer | 158 | about 48 s |

All three are inside 150-185, so each has room for about 10-20 more words if a fix below adds a line.

- Facts match the Long and its fact checks: Thingiverse is now run by MyMiniFactory (factcheck-claude.md #3), Thangs has free and paid models, 0.2 mm per side, too high = round separate strands, too low = ridged or scraping.

## Consistency with past channel scripts

Clearance. The channel says 0.2 mm per side as the starting gap for sliding fits everywhere: layerling-bin-with-lid/short3-fit-test/layerling-fit-test-short.md ("Two tenths of a millimeter is a good start, but printers vary"), box-dividers-tutorial.md, stacking-box-tutorial.md, split-deep-dive.md. The only other number is 0.4 mm for print-in-place joints (print-in-place-hinges/*), and those scripts explain why it's different. No contradiction.

First layer. 7-print-fails/7-print-fails.md:81 says "Watch the first layer of every print". Short 3 says "at least for your first week", which matches the first-week Long. That's a narrower habit, not a contradiction. Too high / too low also agrees with 7-print-fails (elephant foot = nozzle too close).

Plate cleaning. This is one real mismatch (see Short 3, S3-2):
- alcohol-plate-cleaning/short/alcohol-cleaning-short.md:12: "A quick alcohol wipe is fine between prints ... Bambu's default for textured plates is warm water and dish soap."
- 7-print-fails/7-print-fails.md:71: "wash the plate with dish soap and water now and then"
- first-week-3d-printer.md:77 (the Long): "washing it now and then with dish soap and warm water"
- short3-first-layer/watch-first-layer.md:11: "For most plates, that's dish soap and warm water once it's cooled" (drops "now and then", so it sounds like a wash every print).

Model sites. No earlier Short covers where to find models. No contradictions. split-deep-dive credits MakerWorld models the same way the Long does.

### Earlier Shorts that make the same point

- Short 2 overlaps closely with seven-settings/short2-holes/seven-settings-holes-short.md (live as a Short): "Printed a hole for a bolt, and the bolt won't go in? ... A round hole is made of lots of short straight edges ... Add a little shrinking as the filament cools, and the hole can end up tight." Same hook and the same two causes. It also overlaps with layerling-bin-with-lid/short3-fit-test (0.2 mm per side, then print a test). See S2-1 for a different angle.
- Short 3 overlaps in part with bed-surfaces/short ("Wash the plate with dish soap and warm water, and hold it by the edges, because finger oil makes prints let go") and alcohol-plate-cleaning/short (the soap wash). The first-layer reading part (too high / good / too low) is new. 7-print-fails/short only says "always watch the first layer" in passing. Fix: shrink the cleaning part (S3-3).
- Short 1: no overlap.

---

## Short 1: Where to Find Models

Hook: "Just got a 3D printer? Here are four sites where you can find things to print." The promise is clear by about 2 s. It ends on all four site cards, which is the hook's item. It stands alone. The four-site list is what the hook promises, so the list is fine here.

### MUST FIX
None.

### SHOULD FIX

**S1-1. The hook needs a number on screen.** The [VISUAL] only names the cards. Add a title card in the first second:
> [VISUAL] add at the start: Title card: 4 SITES FOR FREE MODELS.

**S1-2. "photos from people who actually made it" is unclear.** "Made it" can sound like "designed it". The Long says "printed".
Replace:
> Before you print, look for photos from people who actually made it, and read the comments.

with:
> Before you print, look for photos from people who actually printed it, and read the comments.

**S1-3. The Printables line is filler.** "has a huge library of models" says nothing a viewer can use, and the MakerWorld line next to it has a real benefit. Give Printables one too, from the Long (line 23):
Replace:
> Printables is run by Prusa, and it has a huge library of models.

with:
> Printables is run by Prusa. You download the model and slice it for any printer.

(This also sets up the "you're not stuck with your printer's own site" line.)

### OPTIONAL

**O1-1. Make the MakerWorld line pay off for Bambu owners**, using the Long's line 22:
> MakerWorld is run by Bambu Lab. It's built into Bambu Studio and the Bambu Handy app, and many models come with a print profile ready to go.

**O1-2. The last content line ends a little flat.** You could end on the search tip and let the cards carry the close:
> Search with plain words, like cable clip or spice rack, and you'll find plenty of free models on all four.

---

## Short 2: Why Holes Print Small

Hook: "You drew a five millimeter hole for a five millimeter peg, and now the peg won't go in." This is strong. It's concrete, the 5 MM / 5 MM numbers are on screen, and it ends on the peg sliding in, which is the hook's item. The problem is that it repeats a live Short (see overlap above). It also has a logic gap.

### MUST FIX

**S2-1. Same angle as the live seven-settings holes Short. Change the angle to the design-side gap.** The 5-into-5 hook already has a better reason that no earlier Short gives: even a perfect printer couldn't fit those parts, because there's zero room. Lead with that. Keep shrinkage and straight edges as one short "and printing makes it worse" line. That makes this Short about *drawing the gap*, while the old one is about *a slicer setting*.
Replace lines 8-9:
> There are a few reasons. As each line of filament cools, it shrinks a little and pulls inward, and around a hole the only place it can go is into the hole.
> And a round hole in an STL file is really made of lots of short straight edges, so it's a touch smaller than the circle you drew.

with:
> Even a perfect printer couldn't fit those, because there's no room at all. And printing makes it tighter. Filament shrinks a little as it cools, and a round hole in an STL is really lots of short straight edges, so it comes out a touch small.

(This also fixes "a few reasons" when the script lists two, and it splits two 27-word sentences.)
Visual: change "Cross-section: cooling lines pulling inward, then the circle as straight edges" to "5 MM peg in a 5 MM hole: label ZERO ROOM. Then a quick inset: cooling lines pull inward, circle as straight edges." Keep the inset short so it doesn't look like the seven-settings Short.

**S2-2. Logic gap between the test piece and "Then the peg slides right in."** The script tells viewers to print a test piece but never says what to do with it. Then the peg simply fits. Replace lines 11-12:
> So before you print the whole part, print a small test piece of just the part that has to fit, in the same filament and the same way up.
> Then the peg slides right in.

with:
> So before the whole part, print a small test of just the hole, in the same filament and the same way up. If it's still tight, add a little more gap and try again. Then the peg slides right in.

(This splits the 29-word sentence and keeps the ending shot on the hook's item. "Then the peg slides right in" now follows from a step, so it isn't a stand-alone dramatic closer.)

### SHOULD FIX

**S2-3. Say the total so the on-screen number is easy to use.** Beginners will draw a 5.2 mm hole for "0.2". Add one clause:
Replace:
> About two tenths of a millimeter on each side is a common place to start, but every printer is a bit different.

with:
> About two tenths of a millimeter on each side is a common place to start, so a five millimeter peg gets a five point four millimeter hole. Every printer is a bit different.

Visual: add a label 5.4 MM HOLE under 0.2 MM EACH SIDE.

### OPTIONAL

**O2-1.** The hook's second line, "Almost every beginner runs into this.", is fine. "Almost everyone's first fit does this." is a little more spoken.

Word count after S2-1, S2-2 and S2-3 is about 175, still inside the range.

---

## Short 3: Watch the First Layer

Hook: "Want fewer failed prints? Watch the first layer, at least for your first week." The payoff is in the first line. "Want fewer failed prints?" is generic, though, and won't stop a scroll on its own. It ends on the GOOD first-layer close-up, which is the hook's item. It stands alone. The cleaning part pulls it toward a second point that two earlier Shorts already cover.

### MUST FIX

**S3-1. "a common cause" has nothing to point at.** "Automatic bed leveling helps, but a common cause is a dirty plate." A cause of what? The line before is about too high and too low, so it reads as if a dirty plate causes a nozzle-height problem. Name what it causes (see the replacement in S3-3).

### SHOULD FIX

**S3-2. Put back "now and then" to match the channel.** As written, it sounds like a soap wash every print. That conflicts with alcohol-plate-cleaning/short ("A quick alcohol wipe is fine between prints") and the Long's "now and then". "dish soap and warm water once it's cooled" also reads as if the water has cooled.

**S3-3. Shrink the cleaning part to one point so the Short stays about reading the first layer** (bed-surfaces/short and alcohol-plate-cleaning/short already teach the wash). Replace line 11:
> Automatic bed leveling helps, but a common cause is a dirty plate. Fingerprints leave skin oil, and oil stops filament from sticking. Check your plate maker's cleaning advice. For most plates, that's dish soap and warm water once it's cooled, then dry it and hold it by the edges.

with:
> And if the lines look fine but won't stick, it's often a dirty plate. Fingerprints leave skin oil, and oil stops filament from sticking. So hold the plate by the edges, and wash it now and then, following your plate maker's advice.

Visual stays: fingerprint on a plate, then the plate held by the edges at a sink.

**S3-4. A sharper hook that sets up the three close-ups.** Something stronger than "Want fewer failed prints?":
Replace line 7:
> Want fewer failed prints? Watch the first layer, at least for your first week.

with:
> Your first layer tells you if a print is going to fail. Here's how to read it, and in your first week, watch every one.

Visual: open on the three close-ups with a title card 3 FIRST LAYERS: TOO HIGH · GOOD · TOO LOW. This also adds the number on screen the Short is missing now.

### OPTIONAL

**O3-1.** "You lose a few minutes instead of a few hours." is a tidy closer. It's fine because it's a real, practical payoff. If you want a number on screen, put a MINUTES vs HOURS card over it, then cut back to the GOOD layer for the last shot.

Word count after S3-3 and S3-4 is about 155-160.

---

## Summary per Short

- **Short 1, Where to find models:** Ready, with small fixes. The hook is clear and it ends on the four cards. Add a "4 SITES" title card, change "made it" to "printed it", and give Printables a useful line in place of "huge library". No overlap with earlier Shorts.
- **Short 2, Why holes print small:** Two MUST FIX. Its causes and hook repeat the live seven-settings holes Short, so re-angle it around "5 into 5 has zero room, so draw the gap" (S2-1). It also skips the step between the test piece and the peg fitting (S2-2). Adding "a 5.4 mm hole" makes the number usable.
- **Short 3, Watch the first layer:** One MUST FIX. "a common cause" has nothing to point at. Cut the cleaning part to one line with "now and then" put back, to match the alcohol and bed-surfaces Shorts and the Long. Use a sharper hook with a "3 FIRST LAYERS" card. The too-high / good / too-low reading is new for the channel's Shorts, so keep it as the core.
