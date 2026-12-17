# Fact-check + review: watertight-jar Shorts 1-3 (Claude)

Checked 2026-12-01. Files reviewed, not edited:
- short/jar-leak-path-short.md (Short 1, leak path)
- short2-ridge/jar-ridge-short.md (Short 2, ridge)
- short3-twist-lock/jar-twist-lock-short.md (Short 3, twist-lock)

Checked against watertight-jar-long.md (v2) and its three reports (factcheck-openai.md, factcheck-claude.md, review-independent.md). Blanks like [TEST-A] were ignored, except where a line only holds up if the blank comes out a certain way. The Layerling bayonet facts were checked in the local source, C:\Users\steve\layerling\apps\web\src\lib\lidTool.ts.

## Summary

- **No factual errors.** Every number and claim in the three Shorts is backed by the Long, and none of the wording the earlier reports fixed has come back. I checked for "same squeeze every time", "all the force", "TPU prints slowly", the shop-jar pitch line and "fairly hard", and found none of them.
- **Length is fine.** Spoken words, blanks left out: Short 1 = 153, Short 2 = 155, Short 3 = 153. With about 25 words for the blanks, each comes to about 178 words, or roughly 50 s at 216 wpm. The headers still say "~190 words", which is out of date but harmless.
- **Main issues:**
  - Short 1's hook says water does get out. That only holds if the [NO-GASKET] run leaks.
  - Short 1's close says "free in your browser" right after "the full video", so it sounds like the video is the free thing.
  - Short 3 has two sentences over 25 words, and its ridge appears without being introduced.
  - The hooks in Shorts 1 and 2 take more than 2 seconds to reach the point.
- **Style checks all pass.** No em dashes, no "not X, it's Y", no "plastic" and no temperatures. Each close asks viewers to like, share and subscribe.

---

## Fact check, claim by claim

### Short 1 (leak path)

| # | Claim | Verdict | Notes / source |
|---|---|---|---|
| 1 | "You can screw a printed cap on as tight as you like, and a jar can still leak upside down. Here's where the water gets out." | **NEEDS FIX (depends on the test)** | "can still leak" is supported: the Long's hook says "Even with the cap on tight, there's a gap…". "Here's where the water gets out" says it actually happened, which needs [NO-GASKET] to show a leak. The screw-top jar used for that run also has the PETG ridge pressing on the cap. A narrow rib against a cap is a known way to seal a thread (Autodesk forum, from review-independent), so it might stay dry. Use "can" (replacement below). |
| 2 | Section view: the cap's thread sits in the groove with a gap all round, so it can turn | VERIFIED | The design uses Gap per side 0.2 (header). The wording is the same as the Long's THE LEAK PATH. |
| 3 | "That gap winds round and round the jar, a spiral path from the inside to the outside. Turn the jar over, and water can follow it." | VERIFIED | A thread on its own leaves a helical clearance. Screw closures seal with a liner, gasket or land seal, and the thread only clamps. Sources: https://tameson.com/pages/thread-design, https://oberk.com/packaging-crash-course/dispensing-closures-sealing-systems, https://racklify.com/encyclopedia/closure-compatibility-navigating-neck-finishes-and-thread-profiles/, https://forums.autodesk.com/t5/fusion-design-validate-document/water-tight-threads-not-working-correctly/m-p/11662111 |
| 4 | "These threads need room to turn freely, so tightening them isn't a reliable way to close that path." | VERIFIED | Matches the Long line for line ("seal" changed to "close"). |
| 5 | "the thread just holds the cap on, and a gasket does the sealing" | VERIFIED | Same sources as #3, and the Long. |
| 6 | Flat ring in TPU, "a flexible filament"; a thin ridge on the rim presses into it | VERIFIED | Long: THE GASKET, HARD TPU, SEALING RIDGE. |
| 7 | Close: "The full video builds the jar and a twist-lock version, free in your browser." | NEEDS FIX (wording) | The facts are true: the Long builds both jars, and Layerling is a free CAD program that runs in a browser. The way it's phrased, though, "free in your browser" reads as describing the video. |

### Short 2 (ridge)

| # | Claim | Verdict | Notes / source |
|---|---|---|---|
| 1 | Gasket printed in Bambu TPU for AMS, "rated sixty eight on the Shore D scale" | VERIFIED | Bambu's TPU for AMS technical data sheet V1.0 gives Shore hardness 68D: https://cdn.shopify.com/s/files/1/1339/4265/files/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf, https://bambulab.com/fr/filament/tpu-for-ams. Matches tpu-plate-safety.md. One forum thread notes that the 68D figure first spread through search results (https://forum.bambulab.com/t/bambu-tpu-for-ams-use-with-ams-lite-questions/146179), but the datasheet does state it. |
| 2 | "much harder than the common ninety five A TPU" | VERIFIED | 95A is the most common printing TPU (https://all3dp.com/2/tpu-filament-explained-and-compared/, https://www.flashforge.com/blogs/news/tpu-filament-guide). 95A is about 45D, so 68D is much stiffer (https://www.ellsworth.com/resources/conversion-tables/; the channel's tpu-plate-safety video says "ninety-five A is only about forty-five D"). |
| 3 | "Pressing a flat ring of it evenly across the whole rim takes a lot of force, and water finds any spot that's loose." | VERIFIED | Matches the Long's HARD TPU. Bambu forum users say it is much harder and stiffer than 95A HF. |
| 4 | Tube 69 across, 1 mm wall, 0.8 tall; stands 0.6 mm above the rim | VERIFIED (arithmetic) | The visual shows Elevation 74.8, and 74.8 + 0.8 = 75.6, which is 0.6 above the 75 mm rim. The ridge runs from radius 33.5 to 34.5, inside the rim's 33 to 35, so it sits on the rim. |
| 5 | "about half the area of the flat rim, so the same push from the cap gives roughly twice the pressure" | VERIFIED | Rim area = π/4 (70² − 66²) = 136π = 427.3 mm². Ridge area = π/4 (69² − 67²) = 68π = 213.6 mm². The ratio is 2.00. Against the part of the rim the gasket actually covers (69.8 across) it is 1.90, so "roughly" fits. Pressure = force / area (https://en.wikipedia.org/wiki/Pressure). Gasket beads use this principle (https://patents.google.com/patent/US5735529). Same wording as the Long, and avoids the "all the force" wording that factcheck-openai flagged. |
| 6 | Close: "whole jar, a twist-lock version, and the water test" | VERIFIED | Matches the Long's structure. |

### Short 3 (twist-lock)

| # | Claim | Verdict | Notes / source |
|---|---|---|---|
| 1 | "A twist-lock cap stops in the same place every time you close it." | VERIFIED | The Long says "it stops in the same place each time". Layerling has a stop at the end of each lug's turn (lidTool.ts, `bayonetPlan`). The wording keeps to position and does not claim the same squeeze, which follows factcheck-openai §5. |
| 2 | "Lugs stand out from the jar, and slots in the cap catch them." | VERIFIED | lidTool.ts line 34: "lugs standing out of the outside of its top". The lid video uses the same sentence ("the cap has slots that catch them"). |
| 3 | Three lugs, push and twist 40° to lock | VERIFIED | lidTool.ts `bayonetTurn(lugs) = Math.min(45, 120 / lugs)`, which gives 40° for 3 lugs. The default is `bayonetLugs: 3` (line 290). Tying the 40° to "three lugs" is more accurate than the Long's "on a jar this size", because the turn depends on the lug count, not the diameter. |
| 4 | "a small rib clicks past so it resists turning back" | VERIFIED | lidTool.ts line 36: "rib behind each lug makes it click". Default `bayonetDetent: 0.3`. "Resists" agrees with factcheck-openai: the detent resists turning back but doesn't make it impossible. |
| 5 | "With a gasket in the cap, it couldn't push down far enough to lock." | VERIFIED (arithmetic) | Without a pocket the overlap is 1.5 (gasket) + 0.6 (ridge) − 0.3 (play) = 1.8 mm of interference, so the cap can't reach the lock. |
| 6 | Pocket: cylinder 70.2, Hole, 1.5 mm into the inside of a 3 mm top | VERIFIED | Header: Cylinder 70.2 × 1.7 tall, Hole, elevation 1.5, which cuts from 1.5 to 3.2. That gives a pocket 1.5 deep with 1.5 of top left. The visual shows "Elevation 1.5" but not the 1.7 height (see SHOULD FIX). |
| 7 | Ridge overlaps the gasket by about 0.3 mm locked | VERIFIED (geometry) | 1.5 − 1.5 + 0.6 − 0.3 = 0.3 mm (factcheck-claude, factcheck-openai §11). This is geometric overlap, not measured squeeze. The narration says "overlaps", which is correct. The visual label should say "nominal", as in the Long. |
| 8 | Close: "compares it with a screw-top in a real water test" | VERIFIED | The Long tests both jars (THE TEST, WHICH ONE). |

---

## Review against the brief

| Check | Short 1 | Short 2 | Short 3 |
|---|---|---|---|
| Hook in about 2 s (about 7 words) | Weak. The payoff "leak upside down" comes after about 15 words | Weak. Opens on "My gasket filament is a hard TPU". The ridge, which is the point, arrives at about 3.5 s | OK |
| One strongest point | Spiral leak path. OK | Half the area gives twice the pressure. OK | Pocket so the cap can lock. OK |
| Close true of the Long | True, but awkward wording | True | True |
| Like + share + subscribe | Yes | Yes | Yes |
| Sentences under about 25 words | OK (max 22) | OK (max 23) | **Two over**: 26 (bayonet) and 28 (pocket) |
| AI tells (not-X-it's-Y, em dash, one-line closer, forced three) | None | Close lists three things (mild) | None |
| "filament" not "plastic" | OK | OK | OK |
| Temperatures F first | None in the narration | None | None |
| Spoken words (blanks excluded) | 153 | 155 | 153 |

## Consistency with earlier channel scripts

I grepped video-scripts for TPU, leak, watertight, gasket, bayonet and Shore. **There are no contradictions.**
- tpu-plate-safety.md: "It's rated sixty-eight on the Shore D scale… ninety-five A is only about forty-five D, so sixty-eight D is a lot stiffer than anything else here." Short 2 says "rated sixty eight on the Shore D scale, much harder than the common ninety five A TPU", which agrees.
- layerling-lids-long.md (BAYONET): "Lugs stand out from the jar, and the cap has slots that catch them. Push it down, and give it a short twist to lock it." Short 3 says "Lugs stand out from the jar, and slots in the cap catch them… push down and twist forty degrees", which agrees.
- plant-pot-drainage.md / leaks-short.md: their leak paths are about walls (between lines, seam, floor corner). The Shorts only talk about the thread path and don't contradict them. Short 1 doesn't say walls can't leak.
- 7-filaments-one-printer.md: "TPU is the rubbery one… You have to print it slowly". This is generic TPU, and the Shorts make no speed claim, so there's no clash. Short 2's "hard TPU" is consistent because it is named and rated 68D.

---

## Prioritized fixes

### Short 1 (leak path)

**MUST FIX**
1. The hook says the leak happened, which depends on the result. Replacing it also puts the point in the first 2 seconds:
   > "A printed jar can leak upside down, even with the cap on tight. Here's where the water can get out."

   If [NO-GASKET] did leak, "Here's where the water gets out." is fine, but keep the reordered first sentence anyway.

**SHOULD FIX**
2. Close: make it clear that the browser app is the free thing:
   > "The full video builds this jar and a twist-lock version in Layerling, a free CAD program that runs in your browser. Like, share and subscribe for more."

**OPTIONAL**
3. Header: "~190 words" should say "~153 words + blanks".

### Short 2 (ridge)

**MUST FIX**: none.

**SHOULD FIX**
1. The hook should lead with the ridge:
   > "I added this thin ridge to help a hard TPU gasket seal. It's one shape in Layerling."
2. VISUAL (no extra words): add a card, "MAKE THE LID FIRST, THEN ADD THE RIDGE". The Long's header says "Lid made BEFORE the ridge", and the Long's arithmetic depends on it. Someone following the Short could add the ridge first and get a lid sized to the wrong top.

**OPTIONAL**
3. Add the unit and the number viewers type:
   > "A Tube, sixty nine millimeters across, with a one millimeter wall, eight tenths of a millimeter tall. Lift it to seventy four point eight, so it stands six tenths of a millimeter above the rim, and group it with the jar."
4. Close without the list of three:
   > "The full video builds both jars and puts them through a water test. Like, share and subscribe for more."
5. Header: update the word count, as in Short 1.

### Short 3 (twist-lock)

**MUST FIX**: none.

**SHOULD FIX**
1. Split the 26-word bayonet sentence:
   > "With three lugs on this jar, you push down and twist forty degrees to lock. A small rib clicks past, so it resists turning back."
2. Split the 28-word pocket sentence:
   > "So I cut a pocket. It's a cylinder seventy point two millimeters across, switched to Hole. It goes one and a half millimeters into the inside of the three millimeter top."
3. The ridge appears without being introduced, and viewers may not have seen Short 2:
   > "The thin ridge I added to the jar's rim now overlaps the gasket by about three tenths of a millimeter when it's locked."
4. VISUAL: show "Cylinder 70.2 × 1.7" (the height is missing, and without it the Hole doesn't come out 1.5 deep). Change the label to "nominal overlap ~0.3 mm locked", as in the Long.

**OPTIONAL**
5. "slots in the cap" could be "L-shaped slots in the cap" to match the visual, since a straight slot doesn't catch anything by itself.
6. Header: update the word count, as in Short 1.

After the SHOULD FIX swaps, word counts change by about +4 for Short 1, about +1 for Short 2 and about +5 for Short 3. All three stay within 150-170 plus blanks.

## Sources
- Bambu TPU for AMS datasheet: https://cdn.shopify.com/s/files/1/1339/4265/files/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf
- Bambu TPU for AMS page: https://bambulab.com/fr/filament/tpu-for-ams
- Bambu forum on TPU for AMS hardness: https://forum.bambulab.com/t/bambu-tpu-for-ams-use-with-ams-lite-questions/146179
- 95A as the common TPU: https://all3dp.com/2/tpu-filament-explained-and-compared/, https://www.flashforge.com/blogs/news/tpu-filament-guide
- Shore A/D conversion: https://www.ellsworth.com/resources/conversion-tables/
- Pressure = force / area: https://en.wikipedia.org/wiki/Pressure
- Gasket beads: https://patents.google.com/patent/US5735529
- Thread sealing: https://tameson.com/pages/thread-design, https://oberk.com/packaging-crash-course/dispensing-closures-sealing-systems, https://racklify.com/encyclopedia/closure-compatibility-navigating-neck-finishes-and-thread-profiles/
- Printed watertight threads: https://forums.autodesk.com/t5/fusion-design-validate-document/water-tight-threads-not-working-correctly/m-p/11662111
- Layerling bayonet code: https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts (local copy C:\Users\steve\layerling\apps\web\src\lib\lidTool.ts: `bayonetTurn` = min(45, 120/lugs); defaults lugs 3, detent 0.3, axial gap 0.3)
