# Fact-check: Why Printed Jar Lids Leak

## 1. Overall verdict

The Short's central explanation is sound: these threads provide fastening, while a compressed gasket supplies the intended seal. It is not ready to publish because the test results are blank and the opening presents a possible leak route as an established diagnosis. The companion covers both promised builds and agrees with the Short's design description; the remaining changes concern excessive tightening and an optional food-use clarification.

Reviewed every narration sentence and every visual direction in script.md, excluding setup headers. Used companion.md only to check coverage and consistency, without searching for the full video or independently fact-checking it. Web sources checked on December 1, 2026; no printer, slicer, CAD model or physical experiment was run.

**Finding count: 2 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL.**

## 2. Findings ordered by severity

### 1. Actual test results are missing

**Script:** THE FIX: “[NO-GASKET: one line on what the jar did without the gasket.] [TEST-A: one line on what it did with the gasket.]” Visuals require real before-and-after towel clips. “I printed a flat ring in TPU” also describes an actual production event.

**Grade: MUST FIX. Label: INTERPRETATION. Status: UNVERIFIABLE for the physical events and outcomes.**

**Evidence type:** Supplied script documents, with manufacturer-reported experiments as context. Both supplied scripts retain the relevant result placeholders, and no test footage or observations were supplied. Their agreement cannot confirm that either test happened or establish an outcome.

Fill these lines from the screw-top jar's actual results. The companion's THE TEST section identifies TEST-A as the screw-top and TEST-B as the twist-lock. Do not substitute the twist-lock footage for either half of this comparison. Show the elapsed time and identify each condition; otherwise a dry towel could represent only an immediate flip. Retain the companion's “QUICK CHECK, NOT A LONG-TERM TEST” card.

Calling TPU flexible does not establish gasket performance. Prusa reports that its own printed gaskets failed in its tested assemblies. That is a manufacturer blog reporting practical experiments, not a controlled study of this design, and does not establish that this gasket will fail.

**Replacement wording:** “Without the gasket, [observed result]. With it, [observed result] after [elapsed time].” Fill the brackets only from recorded observations. Keep “I printed” if the creator can substantiate it; otherwise use “The design uses a flat TPU ring.”

**Visual replacement:** “SCREW-TOP: WITHOUT GASKET / WITH GASKET · [actual elapsed time]” beside the corresponding real clips. Show both real outcomes, even if both leak.

**Sources:** Local script.md, THE FIX; companion.md, THE TEST and THE GASKET (supplied documents, no public URLs). [Prusa, Watertight 3D printing part 2, “Testing under normal (low) pressure”](https://blog.prusa3d.com/watertight-3d-printing-part-2_53638/).

### 2. The opening overstates what the demonstration establishes

**Script:** HOOK: “Here's where the water gets out.” THE GAP: “That gap winds round and round the jar, a spiral path from the inside to the outside.” Visual: blue helix labelled “possible leak path”.

**Grade: MUST FIX. Label: INTERPRETATION.** The proposed route is a **HYPOTHESIS** for this particular print; its actual flow path is **UNVERIFIABLE** from the supplied material.

**Evidence type:** Official CAD documentation and manufacturer engineering documentation. Layerling documents clearance in its screw-cap threads. Parker documents separate face seals for parallel threaded connections. Those support a plausible route through thread clearance, but neither diagnoses the creator's jar.

A section view reveals designed geometry, not flowing water. A wet towel detects escaped liquid but does not distinguish thread leakage from leakage through printed walls, the cap, or other defects. Even a successful gasket comparison cannot establish that water followed the entire drawn helix. Prusa's official watertight-print guidance confirms that the printed body itself can leak.

The later “water can follow it” and the visual's “possible” already use the right level of certainty. Make the opening and route description agree with them. This is a small correction to the Short, not a request to revise the published companion.

**Replacement wording:** “Here's one way water can get out.” Then: “That clearance follows the thread around the jar, making a possible spiral route to the outside.”

**Visual replacement:** Keep “possible leak path”. Draw the helix in the clearance between the parts, with its entrance connected to the jar interior and its exit outside the cap. Treat it as a schematic, not measured flow footage.

**Sources:** [Layerling user guide, “A lid for an open body,” Screw on](https://layerling.com/guide/edges-and-hollowing.html); [Layerling user guide, “Looking inside: the section view”](https://layerling.com/guide/view-and-workplane.html); [Parker Connector and Tubing Solutions Technical Guide, printed page 105, “Peripheral sealing of parallel threads”](https://www.parker.com/content/dam/Parker-com/Literature/Instrumentation-Products-Division-Europe/CTS-TECH-GUIDE-BOOK.pdf#page=107); [Prusa Knowledge Base, Watertight prints](https://help.prusa3d.com/article/watertight-prints_112324).

### 3. Remove the invitation to tighten without a limit

**Script:** “You can screw a printed cap on as tight as you like, and a jar can still leak upside down.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

**Evidence type:** Packaging supplier technical guidance and manufacturer-reported experiments. TricorBraun identifies excessive torque as a cause of closure stripping. Prusa reports damaging printed threads while trying to compress printed seals. These establish a practical failure risk, not a safe torque limit for this particular jar.

The intended claim, that a tightly closed cap can still leak, is supported. “As tight as you like” can nevertheless sound like permission to keep forcing it. It also conflicts in practical tone with the companion's SCREW-TOP SQUEEZE instruction to use hand tightening and avoid stripping the thread or crushing the gasket.

**Replacement wording:** “Even with a printed cap hand tight, a jar can still leak upside down.”

**Visual:** Show normal hand closure rather than tools or exaggerated force.

**Sources:** [TricorBraun, Why is my Closure Stripping on Application?](https://www.tricorbraun.com.au/why-is-my-closure-stripping-on-application); [Prusa, Watertight 3D printing part 2](https://blog.prusa3d.com/watertight-3d-printing-part-2_53638/). Companion.md, SCREW-TOP SQUEEZE, supplies the internal comparison.

### 4. Consider a brief food-use clarification

**Section:** THE FIX and CLOSE, where a working jar and gasket are presented without the companion's food-contact qualification.

**Grade: OPTIONAL. Label: INTERPRETATION.**

**Evidence type:** Official manufacturer documentation. Prusa explicitly distinguishes watertightness from food safety. The Short makes no food-safe claim, so this is an optional omission rather than a factual error. It is relevant because viewers may treat a jar that holds water as a drinking or food-storage container; the companion's TIPS section already addresses both filaments.

**Replacement wording:** Use a short on-screen addition without lengthening the narration: “Watertight doesn't mean food safe.”

**Source:** [Prusa Knowledge Base, Watertight prints](https://help.prusa3d.com/article/watertight-prints_112324). Companion.md, TIPS, confirms that the longer script includes the qualification.

## 3. Claims that check out

| Claim or visual | Label and evidence type | Assessment and source |
|---|---|---|
| A tightly closed threaded jar can still leak. | OBSERVED FACT, manufacturer documentation; application to this jar is INTERPRETATION. | Separate sealing surfaces are used in parallel threaded connections. This supports “can”, without predicting the actual test. [Parker, printed page 105](https://www.parker.com/content/dam/Parker-com/Literature/Instrumentation-Products-Division-Europe/CTS-TECH-GUIDE-BOOK.pdf#page=107). |
| “Cut the jar in half in Layerling's Section view.” | OBSERVED FACT, official software documentation. | The tool is named “Section view” and displays a planar cut through the model. In this visual context, “cut” is acceptable shorthand for a display operation. [Layerling guide](https://layerling.com/guide/view-and-workplane.html). |
| The cap's thread fits the jar's groove with clearance so it can turn. | OBSERVED FACT, official software documentation. | Layerling describes matching external and internal screw threads and radial room controlled by “Gap per side”. This supports the nominal CAD explanation, not a measured uniform gap in the tightened print. [Layerling lid guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Tightening these threads alone is not a reliable seal; the gasket performs the sealing role. | INTERPRETATION, supported by manufacturer engineering documentation. | Appropriate for the described clearance-fit, gasketed design. No need to add exceptions about other thread types. The thread also supplies the force that compresses the seal. [Parker, printed page 105](https://www.parker.com/content/dam/Parker-com/Literature/Instrumentation-Products-Division-Europe/CTS-TECH-GUIDE-BOOK.pdf#page=107). |
| TPU is a flexible filament. | OBSERVED FACT, manufacturer technical data sheet. | Bambu describes the companion's TPU for AMS as flexible, with Shore hardness 68D. This verifies the material description, not the printed ring's sealing performance. [Bambu TPU for AMS technical data sheet, page 1](https://store.bblcdn.eu/s8/default/0b83dc5419534babb4287686cb8c7375/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf). |
| Flat ring, thin rim ridge, and black gasket visual match the full video. | OBSERVED FACT, supplied script document. | Companion.md, THE GASKET and SEALING RIDGE, describes that construction; its gasket visual specifies black. Actual fabrication and compression remain unverified. |
| “The full video builds the jar and a twist-lock version”. | OBSERVED FACT, supplied script document. | Companion.md includes PART 2 THE SCREW-TOP JAR and PART 3 THE TWIST-LOCK JAR, including BAYONET and GASKET POCKET. No contradiction in names or coverage. |
| “Free in your browser.” | OBSERVED FACT, official product documentation. | Layerling describes itself as free and browser-based. This reasonably refers to designing the jars, not free filament or printing. [Layerling support page](https://layerling.com/support.html?lang=en). |

The hook's “WHY DOES IT LEAK?” text is a question, not an additional result claim. The closing shot of both inverted jars matches the companion's planned comparison, but the real towels must show the real outcomes. “Like, share and subscribe” makes no factual claim. No other unsupported frequency claims, false categories, wrong product names, or narration-versus-visual numbers appear in the reviewed Short.

## 4. Calculations rechecked

**Label: CALCULATION.** There are no numerical scientific claims, dimensional calculations, measured angles, pressure ratios, or temperature conversions in the Short's narration or visual labels. Consequently, there is no claim arithmetic to redo; importing and checking the companion's dimensions would exceed the requested scope.

No temperatures appear, so the Fahrenheit-first requirement is satisfied without changes. No angle-reference or unit inconsistencies occur. The section timestamps are editing cues, not measured test durations; they cannot fill the missing elapsed test time.

## 5. What cannot be verified without a real demonstration

All items below are **UNVERIFIABLE** from the supplied scripts and public documentation:

- **INTERPRETATION, creator evidence required:** Whether the creator printed the stated TPU ring, added the ridge, assembled the shown parts, and filmed the specified tests. The scripts describe these events but do not document their completion.
- **HYPOTHESIS, physical test required:** Whether the screw-top leaks without the gasket, whether it stays dry with it, and how the twist-lock performs. Use the same screw-top specimen for the gasket comparison, a dry exterior, fresh dry towels, equal fill and equal observation time. Report visible wetness or dryness for that interval, not an unmeasured leak rate or permanent watertightness.
- **HYPOTHESIS, additional flow evidence required:** Whether water actually travels through the thread clearance and follows the complete illustrated helix. A towel comparison alone cannot resolve this. Direct observation that separates the closure from wall leakage would be needed to support a more specific diagnosis.
- **HYPOTHESIS, physical inspection or measurement required:** Whether the ridge presses into this printed gasket continuously enough to seal. CAD geometry can illustrate intended contact; it does not establish actual deformation, compression force or sealing reliability. A successful gasket test would also not isolate the ridge's benefit without a comparable test lacking the ridge.
- **INTERPRETATION, broader testing required:** Whether any observed seal survives repeated opening, longer storage, transport or other conditions. Keep the result limited to the demonstration; a single inversion test does not establish those properties.

These are evidence limits, not claims that the proposed design cannot work. No forum or issue-report evidence was used to establish a finding; the Prusa experiment report is explicitly treated as manufacturer blog evidence rather than a general proof.
