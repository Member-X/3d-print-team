# Fact-check: jar-leak-test-short.md (Claude, 2026-12-03)

Script not edited. Header facts are treated as the record of what happened. Narration is about 188 words, which fits the 180-200 target. It says "filament" and "TPU" and never "plastic".

## Summary

| Grade | Line | Issue |
|---|---|---|
| MUST | NEXT | The outro asks only for a follow. Channel rule: every outro asks viewers to like, share AND subscribe. |
| SHOULD | NO GASKET | "soaked in about half an hour" is not what the record shows. The towel was checked once, at about 35 min, and was soaked by then. |
| SHOULD | WHY | The cause is stated as fact, but it is a likely reading of one test. Hedge it. |
| SHOULD | (other scripts) | Short 2 (jar-ridge-short.md) and the Long claim the ridge helps hard TPU seal, and the Long says to print gaskets on their own plate. This Short's real result contradicts both. Fix them before they go out. |
| OPTIONAL | NEXT | Make the sink tip say "for a few hours", so it pays off the one-minute twist. |
| OPTIONAL | THE GASKET | TPU and PETG often bond weakly. That gives a second possible leak path, under the ring. |

## Claim by claim

### 1. Thread clearance gives a spiral leak path: VERIFIED
"A thread needs a little gap to turn, and water can follow that gap round and round to the outside."
- This matches the Long (THE LEAK PATH) and Short 1 (THE GAP) almost word for word. Layerling's Lid tool uses a 0.2 mm per-side gap. Gasket guides say the gasket does the sealing and the thread only supplies the clamping force: https://www.jbc-tech.com/blog/posts/preventing-gasket-failure-part-2-durometer/
- "can follow" is the right strength of claim, because the no-gasket run does not show where the water actually came out. Keep it.

### 2. TPU for AMS is 68 on the Shore D scale: VERIFIED
- Bambu's TPU for AMS technical data sheet gives 68D: https://cdn.shopify.com/s/files/1/1339/4265/files/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf
- Bambu's store page says the same: https://eu.store.bambulab.com/en-fi/collections/pc-tpu/products/tpu-for-ams (bambulab.com/filament returns 403 to automated fetches).
- Bambu forum users also describe it as far stiffer than 95A: https://forum.bambulab.com/t/ams-tpu-shore-adjustment/229822
- This matches tpu-plate-safety ("It's rated sixty-eight on the Shore D scale ... ninety-five A is only about forty-five D"), the Long ("rated sixty eight on the Shore D scale") and Short 2. No contradiction.

### 3. "68D is hard for a gasket" / softer TPU seals better: VERIFIED in principle, overclaimed as the cause
- Principle: "A gasket must also conform and fill in all surface imperfections". Hard materials "may not be soft enough to compress and fill potential leak paths" (https://www.jbc-tech.com/blog/posts/preventing-gasket-failure-part-2-durometer/). Weak or low-load joints "require softer, more easily compressed gasket material that can be seated under a lower gasket compressive stress" (https://pumpsandsystems.com/back-basics-soft-gaskets). A hand-tightened printed cap is a low-load joint. Common elastomer gaskets and O-rings are around 70 Shore A (Parker O-Ring Handbook: https://www.parker.com/content/dam/Parker-com/Literature/O-Ring-Division-Literature/ORD-5700.pdf). 68D is far harder than that, so "hard for a gasket" is fair.
- Caveat: very soft gaskets can creep or extrude, so don't promise that softer TPU will work. The script doesn't. "Follow so you see if it holds" is good.
- Overclaim (SHOULD): "Hand tightening couldn't squash it, so it couldn't fill the tiny gaps." The missing mark supports this, but one test can't rule out other paths, such as under the ring (see 4) or an uneven rim. Replace with:
  > **"Hand tightening probably couldn't squash it enough to fill the tiny gaps."**
  or
  > **"My best guess: hand tightening couldn't squash it enough to fill the tiny gaps."**

### 4. TPU printed into PETG in one print: VERIFIED as fact (record: one print on the P3C). Worth noting the caveat (OPTIONAL)
- One retailer guide says TPU and PETG "barely form a bond at the contact surface" and recommends interlocking: https://www.3djake.com/info/guide/beam-interlocking-in-3d-printing-how-to-combine-tpu-petg-correctly. Studies show multi-material bond strength depends on print order, the interface pattern and infill: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12387702/, https://frontiersin.org/article/10.3389/fmech.2019.00037/full
- Why it matters here: with a gasket fitted, water can get past either between the ridge and the ring, or between the ring and the cap if the bond has gaps. The script blames only the first. The hedge in 3 covers this. For the softer-TPU follow-up, check that the ring is fully bonded or seated (try lifting its edge), so the next result is clean.
- No change needed in this Short beyond the hedge.

### 5. Overclaim / single test: mostly fine
- HOOK, ONE MINUTE and TWO AND A HALF HOURS all report what happened.
- WHY: hedge it as in 3.
- Title "Here's Why" is acceptable once the narration is hedged. The alt "The 1-Minute Test Lied" is fine.

## Line-by-line against the header record

| Line | Record | Verdict |
|---|---|---|
| "filled it with water, and turned it upside down on a paper towel" | fill + flip footage | VERIFIED |
| "With no gasket, the towel was soaked in about half an hour." | flipped 8:47 PM, lifted 9:22 PM (~35 min), soaked | **NEEDS FIX (SHOULD)**. The only check was at about 35 min, so we don't know how long it took to soak. Replace: **"With no gasket, I lifted it after thirty-five minutes, and the towel was soaked."** |
| "a gasket built right into it ... printed in the same job as the cap" | printed into the PETG cap in one print, P3C | VERIFIED |
| "After one minute upside down, the towel was dry." | 1-minute lift dry | VERIFIED |
| "After two and a half hours, it was soaked. The water got out along the thread again." | ~1:22 to ~3:58 PM = 2 h 36 min; soaked; water came out along the thread | VERIFIED |
| "thin ridge on its rim ... there wasn't even a mark" | ring showed no mark from the ridge | VERIFIED |
| "sixty-eight on the Shore D scale" | 68D | VERIFIED |

## Consistency with other channel scripts

1. **Short 2, watertight-jar/short2-ridge/jar-ridge-short.md (SHOULD, outside this Short).** Its title is "A Thin Ridge That Helps Hard TPU Seal" and it opens with "I added this thin ridge to help a hard TPU gasket seal." This Short reports: "When I checked the ring, there wasn't even a mark." If both go out as they are, the channel contradicts itself. Reframe Short 2 around the test result, or hold it.
2. **The Long, watertight-jar-long.md.** The SEALING RIDGE section says the doubled pressure "should help it press into a hard gasket". The close says "a thin ridge to help a hard TPU press in". This Short's test result contradicts both. The Long also says at 7:10: "Print the gaskets on their own plate, with Bambu's TPU for AMS profile". This Short's ring was printed into the cap in one print. The Long's blanks ([TEST-A], [NO-GASKET]) should use these results and explain the change of print method (SHOULD, outside this Short).
3. **Short 1, watertight-jar/short/jar-leak-path-short.md.** Its [TEST-A] blank now has to report a leak at 2.5 h. Its hook already allows for that ("A printed jar can leak upside down"). The ridge line, "added a thin ridge around the rim that presses into it", should become "meant to press into it", matching this Short.
4. **tpu-plate-safety.** "TPU for AMS ... sixty-eight on the Shore D scale" matches. No contradiction.
5. **plant-pot-drainage and the "Why 3D Prints Leak" Short.** These cover leaks through the walls (between lines, the seam, the floor corner) and say "Some leaks show up right away, and some take hours." That fits this Short's 1-minute-dry, 2.5-hour-soaked result. No contradiction. This Short doesn't rule out a wall leak, but the record says the water came out along the thread, so that is fine.
6. **The Long's fix suggestion.** It says "a softer ninety five A TPU, fed from an outside spool, should seal with less squeeze". That matches NEXT. Consistent.

## Channel rules and spoken English

- **MUST, outro.** "Follow so you see if it holds." Every outro asks viewers to like, share and subscribe. Replace:
  > **"Next, I'm trying a much softer TPU. Like, share and subscribe to see if it holds. And test any printed jar over the sink, for a few hours, before you trust it."**
  ("for a few hours" is the OPTIONAL change. It pays off the one-minute twist and matches the plant-pot Short's "LEAVE IT FILLED OVER THE SINK FOR A FEW HOURS".) That adds about 4 words, so the total stays near 192.
- No AI tells found. "Looked like a win." is short but natural before the turn. No "plastic", and no hot end mention.
- TTS: "sixty-eight", "Shore D" and "TPU" are fine. Write the times in words, as above.
