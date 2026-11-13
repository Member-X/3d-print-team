# Fact-check: Smooth Curves With Adaptive Layer Height (Short)

## 1. Overall verdict

The core explanation of dome stair-stepping and the named adaptive-layer controls is supported by manufacturer documentation and project sources. Remove the unsupported 2–2.5× timing comparison, narrow the claim about straight-walled objects, and avoid treating the adaptive profile as an absolute rule. The full-video promotion remains unverified; the other corrections are small enough to preserve the short format.

Scope: All narration and visual directions in script.md were reviewed, excluding the setup header. Research checked November 11, 2026. No slicer, printer, or physical experiment was run. Documentation and source code establish intended behavior, not a measured result for this dome. Findings: **1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL**.

## 2. Findings ordered by severity

### 1. Unsupported numerical time comparison

**Quote, 0:15:** “Dropping everything to thin layers makes the steps smaller, but it can take two to two and a half times as long.” Visual: “Two timers compare (about 2 to 2.5x).”

**Grade: MUST FIX. Label: HYPOTHESIS. Status: UNVERIFIABLE for the unspecified comparison. Evidence: manufacturer documentation, with no supplied measurements.**

Thinner layers can increase printing time, but the script supplies neither starting and ending layer heights nor a model, printer profile, or timing record. “Can” makes the range plausible, not substantiated. The timers also leave the denominator unclear: uniform coarse layers or adaptive layers? A layer-count ratio cannot by itself establish a print-time ratio.

**Replacement:** “Dropping everything to thin layers makes the steps smaller, but printing all those extra layers can take much longer.”

**Visual replacement:** Label the comparison “Uniform coarse layers” and “Uniform fine layers.” Remove the numeric multiplier. If actual estimates are later supplied, label them “Slicer estimates” and identify the layer heights.

**Sources:** [Prusa: Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748); [UltiMaker: adaptive layers](https://ultimaker.com/es/learn/print-detailed-objects-faster-using-adaptive-layers-in-ultimaker-cura/). These support the tradeoff, not this multiplier.

### 2. Straight walls and brackets are not a valid exclusion category

**Quote, 0:45:** “It won't do much on boxes, brackets or anything with straight walls. It's made for curves, like a dome, a helmet or a figure's head.” Visual: a box gets a shrug; a helmet and head get checks.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and geometric calculation.**

The relevant distinction is surface orientation and changing geometry, not the object's name. A straight sloping face can have prominent stair-stepping. A bracket can contain sloped gussets, rounded transitions, or holes; a box can have chamfers or a curved lid. An upright, plain box is a reasonable example of limited surface-detail benefit. Curved examples are reasonable when their orientation produces shallow slopes.

**Replacement:** “It adds little detail to a plain upright box. It's useful on slopes and curves, like a dome, helmet or figure's head.”

**Visual replacement:** Keep the shrug on an upright box with vertical walls and a flat top. Show the helmet and head upright. Do not imply all brackets are excluded.

**Sources:** [Bambu Lab user manual, printed page 53: spherical and sloped top surfaces](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf); [UltiMaker: angular sections and adaptive slicing](https://ultimaker.com/es/learn/print-detailed-objects-faster-using-adaptive-layers-in-ultimaker-cura/). See the slope calculation below.

### 3. “Only” overstates how the adaptive profile is assigned

**Quote, 0:15:** “It uses thick layers on steep sides, and thin layers only where the surface gets shallow.” Visual: “thick teal on the sides, thin orange on top.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official project documentation.**

This is a useful dome example, but “only” turns it into an exact rule. Quality/speed settings, permitted minimum and maximum heights, and smoothing affect the result. Smooth explicitly spreads transitions between heights. For conventional variable-layer slicing, describe height bands through the object, not independently thick and thin patches within one layer.

**Replacement:** “It varies layer thickness with the shape, using thicker layers through steep sections and thinner layers around shallow curves.”

**Visual replacement:** Show horizontal bands through the dome, with a gradual transition toward thinner bands near its top. Keep the dome's overall dimensions fixed. Teal and orange are fine as illustrative colors with a legend.

**Sources:** [Prusa: adaptive calculation, smoothing, and quality/speed controls](https://help.prusa3d.com/article/variable-layer-height-function_1750); [OrcaSlicer project wiki: Variable Layer Height](https://github.com/OrcaSlicer/OrcaSlicer/wiki/prepare_variable_layer_height); [OrcaSlicer: extruder layer-height limits](https://github.com/orcaslicer/orcaslicer/wiki/printer_extruder_basic_information).

### 4. Full-video availability and promised contents need confirmation

**Quote, 0:52:** “The full video covers the settings, a catch with tree supports, and a quick test print. It's on my channel.” Visual: “FULL VIDEO ON MY CHANNEL.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Status: UNVERIFIABLE. Evidence: no matching publication or full-video artifact established.**

Web searches for the channel name with this topic did not identify the promised video. That does not prove it is absent. Neither its availability nor its coverage of settings, supports, and a test can be confirmed from this script. A genuine support limitation does exist: the inspected Bambu Studio source switches the default tree style from Organic to Hybrid when variable object layer heights are present. That does not establish what the channel's video says, or a universal prohibition on all tree supports.

**Replacement if the destination cannot be confirmed:** “That's the basic idea: vary the layers, then check the preview before you print. Like, share and subscribe for more.”

**Visual replacement:** “CHECK THE PREVIEW BEFORE PRINTING.” If the full video and its contents are verified before publication, retain the original promotion instead.

**Sources:** No verified channel/video URL is available. [Bambu Studio SupportParameters.hpp, source code](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/Support/SupportParameters.hpp) supports only the narrower technical caveat. The moving master branch is not proof of behavior in every released version.

### 5. Clarify that the ledges narrow, and scope the flat-layer explanation

**Quote, 0:07:** “Every layer is flat. On steep sides, the steps are tiny.” Visual: “tiny steps on the sides, wide ledges on top.”

**Grade: OPTIONAL. Label: CALCULATION, with OBSERVED FACT for the nonplanar exception. Evidence: manufacturer documentation and official release documentation.**

The intended geometry is sound. Before adaptive heights are introduced, equally thick layers have the same vertical step height; their horizontal ledges become wider near the dome's top. “Tiny” is imprecise about that distinction. Flat layers describe standard planar slicing, not every printing technique: OrcaSlicer's release documentation also describes Z Anti-Aliasing, which varies Z within affected layers.

**Replacement:** “With standard slicing, layers are flat. On steep sides, the ledges are narrow.” Keep the following sentence about wide ledges near the top.

**Visual replacement:** Before the fix, show equal vertical layer spacing and changing horizontal ledge width. Measure any added slope angles from the horizontal build plate throughout.

**Sources:** [Prusa: layer-height metrics and surface slope](https://help.prusa3d.com/article/variable-layer-height-function_1750); [OrcaSlicer release documentation: Z Anti-Aliasing](https://github.com/OrcaSlicer/OrcaSlicer/releases). See the independent calculation below.

## 3. Claims that check out

| Script claim or visual | Label and assessment | Evidence and source |
| --- | --- | --- |
| 0:00: Dome contour rings are stair steps; smaller layer heights reduce them. Magnified dome and “WHY THE RINGS?” | **OBSERVED FACT.** Supported for the illustrated layer terraces. The actual specimen still needs inspection. | Manufacturer documentation: [Bambu manual, p. 53](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf). |
| 0:07: A dome becomes shallower near its top, producing wider ledges at fixed layer height. | **CALCULATION.** Correct; angles must share the horizontal reference. | Geometric derivation below; manufacturer documentation: [Prusa slope metrics](https://help.prusa3d.com/article/variable-layer-height-function_1750). |
| 0:15: Uniform thin layers improve vertical detail at a time cost; adaptive heights offer a compromise. | **OBSERVED FACT.** Supported qualitatively. “Middle option” is a useful description, not a guaranteed numerical midpoint. | Manufacturer documentation: [Prusa layer height](https://help.prusa3d.com/article/layers-and-perimeters_1748). |
| 0:30: PrusaSlicer model selection, Variable Layer Height, Adaptive, then Smooth. Corresponding title cards. | **OBSERVED FACT.** Names and workflow check out. Smooth adjusts the height profile, not the model mesh. | Manufacturer documentation: [Prusa variable-height instructions](https://help.prusa3d.com/article/variable-layer-height-function_1750). |
| 0:30: Bambu Studio and OrcaSlicer provide Variable Layer Height, Adaptive, and Smooth. | **OBSERVED FACT.** Controls and their intended functions are supported. | Manufacturer documentation: [Bambu manual, pp. 53–54](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf); official project documentation: [Orca wiki](https://github.com/OrcaSlicer/OrcaSlicer/wiki/prepare_variable_layer_height). |
| 0:30: Cura's “Use Adaptive Layers” checkbox. | **OBSERVED FACT.** Exact setting name verified. | Source code, official setting strings: [Cura definitions](https://github.com/Ultimaker/Cura/blob/main/resources/i18n/fdmprinter.def.json.pot). |
| 0:30: Checking a preview colored by layer thickness. | **OBSERVED FACT.** Valid. Cura's actual menu label is “Layer Thickness”; Bambu and Orca use “Layer Height.” Use the selected application's legend in footage. | Source code: [Cura preview menu](https://github.com/Ultimaker/Cura/blob/main/plugins/SimulationView/SimulationViewMenuComponent.qml), [Orca viewer](https://raw.githubusercontent.com/OrcaSlicer/OrcaSlicer/main/src/slic3r/GUI/GCodeViewer.cpp); manufacturer documentation: [Bambu manual, p. 71](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf). |
| 0:45: Domes, helmets, and heads are reasonable examples. | **INTERPRETATION.** Their shallow curved regions can benefit; these examples do not promise equal improvement on every model. | Manufacturer documentation: [Bambu manual, p. 53](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf). |

**INTERPRETATION, scope checks:** “Like, share and subscribe” is a request, not a factual claim. No temperatures appear, so Fahrenheit-first ordering requires no correction. No unsafe operating procedure is prescribed. The support teaser does not itself instruct viewers to remove necessary supports. No forum or issue report is used as decisive evidence in this report.

## 4. Calculations rechecked

### Time multiplier

**CALCULATION.** The only numerical performance claim is 2–2.5×. Its meaning would be:

- Time ratio = fine-layer time ÷ baseline time.
- 2× means an increase of (2 − 1) × 100 = **100%**.
- 2.5× means an increase of (2.5 − 1) × 100 = **150%**.

There are no input times to divide, so the script's range cannot be independently reproduced.

For illustration only, ignoring first-layer differences and rounding, layer count N = object height H ÷ layer height h. Therefore N_fine ÷ N_coarse = h_coarse ÷ h_fine. Reviewer-chosen examples give 0.20 ÷ 0.10 = **2**, and 0.20 ÷ 0.08 = **2.5**. These are layer-count ratios, not measured time ratios. They would approximate time ratios only under an additional equal-time-per-layer assumption that has not been established. [Prusa documents the qualitative time/detail relationship](https://help.prusa3d.com/article/layers-and-perimeters_1748).

### Slope and ledge width

**CALCULATION.** In an ideal vertical cross-section, define theta as the surface angle above the horizontal build plate, h as layer thickness, and w as horizontal ledge width. Right-triangle geometry gives tan(theta) = h/w, hence **w = h/tan(theta)**.

Reviewer-chosen examples at h = 0.20 mm:

- Steep, 80°: w = 0.20 ÷ tan(80°) = 0.20 ÷ 5.6713 = **0.0353 mm**.
- Shallow, 10°: w = 0.20 ÷ tan(10°) = 0.20 ÷ 0.1763 = **1.1343 mm**.
- At a fixed angle, halving h halves w because w_new/w_old = (h/2)/h = **0.5**.

These numbers were independently calculated, not measured from a print. The straight-slope relation is a local approximation for a curved dome, not an exact formula for its final cap at zero slope. It supports narrow versus wide ledges, not a guaranteed visible finish. [Cura's source defines topography size as horizontal separation between adjacent layers](https://github.com/Ultimaker/Cura/blob/main/resources/i18n/fdmprinter.def.json.pot).

No other narration or graphic dimensions, temperatures, numerical angles, or quantitative results are supplied. Section timestamps are editorial cues, not measured narration durations.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, UNVERIFIABLE:** The actual dome will show a particular reduction in visible rings. Compare the same model and orientation under matching lighting, material, and other print settings. The storyboard alone cannot establish the size of the improvement.
- **HYPOTHESIS, UNVERIFIABLE:** Fine layers take 2–2.5× as long, or adaptive layers achieve a particular saving. Compare defined coarse, fine, and adaptive profiles on the same model. Slicer estimates can establish an estimated comparison; actual duration requires timed prints with the same start/end convention.
- **INTERPRETATION:** A layer-height preview can demonstrate the planned thickness changes. It cannot measure physical smoothness, adhesion, strength, or actual elapsed printing time. A photograph can show visible terraces, but cannot alone quantify surface roughness or strength.
- **HYPOTHESIS, UNVERIFIABLE:** The unspecified “quick test print” can measure what the full video promises. No test geometry, procedure, measurements, or full-video narration was supplied. A dome comparison could demonstrate visible stepping and elapsed time; it would not establish general results for all shapes.
- **INTERPRETATION:** A support demonstration needs the exact slicer version, support style, model, and settings. The source-code caveat above does not establish the outcome of an unspecified print.
- **INTERPRETATION:** Final animations and UI footage remain uninspected. Verify constant object size, correct layer spacing, readable legends, actual menu labels, and the absence of invented timer results. Video publication and coverage require the actual destination and content, rather than a printer experiment.
