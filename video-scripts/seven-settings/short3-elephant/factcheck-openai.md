# Fact-check: elephant foot compensation Short

## 1. Overall verdict

The Short's core explanation, setting name, menu location and six displayed preset values are supported by manufacturer documentation and Bambu Studio source files. It agrees with the supplied companion's bonus chapter, but should identify the preset scope on screen and distinguish an illustrated fit improvement from a demonstrated result. There are **0 MUST FIX, 2 SHOULD FIX and 1 OPTIONAL findings**; no unsafe instruction or temperature-format violation was found.

Reviewed on December 3, 2026. Scope: all narration and proposed visuals in `script.md`; setup metadata was not treated as evidence or instructions. `companion.md` was checked only for correspondence, not independently fact-checked or searched online. Repository links below refer to the mutable `master` branch as retrieved, not a verified installed release. No slicer, printer or physical experiment was run. No forum or issue report is used to establish a finding; the sources used are official documentation and manufacturer source code/configuration.

## 2. Findings ordered by severity

### 1. Make the numerical defaults' scope visible

**Grade: SHOULD FIX**  
**Label: INTERPRETATION, based on OBSERVED FACT**  
**Evidence type: manufacturer source code/configuration.**

**Script:** “In the standard profiles for most Bambu printers it's already set, at less than two tenths of a millimeter. On the A1 mini, it's zero.” The hook also says “on most Bambu printers it's already on.” The visual table lists “P3C 0.18 · P2S/X1C/P1P 0.15 · A1 0.075 · A1 mini 0.”

**Why:** All six numbers check out for the audited **0.20mm Standard, 0.4 mm nozzle** system profiles. These are process-preset values, not permanent properties of the hardware. The proposed table does not give units, nozzle size, layer-height preset or software version, although the companion explicitly requires that context on its panel shots. Five nonzero entries in a selected six-model table do not establish a majority of every Bambu model, every preset, or printers in use. That broader reading of “most” is **UNVERIFIABLE from this audit**, not proven false.

**Replacement narration:**

> There's a Bambu Studio setting for that, and many Bambu presets already use it.

For the later defaults sentence:

> These standard presets already use less than two tenths of a millimeter of compensation. The A1 mini preset has it set to zero.

**Replacement visual:** Keep the numbers. Add “0.20mm Standard · 0.4 mm nozzle · compensation in mm.” Caption the actual Bambu Studio version used for the capture. Do not invent a version from this source audit.

**Sources:** [P3C preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P3C.json), [shared 0.20 mm parent preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.20.json), [A1 preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20A1.json), [A1 mini preset](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20A1M.json). Individual inheriting profiles are linked in section 3.

### 2. The sliding lid needs a real test or an illustration label

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type: official documentation, supported by source code.**

**Script:** “Try a slightly bigger number, in small steps, and print a test.”  
**Visual:** “Lid catching at the bottom, then sliding on. Label: SMALL STEPS.”

**Why:** The spoken advice is reasonable. The proposed before/after visual, however, could imply that a particular adjustment has been shown to fix the fit. A slice preview shows the planned geometry; it does not reproduce the material spreading against the plate or measure whether two printed parts fit. Prusa's documentation explicitly distinguishes the preview from the physical squish. The companion also says physical fit needs a printed test and requires printed-result imagery to be real or labelled “Illustration.”

**Replacement narration:** No change needed.

**Replacement visual wording:**

> Show the lid catching, then sliding on. Label the animation “Illustration” and keep “SMALL STEPS.”

Alternatively, show a genuine before/after print test and identify the two compensation values actually used. Do not represent an animation or CLI slice as that test.

**Sources:** [Prusa's elephant foot documentation, especially the preview explanation](https://help.prusa3d.com/article/elephant-foot-compensation_114487), [Bambu's first-layer compensation implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintObjectSlice.cpp). Local comparison: `companion.md`, opening picture specification and SETUP.

### 3. Specify which bottom edge matters

**Grade: OPTIONAL**  
**Label: INTERPRETATION, based on OBSERVED FACT**  
**Evidence type: manufacturer source code.**

**Script:** “If a lid or a peg only catches at the very bottom edge, this is the number to look at.”

**Why:** The preceding first-layer explanation supplies useful context, so this is a clarification rather than a substantive error. “Bottom” must mean the edge printed against the build plate, which may differ from the bottom of the assembled lid. Bambu applies this correction to the first layer and disables it for an object printed on a raft. It cannot correct an unrelated interference higher up the part.

**Replacement narration:**

> If a lid or peg catches only at the edge printed against the plate, this is the number to look at.

**Replacement visual:** Mark the affected edge “PRINTED AGAINST THE PLATE,” and preserve that edge's identity when showing the assembled lid. No extra raft explanation is needed in this Short.

**Source:** [Bambu's slicing implementation, first-layer and raft conditions](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintObjectSlice.cpp).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence and source |
|---|---|---|
| First-layer squish can produce a wider base called elephant foot, interfering with a close fit. The squashed-layer diagram illustrates this. | **OBSERVED FACT:** Supported as the mechanism being explained; not a diagnosis of every catching lid. | Official manufacturer documentation: [Prusa](https://help.prusa3d.com/article/elephant-foot-compensation_114487). |
| “Elephant foot compensation shrinks the first layer a touch to make up for it.” | **OBSERVED FACT:** Accurate plain-language description of an inward correction to first-layer geometry. | Manufacturer source code: [setting definition](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp) and [slicing implementation](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintObjectSlice.cpp). |
| Advanced on, Quality > Precision, Elephant foot compensation. | **OBSERVED FACT:** Name, Advanced visibility and section placement match the code. The proposed panel label is correct. | Manufacturer source code: [PrintConfig.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp), [Tab.cpp](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/slic3r/GUI/Tab.cpp). |
| P3C: 0.18 mm. | **OBSERVED FACT:** Explicit override in its audited 0.20mm Standard profile for the 0.4 mm nozzle. P3C is a valid product name. | Manufacturer configuration: [P3C profile](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P3C.json); official [product announcement](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/). |
| P2S, X1C and P1P: 0.15 mm each. | **OBSERVED FACT:** All three inherit the shared 0.20 mm parent without an elephant-foot override. | Manufacturer configuration: [P2S](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P2S.json), [X1C](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20X1C.json), [P1P](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20P1P.json), [parent](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/fdm_process_single_0.20.json). |
| A1: 0.075 mm; A1 mini: 0 mm. | **OBSERVED FACT:** Both are explicit profile overrides. The mini profile's internal A1M name maps to “Bambu Lab A1 mini 0.4 nozzle.” | Manufacturer configuration: [A1](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20A1.json), [A1 mini](https://raw.githubusercontent.com/bambulab/BambuStudio/master/resources/profiles/BBL/process/0.20mm%20Standard%20@BBL%20A1M.json). |
| Increase slightly, in small steps, then print a test; “SMALL STEPS” label. | **INTERPRETATION:** Sensible trial for residual first-layer flare. A larger positive value requests more inward correction, subject to geometric safeguards. The script promises no exact increment or guaranteed result. | Manufacturer source code: [compensation algorithm](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/ElephantFootCompensation.cpp). |
| It is the bonus setting in the seven-settings video. | **OBSERVED FACT:** The supplied companion has seven numbered settings followed by “THE ONE ALREADY ON,” covering this setting, menu path, mechanism and the same values. No substantive Short/companion contradiction found. | Supplied local document: `companion.md`, SETUP and THE ONE ALREADY ON. Publication is accepted as user-provided context, not independently verified. |

**INTERPRETATION, visual and safety audit:** The hook's question mark is a reveal device, not a numerical claim. The diagram, panel and table agree with the narration subject to the findings above. The end card's full-video reference matches the supplied companion; “Like, share and subscribe” is a request, not a checkable factual claim. There are no angles, temperatures, hazardous modifications or instructions to touch hot or moving parts. Fahrenheit-first formatting is therefore not applicable. The only unsupported broad quantifier identified is the unrestricted reading of “most” discussed in finding 1.

## 4. Calculations rechecked

**CALCULATION:** The Short has no worked calculation, but its numerical comparisons and count can be independently checked:

| Check | Arithmetic | Result |
|---|---|---|
| “Two tenths of a millimeter” | 2 ÷ 10 = 0.20 mm | Correct. |
| P3C below that threshold | 0.20 − 0.18 = 0.02 mm | 0.18 mm < 0.20 mm. |
| P2S/X1C/P1P below that threshold | 0.20 − 0.15 = 0.05 mm | Each is below 0.20 mm. |
| A1 below that threshold | 0.20 − 0.075 = 0.125 mm | 0.075 mm < 0.20 mm. |
| A1 mini | 0 mm of requested compensation | Zero is not an active correction. |
| Majority within the displayed examples only | (1 P3C + 3 grouped models + 1 A1) ÷ 6 models = 5 ÷ 6 ≈ 83.3% | A majority of this selection, not a measured share of the whole range or installed printers. |
| Seven settings plus the bonus | 7 + 1 = 8 topics | Calling it a bonus in a seven-settings video is internally consistent. |

The numerical inputs come from the configuration files linked in section 3; the topic count comes from `companion.md`. The 0.20 mm preset name describes layer height, while the displayed compensation values describe an XY correction. Their shared unit does not make them the same quantity. Neither narration nor visuals claim an exact resulting printed width, so no such measurement can be calculated from this script.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE for the depicted part:** Elephant foot is the actual cause of this particular lid or peg catching. The script supplies no part, dimensions or measurements. Its generic “can catch” explanation is supported, but the example needs inspection.
- **HYPOTHESIS; UNVERIFIABLE without printing:** A particular increase makes that lid slide on. Compare otherwise identical prints at the original and adjusted values, with the same mating part and print orientation. Check the flare and width at the plate-contact edge versus the wall above. A fit test demonstrates fit for that pair; it does not independently measure the compensation distance or prove the cause.
- **INTERPRETATION; demonstration limitation:** A real slice can show a changed first-layer outline but cannot establish physical squish or successful assembly. See the [official preview explanation](https://help.prusa3d.com/article/elephant-foot-compensation_114487). For very small pegs, also check whether the outline changes at all: Bambu's [algorithm](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/ElephantFootCompensation.cpp) can reduce or skip correction on small or narrow geometry. This is a confirmed implementation limit, not evidence that the proposed example fails.
- **OBSERVED FACT about the review materials:** Only visual directions were supplied, not finished graphics, software captures or printed footage. Their actual labels and outcomes remain **UNVERIFIABLE**. The captured application's version and selected preset must also be checked during production; the current repository alone cannot establish those details.
