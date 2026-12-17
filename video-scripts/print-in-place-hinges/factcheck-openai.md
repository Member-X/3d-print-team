# Fact-check: Print-in-Place

## 1. Overall verdict

The central explanation is sound, and Layerling's documentation and source code support most of the named tools, defaults, and dimensions. Before recording, fix the automatic-count UI description, the clearance-test promises, the overhang explanation, and the claims that imply guaranteed movement. The proposed CAD animations can explain the mechanism, but they cannot establish the stated printing results.

Reviewed on 2026-11-16. Scope: every factual assertion in the narration and every proposed visual, excluding the setup metadata as requested. Sources below are primary documentation or source code; no forum, issue-report, or secondary-blog evidence is used to establish a finding. Source inspection is not execution: I did not run Layerling, a slicer, a printer, or a physical experiment. Current source URLs use the repository's main branch and can change.

**Finding totals: 9 MUST FIX, 7 SHOULD FIX, 2 OPTIONAL.** Repeated versions of the same error are grouped into one finding.

## 2. Findings ordered by severity

### 1. The illustrated automatic joint-count control doesn't match the panel

**MUST FIX | OBSERVED FACT | Evidence: source code.**

**Script:** FLEXI JOINTS: “I'll leave it on automatic first and let Layerling pick a number that fits the body.” Visual: “Joints (auto).”

**Why:** The inspected panel renders Joints as a numeric slider with a minimum of 1, maximum of 30, and whole-number steps. It has no Auto entry. The geometry library does contain automatic-count logic when a count is omitted, but that does not establish an automatic mode in this UI. Don't fabricate an Auto label in the recording or overlay.

**Replacement:** “Joints sets how many cuts to make. I'll keep the number shown for this first try.”

**Visual:** Show the actual numeric field and its actual value. Confirm the recorded app version before naming any different control.

**Sources:** [FlexiPanel.tsx](https://github.com/henmedia/layerling/blob/main/apps/web/src/components/workplane/FlexiPanel.tsx), [flexiJoints.ts, automaticFlexiJoints and articulateSolid](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts).

### 2. A separate-pin fit test cannot calibrate this print-in-place joint

**MUST FIX | OBSERVED FACT | Evidence: official documentation.**

**Script:** TRICK 1: “this is the same idea as the fit test there”; CHOOSING A HINGE: “if your printer is new to you, run the fit test first.”

**Why:** The analogy is reasonable, but the recommendation implies the lid's fit test establishes the required joint clearance. Layerling explicitly distinguishes its separate pin test from print-in-place gaps. Its measured printer play does not replace the Flexi joints default because that test doesn't assess separation between printed layers.

**Replacement, TRICK 1:** “It's the same idea as the lids video's fit test, but these joints need their own test, printed together.”

**Replacement, CHOOSING A HINGE:** “If your printer is new to you, print a short sample of this joint first.”

**Visual:** Identify the lid test as “SEPARATE-PART FIT.” Show the assembled joint sample for print-in-place calibration.

**Source:** [Layerling: Your printer's play, the fit test](https://layerling.com/guide/printing.html).

### 3. One successful clearance is not valid for every future flexi part

**MUST FIX | INTERPRETATION | Evidence: manufacturer documentation and source code.**

**Script:** A CLEARANCE TEST: “you can use it for every flexi part after that” and “you don't have to test again until you change filament or settings.”

**Why:** Prusa identifies size, orientation, interlocking geometry, calibration, settings, and material as factors in fit. Layerling also builds the two joint types differently. Three samples establish which tested clearance works for those samples, not a universal minimum or a permanent printer property. The smallest freely moving sample may also have unacceptable play or weak retention.

**Replacement:** “The smallest gap that moves freely and holds together is a starting point for similar joints. Keep a note of the material and settings. Test again when the joint's shape, size, orientation, or printing setup changes.”

**Visual:** Label the tape “STARTING POINT,” with joint type, filament, and layer height. Don't label it as a universal printer tolerance.

**Sources:** [Prusa: Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), [Layerling joint-generation code](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts).

### 4. Define the reference for 45°, and don't make it a universal failure threshold

**MUST FIX | OBSERVED FACT | Evidence: manufacturer documentation.**

**Script:** TRICK 2: “Most printers can print an overhang up to about forty-five degrees without support. Steeper than that, and it starts to sag.” Visual: “A 45° angle marker.”

**Why:** “Steeper” reverses meaning depending on whether the angle is measured from vertical or the bed. Prusa documents a range of printable overhangs depending on equipment and settings, including examples beyond 45°. Its slicer's support threshold uses angles from the horizontal plane, illustrating why an unlabeled reference is misleading.

**Replacement:** “Forty-five degrees from vertical is a useful starting point for an unsupported slope. Leaning farther out is harder, but the limit depends on the printer and settings.”

**Visual:** Draw the vertical reference and bed line. Label “45° FROM VERTICAL.” Keep that convention throughout the cone and hole diagrams. Don't copy an angle into a slicer setting without checking its convention.

**Sources:** [Prusa: Overhangs and support material](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), [PrusaSlicer: Support material, overhang threshold](https://help.prusa3d.com/article/support-material_1698).

### 5. Unsupported portions do not necessarily droop, and cones still overhang

**MUST FIX | INTERPRETATION | Evidence: manufacturer documentation, source code, and geometry.**

**Script:** TRICK 2: “Every layer has to sit on something” and “If a part of the joint hangs out over thin air, the filament droops”; PAYOFF: “The forty-five degree cones mean no layer hangs over air.” Visual: straight pin over a gap gets a red X.

**Why:** An outward-growing cone has a partially unsupported edge on each layer. It works by limiting that extension, not eliminating it. Filament can also bridge a short span between supported ends. A straight pin spanning a short gap is not automatically unprintable; the graphic needs to distinguish a bridge from an unsupported start or excessive span.

**Replacement, TRICK 2:** “Each new layer needs enough support. A small overhang can work, and a short bridge can span a gap. Too much unsupported plastic can droop into the joint.”

**Replacement, PAYOFF sentence:** “The cone's gentle slopes keep each new layer mostly supported.”

**Visual:** Show overlapping extrusion lines, including their unsupported edges. Label the failing pin example “UNSUPPORTED START” or show a genuinely excessive span. Don't label every horizontal bridge a failure.

**Sources:** [Prusa: Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802?product=core-one-l-plus), [Layerling: knuckleColumn](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts). Arithmetic appears in section 4.

### 6. Separate the intended gap from actual printing success and freeing the joints

**MUST FIX | INTERPRETATION | Evidence: manufacturer documentation and internal consistency.**

**Script:** SETUP: “they move as soon as you snap them free”; TRICK 1: “everything that touches gets fused together” and “the two moving parts never touch”; PAYOFF: “nothing hot ever touches” and “Get those three right, and the joint comes off the printer already moving.”

**Why:** These absolutes conflict with the later instructions to free sticking joints and with the script's own stringing and first-layer failure modes. A designed air gap is not proof that no stray extrusion ever connects the parts. Contact alone is also not a universal definition of fusion. Print-in-place describes how the assembly is manufactured, not a guarantee of immediate movement or a requirement to snap something.

**Replacement, SETUP:** “That's called print-in-place. The parts print already assembled, though some joints need a gentle wiggle after cooling.”

**Replacement, TRICK 1 opening:** “The first trick is a gap. Hot plastic bonds the layers within each part. Between the moving parts, we leave a small space.”

**Replacement, PAYOFF opening and ending:** “The gap is designed to keep the hot plastic on each part separate. With suitable settings, the parts print together and move after cooling, sometimes with a gentle wiggle.”

**Visual:** Retain the successful gap animation as an explanation. Keep the gentle release instruction, and don't depict forceful snapping as necessary.

**Sources:** [Prusa: Elephant foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487), [Prusa: Stringing and oozing](https://help.prusa3d.com/article/stringing-and-oozing_1805?product=mk4s), [Layerling Flexi joints](https://layerling.com/guide/threads-and-mechanics.html).

### 7. Flat and support-free describes these examples, not all print-in-place mechanisms

**MUST FIX | OBSERVED FACT | Evidence: manufacturer documentation.**

**Script:** WHAT ELSE USES THIS: “all print in place the same way” and “a shape that never hangs over air, and a print that's laid down flat with no supports.” TRICK 3: “Supports would fill the gap and glue everything together.”

**Why:** Print-in-place mechanisms can use bridges or removable supports. Stratasys specifically documents FDM soluble supports for assemblies with moving parts. Ordinary supports are also intended to separate from the model; the relevant problem here is inaccessible support in a small joint, not inevitable gluing. The support-free instruction is appropriate for these intended Layerling examples.

**Replacement, WHAT ELSE:** “Fidget toys, articulated animals, chains, hinges, and ratchets can all print already assembled. They need moving clearance and printable geometry. These two designs lie flat and don't need supports.”

**Replacement, TRICK 3:** “Print these links flat, as designed, with supports off. Support inside the tiny joint gaps could be difficult to remove.”

**Visual:** Change the universal checklist to “FOR THESE TWO DESIGNS.” Keep “SUPPORTS: OFF” for the demonstrated models.

**Sources:** [Stratasys: FDM support materials](https://www.stratasys.com/en/materials/materials-catalog/fdm-materials/fdm-support-materials), [Prusa: Support material](https://help.prusa3d.com/article/support-material_1698), [Layerling Flexi joints](https://layerling.com/guide/threads-and-mechanics.html).

### 8. CAD animation cannot substantiate the claimed physical results

**MUST FIX | HYPOTHESIS | Evidence: proposed visuals and source-documented dependence on print conditions. Status: UNVERIFIABLE for the actual specimens.**

**Script:** HOOK: “This dragon came off the printer in one piece, and every joint already moves.” Visual: a dragon moving in Layerling. A CLEARANCE TEST visual: “0.3 stuck,” “0.4 moves,” “0.5 loose.”

**Why:** Neither a CAD animation nor a planned overlay establishes a printer result. No specimen, print record, or test footage was supplied. The three outcomes are plausible examples, not verified measurements. This is a requirement to substantiate the claims before release, not evidence that the prints failed.

**Replacement if no physical footage exists:** “A dragon like this can print as one assembly, with joints built in. Nobody has to put the links together.”

**Replacement for the test commentary:** “Try zero point three, zero point four, and zero point five. Then check which joints move freely and stay together.”

**Visual:** Use “ILLUSTRATIVE RESULTS” on hypothetical red/green/orange outcomes, or replace them with recorded results from the actual samples. Keep the original hook only with footage supporting it. Label simulated movement as animation.

**Sources:** [Layerling's recommendation to print a short joint sample](https://layerling.com/guide/threads-and-mechanics.html), [Layerling joint geometry, which does not constitute a physical print test](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts). No external URL can verify an unseen specimen.

### 9. A single link cannot test an assembled joint

**MUST FIX | INTERPRETATION | Evidence: source code and the proposed test's construction.**

**Script:** PRINT TIPS: “print one small test link before you print a whole dragon.” Visual: “TEST ONE LINK FIRST.”

**Why:** Motion and fusing occur between neighboring links. A lone link cannot demonstrate whether its mating joint will move. The earlier proposal to print two or three joints is suitable; this later instruction should agree with it.

**Replacement:** “Print a short section with two or three joints before you print a whole dragon.”

**Visual:** “TEST A FEW JOINTS FIRST.” Show both sides of every tested joint printed in place.

**Source:** [Layerling: articulateSolid builds links on both sides of each joint](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts).

### 10. The vertical-gap example needs a slicing caveat and a correctly oriented dimension

**SHOULD FIX | CALCULATION | Evidence: slicer source code and manufacturer documentation.**

**Script:** SIDEWAYS GAPS VS UP-AND-DOWN GAPS: “at least one full layer of air, and often two, to be safe.” Visual: “a horizontal gap of 0.1 mm” and “0.4 mm gap = two layers (green).”

**Why:** The narration's “can disappear” is correct. A 0.1 mm Z gap can fall between sampling planes 0.2 mm apart; it does not always vanish. The 0.4/0.2 arithmetic is correct, but two nominal layers are not a guarantee against sagging or fusion. The visual describes a horizontally extending opening whose thickness must be measured vertically. An XY dimension would contradict the narration. Conical gaps still depend on layer height and toolpaths.

**Replacement:** “At zero point two millimeter layers, a thinner vertical gap can vanish in slicing. A larger gap gives more room, but check the layer preview and print a test. Sloped joints avoid one broad, flat ceiling.”

**Visual:** Put the dimension arrow along Z and label “VERTICAL CLEARANCE.” Label 0.4 mm as “TWO NOMINAL LAYER HEIGHTS,” not a guaranteed pass. Show the sampled layer planes in the 0.1 mm example.

**Sources:** [PrusaSlicer 2.9.0: PrintObjectSlice.cpp, midpoint slice_z calculation](https://github.com/prusa3d/PrusaSlicer/blob/version_2.9.0/src/libslic3r/PrintObjectSlice.cpp), [Prusa: Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748), [Prusa: First print, layer preview](https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761). See section 4.

### 11. The requested swing is not necessarily the generated swing

**SHOULD FIX | OBSERVED FACT | Evidence: source code.**

**Script:** CLEARANCE AND SWING: “Thirty degrees is the default” and “they have room to turn that far.” Visual: a 30° arc either side. MAKE LINKS: the status tells “how far each one swings.”

**Why:** The default really is 30°, but flexiNeck limits the swing to what fits the knuckle, neck, and socket. The result reports the rounded minimum across the joints. It is a geometry estimate, not a measured physical travel. The V opening on each side of the pivot is not the same thing as the total movement from one extreme to the other.

**Replacement:** “Thirty degrees each way is the default request. Smaller joints can allow less, so check the angle in the result message.”

**Visual:** Show ±30° motion only when the generated result supports it. Draw arcs about the joint axis from the straight position. Don't label one V opening 60° merely because total travel is 60°.

**Source:** [Layerling: flexiNeck, jointSides, and articulateShapes](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts). See section 4.

### 12. Teardrops reduce a difficult ceiling; they don't guarantee zero droop

**SHOULD FIX | INTERPRETATION | Evidence: official documentation.**

**Script:** ROUND HOLES ON THEIR SIDE: a round hole “sags a little”; teardrop pin holes mean “they don't droop when printed.”

**Why:** The round hole's nearly horizontal top is correctly identified, and a 90° teardrop tip gives two 45° roof slopes. Whether a round hole visibly sags depends on span and print settings. Changing its roof makes printing easier, not infallible. Layerling's literal checkbox includes a zero-droop claim, but a UI label is not experimental proof.

**Replacement:** “A round hole on its side can sag at the top. A teardrop replaces that ceiling with two forty-five degree slopes, making it easier to print without supports.”

**Visual:** Keep the real “Teardrop hole” name and actual checkbox text. Use “REDUCES DROOP” for your explanatory overlay, and keep the roof-angle reference consistent with finding 4.

**Sources:** [Layerling: Teardrop hole](https://layerling.com/guide/threads-and-mechanics.html), [Layerling: lid hinge options](https://layerling.com/guide/edges-and-hollowing.html), [Prusa: Poor bridging](https://help.prusa3d.com/article/poor-bridging_1802?product=core-one-l-plus).

### 13. More PETG clearance is an option, not a cure for stringing

**SHOULD FIX | INTERPRETATION | Evidence: manufacturer documentation.**

**Script:** PRINT TIPS: “PETG tends to string and ooze more than PLA ... so give it a little more clearance.” Visual: “PETG: MORE CLEARANCE.”

**Why:** The material comparison is supported. However, enlarging a gap does not stop filament from being drawn across it. Retraction, suitable temperature settings, and cooling also matter; PETG can bridge and overhang less cleanly. Present extra clearance as something to test after addressing the print defect, not a material-wide requirement.

**Replacement:** “PETG is more prone to stringing. Use a suitable profile and fix excessive stringing first. Then test whether your joints need more clearance.”

**Visual:** “PETG: CHECK STRINGING; TEST CLEARANCE.” The later +0.1 mm step is a reasonable trial, not a guaranteed fix.

**Sources:** [Prusa: PETG](https://help.prusa3d.com/article/petg_2059), [Prusa: Stringing and oozing](https://help.prusa3d.com/article/stringing-and-oozing_1805?product=mk4s).

### 14. Restoring a link's position is not enough after changing its joint geometry

**SHOULD FIX | INTERPRETATION | Evidence: source code and slicer documentation.**

**Script:** MAKE LINKS: “move, color or change one link on its own, as long as you put it back where it was.” CHECK BEFORE YOU PRINT omits checking the imported assembly and sliced toolpaths.

**Why:** Recoloring doesn't change the fit, but resizing or editing mating surfaces can alter clearance even after the position is restored. The links are separate mesh bodies, not an enforced mechanical constraint. Keeping their relative positions through export and slicer import is also essential. PrusaSlicer distinguishes splitting into objects, which drops shells to the bed, from splitting into parts, which preserves positions.

**Replacement:** “Each link is a separate body. You can recolor it, but keep the joint surfaces and positions intact. In the slicer, keep the assembly together and inspect the gaps layer by layer.”

**Visual:** Add an assembled slicer preview. Show the complete mechanism still aligned, not independently arranged links. This is a useful missing step confirmed by the sources.

**Sources:** [Layerling: articulateShapes](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts), [PrusaSlicer: Split to objects/parts](https://help.prusa3d.com/article/split-to-objects-parts_1751), [Prusa: First print and preview](https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761).

### 15. “Easier” is an unsupported general comparison

**SHOULD FIX | INTERPRETATION | Evidence: official documentation. Status: UNVERIFIABLE as a general comparative result.**

**Script:** CHOOSING A HINGE: “That kind is easier to get right, and you can take it apart.” Visual: “EASIER” versus “NO ASSEMBLY.”

**Why:** A removable pin makes servicing and separate fitting possible, but the source does not establish an overall success-rate advantage. Layerling's pin is retained tightly in the body, so effortless disassembly is not assured either. The practical distinction can be stated directly without ranking difficulty.

**Replacement:** “A separate pin lets you fit the pieces after printing, and take the hinge apart if the pin can be removed.”

**Visual:** Replace “EASIER” with “SEPARATE PIN.” “NO ASSEMBLY” remains appropriate for the print-in-place example, allowing for freeing the joints.

**Source:** [Layerling: lid hinge, pin diameter and pin play](https://layerling.com/guide/edges-and-hollowing.html).

### 16. Print check flags a thin-wall heuristic, not definitive unprintability

**SHOULD FIX | OBSERVED FACT | Evidence: official documentation.**

**Script:** CHECK BEFORE YOU PRINT: “It flags walls that are too thin for your nozzle.”

**Why:** The check warns below two nozzle-width lines, with exclusions for small areas and sharp edges. That is a screening rule, not proof the slicer cannot print the wall. Its floating-part and overhang warnings, read-only behavior, and inability to establish physical movement are correctly described.

**Replacement:** “It warns about thin walls, floating parts, and overhangs. These are useful checks, but inspect the sliced result too.”

**Visual:** Keep the results panel; describe orange entries as warnings rather than proven failures.

**Source:** [Layerling: Checking the print](https://layerling.com/guide/printing.html).

### 17. Not every joint error reports the body's width

**OPTIONAL | OBSERVED FACT | Evidence: source code.**

**Script:** TWEAK IT: “Layerling tells you which one and how wide the body is there, so you know exactly what to change.”

**Why:** Width is reported for a width failure. Other errors report insufficient height, required spacing, an empty link, or a general geometry failure. This is fine if the visual explicitly shows a width error; otherwise the narration overgeneralizes.

**Replacement:** “If a joint doesn't fit, Layerling explains the problem. It might need more width, more height, or more space between joints.”

**Visual:** Use a real error message. If it's recreated, label it as an example and preserve its actual wording.

**Sources:** [Layerling: flexiErrorMessage](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts), [English UI messages](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/messages.en.ts).

### 18. “Most people” is an unnecessary audience statistic

**OPTIONAL | HYPOTHESIS | Evidence: no audience study supplied or located. Status: UNVERIFIABLE.**

**Script:** SETUP: “the question most people have the first time they see this.”

**Why:** This is rhetorical, but it makes an unsupported majority claim. The question works equally well without it.

**Replacement:** “At the end, I'll answer a question you might be asking.”

**Visual:** No change needed.

**Source URLs:** None supports the claimed audience proportion; no citation is invented.

## 3. Claims that check out

“Checks out” here means supported as a design principle, documented feature, or stated default. It does not certify the unseen print or recording. Conditions and corrections above still apply.

| Claim or section | Label and evidence | Result and source |
|---|---|---|
| SETUP: Layerling is free browser CAD | OBSERVED FACT, official documentation | Supported by the [project website](https://layerling.com/). Chrome appearing in the planned recording remains a footage detail. |
| HOOK / SETUP: joints can be manufactured already assembled, without a separate pin or glue | OBSERVED FACT, documentation and source code | Supported for this tool by [Flexi joints](https://layerling.com/guide/threads-and-mechanics.html) and [its geometry code](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts). “One piece” means one assembly, not one fused solid. |
| TRICK 1: clearance matters, and a small gap can fuse or a large one feel loose | INTERPRETATION, source code and manufacturer guidance | Consistent with [joint clearance and retention geometry](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts) and [first-layer expansion](https://help.prusa3d.com/article/elephant-foot-compensation_114487). Escape depends on the retaining geometry, not gap size alone. |
| CLEARANCE: default 0.4 mm; the hint says it suits most printers | OBSERVED FACT, source code | Both appear in [defaults](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts) and [English messages](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/messages.en.ts). The attribution is accurate; it isn't an independently verified printer-population statistic. |
| DRAW THE FISH: roughly 6 mm high and 12 mm wide; folding: roughly 5 mm and 15–20 mm | OBSERVED FACT, source code | Matches [UI guidance](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/messages.en.ts). These are recommended local dimensions, not guarantees. The folding code permits some designs down to 3.5 mm. |
| FLEXI JOINTS / FOLD SETTINGS / TWEAK IT: named controls | OBSERVED FACT, source code | Flexi joints, Cut along, Longer side, Links move, To the sides, Up and down, Clearance, Swing to each side, Fold up and down by, Make links, and the end-spacing/equal-length controls are confirmed in [FlexiPanel](https://github.com/henmedia/layerling/blob/main/apps/web/src/components/workplane/FlexiPanel.tsx) and [messages](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/messages.en.ts). Automatic count is the exception in finding 1. |
| FLEXI JOINTS: Longer side follows the body's long direction | OBSERVED FACT, source code | [articulateSolid](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts) compares the two horizontal bounding-box dimensions. Nose-to-tail and start/end matching nose/tail require the fish to be oriented accordingly. |
| TRICK 2 / SEE THE JOINT: widened middle, 45° conical shoulders, retaining socket | OBSERVED FACT, source code | Supported by [knuckleColumn and flexiNeck](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts). The actual profile can include a cylindrical middle and short end sections; use the real section rather than a perfect two-cone diamond. |
| SEE THE JOINT: clearance is measured across sloping faces | OBSERVED FACT, source code | [coneGap](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts) uses clearance × √2 for radial enlargement. The 0.4 mm dimension should be perpendicular to the conical face. |
| SEE THE JOINT: Section view and hatched cut faces | OBSERVED FACT, official documentation | Supported by [Looking inside: the section view](https://layerling.com/guide/view-and-workplane.html). It changes the view, not the exported geometry. |
| FOLD SETTINGS: alternating knuckles with cones reaching into neighboring sockets | OBSERVED FACT, source code | Confirmed by [planFolds and foldSides](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts). The principle is shared with the upright joint; the construction isn't merely a rotated copy. |
| MAKE LINKS: separate link meshes and status counts | OBSERVED FACT, source code | [articulateShapes](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts) creates link bodies; [status messages](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/messages.en.ts) include links, joints, and angle. Keep finding 11's angle caveat. |
| TRICK 3: elephant's foot and first-layer compensation | OBSERVED FACT, manufacturer documentation | Supported by [Prusa's compensation explanation](https://help.prusa3d.com/article/elephant-foot-compensation_114487). The name and proposed spreading diagram are appropriate. |
| TRICK 3 / PRINT TIPS: clean first layer, reduced initial speed, cooling before handling | OBSERVED FACT, manufacturer documentation | Supported by [Prusa first-layer guidance](https://help.prusa3d.com/article/first-layer-issues_1804), [UltiMaker initial-layer speed](https://support.ultimaker.com/articles/Knowledge/1667411313568), and [Prusa print removal](https://help.prusa3d.com/article/flexible-steel-sheets-guidepost_2195?product=mk4s). |
| ROUND HOLES / CHOOSING A HINGE: teardrop tool, teardrop pin-hole option, 1.75 mm filament pin | OBSERVED FACT, official documentation | The [mechanics guide](https://layerling.com/guide/threads-and-mechanics.html) and [lid guide](https://layerling.com/guide/edges-and-hollowing.html) confirm these features. Exact occurrence in the companion video remains unverified. |
| PRINT TIPS: PLA is suitable for these low-load demonstration toys | OBSERVED FACT, manufacturer documentation | Supported by [Prusa's PLA applications](https://help.prusa3d.com/article/pla_2062?product=mk3-5). This isn't a claim of unlimited hinge life or suitability for loaded hardware. |
| CHECK BEFORE YOU PRINT: read-only checks cannot prove physical movement | OBSERVED FACT / INTERPRETATION, official documentation | The [documented checks](https://layerling.com/guide/printing.html) do not test a manufactured joint. Physical movement needs a printed specimen. |

The three cards are an editorial structure, not a claim that there are exactly three physical requirements. RE-HOOK and the calls to like, comment, share, and subscribe introduce no additional checkable facts. OUTRO's “small, quick” depends on the model and slicer estimate; no length, width, or print time was supplied.

## 4. Calculations rechecked

All arithmetic below was recomputed independently. Geometric illustrations are calculations, not slicer output.

1. **CALCULATION: gap divided by layer height.** At a constant 0.2 mm layer height, 0.1 ÷ 0.2 = **0.5 layer height**; 0.4 ÷ 0.2 = **2 layer heights**. One and two nominal layer heights are 1 × 0.2 = **0.2 mm** and 2 × 0.2 = **0.4 mm**. These ratios don't by themselves establish printed separation.

2. **CALCULATION: why a half-layer gap can vanish.** In midpoint sampling, a layer spanning Z = 1.0–1.2 mm is sampled at (1.0 + 1.2) ÷ 2 = **1.1 mm**. The next is sampled at (1.2 + 1.4) ÷ 2 = **1.3 mm**. A gap from 1.15 to 1.25 mm is 1.25 − 1.15 = **0.10 mm**, but neither sample lies inside it. Moving the gap to 1.25–1.35 mm includes the 1.3 mm sample. This establishes “can vanish,” not “always vanishes.” Source: [PrusaSlicer 2.9.0 midpoint sampling](https://github.com/prusa3d/PrusaSlicer/blob/version_2.9.0/src/libslic3r/PrintObjectSlice.cpp). Real toolpaths also depend on processing and settings.

3. **CALCULATION: Layerling's sloped clearance.** For parallel 45° faces, normal separation = radial separation × cos 45°. Therefore radial separation = 0.4 ÷ 0.70710678 = **0.565685 mm**, matching 0.4 × √2 in [coneGap](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts). Conversely, a radial arrow of 0.4 mm would represent only 0.4 ÷ √2 = **0.282843 mm** normal clearance. Do not equate the tool's 0.4 mm normal clearance to a flat 0.4 mm Z gap. Straight cylindrical portions also need not have the same shortest separation as the cone faces.

4. **CALCULATION: overhang reference and layer overlap.** Angle from vertical + angle from horizontal = **90°**. At 45°, both are 45°, which can hide an inconsistent convention. At 60° from vertical, the face is 90 − 60 = **30° from horizontal**. For a 45° outward slope and a 0.2 mm layer, horizontal extension = 0.2 × tan 45° = **0.2 mm**. Assuming an illustrative 0.4 mm extrusion width, overlap is 0.4 − 0.2 = **0.2 mm**, or **50%**. Actual line width must come from the slicer; it is not automatically nozzle diameter.

5. **CALCULATION: swing and V opening.** Thirty degrees each way is a total travel of 30 + 30 = **60°**. In [jointSides](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts), the sector half-angle is 90 − 30/2 = **75°**, so each solid sector spans 2 × 75 = **150°**. The remaining angular space is 360 − 2 × 150 = **60°**, distributed across the two side openings, nominally **30° each**, before clearance offsets. Thus a single V opening and the total movement range must not share an indiscriminate 60° label. A generated swing smaller than 30° changes these values.

6. **CALCULATION: teardrop roof.** Two roof sides at 45° to horizontal produce a tip angle of 180 − 45 − 45 = **90°**, matching Layerling's documented default. Source: [Teardrop hole](https://layerling.com/guide/threads-and-mechanics.html).

7. **CALCULATION: test increments and link counts.** 0.4 − 0.3 = **0.1 mm** and 0.5 − 0.4 = **0.1 mm**. Increasing 0.4 mm by the suggested tenth gives **0.5 mm**. In an open chain, links = joints + 1, so two joints require **3 links**, and three joints require **4 links**. One link has **0 joints**. Source for the construction: [articulateSolid](https://github.com/henmedia/layerling/blob/main/apps/web/src/lib/flexiJoints.ts).

8. **CALCULATION / OBSERVED FACT: remaining numbers and units.** The proposed 8 mm fish is a design choice, not a verified measurement. At a hypothetical uniform 0.2 mm layer height including the first layer, 8 ÷ 0.2 = **40 layers**; the script doesn't claim this count. The 6 × 12 mm and 5 × 15–20 mm guidance is supported as guidance, not a calculated fit guarantee. The 1.75 mm pin label denotes diameter, not clearance. No length/width is given to calculate the fish's automatic joint count or print time.

**Temperature audit:** There are no numeric temperatures in the narration or visuals, so the Fahrenheit-first requirement is already satisfied. All 30° and 45° values here are angles, not temperatures. No temperature conversion is needed.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, UNVERIFIABLE:** Whether the specific dragon actually printed as an assembly, every joint moved, and no separate hardware or glue was used. Show its real construction and movement if retaining the first-person result.
- **HYPOTHESIS, UNVERIFIABLE:** The 0.3/0.4/0.5 mm pass/fail and looseness results. Print matched samples of the intended joint type with otherwise identical geometry and settings. Check all their joints after cooling, including retention and play. A three-value test only brackets performance among those values.
- **HYPOTHESIS, UNVERIFIABLE:** Actual motion angles, reliable release force, strength, wear, and whether a pin can escape. Geometry and status text establish intended shape and estimated limits, not those physical properties.
- **HYPOTHESIS, UNVERIFIABLE without a slicer demonstration:** Whether a particular 0.1 mm gap vanishes or a particular 0.4 mm gap survives in the selected model and profile. Show actual layer preview with model orientation, first-layer height, regular/adaptive layer heights, and relevant settings identified. A successful preview still doesn't establish a successful print.
- **OBSERVED FACT about evidence limits:** No project file or recorded Layerling session was supplied. The fish's 8 mm thickness, exact joint count, nose/tail direction, error example, generated swing, and successful section views must match the eventual recording. An overlay is not evidence of an actual application response.
- **UNVERIFIABLE companion-video attribution:** Opening [the supplied lids-video URL](https://youtu.be/CsmECflPWLI) did not yield accessible video content, and an exact-ID search did not resolve it. The lid features are independently documented, but the claimed fit-test and hinge demonstrations in that video remain unchecked. Verify the footage and final description link before publishing.

**Safety review:** The instruction to cool the print and use gentle movement is appropriate; retain it and replace the earlier “snap them free” wording. No supplied scene instructs the viewer to touch hot equipment or use a blade, heat, or solvents to free a joint. Don't introduce such actions into the release animation. The sources support identifying unsuitable printing and handling outcomes, but no physical safety testing of these particular models was performed.
