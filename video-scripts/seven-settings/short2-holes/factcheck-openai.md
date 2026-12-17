# Fact-check: X-Y Hole Compensation Short

## 1. Overall verdict

The setting name, menu location, zero default and 0.05 mm to approximately 0.10 mm diameter example check out. Correct the claim that only upright holes can change, soften the guaranteed connection between mesh error, shrinkage and a tight fit, and restore the graphic's missing units. The Short accurately points to one of seven numbered settings in companion.md, but repeats that video's overly restrictive orientation claim.

Reviewed on December 3, 2026. Scope: every factual assertion in the Short's narration and every proposed visual, excluding setup headers. Companion review is limited to coverage and consistency; its other claims were not fact-checked, and the published video was not searched for. Primary evidence below is documentation and Bambu Lab source code/configuration, read from the current `master` branch; that is not a test of the production team's installed version. The Bambu wiki compensation page could not be retrieved, so it is not used as verified evidence. No forum/issue report is needed to establish these findings.

## 2. Findings, ordered by severity

### 1. Orientation is not the actual eligibility rule

**Grade: MUST FIX. Label: INTERPRETATION, grounded in OBSERVED FACT from source code.**

**Script:** THE CATCH, line 23: “It only changes holes that point straight up as the part sits on the plate. A hole lying on its side stays the same.” Visual, line 24: “Upright hole grows; sideways hole: NO CHANGE.” Also qualifies “each hole” in THE SETTING.

**Why:** The implementation applies offsets to interior hole polygons in individual horizontal slices. It does not test whether a hole's axis points straight up. An angled bore can leave closed interior openings in those slices and receive compensation. A simple horizontal through-hole opening to the outside does not leave those interior loops. “NO CHANGE” is defensible for that specific geometry, not every sideways cavity. Straight up means perpendicular to the plate; sideways means parallel to it.

**Replacement narration:** “It changes enclosed openings in each horizontal layer. Upright holes qualify, and angled ones can too. A sideways through-hole usually doesn't.”

**Replacement visual:** Show the upright bore and a simple horizontal through-bore in a solid block, with their horizontal slice cross-sections. Label them “CLOSED OPENING: CHANGES” and “OPEN TO OUTSIDE: NO HOLE OFFSET.”

**Companion consistency:** Chapter 5 repeats the same restriction and “no change” visual. Agreement between the scripts does not validate it. The corrected Short would clarify that published simplification; no companion edit is requested here.

**Source:** Bambu Lab, `PrintObjectSlice.cpp`, source code: the layer loop around lines 2187–2231 and `_shrink_contour_holes` around lines 2314–2344, which iterates `ex_poly.holes` and offsets them. [Inspected source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintObjectSlice.cpp).

### 2. Possible contributors are presented as a guaranteed failed fit

**Grade: SHOULD FIX. Label: INTERPRETATION, supported by documentation and geometry.**

**Script:** WHY HOLES COME OUT SMALL, line 13: “A round hole is made of lots of short straight edges, and they sit just inside the real circle. Add a little shrinking as the filament cools, and the hole ends up tight.”

**Why:** STL's faceted representation is correct, and the inscribed-polygon diagram correctly illustrates a conventional circular-hole mesh. But the error depends on mesh resolution, and cooling shrinkage does not establish that a bolt must become stuck. Fit also depends on the starting clearance. Stratasys documents that tighter chordal tolerance reduces tessellation error; Prusa documents cooling shrinkage for ABS. Neither establishes the cause or amount of undersizing in the unspecified print. Preserve the mechanisms without promising that outcome.

**Replacement narration for the paragraph:** “An STL file can't store a perfect circle. It uses straight edges, which can cut inside the intended circle. A finer mesh reduces that error. Shrinking as the filament cools can also make a hole tighter.”

**Visual:** Keep the inscribed polygon and “Not to scale.” Put the vertices on the intended circle and highlight the gaps between its arc and the straight edges. Do not depict the exaggerated gap as a measured print error.

**Sources:** [Library of Congress, STL format description](https://www.loc.gov/preservation/digital/formats/fdd/fdd000504.shtml), documentation of triangular facets; [Stratasys Direct, STL preparation, Deviation Control](https://www.stratasys.com/en/stratasysdirect/resources/articles/how-to-prepare-stl-files/), manufacturer documentation of chord height and mesh accuracy; [Prusa, ABS, Shrinkage](https://help.prusa3d.com/article/abs_2058), manufacturer documentation of cooling shrinkage and test prints. These support possible mechanisms, not a diagnosis of the pictured example.

### 3. The adjustment graphic omits units

**Grade: SHOULD FIX. Label: OBSERVED FACT, from script comparison and source code.**

**Script:** THE SETTING, line 19: “SETTING +0.05 · HOLE ABOUT +0.1 WIDER.” Narration, line 18: “So zero point zero five makes a round hole about zero point one millimeters wider.”

**Why:** The setting uses millimeters. Both graphic values lack units, and the first spoken value has no explicit unit. The arithmetic is correct; make clear that the second number is the change in diameter. Companion chapter 5 already includes millimeters in its corresponding graphic.

**Replacement narration:** “So zero point zero five millimeters makes a round hole about zero point one millimeters wider.”

**Replacement graphic:** “SETTING +0.05 mm · DIAMETER ABOUT +0.10 mm”. Keep it attached to the slice preview so it describes the intended geometry, not a measured printed result.

**Source:** Bambu Lab, `PrintConfig.cpp`, source code, `xy_hole_compensation` definition around lines 6937–6945, including its millimeter unit. [Inspected source](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). The factor of two is independently derived in section 4.

## 3. Claims that check out

| Claim or visual | Label and evidence type | Result and source |
|---|---|---|
| HOOK: Bambu Studio has a setting for adjusting a hole that fits poorly. Bolt-stuck illustration and red X. | OBSERVED FACT; source code/tool-tip documentation. | The setting is expressly for small assembly-size corrections. The image is explicitly an illustration, not experimental evidence. [PrintConfig.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). |
| “An STL file can't store a perfect circle.” | OBSERVED FACT; format documentation. | STL represents surfaces with planar triangular facets rather than exact analytic curves. [Library of Congress](https://www.loc.gov/preservation/digital/formats/fdd/fdd000504.shtml). |
| Inscribed-polygon graphic, labelled “Not to scale.” | CALCULATION; elementary geometry applied to documented tessellation. | Valid for vertices placed on the intended circle. Edge interiors lie inside it; see section 4. [Stratasys documentation](https://www.stratasys.com/en/stratasysdirect/resources/articles/how-to-prepare-stl-files/). |
| “X-Y hole compensation”; Advanced; Quality > Precision; panel graphic. | OBSERVED FACT; source code. | Name and Advanced visibility appear in the configuration definition. The GUI places the field in Precision on Quality. [PrintConfig.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), [Tab.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/Tab.cpp), `TabPrint::build`. |
| “It's zero by default.” | OBSERVED FACT; source code and system configuration. | Both the code default and BBL's common system process profile specify zero. This verifies the base default, not a user's saved override. [Common system profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json), [configuration definition](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). |
| A positive adjustment enlarges an eligible hole; the preview shows it growing. | OBSERVED FACT; source code. | Positive values enlarge holes in XY. Scope is corrected in finding 1. The proposed direction of change is right. [PrintConfig.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp). |
| 0.05 mm adjustment produces about 0.10 mm more round-hole width. | CALCULATION. | Correct intended diameter change, not guaranteed printed accuracy. Arithmetic below. |
| “Print a small test with your bolt, then adjust.” | INTERPRETATION; practical test recommendation supported by manufacturer documentation. | A bolt trial checks that particular fit. It does not measure a precise diameter change. Manufacturer guidance also recommends comparing a test print with its model. [Prusa shrinkage guidance](https://help.prusa3d.com/article/abs_2058). |
| “That's one of seven settings in the full video”; full-video end card. | OBSERVED FACT; supplied local document. | [companion.md](companion.md), chapter 5, covers the same setting, menu, default, 0.05/0.10 mm example and bolt/pin test. Its seven numbered chapters are seam position, ironing, top shell layers, wall generator, hole compensation, fuzzy skin and print sequence. The additional elephant-foot segment is a separate bonus. Publication status is supplied by the user. |

**INTERPRETATION, script inspection:** No temperature values occur, so Fahrenheit-first formatting requires no changes. No numerical angle is specified; finding 1 makes the plate reference explicit. No actionable safety problem appears in this Short. “Like, share and subscribe” is a request, not a factual assertion. No additional topic is essential to this Short once the eligibility rule and fit explanation are corrected.

## 4. Calculations rechecked

**CALCULATION: compensation versus diameter.** For a circular opening with initial radius `r` and outward boundary offset `c`:

`D_before = 2r`

`D_after = 2(r + c)`

`ΔD = 2(r + c) − 2r = 2c`

Substitute the script's number: `2 × 0.05 mm = 0.10 mm`. Equivalently, opposite boundaries move `0.05 mm + 0.05 mm = 0.10 mm` farther apart. Reverse check: `0.10 mm ÷ 2 = 0.05 mm`. Both scripts agree. The offset behavior is supported by the [Bambu configuration definition](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); the arithmetic was independently recalculated, including a numerical shell check. It describes the intended circular geometry; printing still requires validation.

**CALCULATION: inscribed-polygon explanation.** For a regular `n`-sided polygon whose vertices lie on a circle of radius `r`, half the central angle is `π/n`. The center-to-edge distance is `a = r cos(π/n)`, so the maximum radial gap at an edge midpoint is `r − a = r[1 − cos(π/n)]`. This is positive for finite `n` and decreases as `n` increases. It validates the conceptual diagram, but the script supplies neither radius nor facet count, so no actual mesh error can be calculated. This is a geometric derivation, not a printer measurement; [Stratasys's chord-height explanation](https://www.stratasys.com/en/stratasysdirect/resources/articles/how-to-prepare-stl-files/) documents the corresponding mesh-deviation concept.

**OBSERVED FACT, local document count:** The companion has numbered settings 1 through 7, including hole compensation at number 5. No other numerical calculations or temperature conversions occur in the Short.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE physical result; INTERPRETATION:** Whether the pictured bolt actually fits after a +0.05 mm adjustment. A labelled illustration and a slice preview cannot establish physical fit. Print the chosen part and try the actual bolt.
- **UNVERIFIABLE physical measurement; INTERPRETATION:** Whether the printed diameter increases by approximately 0.10 mm. A bolt trial answers fit/no fit, not the size change. Compare baseline and compensated prints with suitable dimensional measurements, keeping other settings and material constant.
- **UNVERIFIABLE cause; HYPOTHESIS:** Mesh approximation and cooling shrinkage may contribute to a particular tight hole. The supplied scripts contain no mesh, measurements or controlled tests that establish their individual contributions.
- **UNVERIFIABLE production visual; INTERPRETATION:** No screenshots, model or sliced output were supplied. Source inspection supports the intended behavior, but the actual preview and its “NO CHANGE” comparison need checks in the production version using the exact demonstration geometry. A real slicer comparison can establish toolpath differences; physical prints are needed for fit claims.

No slicer, printer or physical experiment was run for this review. Only the scripts, web evidence, source code and arithmetic were checked.

**Finding count: 1 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL.**
