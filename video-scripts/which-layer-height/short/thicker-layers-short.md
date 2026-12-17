# Why 0.28 Layers Barely Sped Up My Print (Short, ~55 s)

Narration: one · Voice: ryan-uk-hd · Length: short · Style: motion (9:16, captions on), real Bambu Studio slices
Full video: ../which-layer-height.md
STATUS: fact-checked 2026-11-24 (Codex + Claude fact-checker/reviewer), fixes applied.
Data: Bambu Studio estimates, P2S 0.4, 0.20mm Standard with only layer height changed, Bambu PLA Basic (max volumetric speed 21, slow_down_layer_time 4 s). Dome 0.20 12:50 → 0.28 9:47; block 0.20 13:14 → 0.28 12:19 (11.56 g → 12.29 g). G-code: block infill/walls at the 21 mm³/s cap at 0.20 and 0.28; dome ~10-15 mm³/s, slowed by minimum layer time. Label every time chart "Bambu Studio estimate".

## HOOK
**[NARRATION]**
Less than a minute. That's all point two eight millimeter layers saved on this plain block, out of thirteen, in Bambu Studio's estimate.
**[VISUAL]** Block, time bars 0.20 13:14 vs 0.28 12:19. Title: "THICKER = 55 S FASTER?"

## THE DOME
**[NARRATION]**
On a small dome, the same change cut almost a quarter of the time. The block ran into a limit the dome never reached.
**[VISUAL]** Dome bars 12:50 vs 9:47.

## THE LIMIT
**[NARRATION]**
Every filament profile has a max volumetric speed. It's how much filament the hot end is allowed to melt each second. For Bambu's PLA Basic, it's twenty one cubic millimeters a second. A thicker layer puts down more filament per millimeter, so once you hit that limit, the nozzle just moves slower.
**[VISUAL]** Flow gauge "Profile flow limit: 21 mm³/s"; thin vs thick line.

## WHY THE BLOCK
**[NARRATION]**
The block is mostly infill and walls, and at point two those were already running at that limit. Its top and bottom skins also got thicker, so it used a little more filament. The dome's small layers print slowly so each one can cool, so it never hit the limit, and fewer layers saved time.
**[VISUAL]** Gauge pinned; "Top skin: 1.0 vs 1.4 mm"; dome with a cooling timer.

## CLOSE
**[NARRATION]**
Slice your part at both heights and check the time before you give up quality. The full layer height test is on the channel. Like, share and subscribe.
**[VISUAL]** Time bars; like, share, subscribe.
