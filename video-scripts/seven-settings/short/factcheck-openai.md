# Fact-check: Ironing in Bambu Studio

## 1. Overall verdict

The Short's explanation of ironing and its link to the full video's six other settings are substantially sound. Correct the unqualified ten-percent default, distinguish small surface gaps from defective top layers, and specify that suitable flat tops are parallel to the build plate. The planned visuals generally match the narration, but their actual appearance, settings and time estimates cannot be verified from this script alone.

Reviewed on December 3, 2026. Scope: every factual assertion in the Short's narration and every visual direction; setup headers excluded. `companion.md` was checked only for coverage and consistency, without searching for or independently fact-checking the published video. Evidence below is manufacturer documentation or manufacturer source code/configuration unless identified as local script evidence; no finding relies on forums or issue reports. Bambu's ironing wiki could not be retrieved, so its contents are not treated as verified.

## 2. Findings ordered by severity

### 1. Ten percent is not the default for every Bambu preset

**Quote:** “Bambu Studio's default is ten percent flow.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: manufacturer source code and system-profile configuration.**

The common Bambu process profile sets `ironing_flow` to `10%`, but the shipped `0.20mm Standard @BBL H2C` profile explicitly overrides it to `15%`. That exception appears in version tag `v02.08.02.61`; the retrieved master profile also contains it. A common fallback is not a universal effective preset value. The Short does not identify a demonstrated preset that would narrow this claim.

**Replacement:** “The flow depends on your preset. Check yours first.”

**Visual:** Show the actual Ironing flow field and identify the printer and preset used. Don't insert a ten-percent label unless that is the displayed value.

**Companion consistency:** The companion repeats the ten-percent statement but also says defaults vary by printer and preset. This replacement respects that qualification; it does not require changing the published companion.

Sources: [Bambu common process profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json); [versioned H2C Standard profile](https://raw.githubusercontent.com/bambulab/BambuStudio/v02.08.02.61/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20H2C.json); [current H2C Standard profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20H2C.json).

### 2. “Can't fix” any gaps contradicts the stated mechanism

**Quote:** “And it can't fix a top that already has gaps, so sort your top layers first.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and internal comparison.**

Prusa documents that the extra extrusion fills small holes in the surface. The Short itself says it fills valleys. The intended warning about a defective top is useful, but “gaps” includes the minor defects ironing is meant to reduce. No cited evidence establishes a universal gap size that ironing can or cannot repair.

**Replacement:** “Don't rely on it to repair big holes or sagging. Get your top layers printing properly first.”

**Visual:** Show obvious holes or a sagging top, distinguishable from the fine grooves shown earlier.

**Companion consistency:** This preserves the companion's advice to address a bad top layer first while making the Short's distinction clearer.

Source: [Prusa ironing documentation, mechanism](https://help.prusa3d.com/article/ironing_177488).

### 3. Specify orientation, not just flatness

**Quotes:** “Top surfaces irons every flat area that faces up.” / “It only really smooths flat tops, not curves or the sides.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and source code.**

A tilted plane can be flat and face upward. The useful surfaces here are horizontal relative to the build plate. Bambu processes exposed top regions within horizontal layers; it does not follow a tilted face continuously. “Top surfaces” includes tops at different heights, whereas “Topmost surface” selects the object's final layer. The companion explicitly supplies the missing build-plate reference.

**Replacement for the mode sentence:** “Top surfaces irons exposed horizontal tops at different heights.”

**Replacement for the limitation sentence:** “It smooths tops parallel to the plate, not slopes, curves or sides.”

**Visual:** Retain the curved-top red X as a suitability symbol. Include a tilted flat face with an X and a horizontal face with a check mark. Do not depict the X as proof that no ironing toolpath can occur on small layer steps.

Sources: [Prusa manufacturer guide, suitable surface orientation](https://blog.prusa3d.com/make-top-surfaces-super-smooth-ironing-prusaslicer-2-3-beta_41506/); [Bambu ironing surface-selection implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Fill/Fill.cpp).

### 4. A brief clog caveat would complete the practical limitations

**Section:** THE CATCHES, omission.

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

Prusa documents heat creep and possible hotend clogs during large, slow ironing passes on some machines, especially with PLA. This is a conditional reliability concern, not evidence that every Bambu printer will clog. The companion already mentions it, so omitting it from a Short is not a contradiction or a release blocker.

**Optional wording:** “Long ironing passes can also cause clogs on some printers.”

**Visual:** Use this as a brief caption during THE CATCHES if narration length must stay unchanged.

Source: [Prusa manufacturer guide, downsides](https://blog.prusa3d.com/make-top-surfaces-super-smooth-ironing-prusaslicer-2-3-beta_41506/).

## 3. Claims that check out

| Claim or visual | Label and evidence | Result |
|---|---|---|
| Ironing can improve stripy flat tops; “IRONING” and “SMOOTH TOPS” labels | OBSERVED FACT; [manufacturer documentation](https://help.prusa3d.com/article/ironing_177488) | Supported as a capability, not a guarantee of the illustrated finish. |
| Flat tops consist of adjacent deposited lines; a hot nozzle returns with little filament to fill fine valleys | OBSERVED FACT; [manufacturer explanation](https://blog.prusa3d.com/prusaslicer-2-3-is-out-paint-on-supports-ironing-and-more_42475/) | Accurate for the conventional top infill being illustrated. |
| Ironing runs slowly and uses tightly spaced passes | OBSERVED FACT; [Bambu common configuration](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json) | The common profile uses 30 mm/s and 0.15 mm spacing, consistent with the qualitative narration. These are not universal settings. |
| Advanced mode, then Quality > Ironing; option names “Topmost surface” and “Top surfaces” | OBSERVED FACT; [Bambu setting definitions](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), [UI layout code](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/Tab.cpp) | Names, category and Advanced visibility check out. Highlighting two options does not imply they are the only available options. |
| Topmost surface means the highest top of each object | OBSERVED FACT; [Bambu implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Fill/Fill.cpp) | The code checks that the object layer has no upper layer. Lower terraces are excluded. |
| An additional pass adds time; growing time label says “Slicer estimate” | OBSERVED FACT; [manufacturer documentation](https://help.prusa3d.com/article/ironing_177488) | Supported when ironing paths are generated. “Whole top” is acceptable shorthand for the selected top region, with the configured edge inset. No numerical increase is promised. |
| Curves and side walls are unsuitable; sign, coaster and lid examples | INTERPRETATION; [manufacturer guide](https://blog.prusa3d.com/make-top-surfaces-super-smooth-ironing-prusaslicer-2-3-beta_41506/) | Appropriate examples when their target tops are parallel to the plate. The red X conveys limited usefulness, not a disabled setting. |
| Illustrated before/after, real slice preview and settings panel | INTERPRETATION; visual directions compared with narration | The planned demonstrations fit the claims. Keep “Illustration” visible across both before and after images. A slice shows toolpaths, not measured surface finish. |
| “I cover six more settings ... in the full video” and matching end card | OBSERVED FACT; supplied `companion.md`, chapters 1 and 3–7 | Confirmed: Seam position, Top shell layers, Wall generator, X-Y hole compensation, Fuzzy skin and Print sequence. No external search for the companion was performed. |

**INTERPRETATION, scope checks:** No conflicting Short-versus-companion numbers or setting names were found. The Short's weaker orientation wording is addressed above. The narration and visual directions contain no temperature values or numerical angles, so Fahrenheit-first ordering and angle-reference arithmetic do not arise. No unsafe handling, temperature change or safety bypass is instructed. “Like, share and subscribe” is a request, not a factual claim.

## 4. Calculations rechecked

- **CALCULATION, local companion chapter count:** Seven numbered settings minus the ironing chapter equals six others: `7 - 1 = 6`. Scarf seam and the additional elephant-foot discussion do not invalidate the count of six other numbered chapters.
- **CALCULATION, percentage notation:** `10 / 100 = 0.10`, or one tenth. The arithmetic is correct; the problem is presenting that setting as universal. Bambu defines ironing flow relative to normal layer height, so this is not a claim that the whole print uses ten percent more filament. Source: [Bambu flow definition](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp).
- **OBSERVED FACT, script inspection:** No print durations, percentage time increases, temperature conversions or other numerical calculations appear in the Short. The growing time graphic supplies no values to recompute. If numbers are added, compare the same model and preset with only ironing changed; estimate difference = ironing-on estimate minus ironing-off estimate.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, UNVERIFIABLE for the intended print:** The exact smoothing and gap reduction shown in the before/after. A controlled pair of physical prints is needed to establish the result for that printer, filament and preset. A slice or illustration cannot establish it.
- **INTERPRETATION, UNVERIFIABLE from the supplied files:** Whether the proposed “real slice preview” and panel close-up actually use the stated settings. No screenshots, project file or G-code were supplied, and I did not run Bambu Studio. Show the generated ironing paths and record the actual version, printer, nozzle and preset during production.
- **HYPOTHESIS, UNVERIFIABLE for this model:** The size of the time penalty. Matched slices can establish the software's estimate; timed prints are needed to measure elapsed printing time. Do not present an estimate as a measurement.
- **HYPOTHESIS, UNVERIFIABLE for the intended setup:** Whether the illustrated defective top improves, or a long pass clogs. Documentation supports the mechanisms and conditional risk, not these specific outcomes. Do not deliberately induce a clog to demonstrate the caveat.

These are evidence limits, not additional graded findings. No slicer, printer or physical experiment was run for this review.
