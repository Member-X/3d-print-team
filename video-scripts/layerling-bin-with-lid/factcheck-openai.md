# Fact-check: Layerling lids

## 1. Overall verdict

The core modeling workflow and most numerical defaults are supported by Layerling's documentation and source code. Publication needs corrections to the exact-fit promise, magnet advice, menu labels, and the transition from an assembled preview to a printable layout. Several smaller changes will make the feature coverage and demonstrations accurate without substantially extending the narration.

Reviewed 14 November 2026. Scope: all [NARRATION] and [VISUAL] sections; setup headers excluded. The official guide displayed v1.164.0; source inspection is pinned to commit `6a5bbe3186650c20f40ed27c278d6c2925c1c841`. Source code and test files were read, not executed. No editor, slicer, printer, physical sample, or referenced video was tested or viewed. Only the script was supplied. Documentation establishes intended behavior, not measured print performance. Manufacturer technical blog evidence is explicitly identified below; no forum or issue report is used as proof.

**Findings: 4 MUST FIX, 10 SHOULD FIX, 2 OPTIONAL.** Repeated instances of the same issue are grouped into one finding.

## 2. Findings ordered by severity

### 1. A single fit coupon cannot establish an exact, universal clearance

**MUST FIX · INTERPRETATION.** Evidence: manufacturer documentation and Layerling source code.

**Script:** PROMISE: “the one test print that tells you exactly what gap your printer needs.” WHY GAPS VARY: “measure it once.” READ THE TEST: “That number is your printer's play.” OUTRO repeats “Measure your gap once.” Also LID: “so it slides in without jamming,” and TIGHT OR LOOSE assigns retention and easy removal to fixed presets.

**Why:** The coupon finds a useful nominal clearance for that printed pin and those holes. It samples seven values, rather than measuring a continuous optimum. Prusa identifies size, orientation, mating geometry, calibration, settings, and material as fit variables. A vertical 5 mm coupon does not validate a horizontal hinge bore, a long rectangular lip, or snap retention. Software adopting its result as a default is real; physical transfer to every joint is not established. The later filament caveat and suggested reprint already contradict “exactly” and “once.” The preset numbers are correct and need no numerical correction.

**Replacement wording:**

- PROMISE: “Plus a small test print that gives you a starting gap for your printer and filament.”
- LID ending: “I'm starting with zero point two millimeters of clearance on each side.”
- WHY GAPS VARY ending: “So print a small test with the settings you'll use for the box.”
- READ THE TEST opening: “Find the snuggest hole where the pin still turns. Use that number as your starting clearance.”
- TIGHT OR LOOSE: “Tight starts at a tenth of a millimeter, Normal at two tenths, and Loose at three tenths. Check the printed fit.”
- OUTRO opening: “Test your gap, pick the lid that fits the job, and check the fit before printing the full box.”

**Visual:** Mark the chosen number “Starting clearance, mm per side.” A simulated highlight is an illustration, not a measured result. Explain that changing this setting does not resize the bin and lid already made in Part 2. Separate-part lid gaps and hinge-pin play inherit it; magnet pockets and print-in-place hinges retain their separate settings.

**Sources:** [Prusa, modeling tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135?product=prusaslicer); [Layerling clearance inheritance source](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/printerPlay.ts); [Layerling fit-test construction](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/fitTest.ts).

### 2. Magnet installation needs retention and handling guidance

**MUST FIX · CALCULATION and OBSERVED FACT.** Evidence: source code, manufacturer technical blog, and government safety documentation.

**Script:** MAGNET TIPS: “A gap of about a tenth of a millimeter lets you press the magnets in. Leave more if you'd rather glue them.”

**Why:** Layerling does recommend this starting value, but it does not guarantee a press fit. The setting is radial: a nominal 6 mm magnet gets a 6.2 mm pocket at 0.1 mm per side. Actual printed undersizing may produce retention, but nominal geometry alone does not. K&J's manufacturer technical article discourages force-fitting brittle neodymium magnets; this is practical manufacturer advice, not a controlled study. Loose small magnets also present a serious ingestion hazard, confirmed by CPSC. Gluing is not merely a cosmetic preference when a magnet can pull free.

**Replacement wording:** “Test the pocket first, and don't force a brittle magnet. Secure loose magnets with suitable glue, and keep small magnets away from children.”

**Visual:** Label the field in mm per side. Show securely retained magnets and a brief child-safety caption. Keep the polarity demonstration, with the marked mating faces facing each other. One reversed pair repels locally; it does not necessarily overcome the other three pairs and push the entire lid away. Replace that sentence with: “Flip one magnet, and that pair repels instead of attracting.”

**Sources:** [Pocket-radius formula and magnet defaults](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/lidTool.ts); [K&J, manufacture and handling advice, manufacturer technical blog](https://www.kjmagnetics.com/blog/how-neodymium-magnets-are-made); [CPSC, ingestion hazard](https://www.cpsc.gov/Newsroom/News-Releases/2022/CPSC-Approves-New-Federal-Safety-Standard-for-Magnets-to-Prevent-Deaths-and-Serious-Injuries-from-High-Powered-Magnet-Ingestion?language=en).

### 3. Several displayed menu names are wrong for the checked version

**MUST FIX · OBSERVED FACT.** Evidence: English localization source code and official documentation.

**Script/visuals:** CAP LID “Cap”; BOTH “Both”; SLIDE LID “Slide”; ROUND JARS “Screw”; HINGE STYLES “Pivot”; MAGNETS “Magnets”; MAGNET TIPS “Magnet gap”; HOLLOW “Hollow it.”

**Why:** These can be conversational descriptions, but the script explicitly presents them as buttons or fields to choose. Current English UI strings differ.

| Script label | Actual English UI label |
|---|---|
| Cap | Over the top |
| Both | Both sides |
| Slide | Slide-in |
| Screw | Screw on |
| Pivot | Pivot pins |
| Magnets | Magnets in the corners |
| Magnet gap | Play round the magnet |
| Hollow it | Hollow |

**Replacement wording:** “For a cap lid, choose Over the top.” “Or pick Both sides.” “For a pencil box, choose Slide-in.” “Screw on makes a threaded cap.” “Pivot pins puts the lid inside the opening.”

**Visual:** Use the actual labels above. FIT TEST should show Settings → Workplane → Printer play / Make fit test. Its existing abbreviated path is not fundamentally false, but omits the tab needed to find the controls. If old footage uses older labels, identify that version and keep its narration consistent with what viewers see.

**Sources:** [English interface strings](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/messages.en.ts); [Official workspace settings guide](https://layerling.com/guide/view-and-workplane.html).

### 4. Restore the print layout after showing the lid assembled

**MUST FIX · INTERPRETATION.** Evidence: script continuity, source code, and official documentation.

**Script:** FLIP IT ON: “I'll flip it over and drop it into place.” PRINT CHECK: “Then export your bin and its lid together.” PRINTING TIPS: “Layerling already turns the lid over, so its flat top sits on the plate.”

**Why:** Initial lid generation does orient it for printing. Part 2 then changes that orientation and position, and never explicitly restores them. Exporting the assembled demonstration is not the separate print layout shown later. Print check reads the current arrangement; it does not disassemble it. This is a missing production step, not proof that the unseen footage is wrong.

**Replacement wording:** “After the fit preview, move the lid beside the bin and put its flat top back on the plate. Then check and export both.”

**Visual:** Show the reset before Print check, with both bodies on the plate and separated. Retain a printable copy if that makes the demonstration easier. The section view itself is only a viewing effect and does not cut the exported model.

**Sources:** [Read-only check of current geometry](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/printCheck.ts); [Official view and section guide](https://layerling.com/guide/view-and-workplane.html); [Official printing and placement guide](https://layerling.com/guide/printing.html).

### 5. “Every kind” promises more than the script covers

**SHOULD FIX · OBSERVED FACT.** Evidence: source code and repository test definitions.

**Script:** PROMISE: “every kind of lid it can make for you”; title card “EVERY KIND OF LID.”

**Why:** The type list includes Flat, which receives no section. Flip-top and tether options are also absent from the broader feature tour. Hinges, magnets, and latches are options applied to compatible lids, not mutually exclusive lid types.

**Replacement wording:** “Then we'll explore its main lid styles and ways to keep them shut.”

**Visual:** Change the title to “LID STYLES AND CLOSURES.” This small scope change avoids adding whole sections. If retaining “every,” add Flat and cover the omitted cap options, including their material requirements.

**Sources:** [Lid type enumeration](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/lidTool.ts); [Flip-top geometry test definitions](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidFlipTop.e2e.ts); [Tether geometry test definitions](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidTether.e2e.ts). Tests were inspected, not run.

### 6. The hinge and latch demonstrations need explicit compatible starting states

**SHOULD FIX · OBSERVED FACT.** Evidence: UI gating source code.

**Script:** Following the cap, Both, and magnet sections: “Now a hinge. Tick Hinge”; then three hinge styles; then “Add latches on the front.”

**Why:** The features cannot all be layered onto the preceding configuration. Hinges require push-in or flat lids. Flush and pivot hinges exclude magnets. Latches do not work with the pivot configuration, which is the last hinge shown. Without resets, the advertised click sequence can lead to unavailable controls or refused geometry.

**Replacement wording:** “Start again with a push-in lid, then tick Hinge.” “Turn magnets off before trying Flush or Pivot pins.” “Switch back to an outside hinge before adding latches.”

**Visual:** Show these resets, or clearly introduce separate prepared examples. Do not leave the preceding magnets or pivot configuration active while implying compatibility.

**Source:** [Compatibility checks and control availability](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/components/workplane/LidPanel.tsx).

### 7. Magnet pockets also change the bin and lid geometry

**SHOULD FIX · OBSERVED FACT.** Evidence: source code and repository test definitions.

**Script:** MAGNETS: “cuts a pocket for a round magnet in each corner of the rim, and a matching pocket in the lid.” Visual shows only pockets.

**Why:** In the example's thin walls, supporting corner posts are needed. The tool can also increase lid thickness to accommodate pocket depth and the skin above it. Omitting these changes makes the visual misleading and hides lost corner space. The 6 × 2, 8 × 3, and 10 × 3 mm choices themselves check out; describe them as built-in choices rather than asserting market prevalence.

**Replacement wording:** “It adds matching magnet pockets, with corner posts where the walls are thin. The lid thickens if it needs more room.”

**Visual:** Show posts and the thickness change. Label magnet sizes “diameter × thickness.” With the default 6 × 2 mm magnets, the minimum lid plate is 2.8 mm, not the ordinary 2 mm default.

**Sources:** [Magnet support-post test definitions](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidMagnetsExact.e2e.ts); [Automatic lid-thickness adjustment](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/components/workplane/LidPanel.tsx); [Pocket depth and lid-skin calculation](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/lidTool.ts).

### 8. The dust benefit is an untested performance claim

**SHOULD FIX · HYPOTHESIS.** Evidence: documented/source-coded geometry only; claimed dust performance **UNVERIFIABLE**.

**Script:** BOTH: “so the lid can't slide around, and dust has a much harder time getting in.”

**Why:** A lip and outer rim constrain movement, but clearance still permits some play. A longer ingress path is plausible; no comparative dust test or sealing specification was found for this lid. The cutaway demonstrates geometry, not dust exclusion.

**Replacement wording:** “The wall sits in a groove between the lip and rim, which helps keep the lid lined up.”

**Visual:** Keep the groove cutaway. Avoid a dust-blocking animation or seal claim without evidence.

**Sources:** [Exact lid construction](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/cadLid.ts); [Official lid geometry guide](https://layerling.com/guide/edges-and-hollowing.html). Neither supplies a dust-performance measurement.

### 9. Filament pins and teardrop holes are design provisions, not perfect-print guarantees

**SHOULD FIX · INTERPRETATION.** Evidence: source code, test definitions, and manufacturer documentation.

**Script:** HINGE: “a short piece of filament makes a perfect pin.” HINGE STYLES: “so they print cleanly without drooping.”

**Why:** A nominal 1.75 mm filament pin is the intended default, and teardrop bores are enabled by default. The bore profile helps avoid an unsupported horizontal roof. Actual fit and surface quality still depend on printing; the fit coupon does not test this horizontal bore. A CAD animation cannot establish effortless insertion or zero droop.

**Replacement wording:** “The default pin is one point seven five millimeters, so you can use matching filament. Check that the lid turns freely.” “The teardrop holes are designed to reduce drooping when printed.”

**Visual:** Distinguish the nominal pin diameter from the larger clearance bore. Show the teardrop point upward in each part's print orientation.

**Sources:** [Default pin-hole and hinge options](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/unit/lidTool.test.ts); [Hinge geometry tests](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidHingeStyles.e2e.ts); [Prusa, fit factors](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135?product=prusaslicer).

### 10. A sliding lid can break, and can have a snap feature

**SHOULD FIX · INTERPRETATION.** Evidence: geometry test definitions.

**Script:** SLIDE LID: “there's nothing to snap or break.”

**Why:** The simple version avoids a separate hinge and latch, but its rails and plate are still physical parts. Layerling also offers a click-bump detent for this style. Absence of a hinge is not evidence of unbreakability.

**Replacement wording:** “It's handy for long, flat boxes, and the basic version needs no hinge or separate latch.”

**Visual:** Keep the three grooves and lowered fourth wall. Show the basic version with its click option disabled if describing it this way.

**Source:** [Slide geometry and optional detent tests](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidSlide.e2e.ts).

### 11. Round bodies get three choices in this tour, not two

**SHOULD FIX · CALCULATION.** Evidence: narration's own enumeration and source-code type list.

**Script:** ROUND JARS: “Round things get two more choices.” The following sections cover Screw, Screw in, and Bayonet.

**Why:** Two screw configurations plus one bayonet configuration equals three. “Two” could describe only the immediate paragraph, but it unnecessarily contradicts the tour's next option.

**Replacement wording:** “Round containers get three more choices: screw-on, screw-in, and bayonet.”

**Visual:** Show three chips, with the screw-in example or cutaway included when that configuration is described. The current ROUND JARS visual specifies only the external-thread version.

**Source:** [Round-body lid type definitions](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/lidTool.ts).

### 12. Standard-thread compatibility needs a selected neck and a trial fit

**SHOULD FIX · OBSERVED FACT.** Evidence: official documentation, interface source, and test definitions.

**Script:** ROUND JARS: “You can even match the threads of a standard bottle or jar.”

**Why:** The feature exists, but it offers selected presets rather than arbitrary bottle identification. Standard-cap mode can leave the selected body unchanged when its neck dimensions do not match. The Mason options use measured dimensions according to the developer, so fitting a real jar remains a test, not something this narration has demonstrated.

**Replacement wording:** “There are presets for selected bottle and jar threads. Choose the matching neck type, then test the printed cap on your container.”

**Visual:** Show the Thread selector and neck-fit status. If demonstrating a matching printed jar, show the body-fitting step when required. Do not imply that a matching thread establishes a leakproof or food-safe closure.

**Sources:** [Standard-cap and unmatched-body test definitions](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidScrewStandard.e2e.ts); [Neck-fit and measured-Mason notices](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/messages.en.ts); [Official thread-preset explanation](https://layerling.com/guide/edges-and-hollowing.html).

### 13. Print check needs the correct selection and nozzle

**SHOULD FIX · OBSERVED FACT.** Evidence: source code and official documentation.

**Script:** PRINT CHECK: “It looks for walls too thin for your nozzle, parts floating in the air, and overhangs.”

**Why:** These checks exist, but the tool checks the selection, or all visible objects when nothing is selected. The script previously selected the bin. Its nozzle threshold is configurable, so “your nozzle” requires setting or confirming it. Passing a geometric check is not a successful print test. The statement that running the check does not alter geometry is supported and needs no additional hedge.

**Replacement wording:** “Clear the selection, run Print check, and confirm your nozzle size. It flags thin walls, floating parts, and overhangs without changing the model.”

**Visual:** Show both visible parts included, the nozzle value, and the results. Also inspect the sliced layers before printing; a green result does not validate fit or retention.

**Sources:** [Selection and nozzle controls](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/components/workplane/PrintCheckPanel.tsx); [Official Print check documentation](https://layerling.com/guide/printing.html).

### 14. Increasing the whole gap is not the only remedy for a tight first print

**SHOULD FIX · INTERPRETATION.** Evidence: printer-manufacturer documentation.

**Script:** PRINTING TIPS: “If the first lid is still a little tight, don't sand it. Bump the gap up by five hundredths and print again.”

**Why:** A local first-layer bulge can interfere even when the rest fits. Prusa documents first-layer compensation and explicitly recognizes sanding off that edge as an alternative. Increasing the entire clearance may loosen a sound fit elsewhere. The proposed 0.05 mm increment is a reasonable trial, not a guaranteed correction.

**Replacement wording:** “If it binds only at the first layer, check elephant-foot compensation. If it's tight throughout, try adding five hundredths of a millimeter per side.”

**Visual:** Keep 0.20 → 0.25 mm, labeled “per side,” and distinguish a localized edge bulge from whole-lip interference. Small manual cleanup is an option, not prohibited.

**Source:** [Prusa, elephant-foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487?product=mk3).

### 15. Identify the fit-test labels and insertion end explicitly

**OPTIONAL · OBSERVED FACT.** Evidence: source code.

**Script:** FIT TEST: “The size is printed next to every hole.” READ THE TEST: “push the pin into each hole.”

**Why:** The labels denote nominal clearance per side, not hole diameter. The preceding narration mostly establishes this already, so this is a clarity improvement. The pin has a chamfered insertion end; inserting its bed-contact end first can confound the demonstration with first-layer spread.

**Replacement wording:** “The clearance per side is printed beside each hole.” “Try the pin chamfered end first, starting with the smallest hole.”

**Visual:** Show 0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.40. Do not add a 0.35 hole. Use the breakaway-base option if the upright pin proves unstable.

**Sources:** [Coupon labels, pin chamfer, and optional base](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/fitTest.ts); [Official fit-test instructions](https://layerling.com/guide/printing.html).

### 16. Use a consistent reference for hinge-angle graphics

**OPTIONAL · INTERPRETATION.** Evidence: official documentation and source-code test definitions.

**Script:** HINGE STYLES: “about one hundred forty degrees” and “about ninety-five degrees”; visual shows each opening to its angle.

**Why:** These approximate values match the guide. Graphics should measure rotation from fully closed, rather than the acute angle between the lid and the vertical wall. The inspected tests sweep from the closed pose but only assert minimum openings for their samples; they are not physical verification of the displayed limits.

**Replacement wording:** “Flush opens roughly one hundred forty degrees from closed. Pivot pins opens about ninety-five degrees from closed.”

**Visual:** Closed = 0°, upright = 90°. Mark the claimed endpoints as approximate. Do not invent a numerical Outside limit from “all the way back.”

**Sources:** [Official hinge descriptions](https://layerling.com/guide/edges-and-hollowing.html); [Closed-pose angle sweep and test assertions](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidHingeStyles.e2e.ts).

## 3. Claims that check out

These are source-supported design or software statements, not independently demonstrated print outcomes. This table covers the remaining factual material; subjective hooks, application suggestions, and calls to action need no factual correction.

| Sections / claim | Label and evidence | Result and source |
|---|---|---|
| PROMISE: free browser CAD | OBSERVED FACT; official documentation | Supported by the [project website](https://layerling.com/). |
| SIZE, ROUND THE CORNERS, HOLLOW: box dimensions, vertical-edge fillets, open-top shell | OBSERVED FACT; documentation | Controls and operation sequence supported by the [edge and hollowing guide](https://layerling.com/guide/edges-and-hollowing.html). The requested 60 × 40 × 30 mm, radius 6 mm, and wall 2 mm are coherent design inputs. |
| LID, FLIP IT ON, LOOK INSIDE, THE GAP: matching lip, nominal per-side offset, initial separate inverted lid | OBSERVED FACT; source code and test definitions | Supported by [exact-lid construction](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/cadLid.ts) and [rounded-box lid tests](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/cadLid.e2e.ts). Physical fit remains untested. |
| SEE THROUGH IT, CUTAWAY, CUT SETTINGS: transparency and section controls | OBSERVED FACT; documentation | Supported by the [view guide](https://layerling.com/guide/view-and-workplane.html). Y is depth, consistent with removing a front half; verify the flip state against the actual camera view. |
| WHY GAPS VARY: printing conditions affect dimensions | OBSERVED FACT; manufacturer documentation | Material, settings and orientation matter; first-layer expansion is documented by [Prusa](https://help.prusa3d.com/article/elephant-foot-compensation_114487?product=mk3). |
| FIT TEST / READ THE TEST: seven holes, nominal 5 mm pin, stored starting value | OBSERVED FACT; source code | [Coupon construction](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/fitTest.ts) and [stored clearance behavior](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/printerPlay.ts). The numerical range and basic selection procedure are accurate. |
| TIGHT OR LOOSE / CLICK BUMPS: 0.1/0.2/0.3 presets and 0.2–0.8 mm bump range | OBSERVED FACT; source and test definitions | Supported by [lid option tests](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/unit/lidTool.test.ts) and [preset controls](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/components/workplane/LidPanel.tsx). Bumps align with mating recesses. |
| CAP LID / BOTH: outer rim versus inner lip plus outer rim | OBSERVED FACT; source code | [Lid profiles](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/cadLid.ts). A cap leaves the opening free of an inner lip; the thin-wall recommendation is reasonable design advice, not a comparative strength result. |
| MAGNET TIPS: correctly oriented pairs attract, flipped polarity repels | OBSERVED FACT; manufacturer explanation | [K&J polarity explanation, manufacturer technical blog](https://www.kjmagnetics.com/blog/magnetic-poles). Apply this to each pair, not necessarily the net force on all four corners. |
| HINGE / LATCHES: alternating knuckles, separate pins, rotating double-ended clips, sideways clip printing | OBSERVED FACT; source code | [Latch construction](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/lidLatch.ts) and [hinge construction tests](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidHingeStyles.e2e.ts). Sideways clips avoid unsupported socket roofs; durability and insertion force remain untested. |
| SLIDE LID / ROUND JARS / BAYONET: rail-guided lid, outside/inside threads, lug-and-slot twist closure | OBSERVED FACT; source and test definitions | [Slide tests](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidSlide.e2e.ts) and [closure geometry](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/lidTool.ts). Bayonet has no screw thread to cross-thread. A shorter locking rotation supports the intended quick-opening comparison, but no timed comparison was performed. |
| PRINT CHECK / PRINTING TIPS: read-only checking, export to slicer, consistent printer/material | OBSERVED FACT; documentation; INTERPRETATION for process advice | [Official printing guide](https://layerling.com/guide/printing.html). Keeping conditions consistent is sound advice; restore orientation and confirm scope as above. |
| WHICH LID / OUTRO | INTERPRETATION; application advice | The suggested uses are reasonable editorial guidance. “Never want to lose” expresses a user preference, not a guarantee; “anything that gets carried around” does not establish a load rating. |

Temperature check: no temperatures occur in the narration or visual directions, so no Fahrenheit-first correction is needed. No named people, historical dates, or places occur in the reviewed content.

## 4. Calculations rechecked

**CALCULATION.** Arithmetic below was independently recomputed from the script dimensions and inspected source definitions. These are nominal CAD results, not measurements of printed parts.

### Clearance is per side

For a centered pair, total size difference = 2 × per-side clearance.

| Per-side preset | Total difference across width or diameter |
|---|---:|
| 0.10 mm | 2 × 0.10 = 0.20 mm |
| 0.20 mm | 2 × 0.20 = 0.40 mm |
| 0.30 mm | 2 × 0.30 = 0.60 mm |

The script's 0.20 → 0.25 adjustment is 0.20 + 0.05 = 0.25 mm per side. Total difference changes from 0.40 to 0.50 mm, an increase of 0.10 mm. The screen must not label 0.20 mm as the total diametral gap. Source: [per-side lid clearance geometry](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/cadLid.e2e.ts).

### Bin and lip

Assuming the stated outside dimensions, uniform 2 mm walls, a 2 mm bottom, and rounded inner corners:

- Inner width: 60 − 2 × 2 = **56 mm**.
- Inner length: 40 − 2 × 2 = **36 mm**.
- Interior depth: 30 − 2 = **28 mm**.
- Nominal push-in lip outside width: 56 − 2 × 0.20 = **55.60 mm**.
- Nominal push-in lip outside length: 36 − 2 × 0.20 = **35.60 mm**.
- Inner corner radius: 6 − 2 = **4 mm**; corresponding lip outside radius: 4 − 0.20 = **3.80 mm**.

The outside fillet is geometrically feasible: 6 < min(60, 40) ÷ 2 = 20 mm. These results apply before adding posts, hinges, grooves or other modifications. Inner-corner behavior depends on the shell option; the script should not imply these derived dimensions if a different inner profile is selected. Source: [exact outline offsets](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/cadLid.ts).

### Seven fit-test holes

Hole diameter = nominal pin diameter + 2 × labeled clearance = 5 + 2c.

| Raised label, mm per side | Arithmetic | Nominal hole diameter |
|---|---|---:|
| 0.05 | 5 + 2 × 0.05 | 5.10 mm |
| 0.10 | 5 + 2 × 0.10 | 5.20 mm |
| 0.15 | 5 + 2 × 0.15 | 5.30 mm |
| 0.20 | 5 + 2 × 0.20 | 5.40 mm |
| 0.25 | 5 + 2 × 0.25 | 5.50 mm |
| 0.30 | 5 + 2 × 0.30 | 5.60 mm |
| 0.40 | 5 + 2 × 0.40 | 5.80 mm |

There are seven holes and six intervals. The last clearance step is 0.40 − 0.30 = **0.10 mm**, not 0.05 mm. The script does not claim equal increments, so its range is correct. Source: [fitTestHoles formula](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/fitTest.ts) and [clearance array](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/printerPlay.ts).

### Magnets and hinge pin

- Four corner pairs: 4 × 2 = **8 magnets total**.
- Default pocket diameter: 6 + 2 × 0.10 = **6.20 mm**.
- Default pocket depth: 2 + 0.20 = **2.20 mm**.
- Minimum lid plate over that pocket: 2.20 + 0.60 = **2.80 mm**.
- Nominal 1.75 mm hinge pin radius: 1.75 ÷ 2 = **0.875 mm**.
- With default 0.20 mm radial pin play, the lid's circular bore component is 1.75 + 2 × 0.20 = **2.15 mm**. A teardrop adds headroom; the body-side retaining bore uses a different allowance.

Sources: [magnet formulas and pin defaults](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/apps/web/src/lib/lidTool.ts); [pin geometry definitions](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidHingeStyles.e2e.ts).

### Counts and angular references

- Round-body choices discussed: 2 threaded designs + 1 bayonet = **3**, not 2.
- Closed hinge = **0°**; upright = **90°**. A nominal 140° opening is 140 − 90 = **50° past upright**; 95° is **5° past upright**.
- The default three-lug bayonet's documented 40° turn is 40 ÷ 360 = **1/9 revolution**. This is design travel, not a measured opening time.

Sources: [hinge rotation reference](https://github.com/henmedia/layerling/blob/6a5bbe3186650c20f40ed27c278d6c2925c1c841/tests/e2e/lidHingeStyles.e2e.ts); [Official bayonet description](https://layerling.com/guide/edges-and-hollowing.html).

There are no explicit arithmetic expressions in the narration. The checks above cover its implied dimensional relationships and relevant graphic labels; printed tolerances and achieved angles were not measured.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION — UNVERIFIABLE:** That the existing video actually shows the stated dimensions, 0.20 mm offset, correct section half, current labels, or the necessary resets. The referenced video was not supplied. Inspect the recorded UI and actual model; a fake cursor is not evidence that a command executed.
- **INTERPRETATION — UNVERIFIABLE:** The selected coupon clearance, repeatability, and transfer to the full lid. Print the coupon and a representative mating section using the intended material, orientation, nozzle and slicer profile. A rotating pin result measures this fit criterion; it does not identify a universal printer constant.
- **HYPOTHESIS — UNVERIFIABLE:** Retention implied by “stay put,” reliable self-closing, snap strength, latch carrying suitability, and continued hinge operation. Test assembled samples, intended loads and repeated cycles. CAD collision checks do not measure force, fatigue or accidental release.
- **HYPOTHESIS — UNVERIFIABLE:** “Dust has a much harder time getting in.” This needs a controlled comparison using the same exposure and a measured ingress criterion. A groove cutaway cannot establish it.
- **INTERPRETATION — UNVERIFIABLE:** Magnet retention and net lid force. Check each pair's orientation, pocket fit, adhesive compatibility and cured retention. An attraction animation cannot show whether a magnet will pull out of its pocket.
- **INTERPRETATION — UNVERIFIABLE:** Actual hinge opening limits and clean unsupported bores/clips. Test the printed geometry; measure travel from closed. Source tests are geometric checks, and were not run in this review.
- **INTERPRETATION — UNVERIFIABLE:** A specific printed standard cap fitting a real bottle or jar, or a bayonet being faster in use. Try the actual container and mechanism. Thread engagement alone does not demonstrate liquid sealing, food suitability, or safe pressure retention; the script should not add those implications.

The proposed transparency and section demonstrations can reveal nominal CAD overlap and clearance. They cannot prove printed fit; a dimension tool or model measurement is also needed to substantiate the displayed 0.20 mm value.
