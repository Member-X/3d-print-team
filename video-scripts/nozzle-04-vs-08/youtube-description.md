# YouTube upload: 0.4 vs 0.8 Nozzle

## Title
0.4 vs 0.8 mm Nozzle: How Much Time Do You Actually Save?

## Title B (optional A/B test in Studio, Test & Compare)
I Swapped to a 0.8 Nozzle. It Wasn't 4x Faster.

## Description (paste everything between the lines)
---
A 0.8 nozzle lays down about four times the filament per millimeter of a 0.4, so how much faster does it really print? I designed two very different phone stands in Layerling, a free CAD program that runs in your browser, and sliced each with a standard 0.4 and a 0.8 High Flow hot end on Bambu's own profiles. The slicer said both would save about 45%. Then I printed the truss stand with both nozzles to check.

What's in it: the slicer estimates, the Line type breakdown that shows where the time goes (walls vs infill vs travel), the extra filament the 0.8 uses, the real print times, and the detail the bigger nozzle loses (a groove test from 0.4 to 1.6 mm and raised lettering).

Results (Bambu P2S, PLA, Bambu's 0.20 mm Standard profile on the 0.4 and 0.40 mm Standard on the 0.8 High Flow)
- Wave stand, slicer estimate: 2:13 vs 1:13 (−45%)
- Truss stand, slicer estimate: 1:57 vs 1:03 (−46%), about 7 min prep included
- Truss stand, real print (job history): 2:03 vs 1:06, a 57 min saving
- Truss filament: 50.19 g vs 70.61 g (about +40%), $0.80 vs $1.13
- Truss Line type: walls 48.5 → 29.7 min, sparse infill 25.4 → 6.3 min, travel 23.1 → 14.7 min
- Standard (non High Flow) 0.8 on the truss: about 1h 12m of printing vs 56 min with the High Flow (slicer estimate)

Rule of thumb: the more of a part is infill, the more a big nozzle saves. On wall-heavy parts, expect something nearer half. Check Line type in your slicer before you swap.

Swapping safely: unload the filament, let the hot end cool to room temperature, switch off and unplug the printer, and follow the hot end guide for your printer. Then set the nozzle (and High Flow) on the printer and in the slicer, and run a flow dynamics calibration.

Mentioned in this video:
0.2 vs 0.4 vs 0.6 vs 0.8: Which Nozzle Should You Use? https://youtu.be/W68Sat_Qiso
0.12 vs 0.2 vs 0.28: Which Layer Height Should You Use? https://youtu.be/7bGrp2ZyKPQ
Layerling: https://layerling.com

Chapters
0:00 Intro
0:26 What I built
0:40 Stand one: the wave
1:20 Stand two: the truss
2:13 Checking the phone and cable
2:53 Print check with two nozzles
3:27 Why a bigger nozzle is faster
4:25 What the slicer said
4:58 Where the time goes
5:53 The filament cost
6:36 The real times
6:59 Where the detail went
7:29 Is it still a good stand?
7:53 When to use each
8:49 Swapping nozzles
9:29 Outro

What would you print with a 0.8? Tell me in the comments. If this helped, like, share and subscribe.

#3dprinting #nozzle #bambulab
---

## Tags (paste into the Tags box, comma separated)
0.8 nozzle, 0.4 nozzle, 0.4 vs 0.8 nozzle, nozzle size, high flow hotend, Bambu Lab P2S, print time, faster 3D printing, 3D printer nozzle, line width, volumetric speed, slicer estimate, Bambu Studio, Layerling, free CAD, phone stand, PLA, 3D printing tips

## Notes
- Narrator: Ryan HD (ryan-uk-hd). Voiceover 9:57. Category: Science & Technology (28).
- Edit: Layerling footage (layerling-recorder/nozzle-long.mjs) + slicer/job-history screenshots + the user's photos (Footage/v2) in Remotion (animation-studio/src/nozzle/NozLong.tsx). Sound: GrowKaz mixer (projects/noz-mix), sound effects only, no music.
- Fact-checked: Codex + Claude + reviewer (v2), Claude targeted check of the real-print lines 2026-12-01 (factcheck-claude-v3.md). Codex re-check of the final lines not run (usage limit).
- No close-ups of the wave print (wide timelapse only).
