# Fact-check: Stencil bridges + Support rib Shorts (Claude, 2026-12-15)

Scope: the [NARRATION] blocks of the three Shorts. Layerling claims were checked against the source at `C:\Users\steve\layerling\apps\web\src\lib\` (stencilBridgeTool.ts, stencilBridges.ts, supportRib.ts, components/workplane/SecondaryToolbar.tsx) and the Long's header facts. General printing claims were checked against the Long's earlier reports (factcheck-claude.md, factcheck-openai.md, review-independent.md). No script file was edited.

**Summary.** Nothing in any of the three Shorts is wrong about Layerling. Every tool default and step matches the code. Nothing needs a MUST FIX. Five SHOULD FIX items, all about framing:
1. Short 2's hook claims the rib is why the hook stayed up. Say what the footage shows instead.
2. Short 2 drops the "starting point" hedge on the 45-degree rule.
3. Short 2 leaves out the first-layer setting.
4. Short 1 says "any font".
5. Short 3's sugar line comes with no lead-in.

All three Shorts stay under 185 words with the fixes in (about 160, 175 and 150). None asks for likes or subscribes. Each one ends on its hook's item.

---

## Short 1: Letters That Keep Their Middles (about 158 words now)

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1.1 | Cutting BOOK through a plate makes the middles of the O's and the B fall out | VERIFIED. The pieces are islands. In real life they stay behind when you lift the stencil. "Fall straight out" is fine for a hook, and the Long uses the same wording. | stencilBridges.ts:2-8 (a part inside a hole); factcheck-claude.md #2 |
| 1.2 | Stencil bridges is in Split and Shape | VERIFIED. It's in the same toolbar section ("shape") as Split, Mold and Cookie cutter. | SecondaryToolbar.tsx:1253-1258 |
| 1.3 | It looks at the plate from above and finds every piece inside a hole | VERIFIED | stencilBridgeTool.ts:161-199 (bodies seen from above); stencilBridges.ts:6-8 |
| 1.4 | BOOK = four islands | VERIFIED for a normal font: 2 in the B, 1 in each O, 0 in the K. Make sure the font used on screen really has those counters. | factcheck-openai.md (math table); Long header |
| 1.5 | Each island gets two bridges by default, spread around and turned to keep them short | VERIFIED. Default count is 2 (range 1 to 4), spread evenly and turned so together they're as short as possible. One caveat: a blocked direction gives an island fewer bridges, so the "8 BRIDGES" label must match what the panel actually says. | stencilBridgeTool.ts:37; stencilBridges.ts:10-12, 439-442 (per factcheck-claude.md #4) |
| 1.6 | "So you can keep any font you like" | NEEDS FIX (SHOULD FIX). "Any" goes too far. Hairline or very tight fonts can have gaps narrower than the bridge width, and then the panel reports parts it can't reach. The Long says "the font you like". | messages / unreachable-parts line (Long header); Long line 31 |
| 1.7 | Default width is 1.5 mm | VERIFIED for the 3D tool (range 0.5 to 5 mm). Note that the DXF/SVG export uses its own default of 1 mm, which doesn't matter for this Short. | stencilBridgeTool.ts:33-37; stencilBridges.ts:25 |
| 1.8 | 1.5 mm is a good start with a 0.4 nozzle | VERIFIED as reasonable advice. It's about 3 to 4 line widths, so it prints solidly. It's advice, not a rule, and the Long frames it the same way. | Long line 48; factcheck-claude.md |
| 1.9 | Thinner hides better, but too thin can snap when you peel it off | VERIFIED as a general rule | Long line 48 |
| 1.10 | Bridges are plain boxes grouped with the plate, so you can move or delete them | VERIFIED | stencilBridgeTool.ts:14-15, 115-135 (box asset) |
| 1.11 | The full video also covers the support rib | VERIFIED. It's in the Long, 5:35 to 9:40. | Long |

**Fixes**
- 1.6 SHOULD FIX. Replace: "So you can keep any font you like, not just a stencil font." with: **"So you can keep the font you like, not just a stencil font."** (same length)
- OPTIONAL: the Short never says Layerling is free. Replace "In Layerling, select the plate," with **"In Layerling, the free browser CAD app, select the plate,"** (+5 words, still about 163).
- OPTIONAL (visual): put the "8 BRIDGES" label straight from the panel's own count (same caveat as the Long).

Framing: fine. It ends on BOOK, the hook's item. No call to action.

---

## Short 2: A Thin Rib That Stops Tilted Prints Tipping Over (about 165 words now)

| # | Claim | Verdict | Source |
|---|---|---|---|
| 2.1 | Hook: "printed tilted on one thin edge, and a rib this thin kept it standing" | NEEDS FIX (SHOULD FIX). "One thin edge" is fair everyday language for a flat strip about 2 mm wide. But the real print stands on a flat strip of about 4 x 20 mm, not a knife edge, and a viewer who looks closely will see that. "Kept it standing" claims the rib caused the hook to stay up. That's UNVERIFIABLE because there was no print without the rib to compare, and a strip that size might have stayed up anyway, especially with a brim. The footage proves the hook printed tilted with the rib and stayed steady. Using the real number is also stronger, since the channel review asks for numbers on screen. | Brief (printed hook stands on ~2 mm strip); review 2026-12-05 (numbers on screen) |
| 2.2 | Tilting drops the overhangs under ~45 degrees, "so it can print without supports" | NEEDS FIX (SHOULD FIX). The Long was changed on fact-check advice to call 45 degrees "a common starting point" and to say filament, cooling and shape set the real limit. The Short drops that hedge. | Long line 79; factcheck-claude.md (overhang section) |
| 2.3 | Standing on one edge, it can wobble or tip as it gets taller | VERIFIED. "Can" is properly hedged. | Long line 80; supportRib.ts:10-11 |
| 2.4 | Select the part, pick Support rib from Split and Shape, click the lower face | VERIFIED. It needs one solid selected. The face must lean 15 to 75 degrees, be flat and reach the bed, but the Short can leave that out. | SecondaryToolbar.tsx:1255; supportRib.ts:21-22; Long header |
| 2.5 | Thin triangle on an oval foot | VERIFIED. The rib is 2 nozzle lines thick (0.8 mm) on an oval plate 8 mm wide. | supportRib.ts:11-13, 56-70, 284-288 |
| 2.6 | Slope a tiny gap from the part | VERIFIED. The gap is half a line, 0.2 mm with a 0.4 nozzle. | supportRib.ts:28, 123, 313-315 |
| 2.7 | Every 3 mm, a bridge one layer high reaches across into the part | VERIFIED. bridgeSpacing is 3 by default, rounded to whole layers. Each bridge is one layer high and one line wide. bridgeGap is 0 by default, which means it reaches into the part. The first bridge sits just above the foot, at about 0.4 mm, then every 3 mm after that. | supportRib.ts:14-15, 36, 61, 65, 336-353 |
| 2.8 | Lean toward it and the slope catches it; tip away and the bridges hold it | VERIFIED as the design intent | supportRib.ts:12-17 (code comment); Long line 90 |
| 2.9 | Match the nozzle and layer height to your slicer; use a fixed layer height | NEEDS FIX (SHOULD FIX). Leaves out the first layer. Bridge heights are worked out from firstLayer + n × layerHeight. If the slicer's first layer is different (0.25 vs 0.2, for example), every bridge moves off its layer and can disappear. The Long says "nozzle, layer height and first layer". | supportRib.ts:30-32, 341; Long line 91 |
| 2.10 | Snap or clip the rib off once it cools | VERIFIED. The Long says PLA snaps and PETG bends, so use flush cutters. | Long line 118 |
| 2.11 | The full video also covers stencil bridges | VERIFIED | Long |
| 2.12 | Close: "standing steady on its rib" | VERIFIED only if the last shot shows the hook still on its rib. The VISUAL says "printed hook on the bed". Make sure the rib is in the shot, or change the line. | VISUAL line 29 |

**Fixes**
- 2.1 SHOULD FIX. Replace the hook with: **"This hook printed tilted, on a strip just two millimeters wide, and this thin rib held it steady. Here's how it's made."** (about the same length). Add an on-screen label: "2 MM WIDE BASE". If you want to keep "edge": **"This hook printed tilted on a two-millimeter edge, braced by a rib this thin. Here's how it's made."**
- 2.2 SHOULD FIX. Replace: "Tilting the hook drops its overhangs under about forty-five degrees, so it can print without supports." with: **"Tilting the hook drops its overhangs under about forty-five degrees, a common starting point for printing without supports."** (+3 words)
- 2.9 SHOULD FIX. Replace: "Match the nozzle and layer height to your slicer, and use a fixed layer height." with: **"Match the nozzle, layer height and first layer to your slicer, and use a fixed layer height."** (+3 words)
- 2.12 SHOULD FIX (visual), or change the line: if the rib has already been removed in the last shot, use **"Here's the hook, printed tilted and standing steady."** Better still, keep the rib in the shot so the Short ends on the hook's item, the hook with its rib.
- OPTIONAL, important to viewers but costs words: automatic supports can fill the gap. Add to PRINT: **"Leave auto supports off unless something else needs them."** (+9 words, total about 180, still under the 185 cap).
- OPTIONAL: on-screen label "FACE: 15–75° · FLAT · REACHES THE BED" during HOW (no narration).

Framing: the "won't tip over" cover text is a promise. With 2.1 fixed, the Short shows that promise rather than claims it. No call to action. It ends on the hook.

---

## Short 3: Print a Stencil for Paint, Spray or Cake (about 143 words now)

| # | Claim | Verdict | Source |
|---|---|---|---|
| 3.1 | 3D printed stencils work for paint, spray paint and powdered sugar on a cake | VERIFIED. All three are standard stencil uses, and printed stencils are common for brush, sponge and spray. The cake use depends on 3.10. | factcheck-claude.md #16; factcheck-openai.md (cake stencil row) |
| 3.2 | Print it flat on the plate | VERIFIED | Long line 68 |
| 3.3 | Try about 1 mm thick for a flat surface, and test | VERIFIED as a sensible starting point. Prusa shows stencils down to 0.4 mm, and Layerling's pattern plate default is 1.6 mm. "Test it" covers the rest. | factcheck-claude.md #14 (Prusa link; pattiesSettings.ts:42) |
| 3.4 | A thinner stencil hugs the surface, so less paint creeps under | VERIFIED as general practice | factcheck-claude.md #14; Long line 69 |
| 3.5 | PLA stays stiff; PETG bends more, so go thinner and use PETG for a curved pot | VERIFIED in general. PETG is less stiff than PLA (lower modulus on common data sheets). A flat stencil will only wrap around single curves like a cylindrical or tapered pot, not domes. "Pot" fits that. | factcheck-claude.md #14; Long line 69 |
| 3.6 | Lay it bed side down and tape it flat | VERIFIED. The bed side is the flattest face. The Long says the same. | Long lines 51, 70 |
| 3.7 | Use very little paint and dab straight down | VERIFIED. This is standard advice for keeping paint from creeping under the edges. | Long line 70 |
| 3.8 | Spray: a few light coats beat one heavy one, outside or well ventilated | VERIFIED. The Long also says "follow what the can says", which the Short leaves out. That's fine for a Short. | Long line 70 |
| 3.9 | "The sugar touches the stencil too, so check your filament and printer first" | NEEDS FIX (SHOULD FIX, clarity and safety). The idea is right and matches the Long after its fact-check. But in the Short it comes straight after the spray-paint line, with no "for cake" lead-in, so it's unclear what "the sugar" means. It also doesn't say what to check for. "Printer" here means things like a brass nozzle that may contain lead, and "food safe" is the plain word viewers will look for. | Long line 71; factcheck-openai.md #9; Prusa food-safe guide https://help.prusa3d.com/article/food-safe-fdm-printing_112313 |
| 3.10 | The full video shows how to keep O and B from losing their middles | VERIFIED. Covered in the Long, 1:05 to 4:30. Every tip in this Short is also in the Long's 4:30 to 5:35 section. | Long |

**Fixes**
- 3.9 SHOULD FIX. Replace: "The sugar touches the stencil too, so check your filament and printer first." with: **"For cake, the sugar touches the stencil too, so check your filament and printer are food safe first."** (+5 words, total about 148)
- OPTIONAL, wording: the hook says "works" twice. Replace "Here's how to print one that works." with **"Here's how to print a good one."**
- OPTIONAL, honesty of the footage: the Pexels clips in the hook and USE sections almost certainly show store-bought stencils, not 3D printed ones, while the narration says "a 3D printed stencil works for...". A small on-screen "STOCK FOOTAGE" or "EXAMPLE" tag next to the credit stops viewers from reading the clips as printed-stencil proof.
- OPTIONAL: add "and follow the can" after "well ventilated" (+4 words).

Framing: it ends on the BOOK stencil. The hook's item is "a 3D printed stencil", so that works. No call to action. The "even powdered sugar on a cake" in the hook is balanced by the food-safety line, once 3.9 is fixed.

---

## Missing items a viewer might expect (not required)
- Short 1: engraved (not cut-through) text gets no bridges. Not needed, because the Short shows cut-through text. The Long covers it.
- Short 2: the face rules (15–75°, flat, reaches the bed) and turning off auto supports. Both are in the Long. Auto supports is the more useful of the two, and it's offered above as OPTIONAL.
- Short 3: washing a food stencil and the layer lines that trap powder. The Long passes this to the food-safe video. With the 3.9 fix, the Short at least names "food safe".

## Grades at a glance
- MUST FIX: none.
- SHOULD FIX: 1.6 ("any font"), 2.1 (hook: real strip size, no rib-caused-it claim), 2.2 (45° hedge), 2.9 (first layer), 2.12 (rib visible in the final shot, or change the line), 3.9 (cake lead-in + "food safe").
- OPTIONAL: say "free" (Short 1), panel-matched bridge count label, auto supports off and face-rule label (Short 2), "works" repeated, stock-footage tag, "follow the can" (Short 3).
