# Fact-check: Why Your Holes Print Too Small (Short)

## 1. Overall verdict

The Short's practical advice is sound, but its explanation that cooling filament has nowhere to go except into the hole needs correction. The beginner-prevalence claim is unsupported, and the final successful fit needs a testing-and-adjustment step rather than a guarantee. The full-video reference matches companion.md, and the 0.2 mm per-side clearance is internally consistent, provided the graphics distinguish design dimensions from measured results.

Scope: reviewed every narration sentence and the visual directions in script.md, excluding the setup header. Compared companion.md only for coverage and consistency; did not independently fact-check it or search for the published video. Web sources were checked on December 19, 2026. No slicer, printer, or physical experiment was run.

## 2. Findings ordered by severity

### 1. Cooling does not force all movement into the hole

**Quote:** “As each line of filament cools, it shrinks a little and pulls inward, and around a hole the only place it can go is into the hole.” Visual: “cooling lines pulling inward.”

**Grade: MUST FIX. Label: INTERPRETATION, based on documentation.**

**Why:** Cooling shrinkage can reduce a hole's diameter, but “the only place it can go” gives a false physical explanation. Contraction changes dimensions of the surrounding material too; it is not material being forced into an available void. OpenStax explains unconstrained thermal size changes using a plate with a hole. That idealized example establishes the geometry, not the behavior of every constrained printed bead. Slic3r's documentation separately identifies cooling shrinkage and deposition around curves as contributors to undersized holes.

**Replacement narration:** “Cooling plastic shrinks, which can make holes smaller. The way plastic is laid down around a curve can also reduce the opening.”

**Replacement visual:** Show a simplified ring contracting, with both its inner and outer boundaries changing. Label it “COOLING SHRINKAGE.” Show deposition separately if illustrating the second sentence. Avoid implying the surrounding material stays fixed while plastic can move only into the hole.

**Sources:** [Slic3r Manual, Dimension Errors, “Plastic shrinkage” and “More material is deposited in the inside”](https://manual.slic3r.org/troubleshooting/dimension-errors) (official project documentation); [OpenStax, University Physics Volume 2, section 1.3](https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion) (textbook documentation, not a printing study).

**Companion check:** The same explanation appears in “WHY HOLES PRINT SMALL (5:50).” That is shared wording, not independent corroboration. This finding concerns the Short; companion.md was not edited.

### 2. Printing a test piece does not itself guarantee a sliding fit

**Quote:** “So before you print the whole part, print a small test piece of just the part that has to fit, in the same filament and the same way up. Then the peg slides right in.” Visual: “Test piece. End on the peg sliding into the hole.”

**Grade: SHOULD FIX. Label: INTERPRETATION, based on documentation.**

**Why:** The test-piece advice is useful, but the sequence skips checking the fit and adjusting the design. OrcaSlicer explicitly recommends measuring, adjusting, and repeating its tolerance test. A successful coupon establishes fit for that sample, not a guaranteed result for every full part. Keeping the print settings consistent also matters. These limits follow from the documented dependence on settings and geometry.

**Replacement narration:** “First, print just the section that needs to fit, using the same filament, settings and orientation. Test the fit and adjust until the peg slides in.”

**Replacement visual:** Show the peg being tried in the coupon, a brief adjustment or selection of a successful size, then the sliding fit. A schematic can illustrate this process; it cannot serve as experimental proof.

**Sources:** [OrcaSlicer, Filament Tolerance Calibration](https://github.com/orcaslicer/orcaslicer/wiki/tolerance_calib) (official project wiki documentation, not an issue report); [Prusa, Modeling with 3D printing in mind, “Tolerances” and “Iterations of your design”](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) (manufacturer documentation).

**Companion check:** The full video says a fit test tells you the clearance needed and later says the first design may need a second try. The Short's instant-success ending loses that qualification.

### 3. “Almost every beginner” is an unsupported prevalence claim

**Quote:** “Almost every beginner runs into this.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Status: UNVERIFIABLE as stated.**

**Why:** The sources establish an acknowledged printing problem, not the proportion of beginners who experience it. No representative beginner survey supporting “almost every” was located. Failure to find one does not prove the claim false, but the near-universal wording exceeds the evidence.

**Replacement narration:** “It's a common problem with printed parts.”

**Source:** [Slic3r Manual, Dimension Errors, “Horizontal dimensions”](https://manual.slic3r.org/troubleshooting/dimension-errors) (official documentation supporting the problem's commonness, not a prevalence study).

**Companion check:** The full video repeats the prevalence claim at 5:50. Repetition does not verify it.

### 4. Make the graphic distinguish nominal diameters from actual measurements

**Quote:** Visual: “label 5 MM / 5 MM” and “Gap label 0.2 MM EACH SIDE.”

**Grade: OPTIONAL. Label: CALCULATION, with INTERPRETATION of the visual ambiguity.**

**Why:** Both labels agree with the narration. However, the initial 5 mm dimensions are design targets, not demonstrated measurements. The later clearance implies a 5.4 mm modeled hole if the modeled peg stays 5 mm. Explicit labels would prevent viewers from adding only 0.2 mm to the hole's diameter or reading the starting labels as measured results.

**Replacement on-screen wording:** “DESIGNED: PEG Ø5 mm / HOLE Ø5 mm.” Then: “TRY: PEG Ø5 mm / HOLE Ø5.4 mm” and “0.2 mm GAP EACH SIDE.” Use arrows spanning each radial gap; retain the existing narration.

**Source:** [Oakland University SECS, 3D Printing/FDM Guidelines, “General clearance guidelines”](https://www.secs.oakland.edu/~latcha/me492/3Dprinting.html) (university laboratory documentation explicitly distinguishing radial and diametral clearance). Arithmetic is shown below.

## 3. Claims that check out

| Script claim or visual | Label and assessment | Evidence |
|---|---|---|
| A modeled 5 mm hole and 5 mm peg may fail to fit. | **OBSERVED FACT:** Supported as an illustrative scenario, not a measured example. Nominally equal dimensions provide no designed clearance. | [Prusa, “Tolerances”](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation. |
| There are several causes of undersized holes; cooling shrinkage is one. | **OBSERVED FACT:** Supported. The compulsory direction of movement is the error in finding 1. | [Slic3r, Dimension Errors](https://manual.slic3r.org/troubleshooting/dimension-errors), project documentation. |
| An STL circle is represented by straight edges and can have a smaller opening. | **OBSERVED FACT:** STL planar sections are polygonal. **CALCULATION:** Chords joining points on the intended circle reduce the inscribed opening. For the graphic, show an inscribed polygon in a section perpendicular to the hole axis. | [Slic3r, “Curves are approximated by polygons”](https://manual.slic3r.org/troubleshooting/dimension-errors), project documentation; arithmetic below. |
| “A touch smaller” from faceting. | **INTERPRETATION:** Reasonable qualitative wording for a sufficiently fine mesh. The amount depends on resolution and is not a fixed STL error. Avoid depicting a large universal loss. | [Autodesk, Convert a solid body to a mesh body](https://help.autodesk.com/cloudhelp/ENU/Fusion-Mesh/files/MESH-TESSELLATE.htm), manufacturer documentation describing adjustable surface deviation. |
| Leave a gap; make the hole bigger than the peg. | **OBSERVED FACT:** Supported for the intended sliding fit. | [Prusa, “Tolerances”](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation. |
| About 0.2 mm each side is a starting point; printers differ. | **INTERPRETATION:** A defensible trial value, not a guaranteed sliding clearance. Oakland lists 0.2 mm radial clearance for easy assembly, while recommending more for moving parts. **OBSERVED FACT:** Printer/filament combinations vary. | [Oakland, clearance guidelines](https://www.secs.oakland.edu/~latcha/me492/3Dprinting.html), laboratory documentation with its own equipment context; [OrcaSlicer, tolerance calibration](https://github.com/orcaslicer/orcaslicer/wiki/tolerance_calib), project documentation. |
| Print only the fitting section, with the same filament and orientation. | **INTERPRETATION:** Sensible test design, with the limits in finding 2. **OBSERVED FACT:** Printing a selected portion is supported by slicer tools. | [Prusa, Cut tool](https://help.prusa3d.com/article/cut-tool_1779), and [modeling guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), manufacturer documentation. |
| “The full first-week guide is on the channel.” | **OBSERVED FACT, local document comparison:** companion.md is a first-week guide. Its 4:40 and 5:50 sections cover test pieces, hole sizing and the same 0.2 mm per-side gap. No numeric or naming contradiction was found. Channel availability is accepted from the user's publication statement, not independently checked. | companion.md, supplied primary document; no web lookup of the video. |

**INTERPRETATION, scope checks:** No concrete unsafe instruction appears in this Short. It contains no temperatures, so Fahrenheit-first ordering is not applicable, and no stated angles need reference-frame reconciliation. No slicer menu names, product names, dates or people require correction. The deposition mechanism is a useful confirmed omission addressed within finding 1; a Short need not enumerate every possible printing fault. No finding relies on a forum, blog or issue report.

## 4. Calculations rechecked

**CALCULATION: Nominal starting clearance.**

Hole diameter minus peg diameter = 5.0 − 5.0 = **0 mm**. Radial gap = 0 ÷ 2 = **0 mm**. This does not establish either object's printed dimensions.

**CALCULATION: The proposed per-side gap.**

Total diametral clearance = 2 × 0.2 = **0.4 mm**.

Modeled hole diameter = 5.0 + 0.4 = **5.4 mm**.

Check: (5.4 − 5.0) ÷ 2 = **0.2 mm per side**. A 5.2 mm hole instead gives (5.2 − 5.0) ÷ 2 = **0.1 mm per side**. These are design clearances, not predictions of actual printed gaps.

**CALCULATION: Independent check of the faceting explanation.**

Assume a regular, even-sided polygon whose vertices lie on the intended 5 mm circle. This is an illustrative geometry, not an inspected STL. With radius R = 2.5 mm and n sides, the center-to-side distance is R × cos(π/n). The largest centered circular peg that fits the ideal polygon has diameter d = 5 × cos(π/n). Here π/n is half the central angle between adjacent vertices, in radians.

| Assumed sides | Arithmetic for available diameter | Diameter shortfall |
|---|---|---|
| 12 | 5 × cos(π/12) = 4.829629 mm | 5 − 4.829629 = **0.170371 mm** |
| 32 | 5 × cos(π/32) = 4.975924 mm | 5 − 4.975924 = **0.024076 mm** |
| 64 | 5 × cos(π/64) = 4.993977 mm | 5 − 4.993977 = **0.006023 mm** |

The arithmetic was independently evaluated with PowerShell. It supports the direction of the chord error and shows why its size depends on mesh resolution. It does not establish that faceting caused the illustrated peg to stick. No shrinkage percentage, actual mesh resolution, temperature conversion, or further numerical calculation is supplied in the Short.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE from the script:** The particular 5 mm peg fails because the hole printed undersized. Measure both parts; an oversized peg or a combination of errors can also prevent assembly. A failed insertion alone does not identify which dimension is wrong.
- **HYPOTHESIS — UNVERIFIABLE without controlled measurements:** How much of an observed mismatch comes from cooling, mesh approximation, or deposition. A fit coupon tests the combined result; it does not isolate those mechanisms. Mesh error also requires inspecting the actual CAD/export geometry, which was not supplied.
- **HYPOTHESIS — UNVERIFIABLE without printing and fitting:** Whether a nominal 0.2 mm radial gap works for the chosen printer, filament, settings and geometry. Test the actual mating parts and record any adjustments. See [OrcaSlicer's iterative calibration procedure](https://github.com/orcaslicer/orcaslicer/wiki/tolerance_calib) (project documentation).
- **INTERPRETATION:** A successful small coupon is useful evidence, but transfer to the full part still needs confirmation. Changing the surrounding geometry can change the result; this limitation follows from [Prusa's documented geometry and settings dependencies](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). Keep the relevant fit geometry and print conditions representative.
- **OBSERVED FACT, supplied-material limit:** Only visual directions were provided. The final animation's arrows, polygon placement, dimension labels and insertion sequence cannot be inspected yet. An animated successful insertion is illustrative, not a physical test result.

Finding totals: **1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
