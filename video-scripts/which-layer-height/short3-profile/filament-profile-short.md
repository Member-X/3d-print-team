# This Setting Changed My Print Time More Than Layer Height (Short, ~55 s)

Narration: one · Voice: ryan-uk-hd · Length: short · Style: motion (9:16, captions on)
Full video: ../which-layer-height.md
STATUS: fact-checked 2026-11-24 (Codex + Claude fact-checker/reviewer), fixes applied.
Data (Bambu Studio estimates, P2S 0.4, 0.20mm Standard, 40 x 40 x 20 mm block): Bambu PLA Basic (max volumetric 21, slow-down layer time 4 s) 0.20 = 13:14, 0.28 = 12:19; Generic PLA @BBL P2S (max volumetric 12, slow-down layer time 8 s) 0.20 = 19:25, 0.28 = 17:05. Apart from plate temperatures, those are the only two differences. Label every time chart "Bambu Studio estimate".

## HOOK
**[NARRATION]**
I picked one different option in Bambu Studio, and this plain block's estimated print time jumped by about six minutes. The layer height didn't change.
**[VISUAL]** Block; time bars 13:14 vs 19:25. Title: "+6 MINUTES".

## THE SETTING
**[NARRATION]**
The option was the filament profile. I switched from Bambu's PLA Basic profile to Generic PLA, with point two millimeter layers on both.
**[VISUAL]** Two profile cards: BAMBU PLA BASIC vs GENERIC PLA, "P2S · 0.4 mm nozzle".

## WHY
**[NARRATION]**
Each profile has a flow limit, called max volumetric speed. That's how much filament the hot end may melt each second. PLA Basic allows twenty one cubic millimeters a second. The generic profile allows twelve, and it slows small layers down more, so each one gets longer to cool. So everything prints slower.
**[VISUAL]** Two flow gauges, 21 and 12 mm³/s. Cooling slowdown threshold 4 s vs 8 s.

## LAYER HEIGHT
**[NARRATION]**
Then I tried point two eight layers on the generic profile. That only won back a little over two minutes. With PLA Basic, the same change saved less than a minute. On this block, the filament profile changed the time more than the layer height did.
**[VISUAL]** Bars 19:25 → 17:05. Pill: "PROFILE > LAYER HEIGHT".

## CLOSE
**[NARRATION]**
If there's a profile for your exact filament, use it, and check the time in the preview. The full layer height test is on the channel. Like, share and subscribe.
**[VISUAL]** Slicer preview time; like, share, subscribe.
