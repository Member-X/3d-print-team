# The Infill Pattern That Doesn't Alternate (Short, ~55 s)

Narration: one · Voice: ryan-uk-hd · Length: short · Style: motion (9:16, captions on)
Images: REAL Bambu Studio CLI slices (rectilinear alternates 45°/135°; aligned rectilinear 45° every layer). Times are slicer estimates: rectilinear 19:42, aligned 19:45 (../slices/out/*/plate_1.gcode).
STATUS: fact-checked 2026-11-16 (Codex + Claude fact-checker + independent reviewer), fixes applied.
Full video: ../infill-patterns-truth.md

## HOOK
**[NARRATION]**
Your slicer's plain line infill, often called rectilinear, turns ninety degrees on every layer. So if one direction follows a pull, like on a strap, roughly half the infill layers run across it.
**[VISUAL]** Real rectilinear layers flip back and forth; a pull arrow along a strap; the crossing layers dim.

## WHY IT MATTERS
**[NARRATION]**
A printed line carries a pull well along its own length. Across the lines, the joints between them carry it instead.
**[VISUAL]** A line pulled along its length (check), then across (warn).

## THE FIX
**[NARRATION]**
PrusaSlicer, Bambu Studio and Orca have a pattern called aligned rectilinear. It lays every infill layer the same way. Then set the infill angle, or turn the part on the plate, so the lines point along the pull. Check the preview. On my test block, the estimated print time barely changed.
**[VISUAL]** Real aligned rectilinear stack, all parallel. An "INFILL ANGLE" slider turns the lines to the pull arrow. "EST. 19:42 → 19:45".

## CURA
**[NARRATION]**
In Cura, pick lines and enter a single angle under infill line directions.
**[VISUAL]** Cura-style field: "Infill Line Directions [0]".

## THE LIMITS
**[NARRATION]**
It only changes the infill. On a thin strap, the walls carry a lot of the pull, so add walls first. It won't remove the risk of splitting between layers. And for loads from different directions, gyroid or cubic is a good starting point.
**[VISUAL]** "INFILL ONLY" · "WALLS FIRST". Layers peel apart under an upward pull. Real gyroid and cubic slices.

## CLOSE
**[NARRATION]**
The full video covers every main pattern. Like, share and subscribe for more.
**[VISUAL]** "FULL VIDEO ON THE CHANNEL"; like, share, subscribe.
