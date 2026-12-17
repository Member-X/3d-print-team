# I Sliced 12 Infill Patterns. Here's What Changed (Short, ~55 s)

Narration: one · Voice: ryan-uk-hd · Length: short · Style: motion (9:16, captions on)
Data: REAL Bambu Studio CLI slice ESTIMATES (P2S 0.4 nozzle, 0.20mm Standard @BBL P2S, Generic PLA, 20% sparse infill, 40×40×20 mm block, min layer time 8 s). Files: ../slices/out/<pattern>/plate_1.gcode ("model printing time", "total filament weight").
STATUS: fact-checked 2026-11-16 (Codex + Claude fact-checker + independent reviewer), fixes applied.
Full video: ../infill-patterns-truth.md

## HOOK
**[NARRATION]**
I sliced the same block in Bambu Studio with twelve different infill patterns. Same printer profile, same settings, twenty percent infill. Here's what the estimates showed.
**[VISUAL]** Twelve real slices pop into a grid. "SAME 40×40×20 MM BLOCK · 12 PATTERNS · SLICER ESTIMATES".

## MOST ARE ABOUT THE SAME
**[NARRATION]**
Most came out at about twenty minutes. Grid, rectilinear, triangles, cubic, even concentric. Adaptive cubic was a touch quicker, and it used less filament than plain cubic.
**[VISUAL]** Estimated time bars: most land around 20 min. Adaptive cubic 19.5 min, 11.3 g vs cubic 13.0 g.

## THE SLOW ONES
**[NARRATION]**
Three were slower. Cross hatch took about twenty-four minutes, gyroid about twenty-eight, and honeycomb about thirty. Those curves and turns can hold the nozzle back.
**[VISUAL]** Cross hatch, gyroid and honeycomb bars grow past the rest; nozzle traces their real paths.

## LIGHTNING
**[NARRATION]**
Lightning was the surprise. It used about half the filament of grid, seven grams instead of thirteen, but the estimate was about the same time. On a block this small, every layer gets a minimum time to cool, and the walls and solid layers take time too.
**[VISUAL]** Filament bars: lightning 7.4 g vs grid 13.2 g; time bars about equal. Tag: "MIN LAYER TIME".

## THE CATCH
**[NARRATION]**
Lightning is mainly there to hold up the top surfaces, not to reinforce the part. And this is one small block. A bulkier part spends more time on infill, so the gaps can grow. Check your own slicer's estimate.
**[VISUAL]** Lightning branches under a top surface. "ESTIMATES · ONE 40 MM BLOCK". The block grows in all three directions.

## CLOSE
**[NARRATION]**
The full video covers how to choose a pattern for the job. Like, share and subscribe for more.
**[VISUAL]** "FULL VIDEO ON THE CHANNEL"; like, share, subscribe.
