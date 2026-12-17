# Fact-check: layerling-stencil-bridges-support-rib (Claude)

Checked 2026-12-14 against Layerling source at `C:\Users\steve\layerling` (root package.json `"version": "1.202.0"`) plus web sources. Only [NARRATION] is graded; VISUAL notes are flagged where the footage would contradict the code.

Paths below are relative to `C:\Users\steve\layerling\apps\web\src\`.

## Summary

- **MUST FIX (3):** "the rib never touches your part" (it's joined by bridges), "position appears only when lower" (it's always shown), "PETG is a stiff filament" (contradicts the script's own PLA/PETG line).
- **SHOULD FIX (7):** the Height field is a slider, not an empty box. The bridge-end gap needs a wider "Gap to the part" (the default 0.2 fails on a 45-degree face). "All the holding is done by bridges". "The other way" has nothing to refer to. Tilted layers run diagonally, not "along" the hook. The slice-preview "one clean line" is only sure with a bridge-end gap. The Pattern plate hole filling applies to your own picture.
- **OPTIONAL:** a handful of wording and precision tweaks.
- All suggested replacements are about the same length (net change roughly +40 words). The Long stays above 1,750 words.

---

## Claim-by-claim

### 1. Ribbon group, right-click, Ctrl+K: VERIFIED
- Both tools are in section "shape" = `editor.section.splitShape` "Split & shape" (`components/workplane/SecondaryToolbar.tsx:204, 1255-1256`; `lib/messages.en.ts:6181`). Mold is in the same group (`SecondaryToolbar.tsx:1258`), so "the same one we used for molds" is right.
- Right-click: both appear in the context menu (`components/LayerlingEditor.tsx:27605, 27610`). Ctrl+K: `messages.en.ts:1640` (stencil) and `:2347` (support rib); the palette is Ctrl+K (`messages.en.ts:339`).

### 2. Letters with islands: VERIFIED, with OPTIONAL additions
- "e" is correct: its closed eye is an island. "4" is closed in most sans fonts (Arial, Helvetica) and open in some, which "depending on the font" covers.
- The script says each listed capital "has one". B has two, and so do 8 and a double-storey g (bowl plus closed lower loop). The script only claims "one" for A D P Q R, which is right.
- Missing: symbols such as @, &, % and #, which also leave islands. OPTIONAL replacement:
  > "In lowercase, a, b, d, e, g, o, p and q, the numbers 0, 4, 6, 8 and 9, and symbols like @ and &, depending on the font."

### 3. Stencil fonts draw gaps ("crates and signs"): VERIFIED
This is common knowledge: military and shipping crate stencil lettering. Stencil Stop has an article on connecting stencil gaps: https://stencilstop.zendesk.com/hc/en-us/articles/40407710739860-How-to-Connect-Stencil-Gaps

### 4. Panel wording, BOOK = 4 islands, 8 bridges: VERIFIED (with a caveat)
- Status while it works: "Looking for parts that would fall out …" (`messages.en.ts:2198`). Then "{parts} parts would fall out; {count} bridges hold them." (`:2199`).
- Each island is handled separately and gets `count` bridges (`lib/stencilBridges.ts:10-11, 431-451`).
- B's two counters are in separate holes, so 4 islands × 2 = 8 is expected.
- Caveat: if a direction is blocked, that island gets fewer bridges (`stencilBridges.ts:439-442`). Islands that only hold each other get an extra bridge (`:452-473`). The on-screen count is the real number, so the VISUAL should show what the panel actually says.

### 5. "From above like a cutter/laser"; spread round, turned shortest: VERIFIED
- From above: `lib/stencilBridgeTool.ts:11-13, 189-198`.
- Spread evenly and turned so their total length is shortest: `stencilBridges.ts:10-11, 433-445`. It starts upright "as stencil letters have them" and only switches to another angle if that is clearly shorter.
- "Short bridges print cleaner and hide better" is reasonable opinion.

### 6. Engraved text gets no bridges: VERIFIED (wording OPTIONAL)
- Code: `stencilBridgeTool.ts:15-16`.
- The panel says: "Nothing here would fall out: seen from above, no part lies inside a hole. Let the text go right through the plate." (`messages.en.ts:2213`).
- The script's "the panel tells you nothing needs holding" is a paraphrase. OPTIONAL replacement:
  > "If you try it on that, the panel tells you nothing here would fall out, and to let the text go right through the plate."

### 7. Settings
- **Width:** default 1.5 mm, range 0.5 to 5 mm (`stencilBridgeTool.ts:33-37`). VERIFIED. "With a 0.4 nozzle, 1.5 is a good place to start" is reasonable: about 3 to 4 extrusion lines, sturdy enough to survive peeling.
- **Bridges per part:** 1 to 4, default 2 (`:35, :37`). VERIFIED. With 2 they sit 180 degrees apart (`stencilBridges.ts:433`), so "holds it from both sides" is right.
- **Height "leave it empty": NEEDS FIX (SHOULD FIX).** Height is a slider, not an empty box. It opens at the plate's full thickness (null = full, shown at its max) (`components/workplane/StencilBridgePanel.tsx:52-53, 106-115`). Replacement:
  > "Height is how thick each bridge is. It starts at the full thickness of the plate."
- **"Make it lower, and the last setting appears: position": NEEDS FIX (MUST FIX).** The Position buttons are always on the panel; they are rendered with no condition (`StencilBridgePanel.tsx:117-133`). They only change anything once the bridge is lower than the plate (`stencilBridgeTool.ts:105-109`). Replacement:
  > "Make it lower, and the last setting, position, starts to matter. It puts the lower bridge at the bottom, the middle, or the top of the plate."

### 8. Raised bridge lets paint creep under and soften the gap: VERIFIED in principle, hedged correctly
- Prusa's airbrush-stencil article: "if the stencil lifts just a tiny bit from the surface, you'll end up with slightly diffused outlines", and "lift the stencil a bit higher… diffused blotches". https://blog.prusa3d.com/airbrushing-tricks-with-3d-printed-stencils_136901/
- Raised-connector printed stencils exist: Jeremy S. Cook, "3D-Printed Spray Paint Stencil with Raised Connectors" (Medium) https://medium.com/@JeremySCook/3d-printed-spray-paint-stencil-with-raised-connectors-a216e1032da1 . The page returned 403 to the fetch tool; only its title and search snippet were seen.
- The script's "test it on scrap" hedge is the right framing.
- **Missing fact (SHOULD FIX, adds about 15 words):** "top" only means raised if the stencil is laid down the way it printed, bed side against the work. Add after "...soften that gap.":
  > "That's with the stencil laid down bed side first, so a top bridge is the one held off the surface."

### 9. Parts it couldn't reach, make narrower: VERIFIED
- `messages.en.ts:2200` "{count} parts cannot be reached at this width." and `:2214` "...Make the bridges narrower."
- VISUAL note: with one part the panel literally reads "1 parts cannot be reached at this width." (plural bug in the string). Don't caption it as "1 PART CANNOT BE REACHED" as if quoting it, or report the bug.

### 10. Plain boxes grouped with the plate; move, delete, copy; re-run replaces: VERIFIED
- `stencilBridgeTool.ts:13-16, 79-102, 118-153`. Status message: "The {count} bridges made before are replaced." (`messages.en.ts:2201`).
- Caveat (OPTIONAL): it only replaces inside a plain group, not one with a twist, edge treatment, texture and so on (`stencilBridgeTool.ts:86-94`). It removes every box flagged as a stencil bridge. Copies of a bridge probably keep that flag (not tested), so hand-copied bridges may be swapped out too.

### 11. DXF and SVG export bridges: VERIFIED, with missing detail (OPTIONAL)
- The checkbox is "Bridges for parts that would fall out" (`messages.en.ts:6055`; `components/workplane/TopActionPanel.tsx:1146-1171`). It is OFF by default (`TopActionPanel.tsx:226`).
- Export defaults differ from the tool: width 1 mm, 2 per part (`stencilBridges.ts:25`). Width choices are 0.5 / 0.8 / 1 / 1.5 / 2 / 3 mm.
- DXF offers it in its views. SVG offers it only in the Silhouette view (`TopActionPanel.tsx:750, 763`).
- OPTIONAL replacement:
  > "...Layerling's DXF and SVG export has a bridges tick box that adds them for you there too."

### 12. Pattern plate stencil mode, dots/flowers/stars, own picture, fills holes: MOSTLY VERIFIED, one SHOULD FIX
- Stencil mode exists and is the default (`lib/pattiesSettings.ts:36, 49`).
- Patterns include "Dots and stars" and "Flowers" (`messages.en.ts:8015-8016`); "Star" is also a motif (`:8110`). So "stars" is fine.
- Name: the library item is "Patties", with the subtitle "Pattern plate / Stencil" (`messages.en.ts:8011-8012`). "Pattern plate" is acceptable, but the tile title viewers will search for is "Patties".
- **Hole filling (SHOULD FIX):** filling holes is documented for your own figure, from a drawing or picture (`messages.en.ts:8115`; `lib/pattiesMotifShapes.ts:83-87`), not for every pattern. Replacement:
  > "Want a pattern instead of words? The Patties pattern plate in the shape library has a stencil mode, with dots, stars, flowers and more, or a picture of your own. With your own picture, it fills in any holes inside the figure, so there's nothing to fall out in the first place."

### 13. Printing: bottom/full bridges on bed, middle/top bridged: VERIFIED
- Geometry: `stencilBridgeTool.ts:105-109`. A middle or top bridge spans between the plate and the island, both of which rise from the bed. That is a classic short bridge, and slicers handle short bridges without support.

### 14. Thin plate sharper; 1 to 2 mm range; PLA stiff vs PETG bends: VERIFIED / reasonable
- Prusa uses printed stencils as thin as 0.4 mm (2 layers), and 2 to 3 layers when stiffness matters (Prusa link above). Layerling's own pattern plate default is 1.6 mm (`pattiesSettings.ts:42`). 1 to 2 mm is a sensible all-round range for brushing or dabbing, where it has to survive handling.
- PETG flexes more than PLA: a MakerWorld stencil maker notes PETG flexes and cleans more easily than PLA, which is stiffer (https://makerworld.com/en/models/3012386).
- OPTIONAL softening, for accuracy:
  > "Around one to two millimeters is a good range for brushing; for spray, you can go thinner."

### 15. Painting tips: VERIFIED
Use very little paint, dab straight up and down rather than sweeping, and tape the stencil or hold it flat.
- https://www.lauraradniecki.com/how-to-stencil-the-right-way
- https://www.testors.com/inspiration/tips-and-techniques/design-tips-and-trends/stenciling/
- https://www.favecrafts.com/Painting/How-to-Paint-Stencil-Brush-Painting-Techniques-from-Stencil1/amp

"Light coats" for spray: the MakerWorld spray-stencil plate recommends light coats from 20 to 30 cm (https://makerworld.com/en/models/3012386). This is standard aerosol guidance.

### 16. Powdered sugar/cocoa stencils; food-safe video: VERIFIED framing
Cake stencils for icing sugar and cocoa are standard. The hand-off to the food-safe video is appropriate, and no food-safety claim is made.

### 17. Why tilt the hook: PARTLY NEEDS FIX (SHOULD FIX)
- "Lying flat… needs supports" only holds for a hook whose curl rises out of the flat plane. A flat-profile J-hook lying on its side needs no support at all. "Take this hook" makes it specific, so it's OK as long as the footage shows a hook that does need it.
- "Layers run along the hook instead of across it" is overstated. At about 45 degrees the layers run diagonally through the bend. That is much better than straight across, but not "along".
- 45-degree overhang rule: https://www.snapmaker.com/blog/45-degree-rule-3d-printing/
- 45-degree tilt for layer strength: https://sparklab.unbc.ca/?p=761
- Replacement:
  > "Tilt it over onto one edge, and nothing hangs out at more than about forty-five degrees, so it prints without supports, and the layers cross the bend at an angle instead of straight across it, which is much stronger."

### 18. Wobble, tipping; brim doesn't stop rocking: VERIFIED, with an OPTIONAL wording tweak
- Tall, narrow parts get knocked loose or over by the nozzle; a brim aids adhesion, and temporary bracing is the fix: https://scienceinsights.org/how-to-3d-print-tall-thin-objects-without-them-falling-over/ and the Prusa forum thread https://forum.prusa3d.com/forum/english-forum-original-prusa-i3-mk4s-how-do-i-print-this/trouble-printing-tall-131mm-and-narrow-part
- "The nozzle bumps it on every layer" is a little strong. OPTIONAL:
  > "As it gets taller, every pass of the nozzle pushes on it a little, and it starts to wobble."

### 19. Slicer supports use a lot of filament and mark the face; the rib uses a fraction: PLAUSIBLE, check the numbers
This is true in general. "A fraction" must match the CLI gram counts the VISUAL plans to put on screen. Confirm the numbers before voicing. If tree supports come out close to the rib, change it to "far less filament".

### 20. Rib geometry: VERIFIED
- Triangle with its foot on the bed, an upright back, and a slope a gap off the face; oval plate under it (`lib/supportRib.ts:9-17, 252-311`).
- The "no corners to curl" reasoning matches Layerling's own Rib-shape hint: "An oval foot has no corners that could lift off the bed as the plastic cools." (`messages.en.ts:4828`).

### 21. Bridges every 3 mm, one line wide, one layer high; which way each piece holds: NEEDS FIX (SHOULD FIX)
- Dimensions verified: spacing 3 (`supportRib.ts:61`), width = nozzle, height = layer height, placed on exact layers (`:122-126, 336-357`). They run only up to the rib's height, not the whole part (`:344-346`).
- Code logic (`supportRib.ts:13-17`): the rib does not touch the part. If the part leans toward the rib, it closes the small gap and the rib catches it. The bridges hold it "from tipping the other way", away from the rib.
- The script's "That's what stops the part from leaning the other way" has nothing to refer to, because no first way was ever mentioned. Replacement:
  > "That's what ties them together. If the part leans towards the rib, the rib catches it across that tiny gap. If it leans the other way, the bridges hold it back."

### 22. Match nozzle/layer/first layer; bridges on exact layers: VERIFIED (one wording issue, SHOULD FIX)
- Settings: `supportRib.ts:28-32, 94-95, 341`. Status hint: "Set the nozzle, the layers and the rib's height." (`messages.en.ts:2222`). If the numbers don't match, a 1-layer bar can straddle two slicer layers and come out thin, doubled or missing. "Land between layers" is fair shorthand.
- "So the slicer prints each one as one clean line" is only sure with a bridge-end gap. At gap 0 the bar merges into the part's and rib's outline on that layer, and the slicer may run perimeters around it as a thin neck. Layerling's own reason for the gap option: "the slicer prints each as a path of its own" (`messages.en.ts:2175`; `supportRib.ts:15-17`). Replacement:
  > "Layerling places every bridge on an exact layer, so the slicer prints each one in a single layer."

### 23. Rib height default half way; "taller holds better, longer to snap off"; spacing rounded to whole layers: VERIFIED / reasonable
- Half way up the face, rounded to 0.5 mm (`supportRib.ts:216-220`). Spacing rounded to whole layers (`:340`). The panel shows the rounded spacing (`components/workplane/SupportRibPanel.tsx:57`).
- "Takes longer to snap off" is reasonable: a taller rib has more bridges. OPTIONAL clearer version:
  > "Taller holds better, but means more bridges to snap and a bit more filament."
- "Bridges every sets how far apart they are" is awkward for TTS. OPTIONAL:
  > "The 'Bridges every' setting is how far apart they are, rounded to whole layers."

### 24. Thickness / gap / bridge width follow the nozzle (2 lines, half a line, 1 line): VERIFIED
- `supportRib.ts:120-127`. Hint: "Follows the nozzle and the layers until you set it yourself." (`messages.en.ts:2180`). The settings are under "More settings" (`SupportRibPanel.tsx:92-96`).

### 25. Gap at the bridge ends: VERIFIED, with an important missing caveat (SHOULD FIX, and MUST for the VISUAL)
- 0 means the bridge reaches into the part. A value above 0 stops it short, and the slicer prints it as its own path, held by the squash of the line (`supportRib.ts:15-17, 41-45`; `messages.en.ts:2175`). The "squash" idea follows Clough42's breakaway supports (code comment). Real-world grip depends on the slicer and the filament.
- **Catch:** the panel refuses an end gap that is too wide for "Gap to the part" (`supportRib.ts:236`; `messages.en.ts:2191`). Let `gap` be "Gap to the part" and `θ` the face's slope. The limit is `bridgeGap <= gap / sin(θ) - 0.1`.
  - With the default gap 0.2 mm and a 45-degree face, the maximum is about 0.18 mm.
  - So the VISUAL "Bridge gap 0 → 0.2" on a 45-degree hook will show the error "The bridges would end inside the rib…".
  - The hint itself says "Make the gap to the part wider with it."
- Replacement (adds about 15 words):
  > "Set a small gap, and widen the gap to the part a touch with it, and the bridges stop just short of the part."
- Either widen "Gap to the part" in the demo (for example to 0.3) or use an end gap of 0.15.

### 26. Bundle with part on by default; move together; slicer side by side: VERIFIED
- `supportRib.ts:52-53, 70`; `messages.en.ts:2182`.

### 27. Limits: VERIFIED
- 15 to 75 degrees from the bed (`supportRib.ts:73-75, 157-159`).
- Too flat: "a rib cannot stand under it". Too steep: "needs no rib" (`messages.en.ts:2187-2188`).
- Curved: "Click a flat lower face; with a rounded bottom edge, the flat face above the rounding." (`:2221`).
- Part on the bed: "Drop it onto the workplane first" (`:2193`; `supportRib.ts:331`).
- **Missing (OPTIONAL):** the face must also reach down to the bed. At a rounded or chamfered edge it may stop up to 3 mm above it; otherwise the panel refuses (`supportRib.ts:83, 189`; `messages.en.ts:2189`).

### 28. Print check offers a Support rib button: VERIFIED
- Findings of kind "unsupported" (and "bridge") carry the supportRib action (`lib/layerCheck.ts:722`; `lib/findings.ts:31`). Button label "Support rib" (`messages.en.ts:7813`). Remedy text: "Support needed: turn the part, add a support rib, or let the slicer add supports." (`:7802`).
- The finding's title is "Area without support" (`:7777`), so the VISUAL caption should match whichever line is actually shown.

### 29. Printing and removing: MOSTLY VERIFIED, one MUST FIX
- Auto supports off: sensible, since supports would fill the gap.
- "Each bridge as one short line": see #22. It is certain only with an end gap. Verify in the CLI preview before narrating, or soften:
  > "...you'll see each bridge as a short line on a single layer, joining the rib to the part."
- **"Flush cutters help on a stiff filament like PETG": NEEDS FIX (MUST FIX).** PETG is less stiff and tougher than PLA, and the script itself says "PLA is stiff… PETG bends a little more". The real reason cutters help is that PETG bends instead of snapping. Replacement:
  > "Flush cutters help on a tougher filament like PETG, which bends instead of snapping."
- Removing the rib with its oval foot, and a craft knife for nubs: reasonable.

### 30. Rib shape (straight / gusset) stays to stiffen: VERIFIED
- `messages.en.ts:3924, 4812-4815`: "Stiffens a floor or a wall"; the gusset braces a wall against the floor.

### 31. Payoff: NEEDS FIX (MUST FIX)
- "a rib that never actually touches your part can still hold it up" (SETUP), and "how does a rib that never touches your part hold it up?" (PAYOFF). With the default end gap of 0, the bridges are part of the rib's body and reach 0.3 mm into the part (`supportRib.ts:85, 336-357`). What never touches is the rib's slope. Also, "all the holding is done by the bridges" contradicts the code's own model (#21).
- SETUP replacement:
  > "And stick around for the end, where I'll show how a rib whose slope never actually touches your part can still hold it up."
- PAYOFF replacement:
  > "So how does a rib whose slope never touches your part hold it up? The slope stays a gap away the whole way up, so the face it supports doesn't get scarred like it would with full supports. It only catches the part if it leans in, and the little one-layer bridges hold it from leaning out, and they're thin enough to snap off with your fingers. You get a part that prints tilted and doesn't wobble, and a rib that peels away, leaving only tiny marks."
- "Only tiny marks" is fine. Layerling claims no mark with an end gap (`supportRib.ts:17`); at gap 0 the bridges leave small nubs.

### 32. Free, runs in the browser, v1.202: VERIFIED
- Root `package.json` reads `"version": "1.202.0"`.

---

## Framing and wording

- **"it's the cleverer of the two"** is opinion; fine for tone.
- **SETUP "which fixes a problem slicers usually solve with a lot of extra filament"** is fair.
- **"Short bridges print cleaner"** is fine.
- **"Two holds it from both sides, and that's the default for a reason"** is fine.
- **US vs UK spelling.** The narration mixes them: "millimeters" (US spelling) alongside UK phrasing ("spreads them round", "Right, that's stencils", "towards").
  - Memory (Layerling demo polish) says US wording, so keep "millimeters".
  - "round" as in "spread them round each piece" is UK. US would be "around". OPTIONAL.
- **"Plastic":** none in the narration. Layerling's own rib hint says "plastic", but it's not quoted. OK.
- **Temperatures:** none.
- **"People call them islands."** Stencil makers usually call them "islands" or "floating parts", and typographers say "counters". Fine.

## Important missing facts (ranked)

1. **SHOULD.** The bridge-end gap needs a wider "Gap to the part" on most faces steeper than about 42 degrees (see #25). The planned demo will otherwise error.
2. **SHOULD.** Lay the stencil bed side down for "top" bridges to be the raised ones (see #8).
3. **OPTIONAL.** The export bridges tick box is off by default, and the SVG option is in the Silhouette view only (see #11).
4. **OPTIONAL.** Bridges stop at the rib's height. Above the rib the part is free, so give a tall part a taller rib.
5. **OPTIONAL.** The rib's face must reach the bed, or stop within 3 mm of it at a rounded or chamfered edge (see #27).
6. **OPTIONAL.** Both tools remember their settings in the browser (`stencilBridgeTool.ts:56-73`; `supportRib.ts:388-408`). Support rib takes the print check's nozzle the first time.
7. **OPTIONAL.** Slice the part and rib as exported. Don't let the slicer auto-orient, or "lay on face", the part separately, or the bridges stop lining up with the layers.

## VISUAL notes (don't affect word count)

- "1 PART CANNOT BE REACHED": the real string reads "1 parts cannot be reached at this width." (`messages.en.ts:2200`).
- The "Support needed" print-check card: the finding is titled "Area without support"; the remedy line starts "Support needed:" (`messages.en.ts:7777, 7802`).
- "Bridge gap 0 → 0.2": widen "Gap to the part" first, or it errors (see #25).
- Tree supports vs rib grams: confirm with the CLI before narrating "a fraction".

## Sources (web)

- Prusa, airbrushing with printed stencils: https://blog.prusa3d.com/airbrushing-tricks-with-3d-printed-stencils_136901/
- Raised-connector printed stencil (title and snippet only, page returned 403): https://medium.com/@JeremySCook/3d-printed-spray-paint-stencil-with-raised-connectors-a216e1032da1
- MakerWorld spray stencil plate (light coats, PETG vs PLA): https://makerworld.com/en/models/3012386
- Stencil Stop, connecting stencil gaps: https://stencilstop.zendesk.com/hc/en-us/articles/40407710739860-How-to-Connect-Stencil-Gaps
- Dabbing technique: https://www.lauraradniecki.com/how-to-stencil-the-right-way · https://www.testors.com/inspiration/tips-and-techniques/design-tips-and-trends/stenciling/ · https://www.favecrafts.com/Painting/How-to-Paint-Stencil-Brush-Painting-Techniques-from-Stencil1/amp
- 45-degree rule: https://www.snapmaker.com/blog/45-degree-rule-3d-printing/
- Orientation and strength: https://sparklab.unbc.ca/?p=761
- Tall parts tipping, brims: https://scienceinsights.org/how-to-3d-print-tall-thin-objects-without-them-falling-over/ · https://forum.prusa3d.com/forum/english-forum-original-prusa-i3-mk4s-how-do-i-print-this/trouble-printing-tall-131mm-and-narrow-part
