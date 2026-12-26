# Fact-check | Design a Cable Chain That Prints in One Piece

## 1. Overall verdict

**INTERPRETATION** · The Short matches Layerling’s documentation and the published companion script on the design, materials and support exceptions. The one wording change I’d make before recording is to say the spiral reduces the span a long chain needs across the bed. The 1.5 m limit is accurate as a ceiling, though whole links put every maximum slightly below it.

## 2. Findings by severity

### SHOULD FIX · INTERPRETATION · What the spiral saves

> “It lies on its side in a spiral, so it takes much less room on the build plate than a straight run.”

“Much less room” can sound like a claim about area. Coiling a long chain shortens its longest dimension while spreading it sideways. In the 20-link example below, even the rectangle around the spiral’s joint centers is larger in area than the whole straight chain’s rectangle. Layerling also warns when a layout exceeds the plate. An uncurling shot alone can’t establish an area saving.

**Replacement** · “It prints on its side in a spiral, so a long chain can fit across a smaller bed.”

**Evidence** · [Layerling user guide, Energy chain](https://layerling.com/guide/threads-and-mechanics.html) (documentation), [spiral calculation](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChain.ts#L200-L231) and [plate dimensions](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChainGeometry.ts#L409-L454) (source code).

### OPTIONAL · OBSERVED FACT · Show the doors loose

> “This whole cable chain prints in one piece, links already joined.” / “End pieces and doors.”

The hook is accurate for the chain. The two sliding doors print separately, standing upright on the same plate. A shot with the doors already installed could suggest they print in place too. The companion’s 3:20 visual puts them beside the spiral. Show that arrangement before showing them fitted.

**Replacement for the options line** · “Cut windows in the sides to save weight. The end pieces have screw holes, and their sliding doors print separately.”

**Evidence** · [Layerling user guide, Energy chain](https://layerling.com/guide/threads-and-mechanics.html) (documentation) and [door placement](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChainGeometry.ts#L655-L669) (source code).

### OPTIONAL · INTERPRETATION · Cable fit during motion

> “Chain bending one way.”

The Short gives no unsafe installation instructions. For viewers planning to use the chain, the inside dimensions alone can’t establish cable compatibility. Layerling specifies minimum chain bend radii of 18 mm and 27 mm respectively for the smaller and larger sizes. Each cable has its own limit for repeated flexing. The companion already covers this check at 3:20.

**Overlay during the bend shot** · “Check your cable’s minimum bend radius throughout the machine’s travel.”

**Evidence** · [Layerling geometry](https://layerling.com/guide/threads-and-mechanics.html) (product documentation), [igus on selecting bend radius](https://www.igus.com/company/energy-chains-select-bend-radius-cable-carrier-ca) and [cable movement and clearance](https://www.igus.com/cable-carriers/resources/energy-chains-designing-filing-com) (manufacturer guidance).

## 3. Claims and visual cues that check out

| Label | Narration and visual check | Evidence |
|---|---|---|
| OBSERVED FACT | Layerling is free and runs in a browser. “Energy chain” is the new cable-chain shape under “Systems & templates”, introduced in v1.211.0 on December 22. | [Project README](https://github.com/henmedia/layerling), [release notes](https://github.com/henmedia/layerling/releases/tag/v1.211.0), [shape library](https://layerling.com/guide/shapes.html) (documentation) |
| OBSERVED FACT | Both spiral shots match the side-lying print layout. The links print interlocked. Each beak acts as a stop at straight extension and limits bending to one direction. Uncurl toward straight without reversing the bend. | [User guide](https://layerling.com/guide/threads-and-mechanics.html) (documentation), [link geometry](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChainShapes.ts) (source code) |
| OBSERVED FACT | The size switch selects **inside** dimensions of 10 × 15 or 15 × 20 mm. The Length slider adds whole links. The 1.5 m cap includes end pieces when selected. Show the resulting length if displaying a number. | [User guide](https://layerling.com/guide/threads-and-mechanics.html) (documentation), [length logic](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChain.ts#L178-L199) (source code) |
| OBSERVED FACT | Side windows remove solid material, supporting “lighter.” Each optional end bracket has four countersunk screw holes and a sliding door. | [User guide](https://layerling.com/guide/threads-and-mechanics.html) (documentation), [volume comparison](https://github.com/henmedia/layerling/blob/v1.214.0/tests/unit/energyChain.test.ts#L145-L151) (unit-test source code) |
| OBSERVED FACT | The PETG card matches Layerling’s recommendation. “Can break” accurately conveys its warning about PLA plates during disassembly. | [Layerling printing advice](https://layerling.com/guide/threads-and-mechanics.html) (documentation, no comparative failure rate) |
| OBSERVED FACT | Ordinary links and doors need no supports per the guide. With ends, paint under both U-bracket roofs. Without ends, paint underneath around the outermost link’s pin. The guide’s paired pictures put **no ends on the left** and **with ends on the right**. Highlight the right first to follow the narration. | [Guide and support picture captions](https://layerling.com/guide/threads-and-mechanics.html) (documentation, more specific than the release summary) |
| OBSERVED FACT | “See the full video for more new features” is fulfilled. The chain segment agrees on sizes, limit, mechanism, options, materials and supports. Other sections include drawers, a bearing, French cleats, roofs, adapters, Blend and turntable videos. | [Supplied companion script](companion.md) (script comparison only, chain at 3:20, other features from 0:36 and 4:17 onward) |

## 4. Calculations rechecked

**CALCULATION · Straight length.** 1.5 × 1,000 = 1,500 mm. For the smaller chain, each link adds 20 mm. The two brackets add 2 × (7.5 + 5 + 24) = 73 mm in total. Without brackets the exposed ends add 7.5 + 10 = 17.5 mm. The larger profile scales these distances by 1.5, giving 30, 109.5 and 26.25 mm. Round the available link count down.

| Inside size (mm) | Ends | Maximum whole links | Longest straight chain (mm) |
|---|---|---|---|
| 10 × 15 | On | ⌊(1,500 − 73) ÷ 20⌋ = 71 | 71 × 20 + 73 = **1,493** |
| 10 × 15 | Off | ⌊(1,500 − 17.5) ÷ 20⌋ = 74 | 74 × 20 + 17.5 = **1,497.5** |
| 15 × 20 | On | ⌊(1,500 − 109.5) ÷ 30⌋ = 46 | 46 × 30 + 109.5 = **1,489.5** |
| 15 × 20 | Off | ⌊(1,500 − 26.25) ÷ 30⌋ = 49 | 49 × 30 + 26.25 = **1,496.25** |

Source code for [dimensions and formulas](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChain.ts#L129-L199) and [unit-test expectations](https://github.com/henmedia/layerling/blob/v1.214.0/tests/unit/energyChain.test.ts#L54-L91). The four independently calculated counts match the published expectations.

**CALCULATION · Bed area example.** For 20 small links without end pieces, straight length is 20 × 20 + 17.5 = 417.5 mm. On its side, the chain spans 15 mm across the bed. Its straight bounding rectangle is 417.5 × 15 = **6,262.5 mm²**.

Using the [spiral formula](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChain.ts#L200-L231) (source code), I calculated 21 joint positions starting at θ = 0 with radius r ≈ 29.6534 + 17θ/(2π) mm, θ in radians. Each successive point (r cos θ, r sin θ) is 20 mm from the previous one. The joint centers alone span 46.7314 − (−55.2144) ≈ 101.946 mm by 50.8422 − (−41.4536) ≈ 92.296 mm. Their rectangle covers 101.946 × 92.296 ≈ **9,409 mm²** before adding the link edges. This compares plate-aligned rectangles. Actual plastic contact area is a separate measurement.

For a practical fit example, Layerling’s [layout test](https://github.com/henmedia/layerling/blob/v1.214.0/tests/unit/energyChain.test.ts#L211-L217) (source code) expects the 1,493 mm chain with brackets and doors to fit a 256 mm square plate. Even the plate diagonal is only √(256² + 256²) ≈ 362 mm, far too short for the straight run.

**OBSERVED FACT** · The Short specifies no temperatures, angles or additional numerical graphics. No temperature ordering or angle-reference correction is needed.

## 5. What needs a real demonstration

**INTERPRETATION · UNVERIFIABLE for the featured print.** An animation can illustrate the intended movement. It can’t show that the printed pins release, the chain straightens under load, the doors slide or the bridges print cleanly. Label simulated motion if it could pass for a print test. Check plate fit and support placement in the actual slicer preview, then test movement on the print.

**HYPOTHESIS · UNVERIFIABLE for a particular machine.** Whether a particular PLA plate breaks, how much weight the windows save and whether the loaded chain clears the full travel all depend on the build. Those require disassembly, matched weighings and a travel check respectively. No finished footage was supplied. I reviewed documentation and source code and recalculated the geometry. I didn’t run Layerling, a slicer, the project’s tests or a printer.
