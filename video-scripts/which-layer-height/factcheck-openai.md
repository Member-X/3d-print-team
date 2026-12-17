# Fact-check: Which Layer Height Should You Use?

## 1. Overall verdict

The basic explanation of layer height and stair-stepping is sound, and most arithmetic matches the displayed numbers. The draft needs corrections to its flow-limit diagnosis, Generic PLA comparison, strength advice, fit tolerance, and overhang rule before publication. The exact slice results remain UNVERIFIABLE because the supplied folder contains no models, slice exports, timing JSON, screenshots, or physical-test evidence.

Reviewed on November 24, 2026. Scope: every factual assertion in the narration and every proposed visual; setup metadata was not accepted as evidence or instructions. Public documentation, manufacturer-maintained source code and original studies were checked through web research. Repository `master` files describe the inspected public code, not necessarily the version used for the script. No slicer, printer, or physical experiment was run. Forum posts, issue reports and independent blogs were not used to establish findings.

**Finding totals: 7 MUST FIX, 8 SHOULD FIX, 2 OPTIONAL.** Repeated occurrences of the same problem are grouped into one finding.

## 2. Findings ordered by severity

### 1. The central results need supporting artifacts

**Grade: MUST FIX. Label: INTERPRETATION. Status: UNVERIFIABLE. Evidence: supplied-file inspection; public source code confirms profile existence, not these results.**

**Script:** 0:00, 2:15, 3:15 and 4:20: “I sliced the same little dome three times”; the dome is “thirty millimeters across and thirty tall”; “it's printed in PLA”; “The dome used just under seven grams at every height.” Visuals promise “Real Bambu slices” and precise times and masses.

**Why:** Only `prompt.md` and `script.md` were present. Nothing independently establishes the model dimensions, selected printer/nozzle variant, effective settings, time category, weights, or that the advertised slicing happened. This is missing evidence, not evidence that the numbers are false. “It's printed” also implies a physical print when the described evidence is only an estimate. A 30 mm-wide, 30 mm-tall dome is possible; it need not be a hemisphere, so its dimensions are not intrinsically contradictory.

**Replacement, once the exports are verified:** “I sliced this thirty-millimeter-wide, thirty-millimeter-tall dome for PLA with a point four nozzle. These are Bambu Studio's estimates.” For mass: “The slicer estimated just under seven grams for each version.” Keep the existing numerical narration only after matching it to the exports. Until then, omit the exact example rather than invent replacement results.

**Visual:** Label every time chart “Bambu Studio estimate,” specify whether it includes preparation, and show the actual saved slices. Identify the Studio version, model, nozzle variant and profile in a caption or description. A mockup cannot authenticate a “real slice.”

**Source:** [Bambu's P2S 0.4 mm machine profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.4%20nozzle.json) includes distinct machine/preparation settings. No supplied public URL verifies the private test results.

### 2. Similar total times do not diagnose a flow bottleneck

**Grade: MUST FIX. Label: HYPOTHESIS. Evidence: documentation and source code support the mechanism; its attribution to these parts is UNVERIFIABLE.**

**Script:** 3:15: “That's because the hot end can only melt filament so fast”; the block's infill and inner walls “hit that limit”; the dome spends time on slower walls, layer changes and cooling. 8:40: “You can check all of this ... without printing anything” and “If the point two eight time is barely shorter, that part is limited by the flow.” 9:15 repeats the definite diagnosis.

**Why:** Flow limiting is plausible, but total estimated time does not distinguish it from cooling, acceleration, feature speeds, preparation overhead or changed toolpaths. The dome/block time allocation requires the actual slices. “Max volumetric speed” is a configured ceiling intended to reflect reliable extrusion, not a measurement of the hotend's physical capacity. The current standard P2S PLA Basic entry is 21 mm³/s and Generic PLA is 12 mm³/s; other nozzle variants have different entries. Slicing can compare estimates and planned geometry, but cannot verify strength, surface finish or actual fit.

**Replacement at 3:15:** “One possible reason is the profile's flow limit. Bambu Studio caps how much plastic it plans to extrude each second.” “Fast infill can reach that cap. Cooling, acceleration and slower features also affect the total, so we need the preview to explain these results.” Scope the numbers: “For the standard P2S profiles checked here, those limits are twenty-one and twelve cubic millimeters per second.”

**Replacement at 8:40:** “You can compare estimated times without printing anything. Slice the same part at all three heights. If thicker layers barely help, check flow, speed and cooling. That result alone doesn't tell you which limit matters.”

**Visual:** Label the gauge “Profile flow limit.” Do not pin it throughout the block animation unless the relevant moves support that depiction. Show speed/flow and feature-time evidence, not just total-time bars. A controlled, slice-only change to the flow cap can help test the explanation; it should not become an instruction to print above a validated limit.

**Sources:** [Prusa: speed limits and cooling](https://help.prusa3d.com/article/max-volumetric-speed_127176) (documentation); [Bambu configuration definitions](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp), [P2S PLA Basic](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Bambu%20PLA%20Basic%20%40BBL%20P2S.json), [P2S Generic PLA](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40BBL%20P2S.json) (source code).

### 3. The Generic PLA comparison runs opposite to “even bigger”

**Grade: MUST FIX. Label: CALCULATION. Evidence: internal arithmetic; the underlying slice results remain UNVERIFIABLE.**

**Script:** 4:20: “With the generic PLA profile, the effect was even bigger. The block's time at point two eight was only about two minutes shorter than at point two.” Visual: 19:25 versus 17:05.

**Why:** Generic PLA saves 140 seconds, or 12.02%. PLA Basic saves 55 seconds, or 6.93%. Thus Generic saves more time both absolutely and proportionally. It does not demonstrate a stronger loss of benefit from thicker layers. Changing an entire filament profile also does not isolate its flow limit.

**Replacement:** “With Generic PLA, the block went from nineteen twenty-five to seventeen oh-five. That's two minutes twenty saved, about twelve percent. Both profiles gave modest savings, so check your own preview.”

**Visual:** Keep the supplied bars only after verification; add “2:20 saved, 12%.” Delete any claim that these bars demonstrate a stronger bottleneck than PLA Basic.

**Sources:** Arithmetic is shown in section 4. [Generic PLA base profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40base.json) and [P2S Generic PLA profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/filament/Generic%20PLA%20%40BBL%20P2S.json) are source code, not evidence of the stated timings.

### 4. Strength effects cannot be dismissed or universally ranked

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: original experimental studies.**

**Script:** 6:00: “the differences are usually small”; bonding depends “mostly” on temperature, cooling and filament; layer height “comes a long way after that”; “don't pick a layer height for strength.” Visual: universal ranking of orientation, walls, infill, then layer height. At 6:45: “That's fine for a shelf bracket.”

**Why:** Research supports results that depend on material, orientation and loading, not a universal small effect or ranking. Shergill et al. (2023) reported SUNLU PLA tensile strength of 21.2 MPa at 0.12 mm versus 8.70 MPa at 0.28 mm, approximately a 59% reduction in that setup. This is not a prediction for a P2S, but it defeats a blanket dismissal. Abdul Hamid et al. (2022) found the preferred layer thickness changed with orientation. Orienting a part to avoid pulling layers apart is useful advice; declaring layer height irrelevant is not. No load, design or safety margin establishes that a shelf bracket is “fine.”

**Replacement for the strength section:** “Tests don't give one winner for every material and print setup. Layer height can affect strength, and the difference isn't always small. Start by orienting the part so the load doesn't pull its layers apart. Then choose suitable walls, infill and material. Temperature and cooling also matter. For a part that carries a load, test the actual design and settings. Looks and time are useful guides, but they don't tell you how strong a part is.”

**Replacement for the bracket sentence:** “That may not matter on a loose-fitting part.”

**Visual:** Replace the numbered hierarchy with an unranked checklist. Add load arrows to the bar comparison; orientation is relative to the applied load. Label an animated break “Illustration,” unless it depicts a documented test.

**Sources:** [Shergill, Chen and Bull, 2023, sections 3.2–3.3](https://link.springer.com/article/10.1007/s00170-023-11270-y); [Abdul Hamid, Husni and Ito, 2022](https://akademiabaru.com/submit/index.php/mjcsm/article/view/4528). Both are studies, not universal design standards.

### 5. Half-layer rounding is not a slot's guaranteed tolerance

**Grade: MUST FIX. Label: CALCULATION. Evidence: geometry and manufacturer source code.**

**Script:** 6:45: “Your printer can only stop at the top of a layer”; a step, slot or hole can be off “by as much as half a layer.” Visual: a slot height snapping with “± half a layer,” 0.14 mm or 0.06 mm. At 7:50: lids and snap fits should stay at “point two or thinner.”

**Why:** This is a discretization of the sliced model, not a restriction on where the printer can move. Nearest-grid rounding gives a bound of half a layer for one boundary under that specific model. A gap between two independently rounded boundaries can have nearly a full layer of error. That still excludes shrinkage, extrusion error, sagging and other physical deviations. Bambu's experimental “Precise Z height” can adjust final layers to match overall model height; it does not establish accuracy for every internal slot. Thinner layers improve nominal Z resolution, but neither 0.20 mm nor a half-layer label guarantees fit, especially for clearances in XY.

**Replacement:** “With fixed layers, horizontal surfaces land on the slicer's layer grid. One surface can shift by about half a layer when rounded. A gap has two surfaces, so its error can be larger. Thinner layers give finer height steps, but check the sliced gap and print a fit test.”

**Replacement at 7:50:** “For tight fits, check the gap's direction and the sliced dimensions. Thinner layers can help with vertical gaps, but test the fit.”

**Visual:** Show one boundary with “Ideal rounding only: ±0.14 mm” and a separate two-boundary gap. Do not label the entire slot with ±0.14 mm as a guaranteed tolerance. Include a small note that precise-height adjustment concerns the object's overall height.

**Sources:** [Bambu layer generation and final-layer adjustment](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Slicing.cpp); [“Precise Z height” definition](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp) (source code); [Prusa modeling guidance, tolerance discussion](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) (documentation).

### 6. Forty-five degrees is not a universal support threshold

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation and source code; angle relationships are calculations.**

**Script:** 6:45: “It won't save a steep one, though. Anything past about forty five degrees still needs supports.” Visual: an unspecified 40-degree overhang. The earlier slope diagram also lacks an explicit angle reference.

**Why:** Manufacturer guidance allows unsupported overhangs beyond 45 degrees depending on the setup, and short bridges are another exception to a universal support rule. Thinner layers reduce the lateral offset at a fixed angle, but neither the size of the improvement nor success is guaranteed. Angles measured from the bed and from vertical run in opposite directions. Bambu's support threshold concerns slopes below a threshold, so “past” is particularly easy to misread.

**Replacement:** “Thinner layers leave less of each new line hanging out. That can improve an overhang. Forty-five degrees from vertical is a starting guide, not a hard limit. Cooling, material and geometry decide whether supports are needed.”

**Visual:** Draw a vertical reference and label the 40-degree arc “From vertical.” For the earlier slope diagram, label its angle “From the bed.” At 45 degrees both references coincide. Put “Ledge width ≈ layer height” on a horizontal arrow, rather than labeling ledge width as “tall.”

**Sources:** [Prusa overhang and bridge guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) (documentation); [Bambu `support_threshold_angle` definition](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp) (source code). See section 4 for angle arithmetic.

### 7. The payoff turns a useful trend into an incorrect universal

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: documented speed controls, source code and a conditional calculation.**

**Script:** 9:15: “Thinner layers always cost time. Thicker layers only save it when the printer isn't already at that limit.”

**Why:** A flow-capped extrusion segment and an entire print are different things. Even when extrusion is capped, fewer layers can reduce non-extrusion overhead. In the ideal constant-volume, constant-flow case, extrusion time is volume divided by flow, independent of layer height. Other constraints and toolpath changes determine the overall result. The script's own block still saves 55 seconds while allegedly flow-limited.

**Replacement:** “Thinner layers generally take longer. Thicker layers can save time, but flow limits and other settings can shrink that saving. Even at the flow limit, fewer layer changes can still help. Check the preview before choosing.”

**Visual:** Show the extrusion limit alongside a separate layer-change/other-time component, rather than suggesting a capped gauge makes total time invariant.

**Sources:** [Prusa maximum volumetric speed](https://help.prusa3d.com/article/max-volumetric-speed_127176) (documentation); [Bambu extrusion cross-section calculation](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Flow.cpp) (source code). This is an interpretation of the model, not a reproduced print result.

### 8. One changed setting still changes shell geometry

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer profile source code; shell thicknesses are calculations.**

**Script:** 1:35: “changed only the layer height. That way, any difference you see comes from the layer height alone.” 2:15: “Layer height changes the time, but the part still has about the same amount of filament in it.”

**Why:** This is a valid practical test of changing one input. It does not hold all resulting geometry constant or isolate melt flow. The inspected Standard parent has five top layers and a 1.0 mm minimum top thickness. Its common parent has three bottom layers, no minimum bottom thickness, and a 0.20 mm first layer. A flat five-layer top becomes 1.0 mm at 0.20 versus 1.4 mm at 0.28. The bottom also changes. These consequences can change material usage and time. The stated dome masses may be similar, but that is an observation to verify for this model, not a general material-use rule.

**Replacement:** “I kept the Standard profile and changed just layer height. That also changes settings tied to layer count, like shell thickness.” “For this dome, the estimated filament barely changed. Other shapes can use different amounts.”

**Visual:** Add “Shell thickness can change too” to the one-change card. Verify shell counts and mass in each saved slice. If a separate experiment is intended to isolate flow, hold physical shell thicknesses as comparable as possible and document that separate setup.

**Sources:** [Standard 0.20 parent](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_single_0.20.json); [common process settings](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_common.json); [top-shell thickness behavior](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp) (source code).

### 9. Nozzle diameter and deposited line width are different

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: documentation and source code.**

**Script:** 0:45: “The nozzle sets how wide each line is.” At 6:45, upward-facing text depends on “the nozzle width, not the layer height.” Visual: “nozzle width.”

**Why:** The nozzle constrains usable widths, but the slicer specifies line width. Bambu's common 0.4 mm settings include 0.42 mm outer lines and 0.45 mm inner lines. The broad distinction between XY detail and Z resolution is useful; saying nozzle width alone determines sharpness is too simple. Text height and any sloping letter surfaces still involve layer height.

**Replacement:** “Nozzle size helps set the range of line widths. The slicer's line width sets their width; layer height sets their height.” “For flat-topped text facing up, thinner layers don't directly sharpen its outline. Nozzle size and line width matter more there.”

**Visual:** Distinguish the nozzle-opening arrow from the deposited-line arrow. Label top text “XY detail: nozzle and line width.”

**Sources:** [Prusa nozzle-profile guidance](https://help.prusa3d.com/article/creating-profiles-for-different-nozzles_127540) (documentation); [Bambu common process widths](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_common.json) (source code).

### 10. Flat tops are not immune to layer-related problems

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: documentation and source code.**

**Script:** 5:00: “Flat tops don't care”; “layer height won't fix it. Top layer settings or ironing will.”

**Why:** A horizontal top has no geometric stair-step slope, but its supporting shell and extrusion still matter. Changing layer height can change shell thickness, as above. Ironing can improve finish but is not a guaranteed cure; it also adds time and can affect edges. The categorical “will” promises a diagnosis that has not been made.

**Replacement:** “Flat tops don't have that staircase effect. If they're rough, check top-shell thickness and flow first. Ironing can help smooth them, but it adds time.”

**Visual:** Replace the lone cure-like “ironing” pill with “Top shell • Flow • Optional ironing.”

**Sources:** [Prusa ironing, including limitations](https://help.prusa3d.com/article/ironing_177488) and [extrusion multiplier calibration](https://help.prusa3d.com/article/extrusion-multiplier-calibration_2257) (documentation); [Bambu shell settings](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp) (source code).

### 11. Claims about what “most people” do lack evidence

**Grade: SHOULD FIX. Label: INTERPRETATION. Status: UNVERIFIABLE. Evidence: no representative usage study located; source code supports a specific default only.**

**Script:** 0:25: “most people never touch it”; 4:20: “most people don't think about” fit; 7:50: “it's what most profiles are tuned for.”

**Why:** Search did not establish these population claims. A printer's default cannot establish users' behavior or a majority of all profiles. The P2S's inspected default is 0.20 mm Standard, which supports a narrower statement. “Use point two for most things” is clearly introduced as the presenter's recommendation and can stay; it is not a measured popularity statistic.

**Replacement:** “Layer height is one of the first settings you see in your slicer.” “Thick layers can also change the fit. We'll get to that in a minute.” “Point two is my starting point for everyday parts, and it's the default for this printer.”

**Visual:** The existing recommendation cards can stay.

**Source:** [P2S default print profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/machine/Bambu%20Lab%20P2S%200.4%20nozzle.json) (source code). No verified source supports the majority claims.

### 12. Identify the preset example and qualify manual entry

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer source code and documentation.**

**Script:** 1:35 preset list and “you can type any value into the layer height box yourself.”

**Why:** Fine/Optimal/Draft/Extra Draft are real names on machines such as the A1. They are not the inspected P2S list: that includes 0.12 High Quality and 0.24 Standard, with no 0.28 Extra Draft entry in the inspected manifest. The narration's “many” and “some” are fair, but an unlabeled dropdown alongside a P2S experiment invites confusion. A custom entry must still be usable for the nozzle and printer; “any value” should not imply otherwise.

**Replacement:** “Names vary by printer. On the A1, point one two is Fine, point two is Standard, and point two eight is Extra Draft. The P2S uses different names. You can enter a custom height within your nozzle's supported range.”

**Visual:** Label the existing list “A1 0.4 mm example,” or use the actual P2S dropdown. Keep the warning that changing presets can change speeds: the inspected P2S 0.12 High Quality profile specifies 60 mm/s outer walls versus 200 mm/s in 0.20 Standard for the standard nozzle variant.

**Sources:** [Bambu profile manifest](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL.json), [P2S 0.12 High Quality](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/0.12mm%20High%20Quality%20%40BBL%20P2S.json), [P2S 0.20 Standard](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20P2S.json) (source code); [nozzle-height guidance](https://help.prusa3d.com/article/creating-profiles-for-different-nozzles_127540) (documentation).

### 13. The layer counters need their simplifying assumption

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: arithmetic and source code.**

**Script:** 0:45: a 20 mm part gets 100, about 167, or about 71 layers. Visual: exact counters 100, 167, 71.

**Why:** Height divided by uniform layer height produces those rounded estimates. But the Standard profile's first layer is independently 0.20 mm. With that first layer, a 20 mm part at 0.12 has 166 layers; at 0.28, ordinary midpoint-based slicing gives about 72. These are code-based examples, not a slicer run. Exact counts also depend on top-height handling and variable layers. The narration already says “about” for two values, but the graphic looks like an actual output.

**Replacement:** “For a quick estimate, divide the part's height by the layer height. A twenty-millimeter part needs about a hundred layers at point two.” “At point one two, that's about a hundred and sixty-seven; at point two eight, about seventy-one. A different first layer can change those counts.”

**Visual:** Label the counters “Approximate, equal-height layers,” or replace them with verified counts from the displayed slices.

**Sources:** [Bambu first-layer default](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_common.json); [layer-generation algorithm](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Slicing.cpp) (source code).

### 14. The displayed comparisons do not demonstrate halving layer height

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: internal arithmetic; the asserted extra test is UNVERIFIABLE.**

**Script:** 2:15: “Halve the layer height ... the print takes close to twice as long. That held for both test parts.”

**Why:** None of the displayed pairs halves layer height: 0.20 to 0.12 is a 40% reduction, and 0.20 to 0.08 is a 60% reduction. A halving approximately doubles layer count, but time need not scale exactly with count. The displayed 0.12 comparisons do support about 60% longer, conditional on the unverified inputs.

**Replacement:** “Smaller layers mean more layers to print. Here, dropping from point two to point one two added about sixty percent to both estimates. Time doesn't always scale exactly with layer count.”

**Visual:** Keep the existing time bars; do not label them as a half-height test.

**Sources:** Section 4 arithmetic; [Prusa's documented speed constraints](https://help.prusa3d.com/article/max-volumetric-speed_127176). No supplied artifact demonstrates a separate halving test.

### 15. “Less than a millimeter” does not always mean three or four layers

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: arithmetic; slicing behavior supported by source code.**

**Script:** 6:45: “A detail less than a millimeter tall only gets three or four layers at point two eight.” Visual: 3–4 thick layers versus 8 thin ones.

**Why:** A feature could be far less than a millimeter tall and receive fewer layers, or disappear. The pictured counts work as an approximately 1 mm example, not a claim covering every submillimeter feature. Exact counts depend on alignment with the slicing planes. “More than twice as many” is a reasonable approximate comparison for the same feature because 0.28/0.12 = 2.33.

**Replacement:** “A detail about a millimeter tall gets roughly three or four layers at point two eight, versus about eight at point one two.”

**Visual:** Label the example's vertical extent, such as “0.96 mm tall.” Show counts as approximate, and keep the vertical extent identical in both examples.

**Source:** [Bambu layer-generation code](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Slicing.cpp). Arithmetic appears below.

### 16. Keep the nozzle-height ceiling visibly a rule of thumb

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: documentation and source code.**

**Script:** 0:45 correctly calls three quarters a “common rule of thumb”; the graphic instead says “0.30 max.”

**Why:** The spoken approximation is reasonable. Bambu's code uses a 75% fallback for an unspecified variable-layer maximum; Prusa guidance gives a 70–80% range. Therefore 0.30 mm is a useful guide for 0.4 mm, not a universal hard maximum. A supported 0.28 mm setting is unsurprising.

**Replacement:** “As a rough guide, keep layers around three quarters of the nozzle diameter or less. Follow your printer profile's supported range.”

**Visual:** Change “0.30 max” to “About 0.30 mm: rule of thumb.”

**Sources:** [Prusa nozzle-profile guidance](https://help.prusa3d.com/article/creating-profiles-for-different-nozzles_127540) (documentation); [Bambu maximum-layer fallback](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Slicing.cpp) (source code).

### 17. Adaptive layers apply across a height band

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: documentation and source code.**

**Script:** 5:00: “Adaptive layer height uses thin layers only where the surface is shallow.”

**Why:** This is a useful shorthand, but the selected layer height applies across that object's slice at that Z level. A curve can cause nearby vertical walls at the same height to receive thin layers too. The result also depends on the quality/speed choice, bounds and smoothing. No need to re-explain the companion video; a small wording change avoids implying local patches within one layer.

**Replacement:** “Adaptive layer height uses thinner layers at heights where the shape needs more detail, and thicker layers elsewhere.”

**Visual:** If illustrating this, extend each layer across the whole object at that height.

**Sources:** [Prusa variable layer height](https://help.prusa3d.com/article/variable-layer-height-function_1750) (documentation); [Bambu layer-height profile generation](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Slicing.cpp) (source code). The Bambu adaptive-layer wiki page could not be fetched, so it was not treated as inspected evidence.

## 3. Claims that check out

“Checks out” means supported at the stated scope, not physically reproduced here. Qualifications already addressed above are not additional findings.

| Claim or visual | Label and result | Evidence and source |
|---|---|---|
| Conventional planar filament printing stacks layers; layer height is their vertical thickness. | OBSERVED FACT. Correct in this video's FFF context. | Documentation: [Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748). |
| Thinner layers improve vertical resolution and reduce geometric stair-stepping on slopes. | OBSERVED FACT. Correct; actual finish still needs a print. | Documentation: [Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748). |
| A 45-degree straight slope has equal horizontal run and vertical rise; shallower slopes have wider ledges. | CALCULATION. Correct ideal geometry. | Independent arithmetic below; documentation on slope-sensitive slicing: [Variable layer height](https://help.prusa3d.com/article/variable-layer-height-function_1750). |
| A vertical wall has no geometric staircase from its intended contour shifting between layers. | CALCULATION. Correct ideal geometry. “Looks good at 0.28” is an aesthetic judgment, not a verified physical result. | The same geometric calculation; [layer-resolution guidance](https://help.prusa3d.com/article/layers-and-perimeters_1748). |
| Presets can change settings besides layer height. | OBSERVED FACT. Confirmed, including differing wall speeds. | Source code: [P2S Fine-quality example](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/0.12mm%20High%20Quality%20%40BBL%20P2S.json) and [Standard](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20P2S.json). |
| Max volumetric speed uses mm³/s; thicker extrusion requires more flow at the same travel speed. | OBSERVED FACT. Correct for otherwise comparable lines; a cap can lower commanded speed. | Source code: [Flow.cpp](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Flow.cpp); documentation: [MVS](https://help.prusa3d.com/article/max-volumetric-speed_127176). |
| Small layers can trigger cooling-related slowdown. | OBSERVED FACT. Correct mechanism, not proof it dominates this dome. | Source code: [Bambu `slow_down_layer_time`](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp). |
| Ironing is intended to smooth horizontal top surfaces. | OBSERVED FACT. Correct, with limitations. | Documentation: [Ironing](https://help.prusa3d.com/article/ironing_177488). |
| Strength can depend on orientation, and published layer-height results differ by setup. | OBSERVED FACT. Supported; no universal ranking follows. | Study: [Abdul Hamid et al.](https://akademiabaru.com/submit/index.php/mjcsm/article/view/4528). |
| 0.20 for general work, 0.12 for finer Z detail, and coarser layers for faster rough drafts are reasonable starting choices with a compatible 0.4 mm setup. | INTERPRETATION. Recommendations, not universal optima or promises. 0.24 is numerically between 0.20 and 0.28. | Documentation: [Prusa starting-profile guidance](https://help.prusa3d.com/article/first-print-with-prusaslicer-2-9_1753); source code: [Bambu profiles](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL.json). |

All displayed time labels are internally consistent with their repeated appearances. “Twenty minutes,” “about thirteen,” “just under ten,” “almost thirty,” “about sixty percent longer,” and “a quarter of the time gone” are acceptable spoken approximations of the supplied numbers. Their external verification remains pending.

No temperature values occur in the narration or visuals, so there is no Fahrenheit-first correction. The safety-relevant defect is the untested load-bearing/strength reassurance in finding 4; the draft contains no other specific hazardous operating instruction. The outro's questions and calls to action make no checkable technical claims. Companion-video existence and links are production checks, not verified by this manuscript.

## 4. Calculations rechecked

Every entry in this section is labeled **CALCULATION**. Timing and mass inputs come from the draft and remain UNVERIFIABLE as measurements or slice outputs.

### Time arithmetic

| Comparison | Independent arithmetic | Result |
|---|---|---|
| Dome, 0.12 versus 0.20 | 20×60+22 = 1,222 s; 12×60+50 = 770 s; difference = 452 s; 452/770×100 | 7:32 longer; **58.70% longer**. “About 60%” passes. |
| Block, 0.12 versus 0.20 | 21×60 = 1,260 s; 13×60+14 = 794 s; difference = 466 s; 466/794×100 | 7:46 longer; **58.69% longer**. Passes. |
| Dome, 0.28 versus 0.20 | 9×60+47 = 587 s; 770−587 = 183 s; 183/770×100 | **3:03 saved; 23.77%**. “A quarter” is fair rounding. |
| Block, 0.28 versus 0.20 | 12×60+19 = 739 s; 794−739 = 55 s; 55/794×100 | **55 s saved; 6.93%**. Passes. |
| Dome, 0.24 versus 0.20 | 11×60+2 = 662 s; 770−662 = 108 s; 108/770×100 | **1:48 saved; 14.03%**. |
| Block, 0.24 versus 0.20 | 12×60+54 = 774 s; 794−774 = 20 s; 20/794×100 | **20 s saved; 2.52%**. |
| Extra saving from 0.24 to 0.28 | Dome: 662−587; block: 774−739 | **1:15** and **35 s**, respectively. |
| Generic block, 0.28 versus 0.20 | 19×60+25 = 1,165 s; 17×60+5 = 1,025 s; difference = 140 s; 140/1,165×100 | **2:20 saved; 12.02%**. Larger saving than Basic by 85 s and 5.09 percentage points. |
| Dome at 0.08 | 29×60+53 = 1,793 s; 1,800−1,793 = 7 s; 1,793/770 | **29:53**, seven seconds short of 30 minutes; **2.329×** the 0.20 estimate. |
| Layer-height/time comparison | 0.20/0.12 = 1.667; 0.20/0.08 = 2.5; halving 0.20 gives 0.10 | Ideal layer-count ratios are **1.667×** and **2.5×**. Neither displayed pair is a halving test. |

### Geometry, material and strength arithmetic

| Item | Independent arithmetic | Interpretation |
|---|---|---|
| Unit conversion | 2 cm × 10 mm/cm = 20 mm | Correct. |
| Uniform layers in 20 mm | 20/0.20 = 100; 20/0.12 = 166.667; 20/0.28 = 71.429 | 100, about 167 and about 71, **assuming equal-height layers**. Rounded stacks reach 20.00, 20.04 and 19.88 mm. |
| With a 0.20 mm first layer | At 0.12: 1+(20−0.20)/0.12 = 166. At 0.28: 1+(20−0.20)/0.28 = 71.714 | About **166 and 72 layers** under ordinary midpoint slicing; the latter stack reaches 0.20+71×0.28 = 20.08 mm. Not a slicer run. |
| Three-quarter nozzle guide | 0.4×0.75 = 0.30 mm; 0.28/0.4 = 70%; 0.12/0.4 = 30% | Arithmetic passes. For comparison, 0.4×0.80 = 0.32 mm; the guide is not an absolute ceiling. |
| Single-boundary nearest rounding | 0.28/2 = 0.14 mm; 0.12/2 = 0.06 mm; 1/7 = 0.142857 mm | “About a seventh” is correct. These are ideal rounding bounds for **one boundary**. |
| Two-boundary gap | Gap error = upper-boundary error − lower-boundary error; maximum magnitude ≤ h/2+h/2 = h | Up to nearly **0.28 mm** or **0.12 mm**, under the stated rounding model. Not total printer accuracy. |
| Detail example | 0.96/0.28 = 3.429; 0.96/0.12 = 8; 0.28/0.12 = 2.333 | Approximately 3–4 versus 8 layers for this particular vertical extent. |
| Slope measured from the bed | Horizontal ledge width = h/tan(α). At α=45°, tan(α)=1 | Ledge width equals h. Smaller α gives wider ledges; α=90° gives zero ideal lateral offset. |
| Overhang measured from vertical | Offset = h×tan(β). At β=40°, tan(β)≈0.8391 | 0.28×0.8391≈**0.235 mm**; 0.12×0.8391≈**0.101 mm**. Here β=40° corresponds to α=50° from the bed. |
| Standard flat-top shell example | Minimum is five layers and 1.0 mm. At 0.12: ceil(1/0.12)=9, giving 1.08 mm. At 0.20/0.24/0.28: 5h | **1.08 / 1.00 / 1.20 / 1.40 mm**. Actual curved-region toolpaths require inspection. |
| Three-layer bottom example | Fixed first layer 0.20 mm, then two regular layers: 0.20+2h | At 0.12/0.20/0.24/0.28: **0.44 / 0.60 / 0.68 / 0.76 mm**. |
| Reported dome mass range | 6.9−6.7 = 0.2 g; 0.2/6.7×100 ≈ 2.99% | A roughly 3% spread is reasonably called small, if those rounded estimates are authentic. |
| Study counterexample | (21.2−8.70)/21.2×100 = 58.96% | Approximately **59% lower** tensile strength in that study's specific setup, not a forecast for this printer. |

The shell calculations follow the inspected [Bambu common profile](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_common.json) and [Standard parent](https://github.com/bambulab/BambuStudio/blob/master/resources/profiles/BBL/process/fdm_process_single_0.20.json). The strength values come from [Shergill et al.](https://link.springer.com/article/10.1007/s00170-023-11270-y).

For the flow explanation, let deposited cross-sectional area be A, movement speed v, material volume V and capped flow Q. Then **Q = A×v**, **v = Q/A**, and **extrusion time = V/Q**. Bambu's ordinary non-bridge model uses **A = h[w−h(1−π/4)]**, so width×height is only a rectangular approximation. These relationships explain why thicker lines slow under a cap; they do not show that the entire block print is at that cap. Source: [Bambu Flow.cpp](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Flow.cpp).

## 5. What cannot be verified without a real demonstration

| Unverified item | Label | Evidence needed |
|---|---|---|
| Exact estimates, masses, counts, model dimensions and the claim that only one input changed | INTERPRETATION; UNVERIFIABLE | Saved models/project, effective settings, Studio version and slice exports. A **slicer demonstration is sufficient** for these; physical printing is not necessary. Include whether each time is model time or includes preparation. |
| Flow specifically explains the block/dome contrast | HYPOTHESIS; UNVERIFIABLE | Inspect generated flow, speeds, feature times, layer times and shell geometry. Compare controlled slice variations. This can establish the software's explanation, not the hotend's measured melt capacity. |
| Actual elapsed print time, actual filament mass and reliable physical flow capacity | HYPOTHESIS; UNVERIFIABLE | Timed prints with a defined start/end point, weighed objects with purge/support treatment stated, and an appropriate extrusion-quality test. Estimates are not observations of these quantities. |
| How much better each dome, figure, vertical wall, flat top or overhang looks | INTERPRETATION; UNVERIFIABLE for these parts | Comparable physical prints photographed under matching light, scale and camera settings. The proposed side-light comparison can reveal surface differences, but cannot measure strength or dimensional accuracy. |
| The printed slot, lid or snap fit actually fits | HYPOTHESIS; UNVERIFIABLE | Relevant dimensions and physical mating tests. Sliced geometry alone cannot capture shrinkage or sagging. |
| A standing bar breaks first, or a bracket is adequate for service | HYPOTHESIS; UNVERIFIABLE | Matched specimens, stated load direction and measured loading. A staged or animated snap is an illustration, not a quantitative strength comparison. |
| The linked Nozzle Sizes, Adaptive Layer Height and Walls vs Infill videos exist and are linked as promised | INTERPRETATION; UNVERIFIABLE | Check the actual channel assets and final upload description. No URLs or finished companion videos were supplied. |

The proposed three-slice exercise can compare estimated time and planned geometry. The proposed two-print lamp demonstration can compare visible finish. Neither, by itself, can “check all” the video's claims.
