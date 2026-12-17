# Fact-check: The Hidden Cost of a 0.8 Nozzle

## 1. Overall verdict

The mass difference, percentage increase, and quoted costs are internally consistent, but the opening presents slicer estimates as measured results. The clearest technical error is that both floors and roofs become twice as thick: the current named Bambu profiles double the bottom shell, but increase the top shell from 1.0 to 1.2 mm. The supplied companion covers the relevant topics but retains placeholders for actual times and detail results, so those promises remain unverified.

Reviewed on November 29, 2026. Scope: every factual statement in the Short's narration and every proposed visual; setup headers excluded. Companion checked only for consistency and promised coverage, not independently fact-checked or searched online. No slicer, printer, or physical experiment was run. The folder supplied no screenshots, project, G-code, or print footage. Current upstream source code establishes defaults, not the exact version or overrides used for this particular job. No forum or issue report is used as decisive evidence.

## 2. Findings, ordered by severity

### 1. Estimated savings are presented as completed measurements

**Script:** “My 0.8 nozzle saved me an hour on this phone stand. It also used almost twenty grams more filament for the exact same part.” Visual: both stands, “+19.5 g.”

**Grade: MUST FIX. Label: INTERPRETATION. Status: UNVERIFIABLE as an actual print result.**

The later narration explicitly attributes the masses to Bambu Studio. Companion.md supplies estimated printing times of 2h9m and 1h8m, but its actual-time fields remain `[REAL-04]`, `[REAL-08]`, and `[REAL-SAVED]`. Subtraction supports 61 minutes of estimated savings, not a measured hour. Neither script supplies measured filament consumption. Showing finished stands beside an unqualified mass difference reinforces the impression of weighing them.

“Same part” is acceptable shorthand for the same model; it needn't imply identical internal construction.

**Replacement:** “Bambu Studio estimated an hour saved with my 0.8, but nearly twenty grams more filament for the same model.”

**Visual correction:** “Estimated filament: +19.5 g.” Retain measured wording only if actual timing and consumption evidence supports it.

**Evidence:** supplied manuscript, companion.md, “WHAT THE SLICER SAID,” “THE FILAMENT SURPRISE,” and “THE REAL TIMES.” These are local documentary assertions, not independently verified measurements; no public source URL exists for the test. Arithmetic is shown in section 4.

### 2. The roofs do not double in the named standard profiles

**Script:** “The base gets those fat walls all the way round, plus floors and roofs twice as thick.” Visual: “Slicer cross-sections of the base at the same height: thin walls vs fat walls, solid layers.”

**Grade: MUST FIX. Labels: OBSERVED FACT and CALCULATION. Evidence type: official source code.**

The current P2S profiles inherit different top-layer counts. The 0.4 profile specifies five top layers at 0.20 mm; the 0.8 profile inherits three at 0.40 mm. Their minimum-thickness settings do not raise these totals. Consequently, the nominal roof increases from 1.0 to 1.2 mm, or 20%. Three bottom layers give 0.6 versus 1.2 mm, so the floor does double. Local slopes and shell-generation rules can alter the toolpaths; verify the saved project before assigning exact thicknesses to every surface.

The companion says “thicker floors and roofs,” which is compatible with this distinction. It does not claim that their total thicknesses both double.

**Replacement:** “The base gets those wider walls all the way round, plus thicker floors and slightly thicker roofs with these profiles.”

**Visual correction:** A horizontal slice at one height can illustrate wall widths, but cannot measure the full vertical thickness of a roof or floor. Add a vertical section or a layer-range view with Z dimensions. Compare matching physical heights and scale, not matching layer numbers.

**Sources:** [P2S 0.4 profile][p04], [P2S 0.8 profile][p08], [0.20 mm parent][base04], [0.40 mm parent][base08], [shared inheritance link][single], [common defaults][common], and [top-shell minimum-thickness logic][config].

### 3. The promised measured results are not present in the supplied companion

**Script:** “The real print times and the lost detail are in the full video on the channel.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence type: supplied manuscript. Status: UNVERIFIABLE for the published video's completed results.**

Companion.md has sections called “THE REAL TIMES” and “WHERE THE DETAIL WENT,” so the topic match is real. However, their substantive results are placeholders, including `[REAL-04]`, `[REAL-08]`, `[RIBS-08]`, `[SLOTS-08]`, and `[TEXT-08]`. That document cannot substantiate the claim that actual times and observed detail losses are available. This does not prove the published video lacks them; it identifies a gap in the supplied evidence. Per the task, the published video was not searched.

**Replacement supported by the supplied companion:** “The full video walks through the stand's design, the slicer estimates, and the nozzle comparison.”

**Visual:** Both stands and a subscribe prompt introduce no additional factual mismatch. Actual footage still needs review.

**Source:** companion.md, the two sections named above and “THE STAND.” Local source only; no public URL used.

### 4. Identify the 0.8 as High Flow

**Script:** “Same file, same printer, same filament, only the nozzle and its standard profile changed.” All comparison graphics identify only the diameters.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence types: supplied manuscript and official source code.**

The companion explicitly identifies the 0.8 hardware as High Flow. “Standard” is the process preset's name, so it isn't itself wrong, but viewers can reasonably miss the change in flow capability. The official P2S process files distinguish Standard and High Flow variants and provide different speed settings for them. This is a valid comparison of two setups, but it does not isolate nozzle diameter as the cause of the time savings.

**Replacement:** “Same file, printer and filament. I switched to a 0.8 High Flow nozzle and its standard profile.”

**Visual correction:** Label the setups “0.4 mm standard” and “0.8 mm High Flow.” Where profiles are shown, distinguish “0.20 mm Standard” and “0.40 mm Standard” from nozzle diameter.

**Sources:** companion.md, “WHY A BIGGER NOZZLE IS FASTER” and its opening comparison; [official P2S 0.4 profile][p04] and [official P2S 0.8 profile][p08], especially `print_extruder_variant` and associated speed arrays.

### 5. The rib explanation excludes a contribution that hasn't been measured

**Script:** “It's not the thin ribs on the back, because those come out solid with either nozzle. It's the walls.”

**Grade: SHOULD FIX. Labels: HYPOTHESIS and INTERPRETATION. Status: UNVERIFIABLE for these ribs.**

Wider shells can explain extra material, but no supplied preview establishes that every rib is solid in both slices. Even two apparently solid previews do not establish identical extrusion volume: Bambu's flow calculation depends on line width, layer height, and path length. The categorical exclusion of the ribs needs a comparison of the actual toolpaths or regional extrusion totals. A base-only screenshot cannot establish what happens in the ribs or account for all 19.5 g.

The companion repeats the rib explanation, so there is no textual contradiction. Repetition is not independent verification.

**Replacement:** “Wider walls can use more plastic, even when the model stays the same. Here's how these profiles change them.”

**Visual correction:** Show both rib previews if retaining a claim about their fill. Use matched geometry and height. A solid-looking rendering establishes planned coverage, not physical density or identical mass.

**Sources:** [Bambu extrusion-volume calculation, `Flow::mm3_per_mm()`][flow]; [Bambu P2S manual, wall-loop explanation, printed page 45][manual]. Exact rib behavior requires the original project and sliced output.

### 6. Lowering infill needs a brief quality check and an accurately labeled control

**Script:** “If you want some back, keep two walls and lower the infill.” Visual: “Infill slider going down, walls stay at 2.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence types: manufacturer documentation and official source code.**

Reducing sparse infill can save filament while preserving wall count. But it also reduces internal support for the top layers and can affect stiffness. Keeping two walls does not establish that this modified stand will perform adequately. No particular reduction or recovered mass has been demonstrated.

**Replacement:** “Try less infill with two walls, then check the top surface and strength.”

**Visual correction:** Show the actual “Sparse infill density” percentage under Strength and “Wall loops: 2,” followed by a new slice. A conceptual slider is fine if identified as an illustration. Don't imply the preview's layer slider adjusts infill, or retain the old 87.3 g estimate as the result of changed settings.

**Sources:** [Prusa's infill documentation][infill], [top-solid-layer bridging guidance][layers], and [Bambu's setting definitions][config]. These establish the tradeoff, not a tested minimum infill for this stand.

### 7. Make the cost's scope and currency explicit

**Script:** “In money it's small, about a dollar and eight cents against a dollar forty here.” Visual: “$1.08 vs $1.40.”

**Grade: OPTIONAL. Labels: INTERPRETATION and CALCULATION.**

The numbers agree with the companion and are compatible with approximately US$16/kg filament. “Small” is subjective and needs no factual correction. A short label would make clear that these are estimated filament costs at the creator's price, rather than a complete print cost or a universal price.

**Replacement:** “In filament, it's about a dollar eight versus a dollar forty, at my price.”

**Visual correction:** “Estimated filament cost, USD.” Add a per-kilogram price only after confirming the saved filament setting; US$16/kg is inferred from the rounded totals.

**Evidence:** companion.md, “THE FILAMENT SURPRISE,” explicitly scopes the figures to the creator's filament price. Local documentary evidence; no public URL. Independent arithmetic appears below.

## 3. Claims that check out

| Claim or visual | Label and result | Evidence and limits |
|---|---|---|
| 67.8 g versus 87.3 g in narration and graphics | OBSERVED FACT: transcription agrees with the companion. | Supplied manuscript, “THE FILAMENT SURPRISE.” Original screenshots absent; the actual Bambu result is UNVERIFIABLE here. |
| “Almost twenty grams,” “+19.5 g,” and “about thirty percent more on this stand” | CALCULATION: correct. | Arithmetic below; companion's +29% is consistent rounding. This is explicitly scoped to one stand, not every 0.8 print. |
| Same file, printer, and filament; nozzle plus profile changed | OBSERVED FACT: consistent with the companion's account. | Local documentary evidence only. Actual experimental controls remain UNVERIFIABLE; identify High Flow as in finding 4. |
| “Both profiles use two” walls | OBSERVED FACT: supported as a default setting. | [Common profile][common] inherited through the named P2S profiles. It is a configured count, not a promise that two paths fit every tiny feature. |
| Two walls are under 1 mm versus about 1.6 mm | CALCULATION: sound spoken approximations. | [Default widths][common], [0.8 widths][base08], and [flow-spacing code][flow]; see calculations. No need to replace these with exact measured dimensions. |
| Wider walls around the base can increase material | INTERPRETATION: supported mechanism. | [Bambu manual][manual], printed page 45. The exact contribution to this job needs sliced-output evidence. |
| $1.08 versus $1.40 | CALCULATION: mutually consistent estimates. | Companion plus arithmetic below. No independent price or usage measurement supplied. |
| “Like, share and subscribe for more”; subscribe graphic | INTERPRETATION: a call to action, not a checkable technical claim. | No correction needed. |

All proposed number labels match the spoken numbers. No temperatures or angle claims occur in the Short, so Fahrenheit-first ordering and angle-reference consistency are not applicable. No unsafe maintenance procedure appears; the relevant practical omission is the infill tradeoff in finding 6.

## 4. Calculations rechecked

Every item in this section is labeled **CALCULATION**. Inputs are the script/companion figures or the linked official profiles; calculations do not verify the underlying print measurements.

| Quantity | Independent arithmetic | Result |
|---|---|---|
| Extra filament | 87.3 − 67.8 | 19.5 g |
| Increase relative to the 0.4 result | 19.5 ÷ 67.8 × 100 | 28.7611%, rounding to 29% or “about 30%” |
| Estimated printing-time saving | (2 × 60 + 9) − (60 + 8) | 129 − 68 = 61 minutes |
| Estimated total-time saving | (2 × 60 + 16) − (60 + 15) | 136 − 75 = 61 minutes |
| 0.4 nominal two-line width sum | 0.42 + 0.45 | 0.87 mm, under 1 mm |
| 0.8 nominal two-line width sum | 0.82 + 0.82 | 1.64 mm, about 1.6 mm |
| Approximate two-line envelope including overlap | W = w₁ + w₂ − h(1 − π/4) | 0.87 − 0.20 × 0.2146018 = 0.8271 mm; 1.64 − 0.40 × 0.2146018 = 1.5542 mm |
| Top-shell thickness | 5 × 0.20 versus 3 × 0.40 | 1.0 versus 1.2 mm; ratio 1.2, increase 20% |
| Bottom-shell thickness | 3 × 0.20 versus 3 × 0.40 | 0.6 versus 1.2 mm; ratio 2, increase 100% |
| Cost assuming US$16/kg | 67.8 ÷ 1,000 × 16; 87.3 ÷ 1,000 × 16 | $1.0848 → $1.08; $1.3968 → $1.40 |
| Difference between displayed costs | $1.40 − $1.08 | $0.32 |
| Difference before rounding at US$16/kg | 19.5 ÷ 1,000 × 16 | $0.312, approximately $0.31 |

The 31-cent versus 32-cent difference is ordinary independent rounding, not an inconsistency. The wall-envelope calculation is an idealized straight, adjacent-line approximation, not a measurement of a printed wall. Its overlap basis is documented in [Prusa's perimeter explanation][layers] and implemented in [Bambu's flow-spacing calculation][flow]. Neither multiplying nozzle diameter by wall count nor these nominal calculations proves the ribs' actual sliced fill.

For shell calculations, the parent definitions and inheritance links are [0.20 mm][base04], [0.40 mm][base08], [single-process common][single], and [common defaults][common]. The relevant minimum-thickness behavior is explicit in [Bambu's source code][config]. Compare these with the saved profiles before placing exact shell dimensions on screen.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE, OBSERVED FACT sought:** actual elapsed printing times. Supply timing evidence using the same start/end convention for both jobs. The existing figures establish estimates only.
- **UNVERIFIABLE, OBSERVED FACT sought:** actual filament consumption. Weigh finished parts if claiming part mass; use a consistently defined consumption measurement if also counting purge or other waste. Slicer grams alone do not establish either measurement.
- **UNVERIFIABLE, OBSERVED FACT sought:** retained or lost detail and actual rib solidity. Inspect the finished ribs, slots, and lettering under comparable views. External footage alone cannot establish internal void content.
- **UNVERIFIABLE, HYPOTHESIS:** the entire mass increase comes from walls and shells, with no rib contribution. This first needs the original project and regional toolpath/extrusion comparison, not necessarily another physical print. A base screenshot alone cannot quantify the explanation.
- **UNVERIFIABLE, HYPOTHESIS:** lower infill will recover a useful amount while preserving acceptable top surfaces and phone support. Re-slicing can establish the changed estimate; a print and intended-use test establish its practical result.
- **UNVERIFIABLE, OBSERVED FACT sought:** actual screenshot labels, same-height alignment, costs, profile overrides, and the claimed unchanged experimental controls. The proposed visual directions are not the actual evidence. Verify the original files and footage; current upstream defaults cannot reconstruct them.
- **UNVERIFIABLE, OBSERVED FACT sought:** whether the published full video contains completed measured results. The supplied companion's headings confirm intended coverage, while its placeholders leave the results unresolved. No web search for that video was performed.

**Finding totals: 3 MUST FIX, 3 SHOULD FIX, 1 OPTIONAL.**

[p04]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20%40BBL%20P2S.json
[p08]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.40mm%20Standard%20%40BBL%20P2S%200.8%20nozzle.json
[base04]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.20.json
[base08]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.40_nozzle_0.8.json
[single]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_common.json
[common]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_common.json
[config]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp
[flow]: https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/Flow.cpp
[manual]: https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf
[infill]: https://help.prusa3d.com/article/infill_42
[layers]: https://help.prusa3d.com/article/layers-and-perimeters_1748
