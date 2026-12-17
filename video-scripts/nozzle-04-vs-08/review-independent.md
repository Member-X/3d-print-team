# Independent review: nozzle-04-vs-08-long.md (2026-11-28)

Script not edited. Grades: MUST FIX / SHOULD FIX / OPTIONAL.

## Verdict
The structure works, and the blanks sit in the right places: real times come after the estimates, detail after the times, and the verdict after the detail. The hook is strong and the numbers check out (61 min saved = 45% of 2h16; 87.3/67.8 = +29%; 19.5 g). There are three real problems. (1) One line contradicts the earlier **Nozzle Sizes** video on strength. (2) The wall-count tip contradicts that video's "leave your walls at two" advice. (3) The reason given for the extra filament is probably wrong for this part. The script also never mentions the earlier Nozzle Sizes video, which covered 0.8 and 0.6, hardened steel and strength. That video is the obvious one to link and lean on.

## Length
- Narration words now: **1,792** including placeholder text. **1,744** without the bracketed blanks.
- Ryan reads "0.4", "0.8" and "0.6" as "zero point four" and so on. There are 30 of those, which adds about 60 spoken words. That makes about **1,804 spoken words, roughly 8:12 at 220 wpm**, before the blanks.
- The blanks ([REAL-04/08] plus the one-line comparison, RIBS, SLOTS, TEXT, PHONE) should add about 60 to 90 words, for about **8:30 to 8:40**. That is safely over 8:10 if the blanks are written as full sentences. If the blanks come in short, the additions below (0.6 call-back, hardened steel line, safety line) add about 70 words.
- Section timestamps are off. "WHERE THE REST OF THE TIME GOES @5:40" runs about 40 s, so FILAMENT can't start at 5:50. Re-time after voicing.

## Hook, promise, payoff
- First 15 s: good. It shows a concrete object, says the one change, gives a surprising number and sets a test. One ambiguity: "the bigger one" sounds like the bigger *stand*.
- Title promise ("How much time do you *actually* save?") is answered only in THE REAL TIMES. The outro recaps the *estimate* ("saved about an hour"), so the "actually" never lands at the end.
- Open question: the setup promises time, filament, details and when to swap. All four are answered.

## MUST FIX

1. **Strength line contradicts Nozzle Sizes and Which Layer Height** (line 80).
   - New: "Thick lines often make a part feel sturdier, because the lines are wider and each layer has more contact with the one below."
   - Nozzle Sizes: "The layers didn't stick together any better, though. There was simply more filament in the walls."
   - Which Layer Height: "very thick layers can bond worse. In one CNC Kitchen test, point three layers held only about half the load across the layers." (This stand is at about 0.4 mm layers.)
   - Replace with: "The big nozzle's walls are about twice as thick, and that extra filament is what makes a part feel sturdier. I covered that in my nozzle sizes video, and it's linked in the description."

2. **Wall-count tip contradicts Nozzle Sizes** (line 64).
   - New: "drop the wall count or the infill for the big nozzle, because each of its lines already does more work."
   - Nozzle Sizes: "leave your walls at two. One wall on its own is weak, because any little gap in it goes straight through. For parts that don't need to be strong, try a little less infill instead."
   - Replace with: "If you want to claw some of that back, keep two walls and lower the infill instead. Each line from a big nozzle already does more work."

3. **The reason for the extra filament is probably wrong** (line 63). A 1.4 mm rib comes out almost solid with either nozzle: about two 0.42 lines plus gap fill, or two narrowed 0.8 lines. So the ribs can't explain +19.5 g. The likely sources are the base and the solid lower panel: thicker walls, thicker top and bottom shells (a set number of shell layers at 0.4 mm instead of 0.2 mm) and coarser infill. That is what Nozzle Sizes said too: "Most of the extra goes into thicker walls and thicker top and bottom layers." Check the slicer's per-feature filament breakdown (Bambu Studio preview, Line Type legend) before voicing.
   - Replace "On a part made of thin ribs, those thicker walls fill in almost everything, so the stand comes out nearly solid." with: "The solid layers on the top and bottom get thicker too. So most of the extra goes into the base and the lower panel, the chunky parts of the stand."

## SHOULD FIX

4. **Outro recaps the estimate, not the real result** (line 99). Replace with: "So on this stand, the 0.8 nozzle saved [REAL-SAVED] on the real print. It cost about twenty grams of filament, and it gave up the finest details. The slicer and Print check told me most of that before I printed a thing."

5. **Hook ambiguity** (line 11). Replace "The slicer said the bigger one would save me an hour, nearly half the print." with "The slicer said the big nozzle would save me an hour, nearly half the print."

6. **"Here's the bit I like."** (line 37) is an AI-tell opener. Replace with: "Print check in Layerling has a nozzle setting, and it's handy for a test like this." (The rest of the paragraph is correct. The Layerling code confirms the thin-wall limit is "two lines of the nozzle".)

7. **Missing call-back to the earlier Nozzle Sizes video** for the 0.6 (line 94). That video ended "If you only buy one extra, make it a point six." Keep the two videos in agreement. Replace "A lot of people leave one on for everyday printing." with: "In my nozzle sizes video I said that if you only buy one extra, make it a 0.6, and this test hasn't changed my mind."

8. **Hardened steel and particle filaments are missing.** A knowledgeable viewer expects this. Bambu sells the P2S 0.8 hot end in both Standard and High Flow versions, and both are hardened steel (MatterHackers and Bambu store listings; Nozzle Sizes already said "The P2S already comes with hardened steel"). Add to WHEN TO USE EACH, after line 85: "A big nozzle is also kinder to filaments with carbon fiber or glass fiber in them, because there's more room for the fibers to pass without clogging. Use a hardened steel one for those. The P2S hot ends already are." Do not say all 0.8 nozzles are hardened steel.

9. **"brackets" under 0.8 vs Nozzle Sizes** (line 85). Nozzle Sizes put brackets with the 0.6 ("Grab a point six for big functional parts like brackets, bins, organizers") and planters, storage boxes and vases with the 0.8. This isn't a hard contradiction, but swap "brackets" for "planters" so the cheat sheets match: "storage bins, vases, plant pots and quick prototypes".

10. **Cost wording for TTS** (line 64). "about a dollar eight" can sound like $1.80. Replace with "about a dollar and eight cents with the 0.4 and about a dollar forty with the 0.8".

11. **Awkward TTS sentence** (line 23). "Smooth, under the loft settings, curves the panel through every section instead of joining them with straight pieces." Replace with: "In the loft settings, Smooth curves the panel through every section, instead of joining them with straight pieces."

12. **Layer height rule never stated.** The script says the 0.8 "can use layers about twice as thick" but never gives the ceiling, and never says which profile was used. Add after line 44: "A common rule is to keep layers under about three quarters of the nozzle width, so a 0.8 can go up to around six tenths." This matches Nozzle Sizes and Which Layer Height. Also fill in the CONFIRM item (real layer heights) and say the 0.8 layer height aloud once in WHAT THE SLICER SAID.

## OPTIONAL

13. **Overhangs at thick layers.** The 45-degree rule was checked for the design, but 0.4 mm layers step out further each layer, so the top of the wave may look rougher on the 0.8. If the real print shows that, add it in the RIBS/TEXT blanks.
14. **Repeated triple.** "thicken them, print them weak, or leave them out" (line 86) and "get thicker, weaker or disappear" (line 93). Cut one. For line 93: "and it shows you which walls are too thin for the new nozzle."
15. **Safety line** for the swap section: "Let the hot end cool down before you pull it out." There are no temperatures in the script, so the F-first rule doesn't apply.
16. **Calibration naming** (line 92). Bambu calls it flow dynamics calibration: "a flow dynamics calibration helps the first print come out right."
17. **"The layer lines tell the story too."** (line 75) is a stock phrase. Use "You can see it in the layer lines too."
18. **"You save time, but you pay for it in filament."** (line 63) is a one-line closer. It's fine to keep once, since it's the only one.
19. **Long sentences (over 25 words) worth splitting:** line 16 "By the end you'll know..." (27), line 31 "I made a stand-in the size of a Pixel..." (31), line 31 "In my first version..." (27), line 57 "When a layer is tiny..." (27), line 85 "Big, simple parts..." (31), line 86 "And if a design has walls..." (27). Example for line 31: "I made a stand-in the size of a Pixel in a case, about one hundred fifty seven by seventy seven by twelve. Then I added a USB-C plug about twenty two millimeters long."
20. Make sure the recorder actually shows the *first* version with the plug hitting the base (line 31). If it doesn't, the line refers to something viewers didn't see.

## Checks that passed
- No em dashes. "filament" is used throughout, with no "plastic". "hot end" is two words. No mention of concepts or AI images.
- No "not X, it's Y" constructions.
- Outro asks to like, share AND subscribe.
- Print check's "two lines of the nozzle" limit is confirmed in Layerling code (LayerlingEditor.tsx, print-check note: "A wall below minimumWallMm (two lines of the nozzle) is thin").
- The volumetric-flow and minimum-layer-time explanations agree with Which Layer Height (max volumetric speed, about 4 s per layer cooling) and Nozzle Sizes (the melting limit means fast printers save less).
- The 4x math matches Nozzle Sizes' "a little over twice" for 0.6 at 0.3. Using 0.82 x 0.4 vs 0.42 x 0.2 gives about 3.9x.

## Earlier videos to link (description + spoken)
- **Nozzle Sizes** (nozzle-sizes): the main one. Link it in the strength line (fix 1) and the 0.6 line (fix 7). Use it as the end-screen video.
- **Which Layer Height** (which-layer-height): at the layer-height rule (fix 12) or in WHERE THE REST OF THE TIME GOES ("I covered minimum layer time in my layer height video").
- **Walls vs Infill** (walls-vs-infill): at the wall/infill tip (fix 2).
- **Plant Pot Drainage**: the earlier Print check demo. Optional card at PRINT CHECK WITH TWO NOZZLES.
- Print-in-place and moon lamp don't fit any line here. Leave them out.

Sources: [MatterHackers P2S 0.8 High Flow Hotend](https://www.matterhackers.com/store/l/bambu-lab-hardened-steel-nozzle-for-h2p2s-series/sk/M37Y3Y5N), [Bambu High Flow Hotend H2/P2S](https://us.store.bambulab.com/products/bambu-high-flow-hotend-h2-p2s), [Swing Design Standard Flow 0.8 hardened steel](https://www.swingdesign.com/collections/bambu-lab-x2d-dual-head-3d-printer-bundles-accessories/products/bambu-lab-standard-flow-0-8mm-hardened-steel-nozzle-hotend-for-h2-p2-series)
