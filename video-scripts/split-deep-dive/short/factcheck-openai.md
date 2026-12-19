# Fact-check: No Color Changer? Split It by Color

## 1. Overall verdict

The Short's central workflow and Layerling setting names are supported by official documentation and source code. Correct the blanket claim of no filament swaps or purge waste, and show how the disconnected dots become printable objects. The full-video promise matches `companion.md`, with no substantive contradiction between the supplied scripts; the particular die's printing and fit remain unverified.

Reviewed 19 December 2026. Setup headers were excluded. `companion.md` was used only for coverage and consistency, not independently fact-checked or searched online. Layerling source was inspected at the companion's stated revision, `a1f458818`; current documentation was also checked. No slicer, printer, CAD operation, or physical experiment was run. Findings: **1 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL**.

## 2. Findings, ordered by severity

### 1. Separate prints avoid changes during printing, not all purging

**Quoted line:** “Each prints on its own, so there are no filament swaps and no purge waste.”

**Visual:** “NO PURGE WASTE.”

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence: manufacturer documentation.**

Prusa's loading instructions explicitly describe material being purged through the nozzle. Its purging documentation explains that newly loaded filament pushes out the previous material. Printing the red body and white dots as separate jobs avoids repeated changes within those jobs, but using one printer still involves changing the loaded color between jobs. The workflow therefore cannot promise zero purge waste. The companion repeats the same wording, so agreement with it does not independently validate this claim.

**Replacement narration:** “Each color prints separately, so there's no switching during a print. Changing spools between jobs can still need a purge.”

**Replacement visual:** “NO MID-PRINT COLOR CHANGES.”

**Sources:**

- [Prusa upgrade instructions, “Loading a filament,” printed page 109](https://help.prusa3d.com/wp-content/uploads/generated/original-prusa-mk4-mk3-9-to-mk4s-mk3-9s-upgrade_2186_en_2025-10-21.pdf#page=109)
- [Prusa: Purging volumes](https://help.prusa3d.com/article/purging-volumes-mmu_125097)

### 2. One color object still contains loose dots that need print placement

**Quoted section:** “Click Split by colour, and all the white comes out as one part, sitting in matching pockets in the die. Print the die in one color and the dots in the other.”

**Visual:** “white part lifts out.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence: Layerling source code and official documentation; slicer manufacturer documentation.**

The code creates one object per color while retaining the geometry's world positions. “One part” is valid as an editor object, but does not mean the dots on different faces are physically connected. The Short skips the layout step between this object and a printable set of dots. Some remain above the bed if kept in their assembled positions. Layerling documents Separate Parts; PrusaSlicer likewise distinguishes splitting into independent objects from retaining parts in their original positions.

The companion explicitly describes “one new part, made of separate dots,” and its preparation notes mention separating them for layout. This is an omission in the Short, not a contradiction. An exploded CAD view is useful, but cannot demonstrate physical extraction or printability.

**Replacement narration:** “Click Split by colour. The white dots become one object in matching pockets. Use Separate Parts, then lay each dot flat. Print the die and dots separately, one color at a time.”

**Replacement visual:** Keep the exploded view, then show Separate Parts and the loose dots arranged on the bed. Use “ONE COLOR OBJECT · SEPARATE DOTS.”

**Sources:**

- [Layerling: colorSplitShapes.ts, object creation at revision a1f458818](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplitShapes.ts#L75)
- [Layerling guide: Separating parts](https://layerling.com/guide/solids-and-holes.html#separating-parts)
- [PrusaSlicer: Split to objects/parts](https://help.prusa3d.com/article/split-to-objects-parts_1751)

### 3. Make “exact size” explicitly about the digital clearance

**Quoted line:** “The pockets are the exact size, so test one dot first, sand it if it's tight, then glue them in.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence: Layerling source code and printer manufacturer documentation.**

The generated inlays are subtracted from the body without an added clearance allowance. Thus the sentence is defensible about the digital geometry, especially because it already advises a test. A small clarification would prevent “exact” being heard as guaranteed printed accuracy. Prusa documents that fit depends on orientation, geometry, calibration, settings, and material. Testing must include the matching pocket; a loose dot alone cannot establish a fit. One successful pair does not establish that pockets printed in other orientations will fit identically.

**Replacement narration:** “The pockets have no extra clearance, so test a dot in its matching pocket. Sand it if it's tight, then glue.”

**Visual:** Keep “TEST ONE DOT,” and show an actual dry fit into its pocket if making a physical-fit claim.

**Sources:**

- [Layerling: colorSplit.ts, subtraction of the inlays from the body](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L319)
- [Prusa: Modeling with 3D printing in mind, tolerances and assembly](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135)

## 3. Claims that check out

| Script claim or visual | Label and assessment | Evidence and source |
|---|---|---|
| A printer without a color changer can produce the two-color die by printing and assembling pieces; “NO AMS NEEDED.” | **OBSERVED FACT:** supported as a workflow. This is not proof that this particular die has been printed. | Official [Layerling splitting documentation](https://layerling.com/guide/solids-and-holes.html#splitting) explicitly describes printing color pieces separately and gluing them. |
| Paint and Circle can make white dots on one body. | **OBSERVED FACT:** Paint acts on a selected body; Circle paints a round patch with a chosen diameter. The narrator's actual painting session is unverified. | Official [Layerling painting documentation](https://layerling.com/guide/shapes.html#painting-in-several-colours). |
| Split → By colour; “Colours found: 2”; Depth 0; Split by colour. | **OBSERVED FACT:** names match the English source. The full field label is “Depth (0 = automatic)”; the count text continues “Each becomes a piece:”. Shortened overlays are accurate. | [English UI source](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/messages.en.ts#L7616). The actual count of two still requires footage of the supplied model. |
| The color with the most area stays as the main part; the other color is cut out. | **OBSERVED FACT:** supported for this two-color example. Area means surface area, not volume or number of dots. | [colorAreas and splitSolidByColors source](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L149). |
| Depth zero chooses a depth related to the painted area's size. | **OBSERVED FACT:** supported. The algorithm assigns depth per connected painted patch and limits it using nearby surfaces. Zero selects automatic behavior, not a zero-thickness inlay. | [Automatic-depth source](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L95). |
| White becomes one object with corresponding pockets. | **OBSERVED FACT:** supported at the software level, subject to the loose-dot distinction in finding 2. | [Color geometry source](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L319) and [object creation source](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplitShapes.ts#L75). |
| Test the fit, sand a tight piece, then glue. | **OBSERVED FACT:** supported general assembly advice. Use an adhesive appropriate to the actual filament. | Manufacturer [Prusa modeling and assembly guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). No particular filament or adhesive is specified here. |
| “The full video shows three more jobs for the Split tool.” | **OBSERVED FACT:** the supplied companion covers Split in two, Fit printer, and Stretch, plus By colour. | Local `companion.md`: corresponding named chapters and outro. This is direct observation of the supplied text, not web evidence. |
| “DIE: RED · DOTS: WHITE”; six-sided dot coverage; end card pointing to the full video. | **INTERPRETATION:** no internal conflict. Red specifies the otherwise unnamed body color; white and all-six-face coverage agree with the narration and companion. | Supplied scripts. Actual colors, face coverage, and the end-card destination must be checked in the finished video. |
| Title: “Free CAD.” | **OBSERVED FACT:** supported by the product's official description. | [Layerling official site](https://layerling.com/). |

“This die is the one I'd print first” is a personal preference, not an externally checkable factual claim. No temperatures or angle measurements appear in the Short, so there is no Fahrenheit/Celsius ordering or angle-reference correction. The Short does not claim a particular print time, strength, fairness as a gaming die, or support-free result.

Safety review found no specifically hazardous procedure in the wording. Light sanding and gluing are supported practices; adhesive-specific precautions cannot be assessed without a named product. If sanding footage is included, wet sanding is an optional way to reduce dust and PLA heating, supported by [Prusa's manufacturer blog](https://blog.prusa3d.com/cool-prints-from-our-office-t-rex-boxer-engine-3d-clocks_8492/). This is weaker practical evidence than formal safety documentation, and is not a requirement to lengthen the narration.

## 4. Calculations rechecked

- **CALCULATION: color count.** One red color + one white color = **2 colors**, consistent with “Colours found: 2,” provided the actual model contains no additional color regions.
- **CALCULATION: promised additional jobs.** Four companion modes − the one covered by the Short = **3 other jobs**. Those are Split in two, Fit printer, and Stretch.
- **OBSERVED FACT: Depth 0.** This is a software mode value, not an arithmetic claim or a physical depth of zero. The [source](https://github.com/henmedia/layerling/blob/a1f458818/apps/web/src/lib/colorSplit.ts#L144) uses half the square root of each patch's area, bounded from 0.8 to 60 mm, for its automatic depth limit. No numeric dot depth is asserted in the Short, and none can be calculated from it without patch dimensions.

There are no other calculations in the Short. Dimensions and calculations appearing only in the companion were not independently audited.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT about the evidence supplied: UNVERIFIABLE.** There is no model or footage here establishing that the actual input is one body, every intended dot is white, all six faces are painted, or the live panel finds exactly two colors. Documentation establishes capability, not that the narrated session happened.
- **HYPOTHESIS: UNVERIFIABLE for this model.** Every intended dot will emerge as usable geometry with a corresponding pocket. Inspect the generated objects and status messages, then use a section view to check the actual depth. The software can leave very fine paint with its surrounding body; see the [official splitting guide](https://layerling.com/guide/solids-and-holes.html#splitting).
- **HYPOTHESIS: UNVERIFIABLE for this print.** The arranged dots and die will slice and print successfully. Check disconnected shells, bed placement, small features, and pocket overhangs in the actual slicer. A CAD exploded view does not establish these properties. [Prusa's support documentation](https://help.prusa3d.com/article/support-material_1698) explains why unsupported geometry needs attention.
- **HYPOTHESIS: UNVERIFIABLE physically.** The dots will seat flush after minor sanding and remain attached with the chosen glue. Print a dot and its matching pocket using the intended materials and orientations, then dry-fit them. A digital section demonstrates geometry, not manufactured tolerance or bond strength.
- **HYPOTHESIS: UNVERIFIABLE quantitatively.** The amount of purge waste saved. That requires the actual printer, filament-loading procedure, slicing settings, and a defined comparison print. No waste measurement is supplied.

The proposed one-dot test is useful for that dot and pocket when printed representatively. It does not measure whole-die printability, all face orientations, total waste, or long-term adhesion.
