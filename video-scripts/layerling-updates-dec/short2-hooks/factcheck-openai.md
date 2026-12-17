# Fact-check: Five New Pegboard Hooks

## 1. Overall verdict

The Short's factual claims are supported by Layerling's documentation and version 1.194.0 source code, with no MUST FIX or SHOULD FIX findings. Its promise about boxes and labels matches companion.md, and its five new styles agree with the companion's detailed pegboard sections. One OPTIONAL finding concerns missing units in the written visual directions; physical fit, strength and the actual footage remain unverified.

Reviewed on December 6, 2026. The setup headers were excluded, and the supplied files were treated solely as review material. Web searches located the official release notes and guide; the GitHub connector supplied versioned source files when the web reader could not retrieve them. No slicer, editor, printer or physical experiment was run. No forum report is used to establish a finding.

## 2. Findings ordered by severity

### 1. Keep measurement units visible in the graphics

- **Quoted directions:** THE HOOKS: “Arm length 50, Tip height 12, Fork gap 10.” THE BOARD: “Nordic Board 240 x 200”.
- **Grade:** OPTIONAL.
- **Label:** INTERPRETATION, supported by source code.
- **Why:** The numbers are valid millimeter settings, but the written graphic directions omit their units. This matters if these become standalone overlays or the vertical crop removes the interface's unit indicators. No change is needed if the captured controls already show units clearly. This is a presentation ambiguity, not an incorrect value.
- **Replacement visual wording:** “Arm length 50 mm; Tip height 12 mm; Fork gap 10 mm.” “Nordic Board: 240 mm wide, 200 mm high.” Narration can stay unchanged.
- **Sources:** [Inspector unit handling and controls](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShapeInspector.tsx), especially `propertyUsesLengthUnit`, and [millimeter geometry and parameter limits](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts).

## 3. Claims that check out

Every factual narration statement is covered below. An OBSERVED FACT about documentation or code establishes documented behavior, not independently tested physical performance.

| Script claim or visual | Label and evidence type | Result and source |
|---|---|---|
| “Five new pegboard hooks in Layerling” | OBSERVED FACT; official release documentation | Version 1.194.0 adds five holder styles alongside the existing Standard plate. “Hooks” is reasonable shorthand for this Nordic Hook family, including its shelf and pin rack. [Release notes](https://github.com/henmedia/layerling/releases/tag/v1.194.0). |
| “They're made for IKEA Skådis pegboards.” | OBSERVED FACT; developer documentation | Layerling explicitly identifies compatibility with this system. This is a design-compatibility statement, not an IKEA endorsement or a guarantee for every print. [Release notes](https://github.com/henmedia/layerling/releases/tag/v1.194.0). |
| Drag in Nordic Hook; select Hook style | OBSERVED FACT; source code | The library contains Nordic Hook, and its inspector offers the style selector. [Library implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shapeCatalog.ts), [inspector](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShapeInspector.tsx). |
| J hook for headphones; Double hook; Fork for pliers; Shelf; Pin rack for keys | OBSERVED FACT; documentation and source code | The names, shapes and intended uses match the official guide and English interface catalogue. Intended uses do not establish load capacity. [Guide, Wall-System](https://layerling.com/guide/threads-and-mechanics.html#wall-system), [English labels and hints](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts). |
| “Arm length, tip height and the fork gap are all settings.” | OBSERVED FACT; source code | Correct. Tip height appears for J hook, Double hook and Shelf; Fork gap appears for Fork. The pin rack uses the label Pin length. Show the named controls with their corresponding styles, as the switching visual allows. [Inspector](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShapeInspector.tsx). |
| Round edges removes sharp peg corners while preserving passage through slots | OBSERVED FACT; documentation and source code | Supported as a geometry claim: the outer rounding removes material and is capped at 1.5 mm. It is distinct from Rounded inner corners. No extra spoken hedge is needed in this modeling demonstration. [Release notes](https://github.com/henmedia/layerling/releases/tag/v1.194.0), [geometry](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts). |
| Drag in Nordic Board and set its size | OBSERVED FACT; source code | Nordic Board is a library entry; its inspector exposes width and height. The specified 240 by 200 mm is within the controls' allowed range. [Library](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/shapeCatalog.ts), [inspector](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShapeInspector.tsx). |
| Layerling reports slot and screw-hole counts | OBSERVED FACT; source code | The width row's hint displays counts from `skadisBoardLayout`. The written “slots hint” direction should retain both counts when this sentence plays. [Inspector](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShapeInspector.tsx), [hint text](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts). |
| Place one of each style on the board to see how far they stick out before printing | INTERPRETATION; supported by geometry source code | A correctly positioned CAD assembly can show modeled projection. It cannot measure insertion force, wobble or load capacity. The narration only claims a preview of projection, so the proposed demonstration is appropriate. Five default-width plates can fit in one row; arithmetic follows below. [Geometry](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts). |
| Increase Room in the slot for a tight fit; decrease it for wobble | OBSERVED FACT; documentation and source code | This is the documented adjustment direction. A hook's setting changes its mounting geometry; a board's same-named setting enlarges its slots. Show the hook selected when discussing adjustment for a purchased IKEA board. [Guide](https://layerling.com/guide/threads-and-mechanics.html#wall-system), [inspector](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ShapeInspector.tsx). |
| “Boxes and labels are in the full video” | OBSERVED FACT; supplied companion script | Confirmed in companion.md, BOXES AND LABELS (4:45): Nordic Box, its label holder, and the separate Label part are all covered. No web search for the published video was performed. |
| “And here's the board with all five”; opening and closing board visuals | INTERPRETATION; supplied scripts | Consistent with the five new styles listed in both scripts. The companion's opening direction mentions six styles, which can include Standard; its detailed board sequence specifies the same five new styles as the Short. The actual five-item shot is UNVERIFIABLE from text alone. |

**Other requested checks:** No contradictory numbers or names were found between the Short and the relevant companion sections. The Short contains no temperatures, angles, empirical performance comparisons or unsupported frequency claims. There is no explicit hazardous procedure or unsupported weight rating. The full-length script's separate support discussion exists, but its technical claims were not independently fact-checked here.

## 4. Calculations rechecked

The Short states settings and a count, rather than an explicit equation. The following independent arithmetic checks those numbers and the proposed layout. All dimensional inputs below are in millimeters, using the [versioned geometry source](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/skadisGeometry.ts); these are CALCULATIONS, not results from running Layerling.

1. **New styles:** J + Double + Fork + Shelf + Pin rack = 1 + 1 + 1 + 1 + 1 = **5**. Adding the pre-existing Standard gives **6 total choices**, not six new choices.
2. **Shown settings:** Arm length satisfies 5 ≤ **50** ≤ 150; Tip height satisfies 0 ≤ **12** ≤ 100; Fork gap satisfies 2 ≤ **10** ≤ 80. With the default 30 mm plate height, 5 mm arm thickness and 16 mm Curve width, the J hook has 30 − 5 − (16 ÷ 2) = **17 mm** available tip rise, so 12 mm is not clipped. A default 30 mm wide fork allows up to 30 − 4 = **26 mm** gap, so 10 mm also fits.
3. **Five plates in a row:** For default 30 mm wide plates on matching slots 40 mm apart, the occupied width is (5 − 1) × 40 + 30 = **190 mm**. A 240 mm board leaves 240 − 190 = **50 mm**, or **25 mm per side** when centered. Adjacent plates have 40 − 30 = **10 mm** between them. This establishes a feasible model layout, not clearance for five actual stored objects or for resized plates.
4. **Expected board hint:** Assuming 240 mm width, 200 mm height, default 0.2 mm board clearance and screw holes enabled, slot dimensions are 5 + 2 × 0.2 = **5.4 mm** and 15 + 2 × 0.2 = **15.4 mm**. With 7.5 mm edge margins and 20 mm candidate spacing, columns = floor((240 − 15 − 5.4) ÷ 20) + 1 = **11**; vertical candidate positions = floor((200 − 15 − 15.4) ÷ 20) + 1 = **9**. Alternating positions give 6 × 5 + 5 × 4 = **50 slots**. Two distinct corner screw positions on each outer column give 2 × 2 = **4 screw holes**. Expect “Slots: 50, screw holes: 4” under these assumptions; the Short itself does not assert a particular count.
5. **Rounding cap:** The code uses min(3, 5, 5 − 2 × 1) ÷ 2 = 3 ÷ 2 = **1.5 mm**. This supports preservation of the intended mounting geometry, not a measured fit tolerance on a printed part.

## 5. What cannot be verified without a real demonstration

- **Physical fit: UNVERIFIABLE here.** Print a hook and try it on the intended board to establish insertion, removal and wobble. The developer's adjustment guidance is documented, but neither a render nor matching nominal dimensions demonstrates the result for a specific printer and board. [Official guidance](https://layerling.com/guide/threads-and-mechanics.html#wall-system).
- **Holding the actual objects: UNVERIFIABLE here.** The headphone band, pliers and key rings must fit the chosen dimensions. Strength and long-term retention need physical testing; the stated use cases provide no tested weight rating.
- **Printing success: UNVERIFIABLE here.** The pin-rack hint explicitly calls for supports under sideways pins in the stated orientation. Orientation and support placement require an actual slicer check; finished print quality requires a print. The Short does not claim support-free printing, so this is a production check rather than a correction. [Versioned pin-rack hint](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts).
- **Footage and on-screen results: UNVERIFIABLE here.** SHOW_BOARD and the final clips were not supplied. Inspect the edit for five new styles, correct units, the proper selected object, and mounts aligned with slots rather than intersecting the board. A side view can establish modeled projection; physical printing is unnecessary for that limited claim.

**Finding count: 0 MUST FIX, 0 SHOULD FIX, 1 OPTIONAL.**
