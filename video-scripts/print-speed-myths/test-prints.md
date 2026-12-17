# Test prints: Does Printing Faster Ruin Your Prints?

Real footage for every "see the…" moment. Printer: P2S, Bambu Studio, generic PLA, 0.4 standard nozzle, 0.20 mm layers unless noted.
Film the printing with the P2S camera (p2s-cam clip / lapse). Film finished parts on a plain background with raking light from the side, because ripples and matte patches only show up in low-angle light.
Write down the slicer's time estimate and the real print time for every pair. The video uses the real numbers.

## 1. Ringing: slow vs fast outer wall (chapters "Shaking" 4:20 and "Where speed shows" 6:51)
- Model: Klipper's ringing tower (ringing_tower.stl from the Klipper docs, Resonance Compensation page), the model most channels use for this. Print at 0.20 mm. A hollow 40 mm box with a notch on one face also works if you'd rather not download it.
- Print A (slow): outer wall 60 mm/s, outer wall acceleration 2,000 mm/s².
- Print B (fast): outer wall 300 mm/s, outer wall acceleration 10,000 mm/s² (or the profile maximum).
- Shots: both boxes side by side, then a close-up of the wall right after a corner. The timelapse of B shows the head snapping round the corners.

## 2. Outer wall only, the payoff (chapters "Where speed shows" 6:51 and "What to slow down" 9:13)
- Model: something you'd actually show off, like a vase-shaped pot or a figurine about 60 mm tall.
- Print A: standard profile with everything fast (outer wall set the same as inner wall).
- Print B: same profile, with only the outer wall slowed (60 mm/s, acceleration 2,000).
- Shots: side by side, a close-up of the visible surface, then a card with the two print times. This is the "adds only a little time" proof, so use the real gap even if it's bigger than expected.
- Bonus: a thin-walled model (a 2-wall vase) printed the same way shows the exception in the script.

## 3. Melt limit: max flow test (chapter "Real limit" 1:39)
- Bambu Studio: Preferences → turn on Developer mode, then Calibration → Max volumetric speed. Default range 5 → 35 mm³/s, step 0.5. (Orca Slicer has the same test under Calibration without developer mode.)
- Shots: the tower printing (timelapse), the slicer calibration screen, then a close-up of the tower where the walls turn rough. Mark that height with a pen or a sticky arrow for the shot.
- Read off the value, take off 10–20 %, and screen-record entering it in the filament profile (Max volumetric speed).

## 4. Under-extrusion from too high a limit (chapters "Real limit" 1:39 and "Does faster save time?" 7:49)
- Model: hollow box 40 × 40 × 30 mm, 2 walls, 0 % infill, no top.
- Filament profile: set Max volumetric speed to about 1.5× the value from test 3. Outer and inner wall 400 mm/s.
- Shots: gappy, thin walls held up to the light, next to a box printed at the tested limit. Listen for extruder clicking and record the sound if it happens.
- Stop the print if it clicks hard for more than a few layers. Grinding can chew the filament and leave a partial clog.

## 5. Shiny turning matte: Benchy at four flow rates (chapter "Speed and strength" 3:19)
- Same idea CNC Kitchen used (they compared gloss on a Benchy). No strength test of our own: no tensile tester, and a hand snap proves nothing. Strength numbers come only from the redrawn CNC Kitchen chart.
- Filament: the shiniest regular PLA on hand (silk PLA shows it best). NOT matte PLA, which hides the effect. Same spool and temperature for all four.
- Model: 3DBenchy. Print four, one at a time, with Max volumetric speed set to 5, 12, 20 and the tested limit from test 3 (match CNC Kitchen's 5 / 12 / 20 / 28 mm³/s if your limit is that high). Raise wall and infill speeds to 400 mm/s so the flow cap is what sets the speed.
- Shots: the four Benchys in a row, labeled with their flow, in raking light so the gloss change reads. Then a close-up of the hull on the slowest vs fastest.
- If the fastest one doesn't look duller, say nothing new; just use the CNC Kitchen chart over the "dull and matte" line.

## 6. Cooling: droopy tip (chapter "Cooling" 5:39)
- Model: cone or spire 15 mm base, 40 mm tall, ending in a point.
- Print A: Filament settings → Cooling, set "Slow printing down for better layer cooling" off and minimum layer time 1 s.
- Print B: standard profile (slowdown on).
- Print C (optional): two copies of A on the plate at once, to show the "print two at a time" fix.
- Shots: the tip of A going soft (timelapse), then A vs B tips side by side.

## 7. Speed modes: real time saved (chapter "Does faster save time?" 7:49)
- Model: the phone stand or any 1–2 hour part.
- Print it in Standard, then again switched to Ludicrous as soon as the first layer finishes (keep the first layer at normal speed).
- Shots: changing the speed mode on the screen or in the app, timelapses of both, then a card with both real times. If walls go thin or gappy in Ludicrous, film that close-up too, because it's the "gappy walls come right back" line.

## 8. First layer (optional, chapter "Cooling" 5:39)
- A slow first-layer squish close-up from the P2S camera at the start of any print above. A deliberately rushed first layer isn't needed; the script only tells viewers not to do it.

## Not ours, use with credit only
- CNC Kitchen layer strength results: redraw as our own motion chart from the published numbers, label it "Data: CNC Kitchen", and link the video in the description. No clips, stills or thumbnails from their video.

## Print order (about 10–12 hours of printer time, mostly unattended)
1. Test 3 (max flow) first, because tests 4 and 5 use its value.
2. Tests 1, 4, 5 and 6 can share plates in pairs, but ringing and cooling tests should each print alone so the head moves stay true to a single part.
3. Test 2, then test 7 last (the longest).

## Progress
- 2026-12-12: Max flow test run 1 on the P2S, green PLA, range 5-25 mm³/s: smooth the whole way, so the limit is above 25. Next run: start 15, end 40, step 0.5. Timelapse of run 1: I:\3d Print Related\video_2026-12-12_10-35-48.mp4 (use for the 'test prints a tower' line).
- ON HOLD 2026-12-12: the user's printer is busy with a 16 h+ customer order. Script approved and voiced (10:12); Shorts not written yet.
