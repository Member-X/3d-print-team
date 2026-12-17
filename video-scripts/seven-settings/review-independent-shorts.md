# Independent review: Seven Settings Shorts (2026-12-03)

Scripts were not edited. Checked against seven-settings.md (fact-checked Long) and the earlier scripts in video-scripts/.

**Overall:** all three are clean and ready to voice. No MUSTs. No em dashes, no "plastic", no "not X, it's Y" lines, no sentence over about 21 words. Every close points to the full video on the channel and asks viewers to like, share and subscribe. The Advanced-mode step matches the Long's setup tip and the fact-check, which found all three settings are `comAdvanced`.

## Short 1: Ironing

- **Hook:** strong. "If the flat tops of your prints look stripy" names a problem people can see, and it's said in under 2 seconds. One point only.
- **Matches the Long:** yes, mostly word for word (10% flow, Topmost surface / Top surfaces, sort top layers first).
- **SHOULD:** the close says "six more settings worth changing". The Long says they're "worth knowing" and that "None of these need to be on all the time." Replace with:
  > "Try it on a sign, a coaster or a box lid. I cover six more settings worth knowing in the full video on the channel. Like, share and subscribe."
- **OPTIONAL:** the Short leaves out "off by default" and the Long's clog warning. To add both inside THE CATCHES:
  > "It's off by default, and it adds time, because the nozzle covers the whole top again at a slow speed."
  > "On some printers, long ironing passes can clog, so turn it off for big tops if that happens."
- **Title/cover:** honest.

## Short 2: Holes

- **Hook:** the best of the three. "Printed a hole for a bolt, and the bolt won't go in?" is a problem anyone recognises, and it lands in about 2 seconds.
- **Matches the Long:** yes. It covers per-side growth, the 0.05 to 0.1 mm example and the upright-holes-only catch.
- **SHOULD:** the title promises "Fix It", but the setting only changes holes that point straight up. Replace with:
  > Title: "Bolt Won't Fit Your 3D Print? Try This Bambu Studio Setting #Shorts"
- **OPTIONAL:** the Long's design tip, which you can add before the close:
  > "If you design your own parts, you can also just make the hole a little bigger in the model."
- **Cover text:** "HOLES TOO SMALL?" is honest.

## Short 3: Elephant foot

- **Hook:** the weakest. "Already switched on" makes people curious, but it gives them no problem to recognise. It also says "most printers", while the Long says "most Bambu printers" (Bambu Studio has profiles for other brands too).
  - **SHOULD:** replace the hook with:
    > "Does your lid catch right at the bottom edge? There's a Bambu Studio setting for that, and on most Bambu printers it's already on."
  - If you keep the current hook, at least change it to: "...already switched on for most Bambu printers..."
- **SHOULD:** "why a lid can catch on that edge" is unclear. On a box, the lid sits at the top, not on the wider bottom edge. The Long and the layerling-lids-long say it's the part's own bottom edge that catches. Replace with:
  > "It's why a box can be slightly wider at the very bottom, and why a lid or peg can catch right at its bottom edge."
- **SHOULD:** "Change it in small steps" doesn't say which way. Replace with:
  > "Try a slightly bigger number, in small steps, and print a test."
- **OPTIONAL:** the close says "video" twice. Replace with:
  > "It's the bonus setting in my seven settings video, and it's on the channel. Like, share and subscribe."
- **OPTIONAL:** "ALREADY ON?" is honest but vague. "LID STUCK AT THE BOTTOM?" names the problem.

## Consistency with earlier scripts

I found **no direct contradictions**. These are the near-misses:

1. **7-print-fails.md:30**, on the main fix for elephant foot: "To fix it, raise the nozzle a tiny bit for the first layer. That setting is usually called Z offset." The print-fails Short says the same. Short 3 says "this is the number to look at", which could read as the only fix. They don't contradict, and the Long hands the other fixes to that video. Optional extra line for Short 3: "Raising the first layer a touch can help too."
2. **7-print-fails.md:27**, on which layers are affected: "The bottom few layers bulge out". Short 3 says "The first layer ... spreads out". Short 3 matches the Long and the fact-checked setting behaviour, so leave it. Note that the 7-print-fails line also says "puddle of plastic", which breaks the filament-not-plastic rule, but that video has already shipped.
3. **The name.** print-in-place-hinges.md:40 and layerling-lids-long.md:194 say "elephant's foot". 7-print-fails and seven-settings say "elephant foot". OPTIONAL: settle on "elephant foot" from here on.
4. **Ironing.** adaptive-layer-height.md:123 says "that's a job for ironing or better top layer settings". which-layer-height.md:92 says "check the top shell and the flow first. Ironing can smooth them too, but it adds time." Both agree with Short 1, which says it adds time and to sort top layers first.
5. **Top layers and pillowing.** walls-vs-infill.md:44 ("too little infill, or too few top layers ... pillowing") agrees with Short 1.
6. **Hole compensation.** No earlier script uses it. The layerling-bin-with-lid fit-test idea of clearance "per side" matches Short 2's "on every side". layerling-lids-long.md:194 ("If it only catches at the very bottom edge, that's often elephant's foot ... your slicer has a setting to fix it") supports Short 3.
