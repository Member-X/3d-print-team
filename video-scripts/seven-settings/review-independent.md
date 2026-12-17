# Independent review: "The 7 Bambu Studio Settings Worth Changing" (Long)

Script reviewed: `scratchpad/seven-settings/seven-settings-long.md` (not edited)
Narration length now: **1,783 words** (floor ~1,770). Every fix below is word-neutral or adds words. None of them is a net cut.

Defaults checked against Bambu Studio's own source and profiles on GitHub (`PrintConfig.cpp`, `BBL/process/fdm_process_common.json`, `fdm_process_single_0.20.json`, `0.20mm Standard @BBL A1.json`, `@BBL A1M.json`, `@BBL P2S.json`).

## Verified correct
- Seam position options Nearest / Aligned / Back / Random. Default is **Aligned**.
- Ironing is off by default. Ironing flow is **10%**. Options are Top surfaces, Topmost surface and All solid layer.
- 0.20 Standard has **5 top shell layers / 1.0 mm** top shell thickness, and the larger of the two wins. Both sit under Strength.
- Bambu profiles set the wall generator to **Classic**. The code default is Arachne, and OrcaSlicer ships Arachne as its default.
- X-Y hole and X-Y contour compensation are both 0 by default, under Quality.
- Fuzzy skin options are Contour, Contour and hole, and All walls. Thickness is **0.3 mm** and point distance **0.8 mm**, under Others.
- Print sequence options are By layer (default) and By object.
- Elephant foot compensation is **0.15 mm** in `fdm_process_single_0.20`, which P2S, X1 and P1 inherit. **Not on every printer**, see MUST FIX 2.
- The outro asks for like, share AND subscribe. ✔
- No "plastic" in the narration. No temperatures. No em dashes in the narration.

---

## MUST FIX

**1. The scarf seam is named wrong (Seam section).** "Seam slope type" is the internal config key (`seam_slope_type`). The label in the interface is **"Scarf seam type"**, with the options None, Contour, and Contour and hole. Viewers who search the panel for "seam slope" won't find it. There's also "Smart scarf seam application", which is on by default and limits the scarf to smooth walls. That backs up what the script already says about curved walls.
- Current: "It's called Seam slope type, and it's off by default."
- Replace: "In the Seam section it's called Scarf seam type, and it's set to None by default. Pick Contour to try it on the outside wall."

**2. "Already switched on" isn't true on every Bambu printer (THE ONE ALREADY ON).** The P2S, X1 and P1 0.20 Standard profiles use 0.15 mm. The **A1 profile overrides it to 0.075 mm**, and the **A1 mini profile sets it to 0**, which means it's off. The channel owner prints on an A1, and many viewers have A1 minis. The setup promises a setting that is "already switched on" and has been "quietly fixing your prints the whole time", so on an A1 mini that promise is false.
- Current: "In Bambu's 0.2 millimeter standard profile it's set to zero point one five millimeters."
- Replace: "On most Bambu printers, the 0.2 millimeter standard profile sets it to zero point one five millimeters. The A1 uses a smaller number, and on the A1 mini it starts at zero, so if you've got a mini, this one's worth a look."
- Also soften the setup line. Current: "There's a setting in the same panel as number five that's already switched on, and it's been quietly fixing your prints the whole time." Replace: "There's a setting in the same panel as number five that's already switched on for most Bambu printers, and it's been quietly fixing your prints the whole time."

**3. The bridge line in section 4 miscounts.** It comes right after #3, so four settings are left, but it names three topics and leaves out the wall generator. It then says "the last one is the one people skip most", and #7 repeats the same claim word for word.
- Current: "The next three are about fit, texture and printing several parts at once, and the last one is the one people skip most."
- Replace: "The last four are about thin details, fit, texture, and printing several parts at once."
- The cut wording has a matching change in #7 (SHOULD FIX 6), so the word count stays about the same.

## SHOULD FIX

**4. X-Y hole compensation only affects upright holes.** It works on the outline of each layer, so it only grows holes whose axis runs straight up as printed. A hole lying on its side, such as a pin hole through a printed bracket, doesn't change. Viewers will try it on a sideways hole and decide the setting is broken. (Adds words.)
- After "...and it's set to zero by default." add: "One catch. It only works on holes that point straight up as the part sits on the plate. A hole lying on its side won't change, so for those, fix the gap in the model."

**5. The newer automatic option for round holes is missing.** Recent Bambu Studio versions have **Auto circle holes-contour compensation** under Quality. It applies a formula to full horizontal circles up to about 50 mm, and Bambu notes it is tuned for Bambu filaments. Knowledgeable users will expect it to come up in the hole section. (Adds words. Check the exact label in the version you capture.)
- After the X-Y contour paragraph add: "Newer versions also have an automatic option for round holes, called auto circle compensation. It's tuned for Bambu's own filaments, so check your test piece either way."

**6. The thumbnail and alternate title contradict the script.** "STOP USING DEFAULTS" and "Stop Printing on Defaults" clash with "honestly, the defaults are good" and "None of these need to be on all the time." Viewers who feel misled by a title tend to say so in the comments. "the one people skip most" is also unsupported, and it now appears only here (see MUST FIX 3).
- Thumbnail: replace with **"7 SETTINGS WORTH A CLICK"** or **"BEYOND THE DEFAULTS"**.
- Alt title: replace "Stop Printing on Defaults: 7 Bambu Studio Settings" with "Beyond the Defaults: 7 Bambu Studio Settings".
- #7 current: "Last one, and it's the one people skip most." Replace: "Last one, and it matters most when your plate is full of small parts."

**7. Important omissions a Bambu user would expect.** Supports, brim and wall count are the most-changed settings. The channel has covered them elsewhere, but leaving them out without a word reads as a gap. **Only one wall on top surfaces** is another setting that's on by default in the Quality panel, so it is a second "already on" candidate that some viewers will name in the comments. Add one sentence to the wrap-up. (Adds words.)
- After "And print by object when you've got a full plate." add: "I left out supports, brims and wall count on purpose, because they've each got their own video, and those are linked in the description too."
- Make sure the description actually links walls-vs-infill and tree-vs-normal-supports, plus a brim source if there is one. bed-surfaces and 7-print-fails both cover brims.

**8. Sentences over about 25 words. Split them for the narrator. These are word-neutral.**
- §4: "That works well on most parts, but on thin features, like small lettering, a thin rib or a sharp point, the walls don't fit neatly, and the slicer leaves gaps or tiny filler lines." (34 words) → "That works well on most parts. But on thin features, like small lettering, a thin rib or a sharp point, the walls don't fit neatly. The slicer leaves gaps or tiny filler lines."
- §1: "Pick the seam painting tool, brush a line onto the model where you want the seam, like an inside corner or the back edge, and the slicer puts it there." (30) → "Pick the seam painting tool and brush a line onto the model where you want the seam, like an inside corner or the back edge. The slicer puts it there."
- §5: "Use it carefully, because it changes the size of the whole outside, so a part that fits into something else can end up too big or too small." (29) → "Use it carefully, because it changes the size of the whole outside. A part that fits into something else can end up too big or too small."
- §5: "An STL file can't store a perfect circle, so a round hole is made of lots of short straight edges, and those edges sit just inside the real circle." (28) → "An STL file can't store a perfect circle. A round hole is made of lots of short straight edges, and those edges sit just inside the real circle."

## OPTIONAL

**9. Fuzzy skin can be painted.** Since Bambu Studio's "None" option reads "None (allow paint)", you can paint fuzzy skin onto one area instead of a whole wall. That fits the "keep it off fitting surfaces" advice.
- After "...so a lid or a peg that fitted before can stop fitting." add: "You can also paint fuzzy skin onto just one area, like a handle, and leave the rest smooth."

**10. Orca's wall generator default differs.** The setup tells Orca users the settings carry over. Orca already defaults to Arachne, so an Orca user will find #4 has already been changed for them.
- End of §4, add: "In OrcaSlicer, Arachne is already the default."

**11. Spell out numbers for TTS consistency.** Elsewhere the script spells numbers out ("zero point three millimeters"), but §3 and the one-already-on section use "0.2 millimeter". Replace both with "zero point two millimeter standard profile".

**12. The hook uses a forced three.** "A seam that runs down the front of your print. A rough flat top. A bolt that won't go through its hole." This is three fragments in a row. It's fine to keep, because they match the visual splits. If you'd rather avoid the pattern, use: "Like a seam running down the front of your print, a rough flat top, or a bolt that won't go through its hole."

**13. The setup visual shows "one toggle glowing".** Elephant foot compensation is a number field, not a toggle. Show the 0.15 value glowing instead, which matches the §THE ONE ALREADY ON visual. The setup also uses Bambu, Orca and Prusa logos. Plain text names avoid any brand-use question.

**14. Top shell layers has no "when to leave it alone".** The setup promises one for every setting. Add one to §3: "The cost is a little more time and filament, so if the top already looks clean, leave it alone."

---

## Consistency with past videos

| Topic | Earlier video says | This script says | Verdict |
|---|---|---|---|
| Elephant foot | 7-print-fails: "The bottom few layers bulge out wider… Most slicers have an elephant foot setting too, which shrinks the very bottom layer slightly." Fixes: Z offset, lower bed temp, bevel. | "The first layer gets pressed onto the plate, so it spreads out a little wider… This setting shrinks the first layer a touch." "My seven print fails video covers the other fixes for it." | Consistent. The "other fixes" claim is true: that video covers Z offset, bed temperature and a bevel. Small wording difference ("bottom few layers" vs "first layer"). Fine as it stands, because the compensation only touches the first layer. |
| Lid catching at the bottom | layerling-lids-long: "If it only catches at the very bottom edge, that's often elephant's foot… your slicer has a setting to fix it." | "If your lid catches only at the bottom edge, this is the number to look at." | Consistent. This video pays off the earlier one. |
| Lid gap | layerling-lids-long: 0.2 mm per side start, plus a printed fit test with seven holes. | "My lid video shows how much gap to leave for a lid that fits." | Consistent. The video is titled "Every Kind of Lid (Free Browser CAD)". Consider saying "my Every Kind of Lid video" so viewers can find it. |
| Pillowing / top layers | walls-vs-infill: "With too little infill, or too few top layers, the top surface sags between the lines… People call that pillowing." "Its outer shell, the walls plus the top and bottom layers, sits right where bending puts the most stress." | "More top layers… Raising the infill a little can help as well." "top layers matter for strength as well. It's linked in the description." | Consistent, and the strength claim matches what that video says. |
| Rough flat tops / ironing | adaptive-layer-height: "If a flat top looks rough, that's a job for ironing or better top layer settings." which-layer-height: "check the top shell and the flow first. Ironing can smooth them too, but it adds time." | "Ironing also can't rescue a bad top layer… sort that first." "It adds time." | Consistent. |
| Top shell count | nozzle-04-vs-08 fact-checks: the 0.4 profile uses 5 top layers, the 0.8 profile uses 3. | "five top layers, or one millimeter" | Consistent. |
| Arachne | nozzle-04-vs-08 fact-check notes Arachne's variable width keeps thin features from disappearing. | Same idea. | Consistent. |
| Seam | plant-pot-drainage: the seam is a leak path. watertight-jar: "If the seam leaves a little bump there, trim it flat." | Seam described as a bump or gap. | Consistent. Optionally, a Random seam spreads those weak spots around a watertight part. Not needed. |
| Brim | 7-print-fails, bed-surfaces, print-in-place (brim off for print-in-place) | Not mentioned | See SHOULD FIX 7. |

No contradictions found with earlier videos. Both "linked in the description" references point at real videos (walls-vs-infill, layerling-bin-with-lid "Every Kind of Lid", 7-print-fails), and each of those videos says what this script claims it does.

## Word count after all fixes
Starts at 1,783. MUST FIX adds about +20 net. SHOULD FIX 4, 5 and 7 add about +75. SHOULD FIX 6 and 8 are about neutral. OPTIONAL adds +10 to +40. The script stays above the 1,770 floor in every combination.

## Sources
- Bambu Studio `PrintConfig.cpp` (labels and defaults): https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp
- BBL process profiles: https://github.com/bambulab/BambuStudio/tree/master/resources/profiles/BBL/process (fdm_process_common, fdm_process_single_0.20, 0.20mm Standard @BBL A1 / A1M / P2S)
- Bambu wiki, Seam (scarf seam since 1.9, type options since 1.10): https://wiki.bambulab.com/en/software/bambu-studio/Seam
- Bambu wiki, auto circle contour compensation: https://wiki.bambulab.com/en/software/bambu-studio/manual/auto-circle-contour-compensation
- Bambu wiki, quality advanced settings (Only one wall on top surfaces): https://wiki.bambulab.com/en/software/bambu-studio/parameter/quality-advance-settings
- Bambu wiki, elephant foot: https://wiki.bambulab.com/en/software/bambu-studio/parameter/elephant-foot
