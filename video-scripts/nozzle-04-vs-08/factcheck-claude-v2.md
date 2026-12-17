# Fact-check v2: 0.4 vs 0.8 nozzle (two-stand rewrite), Long + 3 Shorts
Checked 2026-11-30. No script files were edited. Blanks were skipped.

**Bottom line:** every slicer number and every sum checks out against the four screenshots. There are no hard errors. Five small fixes:
1. "close to the four times" overstates what the 3.6x proves.
2. Say "Most of it comes from the walls", not that all of it does.
3. Use one point six, not one and a half, for the 0.8 wall rule.
4. Short 1 needs the High Flow caveat.
5. Recheck the 14 mm / 22 mm plug geometry.

The truss "why" explanation holds up, but it leaves out the biggest reason (time spent on each layer and each move, not on flow), so I've given a safer line for it. None of the replacements make the script shorter.

## Sources
- Screenshots (Footage/): **103626** wave 0.4: 7m2s prep, 2h5m printing, 2h13m total, 22.29 m, 67.55 g, cost 1.08. **104954** wave 0.8 HF: **7m1s** prep, 1h6m, 1h13m, 28.25 m, 85.62 g, 1.37. **151533** truss 0.4: 7m2s, 3h30m, 3h37m, 16.80 m, 50.93 g, 0.81. **151800** truss 0.8 HF: 7m2s, 58m47s, 1h6m, 22.19 m, 67.25 g, 1.08.
- Bambu Studio profiles: https://github.com/bambulab/BambuStudio/tree/master/resources/profiles/BBL
  - `fdm_process_common.json`: wall_loops 2, outer/inner wall 0.42/0.45, layer 0.2, top shell 0.8 mm / 3 layers, bottom 3 layers.
  - `fdm_process_single_0.40_nozzle_0.8.json`: every line width 0.82, layer 0.4.
  - `fdm_filament_pla.json`: slow_down_layer_time 4, slow_down_min_speed 20.
  - These were read in the earlier factcheck-claude.md / factcheck-claude-shorts.md passes and re-used here.
- Bambu Wiki, volumetric speed: https://wiki.bambulab.com/en/knowledge-sharing/volumetric-speed
- Flow Dynamics calibration: https://wiki.bambulab.com/en/software/bambu-studio/calibration_pa
- P2S manual (cool down and disconnect power before maintenance; set the nozzle type on the printer after a swap): https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf
- P2S hotend wiki: https://wiki.bambulab.com/en/p2s/maintenance/replace-hotend-and-silicone-sock (it blocked fetching today; it exists).
- 0.8 High Flow hotend for H2/P2S, hardened steel: https://www.matterhackers.com/store/l/bambu-lab-hardened-steel-nozzle-for-h2p2s-series/sk/M37Y3Y5N
- Bambu store: https://us.store.bambulab.com/products/bambu-high-flow-hotend-h2-p2s
- Bulk-sale page (0.8 HF $51.99, standard 0.8 $20.99): https://us.store.bambulab.com/pages/promotions/Hotends-Bulk-Sale
- Standard-flow 0.8, hardened steel: Swing Design, as cited in review-independent.md
- CNC Kitchen, big nozzles and strength: https://www.cnckitchen.com/blog/big-nozzles-how-do-they-make-your-3d-prints-stronger
- Layerling guide: https://layerling.com/guide/printing.html (Print check) and https://layerling.com/guide/measuring-and-notes.html (Check clearance)
- Strain relief and cable bend stress: https://www.core77.com/posts/66282/Strain-Relief-Design-Tips-for-Durability-and-Aesthetic-Appeal

## 1. Slicer numbers and arithmetic

| Claim | Verdict | Check |
|---|---|---|
| Wave 2h13 vs 1h13, "an hour saved, a bit under half" | VERIFIED (screenshots) | 60 / 133 = 45% |
| Truss 3h37 vs 1h06, "2 h 31 min" / "two and a half hours saved" | VERIFIED | 217 − 66 = 151 min |
| "printing itself is about three and a half times faster" | VERIFIED | 210 / 58.78 = 3.57 |
| "That's close to the four times the line size suggests." | **NEEDS FIX (framing)** | See below |
| "about seven minutes of heating and calibrating, which is the same for every print" | VERIFIED, with a footnote | 7m2s on three slices and 7m1s on the wave 0.8. "Same for every print" is true for these four. It's a fixed per-print cost, not one that applies to every printer and profile. Fine as is. |
| Wave: "about eighteen grams more" | VERIFIED | 85.62 − 67.55 = 18.07 |
| Truss: 51 vs 67, "about sixteen grams more", "about a third more" | VERIFIED | 16.32 g, +32% |
| $0.81 vs $1.08 "at my filament price" | VERIFIED (screenshots; user confirmed USD) | |

**Why the 4x line is a problem:** the line before it says the volumetric limit stops the 0.8 from reaching 4x. The 0.8 also laid down 32% more filament. On average it pushed about 4.7x the filament per second (about 54 cm³ in 59 min against 41 cm³ in 210 min). So the 3.6x doesn't confirm the 4x theory. The 0.4 just spent most of its time on things other than full-flow extrusion.

**Replacement (same length):** "That's much closer to the four times the line size suggests than the wave got, which was about twice as fast."

The wave's printing time went from 125 to 66 min, which is 1.9x. This version also sets up the next section nicely.

## 2. Line widths
- **VERIFIED:** "a bit over four tenths ... at two tenths". That's 0.42 at 0.20.
- **VERIFIED:** "about twice as wide, with layers twice as thick". That's 0.82 at 0.40, for the 0.40 mm Standard P2S 0.8 profile the user confirmed.
- **VERIFIED:** "about four times the filament in every millimeter of line". 0.82 × 0.40 = 0.328 against 0.42 × 0.20 = 0.084, which is 3.9x.
- "in theory ... about a quarter of the time" is OK as stated theory.
- Short 1 has the same claim. VERIFIED.

## 3. Volumetric speed, High Flow, hardened steel
- **VERIFIED:** "maximum volumetric speed" is the slicer term and the mechanism is right (Bambu wiki).
- **VERIFIED:** "High Flow hot ends are built to melt more". Bambu claims up to about 62.5% more flow.
- **VERIFIED:** Bambu sells a P2S 0.8 High Flow hotend (MatterHackers listing; Bambu store).
- **VERIFIED:** "Both 0.8 hot ends Bambu sells for this printer are hardened steel".
  - The H2/P2S standard-flow and High Flow hotends are both hardened steel (MatterHackers; Swing Design standard 0.8).
  - The earlier Nozzle Sizes video also said "The P2S already comes with hardened steel".
  - Caveat for the description, not the narration: Bambu advises against some filaments, such as Silk PLA, on the High Flow.
- **VERIFIED in direction, but understated:** "With a standard 0.8, expect to save a bit less time than I did."
  - On a flow-limited part like the truss, a standard 0.8 can lose a noticeable share of the gain.
  - **Replacement:** "With a standard 0.8, expect to save less time than I did, especially on chunky parts like the truss." (+6 words)

## 4. Cooling slowdown
"Bambu Studio slows down when a layer is that small, so it can cool before the next one goes on top." **VERIFIED as a feature.** It's Filament > Cooling > "Slow printing down for better layer cooling", with a 4 s layer time and a 20 mm/s minimum speed for PLA (`fdm_filament_pla.json`).

**UNVERIFIED for this slice:** we have no Layer-time preview screenshot showing that the wave's rib layers are really slowed. Capture the wave 0.8 preview with the colour scheme set to Layer time, as the VISUAL already plans. If it doesn't show slowdown, use this replacement:

"On the wave, the top of every layer is a row of tiny strips with almost nothing in them. The nozzle spends most of its time hopping between them, and Bambu Studio also slows small layers down so they can cool. A bigger nozzle can't hurry either of those."

The causes split like this:
- Travel, retractions and seams between 24 separate ribs are certain.
- The cooling slowdown is likely, but not yet shown.

## 5. Why the truss speeds up more
**VERIFIED:** "more than six hundred" layers. 125 mm / 0.2 = 625, and the 0.8 needs about 313 ("half as many").

**Reasoning: sound, but incomplete.** "fewer, fatter lines" plus "half as many layers" is right. The 0.4 averaged only about 3.3 mm³/s, far below its flow limit. So the time went into:
- fixed work on every layer (layer change, seam, wipe)
- the short moves and travels around each separate bar on every layer

Halving the layers halves all of that. That part of the gain has nothing to do with the volumetric limit. The script's last sentence, "That's exactly the kind of work a big nozzle is good at", is fine.

**Safer replacement for the middle sentences (slightly longer):** "With the 0.4, every layer means going round lots of separate bars with thin lines, moving between them and starting again, and there are more than six hundred of those layers. The 0.8 covers each bar in fewer, fatter lines and only needs about half as many layers, so all that moving around is cut in half too."

Flag: the "[BREAKDOWN]" per-feature time table would prove this. Ask the user to capture it, as the header already notes.

## 6. Walls and filament
- **VERIFIED:** "Both profiles use two walls" (wall_loops 2 is inherited and not overridden).
- **VERIFIED:** "under a millimeter" (0.42 + 0.45 = 0.87 mm) and "about one point six" (2 × 0.82 = 1.64 mm).
- **NEEDS FIX, minor:** "It comes from the walls" (Long line 72) and "It goes into the walls" (Short 2).
  - Walls are the main source, but the 0.8 profile also has thicker top and bottom skins. Its 3 layers × 0.4 = 1.2 mm, while the 0.4 gets about 0.8 mm from the top_shell_thickness 0.8 floor.
  - On a 7 mm bar, the walls take up about 3.3 mm (47%) with the 0.8, against about 1.7 mm (25%) with the 0.4. Your "big share" is right.
  - **Replacements:** "Most of it comes from the walls." and "Most of it goes into the walls." (+2 words each)
- **NEEDS FIX, minor:** "walls under about one and a half millimeters" (line 94).
  - Print check's limit and your own wall number are both 1.6.
  - **Replacement:** "And if a design has walls under about one point six millimeters, check the slicer preview before you print it with a 0.8."

## 7. Layerling
- **VERIFIED (the tool's own spec, per its guide):**
  - Print check flags walls thinner than two lines of the selected nozzle, and has a nozzle setting.
  - Check clearance exists.
  - "That's a warning, not a guarantee of failure" is good, honest framing.
- **VERIFIED (from the header, Layerling output):** about 15,000 mm² (15,364) and "under a hundred" (93 mm²).
- **VERIFIED:** "free CAD program that runs in your browser" (layerling.com).

## 8. Nozzle swap steps
- **VERIFIED:** cool down and switch off. The P2S manual requires cooling and disconnecting power for maintenance. Bambu hotends are swapped cold.
  - "Unload the filament" is sensible and matches Bambu hotend guides. I couldn't fetch the P2S page today.
  - Optional: say "switch the printer off and unplug it", which matches the manual.
- **VERIFIED:** set the nozzle on the printer screen, including whether it's High Flow. The P2S manual says to update the nozzle type after a swap, and P2S/H2 have Standard and High Flow types.
- **VERIFIED:** pick the printer and nozzle and a matching profile in Bambu Studio, then run Flow Dynamics calibration (Bambu wiki).
- **Missing, and worth one clause:** Bambu Studio also has a nozzle flow type (Standard / High Flow) for the P2S. Leave it on Standard and the slicer uses the lower flow limits, so the time estimate won't match.
  - **Suggested:** "In the slicer, pick the printer with that nozzle, set it to High Flow if it is one, and use a print profile made for it."

## 9. Cable
**VERIFIED in general (no USB-C-specific spec):** "A charging cable can't turn that tightly. It pushes back on the plug, and that can lever the plug in the port or lift the phone."
- Tight bends right at a connector put stress on the strain relief and the port (core77 strain-relief guide).
- No USB-IF minimum bend radius exists for cables. General electrical guidance is several times the cable diameter (a common rule of thumb is 8x), which means roughly 25-30 mm for a 3-4 mm charging cable.
- Your 14 mm gap is well under that, so the logic holds.

**CHECK THE GEOMETRY:** a 22 mm plug "pointed down into a gap only about fourteen millimeters above the desk" would hit the desk before the cable even bends, unless the plug angles back at 22° or passes through an opening in the base. If it really hits the desk, say that, because it's a stronger reason. If not, reword to:
"In my first version, the bottom of the phone sat only about fourteen millimeters above the desk, and the plug alone is twenty two."

## 10. Strength
**VERIFIED as consistent with Nozzle Sizes and CNC Kitchen.**
- Nozzle Sizes said: "When CNC Kitchen tested this, the big-nozzle parts took a lot more force to break. The layers didn't stick together any better, though. There was simply more filament in the walls. Match the wall thickness in millimeters, and the difference pretty much disappears."
- The Long's "That isn't because the layers stick together better ... more filament in the walls" matches it.
- Small nit: "this one has about sixteen extra grams". Not all of that is in the walls (skins too). It's fine as spoken. "feels sturdier in the hand" is clearly subjective, so that's OK.

## Shorts
- **Short 1:** all numbers VERIFIED.
  - **NEEDS FIX (missing caveat):** it names "0.8 High Flow" but never says a standard 0.8 saves less. This is the Short about time, so add after "two and a half hours saved": "Mine's a High Flow hot end, so a standard 0.8 would save you less." (+13 words; trim the close if you're over 55 s)
  - "the slicer slows tiny layers down so they can cool": same caveat as section 4.
- **Short 2:** all numbers VERIFIED. "It goes into the walls" becomes "Most of it goes into the walls." "that's a good deal" is opinion, which is fine.
- **Short 3:** VERIFIED (Print check rule, twice the layer height, groove range 0.4-1.6 per the design). "two and a half hours on the estimate" VERIFIED.

## Smaller framing notes
- The hook's "the reason why is the most useful thing in this video" is fine, and the WHY sections deliver on it.
- "Same printer, same filament. Only the nozzle and its slicer profile changed." The hot end changed too, to High Flow, and that adds speed by itself. You say this later. Optionally make it "Only the nozzle, a High Flow one, and its slicer profile changed."

## Missing facts a knowledgeable viewer would expect
1. **Price of the swap.** The P2S 0.8 High Flow is about $52 and the standard 0.8 about $21 (Bambu bulk page). Prices vary, so use the description.
2. **Bambu Studio's High Flow nozzle-type setting** (section 8).
3. **The 0.8 HF isn't recommended for some filaments**, such as Silk PLA. Put this in the description.
4. **Wall count is a knob.** Dropping the 0.8 to one wall on non-structural parts cuts both the filament and the time. Arachne variable-width walls also mean thin features don't simply disappear. One line, or the description.
5. **Middle ground.** The 0.4 at a 0.28 layer height, or a 0.6, gets part of the speed. The 0.6 is already mentioned. The Which Layer Height link covers 0.28.
6. **The per-feature time breakdown** (header TODO) would make the "why" sections evidence instead of explanation.
