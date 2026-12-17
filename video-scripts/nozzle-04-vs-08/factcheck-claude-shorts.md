# Fact-check: 0.4 vs 0.8 Shorts 1-3, by Claude

Checked 2026-11-29. Only the [NARRATION] lines were checked, and the bracketed blanks were skipped. The scripts were not edited.
Each replacement line is about the same length as the line it replaces. Current spoken words, without the blanks and with "0.4" read as three words: Short 1 is about 164, Short 2 about 186 and Short 3 about 144. The blanks fill the rest.

## Summary

- **Must fix (2)**
  - Short 2 says "floors and roofs twice as thick". The floors are twice as thick, but the roofs are only about 20% thicker. The 0.4 profile uses 5 top layers and the 0.8 profile uses 3.
  - Short 2 opens with "My 0.8 nozzle saved me an hour" as if it were measured. It is the slicer's estimate, and the Long says so. This Short has no blank that would fix it later.
- **Small fixes (3)**
  - Short 3: "The back **is** twenty four thin ribs" should be "has". The count of 24 is right, but the lower third of the panel is solid.
  - Short 2: "those come out solid with either nozzle" reads like a print result, and Short 3 then shows Print check warning about the same ribs. Say "in the slicer".
  - Short 1: the High Flow caveat from the Long is missing. A standard 0.8 saves less time, and this is the Short about time.
- **Wait for the prints:** "the lost detail" in the closing lines of Shorts 1 and 2, "you can see them on the curves" in Short 3, and the title of Short 3. Keep them only if the close-ups show it.
- **Verified:** all the slicer numbers, the 4x line maths, the melting limit, the 7 minutes of preparation, the wall thicknesses, the 30% figure, the cost, the infill tip, the Print check wording and rule, "twenty four" ribs, and layer lines twice as tall.
- **Also affects the Long (already fact-checked):** at line 66, "thicker floors and roofs, because each of those layers is twice as tall" is only exactly right for the floors. "Thicker" is still true for both, so no change is needed. The reason given just doesn't fit the roofs.

## Sources

- **Bambu Studio's own profiles** (GitHub, bambulab/BambuStudio, `resources/profiles/BBL/process/`), read 2026-11-29:
  - `0.20mm Standard @BBL P2S.json` inherits `fdm_process_single_0.20.json`. That sets `top_shell_layers` 5 and `top_shell_thickness` 1.0, which inherit from `fdm_process_common.json`.
  - `0.40mm Standard @BBL P2S 0.8 nozzle.json` inherits `fdm_process_single_0.40_nozzle_0.8.json`. That sets every line width to 0.82 and `layer_height` to 0.4, and inherits from `fdm_process_single_common.json` and then `fdm_process_common.json`. The 0.8 chain does not override the shell values.
  - `fdm_process_common.json`: `wall_loops` 2, `outer_wall_line_width` 0.42, `inner_wall_line_width` 0.45, `bottom_shell_layers` 3, `bottom_shell_thickness` 0, `top_shell_layers` 3, `top_shell_thickness` 0.8, `layer_height` 0.2, `wall_generator` classic, `sparse_infill_density` 15%.
  - `filament/fdm_filament_pla.json`: `slow_down_layer_time` 4, `slow_down_min_speed` 20, `filament_max_volumetric_speed` 12 (generic PLA).
  - Link: https://github.com/bambulab/BambuStudio/tree/master/resources/profiles/BBL/process
- **Shell thickness worked out from those profiles**

  | | 0.4, 0.20mm Standard | 0.8, 0.40mm Standard | Ratio |
  |---|---|---|---|
  | Floor | 3 × 0.2 = **0.6 mm** | 3 × 0.4 = **1.2 mm** | **2x** |
  | Roof | 5 × 0.2 = **1.0 mm** | 3 × 0.4 = **1.2 mm** (beats the 0.8 minimum) | **1.2x** |
  | Walls | 0.42 + 0.45 = **0.87 mm** | 0.82 + 0.82 = **1.64 mm** | about 1.9x |

  This assumes the user didn't change the wall or shell values. The .3mf in print-files/ is a Layerling export and has no slicer settings in it, so the defaults apply.
- **Slicer screenshots:**
  - `Footage/0.4 Print estimate.png`: Prepare 7m2s, model 2h9m, total 2h16m, 22.37 m, 67.80 g, Cost 1.08.
  - `Footage/0.8 High Flow estimate.png`: Prepare 7m1s, model 1h8m, total 1h15m, 28.80 m, 87.30 g, Cost 1.40.
- **Layerling labels:** `C:/Users/steve/layerling/apps/web/src/lib/messages.en.ts`
  - 1256: "Print check"
  - 1264: "Nozzle"
  - 1266: "Walls from {wall}: two lines of the nozzle."
  - 1274: "Thin walls"
  - 1277: "The slicer leaves a wall this thin out or prints it as one weak line."
- **Stand geometry:** project memory `project_nozzle_04_vs_08_video.md`, the 2026-11-28 rebuild.
  - Slots: 25 slot holes, 1.6 mm wide, x from -36 to +36 in 3 mm steps, starting 27 mm up. That gives **24 ribs of 1.4 mm plus two 3.2 mm edge ribs**.
  - Print check: at 0.4, only the text is thin (20 mm²). At 0.8, 15,364 mm² is thin, because every rib is 1.4 mm, under 1.6.
- **Nozzle Sizes video:** `video-scripts/nozzle-sizes/nozzle-sizes.md`
  - Line 27: the melting limit.
  - Lines 33-34: two walls with a 0.4 are about 0.9 mm; the strength comes from more filament.
  - Line 40: "Most of the extra goes into thicker walls and thicker top and bottom layers".
  - Line 41: "leave your walls at two ... try a little less infill instead".
- **Earlier reports, reused where the claim matches the Long:** `factcheck-claude.md`, `factcheck-openai.md` and `review-independent.md`. The Bambu Wiki volumetric speed page is https://wiki.bambulab.com/en/knowledge-sharing/volumetric-speed. The Bambu High Flow hotend page is https://us.store.bambulab.com/products/bambu-high-flow-hotend-h2-p2s.

---

## Short 1: nozzle-time-short.md

| Line | Claim | Verdict | Source / notes |
|---|---|---|---|
| 7 | "Does a 0.8 nozzle really cut your print time in half? I printed the same phone stand twice" | VERIFIED (framing) | A fair question. The estimate saves 45% of the total time and 47% of the model time, so "nearly half" is the honest answer. [VERDICT] has to answer it with the real times. |
| 12 | "Same file, same printer, same filament. I only changed the nozzle and its standard slicer profile." | VERIFIED | The user confirmed this on 2026-11-28 (Long line 7). The next sentence names the High Flow hot end, so the change of hot end type is out in the open. |
| 12 | "two hours and sixteen minutes ... one hour and fifteen. That's about an hour saved." | VERIFIED | Screenshots: 136 − 75 = 61 min. These are **slicer estimates**, and the line says "Bambu Studio said", which is correct. |
| 17 | "about twice as wide, at twice the layer height, so ... about four times the filament per millimeter" | VERIFIED | 0.82 × 0.4 = 0.328 against 0.42 × 0.2 = 0.084, a ratio of 3.9 (`fdm_process_single_0.40_nozzle_0.8.json`, `fdm_process_common.json`). The Long says "in every millimeter of line", and "per millimeter" could be heard as per millimeter of height. Optional, +2 words: "...about four times the filament per millimeter of line." |
| 17 | "the hot end can only melt filament so fast. The print head has to move slower to keep up" | VERIFIED | Bambu Wiki, volumetric speed. Matches the Long (line 47) and Nozzle Sizes (line 27). Both P2S profiles use the same feature speeds, for example High Flow inner wall 600, so the flow cap is what slows the 0.8. |
| 17 | "the seven minutes of heating and calibrating don't speed up at all" | VERIFIED | Prepare time is 7m2s against 7m1s (screenshots). Matches Long line 54. It is the slicer's estimate of preparation, and a cold bed can make the real time longer. |
| 22 | [REAL-04] [REAL-08] [VERDICT] | skipped | Blanks. |
| 27 | "The extra filament and the lost detail are in the full video" | UNVERIFIABLE until the prints | "Lost detail" assumes the result. If the 0.8 keeps the ribs and letters, change it to: "The extra filament and what happened to the fine detail are in the full video on the channel." |

**Missing, and important for this Short.** The Long says (line 48): "With a standard 0.8, expect to save a bit less time than I did." Short 1 is the Short about time, and it shows a High Flow result with no warning. Suggested change to line 17. Join the last clause to the sentence before it, then add the warning. This adds about 12 words, which still fits within 210 with the blanks.
> "The print head has to move slower to keep up, and the seven minutes of heating and calibrating don't speed up at all. Mine's a High Flow hot end, so a standard 0.8 would save you less."

Optional: the Long's second reason, the cooling slowdown on the small rib layers, isn't in the Short. Leaving it out is fine for 55 seconds.

---

## Short 2: nozzle-filament-short.md

| Line | Claim | Verdict | Source / notes |
|---|---|---|---|
| 7 | "My 0.8 nozzle saved me an hour on this phone stand." | **NEEDS FIX (drift from the Long)** | The Long says "The slicer said the big nozzle would save me about an hour". The Short states it as fact, and this Short has no blanks, so nothing corrects it after the prints. If the real print saves something like 50 minutes, the opening line is wrong. **Replacement:** "The slicer says my 0.8 nozzle saves about an hour on this phone stand." If the measured saving ends up close to an hour, the original is fine. Then say "about an hour". |
| 7 | "almost twenty grams more filament for the exact same part" | VERIFIED | 87.30 − 67.80 = 19.5 g (screenshots). |
| 12 | "Same file, same printer, same filament, only the nozzle and its standard profile changed." | VERIFIED | The user confirmed it. |
| 12 | "sixty seven point eight grams ... eighty seven point three ... about thirty percent more on this stand" | VERIFIED | +28.8%. "On this stand" keeps the claim as narrow as the earlier fact-checks wanted. |
| 17 | "It's not the thin ribs on the back, because those come out solid with either nozzle." | VERIFIED as a slicer result; small fix to the wording | A 1.4 mm rib is narrower than two walls with either nozzle: 0.87 × 2 ≈ 1.7 mm for the 0.4, and 1.64 × 2 for the 0.8. So there is no infill inside it either way. Matches Long line 66 and the earlier reports. Two problems. (a) "Come out" sounds like a print result, and the 0.8 rib print is still a blank ([RIBS-08]). (b) Short 3 shows Print check flagging these same ribs, and its panel text reads "The slicer leaves a wall this thin out or prints it as one weak line" (messages.en.ts:1277). A viewer who sees both Shorts gets two different messages. **Replacement:** "It's not the thin ribs on the back, because the slicer fills those solid with either nozzle." Check the 0.8 rib layers in the Bambu Studio preview, in Line Type view, before voicing. The profile uses the classic wall generator with thin-wall detection off (`fdm_process_common.json`), so make sure the ribs aren't left out. |
| 17 | "It's the walls. Both profiles use two of them" | VERIFIED | `wall_loops` 2 in `fdm_process_common.json`, and neither nozzle's profile overrides it. Note that "It's the walls" gives the walls all the credit, but the thicker floors count too, as the next sentence says. That's fine for a Short. |
| 17 | "two walls with a 0.4 are under a millimeter thick, and with a 0.8 they're about one point six" | VERIFIED | 0.42 + 0.45 = 0.87 mm, and 2 × 0.82 = 1.64 mm. Same wording as the Long. |
| 17 | "The base gets those fat walls all the way round" | VERIFIED | The base is 90 × 85 × 12, and its outline gets the walls. The Long also names "the solid lower panel", which is fine to drop. |
| 17 | "plus floors and roofs twice as thick" | **NEEDS FIX** | The floors are 3 bottom layers in both profiles: 0.6 mm against 1.2 mm, so **twice as thick**. The roofs are not. The 0.4 profile uses **5** top layers, 1.0 mm (`fdm_process_single_0.20.json`), and the 0.8 uses **3**, 1.2 mm (`fdm_process_common.json`), so they are only about 20% thicker. **Replacement:** "The base gets those fat walls all the way round, plus a floor that's twice as thick and a thicker roof." The roof claim was not in the Long's wording. The Long says "thicker floors and roofs". |
| 22 | "about a dollar and eight cents against a dollar forty here" | VERIFIED | Cost 1.08 / 1.40 on the screenshots. The user confirmed USD, which works out to about $16 a kilo. The Long adds "at my filament price", and the Short drops it. Optional, +3 words: "...a dollar forty here, at my filament price." |
| 22 | "If you want some back, keep two walls and lower the infill." | VERIFIED (matches Nozzle Sizes) | Nozzle Sizes line 41: "leave your walls at two ... try a little less infill instead", and that advice was for "parts that don't need to be strong". Matches Long line 67. Optional, closer to the earlier video: "If you want some back, keep two walls and use a little less infill." Note that the extra 19.5 g sits in walls and floors, not infill, so lowering the infill cuts total weight without undoing the 0.8's extra. "Some back" is honest wording for that. |
| 27 | "The real print times and the lost detail are in the full video" | UNVERIFIABLE until the prints | Same as Short 1. Replacement if needed: "The real print times and what happened to the fine detail are in the full video on the channel." |

**Missing, optional.** The Short is called "The Hidden Cost", but it leaves out the upside of the extra filament. Thicker walls make a stronger part (Nozzle Sizes lines 33-34, and Long line 83). One line keeps the channel's two videos in agreement and stops this one sounding one-sided. If there's room, put it after the cost line: "That extra filament isn't wasted, though. Thicker walls make a stronger part."

---

## Short 3: nozzle-detail-short.md

| Line | Claim | Verdict | Source / notes |
|---|---|---|---|
| 7 | "I designed this phone stand to catch out a big nozzle." | VERIFIED | Long line 18: "I built a detail test right into it". "Catch out" is British, which suits the UK voice. US viewers will still follow it. |
| 7 | "The back is twenty four thin ribs" | **COUNT VERIFIED, small fix to the wording** | 25 slots 1.6 mm wide at a 3 mm pitch make **24 interior ribs of 1.4 mm**, plus two 3.2 mm edge ribs (project memory, 2026-11-28 rebuild). So "twenty four **thin** ribs" is exactly right. But only the top two thirds is ribbed, and the bottom third is solid (Long line 27). "Is" overstates it. **Replacement:** "The back has twenty four thin ribs, and there's tiny lettering on the front." For the visuals: a close-up will show 26 bars, because of the 2 wide edge ribs. Don't put "24" on screen over a shot where viewers can count 26. |
| 7 | "tiny lettering on the front" | VERIFIED | "0.4 vs 0.8" raised text, 4.2 mm tall (Long line 28, memory). |
| 12 | "Print check in Layerling, which is free and runs in your browser" | VERIFIED | Same as the Long. Earlier reports cite layerling.com. |
| 12 | "It flags walls thinner than two lines of your nozzle." | VERIFIED | messages.en.ts:1266, "Walls from {wall}: two lines of the nozzle." |
| 12 | "With a 0.4, only the little letters showed up." | VERIFIED | Project memory and Long line 40: at 0.4, only the text is thin, about 20 mm². |
| 12 | "Switch it to 0.8, and every rib lights up, because each one is only one point four millimeters thick." | VERIFIED | 15,364 mm² flagged. Two lines of a 0.8 make 1.6 mm, and 1.4 is less than that. The two 3.2 mm edge ribs are not flagged. That's consistent, because the hook counted only the 24 thin ones. |
| 12 | "That's a warning, not a promise it'll fail, so I printed both to see." | VERIFIED | Same framing as Long line 39 and the OpenAI report's fix. Note that the panel's own text (1277) says "leaves a wall this thin out or prints it as one weak line". If that text is readable on screen, the narration line here makes the right correction to it. |
| 17 | [RIBS-08] [TEXT-08] [0.4] | skipped | Blanks. |
| 17 | "The 0.8 layer lines are twice as tall too" | VERIFIED | `layer_height` 0.4 (0.8 profile) against 0.2 (0.4 profile). This holds only because the user printed with 0.40mm Standard. That's confirmed. |
| 17 | "and you can see them on the curves" | UNVERIFIABLE until the prints | Very likely on the wave, but it's an observation. Keep it only if the macro footage shows it. |
| 22 | "So check thin walls before you swap nozzles." | VERIFIED (advice) | Matches Long line 97. |
| title | "Where a 0.8 Nozzle Loses Detail" | Wait for the prints | If [RIBS-08] and [TEXT-08] come out clean, change the title, for example to "Will a 0.8 Nozzle Print These Thin Ribs?". |

**Missing, optional.** The 0.8 doesn't have to use 0.4 mm layers. The P2S 0.8 also has 0.24 and 0.32 mm profiles (factcheck-claude.md line 11), so a viewer who wants finer layer lines can get them. That fits in the Long, and the Short can skip it.

---

## Drift from the checked Long wording

| Short | Short wording | Long wording | Problem? |
|---|---|---|---|
| 2 | "My 0.8 nozzle saved me an hour" | "The slicer said the big nozzle would save me about an hour" | **Yes.** It turns an estimate into a result. Fix above. |
| 2 | "floors and roofs twice as thick" | "thicker floors and roofs" | **Yes.** Not true for the roofs. Fix above. |
| 2 | "those come out solid with either nozzle" | "a one point four millimeter rib is solid with either nozzle" | Small. "Come out" sounds like a print result. Fix above. |
| 1 | no High Flow caveat | "With a standard 0.8, expect to save a bit less time than I did." | Yes, it leaves out a key caveat. Add it. |
| 2 | cost with no "at my filament price" | "at my filament price" | Small, optional. |
| 1 | "four times the filament per millimeter" | "four times the filament in every millimeter of line" | Small, optional. |
| 3 | "The back is twenty four thin ribs" | "the top two thirds of the panel turns into a comb of ribs" | Small. Use "has". |

## Checks that passed
- No "plastic", and "hot end" is written as two words.
- No em dashes, no temperatures, and no mention of concept images.
- All three outros ask viewers to like, share AND subscribe.
- Every number spoken in the Shorts matches the screenshots and the Long.
