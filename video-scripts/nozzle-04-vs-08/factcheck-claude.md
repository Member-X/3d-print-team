# Fact-check: 0.4 vs 0.8 mm Nozzle (Long), by Claude

Script: `nozzle-04-vs-08-long.md`. I checked only the [NARRATION] lines and skipped the [BLANKS].
Checked 2026-11-28. Every replacement line below is the same length as the original or longer, so the runtime does not drop.

## Summary

- **Must fix (4):** the strength claim about layer contact (CNC Kitchen's test found the opposite), the explanation of why the 0.8 uses more filament (the ribs are solid with both nozzles, so they don't explain it), "bigger nozzles often come as high flow versions", and "or waits" in the cooling section (Bambu Studio slows down but doesn't pause).
- **Small fixes (6):** "well over one and a half", "the same thirty percent on everything", the overhang sentence contradicting itself, "a lot of people leave one on", the swap steps (set the nozzle on the printer screen too), and making it clear the cost is in US dollars.
- **Verified:** all the slicer numbers and the maths built on them, the line widths and layer heights, every Layerling label, the Print check rule, the phone stand-in size and the volumetric flow explanation.
- **Confirm with the user before voicing:** which 0.8 profile was used. "Layers about twice as thick" and "layer lines about twice as tall" are only true for **0.40 mm Standard**. The P2S 0.8 nozzle also has 0.24 mm and 0.32 mm Balanced Quality profiles.

## Sources used

- **Bambu Studio's own profiles** (GitHub, bambulab/BambuStudio, `resources/profiles/BBL/`):
  - P2S 0.8 profile: `process/0.40mm Standard @BBL P2S 0.8 nozzle.json`. Inherits `fdm_process_single_0.40_nozzle_0.8.json`, which sets every line width to 0.82 and the layer height to 0.4.
  - P2S 0.4 profile: `process/0.20mm Standard @BBL P2S.json`, which inherits `fdm_process_common.json`.
  - `process/fdm_process_common.json`: `wall_loops` 2, `outer_wall_line_width` 0.42, `inner_wall_line_width` 0.45, top shell 3 layers, bottom shell 3 layers.
  - `filament/fdm_filament_pla.json`: `slow_down_layer_time` 4, `slow_down_min_speed` 20.
  - https://github.com/bambulab/BambuStudio/tree/master/resources/profiles/BBL/process
- **Slicer screenshots:** `Footage/0.4 Print estimate.png` and `Footage/0.8 High Flow estimate.png`.
  - 0.4: Prepare 7m2s, model 2h9m, total 2h16m, 22.37 m, 67.80 g, Cost 1.08.
  - 0.8 High Flow: Prepare 7m1s, model 1h8m, total 1h15m, 28.80 m, 87.30 g, Cost 1.40.
- **CNC Kitchen, "Big nozzles - How do they make your 3D prints stronger?":** https://www.cnckitchen.com/blog/big-nozzles-how-do-they-make-your-3d-prints-stronger
- **Bambu High Flow Hotend H2/P2S:** https://us.store.bambulab.com/products/bambu-high-flow-hotend-h2-p2s
  - The page blocks automated reading, so I worked from search snippets: "optimized melt zone", "up to 62.5% higher max volumetric speed", 40 mm³/s for 0.4, 0.6 and 0.8.
  - Retailers selling the 0.8 High Flow for the P2S: https://www.matterhackers.com/store/l/bambu-lab-hardened-steel-nozzle-for-h2p2s-series/sk/M37Y3Y5N and https://www.3djake.com/bambu-lab/high-flow-hotend-h2-p2-series?sai=39100
  - Bambu's bulk-sale page lists the P2S 0.8 High Flow hotend at $51.99 and the standard 0.8 at $20.99: https://us.store.bambulab.com/pages/promotions/Hotends-Bulk-Sale
- **Bambu Wiki, volumetric speed:** https://wiki.bambulab.com/en/knowledge-sharing/volumetric-speed
- **Bambu Wiki, Flow Dynamics calibration:** https://wiki.bambulab.com/en/software/bambu-studio/calibration_pa
- **Setting the nozzle on the printer:**
  - Bambu Wiki, A1 hotend swap (says to update the nozzle info on the screen after a swap): https://wiki.bambulab.com/en/a1/maintenance/replace-hotend
  - Forum thread "Changing the nozzle settings in Bambu Studio": https://forum.bambulab.com/t/changing-the-nozzle-settings-in-bambu-studio/230236
- **Layerling UI text:** `C:/Users/steve/layerling/apps/web/src/lib/messages.en.ts` (line numbers given below).
- **Pixel 9 and iPhone 16 dimensions:** https://www.techradar.com/phones/iphone-16-vs-google-pixel-9 and https://www.phonearena.com/phones/compare/Apple-iPhone-16,Google-Pixel-9/phones/12240,12284
- **USB-C plug length:**
  - Pine64 forum thread citing the Type-C spec's 6.51 mm minimum plug length: https://forum.pine64.org/printthread.php?tid=9817
  - DigiKey forum thread on overmold length: https://forum.digikey.com/t/overmold-size-of-the-usb-c-male-end/70874

---

## Section by section

### HOOK

| Claim | Verdict | Notes |
|---|---|---|
| "save me an hour, nearly half the print" | VERIFIED | Model time 2h9m to 1h8m is 61 min saved (47%). Total time 2h16m to 1h15m is also 61 min (45%). Source: the screenshots. |
| "almost twenty grams more filament" | VERIFIED | 87.30 − 67.80 = 19.5 g. |

### PROMISE
Nothing checkable here. The line "you'll know when it's worth swapping" is fine.

### THE STAND

| Claim | Verdict | Notes |
|---|---|---|
| Loft, with sections in between | VERIFIED | `loft.name` "Loft" (messages.en.ts:777). The field is called **"Sections Between"** (3635), and each section has "Section: Offset in Length" (3649). |
| "Smooth, under the loft settings, curves the panel through every section instead of joining them with straight pieces" | VERIFIED | `loft.throughSmooth` "Smooth" / `loft.throughStraight` "Straight" (3638-3639). The hint reads "Smooth: one curved surface through every section. Straight: flat walls from section to section." (3640) |
| Hole / Pattern / Group | VERIFIED | `inspector.hole` "Hole" (2896), `editor.tool.array` "Pattern" (1279), `editor.tool.group` "Group" (771). |
| Show overhangs | VERIFIED | `visibility.overhangs` "Show overhangs (from {angle}°)" (5594). The guide text says it marks faces steeper than 45° (1530). |
| "kept every part of the curve at 45° or steeper … Only a thin strip at the very top leans a few degrees past 45" | NEEDS FIX (wording) | The sentence contradicts itself: "every part" and then "except a strip". **Replacement:** "I kept almost all of the curve at forty five degrees or steeper, so it prints without supports. Show overhangs is a quick way to check that. Only a thin strip at the very top leans a few degrees past forty five, and that small a lean prints fine." |
| Slot 1.6 mm, 25 copies, 3 mm apart, ribs about 1.4 mm | VERIFIED | 3 − 1.6 = 1.4 (design numbers from the brief). |
| Text "about four millimeters tall" | VERIFIED | It is 4.2 mm. |
| "Small letters are one of the first things a big nozzle struggles with" | VERIFIED (general knowledge) | Fine as worded. |

### CHECKING THE PHONE AND CABLE

| Claim | Verdict | Notes |
|---|---|---|
| Pixel in a case, about 157 × 77 × 12 | VERIFIED (plausible) | A bare Pixel 9 is 152.8 × 72.0 × 8.5 mm (TechRadar, PhoneArena). A typical case adds about 1.5-2.5 mm per side and 2-4 mm of thickness, which gives roughly 156-158 × 75-77 × 11-12.5. The stand-in is fair. For comparison, the iPhone 16 is 147.6 × 71.6 × 7.8 bare, so about 151 × 76 × 11 in a case, which also fits a Pixel-sized cradle. |
| USB-C plug about 22 mm long | UNVERIFIABLE (plausible) | There is no single standard. The spec's minimum plug length is about 6.5 mm (Pine64 thread citing USB-IF). Overmolds commonly run 10-20 mm, so a whole plug is usually 18-30 mm before the cable bends. 22 mm is a fair middle value. The script never says "typical", so no change is needed. Optional, to cover longer plugs: "a USB-C plug about twenty two millimeters long, which is about average." |
| Check clearance | VERIFIED | `editor.tool.clearance` "Check clearance" (1191). |
| Ledges lift 22 mm, plug clears by 2 mm | VERIFIED | Matches the design numbers in the brief. |

### PRINT CHECK WITH TWO NOZZLES

| Claim | Verdict | Notes |
|---|---|---|
| Print check has a nozzle setting | VERIFIED | `printCheck.nozzle` "Nozzle" (1236), plus "Other nozzle, in mm" (1237). |
| Flags walls thinner than two lines of that nozzle, "because the slicer can leave those out or print them weak" | VERIFIED | The hint reads "Walls from {wall}: two lines of the nozzle." (1238). The explanation reads "The slicer leaves a wall this thin out or prints it as one weak line." (1249) |
| about 20 mm² at 0.4 and about 15,000 mm² at 0.8 | VERIFIED | Measured values are about 19 and about 15,200 (brief). |
| "1.4 mm is less than two lines of a 0.8" | VERIFIED | Two lines of a 0.8 are 1.6 mm; with Bambu's 0.82 line width it is 1.64. |

### WHY A BIGGER NOZZLE IS FASTER

| Claim | Verdict | Notes |
|---|---|---|
| 0.4 lays "a bit over four tenths" at about 0.2 layers | VERIFIED | Bambu's default `line_width` and `outer_wall_line_width` are 0.42, with `layer_height` 0.2 (fdm_process_common.json). |
| 0.8 lays a line about twice as wide, with layers about twice as thick | VERIFIED, depends on profile | `fdm_process_single_0.40_nozzle_0.8.json` sets every line width to 0.82 and `layer_height` to 0.4. This is true for "0.40mm Standard @BBL P2S 0.8 nozzle". If the user sliced with 0.32 or 0.24 Balanced Quality it is not "twice as thick", so **confirm the profile**. |
| "about four times the filament in every millimeter of line" | VERIFIED | 0.82 × 0.40 = 0.328 against 0.42 × 0.20 = 0.084, a ratio of 3.9. CNC Kitchen uses the same reasoning: double width plus double layer height means four times the material. |
| Volumetric flow is the real speed limit | VERIFIED | Bambu Wiki, volumetric speed. |
| "bigger nozzles often come as high flow versions, with a longer melt zone" | NEEDS FIX | Bambu sells the High Flow hotend for the P2S in **0.4, 0.6 and 0.8**, so it isn't a big-nozzle version. Bambu itself only says "optimized melt zone"; one retailer (Digitec) calls it an "extended melting zone". Bambu quotes 40 mm³/s for every High Flow size. **Replacement:** "That's why high flow hot ends exist. They have a bigger melt zone, so they can melt more filament every second, and they matter most on big nozzles that want lots of filament. Mine is a 0.8 high flow." |

### WHAT THE SLICER SAID

| Claim | Verdict | Notes |
|---|---|---|
| 2h9m + about 7 min = 2h16m; 1h8m, 1h15m total | VERIFIED | Prepare time is 7m2s and 7m1s on the screenshots. |
| "about an hour, a bit under half" | VERIFIED | 47% of model time, 45% of total time. |
| "nowhere near four times faster" | VERIFIED | 1.9× on model time. |
| Seven minutes of heating, levelling and calibrating are the same either way | VERIFIED | Bambu Studio's "Prepare time" is 7m2s against 7m1s. It is the slicer's estimate, and the real preparation can run longer if the bed is cold. |
| "travel moves don't care what size the nozzle is" | VERIFIED (loosely) | `travel_speed` 1000 and `travel_acceleration` 10000 are identical in both P2S profiles. Optional, a bit more exact and longer: "and travel moves run at the same speed whatever size the nozzle is." |

### WHERE THE REST OF THE TIME GOES

| Claim | Verdict | Notes |
|---|---|---|
| Slicers give every layer a minimum time to cool, usually a few seconds | VERIFIED | In Bambu Studio it is Filament settings → Cooling → "Slow printing down for better layer cooling" with a **Layer time** of **4 s** for PLA (`slow_down_layer_time` 4, `slow_down_min_speed` 20 mm/s in fdm_filament_pla.json). The generic default is 8 s. |
| "the printer slows right down, or waits" | NEEDS FIX | Bambu Studio only slows down to the minimum speed (20 mm/s for PLA) and doesn't add a pause. Cura and PrusaSlicer can lift the head and wait, but this video is about Bambu. **Replacement:** "When a layer is tiny, the printer slows right down, as far as a set minimum speed, so it doesn't stack hot filament on hot filament and turn the ribs into mush." |
| The 0.8 spends more of its time slowed down on small layers | UNVERIFIED but plausible; hedge it | On the rib layers the 0.8 lays fewer, shorter lines per layer: each 1.4 mm rib takes about 2 lines instead of about 3-4. That makes it more likely to drop under the 4 s layer time. But the 0.8 also has half as many layers, so it is not certain. **Check it in Bambu Studio's Preview with the "Layer time" colour scheme (more direct than "Speed").** **Replacement:** "A thick 0.8 layer has fewer lines to lay on a tiny layer, so it can hit that minimum sooner and spend more of its time slowed down for cooling." |
| "Big nozzles save the most time on big, chunky layers, and the least on small, delicate ones" | VERIFIED (sound reasoning) | Fine as is. |
| Timestamps | NOTE | The section starts at @5:40 and THE FILAMENT SURPRISE starts at @5:50, but the narration here runs about 30 s. Retime when the voiceover is done. |

### THE FILAMENT SURPRISE

| Claim | Verdict | Notes |
|---|---|---|
| 67.8 g against 87.3 g, "nearly twenty grams", "about thirty percent" | VERIFIED | +19.5 g, +28.8%. |
| "Two walls with a 0.4 nozzle are under a millimeter thick" | VERIFIED | Bambu P2S default `wall_loops` is 2 for both nozzles. For the 0.4 that is 0.42 + 0.45, about 0.87 mm. |
| "two walls with a 0.8 are well over one and a half" | NEEDS FIX | 2 × 0.82 is 1.64 mm, which is only just over 1.5. **Replacement:** "but two walls with a 0.8 are about one point six." |
| "On a part made of thin ribs, those thicker walls fill in almost everything, so the stand comes out nearly solid." | NEEDS FIX (the explanation is wrong) | A 1.4 mm rib is already **solid with the 0.4**: two walls per side would be about 1.7 mm, more than the rib is wide. So the ribs aren't where the extra 19.5 g comes from. It comes from (a) walls twice as thick on the base and the solid lower panel, which leaves less hollow infill inside them, and (b) thicker floors and roofs. Bambu's default is 3 bottom layers, which is 0.6 mm at 0.2 layers and 1.2 mm at 0.4 layers. **Replacement:** "And it's not just the walls. The floor and roof of the base are made of the same number of layers, and every 0.8 layer is twice as tall, so they come out twice as thick. Everywhere there's a wall or a floor, the big nozzle puts down more filament, and there's less hollow space left inside." |
| "a dollar eight … a dollar forty, at my filament price" | NEEDS FIX (clarity) | Bambu Studio's "Cost" has no currency. It is the price per kg in the filament settings times the weight; here that works out to about 16 per kg. It only means dollars if the user typed a dollar price. "A dollar eight" also sounds odd when spoken. **Replacement:** "The slicer puts this stand at about a dollar and eight cents with the 0.4 and about a dollar forty with the 0.8, at the price I paid for my filament, about sixteen dollars a kilo." |
| "But it's the same thirty percent on everything" | NEEDS FIX (overstatement) | The extra depends on the part. It is biggest on thin-walled parts and smaller on big blocky parts where infill dominates, because infill density stays the same. **Replacement:** "It won't be exactly thirty percent on every part, but it adds up, so if you print big parts all day with a 0.8, you'll get through spools noticeably faster." |
| "drop the wall count or the infill for the big nozzle" | VERIFIED (reasonable advice) | Optional hedge: "…drop the wall count or the infill a little for the big nozzle…". One 0.82 wall is weak. |

### IS IT STILL A GOOD STAND?

| Claim | Verdict | Notes |
|---|---|---|
| "Thick lines often make a part feel sturdier, because the lines are wider and each layer has more contact with the one below." | NEEDS FIX | CNC Kitchen tested this directly. Quotes: "Strength is basically proportional to the amount of material" and "bigger nozzles don't bond layers better and don't reinforce the plastic." Hooks with matching wall thickness broke at about the same force (347-380 N) whatever the nozzle. The big nozzle's real win is strength per hour. **Replacement:** "Big nozzle prints often feel sturdier, but tests like CNC Kitchen's found that's mostly because there's more filament in them, not because the layers stick together better. This one has thirty percent more filament in it." Keep the next line, "For something you'll lean a phone on every day, that's no bad thing." |

### WHEN TO USE EACH

| Claim | Verdict | Notes |
|---|---|---|
| 0.8 for bins, brackets, vases, pots, prototypes; 0.4 for small, sharp work | VERIFIED (general consensus) | Fine as is. |
| "walls under about one and a half millimeters, a 0.8 nozzle will either thicken them, print them weak, or leave them out" | NEEDS FIX (number) | Print check's own limit is two lines of 0.8, which is 1.6 mm. **Replacement:** "And if a design has walls under about one point six millimeters, two lines of a 0.8, the big nozzle will either thicken them, print them weak, or leave them out." |

### SWAPPING NOZZLES

| Claim | Verdict | Notes |
|---|---|---|
| "tell the slicer … pick a print profile made for that nozzle" | VERIFIED, but **incomplete** | Bambu Studio has separate P2S profiles for each nozzle size, and inside them separate values for Standard and **High Flow** nozzles. The 0.8 profile's inner wall speed is 300 for Standard and 600 for High Flow (`print_extruder_variant`). Bambu also wants the new nozzle entered **on the printer itself**: the Wiki says to update the nozzle info on the screen after a swap, and Studio's "Printer Parts" box is now read-only and shows a mismatch warning. **Replacement:** "First, tell the printer and the slicer. Set the new nozzle size, and whether it's high flow, on the printer's screen, then pick a print profile made for that nozzle. Otherwise the slicer still plans thin lines for the old nozzle, and you get poor results." |
| "let the printer recalibrate … a calibration run for flow" | VERIFIED | Bambu calls it **Flow Dynamics** calibration. It can be ticked in the print dialog or run from Calibration → Flow Dynamics, and the Wiki says to redo it after a nozzle change. Optional, naming it: "…and a flow dynamics calibration, which is one tick box when you send the print, helps the first print come out right." |
| Print check with the new nozzle size | VERIFIED | See above. |
| 0.6 as a middle option, "a good bit quicker … more detail than the 0.8" | VERIFIED (general) | The P2S has 0.6 profiles at 0.18, 0.24 and 0.30 mm, and Bambu sells 0.6 High Flow and standard hotends. |
| "A lot of people leave one on for everyday printing" | NEEDS FIX (unsourced) | **Replacement:** "Some people even leave a 0.6 on for everyday printing." |

### OUTRO
"saved about an hour … about twenty grams" is VERIFIED. "gave up the finest details" is fine pending [RIBS/TEXT].

---

## Important missing facts (worth a line each)

1. **A standard 0.8 will usually save less than this.** The test used Bambu's High Flow 0.8. Bambu quotes up to 62.5% more volumetric speed, 40 mm³/s for the High Flow 0.8, and says it cuts print time by up to 30%. Viewers with a plain 0.8 shouldn't expect a full hour saved. **Suggested line** (adds time): "One warning: my 0.8 is a high flow one. A standard 0.8 can't melt filament as fast, so on the same stand it would save you less time than this."
2. **The filament has its own speed limit too.** Bambu Studio caps each filament's "Max volumetric speed". The generic PLA default is 12 mm³/s and Bambu PLA Basic is 21 for the standard nozzle. So the filament profile, not only the hot end, decides how fast a big nozzle can go.
3. **Price of the swap.** Bambu lists the P2S 0.8 High Flow hotend at $51.99 and the standard 0.8 at $20.99. Prices vary, so name it as "about fifty dollars" if it's used at all.
4. **On the P2S you change the whole hotend, not just the nozzle tip.** It is a quick-swap hotend. "Swapping the nozzle" is fine as plain language, but the B-roll will show a whole hotend.
5. **The 0.8 High Flow is hardened steel.** It is the Hardened Steel High Flow hotend, part FAH065, so it also handles abrasive filaments, although Bambu's speed table only covers PLA and PETG HF. This is optional.

## Confirm with the user before voicing
- The 0.8 profile: 0.40 mm Standard? Several lines ("layers about twice as thick", "layer lines about twice as tall", the cross-section diagram labels 0.82 × 0.4) depend on it.
- That "Cost" was entered in US dollars per kg. It works out to about 16 per kg.
- Whether the 0.8 rib layers actually show slowdown in the Preview's "Layer time" view, so that WHERE THE REST OF THE TIME GOES shows real evidence and not a claim.
