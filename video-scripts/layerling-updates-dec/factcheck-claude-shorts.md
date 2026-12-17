# Fact-check (Claude): Layerling updates Dec, Shorts 1-3

Checked 2026-12-06 against the local Layerling source at version 1.194.0 (C:/Users/steve/layerling):
- English UI labels: `apps/web/src/lib/messages.en.ts` (MSG below)
- Release notes: `docs/CHANGELOG.md` (CL below; 1.192.0 Voronoi + cylinder/torus/box angles, 1.193.0 Tool insert, 1.194.0 hook styles + tool insert additions)
- Guide: `docs/guide/en/09-threads-and-mechanics.md` "Tool insert" section (GUIDE-09 below)
- Panel defaults: `apps/web/src/components/workplane/ToolInsertPanel.tsx`
- MCP descriptions: `scripts/layerling-mcp-tools.mjs` lines 444-457 (MCP below)

Narration word counts as written: Short 1 = 154, Short 2 = 154, Short 3 = 149 (all inside 140-170). With the fixes below they come to about 155, 164 and 152.

**Overall:** No factual errors. Every UI label is spelled and capitalized correctly. Four wording fixes are recommended: Short 1 "Every setting", Short 1 "Open the tool insert", Short 2 "made for IKEA", and Short 2's missing note on supports. The rest are optional polish.

---

## Short 1: A Tool Tray From One Photo

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | One photo, a tray with a pocket for each tool | VERIFIED | MSG `toolInsert.hint` "A tray with a pocket for every tool"; CL 1.193.0 |
| 2 | Paper on a darker table, straight above, as high up as you can | VERIFIED | MSG `toolInsert.hint`: "on a darker table... from straight above, from as far up as you can, with the whole sheet in the picture" |
| 3 | "Open the tool insert" | NEEDS FIX (wording) | It's a shape you add from the shape library, beside Gridfinity (MSG `shape.toolInsert` "Tool insert"; GUIDE-09 l.207). It isn't a menu or tool you "open". |
| 4 | Choose the photo, pick the paper size, paper gives the scale | VERIFIED | MSG `toolInsert.browse` "Choose a photo or an SVG file", `toolInsert.paper` "Sheet of paper under the tools" (A3-A6, B5, Letter, Legal, Tabloid, Half Letter, Executive, Own size); "The sheet gives the scale" |
| 5 | Straightens the picture and traces every tool | VERIFIED | CL 1.193.0 "finds its corners and straightens the picture"; GUIDE-09 l.209 |
| 6 | Two tools too close became one pocket | VERIFIED | GUIDE-09 l.223: "Tools that lie closer together than twice this gap [Room all round] share one pocket." Removing a tool with image software is true per the creator. |
| 7 | Pocket depth: one depth, set for the thickest tool | VERIFIED (one optional note) | MSG `toolInsert.pocketDepth` "Pocket depth"; GUIDE-09 l.225 "All pockets are equally deep; about half the thickness of the thickest tool holds it well". "Set it for your thickest tool" matches the Long, but some viewers may take it as the full thickness. |
| 8 | "Room all round" | VERIFIED | MSG `toolInsert.clearance` "Room all round" (0-5 mm, GUIDE-09 l.223) |
| 9 | Click beside a tool for a finger scoop | VERIFIED (label note) | MSG `toolInsert.gripsHint` "Click in the picture to set a grip recess"; GUIDE-09 l.228 "so a finger gets under the tool - best across a shaft, half beside it". Click mode defaults to grip (`ToolInsertPanel.tsx` l.142 `useState<ClickMode>("grip")`), view defaults to Pockets (l.136). The UI calls it a **grip recess**, not a "finger scoop", and the [VISUAL] uses "grip recess". Say the real label once. |
| 10 | "Make insert" | VERIFIED | MSG `toolInsert.ok` "Make insert" |
| 11 | Measure one pocket, print a test | VERIFIED as advice | Not a Layerling claim. It matches the Long's TOOL INSERT SETTINGS chapter. |
| 12 | "Every setting is in the full video" | NEEDS FIX (overstatement) | The Long skips Floor under the pockets, Rim round the pockets, Corner radius, Grip recess width and Set width and depth myself (MSG l.3957-3976; Long l.66-71). |

**Replacement lines (Short 1):**
- #3: "Add a Tool insert from the shape library, choose the photo, and pick the paper size."
- #6 (optional, adds the easy fix and stays the same length): "Check the outlines first. My pliers sat too close to the deburring tool and became one pocket, so leave gaps between your tools, or edit one out of the photo like I did."
- #7 (optional, the Long's wording): "Every pocket gets the same depth, so set it for your thickest tool,"
- #9: "and click beside a tool to add a grip recess, a scoop for your finger."
- #12: "More settings are in the full video on the channel. And here's the tray, from one photo."

**Missing facts (Short 1), only if there's room:** even light with no hard shadows (GUIDE-09 l.212); all four corners of the sheet in the shot (otherwise you drag the corners by hand); Sensitivity fixes missed light tools or picked-up shadows.

---

## Short 2: Five New Pegboard Hooks

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | Five new hooks: J hook, Double hook, Fork, Shelf, Pin rack (new beside the older Standard) | VERIFIED | CL 1.194.0 "**Hook style:** Standard (the plate as before), J hook, Double hook, Fork, Shelf and Pin rack"; MSG `skadis.styleJ/Double/Fork/Shelf/Pins`. They are five new *styles* of one part, the Nordic Hook. "Five new hooks" is fine for a hook line. |
| 2 | "Made for IKEA Skådis pegboards" | NEEDS FIX (wording) | MSG `skadis.fitsHint`: "Fits IKEA Skådis pegboards... Not affiliated with IKEA." CL 1.194.0 "compatible with... (layerling is not affiliated with IKEA)". "Made for" can sound official. |
| 3 | "Nordic Hook", "Hook style" | VERIFIED | `shapeCatalog.ts` l.349 "Nordic Hook"; MSG `prop.skadisHookStyle` "Hook style" |
| 4 | J for headphones, fork for pliers, pin rack for keys | VERIFIED | MSG `skadis.openingHint` "for headphones or a coil of cable"; MCP l.446 "fork... (pliers, screwdrivers)", "pins... (keys)"; MSG `skadis.pinsHint` "pins with knobs for keys" |
| 5 | Arm length, Tip height, Fork gap are settings | VERIFIED | MSG `prop.skadisArm` "Arm length", `prop.skadisTip` "Tip height", `prop.skadisForkGap` "Fork gap". Tip height applies to J, double and shelf only, and Fork gap to fork only (MCP l.449, 451). "All settings" is still accurate. |
| 6 | Round edges takes corners off the pegs; they still pass the slots | VERIFIED | MSG `prop.skadisRound` "Round edges"; `skadis.roundHint` "Rounds only the outer edges of the hooks, lips and pegs... so the hooks still pass it". It is 0 (off) by default, so you raise it (CL 1.194.0). |
| 7 | "Nordic Board", set its size, it reports slots and screw holes | VERIFIED | `shapeCatalog.ts` l.562 "Nordic Board"; MSG `skadis.boardLayoutHint` "Slots: {slots}, screw holes: {screws}." Screw holes are on by default (MCP l.457). |
| 8 | Room in the slot: bigger if hard to hang, smaller if it wobbles | VERIFIED | MSG `prop.skadisClearance` "Room in the slot"; `skadis.clearanceHint` "Make it larger if the hook is hard to hang in, smaller if it wobbles." The board has the same advice (`skadis.boardClearanceHint`). |
| 9 | Full video covers boxes and labels | VERIFIED | Long chapter BOXES AND LABELS (4:45) |
| 10 | "And here's the board with all five" | VERIFIED | Long l.37 hangs one of each of the five styles |

**Replacement lines (Short 2):**
- #2: "They fit IKEA Skådis pegboards." (Also put "Not affiliated with IKEA" in the Short's description, since the title says Skådis.)
- Missing fact, add after the Room in the slot sentence (+10 words): "And print the pin rack with supports under its pins."
  Source: MSG `skadis.pinsHint` "print this style with supports under the pins". The Long has a whole chapter on this (l.44). It is the one setting most likely to cause a failed print.
- Optional hook line: "Five new pegboard hook styles in Layerling, and a board to try them on."

---

## Short 3: A Voronoi Lamp Shade From a Cylinder

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | "One new button cut all those cells" | NEEDS FIX (minor overstatement) | Open wall is a row in the Hollow tool with a switch and three settings (MSG l.1403-1407; CL 1.192.0). The body also has to be hollowed. "One new setting" is closer. |
| 2 | Hollow tool has a new "Open wall" row with "Voronoi cells" | VERIFIED | MSG `shell.openWall` "Open wall", `shell.openWallVoronoi` "Voronoi cells"; CL 1.192.0 "The Hollow tool gets **Open wall** with Voronoi cells" |
| 3 | Cells cut right through the wall | VERIFIED | MSG `shell.openWallHint` "Cells right through the wall"; `shell.openWallOnHint` "cut through the wall" |
| 4 | Seen on lamp shades and plant pots | VERIFIED | MSG `shell.openWallHint` "as on an open vase... a lantern, a lampshade" |
| 5 | Cell size; Web between the cells = bar thickness | VERIFIED | MSG `shell.openWallCell` "Cell size", `shell.openWallWeb` "Web between the cells"; CL "each seed's cell, cut back by half the web" |
| 6 | "Another layout" | VERIFIED | MSG `shell.openWallShuffle` "Another layout" |
| 7 | Bottom stays closed, first layer whole; open top keeps a solid rim | VERIFIED | MSG `shell.openWallFloorHint` "stays closed, so it prints with a whole first layer"; `shell.openWallOnHint` "an open side keeps a solid rim" |
| 8 | Body becomes a mesh, so cut cells last | VERIFIED | MSG `shell.openWallOnHint` "The body becomes a mesh, and Undo gives back the closed one." "Cut last" is sound advice drawn from that. |
| 9 | LED, never a candle | VERIFIED as safety advice | Not in the Layerling source. It is correct for a filament shade and matches the Long l.78. |
| 10 | "Four more new features in the full video" | VERIFIED | The Long covers five: hook styles + board, tool insert, Voronoi open walls, partial cylinders/rings, textures (Long l.17). Leaving out Voronoi gives four. |

**Replacement lines (Short 3):**
- #1: "This lamp shade started as a plain cylinder. One new setting in the Hollow tool cut all those cells."
- #8 (optional, +6 words): "Once the cells are cut, the body becomes a mesh, and only Undo brings back the closed one, so finish the size and shape first, and cut the cells last."

**Missing facts (Short 3), optional:** if the cut fails, try bigger cells or a thinner web (MSG `shell.openWallFailed`); cells can't be combined with a stacking foot or loose insert (`shell.openWallExcludesHint`), which doesn't matter for a lamp shade.

---

## Do the full-video promises match the Long?
- Short 1, "Every setting is in the full video": **No.** Change it to "More settings" (see #12 above).
- Short 2, "Boxes and labels are in the full video": **Yes** (BOXES AND LABELS chapter).
- Short 3, "Four more new features": **Yes**, five in the Long minus Voronoi.

## Other notes
- Every UI label in the three Shorts has the right spelling and case: Tool insert, Make insert, Pocket depth, Room all round, Nordic Hook, Hook style, J hook, Double hook, Fork, Shelf, Pin rack, Arm length, Tip height, Fork gap, Round edges, Nordic Board, Room in the slot, Open wall, Voronoi cells, Cell size, Web between the cells, Another layout.
- Short 1's [VISUAL] shows "Pocket depth 15". The Long's narration calls this field "Depth" (Long l.68), but the UI label is **Pocket depth** (MSG `toolInsert.pocketDepth`). "Depth" is a different field, used with "Set width and depth myself". The Short is right; the Long's wording is slightly off. FYI only.
- Recording note: the Tool insert panel closes when Make insert succeeds, so capture the settings first.
