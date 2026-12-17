# Fact-check: The 7 Bambu Studio Settings Worth Changing

## 1. Overall verdict

The script's central explanations are sound, and the quoted numerical defaults match the checked Bambu X1C 0.20 mm Standard profile chain. Before publication, correct the scarf-seam instructions, strengthen the sequential-printing clearance advice, and separate toolpath illustrations from evidence of physical print quality. The remaining findings address misleading generalizations, missing operating conditions, and a few narration/visual inconsistencies.

Reviewed on December 3, 2026. Scope: every factual statement in the narration and every proposed visual; the requested setup metadata was ignored. Bambu's [latest-release endpoint](https://github.com/bambulab/BambuStudio/releases/tag/v02.09.02.62) resolved to **2.9.2, tag v02.09.02.62** during this review. Version-specific conclusions below use that tag where available; explicitly identified `master` sources are supplementary. The script supplies no actual slicer captures, project files, printed specimens, or linked-video URLs. No slicer, printer, or physical experiment was run.

Bambu Wiki pages for seams, ironing, and compensation were inaccessible through the research tool. Their content was not treated as inspected evidence; official source code, release notes, other manufacturers' documentation, and original research supplied the evidence instead. Forum material is explicitly identified as weaker evidence. **UNVERIFIABLE** means the available evidence cannot establish the claim, not that the claim has been disproved.

## 2. Findings, ordered by severity

### 1. Sequential printing needs clearance for the machine, not just the nozzle

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code and manufacturer documentation.**

**Script:** Section 7: “The nozzle has to fit past the parts it's already printed,” “can't be very tall,” and “Bambu Studio warns you ... so you don't have to guess.” Wrap-up: “print by object when you've got a full plate.” Visual: toolhead-clearance diagram and warning mock.

**Why:** Bambu checks toolhead clearance and separate rod/lid height constraints, using placement and print order. The last object can have a different allowable height. A densely packed plate is specifically a poor unconditional recommendation because sequential printing requires clearance. The warning system is real, but the wording understates what can collide and makes the software sound like a guarantee. The recommendation should depend on the correct printer profile and a valid arrangement. This is the material equipment-safety issue in the script.

**Replacement:** “The whole toolhead and gantry need clearance around finished parts. Height limits depend on your printer, layout and print order. Select the correct printer profile, arrange the parts for By object, and resolve every clearance warning.”

**Wrap-up replacement:** “And print by object when the parts have enough clearance.”

**Visual correction:** Show the head body and gantry, not a nozzle-sized clearance circle. Use a captured warning from the demonstrated version, or label a simplified warning “Illustration.” Don't invent a universal height limit.

**Sources:** [Bambu clearance implementation, especially the rod/lid limits and order-dependent checks](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/Print.cpp); [Prusa sequential-printing documentation](https://help.prusa3d.com/article/sequential-printing_124589).

### 2. The scarf-seam control is named incorrectly and its filament setting is omitted

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code and official release documentation.**

**Script:** “It's called Seam slope type, and it's off by default.” Visual: Quality > Seam close-up.

**Why:** The displayed label is **Scarf seam type**. `seam_slope_type` is an internal key. Process controls include **Override filament scarf seam setting**; the filament setting matters. “Off” agrees with the checked common baseline, but isn't a version-independent statement about every filament preset. Bambu's 1.10.1 notes document a previous change in that default.

**Replacement:** “Look for Scarf seam type in the filament settings. Under Quality, then Seam, you can override that filament setting.”

**Visual correction:** Show the actual filament control and process override. Show the selected preset's effective value before changing it.

**Sources:** [Bambu setting definitions](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintConfig.cpp); [filament baseline](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/filament/fdm_filament_common.json); [1.10.1 release notes explaining the default change](https://github.com/bambulab/BambuStudio/releases/tag/v01.10.01.50).

### 3. Planned previews cannot demonstrate sagging, smoothness, grip, or bolt fit

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: source code, manufacturer documentation, and the supplied visual directions. Status of the promised footage: UNVERIFIABLE.**

**Script:** Setup promises “the real slicer preview for every one.” Section 3 requests a “Slice preview ... top layer bridging over big infill gaps, then the stack of top layers filling in.” Other visuals show a hidden seam, ironed top, sliding bolt, fuzzy texture, and a lid that won't fit. Section 1 requests a “Real photo-style close-up.”

**Why:** A preview can establish commanded paths and settings. It does not simulate the physical sagging or curling that produces pillowing, or establish final dimensions and surface finish. A photorealistic illustration is not a photograph of a test. The planned illustrations are usable, but their status must be clear. This is a production requirement, not an accusation that nonexistent footage was fabricated.

**Replacement for the setup sentence:** “I'll show the sliced toolpaths for each setting. They show what the printer's told to do. Actual finish and fit need a printed test.”

**Visual correction:** Use genuine before/after slices for paths; use actual matched prints for results. Otherwise label physical-result imagery “Illustration.” Label the growing time figure “Slicer estimate.” For pillowing, separate the programmed shell stack from an illustrative deformation diagram. No arbitrary before/after time numbers.

**Sources:** [Bambu toolpath generation for ironing](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Fill/Fill.cpp); [UltiMaker's physical explanation of pillowing](https://support.ultimaker.com/s/article/1667337917551); [Prusa explicitly explains that first-layer squish is not visualized in preview](https://help.prusa3d.com/article/elephant-foot-compensation_114487).

### 4. Explain that hole compensation is a boundary offset, not a diameter increment

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: source code plus independent arithmetic.**

**Script:** “Something like zero point zero five or zero point one millimeters is a sensible first try.” Visual: hole grows as the value changes from 0 to 0.1 mm.

**Why:** The setting offsets each hole boundary. For a round vertical hole, +0.10 mm increases the nominal diameter by approximately **0.20 mm**, not 0.10 mm. The proposed small starting values are reasonable experiments, but the omitted distinction can cause a factor-of-two adjustment error. An actual print need not grow by exactly the geometric amount.

**Replacement:** “Try zero point zero five millimeters first. That's about zero point one added to a round hole's diameter. Print a test and adjust.”

**Visual correction:** Keep the setting label `X-Y hole compensation: +0.10 mm`; separately label the geometric diameter change `about +0.20 mm`. Mark exaggerated graphics “Not to scale.”

**Source:** [Bambu's separate hole/contour offset implementation, `_shrink_contour_holes`](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintObjectSlice.cpp).

### 5. “Every hole” hides orientation and compatibility limits

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code.**

**Script:** “A positive number makes every hole a little bigger.”

**Why:** This acts on closed hole contours in horizontal slices. It does not enlarge all possible three-dimensional openings uniformly, or correct the Z dimension of a horizontal bore. The checked implementation also warns that XY compensation is not applied to multi-material color-painted objects, and documents an incompatibility with fuzzy-skin painting. These are relevant limits for a Bambu tutorial, especially one covering fuzzy skin.

**Replacement:** “A positive value enlarges closed hole outlines in each horizontal slice. It won't enlarge a sideways bore evenly. Check for compensation warnings on painted models.”

**Visual correction:** Use holes whose axes are vertical, and an unpainted test model. Avoid implying that this corrects every opening or every project.

**Source:** [Bambu slicing, segmentation warnings, and polygon offset implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintObjectSlice.cpp).

### 6. “Back” means the rear of the build plate, not the semantic back of a model

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and manufacturer documentation.**

**Script:** “Back puts it on the back of the part,” and “Nearest puts it wherever the nozzle is closest.”

**Why:** Back prefers higher Y positions in plate coordinates; the slicer doesn't identify a figure's face or a sign's intended front. Nearest selects among candidates with placement priorities, rather than ignoring corners and other constraints. The cylinder visual needs a plate-coordinate reference because a plain cylinder has no inherent front.

**Replacement:** “Back favors the rear of the build plate, so rotate your model to suit. Nearest favors a nearby suitable seam position.”

**Visual correction:** Label the plate's rear and the model's intended front. Keep the plate orientation consistent between Aligned and Back. The Random example can show scattered seam points without promising perfect invisibility.

**Sources:** [Bambu seam-position comparator, supplementary master source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/SeamPlacer.cpp); [Prusa explanation of the related seam strategies](https://help.prusa3d.com/article/seam-position_151069?product=mini).

### 7. Classic does not give every wall line the same width

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: official profile source and manufacturer documentation.**

**Script:** “Classic prints every wall line at the same width.”

**Why:** Classic uses fixed configured widths for wall roles. The checked Bambu baseline has different outer and inner wall widths, 0.42 and 0.45 mm. The useful comparison is fixed role-based widths versus Arachne's local width adaptation. Gap fill is another reason “every ... same width” is misleading.

**Replacement:** “Classic uses fixed widths for outer and inner walls. Arachne can vary the width along a wall to fit the space.”

**Visual correction:** Classic's line-width preview needn't be a single color. Keep role, scale, nozzle and other settings identical in the comparison.

**Sources:** [Bambu common profile](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/fdm_process_common.json); [Prusa Arachne documentation](https://help.prusa3d.com/article/arachne-perimeter-generator_352769).

### 8. Ironing's useful geometry is narrower than its toolpath eligibility

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation and source code.**

**Script:** “Curved and sloped surfaces don't get ironed.” Also: “Topmost surface irons only the very top of the print.”

**Why:** Sloped/curved models can expose little horizontal terraces that receive ironing passes. Ironing doesn't turn those terraces into a smooth curve. Topmost is evaluated for an object's final layer, rather than only the tallest object's top on a whole plate. The flat-box example works, but these general statements need precision.

**Replacement:** “Ironing works best on flat surfaces parallel to the bed. It can touch the tiny steps on slopes, but won't smooth the overall curve.”

**Replacement for Topmost:** “Topmost surface irons the highest top of each object.”

**Sources:** [Prusa ironing documentation, including the sloped-surface example](https://help.prusa3d.com/article/ironing_177488); [Bambu's per-object layer and top-surface eligibility logic, supplementary master source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Fill/Fill.cpp).

### 9. Audience-behavior statistics have no adequate supporting evidence

**Grade: SHOULD FIX. Label: HYPOTHESIS. Evidence: no supporting representative study located. Status: UNVERIFIABLE.**

**Script:** “Most people print with the default settings forever.” Sections 4 and 7: “the one people skip most.”

**Why:** These assert a majority, lifetime behavior, and a ranking of neglected settings. Search did not establish any of them. A located survey concerns Malaysian users and settings they changed; it cannot establish these claims about the channel's audience or users generally. A visible prevalence of default-named online profiles also wouldn't establish lifetime behavior.

**Replacement for the hook:** “It's easy to stick with the default settings. And honestly, they're a good starting point.”

**Replacement for both later references:** “Last up, a useful option for printing several parts.”

**Source checked, not supporting the claimed generalization:** [Idris et al., original study of 3D-printing usage among Malaysian users](https://umpir.ump.edu.my/id/eprint/38313/1/A%20study%20on%203Dprinting%20usage%20among%20Malaysian%20users.pdf).

### 10. Identify the demonstrated preset and enable Advanced before promising menu locations

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official profile and UI source code.**

**Script:** Setup promises where to find each setting; subsequent sections refer to “the default” and “Bambu's 0.2 millimeter standard profile.”

**Why:** The checked values are supported for a specific inherited profile, not evidence that every machine/material configuration has identical effective settings. Several featured controls are marked Advanced. A short setup cue and a caption solve this without repeatedly hedging each explanation.

**Replacement/addition in setup:** “Turn on Advanced in the Process panel to see these controls. Defaults can depend on your printer and preset.”

**Visual correction:** Display the actual application version, printer, nozzle, process preset and filament preset used for the captures. If using this review's baseline, label it `Bambu Studio 2.9.2 | X1C | 0.4 mm | 0.20mm Standard @BBL X1C`. Don't label it as the demonstrated configuration unless it actually is.

**Sources:** [X1C profile and inheritance](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20X1C.json); [single-process parent](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/fdm_process_single_common.json); [Advanced-mode definitions](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintConfig.cpp).

### 11. Pillowing is not exclusively downward sag, and cooling is a relevant missing cause

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer troubleshooting documentation.**

**Script:** “The first few sag before the later ones fill them in.” The fixes mention additional top layers and infill but omit cooling.

**Why:** UltiMaker describes insufficiently cooled bridging strands breaking or curling upward. Sagging is plausible, but the explanation and diagram shouldn't teach it as the sole mechanism. Additional layers and denser infill remain supported recommendations.

**Replacement:** “Those first top layers bridge the infill gaps. They can sag, curl or leave holes before later layers cover them. Check cooling as well.”

**Visual correction:** Show unsupported spans and possible deformation; don't animate every failure as downward sag alone. Retain the five-to-seven layer comparison as a test, not a guaranteed cure.

**Source:** [UltiMaker 2+ print-quality troubleshooting, Pillowing section](https://support.ultimaker.com/s/article/1667337917551).

### 12. The “next three” transition skips the immediately following fourth topic

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: internal comparison of the supplied script.**

**Script:** At the start of section 4: “The next three are about fit, texture and printing several parts at once.”

**Why:** Four numbered sections remain. The next one is Wall generator; the three listed subjects are sections 5–7. This is a navigation/count mismatch rather than a technical error.

**Replacement:** “Next, we'll look at thin details, fit, texture and printing several parts at once.”

**Source URLs:** Not applicable. Evidence is script.md, sections 4–7.

### 13. Clarify that the scarf-seam vase test means ordinary layered printing

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

**Script:** “Every wall loop has to start and stop somewhere”; “try it on a vase or a round box first.”

**Why:** The loop explanation is appropriate for conventional layered walls. Spiral vase mode uses a continuous rising path and avoids the ordinary repeated seam, so it is not a useful scarf comparison. The object “vase” is not itself wrong; the risk is confusing the object with the mode.

**Replacement:** “Try it on a round box, or a vase printed in normal mode.”

**Source:** [Prusa seam documentation and Spiral vase exception](https://help.prusa3d.com/article/seam-position_151069?product=mini).

### 14. The elephant-foot teaser depicts a toggle, but the revealed control is numeric

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: UI/profile source code and internal visual comparison.**

**Script:** Setup visual: “one toggle glowing.” Narration: “already switched on” and “quietly fixing your prints the whole time.” Reveal: “Elephant foot compensation = 0.15 mm.”

**Why:** The nonzero compensation is enabled in the checked profile, so the central reveal is valid. A numeric field better matches the actual interface. The universal claim about every viewer's past prints cannot be established, including whether their prints needed correction.

**Replacement:** “There's another setting in that section that's already active in this preset. It helps compensate for a wider first layer.”

**Visual correction:** Tease a concealed numeric field, then reveal `0.15 mm`. Don't show an invented on/off switch.

**Sources:** [Bambu 0.20 mm profile](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/fdm_process_single_0.20.json); [Precision panel construction](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/slic3r/GUI/Tab.cpp); [Prusa explanation of first-layer compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487).

### 15. Make the scope of per-object overrides explicit

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: source code.**

**Script:** “You don't have to change the whole plate, either. In the object list, right-click a part and add a setting just for that part.”

**Why:** The fuzzy-box/smooth-lid example is valid. In the context of all seven topics, however, this can suggest that Print sequence is independently selectable for each object. Bambu defines it as a plate-level setting. Saving process presets and saving object-specific project changes are also distinct operations.

**Replacement:** “Settings like fuzzy skin can be changed for individual objects. Select the box under Objects and change it there. Print sequence applies to the plate.”

**Visual correction:** Show the selected object's override and keep the lid unmodified. Use the actual preset-save interface for process changes; retain object overrides in the project.

**Sources:** [Bambu plate keys and object-settings handling](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/slic3r/GUI/Tab.cpp); [object-list settings implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/slic3r/GUI/GUI_ObjectList.cpp).

### 16. Large ironing passes have a documented heat-creep downside

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer and official project documentation.**

**Script:** “There are two catches,” followed by time and geometry limitations.

**Why:** Slow filament throughput during a large ironing pass can contribute to heat creep and a clog on susceptible setups. This is useful troubleshooting context, not evidence that ironing is generally unsafe or needs to be avoided.

**Replacement/addition:** “On some setups, long ironing passes can also cause heat creep and clogging. Check hotend cooling if that happens.”

**Sources:** [Prusa ironing downsides](https://help.prusa3d.com/article/ironing_177488); [OrcaSlicer official ironing documentation](https://www.orcaslicer.com/wiki/quality_settings_ironing/).

## 3. Claims that check out

The table groups related claims to keep the audit short. **OBSERVED FACT** means supported by inspected evidence, not independently printed or measured here. Recommendations and descriptions of subjective appearance are identified separately.

| Claim or group | Label and result | Evidence and source URLs |
|---|---|---|
| The seven numbered topics exist in Bambu Studio; their stated main tabs are correct. | OBSERVED FACT. Quality: Seam, Ironing, Wall generator and Precision. Strength: Top/bottom shells. Others: Print sequence and Fuzzy skin, within Special mode in the checked UI. | Source code: [Tab.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/slic3r/GUI/Tab.cpp). |
| Aligned default; ironing off with 10% flow; Classic default; XY hole/contour compensation zero; fuzzy skin off with 0.3 mm thickness; By layer default. | OBSERVED FACT. All match the checked process profile chain. Classic is a preset value; a bare engine fallback is not the same thing. | Official profile source: [common profile](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/fdm_process_common.json), [X1C profile](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20X1C.json). |
| Five top layers, 1.0 mm minimum top thickness, and 0.15 mm elephant-foot compensation. | OBSERVED FACT. Correct in the checked 0.20 mm parent. The thickness minimum can increase the layer count. | Profile/source code: [0.20 mm parent](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/fdm_process_single_0.20.json), [top-shell definitions](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintConfig.cpp). |
| Ordinary perimeter starts/ends create seams; alignment creates a line; Random distributes marks; scarf overlaps a ramped transition. | OBSERVED FACT. Supported mechanism and useful plain-language summary, subject to findings 2, 6 and 13. Scarf can reduce visibility without guaranteeing disappearance. | Manufacturer documentation: [Prusa seam position and scarf joints](https://help.prusa3d.com/article/seam-position_151069?product=mini). |
| Seam painting provides placement control. | OBSERVED FACT. It constrains preferred/blocked areas; verify the actual sliced placement rather than treating a brush stroke as a measured physical seam. | Manufacturer documentation: [seam painting](https://help.prusa3d.com/article/seam-painting_168620?product=mmu1); Bambu source: [SeamPlacer.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/SeamPlacer.cpp). |
| Ironing repeats a surface pass with little material, can smooth horizontal tops, and adds time. | OBSERVED FACT. Signs, coasters and lids are sensible examples. “See and feel every line” is descriptive emphasis, not a measured surface claim. Gross gaps/pillowing should be addressed first. | Manufacturer documentation: [Prusa ironing](https://help.prusa3d.com/article/ironing_177488); implementation: [Bambu ironing](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Fill/Fill.cpp). |
| More top layers and/or denser supporting infill can improve pillowing. | OBSERVED FACT. Six or seven layers are a test suggestion, not a guaranteed threshold. | Manufacturer documentation: [UltiMaker troubleshooting](https://support.ultimaker.com/s/article/1667337917551). |
| Top/bottom shells affect strength. | OBSERVED FACT. Original PLA bending research supports this modest claim. It doesn't establish a universal strength gain for the proposed box. | Study: [Wang et al. (2024), selective enhancement of FDM PLA models](https://bioresources.cnr.ncsu.edu/resources/effect-of-selective-enhancement-on-the-bending-performance-of-fused-deposition-methods-3d-printed-pla-models/). |
| Arachne varies extrusion width and can preserve thin lettering/details that fixed-width generation misses. | OBSERVED FACT. Supported; features below minimum-size thresholds can still disappear. A line-width preview is an appropriate software check, not proof of print strength. | Manufacturer documentation: [Prusa Arachne](https://help.prusa3d.com/article/arachne-perimeter-generator_352769). |
| Some users prefer Classic; keeping it for a satisfactory simple model is a reasonable choice. | INTERPRETATION. Acceptable as advice. The exact superiority claim for boxy parts is not established by controlled evidence, so don't present it as a tested ranking. | Weaker evidence, forum reports: [Bambu Arachne vs Classic discussion](https://forum.bambulab.com/t/arachne-vs-classic/20390). Manufacturer documentation also identifies cases favoring Classic: [Prusa layers/perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=cw1). |
| STL represents curved geometry with facets; inscribed segments can reduce a hole's effective opening. | OBSERVED FACT for tessellation; CALCULATION for the inscribed-circle consequence. It is a possible contributor, not proof of the cause or magnitude of this bolt's fit error. | CAD manufacturer documentation: [Autodesk STL export](https://help.autodesk.com/view/ACD/2026/ENU/?caas=caas%2Fdocumentation%2FCIV3D%2F2014%2FENU%2FfilesACD%2FGUID-250152B2-7CA2-4F22-8A47-7F74FEBF6FAD-htm.html), [mesh export tolerance](https://help.autodesk.com/cloudhelp/2022/ENU/PWRS-ReferenceHelp/files/GUID-64B9FA33-C660-495A-878C-8CC67ECC5721.htm). |
| Hole and contour compensation alter different XY boundaries; test-fit results depend on the actual process. | OBSERVED FACT for separate offsets; INTERPRETATION for testing and designing intentional clearance. Adding design clearance and correcting manufacturing error address different needs; the script's advice is reasonable in its own-design context. | Bambu source: [slice compensation](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintObjectSlice.cpp); project documentation: [Orca precision](https://www.orcaslicer.com/wiki/print_settings/quality/quality_settings_precision). |
| Fuzzy skin perturbs wall paths; the named Contour, Contour and hole, and All walls choices exist. | OBSERVED FACT. Thickness controls displacement and point distance controls average spatial separation. They are not a guaranteed added wall thickness or a time-frequency setting. | Bambu definitions: [PrintConfig.cpp, supplementary master source](https://raw.githubusercontent.com/bambulab/BambuStudio/refs/heads/master/src/libslic3r/PrintConfig.cpp); official project documentation: [Orca fuzzy skin](https://www.orcaslicer.com/wiki/print_settings/others/others_settings_fuzzy_skin). |
| Fuzzy skin can mask layer lines, add tactile texture/grip and interfere with mating surfaces; it does not texture horizontal top/bottom infill. | OBSERVED FACT for documented capabilities; INTERPRETATION for “felt” or “stone.” Tops/bottoms retain their existing finish; “stay smooth” mustn't imply that fuzzy skin polishes them. | Manufacturer documentation: [Prusa fuzzy-skin explanation](https://help.prusa3d.com/article/easyprint_898029). |
| By layer alternates between objects; By object finishes objects sequentially, reducing inter-object travel and potentially containing failures. | OBSERVED FACT. Reduced stringing and failure spread are possibilities, not promises that every multi-part print strings or fails. | Manufacturer documentation: [Prusa sequential printing](https://help.prusa3d.com/article/sequential-printing_124589); Bambu implementation: [Print.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/Print.cpp). |
| Elephant-foot compensation reduces the first-layer outline to counter a wider base. | OBSERVED FACT. Useful for bottom-edge interference. It doesn't establish that every base-fit problem has this cause. | Manufacturer documentation: [Prusa elephant-foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487). |
| OrcaSlicer has these features; PrusaSlicer has most of them, sometimes under other names. | OBSERVED FACT. Supported without claiming identical menus, defaults, or implementations. Prusa's sequential option is Complete individual objects. | Official project documentation: [Orca settings index](https://www.orcaslicer.com/wiki/index.html), [precision](https://www.orcaslicer.com/wiki/print_settings/quality/quality_settings_precision), [Special Mode](https://www.orcaslicer.com/wiki/print_settings/others/others_settings_special_mode); Prusa documentation cited above. |
| Save useful process settings as a preset; use object overrides; change one setting and print a small test. | OBSERVED FACT for the software features; INTERPRETATION for the sound experimental advice. “Worth knowing” and “defaults are good” are editorial judgments. | Bambu source: [preset saving and object tabs](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/slic3r/GUI/Tab.cpp), [object list](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/slic3r/GUI/GUI_ObjectList.cpp). |

## 4. Calculations rechecked

All arithmetic below was independently recomputed. These are geometric or nominal calculations, not measured print results.

| Item | Label, arithmetic and result |
|---|---|
| Five top layers at 0.20 mm | **CALCULATION:** 5 × 0.20 mm = **1.00 mm**. Correct. This agrees with the stated minimum thickness. |
| Minimum layer count with a thickness requirement | **CALCULATION:** For constant layer height h, count N and minimum thickness T, the simple flat-roof count is max(N, ceiling(T/h)). Here max(5, ceiling(1.00/0.20)) = **5**. Geometry, variable layers and other shell rules can change the local result. |
| Six and seven top layers | **CALCULATION:** 6 × 0.20 = **1.20 mm**; 7 × 0.20 = **1.40 mm**. The `5 → 7` visual adds (7 − 5) × 0.20 = **0.40 mm** of nominal solid roof depth. It changes the internal shell allocation, not the designed overall height. |
| Relative increase | **CALCULATION:** (7 − 5)/5 × 100 = **40% more nominal top-shell thickness** at constant layer height. This is not 40% more strength, total material or total print time. The script makes none of those latter claims. |
| Hole-compensation examples | **CALCULATION:** For circular vertical holes, D′ ≈ D + 2c. With c = 0.05 mm, ΔD ≈ **0.10 mm**; with c = 0.10 mm, ΔD ≈ **0.20 mm**. Boundary discretization and actual extrusion affect the final result. |
| Contour compensation | **CALCULATION:** On opposite straight sides, an outward offset c changes total nominal width by **2c**, not c. It is an offset, not uniform percentage scaling of the model. |
| Elephant-foot value | **CALCULATION:** A nominal inward boundary offset of 0.15 mm on each opposite side corresponds to 2 × 0.15 = **0.30 mm** less span in a simple unconstrained outline. Adaptive treatment of thin features and physical squish mean this is not a universal measured reduction. The value is not a Z-height change. |
| Ironing flow | **CALCULATION:** 10% = **0.10**. Bambu's implementation uses normal layer height × 0.10 as the nominal deposited-thickness basis: 0.20 × 0.10 = **0.020 mm**, with line spacing used in the extrusion calculation. It does not mean 10% of total print material, 10% speed, or a Z lift of 0.020 mm. |
| STL chord explanation | **CALCULATION:** For a regular inscribed N-sided opening with vertices on radius R, the midpoint of a side is R cos(π/N) from the center. Radial loss is R[1 − cos(π/N)]. This verifies the geometric direction for that model, but the script gives no radius, facet count or export tolerance to calculate an actual error. π/N is in radians. |
| 10% infill visual | **INTERPRETATION:** This is a chosen slicer setting, not a calculation of unsupported span. Span also requires the pattern, dimensions and line width. It is explicitly a changed test condition; the checked common profile's infill is 15%. |
| Fuzzy thickness of 0.3 mm | **OBSERVED FACT:** A verified parameter value, not a calculation of an added uniform 0.3 mm shell. No dimensional-growth claim can be inferred from that number alone. |
| Counts, time, angles and temperature | **INTERPRETATION:** There are seven numbered topics plus an elephant-foot bonus; scarf is an additional control within topic 1. Finding 12 fixes the transition count. There are no numerical print-time comparisons or narrated angle values to recompute. There are no temperature values in the narration or specified labels, so Fahrenheit-first/Celsius-second compliance has no present violation. Any temperatures visible in final captures still need that formatting check. |

Evidence for these parameter meanings: [Bambu top-shell definitions](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintConfig.cpp), [profile values](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/resources/profiles/BBL/process/fdm_process_single_0.20.json), [hole/contour offsets](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.09.02.62/src/libslic3r/PrintObjectSlice.cpp), [ironing implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Fill/Fill.cpp), and [adaptive first-layer compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487).

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION; UNVERIFIABLE:** The promised real CLI slices and UI captures. Retain the actual project, version, effective profiles and before/after settings. The supplied folder contains no demonstration assets. Source inspection verifies capability, not that this production has used it.
- **HYPOTHESIS; UNVERIFIABLE:** Whether the chosen cylinder hides its seam, scarf improves its finish, ironing smooths this lid, or five versus seven top layers cures this particular roof. Compare actual prints with only the intended setting changed. Keep filament, orientation, lighting and viewing distance consistent. A toolpath preview can verify the planned change but cannot substitute for these results.
- **INTERPRETATION; UNVERIFIABLE:** A bolt sliding through a test hole demonstrates that bolt's functional clearance under the shown conditions. It does not measure circularity, isolate STL tessellation from extrusion error, or establish one compensation value for every hole size. Use the same bolt and orientation for the comparison; measure the opening separately if claiming a dimension.
- **HYPOTHESIS; UNVERIFIABLE:** Fuzzy skin's grip and the lid-fit failure. A close-up establishes appearance, and a matched assembly establishes that fit example. “More grip” needs a relevant handling or friction demonstration if presented as a measured improvement; no friction coefficient is supplied.
- **HYPOTHESIS; UNVERIFIABLE:** The pictured string between every figure, exact time penalty from ironing, and reduction in shared print failures. Sequential order is visible in a slice; stringing, elapsed time and failure behavior require actual printing. One successful plate cannot establish a failure-rate comparison.
- **INTERPRETATION; UNVERIFIABLE:** A stronger part from the extra top layers. The general claim has study support, but the proposed preview is not a mechanical test. The script gives no load direction, fixture, repetitions or measured strength result.
- **INTERPRETATION; UNVERIFIABLE:** The walls-versus-infill video, lid video, and seven-print-fails video, including whether they contain the promised advice and are linked in the finished description. No matching URLs or description were supplied or confidently identified. Verify those exact videos and links before release; don't infer their existence from the narration.
- **INTERPRETATION; UNVERIFIABLE:** The final UI labels, logo assets, graph scales, warning wording, and incidental temperature readouts. Only directions for these visuals were supplied. The proposed menu paths and conceptual diagrams have been checked; completed graphics still require inspection. No hand contact with a hot nozzle or unsafe live adjustment is instructed in the script, so no additional thermal-safety correction is indicated.

**Finding totals: 3 MUST FIX, 8 SHOULD FIX, 5 OPTIONAL.**
