# Fact check: Short 2 "4 Things to Check Before You Print a Download" + Long edit (holes chapter removed)

Checked 2026-12-19 by Claude. No script files were edited.

Files:
- Short: video-scripts/first-week-3d-printer/short2-checks/four-checks-before-you-print.md (164 narration words)
- Long: video-scripts/first-week-3d-printer/first-week-3d-printer.md (working copy vs HEAD a25b9ac)

Source note: MakerWorld returns HTTP 403 to automated fetches (confirmed again for makerworld.com/en/models/497349). Model-page facts come from the user's browser notes plus search-engine snippets of the same page. Where neither confirms a detail, it is marked UNVERIFIABLE.

## Verdict

No MUST FIX in the Short. It is accurate, follows the house rules (no em dashes, US spelling, "filament", no like/subscribe ask, no selling assumption, no child-safety lines) and runs about 45 to 50 s.
The Long edit reads cleanly and nothing in the narration still points at the removed chapter. The voiceover files and chapter times are now stale (SHOULD FIX, below).

---

## Part 1: the Short, claim by claim

### Hook: "Check these four things first, and you'll waste a lot less filament."
OK. This is advice, not a measurable claim, and it matches the Long's PICK A GOOD DOWNLOAD chapter.

### 1. Real photos
> "The designer's pictures can be computer renders, and those always look perfect. Look for photos from people who actually printed it. On MakerWorld, you'll find them in the reviews."

- **"can be computer renders"**: TRUE. Many listings on MakerWorld, Printables and Thingiverse use rendered images, and "can be" is suitably hedged. The Long says "are often renders". The two lines agree.
- **"those always look perfect"**: Slightly absolute, but the Long uses the same wording ("computer images that always look perfect"), so the two stay consistent. A render shows the CAD shape with no layer lines, stringing or warping, so the point stands. OPTIONAL softening is listed below.
- **"On MakerWorld, you'll find them in the reviews"**: TRUE in substance. On the model page, MakerWorld's user-photo area is the section headed **"Comment & Rating"**. Users post comments with photos there, and print-profile ratings (made after printing) can carry photos and a write-up. MakerWorld's own community guidance describes a good rating post as one with a rating, a description after printing, and real photos of the printed model. MakerWorld has no separate "Makes" tab like Printables or Thingiverse, so "reviews" is a fair plain-English word for it. Sources: forum.bambulab.com/t/cannot-post-comments-and-pictures-of-a-model-with-ratings-on-website/95762; forum.bambulab.com/t/request-makerworld-consolidate-rating-comment-like/248397; makerworld.com/en/community/post/283758 (search snippet).
- **Visual**: "Modular spice rack by Paolo Salvatore, render thumbnails vs real photo" and "Custom Width Modular Spice Rack by saundebn" review photos are UNVERIFIABLE from here (MakerWorld blocks fetches). Confirm in the browser that the Paolo Salvatore thumbnails really are renders before labeling them RENDER on screen. If any is a real photo, don't label it a render.

### 2. The comments
> "On this cable clip, someone said the clip was too wide for older Apple cords. The designer added a three millimeter version, so now you know which one to grab."

- **The review**: User notes (2024-06-21, on the "5mm Diameter Cable Clip" profile): "print quality was good but the print is to wide to hold older apple cords". A search snippet of makerworld.com/models/497349 independently confirms that a commenter said the 5 mm version was too wide for their cable, that the uploader replied they had added a print profile for a 3 mm cable, and that the page lists a "3mm Diameter Cable Clip" profile (rated 4.8 from 26 ratings at snippet time). The designer name "RandyDandy" did not appear in the snippet, so it relies on the user's browser check. That is fine, but get the exact spelling and capitalization from the page for the on-screen credit.
- **Paraphrase faithful?** YES. "too wide for older Apple cords" matches "to wide to hold older apple cords". The script drops "print quality was good", which is fine because the point is fit. "Someone said" correctly attributes it as one person's report.
- **Naming Apple**: OK. It names the product a third party mentioned, accurately and without a logo, which is ordinary descriptive use. Keep the Apple logo and any Apple product imagery off screen. Showing the review text as written is fine.
- **"added a three millimeter version"**: TRUE. The reply was "I added a new print profile for a 3mm diameter cable", and "version" is a fair plain word for a print profile. Small ambiguity: "three millimeter version" could be heard as a 3 mm clip, when it is really a clip for 3 mm cables. OPTIONAL fix below.
- **"so now you know which one to grab"**: Fine as a light conclusion.
- **No overlap problem with the Long**: the Long's comments line is generic ("too tight", "needs supports"), so this concrete example adds something new.

### 3. The license
> "It tells you what you're allowed to do with the file, like whether you can share it, or share a changed version."

- **Fair as a general description?** YES. Every common model license (Creative Commons variants, MakerWorld SDFL, Printables and Thingiverse options) sets out at least whether you may redistribute the file and whether you may make and share derivatives. "Like" signals these are examples, not a full list.
- **MakerWorld Standard Digital File License (SDFL)**, as quoted from the MakerWorld license text on the Bambu forum: "You shall not share, sub-license, sell, rent, host, transfer, or distribute in any way the digital or 3D printed versions of this object, nor any other derivative work of this object in its digital or physical format (including - but not limited to - remixes of this object, and hosting on other digital platforms). The objects may not be used without permission in any way whatsoever in which you charge money, or collect fees." So under the SDFL the answer to both of the Short's examples is no: no sharing the file and no sharing a remix. A related "SDFL Community Use" (SDFL-C) option allows remixes as long as they are published only on MakerWorld under the same license. Source: forum.bambulab.com/t/understanding-makerworlds-standard-digital-file-license/257609; forum.bambulab.com/t/standard-digital-file-license-community-use-sdfl-c-question/262842.
- **Personal use**: The SDFL text quoted above contains no explicit "personal use" grant. It is a list of restrictions, and printing for yourself is the implied allowed use. All3DP describes it as personal-use only. Whether gifting a print counts as distribution is disputed on the forum, with a relayed Bambu support reply saying gifting is OK. The Short makes no claim about personal use or gifts, so nothing here needs changing. Don't add one.
- **Omitting "commercial"**: Correct for this Short under the "don't assume viewers sell" rule. The Long's "or use it for anything commercial" is general and fine.
- **Visual "the license box"**: The Cable Clip Mount page shows Standard Digital File License (user note). Fine to show it.

### 4. Slicer preview
> "Slice it and drag the layer slider up slowly. If part of the model would start printing in midair, you'll see it here instead of four hours in."

- **TRUE for all three slicers.** Bambu Studio, OrcaSlicer and PrusaSlicer all have a Preview tab with a vertical layer slider that shows the toolpaths layer by layer. A section with nothing under it shows up as lines appearing over empty space. Bambu Studio also warns after slicing ("floating regions" / "floating cantilever"), which backs up the point, although that warning sometimes fires when it shouldn't (BambuStudio GitHub issue #4997, "Slicer reports floating regions inappropriately"). Forum advice also says to check the sliced preview layer by layer to see whether it is trying to print in the air. Source: forum.bambulab.com/t/help-with-mid-air-overhang/231438; forum.bambulab.com/t/help-diagnose-floating-cantilever-warning/133698.
- **Caveat (no script change needed)**: if supports are turned on, the preview shows supports under the floating part instead of a bare island. For the demo, make sure supports are OFF so the floating section is visible, which matches the visual note "floating section highlighted".
- **"four hours in"**: This is an example figure, also used in the Long. Fine.
- **Consistency with earlier videos**: tree-vs-normal-supports says short bridges "can often print in mid-air" because they are anchored at both ends. That does not contradict this Short, which is about a part that *starts* in midair with nothing under it. It's fine as worded.

### Close: "Four quick checks, and your print is much more likely to work the first time."
Mild overclaim, not wrong. These checks catch bad models and orientation problems. They don't catch first-layer, plate or wet-filament failures, which the Long says cause most fails. "More likely" holds. "Much more likely" has no source behind it. OPTIONAL softening below.

### Format / rules
- No em dashes, US spelling, "filament" used, no like/subscribe ask, no selling or child-safety lines. PASS.
- 164 words. At the 216 wpm Ryan actually ran on the Long (2077 words in 9:37) that is about 45 s, and at 197 wpm about 50 s. Fine.
- Ends with "The full first-week guide is on the channel", and the visual ends on the four-item checklist, which is the hook's item. PASS (channel review rule).

---

## Part 2: the Long edit

### The two new lines (YOUR FIRST DESIGN)
> "...It only takes a few minutes and a little filament, and you'll know it fits before you spend hours on the full print."
> "Once you start printing, there's one habit that saves a lot of failed prints, and it only takes a minute."

- Both read naturally out loud, and the bridge leads straight into "Watch the first layer of every print". The handoff works.
- "you'll know it fits" assumes the test passes. The real point is that you find out either way. OPTIONAL fix below.
- "one habit ... only takes a minute" followed by WHICH WAY UP's "The next habit is..." still flows: one habit, then the next. Choosing orientation actually happens before you print, but "next habit" doesn't claim an order, so it's fine.

### Leftover references to the removed chapter
I searched the whole Long for hole, fit, gap, peg, shrink, tolerance, 0.2 and "fit test":
- Line 36 "if the parts fit too tight": generic comment advice. OK.
- Line 48 "screw holes": a Layerling feature list. OK.
- Line 57 "a digital pair is better when a part has to fit": OK.
- Line 59 "add a hole, cut a slot": OK.
- Line 61 test piece "part that has to fit": OK, and now does the job the removed chapter used to set up.
- Line 69 "no gaps between them": first-layer lines. OK.
- Line 102 end card: "fit test" link already removed. OK.
- Visual line 63 "thin test slice next to the full part": OK.
**Nothing in the narration or visuals still depends on the removed chapter.**

### Other things the removal affects
- **SHOULD FIX: voiceover files are stale.** first-week-3d-printer-voiceover.srt/.txt/.wav still contain the holes chapter ("Holes come out smaller than you drew them" at 05:49, "There's one more habit coming up" at 06:23), and the test-piece line still ends at "a little filament". Re-voice before building the video.
- **Length after the cut**: the old script was 2077 words and ran 9:37. The cut removes about 43 s (srt 05:45 to 06:28) and adds about 10 s, so the new voiceover should be about **9:00 to 9:05**, still above the 8:10 mid-roll minimum. Confirm on the new wav.
- **SHOULD FIX: chapter times.** The heading times and the CHAPTER LIST are estimates and were already off before the cut. In the old srt, Pick a free design tool started at 3:19, not 3:30, and Watch the first layer at 6:28, not 6:55. After the cut, expect roughly: Watch the first layer about 5:55, Which way up about 6:45, Keep it running about 7:24, Download or design about 8:26. Replacement: after re-voicing, take each chapter time from the new .srt (first cue of each chapter) and use those for both the headings and the YouTube description chapters.
- **SHOULD FIX (process): short2-holes folder.** "why-holes-print-small" is already voiced, but its topic is no longer in the Long. If short2-checks replaces it as Short 2, don't release short2-holes as one of this Long's three Shorts. Its "full guide on the channel" ending would point viewers at a video that no longer covers holes. Park it, or move it to a fit-test or Layerling video.

---

## Part 3: earlier channel scripts (grep for license, renders, makes, slicer preview, layer slider, midair, real photos, people who printed)

- **Same point already made, in this video's own Short 1** (short/where-to-find-models.md): "Before you print, look for photos from people who actually printed it, and read the comments." That is the same wording as checks 1 and 2 of this Short. It's not a contradiction, but a viewer who watches both Shorts hears the line twice. OPTIONAL fix below. Short 1 is already voiced, so change it only if it is being rebuilt anyway.
- **"slicer preview"** appears as a quick reminder in layerling-mold-and-die, sketch-twisted-star Short, seven-settings, nozzle-04-vs-08 (Long + Short 3), name-ornament and cookie-cutter-tree. None of them explains the layer-slider midair check, so this Short doesn't repeat an earlier Short and doesn't contradict one.
- **"license"**: only in split-deep-dive's planning note (MakerWorld credits "Standard Digital File License"). There's no earlier narration about licenses and no contradiction.
- **"renders"**: no earlier narration.
- **"mid-air"**: tree-vs-normal-supports (bridges can print in mid-air when anchored at both ends). Consistent, as noted above.
- **"makes"** (as in user prints): only in this Long (lines 35, 94). The Short avoids the word, which is right for MakerWorld, where the section is "Comment & Rating", not "Makes".

---

## Fixes, graded

### MUST FIX
None.

### SHOULD FIX
1. **Re-voice the Long** (the voiceover .srt/.txt/.wav still contain the removed chapter), then check the new length is at least 8:10 (expected about 9:00).
2. **Chapter times**: replace the heading times and the CHAPTER LIST with times read from the new .srt. They were already off before the cut, and Watch the first layer will now start around 5:55, not 6:55.
3. **Visual check, Short check 1**: confirm in the browser that the Paolo Salvatore spice-rack thumbnails are renders before labeling them as renders on screen, and get the exact "RandyDandy" spelling from the cable clip page for the credit.
4. **Don't release short2-holes** as one of this Long's Shorts (its topic is no longer in the Long).

### OPTIONAL
1. Short, check 2, to avoid hearing "three millimeter version" as a 3 mm clip:
   - Current: "The designer added a three millimeter version, so now you know which one to grab."
   - Replace: "The designer added a version for three millimeter cables, so now you know which one to grab."
2. Short, closing line, to soften the unsourced "much":
   - Current: "Four quick checks, and your print is much more likely to work the first time."
   - Replace: "Four quick checks, and your print is a lot more likely to work the first time." (or "...more likely to work the first time.")
3. Long, line 61, so the line covers a failed test too:
   - Current: "...and you'll know it fits before you spend hours on the full print."
   - Replace: "...and you'll know if it fits before you spend hours on the full print."
4. Short, check 1, if you want it less absolute (then change the Long's line 35 the same way to keep them matching):
   - Current: "The designer's pictures can be computer renders, and those always look perfect."
   - Replace: "The designer's pictures can be computer renders, and those look perfect every time." (same claim, but sounds less like a hard rule), or "...and those can look better than any real print."
5. Short 1 overlap (only if Short 1 is being rebuilt):
   - Current (where-to-find-models.md): "Before you print, look for photos from people who actually printed it, and read the comments."
   - Replace: "Before you print, check a few things first. There's a quick checklist in the full guide."  Or keep it as it is and accept the repeat.

## Sources
- Bambu forum, SDFL text quoted: https://forum.bambulab.com/t/understanding-makerworlds-standard-digital-file-license/257609
- SDFL Community Use: https://forum.bambulab.com/t/standard-digital-file-license-community-use-sdfl-c-question/262842
- All3DP legal guide (personal-use reading): https://all3dp.com/1/things-to-3d-print-and-sell-a-legal-guide/
- Cable Clip Mount (search snippet; direct fetch 403): https://makerworld.com/models/497349
- MakerWorld "Comment & Rating" with photos: https://forum.bambulab.com/t/cannot-post-comments-and-pictures-of-a-model-with-ratings-on-website/95762 , https://forum.bambulab.com/t/request-makerworld-consolidate-rating-comment-like/248397 , https://makerworld.com/en/community/post/283758
- Bambu Studio floating-region warnings and preview checks: https://forum.bambulab.com/t/help-with-mid-air-overhang/231438 , https://forum.bambulab.com/t/help-diagnose-floating-cantilever-warning/133698 , https://forum.bambulab.com/t/bug-with-floating-regions-cantilever/183768
- Old Long voiceover timings: video-scripts/first-week-3d-printer/first-week-3d-printer-voiceover.srt

## Summary
The Short is accurate and follows the rules, with no MUST FIX. The review paraphrase and the Apple mention are faithful and fine. "Reviews" is a fair word for MakerWorld's Comment & Rating section. The license line describes licenses fairly; under MakerWorld's SDFL both of its examples (share the file, share a remix) are not allowed. The slicer-preview check holds in Bambu Studio, PrusaSlicer and OrcaSlicer. The Long's new bridge lines read well, and nothing still refers to holes, gaps or fit tests. But the voiceover and chapter times are stale (re-voice, expect about 9:00), and short2-holes should not ship with this Long. The optional edits are small wording changes.
