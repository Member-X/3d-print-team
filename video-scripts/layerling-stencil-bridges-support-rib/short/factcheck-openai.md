# Fact-check: Letters That Keep Their Middles

## 1. Overall verdict

**INTERPRETATION:** The Short is substantially accurate, but its promise of automatic success with any font needs correcting because Layerling can leave islands unheld. Official documentation and version 1.202.0 source code support the workflow, default dimensions, editable boxes, and bridge-placement description; four islands and eight bridges are correct for the intended BOOK geometry when placement succeeds. The companion covers the promised support rib topic and agrees on the shared numbers, but actual footage and physical performance remain unverified.

Reviewed on December 15, 2026. Setup header lines were excluded. `companion.md` was read only for coverage and consistency, not independently fact-checked or searched online. Source code was inspected at tag `v1.202.0`, matching the companion's stated version. No editor, slicer, printer, or physical experiment was run. No forum or issue report is used as evidence.

## 2. Findings ordered by severity

### 1. Automatic bridging is not guaranteed for every font or island

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence: primary source code, including UI messages and placement logic.**

**Quoted lines, HOW:**

> “Click Create, and each one gets two little bridges, spread around it and turned to keep them short. So you can keep any font you like, not just a stencil font.”

**Why:** Two is the requested default count, not an unconditional result. The placement code accepts fewer bridges when some directions fail, can add connections between otherwise detached groups, and records islands it cannot connect. The panel can enable Create while some islands remain unheld, provided other bridges were generated. Therefore, successful creation alone does not establish that every middle is attached. The “any font” claim also overlooks whether the chosen letter size and fine details can print.

This is the important missing qualification, rather than a reason to hedge the whole explanation. In `companion.md`, THE SETTINGS explicitly describes unreachable parts and narrowing bridges; THE PAYOFF tells viewers to check every loose middle. The Short's unconditional promise loses those limits.

**Replacement wording:**

> “Click Create with two bridges per island selected. Here, that's eight, spread around the islands and turned to keep them short. You don't need a stencil font, but check that every middle is held.”

Use “Here, that's eight” only when the actual panel and resulting model confirm eight. This replacement is about the original passage's length.

**Visual correction:** Keep `4 ISLANDS · 8 BRIDGES` for the confirmed BOOK example. Show both B islands as well as the O islands, and briefly display `CHECK EVERY MIDDLE`. If the panel reports unreachable parts, resolve them before the finished result. Its narrower-width suggestion is a troubleshooting step, not a guarantee of printable strength.

**Sources:** [Placement algorithm, especially lines 403–475](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridges.ts); [panel status and Create conditions](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/components/workplane/StencilBridgePanel.tsx); [English messages, keys stencilBridges.unheld and stencilBridges.reason.unreachable](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/messages.en.ts); [Prusa manufacturer guidance on minimum feature size](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 2. Call 1.5 mm the default, and include the nozzle's unit

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Evidence: primary source code and manufacturer documentation.**

**Quoted line, SETTINGS:**

> “Bridges start one and a half millimeters wide, a good place to start with a point four nozzle.”

**Why:** The numeric default is correct. However, Layerling remembers width and count in browser storage, so a returning user's panel can open with different values. “Point four” means a 0.4 mm nozzle diameter; spelling out the unit helps this general audience. This is a clarification, not a wrong-number finding. The recommendation is a reasonable starting point, not an experimentally established strength threshold.

**Replacement wording:**

> “The default is one and a half millimeters wide, a good starting point with a point four millimeter nozzle.”

**Visual:** The existing `1.5 MM WIDE` is correct when that value is selected. Set the panel to 1.5 mm and two bridges before recording; an optional `0.4 mm NOZZLE` label makes the second measurement explicit.

**Sources:** [Default settings and browser persistence, lines 33–72](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridgeTool.ts); [Prusa's 0.4 mm nozzle and extrusion-width example](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

**Finding totals: 1 MUST FIX, 0 SHOULD FIX, 1 OPTIONAL.**

## 3. Claims that check out

| Script claim or visual | Label and assessment | Evidence and source |
|---|---|---|
| HOOK: through-cut O and B middles become loose; `ISLANDS FALL OUT`. | **OBSERVED FACT:** Correct for ordinary closed-counter letters without existing bridges. “Fall out” describes detachment, not a prediction that they fall during printing. On the bed they may stay behind when the surrounding plate is lifted. | Official [Layerling text guide](https://layerling.com/guide/text.html), stencil section. |
| HOW: select the plate, Split and Shape, Stencil bridges, Create. | **OBSERVED FACT:** Correct workflow. The exact English ribbon label is `Split & shape`; the spoken “and” and graphic's capitalization do not change its meaning. | Official [text guide](https://layerling.com/guide/text.html) and [UI strings](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/messages.en.ts). |
| HOW: examines the plate from above for pieces inside holes. | **OBSERVED FACT:** Correct description for the flat through-cut stencil. The implementation projects solids into a top view and identifies nested material outlines. This is not an arbitrary 3D connectivity test. | [stencilBridgePlan](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridgeTool.ts) and [stencilBridges](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridges.ts), source code. |
| HOW: four BOOK islands; `4 ISLANDS · 8 BRIDGES`. | **CALCULATION:** Correct for B with two enclosed counters, each O with one, and K with none, with two successful bridges per island. Actual artwork was not supplied. | Arithmetic below; [two-bridge default](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridgeTool.ts). Matches companion WHERE IT IS AND FIRST RUN. |
| HOW: bridges are spread around islands and turned to keep them short. | **OBSERVED FACT:** Supported. The algorithm compares candidate rotations and favors shorter combined spans while prioritizing the requested count. The script does not claim a mathematically exact global minimum. | [Placement loop](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridges.ts), source code. |
| SETTINGS: thinner bridges hide better but can snap when peeled. | **INTERPRETATION:** Reasonable width-versus-durability guidance. “Thinner” here means narrower, as established by the width slider. “Can snap” is appropriately conditional; no failure threshold is asserted or verified. | [Shapekit's bridge-width guidance](https://shapekit.cc/stencil), primary vendor documentation for its own stencil tool. It supports the qualitative tradeoff, not a measured peeling result for Layerling. |
| SETTINGS: 1.5 mm is a good starting point for a 0.4 mm nozzle. | **INTERPRETATION:** Reasonable recommendation: it is wider than several typical extrusion lines. Nozzle diameter alone does not establish strength. | [Tool default](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridgeTool.ts), source code; [Prusa extrusion-width guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation. |
| SETTINGS: ordinary boxes grouped with the plate, movable or deletable; width slider; `JUST BOXES`. | **OBSERVED FACT:** Confirmed, including an actual width slider. After edits, connections still need checking under finding 1. | [Box construction](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/lib/stencilBridgeTool.ts), [panel implementation](https://github.com/henmedia/layerling/blob/v1.202.0/apps/web/src/components/workplane/StencilBridgePanel.tsx), and official [text guide](https://layerling.com/guide/text.html). |
| CLOSE: full video covers support ribs for tilted parts that tip over. | **OBSERVED FACT:** Coverage confirmed in companion WHY TILT A PART, MAKING A RIB, and subsequent rib chapters. The tool's stated purpose also matches official documentation. | Supplied `companion.md`, local script evidence; official [printing guide](https://layerling.com/guide/printing.html). No independent performance verification is implied. |

**INTERPRETATION, visual and internal consistency:** The requested graphics agree with the narration, subject to confirming the actual four-island/eight-bridge result. A close-up of the O bridges is compatible with the total, but the full-word view should establish the B's connections too. There are no temperatures or angle measurements in the Short, so Fahrenheit-first formatting and angle-reference consistency are not applicable. No specific unsafe instruction appears in the reviewed narration or visual directions. No additional safety warning is warranted by this Short's scope.

**OBSERVED FACT, companion comparison:** The shared tool names, 1.5 mm width, two bridges per island, four islands, eight bridges, and box-editing workflow agree. The material discrepancy is the Short's unqualified success claim versus the companion's unreachable-parts caveat. No other substantive contradiction was found. The supplied script confirms topic coverage, but does not independently verify the end card's actual channel link or published footage.

## 4. Calculations rechecked

- **CALCULATION, island count:** B: 2; first O: 1; second O: 1; K: 0. Total = **2 + 1 + 1 + 0 = 4 islands**. This assumes the ordinary letter outlines described above, not every possible font.
- **CALCULATION, requested bridge count:** **4 islands × 2 bridges/island = 8 bridges**. By letter: **(2 × 2) + (1 × 2) + (1 × 2) + (0 × 2) = 4 + 2 + 2 + 0 = 8**. The actual output must still be read from the panel and checked for connectivity.
- **CALCULATION, dimensions:** “One and a half millimeters” = **1 + 0.5 = 1.5 mm**; “point four” = **0.4 mm**. The narration and width graphic agree.
- **CALCULATION, added plausibility check:** **1.5 mm ÷ 0.4 mm = 3.75 nozzle diameters**. Using Prusa's illustrative **0.45 mm** extrusion width, **1.5 ÷ 0.45 ≈ 3.33 extrusion widths**. These are dimensional ratios, not predicted toolpath counts or proof of strength. [Source for the extrusion-width example](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

There are no temperature conversions, angle calculations, percentages, or comparative performance calculations in the Short.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT claim, status UNVERIFIABLE from supplied material:** “Here's BOOK, with every middle held.” No model, screen recording, or finished print was supplied. An editor demonstration can establish the chosen font, dimensions, panel count, and modeled connections. A render alone cannot establish print success or strength.
- **HYPOTHESIS, status UNVERIFIABLE for this particular stencil:** That the selected width survives peeling in the intended material and geometry. Print and use the actual stencil to check this. CAD box dimensions do not measure peeling strength, and one successful lift does not establish a universal minimum width.
- **INTERPRETATION requiring comparison:** That narrower bridges are less noticeable in the resulting stencil mark. A model shows a narrower obstruction; a comparable paint test is needed to demonstrate the finished appearance. Hold the design, bridge height, material, and application method constant when comparing widths.
- **OBSERVED FACT claim, status UNVERIFIABLE as recorded footage:** The planned move/delete demonstration and final graphic must refer to a consistent model state. If a bridge is moved away or deleted, restore it where needed before displaying the eight-bridge finished result.

These limits do not require adding a physical test to a CAD tutorial. They require keeping modeled geometry, an illustrative animation, and demonstrated physical performance distinguishable.
