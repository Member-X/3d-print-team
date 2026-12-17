# Fact-check: support-rib Short

## 1. Overall verdict

The Short's basic explanation is consistent with Layerling's documentation and with the supplied companion, including its promise of stencil-bridge coverage. Before publication, correct the unconditional 45-degree conclusion, include the first-layer setting, and remove the absolute anti-tipping promise. The claimed real print, its exact geometry, and its performance remain UNVERIFIABLE from the supplied text alone.

Scope: Reviewed every narration sentence and proposed visual in script.md, plus the title and cover claim. Ignored the setup header as instructed. Used companion.md only for coverage and consistency, without searching for the published video or fact-checking its other claims. Web sources checked December 15, 2026; the live Layerling guide identifies itself as v1.203.0, while the companion identifies v1.202. No slicer, printer, experiment, or Layerling session was run; source-code retrieval was unsuccessful. All external evidence used below is official documentation, not a study or forum/issue report. Interpretations and illustrative arithmetic are identified separately.

## 2. Findings, ordered by severity

### 1. The angle needs a reference, and clearing the warning does not guarantee support-free printing

**Grade: MUST FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: manufacturer/software documentation.**

> WHY: “Tilting the hook drops its overhangs under about forty-five degrees, so it can print without supports.”
>
> VISUAL: “Overhang view red → tilted, red clears”; label “~45°”.

**Why:** Prusa describes printable overhang limits as dependent on nozzle and settings, rather than a universal cutoff. Layerling's warning threshold is adjustable. Removing red therefore establishes only that the displayed geometry passed that configured warning threshold, not that every feature will print successfully. Also, “under” is meaningful only with an angle reference: the companion explicitly measures from vertical, while PrusaSlicer's support threshold is measured from horizontal. The rib itself is a support structure, so “without slicer supports” is the clearer comparison.

The companion's WHY TILT A PART calls 45 degrees a starting point and directs viewers to their slicer. The Short drops that qualification. The particular hook's claimed angle reduction is **UNVERIFIABLE** without its model or footage.

**Replacement narration:** “Tilting can bring the overhangs within about forty-five degrees of vertical, reducing the need for slicer supports. Check the slice.”

**Replacement visual:** Draw the angle between the downward-facing surface and a vertical reference. Label “~45° FROM VERTICAL · STARTING POINT”. Show the configured warning threshold; do not equate “red clears” with a guaranteed successful print.

**Sources:** [Prusa: modeling for printing](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135); [Layerling: overhang display settings](https://layerling.com/guide/view-and-workplane.html); [Prusa: support threshold reference](https://help.prusa3d.com/article/support-material_1698).

### 2. Match the first layer separately, and preserve the generated layer alignment

**Grade: MUST FIX**  
**Labels: OBSERVED FACT; CALCULATION; INTERPRETATION**  
**Evidence: software documentation and independent arithmetic.**

> PRINT: “Match the nozzle and layer height to your slicer, and use a fixed layer height.”
>
> VISUAL: “Settings fields; slice preview bridge”; label “FIXED LAYER HEIGHT”.

**Why:** Layerling requires matching Nozzle, Layer height, and First layer. Prusa confirms that first-layer height is a separate setting. Matching only the regular height does not establish matching layer boundaries; section 4 shows the offset mathematically. “Fixed layer height” is correct, but it does not resolve a mismatched first layer.

The companion's MAKING A RIB includes all three settings and says not to scale afterward. Its PRINTING AND REMOVING THE RIB checks every bridge. Preserve those essential instructions through short visual labels: scaling a finished mesh changes bridge height and spacing, and a preview of one bridge cannot establish that every bridge survived slicing.

**Replacement narration:** “Match the nozzle, layer height, and first-layer height to your slicer. Keep the layer height fixed.”

**Replacement visual:** Highlight all three fields before Create. Add “DON'T SCALE AFTER” and “CHECK EVERY BRIDGE”, then step through the relevant sliced layers. Rebuild the rib if its geometry or intended layer settings change.

**Sources:** [Layerling: support-rib setup](https://layerling.com/guide/printing.html); [Prusa: layer and first-layer heights](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer); [Prusa: variable layer heights](https://help.prusa3d.com/article/variable-layer-height-function_1750). Local comparison: companion.md, MAKING A RIB and PRINTING AND REMOVING THE RIB.

### 3. A successful print does not establish an anti-tipping guarantee

**Grade: MUST FIX**  
**Labels: INTERPRETATION; HYPOTHESIS**  
**Evidence: documented design intent; no supplied performance demonstration.**

> HOOK: “This hook printed tilted on one thin edge, and a rib this thin kept it standing.”
>
> HOW: “Lean toward the rib, and the slope catches it. Tip away, and the bridges hold it back.”
>
> CLOSE: “Here's the hook, standing steady on its rib.”
>
> Cover: “IT WON'T TIP OVER”; title: “A Thin Rib That Stops Tilted Prints Tipping Over”.

**Why:** The bracing explanation is a reasonable interpretation of the described contact geometry, and can remain as a simple explanation of its intended action. Its effectiveness still requires an attached base and intact connections. Prusa specifically recommends additional bed contact for tall objects with small bases. No evidence here establishes a universal guarantee or a failure load.

The hook's actual printing and stability are **UNVERIFIABLE**: the file specifies footage but does not supply it. A genuine successful timelapse could establish that this particular print finished with the rib present. It cannot isolate the rib as the reason it succeeded, prove the same print would fail without it, or resolve rapid wobble between frames. No controlled test is necessary if the narration simply reports what the footage shows.

**Replacement hook, if verified real footage exists:** “This hook printed tilted on one thin edge, with this thin rib beside it. Here's how it's made.”

**Replacement title:** “A Thin Rib That Helps Tilted Prints Stay Upright #Shorts”.  
**Replacement cover:** “HELP IT STAY UPRIGHT”.

**Visual correction:** Keep “THE REAL PRINT” only on genuine matching print footage. Mark a simulated wobble/tip sequence “ILLUSTRATION” and change “TIPS OVER” to “CAN TIP”. The companion already specifies an illustration label. Keep the closing line only if the final shot actually supports it; a still image establishes position, not dynamic stability.

**Sources:** [Layerling: support-rib purpose](https://layerling.com/guide/features.html); [Prusa: brim advice for tall, small-base objects](https://help.prusa3d.com/article/skirt-and-brim_133969?product=mk2s). The causal and measurement limits above are interpretations, not reported experimental results.

### 4. The geometry description assumes settings that the Short never establishes

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: software documentation; exact example not supplied.**

> HOW: “It builds a thin triangle on an oval foot, with its slope a tiny gap from your part. Every three millimeters, a bridge one layer high reaches across into the part.”

**Why:** Bridge spacing is adjustable in whole layers, and a positive bridge-end gap makes bridges stop short of the part. Settings persist. Thus “every three millimeters” and “into the part” describe a configuration, not every use of the tool. The exact 3 mm default and triangular profile were not independently verified in accessible documentation or source code; agreement with companion.md is not independent verification. Mark those details **UNVERIFIABLE pending the actual settings and geometry**. The nominal spacing also cannot be exactly 3 mm for every fixed layer height; see section 4.

**Replacement narration:** “It builds a thin rib on an oval foot, a tiny gap from your part. One-layer bridges cross into the part at intervals you choose.”

**Visual correction:** Show “Gap at the bridge ends” set to zero for this explanation. If retaining “three millimeters”, show the spacing and layer-height fields and confirm the resulting vertical spacing. Show the triangular profile before retaining “triangle”. Keep “GAP” between the main rib face and the part, with the connectors visibly crossing it; “1-LAYER BRIDGES” describes vertical thickness, not spacing.

**Source:** [Layerling: support-rib settings](https://layerling.com/guide/printing.html). Local comparison: companion.md, MAKING A RIB and THE OTHER SETTINGS.

### 5. The removal instruction needs a brief eye-protection cue

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: manufacturer safety documentation.**

> PRINT: “Once it cools, snap or clip the rib off.”
>
> VISUAL label: “SNAP IT OFF”.

**Why:** Cooling first is sound. Prusa warns that removed support fragments can be sharp and eject unexpectedly. Snapping or clipping is therefore an appropriate place for a short safety cue, especially with the emphatic on-screen instruction. The exact force and ease of removal for this rib remain untested.

**Replacement narration:** “Once it's cool, wear safety glasses and snap or clip the rib off.”

**Replacement visual:** “LET IT COOL · EYE PROTECTION”. If showing cutters, keep fingers clear of their jaws and the cutting direction.

**Sources:** [Prusa: support removal and flying fragments](https://help.prusa3d.com/article/support-material_1698); [Prusa: let the print sheet cool before removal](https://help.prusa3d.com/article/flexible-steel-sheets-guidepost_2195?product=xl-plus).

### 6. Stencil bridges retain letter centers, not the entire letters

**Grade: OPTIONAL**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: official feature documentation and supplied companion text.**

> CLOSE: “The full video also covers stencil bridges, for letters that fall out.”

**Why:** This is understandable shorthand, but the detached pieces are enclosed letter centers. The companion explicitly teaches that distinction in WHY LETTERS FALL OUT and demonstrates BOOK in WHERE IT IS AND FIRST RUN. Its stencil coverage fully supports the Short's promise; no extra topic has been promised.

**Replacement narration:** “The full video also covers stencil bridges, which keep letter centers from falling out.”

**Source:** [Layerling: stencil-bridge purpose](https://layerling.com/guide/features.html). Local coverage source: companion.md, the two chapters named above.

## 3. Claims that check out

| Script claim or visual | Label and result | Evidence |
|---|---|---|
| A tall part on a thin edge can wobble or tip. | OBSERVED FACT: the stated possibility is supported; no universal claim is needed. | Official documentation: [Layerling](https://layerling.com/guide/printing.html), [Prusa brim guidance](https://help.prusa3d.com/article/skirt-and-brim_133969?product=mk2s). |
| Select the part, choose Support rib in Split and Shape, click the lower face, then Create. | OBSERVED FACT: workflow and names match. The written group label is “Split & shape”; speaking “and” is fine. | [Official Layerling guide](https://layerling.com/guide/printing.html). |
| A thin rib, oval foot, gap, and one-layer connectors. Labels SUPPORT RIB, GAP, 1-LAYER BRIDGES. | OBSERVED FACT: documented features; exact triangle, spacing, and printed result remain subject to finding 4. | [Official feature list](https://layerling.com/guide/features.html). |
| Match nozzle and regular layer height; keep layer height fixed. | INTERPRETATION: sound guidance for preserving the modeled layers, incomplete without finding 2. | [Layerling setup](https://layerling.com/guide/printing.html), [Prusa variable-layer documentation](https://help.prusa3d.com/article/variable-layer-height-function_1750), section 4 arithmetic. |
| Let the print cool before removal; removable connections are intended. | OBSERVED FACT: sensible removal sequence and documented breakaway purpose, without a guarantee of easy removal. | [Prusa sheet guidance](https://help.prusa3d.com/article/flexible-steel-sheets-guidepost_2195?product=xl-plus), [Layerling features](https://layerling.com/guide/features.html). |
| The full video covers stencil bridges. | OBSERVED FACT: confirmed directly from companion.md; no web search for the video. | Local text: WHY LETTERS FALL OUT through PRINTING AND USING A STENCIL. |

**INTERPRETATION, consistency audit:** No direct numeric contradiction with companion.md was found. Its 3 mm spacing and one-layer bridges agree textually, and its 45-degree graphic supplies the missing vertical reference. The substantive differences are omitted conditions and stronger certainty, identified above. The Short contains no numeric temperatures, so Fahrenheit-first/Celsius-second ordering has no violation. Its remaining numbers are angles, distances, or layer counts, not temperatures. No unsupported “most”, “usually”, or “far less” comparison appears in the narration.

## 4. Calculations rechecked

There is no explicit worked calculation in the Short. The following independently checked arithmetic tests its numeric implications; example layer heights are assumptions, not measurements of the proposed footage.

| Check | Label and arithmetic | Conclusion |
|---|---|---|
| Angle reference | CALCULATION: angle from bed = 90° − angle from vertical. Thus 90° − 45° = 45°, but 90° − 40° = 50°. | “Under 45°” from vertical means “over 45°” from the bed. The equality at 45° hides the convention difference. |
| Nominal 3 mm spacing at 0.20 mm layers | CALCULATION: 3.00 mm ÷ 0.20 mm/layer = 15 layers; 15 × 0.20 mm = 3.00 mm. | Exactly representable. This does not determine the first bridge's height or total bridge count. |
| Nominal 3 mm spacing at 0.16 mm layers | CALCULATION: 3.00 ÷ 0.16 = 18.75 layers. Adjacent whole-layer choices are 18 × 0.16 = 2.88 mm and 19 × 0.16 = 3.04 mm. | Exactly 3 mm is impossible on that fixed grid. The precise software rounding choice was not verified. |
| “One layer high” | CALCULATION: 1 × 0.20 mm = 0.20 mm; 1 × 0.16 mm = 0.16 mm. | A layer count is not a fixed physical thickness. |
| First-layer mismatch | CALCULATION: layer-top height z(n) = first-layer height + (n − 1) × regular height. At layer 15: 0.20 + 14 × 0.20 = 3.00 mm; with a 0.30 mm first layer: 0.30 + 14 × 0.20 = 3.10 mm. | The grids differ by 0.10 mm despite identical regular layer heights. Whether a particular bridge is omitted requires an actual slice. |
| Scaling after generation | CALCULATION: at 150% scale, a 0.20 mm bridge becomes 0.20 × 1.5 = 0.30 mm; a 3 mm interval becomes 3 × 1.5 = 4.5 mm. | The bridge no longer matches a 0.20 mm layer, and 4.5 ÷ 0.20 = 22.5 layers. Regenerate for the intended settings. |

Angle convention evidence: [Prusa support settings](https://help.prusa3d.com/article/support-material_1698) and the companion's explicit vertical reference. Layer-grid evidence: [Prusa layer-height definitions](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer). The arithmetic does not validate the hook's actual angles, bridge positions, or stability.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE; OBSERVED FACT pending footage:** Whether this specific hook actually printed as described, remained attached throughout, and is the object in the proposed closing shot. “THE REAL PRINT” needs matching genuine footage. The end-card destination also needs checking against the actual upload; companion.md establishes coverage, not the functioning channel link.
- **UNVERIFIABLE; HYPOTHESIS:** That the rib prevented a failure which otherwise would have occurred. A fair comparison would hold the hook, orientation, filament, printer, bed preparation, brim, and slicing settings constant, changing the rib. Repeated trials would support a reliability claim better than one successful print. An animated tip is not such a comparison.
- **UNVERIFIABLE; INTERPRETATION requiring physical observation:** How much motion closes the gap, whether the slope contacts the part before another failure, and whether the connectors resist motion away. A normal-speed close-up can reveal movement a timelapse misses. A manual post-print push does not reproduce printing conditions or establish an in-print failure limit.
- **UNVERIFIABLE; OBSERVED FACT pending software demonstration:** The exact triangular profile, actual overhang angles, 3 mm interval, first bridge position, and continued presence of every one-layer connector in the sliced toolpaths. These need the actual model, settings and slice preview, not necessarily a physical print. The source-code claims in companion.md were not treated as an independently inspected implementation.
- **UNVERIFIABLE; OBSERVED FACT pending removal demonstration:** Whether this material's connectors snap or clip cleanly, how much force is needed, and whether the hook is damaged. Use the actual printed example to establish that outcome.

Finding totals: **3 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL**.
