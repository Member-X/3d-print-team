# Fact-check: nozzle detail Short

## 1. Overall verdict

The Short's general explanation is supported, and its groove labels, layer-height ratio and estimated time saving agree with the supplied companion script. It is not ready for final narration because the actual print observations remain blank and no model, screenshots or print footage were supplied to verify the project-specific results. Identify the 0.8 High Flow setup and its profile so viewers understand what the comparison actually tests.

Reviewed on November 30, 2026. Scope: all Short narration and visual directions, excluding setup headers; companion.md was used only for consistency and coverage. Evidence below is official documentation or manufacturer explanatory material unless identified as a supplied script; no forum/issue reports, source-code inspection or independent experiments underpin the verdict.

## 2. Findings, ordered by severity

### 1. Print results are unfinished, and the groove prompt assumes a particular outcome

**Script:** THE PRINTS: “Here's how they came out, side by side. [GROOVES-08: which grooves the 0.8 filled in.] [TEXT-08: the 0.8 lettering.] [0.4: one line on the 0.4 print.]” Related hook: “Then I printed it…”

**Grade: MUST FIX**

**Label: OBSERVED FACT** about the supplied document; **HYPOTHESIS / UNVERIFIABLE** for the proposed physical results. **Evidence type:** supplied script, not a demonstration.

**Why:** These are authoring placeholders, not checked observations. In particular, “which grooves … filled in” presupposes that some closed. The supplied companion's detail section also has placeholders, so it cannot corroborate the result. This does not establish that the prints were never made; it means their outcomes cannot be certified from these files. Public documentation cannot establish what happened to these particular prints.

**Replacement wording:** Use this neutral fill-in template only after checking the footage: “Here's how they came out. With the 0.8, [groove result] and [lettering result]. With the 0.4, [comparison].” Replace every bracket with a visible observation before recording. If none closed, say so. Preserve the hook's past tense only if both prints were actually completed.

**Visual correction:** Show the same groove positions and lettering on both identified prints at comparable magnification and lighting. Distinguish a partly narrowed groove from a completely closed one. Do not substitute CAD renders for the claimed printed result.

**Sources:** script.md, THE PRINTS and HOOK; companion.md, WHERE THE DETAIL WENT. No public source URL can verify these private results. Background only: [Prusa's manufacturer explanation of nozzle diameter and detail](https://blog.prusa3d.com/everything-about-nozzles-with-a-different-diameter_8344/).

### 2. Name the High Flow setup and make the layer-height choice explicit

**Script:** “Then I printed it with a 0.4 nozzle and a 0.8.” / “The 0.8 also uses twice the layer height…” / “The time it saved, two and a half hours on the estimate…”

**Grade: SHOULD FIX**

**Label: INTERPRETATION**, grounded in **OBSERVED FACT** from documentation and the companion. **Evidence type:** manufacturer product documentation, manufacturer explanatory article, supplied companion script.

**Why:** The companion identifies a 0.8 High Flow hot end and different slicer profiles, with 0.20 mm versus 0.40 mm layers. Bambu describes High Flow as a different melt-zone design supporting increased volumetric throughput. Prusa explains that nozzle diameter and layer height are separate settings within operating limits. These prints can demonstrate the combined setups' results, but cannot isolate nozzle diameter as the sole cause of detail loss or time savings. The existing “also uses” helps; naming the hardware and chosen profile completes the context without a lengthy caveat.

**Replacement wording, HOOK:** “Then I printed it with a 0.4 nozzle and a 0.8 High Flow, each with its own profile.”

**Replacement wording, THE PRINTS:** “I used twice the layer height on the 0.8, which makes the steps on those leaning rails more visible.” Use the visibility claim only if the close-up supports it.

**Visual correction:** Add compact labels: “0.4 mm nozzle | 0.20 mm layers” and “0.8 mm High Flow | 0.40 mm layers.” These values match the companion's supplied profile record; verify them against the actual saved slices before using them as footage labels.

**Sources:** [Bambu High Flow hot end product documentation](https://bambu-lab-jp.myshopify.com/en/products/bambu-high-flow-hotend-h2d); [Prusa on nozzle diameter versus layer height](https://blog.prusa3d.com/everything-about-nozzles-with-a-different-diameter_8344/); companion.md, WHY A BIGGER NOZZLE IS FASTER and its supplied profile record.

### 3. A slicer-preview reminder would make the groove demonstration more useful

**Script:** “So check thin walls before you swap nozzles.” Related visual: narrow grooves highlighted by Print check.

**Grade: OPTIONAL**

**Label: INTERPRETATION**, grounded in **OBSERVED FACT** from documentation. **Evidence type:** official Layerling user guide.

**Why:** A groove is a void; a thin-wall warning concerns surrounding solid material. Highlighted edges do not measure whether a groove will remain open. Layerling's check also excludes very small regions and sharp edges. The existing warning-versus-failure distinction is good and does not need hedging. A preview reminder would help viewers connect the CAD warning to the toolpaths.

**Replacement wording:** “So check thin walls, then preview the slice before printing.”

**Visual correction:** If adding a preview, show the actual sliced groove region. Do not label the CAD highlights as a prediction that specific grooves will close.

**Source:** [Layerling, Preparing for 3D printing](https://layerling.com/guide/printing.html), “Checking the print” and “Print analysis and layer view.”

## 3. Claims that check out

“Consistent” below means agreement between supplied scripts, not independent verification of a print or CAD model.

| Claim or visual | Label and evidence type | Result and source |
|---|---|---|
| Layerling is free and runs in a browser. | OBSERVED FACT; official product documentation. | Supported by [Layerling's homepage](https://layerling.com/). |
| The tool and selector are called “Print check” and “Nozzle.” It flags walls below a two-line threshold. | OBSERVED FACT; official user guide. | Supported by [Layerling's printing guide](https://layerling.com/guide/printing.html). This is its screening rule, not an exact calculation of two deposited perimeter widths. |
| “A warning doesn't mean it will fail.” | INTERPRETATION; slicer documentation. | Sound. Slicers can represent some thin features with one perimeter or adjusted widths. See [Prusa, Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748), “Detect thin walls” and “Perimeter generator.” This is general support, not a claim about these particular slices. |
| Grooves run from 0.4 to 1.6 mm; labels are 0.4 / 0.6 / 0.8 / 1.0 / 1.2 / 1.6 mm; lettering is raised on the front. | OBSERVED FACT about the supplied texts; script evidence only. | Internally consistent with companion.md, STAND TWO. The Short's opening visual matches its narrated endpoints. Actual geometry remains unverified. |
| The 0.4 shows no thin areas; the 0.8 highlights lettering and narrow-groove edges. | OBSERVED FACT about textual agreement; script evidence only. | Matches companion.md, PRINT CHECK WITH TWO NOZZLES. Actual panel output is unverified. “Nothing showed up” should refer to the thin-wall result; the files do not prove every other check was clear. |
| Twice the layer height makes layer stepping more visible on slanted rails. | OBSERVED FACT for the general relationship; documentation. CALCULATION for the ratio. | [Prusa's layer-height documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748) supports more visible layers at greater height. The companion specifies 0.20 and 0.40 mm. Actual visible steps need footage. |
| The full video covers the approximately 2.5-hour estimated saving. | OBSERVED FACT about companion coverage; supplied script. CALCULATION for the saving. | Yes: companion.md, WHAT THE SLICER SAID, gives truss estimates of 3 h 37 min and 1 h 6 min. The Short correctly says “estimate.” No search for the published video was performed. |
| Macro views and the closing side-by-side shot use the truss stand. | OBSERVED FACT about visual directions; supplied scripts. | Consistent with the narration and the companion's truss detail section. The Short requests no wave-print close-ups. |

**INTERPRETATION, safety and scope:** The Short gives no physical nozzle-removal procedure or instruction to touch hot parts, so no specific unsafe instruction needs correction. There are no temperature values requiring Fahrenheit-first conversion, and no numeric angles needing a common reference. “Like, share and subscribe” is a call to action, not a factual claim. No unsupported “always,” “never,” or population-wide performance claim appears; avoid adding one when filling the results.

## 4. Calculations rechecked

All entries are **CALCULATION**, independently recomputed from the stated inputs. Companion inputs are accepted only for consistency checking, not validated slicer measurements.

| Quantity | Arithmetic | Conclusion |
|---|---|---|
| Truss estimated saving | (3 × 60 + 37) − (1 × 60 + 6) = 217 − 66 = 151 minutes = 2 h 31 min. | Correct. “Two and a half hours” is reasonable rounding. |
| Difference from spoken rounded saving | 2.5 × 60 = 150 minutes; 151 − 150 = 1 minute. | No correction needed. |
| Layer-height ratio | 0.40 mm ÷ 0.20 mm = 2. | “Twice” agrees with the companion's settings. It is not a mandatory consequence of nozzle diameter. |
| Nozzle-diameter ratio | 0.8 mm ÷ 0.4 mm = 2. | The diameter doubles; this alone does not establish a speed or detail ratio. |
| Layerling screening thresholds | 2 × 0.4 mm = 0.8 mm; 2 × 0.8 mm = 1.6 mm. | Matches the documented rule. Do not interpret these as minimum printable groove widths. [Source](https://layerling.com/guide/printing.html). |
| Groove ladder | Minimum = 0.4 mm; maximum = 1.6 mm; span = 1.6 − 0.4 = 1.2 mm. Successive differences: 0.2, 0.2, 0.2, 0.2, 0.4 mm. | Six labels match the companion. The final interval is larger; neither script claims equal spacing in width. |

No additional numerical calculation is asserted in the Short. Calculations appearing only in the companion were not fact-checked.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE; claimed OBSERVED FACT:** Whether the author built this geometry and printed both versions. Need the actual model and print records. Web sources cannot verify authorship or these individual runs.
- **UNVERIFIABLE; claimed OBSERVED FACT:** Exact groove widths, placement and raised lettering. Need CAD measurements and identifiable model views. A nominal CAD width is not a measured printed width.
- **UNVERIFIABLE; claimed OBSERVED FACT:** The reported Print check highlights. Need a recording using the same model and selection at both nozzle settings, with the check refreshed. A clear thin-wall result must not be presented as proof that the entire object will print successfully.
- **UNVERIFIABLE; HYPOTHESIS until observed:** Which grooves close, narrow or stay open; text legibility; and visible rail steps. Need matched macro footage of both actual prints. Inspect the same lettering on each stand, not “0.4” on one against “0.8” on the other. Visual inspection can establish obvious closure or legibility; it cannot establish precise dimensional error without measurement.
- **UNVERIFIABLE; claimed OBSERVED FACT:** Actual profile settings and the underlying slicer estimates. Need the saved slices or screenshots. The subtraction is verified, but the input estimates are only documented in companion.md. Actual elapsed savings would require timed runs, although the Short appropriately claims only an estimate.
- **INTERPRETATION:** This demonstration can compare the two complete setups. Isolating nozzle diameter would require controlling layer height and other relevant settings; repeated prints would be needed before claiming a reliable general cutoff for detail preservation.

No slicer, printer or physical experiment was run for this review. No new physical outcomes have been supplied or inferred.
