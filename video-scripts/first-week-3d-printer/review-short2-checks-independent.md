# Independent review: Short 2 "4 Things to Check Before You Print a Download"

Script: short2-checks/four-checks-before-you-print.md
Reviewed 2026-12-19 against the Long (first-week-3d-printer.md, lines 34-42) and Shorts 1 and 3.

## Verdict

Close to ready. No MUST FIX problems in the script itself. There are two SHOULD FIX items in the wording (the closer, and the 3 mm line), one SHOULD FIX in the visual (check 1 jumps between two different spice racks), and one SHOULD FIX for overlap that is in Short 1, not this Short.

## 1. Hook, structure, ending

- Hook: "Found a model you want to print?" is 7 words, about 2.1 s at 197 wpm. It's clear and it names the viewer. The promise (four things, less wasted filament) is done by about 5 s, and check one starts at about 6 s. Payoff comes early. PASS.
- One point: four checks before printing a download. It works without the Long. PASS.
- Numbers on screen: the title card says 4, the steps are numbered 1-4, and there's a 3 MM highlight. PASS. (OPTIONAL: add a "4 HOURS IN" label on check 4.)
- Ending on the hook's item: the visual ends on the checklist with all four ticked. That is exactly what the hook promised. PASS.

## 2. Spoken English / AI tells

No em dashes, no "Here's the thing", no "not X, it's Y", and no forced threes (the four items come from the content). The longest sentence is 22 words (check 3). US spelling is used throughout, and the script says "filament" with no "plastic". PASS on all of these.

### SHOULD FIX: the closer (line 12)
"Four quick checks, and your print is much more likely to work the first time."
Yes, this is a soft slop closer. It's a generic summary line that only exists to sound like an ending. It also overclaims a little: checking the license does nothing to help a print work. Replace it with a concrete recap that names the four items. This also makes the spoken ending land on the hook's item, at the same moment as the ticked checklist:

> Photos, comments, license, preview. Then hit print.

(8 words, replacing 15. The new total is 157 words, which is still in range.)

### SHOULD FIX: the 3 mm line is unclear (line 9)
"The designer added a three millimeter version" doesn't say what is 3 mm: the clip, the gap or the cord. A listener can't picture it. Replace with:

> The designer added a version for three millimeter cords, so now you know which one to grab.

Also confirm that the review and the designer's reply on Cable Clip Mount really say this (older Apple cords, a 3 mm version). The script states it as fact and the visual shows it on screen.

### OPTIONAL: "always look perfect" (line 8)
"always" overclaims a little, and the Long says "often renders". Possible change:

> The designer's pictures can be computer renders, and renders look perfect.

Fine to leave as is.

## 3. Asks / safety / selling

There's no like/share/subscribe ask, no child-safety line, and no selling assumption. The license line leaves out "commercial", unlike the Long, which is the right call. PASS.

## 4. Overlap

### SHOULD FIX (in Short 1, not here): Short 1 line 13 previews this Short
Short 1 (where-to-find-models.md, line 13) says: "Before you print, look for photos from people who actually printed it, and read the comments." That is checks one and two of this Short, almost word for word ("photos from people who actually printed it" appears in both). Viewers who see Short 1 and then Short 2 hear the same advice twice. That line is also off-topic for Short 1, which is about where to find models.

Fix: delete line 13 from Short 1 and leave Short 2 as it is. Short 1 goes from about 177 to about 161 words, which is still in the 150-185 range. Short 1's voiceover already exists (where-to-find-models-voiceover.txt/.srt), so it needs a re-voice or an audio cut. The line is a whole sentence on its own, so a clean audio cut plus a new .srt should be enough.

Short 3 (first layer) has no overlap.

### Earlier channel Shorts
I searched every Short script under video-scripts/*/short*/ for license, render(s), makes, slicer preview, layer slider and midair. No earlier Short makes the same point:
- layerling-sketch-extrude-revolve/short3-star: "Check the slicer preview first." That one is about vase mode, not floating parts or the layer slider. No conflict.
- nozzle-04-vs-08/short3-detail: "check thin walls and the slicer preview before you swap nozzles." Different context. No conflict.
- No earlier Short talks about licenses, renders vs real photos, or reading the comments.
The other hits were only in factcheck-*.md files, not in scripts. Check 4 repeats the Long's own line, which is expected for a cut-down Short.

## 5. Designer fairness (visual plan)

- RandyDandy (Cable Clip Mount): shown in a good light. The story is "a reviewer found a problem and the designer added a version". Keep the designer's reply highlighted as the payoff of that beat, and don't hold on the "too wide" review alone. Also crop or blur the reviewer's username and avatar. They are a private person, and the plan only mentions cropping the designer's account picture.
- Paolo Salvatore (Modular spice rack): there's a risk here. The line "can be computer renders, and those always look perfect" plays over his thumbnails, which can read as "this designer's pictures are misleading". SHOULD FIX in the visual line:
  > 1 REAL PHOTOS: Modular spice rack by Paolo Salvatore (MakerWorld): designer image labeled DESIGNER IMAGE, next to a good-looking printed photo from the same listing labeled PRINTED BY A MAKER.
  First check that his thumbnails really are renders. If they are real photos, use a different render example or drop the "render" label.
- saundebn (Custom Width Modular Spice Rack): neutral to positive. The problem is that check 1 jumps from Paolo's rack to a different rack. Viewers will think the photos belong to the first model. SHOULD FIX: either use the render and the review photos from one listing, or put the saundebn model's name and credit on screen as a clearly separate second example. Using one listing is better.
- Check 4 uses our own Layerling test part for the floating section. That's good, because no designer's model is shown failing.

## 6. Length

The narration is 164 words. At 197 wpm that's about 50 s. In range. With the closer replaced it's about 157 words. With the 3 mm fix added it's about 160 words. Both are in range.

## Exact replacements, summary

| Grade | Where | Replace with |
|---|---|---|
| SHOULD FIX | Short 2 line 12 | Photos, comments, license, preview. Then hit print. |
| SHOULD FIX | Short 2 line 9, 2nd sentence | The designer added a version for three millimeter cords, so now you know which one to grab. |
| SHOULD FIX | Short 2 visual, check 1 | Use the render and maker photos from one listing, labeled DESIGNER IMAGE / PRINTED BY A MAKER (confirm they are renders); credit the designer on screen |
| SHOULD FIX | Short 2 visual, check 2 | Also crop the reviewer's name and avatar; end the beat on the designer's 3 MM reply |
| SHOULD FIX | Short 1 line 13 | Delete it (re-cut the voiceover and .srt) |
| OPTIONAL | Short 2 line 8 | ...can be computer renders, and renders look perfect. |
| OPTIONAL | Short 2 visual, check 4 | Add a "4 HOURS IN" label |
