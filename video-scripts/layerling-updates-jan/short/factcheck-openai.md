# Fact-check | Make a Drawer With Its Own Rails

## 1. Overall verdict

**INTERPRETATION** · Layerling’s documentation and v1.214.0 source code support the drawer workflow, both rail designs and all the front and pull choices. Two shots need clarification so viewers can reproduce when the drawer appears and how it reaches the rails. The full video covers seven other topics, and its reminder to check the cabinet roof is worth keeping.

## 2. Findings by severity

### 1. SHOULD FIX · OBSERVED FACT · When and where the drawer appears

> [VISUAL] “Tray appears. Rails under, then sides, section view. Three fronts. Five pulls.”
>
> “Click Hollow, and the drawer appears right beside its box.”

The visual puts the tray before rail selection. Layerling previews the box and its rails. It creates the separate drawer with its chosen front and pull when you click **Hollow**. For a fresh, unrotated box, the drawer is centred **in front**, as `companion.md` says at 1:22. “Beside” could suggest a left or right offset.

**Say** “Click Hollow, and the drawer appears in front of the box.”

**Show** the tray option switching on, then the two rail previews. Use finished examples for the fronts and pulls. Cut back to Hollow, then reveal the separate drawer.

**Sources** · [Layerling user guide, Hollowing bodies](https://layerling.com/guide/edges-and-hollowing.html) (documentation), [preview logic](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/LayerlingEditor.tsx#L14726-L14743), [drawer creation](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/LayerlingEditor.tsx#L13350-L13383) and [initial position](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/shellInsertShapes.ts#L67-L70) (source code).

### 2. SHOULD FIX · INTERPRETATION · The sliding shot needs a lift

> “Slide it in to check the fit, then move it back out to print.”
>
> [VISUAL] “Finished drawer sliding on its rails.” / “Drawer slides in and out.”

The drawer starts level with the box’s underside. Sliding it straight back at that height would put it through the box floor. Raise it to the rails first. A section view can show how the parts line up and reveal obvious overlaps. Dragging alone can’t establish that the printed drawer will slide freely.

**Say** “Lift it onto the rails to check alignment. Then put it back on the bed.”

**Show** the drawer already seated in the opening shot. In the final shot, raise it, slide it in and out in section view, then lower it clear of the box for printing.

**Sources** · [Initial elevation](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/shellInsertShapes.ts#L67-L70), [drawer floor calculation](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/shellInsert.ts#L484-L514) and [rail heights](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/shellRailLimits.ts#L12-L33) (source code). [Moving parts in Layerling](https://layerling.com/guide/select-and-arrange.html), [Section view](https://layerling.com/guide/view-and-workplane.html) and [Prusa, Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) (software and manufacturer documentation).

### 3. OPTIONAL · INTERPRETATION · Keep the support claim specific to the rails

> “Both are part of the box and print without supports.”

Layerling explicitly supports this claim for both rail designs. With the top closed and the box upright, the roof spans the empty cabinet. Long bridges can sag, so viewers shouldn’t assume the whole box will print unsupported. The full video flags this at 1:22.

**Say** “Both rail styles are built in and designed to print without supports.”

**On screen** “Check the roof in your slicer.”

**Sources** · [Layerling v1.212.0 release notes, Hollow](https://github.com/henmedia/layerling/releases/tag/v1.212.0) (project documentation) and [Prusa, Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802) (manufacturer documentation).

## 3. Claims that check out

| Script or visual | Result and evidence |
|---|---|
| Free browser CAD and a plain box | **OBSERVED FACT** · [Layerling](https://layerling.com/) and [Getting started](https://layerling.com/guide/getting-started.html) document browser use, free access and placing a Box on the workplane. |
| Hollow, front open, top closed, loose tray | **OBSERVED FACT** · Top starts on. Leave only Front open. Under Box extras, Loose tray without dividers makes the drawer. Hollow is the final button. [Guide](https://layerling.com/guide/edges-and-hollowing.html) (documentation), [panel](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShellPanel.tsx#L507-L513) and [English labels](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L1560-L1624) (source code). |
| Under, then sides in section | **OBSERVED FACT** · Show a guide beside each floor strip. For the side option, show the drawer’s matching runners resting on the sloped wall rails. [Release notes](https://github.com/henmedia/layerling/releases/tag/v1.212.0) (documentation) and [runner geometry](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/shellInsert.ts#L38-L46) (source code). |
| Three added fronts hide gaps. Five ways to pull. | **OBSERVED FACT** · Flat, Bevelled and Framed overlay the opening. Own wall is the unadorned alternative. Round knob, Grip bar, Bow, Cup and Notch match the narration. Show the notch cut into the upper edge. [English controls](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L1261-L1296) (source code) and [guide](https://layerling.com/guide/edges-and-hollowing.html) (documentation). |
| “Seven more new things to try” | **OBSERVED FACT** · The supplied `companion.md` introduces eight topics at 0:17. Its drawer sections at 0:36 and 1:22 describe the same options. The seven others are listed below. Publication is user-confirmed. Channel availability is **UNVERIFIABLE** from the scripts alone and was excluded from web search as requested. |

**INTERPRETATION** · No unsafe action stands out in the proposed demonstration. The Short gives no temperatures, measured angles or dimensional labels to reconcile.

## 4. Calculations rechecked

- **CALCULATION** · Under the drawer, 1 left strip + 1 right strip = **2 strips**. At the sides, 1 left rail + 1 right rail = **2 rails**. These are alternatives. The guides are separate features.
- **CALCULATION** · 1 flat + 1 bevelled + 1 framed = **3 added fronts**. 2 pulls (knob and bar) + 3 (bow, cup and notch) = **5 pulls**. Neither the plain wall nor “None” adds to these counts.
- **CALCULATION** · 8 topics − 1 drawer topic = **7 more**. In `companion.md` they are the bearing (2:01), cable chain (3:20), French cleats (4:17), house roof (5:18), adapter (5:59), Blend (6:44) and turntable video (7:40). Fronts and handles continue the drawer topic.
- **CALCULATION** · For the sliding shot, let **t** be the box floor thickness in millimetres. From plate level, the nominal lift is **t + 2.0 mm** for under-drawer rails or **t + 0.4 mm** for side rails. Both offsets are measured above the inside floor. The script gives no value for **t**. [Layerling rail constants and selection logic](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/shellRailLimits.ts#L12-L33) (source code).

## 5. What needs a real demonstration

**OBSERVED FACT** · The supplied visual describes planned shots. The actual screen sequence and alignment throughout the slide are **UNVERIFIABLE** without footage. A section view would help reveal any overlap.

**INTERPRETATION** · How much the roof sags, how cleanly the rails print without supports and whether the drawer slides freely remain **UNVERIFIABLE** without a print. Inspect the sliced roof and rails, then print the parts separately and try the full travel. The result applies to that setup.

I reviewed the scripts, documentation and source code. I didn’t run Layerling, slice a model or print parts.
