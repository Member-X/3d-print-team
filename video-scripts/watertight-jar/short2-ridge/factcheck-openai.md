# Fact-check: A Thin Ridge That Helps Hard TPU Seal

## 1. Overall verdict

The Short's material rating, nominal ridge geometry, and approximate twofold pressure calculation are supported, with the pressure comparison conditional on equal clamping force. It is not ready to finalize because the water-test result remains a placeholder, and the assertion about the force this particular gasket takes exceeds the supplied evidence. The Short agrees with companion.md on materials, dimensions, and promised coverage; that file contains the jar build, twist-lock version, and water-test section, but its result placeholders cannot establish the actual outcome.

Scope: reviewed every narration passage and visual direction, excluding the requested setup headers. Web evidence was checked on December 1, 2026. Companion review was limited to consistency and coverage, without searching for the published video or fact-checking its other claims. No printer, slicer, CAD project, or physical experiment was run. Evidence below is manufacturer documentation, official software documentation, a standards publisher's public description, and the supplied scripts; no forum or issue report is used as substantive support.

## 2. Findings ordered by severity

### 1. The result is missing and cannot be supplied from the companion

**Script:** THE RIDGE: “[TEST-A: one line on how the jar did in the water test.]” Visuals: “Real towel result.” CLOSE: “Both jars on their towels.”

**Grade: MUST FIX**  
**Label: OBSERVED FACT** about the supplied documents; the physical result is **UNVERIFIABLE** from the available evidence.  
**Evidence type:** supplied script documentation, not experimental evidence.

**Why:** Neither file supplies a completed result or duration. Companion.md's THE TEST retains [TEST-TIME], [TEST-A], and [TEST-B]. In that file, TEST-A specifically means the screw-top result. The Short must use the observed screw-top result and matching footage, without substituting the twist-lock result or implying both passed. This does not dispute that the full video is published; the supplied companion simply cannot confirm what happened.

A towel check can show visible escaped water during the stated interval. It cannot measure contact pressure, prove that the ridge caused an improvement, or establish indefinite watertightness. No ridge-versus-flat-rim comparison is specified. The no-gasket comparison in companion.md changes a different variable.

**Replacement wording:** Choose only after checking the actual footage and elapsed time:

- If dry: “After [actual time] upside down, this screw-top jar's towel was still dry.”
- If wet: “After [actual time] upside down, this screw-top jar had left a wet patch.”

These are templates, not verified results. Replace the bracket before recording. Show the same jar, towel, and duration; retain the companion's “QUICK CHECK, NOT A LONG-TERM TEST” caption.

**Sources:** [script.md](script.md), THE RIDGE and CLOSE; [companion.md](companion.md), THE TEST and its test protocol. No public URL can verify private footage or an unreported result.

### 2. The force requirement and inevitable leakage are overstated

**Script:** “Pressing a flat ring of it evenly across the whole rim takes a lot of force, and water finds any spot that's loose.” Visual: a low spot glowing on the flat rim.

**Grade: SHOULD FIX**  
**Label: INTERPRETATION** based on documented sealing principles; the particular jar's force requirement is **UNVERIFIABLE**.  
**Evidence type:** manufacturer engineering documentation, not a study of this printed gasket.

**Why:** Parker documents that softer sealing materials conform more easily to surface imperfections. Its compression-force discussion also identifies hardness, cross-section, compression, and compound as relevant variables. That supports the design rationale, but a Shore rating alone does not establish that this printed ring requires “a lot” of force. The script supplies no load measurement or comparative closure test. Likewise, a poorly compressed region can leak, but “any spot” implies inevitable leakage regardless of whether an open path exists.

**Replacement wording:** “This hard gasket can need more force to seal than a softer one. If it leaves a gap, water can leak through.”

**Visual adjustment:** Keep the low-spot schematic, labelled “POSSIBLE LEAK PATH.” Do not present the glow as an experimentally identified leak location.

**Source:** [Parker O-Ring Handbook](https://www.parker.com/content/dam/Parker-com/Literature/O-Ring-Division-Literature/ORD-5700.pdf), sections 2.4.2, 2.4.6, and 3.8. Its molded O-ring guidance supports the qualitative mechanism, not a numerical force prediction for an FDM flat gasket.

### 3. Make the pressure calculation's meaning explicit

**Script:** “The ridge has about half the area of the flat rim, so the same push from the cap gives roughly twice the pressure.”

**Grade: OPTIONAL**  
**Label: CALCULATION** for nominal average contact pressure; improved sealing is a **HYPOTHESIS** until demonstrated.  
**Evidence type:** independent arithmetic using supplied dimensions, supported by manufacturer engineering documentation.

**Why:** This is a valid approximation, not a numerical error. “The same push” already supplies the key equal-force condition. However, viewers could mistake it for measured local pressure or doubled water-pressure resistance. Actual contact area changes with deformation, and equal hand effort or cap rotation does not itself establish equal axial force. The towel shot cannot verify the twofold pressure ratio.

**Replacement wording:** “Here, the ridge has about half the rim's area. With the same push from the cap, that's roughly twice the average contact pressure.”

**Visual adjustment:** Add “CALCULATED: SAME FORCE” beside the section view. A compact “RIM: 70 mm OUTSIDE, 2 mm WALL” label would expose the otherwise unstated geometry behind the comparison. These dimensions come from companion.md, not from a measured print.

**Sources:** [Garlock Gasketing Products Technical Manual](https://www.garlock.com/userfiles/documents/products/ga/rl/oc/k_/gs/k_/3-/1_/ga/sk/garlock_gsk_3-1_gasketing_technical_manual_en-na.pdf), printed page 3, Application, explains contact dimensions and compressive stress; [companion.md](companion.md), THE JAR, HOLLOW, THE GASKET, and SEALING RIDGE. Arithmetic follows below.

## 3. Claims that check out

| Claim or visual | Label and evidence type | Assessment and source |
|---|---|---|
| HOOK: the named filament is a hard TPU; THE PROBLEM: “sixty eight on the Shore D scale”; card “TPU FOR AMS · SHORE 68D” | OBSERVED FACT, manufacturer documentation | Bambu lists TPU for AMS at Shore 68D. This verifies the product specification, not the identity or measured hardness of the narrator's actual ring. [Bambu product page](https://bambulab-us.myshopify.com/products/tpu-for-ams); [Bambu P2S manual, printed page 81](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=82). |
| “Much harder than the common ninety five A TPU”; card “HARDER THAN 95A” | OBSERVED FACT for the qualitative ordering and common grade, manufacturer documentation; INTERPRETATION for “much” | Bambu's hardness table puts 68D above 95A, and its X2D manual lists 95A among common TPU grades. The qualitative contrast is reasonable; no numerical hardness multiplier is claimed. [P2S manual](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf#page=82); [X2D manual, printed page 106](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf#page=107). |
| HOOK: the ridge is “one shape in Layerling”; THE RIDGE: Tube, wall thickness, height, Group | OBSERVED FACT, official software documentation | A Tube is an available primitive with outer diameter, inner diameter, wall thickness, and height. Grouping is documented. One added Tube is a fair description of the ridge, not a claim that the whole jar is one primitive. [Shapes guide](https://layerling.com/guide/shapes.html); [Selecting and arranging](https://layerling.com/guide/select-and-arrange.html). |
| Tube 69 mm across, 1 mm wall, 0.8 mm tall; visual lists the same values | CALCULATION and OBSERVED FACT, supplied script comparison | Narration and visual agree. Companion.md uses the same dimensions. “Across” must mean outer diameter, and wall thickness is radial. The Tube then has a 67 mm bore. [Shapes guide](https://layerling.com/guide/shapes.html); [companion.md](companion.md), SEALING RIDGE. |
| Ridge stands 0.6 mm above the rim; visual elevation 74.8 | CALCULATION, supplied nominal geometry | Correct for a rim at Z = 75 mm and Tube bottom at Z = 74.8 mm. The Tube overlaps the jar vertically by 0.2 mm. The exact UI caption “Elevation” is not independently confirmed; see section 5. [companion.md](companion.md), THE JAR and SEALING RIDGE; [Layerling measuring guide](https://layerling.com/guide/measuring-and-notes.html). |
| “About half the area” and “roughly twice the pressure” | CALCULATION, conditional engineering model | Correct for nominal rim area and equal axial force. Using only the flat rim covered by the specified gasket gives about 1.90 times, still reasonably described as roughly twice. See arithmetic below and [Garlock technical manual](https://www.garlock.com/userfiles/documents/products/ga/rl/oc/k_/gs/k_/3-/1_/ga/sk/garlock_gsk_3-1_gasketing_technical_manual_en-na.pdf). |
| CLOSE: full video has the whole jar, a twist-lock version, and the water test | OBSERVED FACT, supplied companion documentation | All three are present: PART 2, PART 3/BAYONET, and THE TEST. No contradiction in material names or shared dimensions. Actual test outcome remains unverified. [companion.md](companion.md). |

**INTERPRETATION, visual review:** “HARD TPU? ADD A RIDGE” is a reasonable shorthand for the demonstrated design idea, not proof that every hard-TPU seal benefits. The section view should show the ridge centred on the rim, with the gasket above it; nominal CAD overlap must not be presented as measured deformation. The black ring and real close-ups remain production evidence to inspect. “Like, share and subscribe” makes no checkable technical claim.

**OBSERVED FACT, script inspection:** There are no temperatures or angle measurements in the Short, so there is no Fahrenheit-first correction or angle-reference mismatch. Lengths consistently use millimeters, hardness cards retain A/D scale identifiers, and area calculations use square millimeters.

**INTERPRETATION, safety review:** The Short instructs a water test and does not claim food safety, pressure-vessel suitability, or suitability for hot contents. No explicit unsafe action requires a correction. A dry towel must not be turned into any such certification. Companion.md contains relevant use cautions, but those cautions were not independently fact-checked here because they fall outside the requested scope.

## 4. Calculations rechecked

All entries here are **CALCULATION**, independently recomputed from the supplied nominal dimensions. They are not measurements of a printed object. The jar's 70 mm outside diameter, 2 mm wall, and 75 mm height come from companion.md; the Short does not state them. Assume concentric circular parts and a jar bottom at Z = 0.

1. **Ridge inner diameter:** 69 − 2 × 1 = **67 mm**.
2. **Rim inner diameter:** 70 − 2 × 2 = **66 mm**.
3. **Ridge support on the rim:** rim spans radii 33 to 35 mm; ridge spans 33.5 to 34.5 mm. Radial margin is **0.5 mm on each side**.
4. **Ridge height:** top = 74.8 + 0.8 = **75.6 mm**. Protrusion = 75.6 − 75 = **0.6 mm**. Embedded height = 75 − 74.8 = **0.2 mm**. Thus 0.8 mm total height and 0.6 mm exposed height are consistent.
5. **Ridge top area:** A = π/4 × (outer diameter² − inner diameter²). Therefore A_ridge = π/4 × (69² − 67²) = π/4 × (4761 − 4489) = **68π ≈ 213.63 mm²**.
6. **Full flat-rim area:** A_rim = π/4 × (70² − 66²) = π/4 × (4900 − 4356) = **136π ≈ 427.26 mm²**. A_ridge/A_rim = 68/136 = **0.5**.
7. **Average pressure at equal axial force F:** p = F/A. Hence p_ridge/p_rim = (F/A_ridge)/(F/A_rim) = A_rim/A_ridge = **2**. This is contact pressure, not internal water pressure or a measured sealing-performance ratio. Without F, no absolute pressure can be calculated.
8. **Actual nominal flat-rim coverage by the companion's gasket:** gasket bore = 69.8 − 2 × 3.9 = **62 mm**. Its 69.8 mm outer diameter leaves the outermost 0.1 mm of the 70 mm rim uncovered radially. Covered rim area = π/4 × (69.8² − 66²) = π/4 × (4872.04 − 4356) = **129.01π ≈ 405.30 mm²**. Equal-force pressure ratio = 129.01/68 = **1.8972**, or about **1.90 times**. This small correction does not invalidate “roughly twice.”

The last calculation uses companion dimensions only to check the Short's comparison. It does not expand into a fact-check of the full video's other calculations. Circular areas are nominal approximations to exported polygonal and printed surfaces.

**OBSERVED FACT, standard documentation:** Do not subtract 68 from 95, divide them, or convert them into a precise hardness ratio. ASTM explains that different durometer types do not have a simple measurement relationship. [ASTM D2240-15(2021), Significance and Use 4.1](https://store.astm.org/standards/d2240).

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT claim, UNVERIFIABLE:** “I printed the gasket in Bambu's TPU for AMS,” and the actual ridge and black ring shown. A product specification cannot verify the narrator's spool, print settings, finished dimensions, or footage.
- **OBSERVED FACT claim, UNVERIFIABLE:** The towel result, duration, and which jar it belongs to. Inspect the original footage and records. A visibly wet towel establishes escaped water under those conditions; it does not identify whether the leak came through the gasket interface, wall, or another path. A dry towel establishes no visible wetting at that check, not zero leakage at every scale or time.
- **HYPOTHESIS, untested:** The ridge improves this jar's seal relative to a flat rim. A matched ridge/no-ridge comparison with the same material, gasket, fill, duration, and controlled closure conditions could test this. Comparing gasket versus no gasket cannot isolate the ridge's contribution.
- **INTERPRETATION, UNVERIFIABLE as a physical measurement:** The actual clamping load, pressure distribution, and indentation of the printed gasket. A CAD cutaway and towel test do not measure these. The twofold result remains a nominal equal-force calculation.
- **OBSERVED FACT claim, partially UNVERIFIABLE:** Exact current UI wording “Elevation 74.8.” Official documentation confirms editable height above the workplane, but the inspected pages do not confirm that exact caption or the recorded application's version. Check the actual screen capture. The intended numerical meaning is the Tube's bottom height, not its centre or its top. This is an evidence gap, not evidence that the label is wrong.

**Finding totals: 1 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL.**
