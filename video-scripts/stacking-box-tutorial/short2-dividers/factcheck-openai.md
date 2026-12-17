# Fact-check: Compartments in Seconds

## 1. Overall verdict

The Short's basic workflow, divider thickness and six-compartment count are supported, and its full-video promise matches companion.md. Fix the lid explanation because the solid plug depends on a setting the Short omits, and the proposed section view cannot establish printed containment. Two smaller corrections concern unequal clear compartment widths and the existing walls retained when switching to By hand.

Reviewed on December 9, 2026. Scope: all narration and visual directions in script.md, with title and cover wording checked where relevant. Setup metadata was excluded; companion.md was used only for coverage and consistency, without searching for the published video or independently fact-checking it.

Evidence consists of official documentation and inspected public source code. Code links below pin revision `b017dbb95eb841321fc13ad2d3f2546f235eda5d`, whose [package.json](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/package.json#L3) identifies version 1.196.0. This is not verification of the creator's local build or footage. No forum/issue reports or studies are relied on, and no slicer, printer or CAD experiment was run.

## 2. Findings, ordered by severity

### 1. Specify the lid configuration and avoid claiming proven containment

**Quote:** “Because this box is stackable, the dividers stop just below the rim. Then the lid's plug comes down to just above them, so when it's closed, the nuts stay out of the washers.”

**Visual:** “Section through the closed lid: plug just above the divider tops.”

**Grade: MUST FIX**  
**Labels: OBSERVED FACT; CALCULATION; INTERPRETATION.** Evidence: source code and supplied companion script. Printed retention: **UNVERIFIABLE** from the supplied material.

The source distinguishes an ordinary Push in lid's hollow lip from the solid foot generated with **Stacking top**. The companion explicitly chooses Push in and Stacking top; the Short never identifies that essential lid setting. On this box, dividers below the rim do not create separate openings at the rim, so an ordinary perimeter lip is not equivalent to a solid plug covering the divider tops.

The modeled proximity is consistent with the companion's configuration: a 4 mm stacking foot leaves divider tops 4.25 mm below the rim, while the default lid depth is 4 mm. That implies a nominal 0.25 mm vertical gap over the dividers, not contact or a seal. Other foot, divider-height or lid-depth settings change that relationship. Whether the printed box prevents migration depends on the actual parts, closure and printed geometry. A section illustrates geometry; it cannot demonstrate containment during handling.

**Replacement narration:**

> With Stackable on, the dividers stop below the rim. Our lid uses Stacking top, putting a solid plug just above them. That helps keep the nuts and washers separated when it's closed.

**Visual correction:** Show Stackable enabled with Foot height 4 mm, then the lid's Push in and Stacking top settings. Use the actual model section, retaining the small gap. If dimensioned, label it “0.25 mm nominal gap” only after confirming the model's lid depth is 4 mm. Do not show the plug touching or sealing against the dividers.

**Sources:** [Stacking clearance rule, lines 8 and 25–30](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/shellStackLimits.ts#L25); [divider height cap, lines 247–252](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/cadShellGrid.ts#L247); [lid defaults, line 351](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/lidTool.ts#L350); [solid stacking plug branch, lines 4241–4246, versus hollow lip, lines 4263–4266](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/lidTool.ts#L4241). Local comparison: companion.md, THE SECOND BOX and THE LID.

### 2. Six compartments, but not exactly equal clear widths

**Quote:** “Two across and one along gives six equal compartments.”

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; CALCULATION.** Evidence: source code; independent arithmetic below.

Even grid spaces divider centerlines at equal fractions of the cavity width. Finite wall thickness makes the middle column narrower than the outer columns: it loses half a divider on both sides, whereas each outer column loses half a divider on only one side. At 1.2 mm thickness, that difference is 0.6 mm. The count of six is correct; “equal” is unnecessarily exact. The companion's six-compartment line does not make this equality claim.

**Replacement narration:**

> Two across and one along gives you six compartments.

**Visual correction:** Keep “6 COMPARTMENTS” and the 2/1 settings. Do not add identical clear-width dimensions to every column.

**Source:** [actual divider placement, lines 288–294](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/cadShellGrid.ts#L288).

### 3. By hand retains the grid; switching alone does not open a long slot

**Quote:** “If you need one long slot for a screwdriver, switch to By hand and click each wall in wherever you want it.”

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION.** Evidence: official documentation and source code.

The first switch converts existing grid dividers into editable walls. Adding more walls to that grid cannot create an uninterrupted long slot across its existing partitions. The editor adds a wall through a selected compartment; dragging moves it and dragging an end changes its length. The present wording skips the removal or shortening needed for the stated example and overstates arbitrary placement by clicking alone.

**Replacement narration:**

> Need a long slot for a screwdriver? Switch to By hand, remove the walls in its way, then drag the others into place.

**Visual correction:** Replace the generic flash with a brief view of a wall being removed or shortened and the resulting continuous slot. Return to the six-compartment grid before the closing shot, since the slot is an alternative layout.

**Sources:** [official guide, Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html#hollowing-bodies); [mode-switch handler, lines 500–507](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/components/workplane/ShellPanel.tsx#L500); [editor labels and behavior descriptions, lines 7280–7297](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/messages.en.ts#L7280).

## 3. Claims that check out

| Script claim or visual | Assessment and evidence |
| --- | --- |
| HOOK: six compartments without drawing individual walls; cover “NO DRAWING” | **OBSERVED FACT — source code:** the grid builds walls from counts. The claimed workflow is supported; the creator's personal recording history remains unverified. [Grid generation](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/cadShellGrid.ts#L288). |
| HOW: select the box, click Hollow; Dividers has Even grid and By hand | **OBSERVED FACT — documentation/source code:** the workflow and names match. [Official instructions](https://layerling.com/guide/edges-and-hollowing.html#hollowing-bodies), [English labels](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/messages.en.ts#L7254). |
| HOW: two across, one along; graphic “6 COMPARTMENTS” | **CALCULATION:** three columns times two rows gives six. The graphic agrees with the narration's count. |
| HOW: walls start at 1.2 millimeters; graphic “1.2 mm” | **OBSERVED FACT — source code:** 1.2 mm is the divider default. Attach the label to an internal divider; the companion uses 2 mm outer walls. [Shell default](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/shellGridLimits.ts#L32), [numeric constant](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/gridfinityGeometry.ts#L390). |
| LID: stackable box dividers stop below the rim | **OBSERVED FACT — source code:** their height is capped to reserve space for a stacking foot. [Height cap](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/cadShellGrid.ts#L247). The specific lid outcome needs finding 1's qualification. |
| CLOSE: full video builds the whole stack, lid and clips included | **OBSERVED FACT — supplied companion script:** THE FIRST BOX, THE SECOND BOX, STACK THEM UP, THE LID and THE SIDE CLIPS cover exactly that. No web lookup of the video was made. |
| HOOK/CLOSE visuals: orange six-compartment box; screws, nuts and washers; ready to fill | **OBSERVED FACT — supplied companion script:** THE SECOND BOX specifies orange, six compartments and those intended contents. **INTERPRETATION:** suitable use is plausible for parts that fit; no particular fastener or screwdriver dimensions are promised. Actual footage was not supplied. |
| Title: “Free CAD” | **OBSERVED FACT — official documentation:** Layerling is offered free, without an account. [Official product page](https://layerling.com/). |

No contradictory numbers or names were found between the Short and companion. No angles or temperatures appear in the Short, so angle-reference and Fahrenheit-first checks are not applicable. **INTERPRETATION:** the Short contains no hazardous operating instruction requiring an additional safety warning; the unsupported containment assurance is addressed in finding 1.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the stated counts and companion dimensions. They are not measured model or print results.

1. **Compartment count:** `(2 + 1) × (1 + 1) = 3 × 2 = 6`. Three divider walls create six cells, not three cells.
2. **Clear dimensions explaining “equal”:** the companion's box is 120 × 80 mm with 2 mm outer walls. Its rectangular cavity is `120 − 2 × 2 = 116 mm` across and `80 − 2 × 2 = 76 mm` along. The inspected placement rule gives a centerline pitch of `116 ÷ 3 = 38.6667 mm`. At 1.2 mm divider thickness, outer-column clear widths are `38.6667 − 1.2 ÷ 2 = 38.0667 mm`; the middle is `38.6667 − 1.2 = 37.4667 mm`. Difference: `38.0667 − 37.4667 = 0.6 mm`. Each row's clear depth is `76 ÷ 2 − 1.2 ÷ 2 = 37.4 mm`. This confirms six cells with two different clear widths. [Placement formula](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/cadShellGrid.ts#L288).
3. **Conditional lid clearance:** with the companion's 4 mm stacking foot, divider setback is `4 + 0.25 = 4.25 mm`. At the source's default 4 mm lid depth, nominal vertical clearance is `4.25 − 4 = 0.25 mm`. For a box standing on its own base at 30 mm height, divider tops are `30 − 4.25 = 25.75 mm` high and the plug bottom is `30 − 4 = 26 mm`. These use the same rim/base reference. The 0.25 mm result is vertical clearance, not the lid's separate lateral Fit setting. [Setback rule](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/shellStackLimits.ts#L25), [lid depth default](https://github.com/henmedia/layerling/blob/b017dbb95eb841321fc13ad2d3f2546f235eda5d/apps/web/src/lib/lidTool.ts#L350).

The 1.2 mm statement is a sourced default, not a calculation. “In Seconds” has no numerical duration or timing evidence to recalculate.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE — HYPOTHESIS:** the printed lid keeps the chosen nuts and washers separated during handling. Test a closed, fully seated printed lid with the actual smallest intended contents, including tilting/inverting and representative movement. Report the tested contents and conditions. A successful test supports those conditions, not every possible small part.
- **UNVERIFIABLE — OBSERVED FACT claimed by the script:** the creator made this exact model without manually drawing walls, and the finished footage shows the stated orange box and settings. Source code establishes capability, not what happened in the recording. Check the unedited workflow and model; a printer is unnecessary for this check.
- **UNVERIFIABLE — HYPOTHESIS:** creation takes only “seconds” for the demonstrated starting point. Use a continuous timed recording if retaining that as a literal performance promise; a sped-up montage does not measure elapsed construction time.
- **UNVERIFIABLE — INTERPRETATION:** the depicted screwdriver fits its proposed slot, and the printed box is ready for the intended hardware. Show or measure the actual items against the usable interior. No item dimensions, physical print or model file were supplied.

The proposed top view can establish the visible compartment count. A dimensioned CAD section can establish nominal separation at the cut plane, but neither can measure printed fit, prove retention, or substantiate a timed workflow.

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL.**
