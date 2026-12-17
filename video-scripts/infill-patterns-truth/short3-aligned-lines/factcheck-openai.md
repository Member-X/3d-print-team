# Fact-check: aligned rectilinear Short

## 1. Overall verdict

The Short's central advice is supported: aligned rectilinear keeps infill strands parallel and is a reasonable pattern to try for an in-plane, end-to-end pull. Before publication, fix the conditional “half” claim, the absolute claim about loading across layers, and the unverified twenty-minute comparison; two further clarifications would prevent misleading explanations. The companion covers the promised subject matter, with no conflicting numbers or product names, but the Short's “safer pick” wording overstates its guidance.

Reviewed on November 16, 2026. Scope: every narration sentence and proposed visual in script.md; companion.md was used only for coverage and consistency. Setup metadata was not treated as evidence. No slicer, printer, or physical experiment was run. Findings: **3 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL**.

## 2. Findings ordered by severity

### 1. Changing the pattern does not guarantee unchanged strength across layers

**Script:** THE LIMITS: “It does nothing for a pull straight up through the layers, because the bond between layers is still the weak spot.” Visual: layers peeling apart under an upward pull.

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: original experimental studies.**

The warning about layer separation is useful. However, “does nothing” confuses continuing vulnerability with zero effect on strength. A study of upright PLA tensile specimens found different responses across four infill patterns at fixed nominal density. It did not test aligned rectilinear, so it cannot establish the benefit or penalty for this exact switch. Separately, experiments comparing unidirectional and alternating deposition found changes in bonded contact area and interlayer fracture toughness. Those are fracture tests, not a direct measurement of this block's upward tensile capacity.

**Replacement:** “It won't remove the risk of splitting between layers. For an upward pull, the layer bonds still matter.”

**Visual correction:** Keep a schematic separation across horizontal layers, with a build-direction arrow and “LAYER BONDS STILL MATTER.” A peel animation illustrates a possible failure; it does not measure straight-pull strength. The revised line preserves the companion's warning without asserting identical performance.

**Sources:** [Z-direction tensile study, A Comprehensive Investigation of Infill Geometry Effects](https://pmc.ncbi.nlm.nih.gov/articles/PMC12788003/), especially abstract and experimental scope; [Influence of the deposition pattern on the interlayer fracture toughness of FDM components](https://link.springer.com/article/10.1007/s00170-023-12223-1), results and conclusions.

### 2. “Half” depends on alignment, and “wrong” suggests the other layers are wasted

**Script:** HOOK: “Your slicer's plain line infill turns ninety degrees on every layer. For a part that gets pulled one way, that's half your infill pointing the wrong way.” Visual: alternating rectilinear layers, pull arrow, half the layers dimmed.

**Grade: MUST FIX. Label: CALCULATION. Evidence: official documentation and manufacturer source code, plus geometry.**

Ordinary rectilinear alternates between perpendicular directions. That does not establish how either direction relates to the pull. If the pull bisects them, both directions are oblique. Half the layers run perpendicular to the pull only when the other direction is parallel, approximately for an odd layer count. Half the layer count also need not equal half the infill volume in a changing cross-section. Dimming alternate layers must not imply that half the material contributes nothing or that alignment doubles strength.

Use “rectilinear” for the demonstrated pattern: Bambu Studio lists “Line” separately from “Rectilinear.” The companion already distinguishes Cura's Lines from PrusaSlicer's Rectilinear.

**Replacement:** “Standard rectilinear alternates by ninety degrees. If one direction follows the pull, roughly half the infill layers run across it.”

**Visual correction:** Set one family parallel to the pull before dimming the other. Label the families “ALONG PULL” and “ACROSS PULL,” leaving both visible. Measure all displayed angles from the same pull axis.

**Sources:** [OrcaSlicer pattern documentation, Rectilinear](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns); [Bambu Studio PrintConfig.cpp, sparse_infill_pattern and infill_direction](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). Arithmetic is in section 4.

### 3. The twenty-minute result is unverified and confuses slicing with printing

**Script:** THE FIX: “On my test block it sliced in the same time as plain lines, about twenty minutes.”

**Grade: MUST FIX. Label: OBSERVED FACT, claimed by the narrator but UNVERIFIABLE from the supplied evidence. Evidence needed: original slicer output or timing records.**

The supplied folder contains no model, settings export, G-code, slice report, or estimate screenshots. The referenced ../slices/ directory is absent. An external source cannot verify this personal result. “Sliced in” ordinarily describes software processing time, whereas the apparent intended comparison is estimated printing time. Official Orca documentation explicitly distinguishes those two metrics. Two estimates rounded to twenty minutes also do not establish exact equality or equal actual print duration.

**Replacement if the original estimates confirm it:** “For my test block, both patterns had an estimated print time of about twenty minutes.”

**Replacement without those records:** “Check your slicer's estimated print time for both patterns on the same model. That tells you the expected time cost.”

**Visual correction:** If retained, show both original estimates, identify the printer/profile, and label them “ESTIMATED PRINT TIME.” Compare the same geometry, material, density, walls, solid layers, and speed settings, with pattern and intended orientation changes disclosed.

**Source:** [OrcaSlicer pattern documentation](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns), separate Print Time and Slicing Time entries. This source supports the distinction, not the twenty-minute result.

### 4. The explanation of transverse loading needs actual bonded strands

**Script:** WHY IT MATTERS: “A printed line is strongest along its own length. Pull across it, and the bonds between the lines carry the load instead.” Visual: a single line pulled lengthwise, then across.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: original studies and documented infill geometry.**

The lengthwise tensile principle is supported and does not need a hedge in every sentence. The problem is the transverse explanation in a sparse-infill video: a single isolated strand has no neighboring strand bond, and separated parallel lines have gaps rather than continuous side-to-side joints. In a complete part, walls, solid skins, and connections also transfer load. The bond explanation applies to adjacent, fused strands, not automatically to every sparse line shown.

**Replacement:** “Printed strands carry a pull well along their length. Across bonded strands, the joints carry it. Sparse infill also leaves gaps.”

**Visual correction:** Show several touching, fused strands for the joint-loading explanation. Then show the gaps in sparse infill. Keep the check/warning symbols as a directional illustration, not a load rating.

**Sources:** [Interlayer fracture study, introductory discussion of transverse raster loading](https://link.springer.com/article/10.1007/s00170-023-12223-1); [The Influence of Infill Direction on the Tensile Strength of High-Speed FDM 3D-Printed ABS](https://www.mdpi.com/2673-4591/150/1/82), an original conference-proceedings study of flat, fully filled specimens; [OrcaSlicer pattern geometry](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns).

### 5. “Safer pick” implies a safety comparison that has not been established

**Script:** THE LIMITS: “And for parts pushed from every side, gyroid or cubic is the safer pick.” Visual: real gyroid and cubic slices.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and companion text; no part-specific safety test.**

These are reasonable patterns to consider for mixed loading. That does not establish a safety margin for an unspecified part, material, density, or load. The companion explicitly frames its selection chart as starting points and says there is no universal winner. Its multi-directional-load recommendation is consistent with the Short's intent; “safer” is the unsupported escalation. No separate hazardous procedure is proposed in this Short.

**Replacement:** “For loads from different directions, gyroid or cubic is a good starting point.”

**Visual correction:** Keep the pattern previews; use “MIXED LOADS: START HERE” if adding a label. Do not present a safety certification or load capacity.

**Sources:** [Prusa manufacturer documentation, Gyroid and Cubic](https://help.prusa3d.com/article/infill-patterns_177130); companion.md, chapters 5 and 8, especially “NO UNIVERSAL WINNER” and “STARTING POINTS.” The local companion is a supplied script, not independent mechanical evidence.

### 6. Mention the first solid layer when checking the preview

**Script section:** THE FIX, “check the preview,” and THE LIMITS, “Walls and solid layers still do their own thing.”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

Prusa specifically warns that aligned infill parallel to the first top solid layer can cause bridging trouble. This is a useful, confirmed omission because the proposed change can affect support for that layer. It need not add a new spoken sentence to a Short.

**Replacement for “and check the preview”:** “and check the infill and first solid layer in preview.”

**Visual addition:** Briefly show the first solid layer above sparse infill and label “CHECK TOP-LAYER SUPPORT.”

**Source:** [Prusa infill patterns, internal Aligned rectilinear entry](https://help.prusa3d.com/article/infill-patterns_177130). This is distinct from the page's later top-surface entry with the same pattern name.

## 3. Claims that check out

| Claim or visual | Label and evidence | Result and scope |
|---|---|---|
| Rectilinear layers alternate by 90 degrees. | OBSERVED FACT; [official Orca documentation](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns). | Correct for the ordinary pattern shown. Finding 2 concerns its relationship to the pull, not the right-angle alternation. |
| PrusaSlicer, Bambu Studio, and Orca offer Aligned Rectilinear. | OBSERVED FACT; [Prusa documentation](https://help.prusa3d.com/article/infill-patterns_177130), [Bambu source code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), [Orca documentation](https://github.com/OrcaSlicer/OrcaSlicer/wiki/localization_glossary). | Product and pattern names check out. “Orca” is an understandable spoken abbreviation for OrcaSlicer. |
| Aligned rectilinear keeps successive infill directions parallel. | OBSERVED FACT; [Orca glossary](https://github.com/OrcaSlicer/OrcaSlicer/wiki/localization_glossary). | Correct for the selected infill pattern. Do not represent the entire shell as automatically parallel. |
| An angle control can align the lines; checking preview is appropriate. | OBSERVED FACT; [Bambu source code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), [Prusa Fill angle documentation](https://help.prusa3d.com/article/infill_42), [Orca direction documentation](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_infill/afde6131dcf91166d0f81b2fe391b1195553e00d). | “Infill direction” matches Bambu's label. Prusa calls it “Fill angle.” A stylized slider is fine; do not pass it off as an exact screenshot of all three interfaces. |
| Lengthwise strands are a sensible choice for a flat strap or bar pulled end to end. | INTERPRETATION; supported by the [original ABS tensile study](https://www.mdpi.com/2673-4591/150/1/82). | The study found its highest mean tensile strength with aligned strands parallel to the pull. It used 100% infill and does not quantify the benefit for this sparse test block. The strap visual correctly depicts in-plane axial tension. |
| Selecting the sparse pattern does not automatically align walls and solid layers. | OBSERVED FACT; [Bambu configuration source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), [Orca shell documentation](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_top_bottom_shells). | “INFILL ONLY” is sound shorthand for the sparse-pattern change. Separate surface/solid patterns exist; an angle control may affect other fill categories depending on slicer. |
| The full video explains the main patterns and their uses. | OBSERVED FACT; supplied companion.md, chapters 2–6 and 8. | It covers lines, grid, aligned rectilinear, triangles, honeycomb, cubic variants, gyroid, concentric, and lightning, with mentions of newer patterns and a selection guide. “Every main pattern” is reasonable editorial shorthand here, not an exhaustive catalogue promise. |

**Companion consistency:** The flat-strap example and aligned-lines advice match chapters 1, 2, and 8. No competing twenty-minute figure appears in the companion. Its layer-bond warning is consistent in intent with the corrected Short. “FULL VIDEO ON THE CHANNEL” is consistent with the user's statement that it is published; the channel and uploaded video were not independently searched. Like/share/subscribe contains no factual claim requiring verification.

**Visual and unit coverage:** All proposed visuals are addressed above or in the findings. The gyroid/cubic images and “real” slice provenance remain unverified without the assets. No temperature occurs in the reviewed narration or visual labels, so Fahrenheit-first formatting requires no correction. There are no conflicting distance, mass, or load units.

**Evidence limits:** Bambu's wiki page could not be retrieved, so its manufacturer source code was used instead. Current source/documentation is evidence of available functionality, not proof of the version used for the missing slices. No forum, personal blog, or issue-report claim is used as decisive evidence. Orca's unqualified strength rankings are not treated as controlled experimental results.

## 4. Calculations rechecked

- **CALCULATION: alternating directions.** Let the first family be at angle θ from a fixed axis. The next is θ + 90 degrees. Straight-line orientation repeats modulo 180 degrees, so (θ + 180 degrees) mod 180 degrees = θ. The turn is 90 degrees, not proof of a 90-degree angle to the load.
- **CALCULATION: the “half” case.** For 20 alternating infill layers, with one family parallel to the pull, 20 ÷ 2 = 10 run across it; 10 ÷ 20 × 100 = 50%. For 21 layers starting parallel, 10 ÷ 21 × 100 ≈ 47.6% run across it. These are illustrative counts, not measurements of the missing block. Equal layer counts imply equal material only with equal infill amounts per layer.
- **CALCULATION: oblique counterexample.** With the pull at 0 degrees and line families at 45 and 135 degrees, their separation is 135 − 45 = 90 degrees. Their acute angles to the pull are 45 degrees and 180 − 135 = 45 degrees. Neither family is perpendicular to the pull. This is geometry, not a strength model.
- **CALCULATION: time.** 20 minutes × 60 seconds/minute = 1,200 seconds. If both estimates were exactly 20 minutes, their difference would be 20 − 20 = 0 minutes. “About twenty minutes” supplies insufficient precision to establish that difference; no underlying estimates were supplied.

No other numerical calculation appears in the narration or proposed on-screen graphics. No strength percentage, doubled capacity, or actual print-time equality can be calculated from the stated information. Setup length metadata was excluded as requested.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE — claimed OBSERVED FACT:** The narrator's test-block result and the provenance of the “real” rectilinear, aligned, gyroid, and cubic slices. Original project files and slice outputs could verify the toolpaths and estimates without a physical print. None were supplied at the referenced location.
- **UNVERIFIABLE — HYPOTHESIS:** The amount by which aligned infill improves this strap or bar. A preview shows paths, not strength. A meaningful comparison needs repeated specimens, controlled geometry/material/settings, comparable density or measured mass, and the same end-to-end loading method. Inspect failure location and account for the walls and solid skins.
- **UNVERIFIABLE — HYPOTHESIS:** Whether this particular pattern switch improves, worsens, or leaves unchanged the block's build-direction tensile capacity. Test specimens loaded normal to the layers are needed. A peeling animation or peel test does not establish uniform tensile strength.
- **UNVERIFIABLE — claimed OBSERVED FACT:** Actual twenty-minute printing and equal completed-print durations. Slicer estimates cannot establish either; timed physical prints would be needed.
- **UNVERIFIABLE — HYPOTHESIS:** A safety advantage for gyroid or cubic in the intended application. That requires a defined part, material, load case, and suitable validation. Pattern screenshots alone cannot demonstrate it.
