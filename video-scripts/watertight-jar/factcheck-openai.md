# Fact-check: Watertight Printed Jars

## 1. Overall verdict

The central explanation is sound: these threaded closures retain the cap, a compressed gasket can seal the rim, and printed walls can leak independently. Most dimensions and Layerling settings check out, but the narrated build omits the second jar's ridge and the thicker-gasket advice promises a fix it cannot guarantee. The script is not ready for final narration until the actual printing and water-test evidence replaces the placeholders and the performance claims below are corrected.

Reviewed on December 1, 2026. Scope: every [NARRATION] passage and its accompanying [VISUAL] description. Setup notes were not treated as instructions, independent test evidence, or substitutes for missing narrated steps. This was a document, web-source, source-code, and arithmetic review; I did not run Layerling, Bambu Studio, a printer, or a water test. Layerling code was checked at v1.188.0, commit `bd0aaba8fc2cdcbcf9d14d61af699a27857c0724`; the recording's version is unspecified. No forum or issue report is used as decisive evidence.

**Finding totals: 3 MUST FIX, 9 SHOULD FIX, 2 OPTIONAL.** Grades apply to the numbered findings, not to each sentence within them.

## 2. Findings, ordered by severity

### 1. The second jar never receives its sealing ridge

**Grade: MUST FIX. Label: INTERPRETATION, supported by CALCULATION and source code.**

**Script:** HOLLOW: “I'll make a second one exactly the same, for the twist-lock later.” SEALING RIDGE: “Then group it with the jar.” THE SQUEEZE subsequently assumes a ridge on the bayonet jar.

**Why:** The duplication happens before the ridge is made. Neither the bayonet narration nor its visual instructions explicitly repeats that operation. Following the narrated sequence therefore produces a bayonet jar without the feature responsible for its claimed compression. With the gasket flush in its pocket and no ridge, the nominal fully lifted locked position leaves 0.3 mm of clearance instead of 0.3 mm of interference. The setup note about ridges on both jars does not repair the viewer-facing instructions.

**Replacement:** After making the bayonet lid: “Now add the same sealing ridge to this jar, at the same height, and group them.”

**Visual:** Show a second 69 mm tube, 1 mm wall, 0.8 mm height, at elevation 74.8 mm, centred on the second jar. Generate the bayonet lid from the original plain rim before adding this ridge, preserving the height reference used in the calculation.

**Sources:** [Layerling lid geometry, especially bayonetPlan and bayonetSolids](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts). Evidence: source code. The omission itself is observed in the supplied script; the clearance result is independently calculated in section 4.

### 2. A thicker gasket is not a universal leak repair

**Grade: MUST FIX. Label: INTERPRETATION and CALCULATION.**

**Script:** THE SQUEEZE: “And if it ever leaks, you don't need to redesign anything. Just print the gasket a couple of tenths thicker.” Visual: “LEAKS? PRINT THE GASKET 0.2 mm THICKER.” TIPS repeats the thicker-spare suggestion.

**Why:** This contradicts THE WALLS, which correctly identifies other leak paths. Thickness will not fix a leaking wall, damaged sealing surface, or poorly seated gasket. For the stated bayonet geometry, a 1.7 mm gasket increases nominal local indentation to 0.5 mm locked and 0.8 mm during push-down. That can make locking harder; it is not simply extra sealing margin. Seal guidance treats geometry, material, compression, and assembly force together. A thicker spare is reasonable as an experiment, not a guaranteed repair.

**Replacement:** “If the leak's at the rim and the gasket isn't squeezed enough, try one two tenths thicker. Check it still locks without forcing it.”

**Visual:** “RIM LEAK? CHECK THE SEAT AND SQUEEZE. TEST +0.2 mm ONLY IF IT STILL LOCKS.” In TIPS, change “the next one is ready to swap in” to “you've got another thickness to test.”

**Sources:** [Prusa watertight-print documentation](https://help.prusa3d.com/article/watertight-prints_112324), [Parker O-Ring Handbook, sections 3.6–3.8](https://www.parker.com/content/dam/Parker-com/Literature/O-Ring-Division-Literature/ORD-5700.pdf), [Layerling geometry](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts). Evidence: manufacturer documentation and source code; arithmetic below. Parker's O-ring limits are not a validated compression specification for this flat printed gasket.

### 3. The first-person results and footage remain unverified

**Grade: MUST FIX before publication. Label: HYPOTHESIS. Status: UNVERIFIABLE from the supplied material.**

**Script:** PRINT CHECK: “It flagged a small overhang…” and “I sliced everything…”; THE WALLS: “I printed both jars in PETG, with four walls and five bottom layers”; PRINTING, THE TEST, WHICH ONE, and their placeholders. Also the prior saucer result, fit-test video, food-safe video, and final dry-towel shot.

**Why:** Only the script and task prompt are present. No model, saved slicing project, preview, footage, measurements, or referenced video URLs were supplied. Public documentation establishes that the tools exist, not that these particular checks or tests occurred. This is a normal unfinished-production gap, not evidence that the claims are false. The dry-towel outro must follow the actual outcome rather than presuppose success.

**Replacement templates, usable only after verification:** “With these settings, Bambu Studio generated no supports.” “After [measured time], jar A [observed result], and jar B [observed result].” “Without the gasket, this jar [observed result].” For an unperformed test, use future tense instead.

**Visual:** Replace every placeholder, including [PRINT], [SETTINGS-CONFIRM], [TEST-TIME], [TEST-A], [TEST-B], [NO-GASKET], [TIGHTEN], [TWIST], and [RESULT-LINE]. Show the matching saved profile and real samples. Separate PETG and TPU estimates, and retain “slicer estimate.” Verify the timelapse is actually from the named P2S. Check that the linked earlier videos support the claims attributed to them.

**Sources:** No external source can establish these particular production events. [Layerling Print check documentation](https://layerling.com/guide/printing.html) verifies the feature only; [Bambu P2S manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf) verifies the product only. Evidence: documentation, not demonstration evidence.

### 4. An arbitrary O-ring is not a drop-in flat-gasket replacement

**Grade: SHOULD FIX. Label: INTERPRETATION, supported by OBSERVED FACT.**

**Script:** NO TPU?: “Measure the inside of the cap, and buy a flat silicone gasket or a large O-ring that fits it. It'll be softer than printed TPU, so it'll seal with less squeeze.”

**Why:** Outer diameter alone is insufficient. Inner diameter, thickness or O-ring cross-section, hardness, retention, and the available closed gap matter. “O-ring” describes a shape, not a material or hardness. Parker lists different silicone hardnesses; softer material generally requires less force, which is not the same as needing less compression distance. A rotating cap can also roll or displace a round-section ring. No purchased replacement has been identified or tested here.

**Replacement:** “You can try a soft silicone gasket with matching inner and outer diameters. Check its thickness too, especially on the twist-lock. An O-ring needs its own fit check.”

**Visual:** Add inner diameter and thickness measurements. Remove the implication that measuring the cap's inside alone selects a suitable seal. If retaining an O-ring recommendation, show the actual tested size and how it stays over the ridge.

**Sources:** [Parker O-Ring Guide, sealing compounds and deformation force](https://www.parker.com/content/dam/Parker-com/Literature/Praedifa/Catalogs/Catalog_O-Ring-Guide_PTD5712-EN.pdf), [Parker face-seal installation guidance](https://www.youtube.com/watch?v=aT_LysRZxMM), [Pamidi et al., gasket and O-ring discussion](https://doi.org/10.1002/cpz1.70036). Evidence: manufacturer documentation and a peer-reviewed methods article with practical demonstrations. None tests this jar.

### 5. The bayonet controls nominal position, not identical sealing performance

**Grade: SHOULD FIX. Label: INTERPRETATION, supported by OBSERVED FACT and CALCULATION.**

**Script:** SAME SQUEEZE EVERY TIME: “it stops in exactly the same place every time”; “it doesn't turn back by itself.” WHICH ONE: “it can't go on crooked” and “it squeezes the gasket the same way every time.” Visual: “same squeeze every time.”

**Why:** The code provides stops, a collar, and detents, but also 0.3 mm of axial play. Correct engagement gives a repeatable nominal position; it does not eliminate tilt during placement, partial engagement, printing tolerances, wear, or changing gasket response. The detent is designed to resist reverse rotation, not make accidental unlocking impossible. The quoted 0.3/0.6 mm values describe ideal geometric interference, not measured force or identical deformation on every closure. The quicker operation is a reasonable expectation from the shorter turn, but its actual speed and feel belong in [TWIST].

**Replacement:** “The stops set the locked position, and the detents resist turning back. The collar helps keep it straight, once all three lugs are engaged.” For WHICH ONE: “The twist-lock takes a short turn and gives a repeatable closing position, but gasket thickness still matters.”

**Visual:** Replace “same squeeze every time” with “fixed locking position.” Label the compression cutaway “nominal geometry: about 0.3 mm locked; about 0.6 mm pushed down.” Show all three lugs engaged.

**Sources:** [Layerling bayonet geometry](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts), [upstream bayonet tests](https://github.com/henmedia/layerling/blob/v1.188.0/tests/e2e/lidBayonet.e2e.ts), [Parker handbook, compression set and compression force](https://www.parker.com/content/dam/Parker-com/Literature/O-Ring-Division-Literature/ORD-5700.pdf). Evidence: source code and manufacturer documentation. I read the upstream tests; I did not execute them.

### 6. A 45° design and an empty support preview do not guarantee successful printing

**Grade: SHOULD FIX. Label: INTERPRETATION, supported by OBSERVED FACT.**

**Script:** BAYONET: “the lugs and slots slope at forty five degrees underneath, so neither needs supports.” PRINT CHECK: supports enabled but none generated.

**Why:** The 45° slopes and intended orientations are documented. However, support generation depends on settings, and its absence is not an experimental printability result. Bambu Studio explicitly has filters for critical regions and small overhangs. The narration's later overhang warning makes an unconditional “needs no supports” especially confusing. Also, the relevant cap surface is the retaining ledge, rather than every surface of an L-shaped slot.

**Replacement:** “The lugs and the cap's retaining ledges have forty-five-degree slopes, designed to print without supports in these orientations.” After the preview: “That's the slicer's prediction. The real print will show how those slots come out.”

**Visual:** Show the actual automatic support type, threshold, “Support critical regions only,” “Remove small overhangs,” and “On build plate only” settings. Show support toolpaths in the legend, then the printed slot undersides. Keep 40° rotation about the jar axis distinct from the 45° surface slopes. At 45°, measuring from vertical or horizontal gives the same number; there is no numerical angle contradiction here.

**Sources:** [Layerling geometry](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts), [Bambu Studio configuration definitions](https://github.com/bambulab/BambuStudio/blob/cf1945fdbcd4b12545b6c32d6d1bc220a032834e/src/libslic3r/PrintConfig.cpp), [Layerling print checks](https://layerling.com/guide/printing.html). Evidence: source code and documentation. The script's particular preview remains UNVERIFIABLE.

### 7. Keep the towel test's conclusion within what it measures

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Script:** PROMISE and THE TEST: “see which one stays dry,” “The paper towel is the judge here,” one jar of each kind, three-quarters full, and an unspecified duration. HOOK and THE LEAK PATH identify a specific thread route; the overlay traces it.

**Why:** This is a useful visible-leak screen for these specimens over the reported time. A wet towel alone cannot distinguish wall, cap, gasket, or thread leakage, and a dry towel does not measure a zero leak rate or long-term reliability. Water spilled onto the exterior during filling can produce a false failure. One specimen per closure also cannot establish which design is generally more reliable. With approximately one quarter of the interior occupied by air, inversion does not continuously expose every part of the jar wall and floor to water.

**Replacement:** “I'll dry the outside, then test both jars on separate towels for the same time. This checks these prints for visible leaks.” For the conclusion: “This one stayed visibly dry for [measured time] in this test.”

**Visual:** Use separate labelled dry towels and record the same fill level and duration. First test each open jar upright to screen its body, then test it closed and inverted. Repeat closures if claiming repeatability. Label the blue helix “possible leak path,” not a measured water trajectory. A planar section reveals thread cross-sections; use a separate transparent 3D schematic for the continuous spiral.

**Sources:** [Prusa's documented wall and seam testing](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/), [Ebel et al., section 2.6.2, qualitative versus quantified leakage](https://link.springer.com/article/10.1007/s44245-024-00034-x), [Layerling section-view documentation](https://layerling.com/guide/view-and-workplane.html). Evidence: manufacturer experiment reported on its blog, original research, and documentation. The proposed controls and limits are this reviewer's interpretation, not a claim that the cited studies tested these jars.

### 8. The ridge raises local pressure, but the promised force reduction is unmeasured

**Grade: SHOULD FIX. Label: CALCULATION and HYPOTHESIS.**

**Script:** HARD TPU: “Pressing a flat ring of it evenly across the whole rim takes a lot of force.” SEALING RIDGE: “Now all the force from the cap goes into that one thin ring, and it presses into the gasket far more easily…” OUTRO says the ridge lets this hard TPU do the job.

**Why:** Bambu confirms this material is relatively hard. The nominal ridge area is half the full rim area, so the same axial force would give approximately twice the average contact pressure if carried entirely by the ridge. That supports the design idea, not “all the force,” a measured force reduction, or a proven seal. At deeper closure the surrounding rim can also contact the gasket, and force depends on deformation and cap stiffness. No flat-rim comparison is supplied.

**Replacement:** “This TPU is fairly hard. The narrower ridge concentrates pressure into a smaller area, which should help it press into the gasket.” In the outro, retain “can do the job” only if the real test demonstrates it.

**Visual:** Keep the load arrows as a schematic. Do not animate a measured force reduction or successful indentation as though either has been observed.

**Sources:** [Bambu TPU for AMS product documentation](https://bambulab-us.myshopify.com/products/tpu-for-ams), [Parker guide, deformation-force discussion](https://www.parker.com/content/dam/Parker-com/Literature/Praedifa/Catalogs/Catalog_O-Ring-Guide_PTD5712-EN.pdf). Evidence: manufacturer documentation; area calculation in section 4. Actual required force is UNVERIFIABLE without measurement.

### 9. The gasket covers the ridge, not the entire rim

**Grade: SHOULD FIX. Label: CALCULATION.**

**Script:** THE GASKET: “wide enough to cover the whole rim.”

**Why:** The jar's outer diameter is 70 mm, while the gasket is 69.8 mm across. Centred, it leaves 0.1 mm of the rim uncovered radially at the outside. Its inner diameter is correctly 62 mm. It does fully cover the intended ridge, which occupies diameters 67–69 mm. This is a wording error, not proof that the design leaks.

**Replacement:** “It's slightly narrower than the cap's opening, and wide enough to cover the sealing ridge all the way round.”

**Visual:** Preserve the stated dimensions and show the small outer-rim exposure. Centre the ring and ridge; do not stretch the gasket graphic to 70 mm.

**Sources:** Supplied dimensions and independent arithmetic; [Layerling tube-dimension documentation](https://layerling.com/guide/shapes.html) confirms how outer diameter, inner diameter, and wall thickness relate. Evidence: documentation plus CALCULATION.

### 10. TPU for AMS does not justify the blanket slow-printing claim

**Grade: SHOULD FIX. Label: OBSERVED FACT.**

**Script:** PRINTING: “Bambu's TPU profile prints them slowly, which is what TPU needs.”

**Why:** Bambu markets this specific formulation for faster printing, listing up to 238 mm/s and 18 mm³/s in its comparison. Those are manufacturer test figures, not recommended speeds for this gasket, but they contradict the blanket implication that all TPU needs slow printing. The exact selected printer/profile and resulting gasket speeds are also unknown. “TPU for AMS” and a generic TPU profile should not be treated as interchangeable names.

**Replacement:** “Print the gaskets on their own plate, using the matching TPU for AMS profile. Check the small ring's print quality before testing the seal.”

**Visual:** Show the actual material profile. Keep the dry-filament advice, which is supported.

**Sources:** [Bambu TPU for AMS specifications and speed comparison](https://bambulab-us.myshopify.com/products/tpu-for-ams), [Bambu P2S manual, filament dryness](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf). Evidence: manufacturer documentation, not independent speed benchmarking.

### 11. Scope the pitch definition and remove the unsupported shop-jar comparison

**Grade: SHOULD FIX. Label: OBSERVED FACT and INTERPRETATION.**

**Script:** SCREW ON: “Thread pitch is how far the cap climbs in one turn. Three millimeters is the default, about what you'd find on a jar from the shop.”

**Why:** Travel per revolution is technically lead. It equals pitch for this single-start custom thread, so the 3 mm movement is correct here. The definition becomes wrong for multiple-start threads. Layerling's default is verified, but no representative commercial-jar evidence establishes the comparison; its own supported neck definitions use differing pitches. Status of “about what you'd find” as a general claim: UNVERIFIABLE.

**Replacement:** “On this single-start thread, the pitch is how far the cap moves in one turn. I'll keep Layerling's default of three millimeters.”

**Visual:** Keep “Thread pitch 3.” If showing movement, one full turn corresponds to 3 mm, not three thread turns at once.

**Sources:** [Thomson, pitch versus lead](https://www.thomsonlinear.com/en/support/tips/difference-between-screw-pitch-and-lead), [Layerling defaults, lidThread, and standard-thread definitions](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts). Evidence: manufacturer documentation and source code.

### 12. Check both gasket faces and the cap seat, not only the jar wall

**Grade: SHOULD FIX. Label: INTERPRETATION, supported by OBSERVED FACT.**

**Script:** PRINTING, SEAT THE GASKET, and TIPS discuss dryness, flat seating, and cleanliness, but not the printed sealing surfaces themselves.

**Why:** This is a relevant missing failure mode. A peer-reviewed methods article demonstrates that rough gasket or mating surfaces can prevent a seal despite compression. The ridge contacts one gasket face; the other must also seal against the cap. A visibly flat ring can still have grooves or gaps. This does not mean every printed gasket needs sanding, or that the cited article validates this ridge design.

**Replacement:** Add near SEAT THE GASKET: “Check both faces of the gasket and the cap's seat for rough lines or gaps. They need to seal too.”

**Visual:** Show both gasket faces, the cap seat, and the ridge in close-up. If any finishing is actually needed, remeasure thickness afterward before using the squeeze labels.

**Source:** [Pamidi et al., Figures 15–17 and accompanying text](https://doi.org/10.1002/cpz1.70036). Evidence: peer-reviewed methods article with practical demonstrations; not a test of this material and geometry.

### 13. Mis-seating increases leak risk; it is not an absolute prediction

**Grade: OPTIONAL. Label: INTERPRETATION.**

**Script:** SEAT THE GASKET: “A gasket that's twisted, or caught on the thread, will leak no matter how good the design is.”

**Why:** The practical instruction is sound, but the unconditional outcome is stronger than the evidence. Whether a particular deformation opens a continuous leak path depends on its location and severity. This is a minor wording correction, not a reason to weaken the seating advice.

**Replacement:** “A twisted gasket, or one caught on the thread, can leave a leak path even when the design's right.”

**Source:** [Parker face-seal installation guidance](https://www.youtube.com/watch?v=aT_LysRZxMM). Evidence: manufacturer documentation describing pinching, buckling, and installation damage, rather than guaranteed leakage from every misplacement.

### 14. Keep the thread-sealing explanation specific to these closures

**Grade: OPTIONAL. Label: INTERPRETATION, supported by OBSERVED FACT.**

**Script:** THE LEAK PATH: “A tighter thread doesn't really fix it, because a cap that can turn always needs some room.” HOOK: “The thread's job is to hold the cap on.”

**Why:** The central statement is appropriate for these clearance-fit parallel threads. As a universal explanation of threads, it overlooks tapered sealing connections and other closure geometries. Also, nominal clearance does not mean every loaded thread surface remains separated after tightening. A small local wording change keeps the useful explanation without introducing an unnecessary detour into plumbing.

**Replacement:** “These threads need clearance to turn freely. Tightening them isn't a reliable way to seal that path, so I'll seal against the rim instead.”

**Sources:** [Swagelok explanation of parallel and tapered threaded connections](https://www.swagelok.com/en/blog/small-bore-tube-fittings-key-differences), [Layerling custom thread geometry](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts). Evidence: manufacturer technical explanation and source code.

## 3. Claims that check out

These entries cover the remaining factual content. Design choices and instructions are assessed for consistency, not treated as proof that a print was made. Personal reactions, promises, and calls to subscribe are not externally checkable factual claims.

| Script passage / claim | Label and result | Evidence and source |
|---|---|---|
| PROMISE: Layerling is free and runs in a browser; screw and bayonet lids are available. | OBSERVED FACT. Correct. | Official [project](https://github.com/henmedia/layerling) and [application](https://layerling.com/) documentation. |
| THE JAR / HOLLOW: 70 × 70 × 75 mm, 128 sides, 2 mm walls, top open. | OBSERVED FACT for the controls; CALCULATION for dimensions. Visual and narration agree. More sides reduce faceting. | [Shape guide](https://layerling.com/guide/shapes.html), [Hollow guide](https://layerling.com/guide/edges-and-hollowing.html). Documentation. |
| SCREW ON: default 3 mm pitch and two turns; choosing three adds thread length. Normal gap is 0.2 mm. | OBSERVED FACT. Verified defaults; actual remaining engagement still needs inspection. | [Lid defaults and thread calculation](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts), [panel](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/components/workplane/LidPanel.tsx). Source code. |
| YOUR PRINTER'S GAP: Workplane → Printer play; fit-test result affects newly created lids, not existing geometry. | OBSERVED FACT. Correct. | [Settings guide](https://layerling.com/guide/view-and-workplane.html), [fit-test instructions](https://layerling.com/guide/printing.html). Documentation. Use the same printer/material setup when interpreting the fit test. |
| PUT IT ON / THE LEAK PATH: Transparent and Section view reveal interior geometry; Y is the depth direction. | OBSERVED FACT. Controls are correctly named. A Y-normal cut removes front/back portions. | [Shape guide](https://layerling.com/guide/shapes.html), [view guide](https://layerling.com/guide/view-and-workplane.html). Documentation. Manual placement is a visual inspection, not a fit simulation. |
| THE GASKET / SEALING RIDGE / GASKET POCKET: stated tube and pocket dimensions. | CALCULATION. Arithmetic is correct with centred parts and the cap top-down on the workplane. | Calculations below; [solids and holes](https://github.com/henmedia/layerling/blob/v1.188.0/docs/guide/en/05-solids-and-holes.md). Documentation. |
| HARD TPU: TPU for AMS is flexible but relatively hard and intended for automatic material feeding. | OBSERVED FACT. Bambu specifies Shore 68D and AMS/AMS lite compatibility on the reviewed page. | [Bambu product documentation](https://bambulab-us.myshopify.com/products/tpu-for-ams). Manufacturer documentation. Shore A and Shore D are different scales. |
| SCREW-TOP SQUEEZE: additional tightening can increase gasket compression; forcing a closure can damage it. | INTERPRETATION. Mechanically sound; no safe torque value is established for these prints. | [Layerling helical geometry](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts), [Parker compression guidance](https://www.parker.com/content/dam/Parker-com/Literature/O-Ring-Division-Literature/ORD-5700.pdf). Source code and documentation. |
| BAYONET: three default lugs, automatic 40° turn, diameter-dependent lug size, a guiding collar, and detents. | OBSERVED FACT. Verified. Rim depth 10 and lid thickness 3 are valid selected values. | [bayonetTurn, bayonetLugSize, bayonetPlan](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts). Source code. |
| THE WALLS: gaps between deposited lines, seams, and bottom/perimeter junctions can leak; more perimeters help. | OBSERVED FACT. Prusa's own tests support perimeters as a major factor. “Biggest fix” has experimental support in that context. | [Prusa experiment](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/), [troubleshooting guidance](https://help.prusa3d.com/article/watertight-prints_112324). Manufacturer experiment on a blog and documentation, not universal guarantees. |
| THE WALLS: four walls and five bottom layers are reasonable starting settings; PETG is suitable for wet use. | OBSERVED FACT / INTERPRETATION. Supported starting choices. Prusa's cylinder tests needed four PETG perimeters and advised at least five bottom layers, although bottom count did not drive their result. | [Prusa tests](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/), [PETG guide](https://help.prusa3d.com/article/petg_2059). Manufacturer experiment and documentation. Actual settings remain unverified. |
| NO FLIP-TOP: the generated flap adds an opening and a click catch without the proposed gasket seal. | OBSERVED FACT / INTERPRETATION. Keeping this model's top solid is sensible. | [flipTopLayout and flip-top construction](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts). Source code. This is not a claim that all commercial flip-tops leak. |
| PRINT CHECK / PRINTING: clear selection to check all visible objects; upright jars, top-down caps, flat gaskets; dry filament. | OBSERVED FACT. Documented workflow and intended orientations. Moisture-related print defects are supported. | [Layerling printing guide](https://layerling.com/guide/printing.html), [lid code](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts), [P2S manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf). Documentation/source code. |
| SEAT THE GASKET / TIPS: flat seating, clean sealing surfaces, a hair or debris can create a leak, and test before relying on a jar. | OBSERVED FACT / INTERPRETATION. Sound advice. The pocket limits lateral movement but permits clearance. | [Ikelite seal instructions](https://docs.ikelite.com/instructions/47007-47008-instructions.pdf), [Parker installation guidance](https://www.youtube.com/watch?v=aT_LysRZxMM). Manufacturer documentation. |
| TIPS: food suitability is a separate question from holding water. | OBSERVED FACT. Correct and worth retaining. The water demonstration does not establish food-contact suitability. | [Prusa watertight-print guidance](https://help.prusa3d.com/article/watertight-prints_112324). Documentation. The referenced channel video itself is unverified. |

**Temperature and safety check — OBSERVED FACT about the reviewed text:** No temperatures appear in the narration or specified on-screen cards, so there is no Fahrenheit-first violation. Any temperatures added to the final settings card should be Fahrenheit first, then Celsius. No acute hazard is identified in the filling and inversion procedure as described; keep the hand-tight guidance and do not present the result as food-safety approval. No hot-fill, pressure, canning, or immersion capability is demonstrated.

## 4. Calculations rechecked

All items in this section are **CALCULATION** from the stated dimensions, with mathematical cylinders/rings unless noted. They are nominal CAD arithmetic, not measured print dimensions. Geometry behavior is supported by [Layerling's pinned lid code](https://github.com/henmedia/layerling/blob/v1.188.0/apps/web/src/lib/lidTool.ts) and [shape documentation](https://layerling.com/guide/shapes.html).

1. **Jar opening:** 70 − 2 × 2 = **66 mm** nominal inside diameter. A 2 mm bottom would leave 75 − 2 = **73 mm** internal depth. The 70 × 70 × 75 graphic agrees with the spoken dimensions.

2. **128-sided roundness:** For a regular 128-sided polygon with vertex radius 35 mm, maximum radial departure from the circle is 35 × [1 − cos(π/128)] = **0.01054 mm**. “Properly round” is a reasonable practical simplification, not a claim of a mathematically exact printed circle. Export and Boolean operations can change tessellation.

3. **Thread pitch and turns:** One start × 3 mm pitch = **3 mm lead per revolution**. Three turns give a nominal threaded reach of 3 × 3 = **9 mm**; two give 2 × 3 = **6 mm**, so the increase is **3 mm**. That does not establish three fully engaged turns after adding the gasket. Thread ends and closure height affect actual engagement.

4. **Gap per side:** 0.2 mm radial clearance corresponds to **0.4 mm across the diameter**, not 0.2 mm diametral clearance. At the nominal 70 mm body surface, the cap's nearest internal radius is 35 + 0.2 = 35.2 mm, giving **70.4 mm** diameter. The 69.8 mm gasket has nominal insertion clearance (70.4 − 69.8)/2 = **0.3 mm per side** at that restriction. Printed fit is unverified.

5. **Gasket opening:** 69.8 − 2 × 3.9 = **62.0 mm**. Its radial span is **31.0–34.9 mm**. The jar rim spans **33–35 mm**, so the gasket leaves **0.1 mm** of outer rim uncovered. The ridge spans **33.5–34.5 mm**, fully within the gasket. Centred outer coverage beyond the ridge is 34.9 − 34.5 = **0.4 mm**; inner coverage is 33.5 − 31 = **2.5 mm**.

6. **Ridge:** Inner diameter = 69 − 2 × 1 = **67 mm**. Top elevation = 74.8 + 0.8 = **75.6 mm**. Protrusion above the 75 mm rim = 75.6 − 75 = **0.6 mm**. Overlap into the jar = 75 − 74.8 = **0.2 mm**. The narration and ridge labels agree.

7. **Contact area:** Full rim area = π/4 × (70² − 66²) = 136π = **427.26 mm²**. Ridge area = π/4 × (69² − 67²) = 68π = **213.63 mm²**. Ratio = 427.26/213.63 = **2.00**. Because the gasket does not cover the outermost rim, its nominal flat-rim overlap is π/4 × (69.8² − 66²) = **405.30 mm²**, giving a more relevant ratio of **1.90**. These ratios concern average pressure at equal axial load, not measured force needed for equal indentation.

8. **Bayonet turn:** The code uses min(45°, 120°/lug count). With three lugs: min(45°, 120°/3) = **40°**. The lugs are spaced 360°/3 = **120°** apart. The 40° turn is one ninth of a revolution, not a quarter-turn. Diameter affects lug sizing and available clearance; it is not the direct formula for this default turn.

9. **Bayonet lug scale and collar:** At a nominal 70 mm diameter, the radial lug projection is rounded to tenths: round(70/4)/10 = 18/10 = **1.8 mm**, within the 1.2–2.5 mm limits. The initial circumferential width is 0.15 × 70 = **10.5 mm**, subject to available turn space. Using the source's 0.2 mm top inset, 0.3 mm axial gap, 0.2 mm radial gap, and 1 mm minimum ledge, minimum collar depth is 0.2 + 1.8 + 0.3 − 0.2 + 1.8 + 1 = **4.9 mm**. The chosen **10 mm** exceeds that nominal geometric minimum.

10. **Pocket depth:** With the cap top-down and its outside at elevation 0, the 3 mm top occupies elevations **0–3 mm**. The cutter occupies **1.5–3.2 mm**, since 1.5 + 1.7 = 3.2. Its overlap with the top is 3 − 1.5 = **1.5 mm**, leaving **1.5 mm** of material. The extra **0.2 mm** of cutter passes into the existing cavity. These results require horizontal centring and that workplane/orientation. A 70.2 mm pocket around a 69.8 mm gasket gives (70.2 − 69.8)/2 = **0.2 mm radial play**, not perfect centring.

11. **Nominal bayonet squeeze:** Let gasket thickness t = 1.5 mm, pocket depth p = 1.5 mm, ridge height h = 0.6 mm, and cap lift c = 0.3 mm. Geometric interference is t − p + h − c = 1.5 − 1.5 + 0.6 − 0.3 = **0.3 mm** at maximum locked lift. At the fully pushed-down reference c = 0, it is **0.6 mm**, exactly twice as much. Relative to gasket thickness these are 0.3/1.5 × 100 = **20%** and 0.6/1.5 × 100 = **40% local indentation**. They are not uniform compression of the entire ring. Without the ridge, the first expression is **−0.3 mm**, meaning clearance. Real deformation, cap bending, and closing force remain unmeasured.

12. **Adding 0.2 mm to the gasket:** New thickness = 1.5 + 0.2 = **1.7 mm**. Locked interference = 1.7 − 1.5 + 0.6 − 0.3 = **0.5 mm**. Push-down interference = 1.7 − 1.5 + 0.6 = **0.8 mm**. Local percentages = 0.5/1.7 × 100 = **29.4%** and 0.8/1.7 × 100 = **47.1%**. These are geometric demands, not evidence that this 68D gasket will accept them or recover afterward.

13. **Four walls and five bottom layers:** These are counts, not physical thicknesses. With first-layer height h₀ and subsequent layer height h, five bottom layers total **h₀ + 4h** before minimum-shell-thickness rules. For illustration only, if both equal 0.2 mm, the total is 0.2 + 4 × 0.2 = **1.0 mm**. The actual heights and widths are absent; a 2 mm CAD wall does not mean four 0.5 mm extrusion paths. Bambu can also increase bottom-layer count to satisfy minimum shell thickness. [Bambu source definitions](https://github.com/bambulab/BambuStudio/blob/cf1945fdbcd4b12545b6c32d6d1bc220a032834e/src/libslic3r/PrintConfig.cpp).

14. **Fill amount and missing quantities:** Three quarters = 3/4 = **75%**. No millilitre claim is made and no measured fill volume is available. [PRINT] and [TEST-TIME] contain no numbers to recompute. Slicer time, grams, actual layer-rounded gasket thickness, and test duration must be checked against the final evidence rather than estimated here.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** Either closure's leak resistance, duration of dryness, and the no-gasket outcome. Film matched tests with clean, dry exteriors and disclose the actual duration. A dry-towel result establishes only that no visible leakage was detected under those conditions.
- **HYPOTHESIS — UNVERIFIABLE:** The actual leak route. A wet towel does not prove water travelled helically along the threads. Upright body tests and observation at the cap joint can narrow the cause.
- **HYPOTHESIS — UNVERIFIABLE:** Required hand force, detent feel, whether all lugs engage, remaining screw-thread engagement, the cap's resistance to crooked placement, and whether 1.5 or 1.7 mm gaskets close successfully. Inspect and measure the printed parts.
- **HYPOTHESIS — UNVERIFIABLE:** The ridge's claimed improvement over a flat rim. That comparison requires otherwise matched specimens and closure conditions; testing only the ridge design cannot isolate the ridge's contribution.
- **HYPOTHESIS — UNVERIFIABLE:** Repeatability, gasket recovery, wear, and performance after repeated opening or prolonged closure. One successful inversion is insufficient to establish these.
- **HYPOTHESIS — UNVERIFIABLE:** Clean unsupported slot undersides, watertight gasket faces, actual PETG walls, and exact gasket thickness after slicing and printing. CAD dimensions and nominal layer settings are insufficient.
- **OBSERVED FACT about the available evidence — UNVERIFIABLE production claims:** The claimed slicer outputs, print time/grams, earlier saucer result, and linked-video contents need the original project, records, or footage. A saved slicer project can verify predictions without a physical experiment; real printing is needed to verify those predictions.

No conclusion here establishes airtightness, immersion performance, a pressure rating, or food-contact suitability. Those are different claims requiring their own evidence; the script should report the actual water-test conditions and result.
