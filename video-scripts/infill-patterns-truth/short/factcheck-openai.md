# Fact-check: Which Infill Pattern Is Strongest?

## 1. Overall verdict

The Short's central advice is broadly supported: infill choice depends on loading, and the named patterns and slicer features are real. Correct the promise that the full video covers every pattern, make pull alignment explicit, and tighten the speed and bending claims. The proposed visuals mostly match the narration, but they cannot establish strength or safe working loads.

Scope: reviewed every narration section and visual instruction in script.md, excluding the setup header. Compared companion.md only for coverage and consistency, without independently fact-checking it or searching for the published video. Web sources checked on November 16, 2026. Findings: **1 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL**.

## 2. Findings ordered by severity

### 1. CLOSE: the full video does not cover every pattern

**Quote, line 37:** “The full video goes through every pattern and what I'd pick for that shelf bracket.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: supplied companion script, plus official documentation/source code establishing the available choices.**

The companion explains selected patterns and families. It does not explain, for example, Hilbert Curve, Archimedean Chords or Octagram Spiral, all listed in the slicer sources. Its shelf-bracket payoff is present in “9:15 PAYOFF: THE SHELF BRACKET,” so that part of the promise checks out. The closing graphic can stay, provided its thumbnails represent patterns actually discussed.

**Replacement:** “The full video goes through the main patterns and what I'd pick for that shelf bracket. It's on the channel.”

Sources: local companion.md, chapters 2–6 and the shelf-bracket payoff; [Prusa infill documentation](https://help.prusa3d.com/article/infill-patterns_177130); [Bambu Studio source, sparse infill choices](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp).

### 2. ONE PULL: alignment between layers is not alignment with the load

**Quote, line 22:** “PrusaSlicer, Bambu Studio and Orca have aligned rectilinear, which lines every layer up the same way.”

**Visual, line 23:** “Real aligned rectilinear layers, all parallel to a pull arrow.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: official documentation, source code and an original tensile study.**

The feature and its name are correct. However, choosing it preserves an infill direction; it does not determine where the finished part will be pulled. Bambu Studio separately defines “Infill direction,” and PrusaSlicer has “Fill angle.” The proposed visual assumes this necessary alignment has already been done. Also, this claim concerns sparse infill, not every perimeter, bridge or solid skin path.

**Replacement:** “PrusaSlicer, Bambu Studio and Orca have aligned rectilinear. Aim its parallel infill lines along the pull, then check the preview.”

**Visual adjustment:** Show the sparse infill rotating into alignment with the pull arrow. Caption: “AIM LINES ALONG THE PULL.” Keep the pull within the layer plane. Do not imply that this pattern can create continuous vertical strands through stacked layers.

Sources: [Bambu Studio source, infill_direction and sparse_infill_pattern](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); [Prusa Fill angle documentation](https://help.prusa3d.com/article/infill_42#fill-angle); [OrcaSlicer pattern documentation, Aligned Rectilinear](https://github.com/OrcaSlicer/OrcaSlicer_WIKI/blob/main/print_settings/strength/strength_settings_patterns.md#aligned-rectilinear); [Çakan, 2021, original study, publisher abstract](https://link.springer.com/article/10.1007/s12206-021-0708-8).

### 3. SQUEEZED: “a lot faster” needs a defined comparison

**Quote, line 12:** “Triangles and grid stack straight up, and they print a lot faster than honeycomb.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer and official project documentation.**

The speed ranking has support: Prusa describes grid and triangles as quick and honeycomb as potentially much slower. But that does not establish a large saving for these unspecified parts and profiles. Infill time and whole-part time are different comparisons; walls and other operations can dominate. The proposed stacked-layer visual supplies no timing evidence. The size of the saving here is **UNVERIFIABLE** without matched slices or timed prints.

**Replacement:** “Triangles and grid stack straight up. They can print faster than honeycomb. Compare your slicer's time estimates.”

**Visual adjustment:** Keep the columns. If adding time values, show estimates from the same model and printer profile, and label them “ESTIMATED.”

Sources: [Prusa infill documentation, Grid, Triangles and Honeycomb](https://help.prusa3d.com/article/infill-patterns_177130); [OrcaSlicer official pattern descriptions and timing comparisons](https://github.com/OrcaSlicer/OrcaSlicer_WIKI/blob/main/print_settings/strength/strength_settings_patterns.md).

### 4. THE CATCH: retain the practical priority, remove the absolute ranking

**Quote, line 32:** “If the part bends, like a shelf bracket, the walls and the way it sits on the plate matter more than the pattern. And no pattern stops a print splitting between its layers.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and an original bending study.**

“Walls first” is a defensible design priority. The unsupported extension is that walls and orientation necessarily matter more than pattern for any bending part. Buss and colleagues tested cubic and triangular PLA specimens in different orientations; pattern affected bending performance, and its ranking changed with orientation. That study did not establish a universal ranking against wall thickness.

The splitting warning is useful when understood as “no pattern guarantees protection.” It should not imply that infill cannot change failure load or reduce stress on weak interfaces. The study observed layer-adhesion failures while also finding differences between patterns. This correction preserves the companion's practical message without treating its wording as independent evidence.

**Replacement:** “One catch. If the part bends, like a shelf bracket, sort its walls and print orientation first. Infill still matters, but no pattern guarantees it won't split between layers.”

**Visual adjustment:** The bending bracket and “WALLS FIRST” card can stay. Show the arm restrained at its wall attachment and loaded away from that attachment.

Sources: [Prusa Layers and perimeters documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer); [Buss et al., 2026, original study, sections 3.3 and 4.3](https://www.mdpi.com/2504-4494/10/1/21).

### 5. SQUEEZED: a short crossing warning would be useful

**Section:** Grid and triangle recommendations and the stacked-layer visual, lines 12–13.

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

These patterns cross deposited paths within a layer. Material can accumulate at crossings, allowing nozzle contact or print failure. The companion discusses this; the Short omits it. This is a useful practical caveat, not a reason to reject these patterns categorically.

**Optional on-screen wording:** “Crossings can catch the nozzle.”

This can accompany the existing visual without lengthening narration. Use actual crossing geometry rather than depicting separate, disconnected solid pillars.

Source: [Prusa infill documentation, Grid and Triangles](https://help.prusa3d.com/article/infill-patterns_177130).

## 3. Claims that check out

“Checks out” means supported at the stated explanatory level, not independently reproduced on a printer. Recommendations below are interpretations, not certified performance rankings.

| Script claim or visual | Label and assessment | Evidence |
|---|---|---|
| HOOK: the useful choice depends on loading; “STRONGER AT WHAT?” | **INTERPRETATION:** sound framing. “Each one can win” is acceptable as shorthand for suitability in different jobs, not a demonstrated three-way ranking under specified conditions. | Original [compression study](https://www.mdpi.com/2073-4360/18/15/1845) distinguishes strength, stiffness and energy absorption; original [bending study](https://www.mdpi.com/2504-4494/10/1/21) finds orientation-dependent rankings. |
| SQUEEZED: upright grid/triangle structures are reasonable starting points for compression along the build direction. | **INTERPRETATION:** supported starting advice. Repeated patterns form vertical cellular walls; “columns” is a useful analogy. Keep the load arrow along the stack, not sideways. | [OrcaSlicer official geometry documentation](https://github.com/OrcaSlicer/OrcaSlicer_WIKI/blob/main/print_settings/strength/strength_settings_patterns.md); original [compression study](https://www.mdpi.com/2073-4360/18/15/1845). |
| LOADED FROM EVERYWHERE: gyroid/cubic vary through height and support loading in three directions. | **OBSERVED FACT** for geometry; **INTERPRETATION** for recommendation. Sound for ordinary layer-by-layer infill. Three orthogonal arrows illustrate directions, not proof of identical finished-part strength. | Manufacturer [UltiMaker infill documentation](https://support.ultimaker.com/articles/Knowledge/1667411002588); [Prusa pattern documentation](https://help.prusa3d.com/article/infill-patterns_177130). |
| ONE PULL: a deposited line carries tension best along its length. | **OBSERVED FACT:** the cited study found the highest tensile strength with rasters parallel to the pull. Suitable plain-language explanation in this tensile context. | Çakan's original [2021 tensile study, abstract inspected](https://link.springer.com/article/10.1007/s12206-021-0708-8). |
| ONE PULL: all three named slicers offer aligned rectilinear. | **OBSERVED FACT:** names and sparse-infill availability check out. “Orca” is understandable shorthand for OrcaSlicer. | [Prusa documentation](https://help.prusa3d.com/article/infill-patterns_177130), [Bambu source code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), [OrcaSlicer documentation](https://github.com/OrcaSlicer/OrcaSlicer_WIKI/blob/main/print_settings/strength/strength_settings_patterns.md). |
| SPECIALISTS: try concentric or gyroid for soft TPU. | **INTERPRETATION:** supported starting suggestions for flexible prints. The concentric outline-following visual is appropriate. | Manufacturer [UltiMaker documentation, Concentric and Gyroid](https://support.ultimaker.com/articles/Knowledge/1667411002588). |
| SPECIALISTS: lightning saves filament in decorative models; branches support the top. | **OBSERVED FACT:** supported purpose and geometry. Savings depend on the model; no specific amount is asserted. Show internal branches under the roof, not external support for the figurine. | Manufacturer [UltiMaker infill documentation](https://support.ultimaker.com/articles/Knowledge/1667411002588) and [Cura release documentation](https://support.ultimaker.com/articles/Knowledge/1667411344357). |
| CATCH: bracket bending, “WALLS FIRST,” and layer-bond vulnerability. | **INTERPRETATION:** sound practical lessons, subject to finding 4. | [Prusa documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer); original [bending study](https://www.mdpi.com/2504-4494/10/1/21). |
| CLOSE: the companion gives a shelf-bracket recommendation. | **OBSERVED FACT:** present in its payoff. The Short's pattern names and recommendations agree with the companion; no numerical contradiction was found. Published status is supplied by the user, not independently checked. | Local companion.md, “8:30 CHAPTER 8” and “9:15 PAYOFF.” No public URL was supplied or invented. |

Source limits: manufacturer guidance is documentation, not a controlled comparative study. The Orca geometry descriptions are used as documentation, not experimental tensile evidence. Bambu's wiki could not be fetched, so availability and setting names were verified in its source code instead. No forum or issue report is relied on. No slicer, printer or physical experiment was run.

## 4. Calculations rechecked

**CALCULATION:** There are no numerical calculations, loads, densities, dimensions, strength values or temperature conversions in the reviewed narration or visual captions. There is consequently no script arithmetic to reproduce. Setup length/style metadata was excluded as requested, and numbers appearing only in companion.md were not independently fact-checked.

**OBSERVED FACT:** No temperature appears, so the Fahrenheit-first, Celsius-second requirement is satisfied without changes. No numerical angle is given.

**INTERPRETATION:** The direction references are consistent if produced as written: compression along the build axis, tension along infill lines within the layer plane, and multidirectional arrows along three spatial axes. A load-relative angle of zero means parallel to the pull; it must not be presented as a universal zero-degree slicer setting.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT / UNVERIFIABLE from supplied assets:** The “real sliced” visuals were not supplied. Their authenticity, selected pattern, layer progression and arrow alignment require inspection of the actual previews or project. A preview can establish toolpath geometry; it cannot measure strength.
- **HYPOTHESIS / UNVERIFIABLE for these parts:** Grid or triangles will support the particular heavy planter safely. No geometry, material, print quality, load or service duration is supplied. A brief squeeze cannot establish long-term capacity. The same limitation applies to a strap or bracket; no load rating follows from a pattern name.
- **HYPOTHESIS / UNVERIFIABLE for this production:** The speed saving is large, the figurine uses much less total filament, or the phone case has the intended softness. Slicer estimates can compare predicted time/material; timed prints, material measurement and physical handling establish the actual outcomes.
- **INTERPRETATION:** No controlled comparison is specified. To attribute a strength difference to pattern, hold the specimen geometry, material, orientation, shell and printing conditions constant. Record actual mass as well as nominal infill percentage, and test repeated specimens with the same loading and failure criterion. Strength, stiffness and absorbed energy are different outcomes, as the [original compression study](https://www.mdpi.com/2073-4360/18/15/1845) illustrates.
- **INTERPRETATION, safety review:** The Short gives no destructive-test procedure, temperature instruction or numerical working-load claim. Its arrows and bending animation should remain explanatory illustrations. They must not be presented as certification that a printed support can safely carry a heavy planter or shelf load; the companion itself limits its bracket recommendation to a prototype for light loads.
