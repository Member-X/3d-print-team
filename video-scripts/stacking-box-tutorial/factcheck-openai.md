# Fact-check: Stackable organizer box tutorial

## 1. Overall verdict

The basic box-building workflow is supported, but the script is not ready to record as a verified, support-free transport organizer. The lowered dividers conflict with the automatic compartment-label claim, and the standalone latch's upper mount has the wrong support orientation for an upright box. The clearance result, finished weight, printed fit, and carrying performance need evidence from the actual design or a real print.

Scope: all [NARRATION] passages and [VISUAL] directions were reviewed; setup-header assertions were not accepted as evidence. Dimensions and colors chosen for the tutorial are design inputs, not externally established measurements. Questions, preferences, calls to action, and examples of possible contents are not empirical claims.

Evidence: official web documentation and public source code, accessed December 8, 2026. Critical geometry was checked in release v1.195.0 and current main, commit `bbd0c8a6e0b3421b27955400600ac474b93c40c8`; the relevant behaviors agree. An unprovided local modification could differ. No Layerling model, slicer, printer, or physical experiment was run. Repository tests were read, not executed. No forum or issue report is used as decisive evidence.

Finding totals: **4 MUST FIX, 6 SHOULD FIX, 3 OPTIONAL**. Each numbered finding counts once, including findings covering repeated wording.

## 2. Findings, ordered by severity

### 1. Automatic six-compartment lips and labels conflict with the lowered dividers

**Grade: MUST FIX**  
**Labels: OBSERVED FACT; CALCULATION; INTERPRETATION**  
**Evidence: source code; official documentation describes the general feature but does not establish this combination.**

**Script:** THE LID: “the lid gets a separate lip for every compartment”; “small parts can't wander”; “the compartments numbered”; “I type a word for each one. M3, M4, M5, nuts, washers, springs.” The visual promises six numbered label fields.

**Why:** The code discovers label regions by slicing just below the box's rim. For the 30 mm box, that slice is at 29.7 mm. Stacking lowers the divider tops to 25.75 mm. The slice therefore sees one connected opening, not six. The same rim opening drives the stacking lid, whose underside becomes a solid foot rather than six hollow compartment lips. This is a deduction from the implementation, not an observed application run.

The ordinary compartment-lid feature is real, but its general description cannot establish six lips or six automatic labels for these recessed dividers. Neither the code nor the proposed animation proves that the smallest washers, beads, or other parts cannot cross the residual gap. Simply raising the dividers to the rim would obstruct the next box's foot and undermine the stackable design.

**Replacement, lip passage:** “These dividers stop below the rim, so the stacking lid gets one broad foot. We'll check the gap above the dividers after printing.”

**Replacement, label passage:** “Under Labels for the compartments, this box appears as one opening. I'll choose Outside and label the whole lid ‘Small parts’. The words are cut into the top.”

**Visual correction:** Show the real label panel and underside. Remove the six automatic fields and six-lip implication unless a changed build demonstrably produces them. Six manually positioned text cuts are a different workflow and would need to be shown.

**Sources:** [v1.195.0 lid discovery and label logic](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts#L3876-L3892), [label-panel region detection](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts#L5912-L5929), [stacking-lid foot construction](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts#L4197-L4202), [divider height limit](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellGrid.ts#L224-L253), [stacking clearance constants](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts).

### 2. The upper transport-pin mount is inverted for this printing orientation

**Grade: MUST FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: source code and official documentation.**

**Script:** THE TRANSPORT CLIPS: “the upper pin with the orange box”; “The little cheeks that hold the pins slope into the wall at forty-five degrees, so they print fine on an upright wall.”

**Why:** The standalone Latch is built for a box below an upside-down-printed lid. Its lower mount has its supporting slope below the pin; the upper mount is reversed, with that slope above the pin. Attaching the upper mount unchanged to an upright orange box does not provide the claimed supporting underside. The lid tool's Stacking top feature separately adapts its own lid mounts; it does not fix manually added Latch shapes.

This is a specific geometry problem, not merely a general caution about printer settings. Grouping also needs a sound material connection between each mount and its box, not an air gap.

**Replacement:** “After separating the latch, I turn the upper mount upside down against the wall, keeping its pin in place. Both mounts need supporting slopes underneath.”

**Visual correction:** Show a 180° turn in the wall's plane, around the upper pin's center, so the slope moves underneath while its wall-facing side stays inward. Preserve pin spacing and clip alignment. Show the mount-to-wall connection and inspect the resulting overhangs before claiming success. This correction is proposed from geometry, not print-tested here.

**Sources:** [standalone latch implementation, especially cheekOutline and opposite way values](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/latchShape.ts), [official Latch instructions](https://layerling.com/guide/threads-and-mechanics.html#latch), [special handling of upright stacking-lid mounts](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/lidTool.ts#L5116-L5135).

### 3. “Everything's clear” is neither established nor a valid all-purpose pass

**Grade: MUST FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Status of the claimed result: UNVERIFIABLE**  
**Evidence: official documentation; no check output supplied.**

**Script:** CHECK AND PRINT: “I run Check clearance, which shows any parts that overlap or sit too close. Everything's clear.” Visual: “Check clearance result.”

**Why:** Check clearance measures mesh-pair contact and gaps against a selected threshold. Its uncalibrated default is 0.3 mm; the stated lid gap is 0.2 mm per side and the foot gap is 0.25 mm. Intended assembled contact can also be reported. A real report may therefore contain expected warnings without indicating a failed design.

Conversely, spreading the components out for printing can produce clear separations without testing their assembled fit. The tool can leave complex pairs unexamined. It does not certify latch motion, strength, support-free printing, or real printed tolerances. “Any” and “everything” conceal these limits.

**Replacement:** “I check the assembled gaps and review the warnings, including intended contact. Then I lay the parts out and inspect them for printing.”

**Visual correction:** Show the actual selection, Minimum gap value, results, and any unexamined pairs. Distinguish assembly inspection from print layout. Include Print check or the slicer layer preview for overhangs. Do not manufacture an all-green result.

**Sources:** [Check clearance behavior and limitations](https://layerling.com/guide/measuring-and-notes.html#checking-clearance), [Print check and print preparation](https://layerling.com/guide/printing.html#checking-the-print).

### 4. Two clips are not evidence that a loaded stack is safe to carry

**Grade: MUST FIX**  
**Labels: HYPOTHESIS; INTERPRETATION**  
**Status of carrying performance: UNVERIFIABLE**  
**Evidence: manufacturer material documentation; no test or load rating for this design.**

**Script:** HOOK: “two clips lock the whole stack together, so you can pick it up and carry it.” CHECK AND PRINT: “the stack lifts as one.”

**Why:** The claim depends on the printed clips, their orientation, mount attachment, fit, payload, and wear. A closing animation or a clearance check cannot establish retention under load. Prusa describes ordinary PLA as brittle and susceptible to breaking along layers; that does not prove this design will fail, but it does rule out treating the material name as a strength guarantee. A dropped lower box could spill screws or fishing hooks.

**Replacement, hook:** “Two side clips link the boxes together. Before carrying anything heavy, we'll need to test the printed stack.”

**Replacement, ending:** “Close both transport clips and check they're seated. Support the bottom until you've tested the stack with your intended contents.”

**Visual correction:** If retaining a demonstrated carrying claim, film the actual loaded stack being lifted just above a bench. Identify the tested payload and configuration. One successful lift establishes that instance, not a general safe load or fatigue life.

**Sources:** [Prusa PLA material guidance](https://help.prusa3d.com/article/pla_2062), [Layerling orientation and strength guidance](https://layerling.com/guide/printing.html#laying-the-part-right).

### 5. Forty-one millimeters is valid subtraction, but not proof of rim seating

**Grade: SHOULD FIX**  
**Labels: CALCULATION; INTERPRETATION**  
**Evidence: source code and geometric deduction.**

**Script:** STACK THEM UP: “about forty-one millimeters”; “the flare rests on its rim.” Visual: elevation 41 and a section implying contact.

**Why:** 45 − 4 = 41 is correct. However, the foot is also 0.25 mm narrower per side than the opening. At elevation 41, its 45° flare starts at the lower rim's height while still inset from that rim. For the ideal sharp rectangular geometry, another 0.25 mm descent is needed for the flare to reach the inner rim edge: elevation 40.75 mm.

The default lower divider tops are also at 40.75 mm. Thus the ideal rim-contact position removes the claimed vertical clearance above the dividers. Rounded edges, the actual mesh, or lowering the dividers can change the contact condition. The repository's stacking test checks non-overlap, not positive rim contact, so it cannot settle this issue.

**Replacement:** “Forty-five minus four gives forty-one as a starting point. I'll inspect the section and adjust the seating, keeping the foot clear of the dividers.”

**Visual correction:** Keep 41 as an initial positioning value, not a verified final seat. Dimension both the rim contact and divider clearance. If adjusting divider height, show that step before attaching transport pins.

**Sources:** [foot and flare construction](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellStack.ts), [foot clearance and divider headroom](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts), [repository non-overlap test, read but not run](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/tests/e2e/cadShellStack.e2e.ts#L51-L60).

### 6. Two-millimeter walls are a choice, not the stacking minimum or a strength rating

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; HYPOTHESIS**  
**Evidence: source code; strength for this finished design is untested.**

**Script:** THE FIRST BOX: “That's strong enough for a box this size, and it's what the stacking foot needs.”

**Why:** The stacking implementation permits walls from 0.8 mm, subject to other geometry limits. It does not require 2 mm. Wall thickness alone cannot establish the load capacity of a particular printed box. The following statement about a too-thin-wall warning is supported.

**Replacement:** “I'll use two-millimeter walls as a starting point. Layerling accepts thinner stacking walls, but the printed box still needs testing with its intended load.”

**Visual correction:** Retain Wall thickness 2; do not label it as a required minimum or proven strength.

**Sources:** [minimum wall and stacking constraints](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts), [wall validation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellStack.ts).

### 7. A 45° slope is a design provision, not a universal support-free guarantee

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: manufacturer documentation and source code.**

**Script:** HOOK: “Everything prints without supports.” THE STACKING FOOT: “It means the box prints ... with no supports at all.” Similar guarantees appear for the grip and lid.

**Why:** The foot and grip really use 45° slopes. The stacking lid is deliberately printed upright, and loose clips on their sides. These are supported design choices. Prusa nevertheless makes printable overhang capability dependent on nozzle and settings. The whole build also includes pins and their bridge spans, plus the incorrectly oriented mount in finding 2.

**Replacement, hook:** “The design aims to print without supports.”

**Replacement, foot:** “That forty-five-degree slope helps the box print upright without supports. Check the layer preview with your printer's settings.”

**Replacement, grip/lid conclusions:** “That's designed to print without supports in this orientation.”

**Visual correction:** Draw each 45° marker in a perpendicular section between the slope and the horizontal build-plate reference. At 45°, the angle to vertical is also 45°, so there is no numerical reference mismatch here. Do not treat a perspective silhouette as an angle measurement.

**Sources:** [Prusa modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), [Prusa support-angle convention and preview advice](https://help.prusa3d.com/article/support-material_1698), [foot and grip geometry](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellStack.ts), [stacking-lid orientation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts).

### 8. Specify the fit per side, and separate drawn clearance from printed fit

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: official documentation and interface source code.**

**Script:** THE LID: “Normal, that's a two-tenths of a millimeter gap.” STACK THEM UP: “That gap is the play, so it slides in easily after printing.”

**Why:** Normal's nominal 0.2 mm is per side, not the total width difference. The stacking foot's 0.25 mm per-side clearance is a separate value. Neither guarantees easy sliding on a particular printer. A section illustrates designed geometry, not dimensional accuracy after extrusion. A small fit test is a relevant missing step.

**Replacement, lid:** “I'll use Normal: a zero-point-two-millimeter gap on each side.”

**Replacement, stacking:** “That's the designed clearance. A small test print will tell us whether the fit works on our printer.”

**Visual correction:** Label “LID: 0.2 mm PER SIDE” and “FOOT: 0.25 mm PER SIDE” at their respective interfaces. Show the measured fit setting if using a calibrated value.

**Sources:** [official lid fit documentation](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body), [interface labels, including Gap per side](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/messages.en.ts#L899-L903), [foot clearance constant](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts), [fit-test instructions](https://layerling.com/guide/printing.html#your-printers-play-the-fit-test).

### 9. The 190 g result is unverified, and a slicer's number is still an estimate

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; CALCULATION; INTERPRETATION**  
**Status of 190 g for this set: UNVERIFIABLE**  
**Evidence: estimator source code, official export documentation, manufacturer documentation.**

**Script:** CHECK AND PRINT: “Layerling's estimate for the whole set is about a hundred and ninety grams. Your slicer will give you the real number.” Visual: “~190 g PLA · 2 walls · 15 % infill (estimate).”

**Why:** Layerling really has a walls-and-infill estimator, and 2 walls/15% are its defaults. But no model, calculation output, or export is supplied to reproduce 190 g. The estimator uses volume and surface areas unavailable from the narration, plus assumed line and skin dimensions. The card correctly says estimate; the spoken “real number” does not. Prusa explicitly describes its slicer's filament figure as estimated.

Two slicer walls also do not mean a 2 mm CAD wall. Exporting and slicing the separated components is the missing practical handoff between this CAD workflow and printing.

**Replacement pending a captured result:** “I'll calculate a rough PLA estimate with two walls and fifteen percent infill. Then I'll export the parts and check my slicer's estimate.”

**Conditional replacement only after the result is captured:** “Layerling estimates about a hundred and ninety grams of PLA with these settings. My slicer gives a more specific estimate for the actual print.”

**Visual correction:** Show Calculate, the included components, material, and settings. Use 190 g only if the corrected model produces it. Export the print layout, not the assembled stack. Keep “estimate” on both CAD and slicer figures.

**Sources:** [estimator implementation](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/printEstimate.ts), [export and material estimate documentation](https://layerling.com/guide/files-and-saving.html), [Prusa on estimated filament and its safety buffer](https://help.prusa3d.com/article/prusa-openprinttag-upgrade-for-core-one-l_1246289).

### 10. “Pretty much any printer bed” is too broad

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence: manufacturer specifications and official application documentation.**

**Script:** THE PLAN: “a hundred and twenty by eighty millimeters, so they fit on pretty much any printer bed.” Visual: box outlines on a 256 mm plate.

**Why:** No evidence establishes that near-universal claim. For a concrete exception, Toybox's Alpha Three has a 75 × 80 mm bed. The finished mounts also extend beyond the basic box footprint. A 256 mm example plate establishes neither compatibility with other printers nor a complete layout with brims and all loose parts.

**Replacement:** “Each box starts at a hundred and twenty by eighty millimeters. Check the finished parts against your printer's usable bed area.”

**Visual correction:** Label the example as “256 × 256 mm bed.” Show the full parts, including mounts and clips, with usable margins. Smaller beds may need separate print jobs.

**Sources:** [Toybox Alpha Three manufacturer specifications](https://toybox.com/en-eu/pages/toybox-alpha-three-3d-printer), [Layerling printer selection and size warnings](https://layerling.com/guide/printing.html#choosing-your-printer).

### 11. Thirty millimeters is not an established two-finger allowance

**Grade: OPTIONAL**  
**Labels: HYPOTHESIS; CALCULATION**  
**Status of the ergonomic assertion: UNVERIFIABLE**  
**Evidence: source code establishes the chosen width, not human fit.**

**Script:** A GRIP TO LIFT IT: “thirty millimeters wide, which is plenty for two fingers.”

**Why:** The recess width is configurable and 30 mm is a valid value. Two fingers would have an average allowance of only 15 mm each before clearance. No hand dimensions or demonstration support “plenty.” The script's finger icon illustrates use but supplies no scale.

**Replacement:** “I'll make it thirty millimeters wide. You can widen it if you need more room for your fingers.”

**Visual correction:** Retain 30 mm and the finger icon, but avoid implying that two fingers have been shown to fit.

**Source:** [grip width and depth settings](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts).

### 12. Explain the substantial interior-depth cost of the solid foot

**Grade: OPTIONAL**  
**Labels: OBSERVED FACT; CALCULATION**  
**Evidence: source code.**

**Script:** THE STACKING FOOT: “Hollow foot, if you want to save a bit of filament. I'll leave it off here, so the floor stays nice and solid.”

**Why:** Hollow foot does not remove the floor. It lowers the floor toward the build plate while preserving wall thickness. With the selected solid-foot settings, the inside floor is 8.25 mm above the underside. That leaves 21.75 mm to the top rim in the nominally 30 mm box, and only 17.5 mm to its default divider tops. This matters when selecting contents. “Solid” here describes CAD geometry, not necessarily 100% slicer infill.

**Replacement:** “Hollow foot saves material and gives more room inside. I'll leave it off, which puts the floor about eight millimeters above the base.”

**Visual correction:** Dimension the 8.25 mm floor elevation in the section. Do not depict an open bottom when showing the hollow-foot option.

**Sources:** [floor-height formula and hollow-foot definition](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts), [actual hollow-foot construction](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellStack.ts).

### 13. Reversible stacking does not make the later transport mounts interchangeable

**Grade: OPTIONAL**  
**Labels: INTERPRETATION; CALCULATION**  
**Evidence: script's stated mount placement, supported by source-code geometry.**

**Script:** THE SECOND BOX: “either one can go on top of the other”; “a third or a fourth box later, and they'll all fit.”

**Why:** This is reasonable for the matching box openings and feet at that stage. The later latch mounts are assigned to specific upper and lower positions, however. Reversing the finished boxes will not automatically align their existing transport pins. Additional boxes also need compatible interfaces and appropriate mounting positions if they are to lock together.

**Replacement:** “Either box can stack on the other with these matching settings. The transport pins we'll add later will be positioned for this particular order.”

**Visual correction:** A reversed or expanded stack can illustrate stacking compatibility. Do not show the same clips locking every order without rebuilding and checking the mounts.

**Sources:** [foot/opening geometry](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellStack.ts), [pin-center spacing and mount geometry](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/latchShape.ts).

## 3. Claims that check out

These are confirmations of documented capability or arithmetic, not proof that the unprovided scene matches the script.

| Claim or visual | Label / evidence | Result and source |
|---|---|---|
| Free CAD running in a browser; shapes can be dragged in and sized numerically | OBSERVED FACT / project documentation | Supported by the [project README](https://github.com/henmedia/layerling). |
| Box dimensions 120 × 80 × 45 and 120 × 80 × 30 mm; blue/orange colors | INTERPRETATION / script consistency | Narration and visual directions agree. These are chosen inputs; the actual model is unverified. [Shape controls](https://layerling.com/guide/shapes.html). |
| Hollow, Wall thickness, Open sides: Top; preview then Hollow | OBSERVED FACT / documentation | The workflow and labels are supported. [Hollow guide](https://layerling.com/guide/edges-and-hollowing.html#hollowing-bodies). |
| Straight-sided body, stacking foot, narrower base, 45° flare, thin-wall rejection | OBSERVED FACT / source code | Supported, with the minimum and seating qualifications above. [Stack implementation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellStack.ts). |
| Hollow foot; front grip; selectable sides; 30 mm width; sloped grip ceiling | OBSERVED FACT / source code | Supported. [Foot settings](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts). |
| Even grid, By hand, across/along dividers, default 1.2 mm, adjustable height | OBSERVED FACT / interface and geometry source code | Names and behavior supported. [UI strings](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/messages.en.ts#L7203-L7228), [divider implementation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellGrid.ts). |
| One divider each way gives four cells; two and one give six | CALCULATION / independent arithmetic | Correct: 2 × 2 and 3 × 2. “Equal” describes the even grid, not identical usable volume after the front grip's local intrusion. |
| Stacking automatically limits divider height | OBSERVED FACT / source code | Supported. [Divider cap](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellGrid.ts#L224-L253). |
| Section view can reveal the nesting geometry | OBSERVED FACT / documentation | Supported; it changes the view rather than physically cutting the model. [Section-view guide](https://layerling.com/guide/view-and-workplane.html#looking-inside-the-section-view). |
| Push in; Stacking top; clip latches; matching stacking lid | OBSERVED FACT / source code | Supported. Stacking top uses a solid foot and tray; see finding 1. [Lid implementation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts), [named settings](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/messages.en.ts#L7175-L7193). |
| Two front latches plus the back option; clips snap over two pins and pivot on the lid pin | OBSERVED FACT / documentation | Four lid clips in total, plus two transport clips. The camera-battery-cover comparison is supported. [Latch explanation](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body). |
| Outside labels are engraved rather than raised | OBSERVED FACT / source code | Supported; label count remains the problem. [Label generation](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/lidTool.ts#L5329-L5345). |
| Stacking lid prints upright; separate clips lie on their side | OBSERVED FACT / source code | Intended orientation confirmed, not print success. [Lid orientation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts), [standalone clip orientation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/latchShape.ts). |
| Latch, Pins and clip, Separate Parts; three components per latch | OBSERVED FACT / source code | Supported: two pin-and-cheek assemblies and one clip. The actual spacing label is **Pin spacing**, so use that instead of the visual direction's “Latch spacing.” [Latch source](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/latchShape.ts), [UI label](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/messages.en.ts#L4482-L4486). |
| Dividers as a loose insert makes a removable tray; sliders and draw latches exist | OBSERVED FACT / interface source code | Supported as options, not all simultaneously compatible with Stacking top. [Insert label and explanation](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/messages.en.ts#L1118-L1120), [lid implementation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts). |

**Visual audit:** The 4/6 compartment cards, 120/80/45 and 120/80/30 fields, 2 mm wall fields, 4 mm feet, and 30 mm grips agree with the narration. “LATCHED LID” and “TRANSPORT CLIPS” name intended parts, not tested capabilities. The failed or unverified visuals are the six automatic label regions, implied rim seating at 41 mm, support-free upper transport mounts, all-clear report, weight result, and carrying animation. Use the actual **Pin spacing** label in the recording; “Latch spacing” is descriptive shorthand in the visual direction, not a separate numbered finding.

**Temperature audit:** No temperatures occur in the narration or visuals. There is no Fahrenheit/Celsius ordering error to correct.

## 4. Calculations rechecked

All entries below are **CALCULATION**. Formulas use the stated dimensions and the cited implementation; they are not measurements of a model or print.

| Item | Arithmetic and result | Meaning / limitation |
|---|---|---|
| Box A compartments | (1 + 1) × (1 + 1) = **4** | A divider count is one less than the number of strips. |
| Box B compartments | (2 + 1) × (1 + 1) = **6** | Correct. |
| Nominal inside opening | 120 − 2 × 2 = **116 mm**; 80 − 2 × 2 = **76 mm** | Plain, straight 2 mm walls. |
| Foot inset | 2 + 0.25 = **2.25 mm per side** | Wall thickness plus stacking play. |
| Foot dimensions | 120 − 2 × 2.25 = **115.5 mm**; 80 − 2 × 2.25 = **75.5 mm** | Main straight foot section, excluding its bottom chamfer and local grip. |
| Foot clearance | (116 − 115.5)/2 = (76 − 75.5)/2 = **0.25 mm per side** | Total dimension difference is 0.5 mm. |
| 45° flare | rise/run = tan(45°) = **1**; full rise = **2.25 mm** | Angle to horizontal and vertical is 45°. A 0.25 mm sideways clearance corresponds to 0.25 mm extra descent to contact. |
| Solid-foot floor elevation | 4 + (2 + 0.25) + 2 = **8.25 mm** | Measured from each box's underside. |
| Interior depth to rim | 45 − 8.25 = **36.75 mm**; 30 − 8.25 = **21.75 mm** | Outer heights are not usable compartment depths. |
| Stacking headroom | 4 + 0.25 = **4.25 mm** | Space above default divider tops. |
| Divider tops | 45 − 4.25 = **40.75 mm**; 30 − 4.25 = **25.75 mm** | Local elevation above each box's underside. |
| Divider height above floor | 40.75 − 8.25 = **32.5 mm**; 25.75 − 8.25 = **17.5 mm** | Before any manual lowering. |
| Script's upper-box elevation | 45 − 4 = **41 mm** | Correct arithmetic; not exact seating proof. |
| Divider gap at elevation 41 | 41 − 40.75 = **0.25 mm** | Ideal vertical gap under Box B. |
| Ideal flare seating | 45 − (4 + 0.25) = **40.75 mm** | Then foot-to-divider vertical gap = 40.75 − 40.75 = **0 mm**. See finding 5. |
| Bare stack height | At scripted position: 41 + 30 = **71 mm**. At ideal rim seat: 40.75 + 30 = **70.75 mm** | Excludes lid and projections. |
| Lid region-sampling plane | 30 − min(0.3, 30 × 0.02) = 30 − 0.3 = **29.7 mm** | 29.7 − 25.75 = **3.95 mm above the divider tops**. Hence one connected opening at the sampled height. |
| Normal lid fit | 0.2 × 2 = **0.4 mm total difference** | Nominal foot cross-section: 116 − 0.4 = **115.6 mm**, 76 − 0.4 = **75.6 mm**, away from chamfers. |
| Transport pin spacing | 24/2 = **12 mm each side of a centered seam** | Only if actually centered. Spacing alone does not set seam location or prove cheek clearance. |
| Clip count | 2 front + 2 back + 2 transport = **6 loose clips** | Four lid clips and two transport clips; do not assume their lengths are interchangeable. |
| Two-finger allowance | 30/2 = **15 mm per finger**, before clearance | Arithmetic only, not an ergonomic endorsement. |
| Basic plate layout | Two bare 120 mm widths: 2 × 120 = **240 mm**; two 80 mm rows: 2 × 80 = **160 mm** | Three bare rectangles can occupy three cells of a 240 × 160 mm layout on a 256 × 256 mm bed. Mounts, lid dimensions, clips, spacing, and brims still require checking. |
| Toybox exception | Box footprint = 120 × 80 = **9,600 mm²**; bed = 75 × 80 = **6,000 mm²** | The complete rectangular box footprint cannot fit that bed in any planar rotation. |

Geometry sources: [stacking constants](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/shellStackLimits.ts), [foot implementation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellStack.ts), [divider implementation](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/cadShellGrid.ts), [lid sampling formula](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/lidTool.ts#L3602-L3604), [pin-spacing definition](https://github.com/henmedia/layerling/blob/v1.195.0/apps/web/src/lib/latchShape.ts). Bed source: [Toybox specifications](https://toybox.com/en-eu/pages/toybox-alpha-three-3d-printer).

**190 g recheck:** The estimator uses PLA density 1.24 g/cm³, line width 0.42 mm, and nominal top/bottom skin 0.8 mm. With two walls, its effective side thickness is 2 × 0.42 = **0.84 mm**, and its flat-surface factor is max(0.84, 0.8) = **0.84 mm**.

For geometric volume V in mm³ and the estimator's side/flat surface areas S and F in mm²:

- Skin volume K = min[V, 0.84S + 0.84F].
- Estimated deposited volume P = K + 0.15(V − K).
- Estimated mass = (P/1,000) × 1.24 g.
- A 190 g prediction would require P = (190/1.24) × 1,000 = **153,225.81 mm³**, or **153.23 cm³**.

V, S, and F for the corrected full set are unavailable, so this is an independently checked formula and reverse calculation, **not verification of 190 g**. Multiplying the boxes' bounding volumes by 15% would be wrong: their cavities are empty, while shells and skins are counted separately. [Estimator source code](https://github.com/henmedia/layerling/blob/bbd0c8a6e0b3421b27955400600ac474b93c40c8/apps/web/src/lib/printEstimate.ts).

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION / UNVERIFIABLE: actual application sequence.** A recording of the local build is needed to establish the generated meshes, actual label count, final seating, mount attachment, clearances, exported part count, and estimator result. Public source inspection is strong evidence of intended behavior but does not authenticate the claimed local scene.
- **HYPOTHESIS / UNVERIFIABLE: support-free printing.** Inspect a real slice of the corrected model, then print it in the stated orientations. A CAD angle or green report alone cannot establish successful bridging, adhesion, surface quality, or fit.
- **HYPOTHESIS / UNVERIFIABLE: fit and operation.** Test box nesting, separation force, lid seating, and each clip's opening and closing. Section view measures nominal geometry, not printer error. A pin-and-hole test provides a starting clearance, not full validation of a long rectangular box or loaded latch.
- **HYPOTHESIS / UNVERIFIABLE: retention and carrying.** Test with identified contents and payload, including repeated operation. An animation demonstrates motion only. A successful lift supports that specimen and load, not a load rating.
- **HYPOTHESIS / UNVERIFIABLE: compartment isolation.** Use the smallest intended contents and test the closed organizer while tilted and handled. Looking at separate cells with the lid removed does not test migration above their walls.
- **HYPOTHESIS / UNVERIFIABLE: grip comfort and “a deeper foot holds ... better.”** The latter is a plausible geometric inference about lateral engagement, not a measured strength improvement. A deeper foot also changes the interior and seating conditions. A handling demonstration is needed for two-finger comfort and any claimed performance improvement.
- **OBSERVED FACT / evidence gap: actual mass.** Capture the CAD calculation and slicer prediction; weigh the finished parts to establish their mass. If reporting filament consumed, include waste separately rather than equating it with finished-part mass.
- **INTERPRETATION / UNVERIFIABLE: companion video's coverage and final description link.** The supplied [lid-video URL](https://youtu.be/CsmECflPWLI) could not be retrieved through the web tool. A [third-party social-post mirror](https://www.livequote.org/hashtag/layerling) associates it with Layers Explained and lids, but this is weaker evidence, not verification that it covers every named latch. Confirm the video contents and add the working link to the actual upload description before recording that promise. The joining companion appears only in setup material and is not part of the narration audit.

No additional blanket safety warning is needed for the ordinary sorting examples. The specific safety issue is relying on an untested printed connection to suspend a loaded box.

