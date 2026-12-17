# Fact-check: My Printed Jar Leaked. Here's Why.

## 1. Overall verdict

The reported leak-test sequence is plausible, and Bambu's published 68D hardness rating checks out. The central explanation needs correction: an unmarked ring and a wet towel don't prove that hand tightening failed to compress the TPU or that hardness caused the leak. Keep the observations, present the cause as a hypothesis, and distinguish a possible thread leak path from one actually demonstrated.

Reviewed on December 3, 2026. Scope: every narration section and its proposed visuals; the setup metadata was not treated as evidence of independent verification. The Facts and Footage notes were used only for internal consistency. The referenced `../Footage` directory was absent at the stated location, so no footage was viewed. No slicer, printer, or physical experiment was run. Sources below are primary manufacturer documentation and a standards publisher's public summary; no forum or issue report is used as proof.

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**

## 2. Findings, ordered by severity

### 1. Hardness is a plausible cause, not a demonstrated diagnosis

**Quoted section:** WHY: “When I checked the ring, there wasn't even a mark. This TPU is rated sixty-eight on the Shore D scale, which is hard for a gasket. Hand tightening couldn't squash it, so it couldn't fill the tiny gaps.” Visual: “TPU FOR AMS · 68D · TOO HARD TO SQUASH.”

**Grade: MUST FIX. Label: HYPOTHESIS.**

**Why:** The 68D rating is an **OBSERVED FACT** from Bambu's technical data sheet. The conclusion about this ring is unsupported. ASTM D2240 describes indentation hardness, which doesn't directly establish the compression of an installed gasket under an unspecified tightening force. Parker distinguishes lasting deformation after unloading from deformation under load. Therefore, no visible mark after opening doesn't establish zero compression while closed.

Parker also makes seal hardness selection dependent on pressure, tolerances, and surface finish. Its O-ring guidance supports these general principles, not a numerical specification for this printed ring. “Hard for a gasket” is too broad a suitability judgment without the seal design and load. The ridge might not reach the ring sufficiently, for example; that remains another **HYPOTHESIS**, not a finding about this jar. The card turns an uncertain explanation into a categorical material claim.

**Replacement narration:**

> When I checked the ring, I couldn't see a mark. This TPU is rated sixty-eight on the Shore D scale. It might be too stiff to seal in this design. But I haven't measured how much the ridge squeezes it.

**Replacement visual:** Keep the close-up as an observation. Use “TPU FOR AMS · 68D · TOO STIFF FOR THIS SEAL?” Do not animate zero deformation as an established result.

**Sources and evidence type:**

- Bambu Lab, *TPU for AMS Technical Data Sheet*, page 1: **manufacturer documentation**. https://store.bblcdn.eu/s8/default/0b83dc5419534babb4287686cb8c7375/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf
- ASTM D2240, public “Significance and Use,” section 4.1: **standards documentation**, not a measurement of this part. https://store.astm.org/standards/d2240
- Parker, *O-Ring Handbook*, sections 2.1, 8.6 and 8.24: **manufacturer engineering documentation**, covering selection, compression set and installed deformation. https://www.parker.com/content/dam/Parker-com/Literature/Praedifa/Catalogs/Catalog_O-Ring-Handbook_PTD5705-EN.pdf

### 2. Limit the explanation to this kind of screw closure

**Quoted line:** NO GASKET: “A thread needs a little gap to turn, and water can follow that gap round and round to the outside.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Why:** This is a reasonable simplified explanation for clearance in a straight-thread closure, but “a thread” generalizes to threaded joints with different sealing mechanisms. Swagelok distinguishes straight-thread connections, which use a separate sealing interface, from tapered-thread connections that seal at the threads with appropriate sealing provisions. The documentation establishes that distinction; it doesn't establish the exact geometry of this custom jar.

**Replacement narration:**

> On a lid like this, the threads hold the cap on. Gaps around them can let water escape without a separate seal.

**Visual correction:** Show the distinction between the thread and the rim's sealing surface. The spiral arrow may illustrate a possible route, subject to finding 3.

**Source and evidence type:** Swagelok, *Thread and End Connection Identification Guide*, pages 21 and 27: **manufacturer engineering documentation**. https://www.swagelok.com/downloads/webcatalogs/en/ms-13-77.pdf

### 3. The towel test does not identify the complete leak path

**Quoted line and visual:** TWO AND A HALF HOURS: “The water got out along the thread again.” NO GASKET visual: “a spiral arrow along the thread.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Status of this jar's claimed route: UNVERIFIABLE from the supplied material.**

**Why:** The production notes report water appearing along the thread. If the footage clearly shows that, it supports the visible exit location. A soaked towel alone cannot establish that water followed the illustrated spiral, or identify where it first crossed the intended seal. Prusa documents that printed container walls can also leak. The two-wall construction in the notes doesn't prove wall leakage, but the script's test hasn't excluded it. That is the relevant missing diagnostic limitation.

**Replacement narration if only towel wetness is visible:**

> This setup was still leaking.

**Replacement if close-up footage actually establishes the exit location:**

> I could see water escaping at the threads again.

**Replacement visual:** Label the spiral “POSSIBLE LEAK PATH.” Show it as an explanatory diagram, not as a tracked water route. Retain the wet-towel and wringing footage as evidence of collected liquid, not proof of the failure mechanism.

**Sources and evidence type:**

- Prusa, *Watertight prints*: **manufacturer documentation**, confirming that printed walls and geometry can leak. https://help.prusa3d.com/article/watertight-prints_112324
- Swagelok, *Thread and End Connection Identification Guide*, page 27: **manufacturer documentation**, supporting the distinction between threads and a separate sealing interface. https://www.swagelok.com/downloads/webcatalogs/en/ms-13-77.pdf
- `script.md`, Facts/Footage notes: **unverified creator report**, not independent observation and not a web source.

### 4. Mark the late checkpoint as approximate

**Quoted line and visual:** “After two and a half hours, it was soaked.” Caption: “2.5 HOURS.”

**Grade: OPTIONAL. Label: CALCULATION.**

**Why:** The listed times, approximately 1:22 PM to 3:58 PM, imply 156 minutes, or 2.6 hours. Two and a half hours is reasonable conversational rounding, but the numerical card looks more exact than the notes justify. This is a precision improvement, not a substantive error in the story.

**Replacement narration:**

> After about two and a half hours, it was soaked.

**Replacement visual:** “ABOUT 2.5 HOURS.”

**Evidence:** Arithmetic from the creator's approximate timestamps in `script.md`; shown below. **Source URL: none.** A public web source cannot authenticate the timing of this private experiment.

## 3. Claims that check out

| Claim or section | Label and evidence | Assessment |
|---|---|---|
| “This TPU is rated sixty-eight on the Shore D scale”; “TPU FOR AMS · 68D” | **OBSERVED FACT**, [Bambu technical data sheet, page 1](https://store.bblcdn.eu/s8/default/0b83dc5419534babb4287686cb8c7375/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf), manufacturer documentation | Correct published product name and rating. This does not authenticate the spool used or measure the printed ring. |
| Calling TPU for AMS “flexible TPU” | **OBSERVED FACT**, same Bambu documentation | Bambu describes this product as flexible. Flexibility and a relatively high hardness rating are not contradictory. |
| A gasket is intended to be squeezed at a sealing interface | **OBSERVED FACT**, [Parker handbook, sections 2.1 and 8.24](https://www.parker.com/content/dam/Parker-com/Literature/Praedifa/Catalogs/Catalog_O-Ring-Handbook_PTD5705-EN.pdf), manufacturer documentation | Sound general sealing principle. This jar's ridge geometry and actual engagement remain unverified. |
| Water can escape through gaps around a straight-thread closure without an effective separate seal | **INTERPRETATION** of [Swagelok, page 27](https://www.swagelok.com/downloads/webcatalogs/en/ms-13-77.pdf), manufacturer documentation | Mechanically supported as a possible route, with the limits in findings 2 and 3. |
| “About half an hour” for the no-gasket observation | **CALCULATION**, creator timestamps | The stated interval is 35 minutes. The wording is acceptable rounding; it is not a measured time of first leakage. |
| “Next, I'm trying a much softer TPU”; “NEXT: SOFTER TPU” | **OBSERVED FACT** that softer TPU grades exist: [Bambu X2D manual, printed page 114](https://csm.bblcdn.com/hub/7c58718aaa2e40edab56efb87419a96a.pdf#page=115), manufacturer documentation | The manual categorizes 68D as high hardness and 90A/85A as medium. The creator's future plan needs no factual correction; the actual next spool is unspecified. No promise of success is made. |

**INTERPRETATION, visual consistency:** The fill/cap/flip sequence matches HOOK; cap removal and a contrasting ring match THE GASKET; the dry and wet towel shots match the reported checkpoints. “1 MINUTE” matches its narration, and “2.5 HOURS” matches its narration subject to finding 4. The WHY card overstates the evidence as described in finding 1. A spool shot must depict the actual proposed softer material; the supplied text card avoids asserting an unidentified product. These are checks of the written visual plan, not verification of unseen images.

**INTERPRETATION, nonfactual language and safety:** “Looked like a win” expresses an initial impression that the following scene corrects. “Follow so you see if it holds” is an invitation, not a result claim. Testing over a sink is sensible spill containment; no dangerous procedure is specified. A leak test does not establish food safety, as [Prusa explicitly notes](https://help.prusa3d.com/article/watertight-prints_112324) in its manufacturer documentation, but this script does not claim food safety or instruct viewers to use the jar for food. No extra food-use warning is necessary for the described demonstration.

No narration or visual contains a temperature or angle, so Fahrenheit-first formatting and angle-reference consistency require no changes. The setup-only printer name, wall count, ring thickness, and modeling-tool attribution are not audience-facing claims in the reviewed narration or visuals.

## 4. Calculations rechecked

**CALCULATION.** Inputs below are creator-reported times, not independently authenticated measurements. Arithmetic was independently recomputed.

| Item | Arithmetic | Result and limit |
|---|---|---|
| No-gasket elapsed time | `(21 × 60 + 22) − (20 × 60 + 47) = 1,282 − 1,247` | **35 minutes**. This is 5 minutes beyond half an hour; “about half an hour” is reasonable. |
| Gasket elapsed time | `(15 × 60 + 58) − (13 × 60 + 22) = 958 − 802` | **156 minutes = 2 hours 36 minutes**. Approximate start/end times limit precision. |
| Decimal hours | `156 ÷ 60 = 2.6`; `2.5 × 60 = 150`; `156 − 150 = 6` | The reported checkpoint is about **6 minutes later** than exactly 2.5 hours. |
| One-minute checkpoint | `1 × 60 = 60 seconds` | The report says one minute, but no exact flip-to-lift elapsed measurement is supplied. Filename timestamps alone do not locate the flip within its clip. |

**INTERPRETATION:** A dry observation at one checkpoint and a wet observation later do not reveal the exact onset time or leakage rate. No amount of water lost is measured, so wringing out the towel supplies no numerical leakage rate. The unequal observation intervals also do not establish how many times better the gasket performed.

**CALCULATION limit:** No compression percentage or tightening force can be calculated from 68D and the setup's nominal 1.5 mm thickness alone. Installed dimensions and load are missing. Shore D is a hardness scale, not a percentage, and no numerical Shore A conversion is warranted from the script.

## 5. What cannot be verified without a real demonstration

The following are **UNVERIFIABLE** here. These are reported observations or proposed explanations, not findings that the creator's account is false.

| Narration claim | Label | Evidence needed |
|---|---|---|
| HOOK: the creator printed, filled, capped and inverted this jar on a paper towel | **INTERPRETATION** of the creator's report | The actual setup footage and identification of the tested jar. |
| NO GASKET: no gasket was fitted, and the towel was soaked at the reported checkpoint | **INTERPRETATION** of the creator's report | Interior-cap footage, timing record, and the towel observation; begin with a dry exterior and towel to exclude spilled fill water. |
| THE GASKET: a TPU ring was printed into the new cap in the same job | **INTERPRETATION** of the creator's report | Print record or time-lapse plus material identification. A finished black ring inside a blue cap alone doesn't establish material or manufacturing sequence. |
| ONE MINUTE / TWO AND A HALF HOURS: dry first, soaked later, and water wrung from the towel | **INTERPRETATION** of the creator's report | Actual checkpoint footage and elapsed timing. Record whether lifting disturbed the closure and how the jar was returned to the test. |
| WHY: a thin rim ridge is intended to press into the ring, which showed no mark | **INTERPRETATION** of the creator's report | Model cross-section or design dimensions, plus clear before/after close-ups. The general gasket principle is supported; this particular geometry is not verified. |
| WHY: hand tightening couldn't compress the gasket enough, causing leakage | **HYPOTHESIS** | Measure ridge-to-ring engagement and deformation under controlled tightening. A missing visible residual mark is insufficient. |
| Thread route versus wall, cap, or sealing-interface leakage | **HYPOTHESIS** | Observe the first emergence of liquid and test the body separately. An upright body-only test is useful but does not alone reproduce every condition of the inverted test. |
| NEXT: a softer TPU will seal better | **HYPOTHESIS**, offered as an experiment rather than promised in the script | Repeat with a specified softer material, comparable geometry, fill level, tightening procedure and observation period. Even improvement would not establish hardness as the only changed material property. |

These checks are production or follow-up evidence needs, not instructions to add a long technical explanation to the Short.
