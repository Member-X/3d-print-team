# Fact-check v3: changed lines only (real print results), 2026-12-01

Scope: Long "THE REAL TIMES", "WHERE THE DETAIL WENT", "IS IT STILL A GOOD STAND?"; Short 1 "THE REAL TIMES"; Short 3 "THE PRINTS". Plus consistency with the rest of the Long, AI tells, chapter flow and length. No files edited.

Ground truth checked against the job-history screenshots themselves:
- Footage/v2/0.4-history-...145807.png: truss-phone-stand, 12/01 12:33 - 14:36, PLA 50.19 g. = 123 min.
- Footage/v2/0.8-history-...123444.png: truss-phone-stand, 12/01 11:03 - 12:09, PLA 70.61 g. = 66 min.
- Footage/Screenshot 2026-11-30 154908.png (wave 0.4): 11/30 10:48 - 13:06, PLA 67.55 g. = **138 min (2h18m)**, not 2h12m31s.

---

## 1. Real times

| Claim | Check | Verdict |
|---|---|---|
| 0.4 took 2h03m | 12:33 to 14:36 = 123 min | VERIFIED |
| 0.8 took 1h06m | 11:03 to 12:09 = 66 min | VERIFIED |
| Six over on the 0.4 | 123 - 117 (1h57m slicer total) = 6 | VERIFIED |
| Three over on the 0.8 | 66 - 63 (1h03m slicer total) = 3 | VERIFIED |
| Real saving 57 min | 123 - 66 = 57 | VERIFIED |
| "a bit under half" | 57 / 123 = 46.3% (slicer was 54/117 = 46.2%) | VERIFIED, fair wording |
| Grams match | 50.19 g / 70.61 g on the history cards = slicer figures | VERIFIED |

Caveat (no fix needed): job history shows whole minutes, so each time is +/- 1 min. Both clock spans include prep and end-of-print steps, and the slicer totals include prep, so "ran a few minutes over" is a fair wall-clock comparison.

### NEEDS FIX: the wave "for the record" line uses a different measurement
Long, THE REAL TIMES: "For the record, the wave stand with the 0.4 printed in two hours and twelve and a half minutes, within a minute of its estimate."

The truss times are clock spans from job history. The wave's job history clock span is 10:48 to 13:06 = **2h18m**, which is 5 minutes over its 2h13m estimate. The 2h12m31s figure comes from somewhere else (header says "incl. end steps", but the clock span is longer than that). Mixing the two methods makes the wave look spot on while the truss "ran over", which isn't a like-for-like comparison. On the same basis as the truss, the wave behaved the same way as the truss prints, which actually supports the point.

Replacement (same basis as the truss):
> For the record, the wave stand with the 0.4 took two hours and eighteen minutes, five minutes over its estimate.

Visual line: change "Small card: wave 0.4 measured 2:12:31" to "Small card: wave 0.4 measured 2:18 (job history 10:48-13:06)".
Header line 6: change "Real 0.4 print time 2h12m31s (job history 10:48-13:06 incl. end steps...)" to "Real 0.4 time 2h18m (job history 10:48-13:06), 5 min over the 2h13m estimate." If the boss knows 2h12m31s is a separate print-only timer from the printer screen, keep it but say so and don't compare it with the truss clock spans.

### Consistency with the rest of the Long
- HOOK "about forty five percent on both, roughly an hour each": slicer claim, labelled as slicer. OK.
- WHAT THE SLICER SAID (45%/46%, "close to twice as fast"): 125/66 = 1.89x, 110/56.4 = 1.95x. OK, unchanged.
- WHERE THE TIME GOES "the total lands near half" / "expect something nearer half": matches 46% real. OK.
- WHEN TO USE EACH "plan on saving a bit under half the time": matches real 46%. VERIFIED.
- OUTRO "the slicer said the 0.8 would save about forty five percent on both": true, but the outro never mentions that the real print confirmed it, which is the strongest point of the video. Suggest (adds ~3 s, length only goes up):
  > So two very different stands, and the slicer said the 0.8 would save about forty five percent on both. When I printed the truss, the real saving came out the same, just under half.
- No line anywhere in the Long or the Shorts contradicts the real numbers.

### Short 1
- "The 0.4 took two hours and three minutes. The 0.8 took an hour and six minutes." VERIFIED.
- Consistent with "Both about forty five percent less. So, a bit under half." (real is 46%). OK.
- Optional: the section gives two times but no saving, so viewers have to do the sum. If length allows, add "Fifty seven minutes saved, still a bit under half." BUT see the length note below; Short 1 is probably already over 60 s, so I'd only add this if something else is trimmed.

---

## 2. Detail observations

### Long, WHERE THE DETAIL WENT: NEEDS FIX (wording, one location mismatch)
- Grooves: "all six grooves are clean, square slots" / "all six are still there, but the narrowest one is barely more than a line, and every groove has rough edges." Six grooves matches the ladder (0.4/0.6/0.8/1.0/1.2/1.6 mm). A 0.4 mm groove with 0.8 mm lines closing to roughly a line is physically plausible. Doesn't overclaim. OK-WORDING.
- Does not contradict Print check: setup says the 0.8 flags "the lettering and the edges of the narrowest grooves". The prints show softer lettering and a nearly closed narrowest groove, so the check pointed at the right places. Rough edges on all grooves goes beyond the flags, but Print check flags thin walls, not surface roughness, so it's not a contradiction. OK.
- **Location mismatch:** "The 0.4 and 0.8 lettering on the seats" vs STAND TWO: "The lip has a raised '0.4' on one half and '0.8' on the other". Pick one; use "lip" to match the setup. Also "The 0.4 and 0.8 lettering ... is sharper on the 0.4 too" is hard to follow when spoken (three nozzle numbers in one sentence).
- "The 0.8 print still came out clean" sits awkwardly right after "every groove has rough edges".
- "neither one strung between its bars": good callback to the wave stringing. OK.
- Layer lines "twice as tall": 0.40 vs 0.20 mm layer height. VERIFIED.

Replacement paragraph 1:
> Here's what the big nozzle gave up on the truss. On the 0.4 stand, all six grooves are clean, square slots. On the 0.8, all six are still there, but the narrowest one is barely more than a line, and every groove has rough edges. The raised lettering on the lip is sharper on the 0.4 too. Overall the 0.8 print is still tidy, just a little softer, and neither one strung between its bars.

Visual line: it lists "edges and arch points" but the narration is about grooves. Change to: "Macro close-ups of both TRUSS prints only: the groove ladders side by side, the "0.4" / "0.8" lettering on the lip, layer steps on a leaning rail."

### Short 3, THE PRINTS: OK-WORDING
"On the 0.4, all six grooves are clean, square slots. On the 0.8, they're all still there, but the narrowest is barely a line and the edges are rough. Its lettering is softer too, but it still holds a phone fine." Consistent with the Long and with THE WARNING section. "Its" clearly means the 0.8. No overclaim. Twice the layer height: VERIFIED. No change needed.

---

## 3. IS IT STILL A GOOD STAND? NEEDS FIX (one word)
- "The phone sits upright in both": the script spends a whole section explaining that the rails lean back 22 degrees. "Upright" reads as "vertical" and contradicts that. Use "securely" or "steady".
- "the cable runs out through the arch at the back": matches CHECKING THE PHONE AND CABLE ("cut a small arch into each low cross bar, so the cable can run straight out the back"). OK. This also pays off the earlier promise "The real phone still gets a fit test at the end." Good.
- "In the hand, they both feel good." Vague but honest, creator's own judgement. Slightly stronger and more specific: "they both feel solid".
- "perfectly serviceable": creator's call, not an overclaim for a phone stand. OK.
- The CNC Kitchen/strength sentence is unchanged and was checked before.

Replacement:
> To be fair to the big nozzle, it still does the job. The phone sits securely in both, and the cable runs out through the arch at the back. In the hand, they both feel solid. The 0.8 doesn't have the crisp detail, but for a phone stand it's perfectly serviceable.

(rest of the paragraph unchanged)

---

## 4. AI tells / spoken English in the changed lines
- No em dashes in any narration. ("−45%" appears in VISUAL lines only, which is fine.)
- No "not X but Y" constructions. "The 0.8 doesn't have the crisp detail, but ... it's perfectly serviceable" is an ordinary concession and reads naturally.
- No triads, staged openers or one-line closers in the changed lines.
- "six on the 0.4 and three on the 0.8": clear when spoken. OK.
- The only spoken-clarity problem is the "0.4 and 0.8 lettering ... sharper on the 0.4" sentence, fixed above.

## 5. Chapter flow: suggested reorder (no length change)
The PROMISE lists: what the slicer predicted, **how long the second stand really took, what it cost in filament**, then detail. The script runs slicer, time breakdown, **filament, then real times**. Also the time story gets split by the filament chapter.

Suggest moving THE REAL TIMES to sit straight after WHERE THE TIME GOES, before THE FILAMENT COST. It reads cleanly:
- WHERE THE TIME GOES ends "expect something nearer half." then "Then I printed the truss with both nozzles..." continues the time story.
- THE FILAMENT COST opens "Now the filament." which still works after real times.
- THE FILAMENT COST then leads into WHERE THE DETAIL WENT ("Here's what the big nozzle gave up...") naturally: cost, then quality.
Re-time chapter stamps after voicing either way.

## 6. Length
- Long narration: 2,027 words (counting "0.4" as one word, so spoken length is a bit more). At 185 wpm that's about 10:57; even at the 213-220 wpm the header assumes it's about 9:15. Comfortably over 8:10. None of the fixes above shorten it; the outro addition lengthens it slightly.
- Note: header line 2 says "Ryan ~213-220 wpm", while you're working to ~185 wpm. Worth making those agree.
- **Shorts length flag (outside the changed lines, but relevant):** Short 1 is 229 narration words and Short 3 is 254, against a "~55 s, ~200 words" target. At 185 wpm that's about 74 s and 82 s; at 215 wpm about 64 s and 71 s. Both are likely over 60 s once voiced. That's fine for YouTube Shorts (up to 3 min) but check against whatever cap you want for TikTok/feed pacing. Don't add the optional Short 1 line unless something else comes out.

## Summary
- VERIFIED: all truss real-time arithmetic (123 / 66 min, +6 / +3 over, 57 min saved, 57/123 = 46.3%, "a bit under half" fair); Short 1 real times; grams; layer height; WHEN TO USE EACH consistency; Short 3 THE PRINTS.
- NEEDS FIX: (a) wave "2h12.5m, within a minute" uses a different measure than the truss; job history says 2h18m, 5 min over; (b) DETAIL lettering says "seats", setup says "lip", and the sentence is hard to follow; (c) "sits upright" contradicts the 22-degree lean.
- SUGGESTED: outro line saying the real print confirmed the slicer; move THE REAL TIMES before THE FILAMENT COST to match the promise order; fix the DETAIL visual line to show grooves.
