# Fact-check: A Tool Tray From One Photo

## 1. Overall verdict

The Short describes a real Layerling workflow, supported by official documentation and version 1.194.0 source code. Its clearest error is promising that the companion covers every setting; the photography instructions, automatic-tracing claim and measurement advice also need small clarifications. The supplied scripts agree on the photo-editing story, but neither establishes that the depicted pockets or printed fit were actually demonstrated.

Reviewed on December 6, 2026. Scope: every narration sentence and proposed visual in script.md; companion.md used only to check coverage and consistency. Setup headers were excluded from the factual review. Findings: **1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL**.

## 2. Findings, ordered by severity

### 1. The companion does not cover every setting

**Quote:** CLOSE: “Every setting is in the full video on the channel.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: supplied companion script and versioned source code.**

The companion's A TRAY FOR EVERY TOOL and TOOL INSERT SETTINGS chapters cover photo setup, sensitivity, output type, pocket depth, clearance, recess placement and shape, pocket exclusion, bevel and smoothing. They do not explain floor thickness, recess width, border width, corner radius or manually setting the tray dimensions. These controls exist in the 1.194.0 panel. “Every” therefore promises coverage absent from the supplied full-video script.

**Replacement:** “The full video walks through the main settings.”

The end-card wording, “full video on the channel,” can stay. The user identifies the companion as already published; its availability was not independently searched.

**Sources:** companion.md, the two named chapters; [version 1.194.0 panel source, controls around lines 544–590](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ToolInsertPanel.tsx#L544).

### 2. Include the sheet framing and lighting conditions

**Quote:** HOW: “Lay the tools on a sheet of paper, on a darker table, and shoot from straight above, as high up as you can.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official documentation and source code.**

The guide recommends a fully visible sheet and even, shadow-free lighting. These matter to detecting the reference and tool boundaries. The companion includes both conditions; the Short omits them. A higher camera reduces the documented size error from raised tools, but does not eliminate it.

**Replacement:** “Space the tools on plain paper on a darker table. Shoot straight down from high above in even light, with the whole sheet visible.”

**Visual adjustment:** Keep the paper's boundary visible in the initial photo. The later close-up can crop in on the merged pocket.

**Sources:** [official guide, Tool insert](https://layerling.com/guide/threads-and-mechanics.html); [versioned photo instructions, line 3918](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L3918). The 1.194.0 release also documents manual recovery of cropped corners, so full-sheet framing is good practice rather than an absolute software requirement: [official release notes](https://github.com/henmedia/layerling/releases/tag/v1.194.0).

### 3. Automatic tracing does not establish that every tool is found

**Quotes:** HOW: “It straightens the picture and traces every tool.” HOOK: “One photo of your tools, and Layerling cuts a tray with a pocket for each one.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official documentation and versioned source code.**

The software uses image segmentation, not guaranteed recognition of each physical tool. Its interface explicitly allows for missed light regions, included shadows and failure to find tools. The subsequent merged-pocket anecdote usefully acknowledges one failure mode, but “every tool” still overstates completeness. Keep the plain workflow description and remove the guarantee.

**Replacement for HOW:** “It straightens the picture and traces the tool outlines.”

**Replacement for HOOK:** “One photo of your tools, and Layerling designs a tray shaped around them.”

“Check the outlines first” should stay. No extra spoken disclaimer is needed.

**Sources:** [versioned interface source, sensitivity and detection messages, lines 3943–3967](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L3943); [outline-generation implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts#L499).

### 4. Explain what the pocket measurement and test establish

**Quote:** SETTINGS: “Measure one pocket against the real tool, and print a test before the whole tray.”

**Visual:** “MEASURE ONE TOOL · PRINT ONE TEST POCKET.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code and official documentation.**

Clearance deliberately enlarges a pocket. Comparing its width directly with the tool's width without allowing for that gap can misidentify correct sizing as a scale error. A bevel also enlarges the mouth, so measure below it and away from a finger recess. The companion uses a bevel, making that distinction relevant to reused footage.

A physical test can establish fit and removal for the tested tool and pocket. It cannot establish correct tracing or fit for every other tool. The script does not explicitly claim otherwise, so retain its useful test recommendation with clearer wording.

**Replacement:** “Check one pocket's size, allowing for the gap. Print that pocket and try the tool before printing the whole tray.”

**Replacement caption:** “CHECK SIZE + CLEARANCE · TEST ONE POCKET.”

**Sources:** [clearance and bevel definitions in versioned source](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts#L39); [official printing guide, clearance and fit testing](https://layerling.com/guide/printing.html). The arithmetic is shown in section 4.

### 5. Identify the displayed depth as a measured example

**Quote:** SETTINGS visual: “Settings panel zoomed: Pocket depth 15”. Narration: “Set the pocket depth for your thickest tool”.

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: source code and official documentation.**

The visual specification omits a unit. Add one if the crop does not already show it. Fifteen millimeters is a permitted example, but it is not the version's default, which is 10 mm. The script does not call it a default, so that is not an error. No supplied measurement establishes that 15 mm suits these tools.

**Replacement visual:** “Pocket depth: 15 mm · this example”. Keep the narration if footage supports the choice. The guide suggests roughly half the thickest tool's thickness as a starting point, not necessarily burying it completely.

**Sources:** [versioned defaults and millimeter definitions](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts#L47); [official depth guidance](https://layerling.com/guide/threads-and-mechanics.html).

## 3. Claims that check out

| Claim or visual | Label and evidence | Result |
|---|---|---|
| One source photo can generate a tool-tray model. | OBSERVED FACT; official release documentation. [1.193.0 release](https://github.com/henmedia/layerling/releases/tag/v1.193.0) | Supported as a capability. Editing that source photo does not make the closing “from one photo” contradictory. |
| Darker table, overhead photo, selected paper size, paper-derived scale and picture straightening. | OBSERVED FACT; official release documentation. [1.193.0 release](https://github.com/henmedia/layerling/releases/tag/v1.193.0) | Supported. Correct corner placement still matters. |
| Tool insert, Pockets, Room all round, Pocket depth and Make insert are valid labels. | OBSERVED FACT; versioned UI source. [English strings](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/messages.en.ts#L3917) | The Short's names check out. The companion's shorthand “Depth” should not replace the Short's correct pocket-depth label. |
| Check outlines before making the insert; nearby tools can share a pocket. | OBSERVED FACT; official documentation. [Tool insert guide](https://layerling.com/guide/threads-and-mechanics.html) | Supported generally. The particular pliers/deburring-tool event remains UNVERIFIABLE from the scripts alone. |
| Add room around the tool; click beside it for a grip recess; then make the insert. | OBSERVED FACT; source code. [Panel implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/components/workplane/ToolInsertPanel.tsx) | Supported. The panel starts in recess-placement mode. Place the recess so it intersects the pocket. |
| Pocket depth is a manual setting, with one common initial depth. | OBSERVED FACT; source code and documentation. [Settings model](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts), [guide](https://layerling.com/guide/threads-and-mechanics.html) | Supported; an overhead outline does not supply measured tool thickness. |
| Print a small fit test before the full tray. | OBSERVED FACT; official printing documentation. [Printing guide](https://layerling.com/guide/printing.html) | Supported advice. A digital model or dimension check is not a physical fit test. |
| Merged-pocket story, removal of the deburring tool, remaining four tools and the full-video destination. | OBSERVED FACT; supplied companion script, relevant tray chapters. No external URL. | Consistent at script level. The exact footage and physical outcome remain unverified. |

**INTERPRETATION, visual consistency:** The HOW sequence matches the narrated before/after story. Show the edited photo with its pocket overlay when saying “four pockets”; a plain photograph alone cannot establish the detected-pocket count. The SETTINGS caption has the same intended sequence as the narration, subject to finding 4. The turning tray in HOOK and CLOSE can demonstrate a finished CAD model; it does not by itself demonstrate a printed tray or fit.

**OBSERVED FACT, script inspection:** The Short contains no temperature or numerical angle claims. Fahrenheit-first formatting and angle-reference consistency therefore require no changes. No conflicting tool names or explicit numerical contradiction with the companion was found. Apart from the scope promise in finding 1, the companion covers what the Short points toward.

**INTERPRETATION, safety review:** No concrete unsafe procedure is specified in the Short. It recommends a test print and does not instruct viewers to climb for the photograph or operate the depicted cutting tools. No additional safety finding is justified by the supplied text; actual staging was not available to inspect.

## 4. Calculations rechecked

The Short contains no explicit calculation. Its pocket count and the arithmetic relevant to its proposed measurement check are as follows.

1. **CALCULATION; supplied companion's five-tool list.** Five tools with two merged into one region would give `5 - 2 + 1 = 4` tool-pocket regions, assuming the other three are detected separately. Removing one of the merged tools leaves `5 - 1 = 4` tools and potentially four separate tool pockets. Thus both before and after can have four pockets: count alone does not prove the error was corrected. Finger recesses and false detections are excluded from this count.

2. **CALCULATION; source-code definition of per-side clearance.** For an accurately traced straight span, with no bevel at the measurement height, `pocket width = tool width + clearance + clearance`. Illustrative inputs, not measurements from this video: `100 mm + 0.5 mm + 0.5 mm = 101 mm`. The intentional difference is `101 - 100 = 1 mm`. This explains finding 4; it does not predict all details of a curved or imperfectly traced pocket. [Clearance implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts#L499).

3. **CALCULATION; pocket depth versus total tray height.** For the plain box/drawer mode, the source computes height as pocket depth plus floor thickness. If the shown 15 mm depth uses the unchanged 2 mm floor default, `15 + 2 = 17 mm` total height. This is conditional, not a claim that the actual tray is 17 mm tall; neither its floor setting nor output mode is specified in the Short. [Defaults and height calculation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts#L604).

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE; first-person event.** Whether the actual pliers and deburring tool merged, which image edit was performed, and whether the revised input produced the four intended pockets. The companion repeats the account but is not independent evidence. Inspect the original photo, edited photo and resulting overlays.
- **UNVERIFIABLE; causal attribution.** Proximity is a plausible explanation for a shared pocket. **HYPOTHESIS:** the specific result may also depend on shadows, segmentation and clearance. Establishing the cause requires the actual input and settings, not just a caption. [Detection implementation](https://github.com/henmedia/layerling/blob/v1.194.0/apps/web/src/lib/toolInsert.ts).
- **UNVERIFIABLE; dimensions and fit.** Actual tool thickness, correct paper selection and corners, residual perspective error, appropriate 15 mm depth, accessible recesses and fit of each tool need measurements or direct demonstration. One successful pocket cannot verify all others.
- **UNVERIFIABLE; final visuals.** The supplied files contain visual directions, not the SHOW_TRAY clip, screenshots or a physical print. Confirm that the opening and closing use the same corrected tray, and that settings and captions match the recorded UI.

The review used web search, official pages and read-only source inspection. No slicer, printer, Layerling runtime test or physical experiment was run. No forum/issue report or study was needed as evidence for the conclusions; source inspection establishes implementation details, not successful execution on the creator's photo.
