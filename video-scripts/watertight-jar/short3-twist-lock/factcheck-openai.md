# Fact-check: A Twist-Lock Jar With a Gasket Pocket

## 1. Overall verdict

The Short's bayonet explanation is supported by Layerling's documentation, and its dimensions and full-video promise agree with companion.md. The 0.3 mm overlap is arithmetically consistent with the companion's design, but it is not a measurement of the printed gasket's compression. Before release, fill the real-demonstration blanks from evidence, complete the pocket graphic, and identify the overlap as nominal geometry.

Reviewed on December 1, 2026. Scope: all narration and proposed visuals in script.md; companion.md was used only for consistency and coverage, without searching for the published video or independently fact-checking the companion. Setup headers were excluded. No CAD model, footage, physical samples or test records were supplied; no slicer, printer or physical experiment was run.

**Finding totals: 1 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**

## 2. Findings ordered by severity

### 1. Demonstration claims remain unverified and unfinished

**Script:** THE POCKET: “With a gasket in the cap, it couldn't push down far enough to lock.” Also “[TWIST: one line on how it felt to close.] [TEST-B: one line on the water test.]” and the visual “Real towel result.”

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Status: UNVERIFIABLE as a real demonstration.**

**Why:** The supplied files do not establish what actually happened with these prints. The interference is plausible from the stated geometry, but that does not verify a past physical attempt, closure feel or leakage result. The companion also retains result placeholders, so it cannot supply the missing observations. This is a completion requirement, not evidence that the jar failed.

A towel can reveal escaped water during the stated test. It cannot measure gasket compression, prove the leak came from the gasket rather than another part, or establish long-term reliability. Prusa's own experiments found different outcomes across seals, models and test conditions; those results are not evidence for this particular jar.

**Replacement wording:** Keep the original past-tense sentence only if the physical attempt is documented. If it describes design reasoning instead, use: “The gasket needs room for the cap to reach its locking position.”

Fill the two blanks from the actual recording. Examples, to use only when supported:

- If it closed easily: “It clicked shut without much effort.”
- If the towel stayed dry: “After [actual duration] upside down, I couldn't see any water on the towel.”
- If it leaked: “After [actual duration] upside down, water showed on the towel.”

**Visual replacement:** Show the actual towel and elapsed time. Retain the companion's qualification: “QUICK CHECK, NOT A LONG-TERM TEST.” Do not substitute a staged dry towel or infer seal compression from it.

**Evidence and sources:** Local supplied script.md, THE POCKET; companion.md, THE TEST and WHICH ONE, are script evidence, not experimental records. [Prusa Research, Watertight 3D printing part 2, Sealing and Testing sections](https://blog.prusa3d.com/watertight-3d-printing-part-2_53638/) is a manufacturer-authored report of its own experiments, published as a blog article, not a peer-reviewed study. No public URL can authenticate the missing demonstration.

### 2. The pocket graphic omits the cutter height and coordinate reference

**Script:** “So I cut a pocket: a cylinder seventy point two millimeters across, switched to Hole, one and a half millimeters into the inside of a three millimeter top.” Visual: “Cylinder 70.2, Hole, Elevation 1.5, Group with the cap.”

**Grade: SHOULD FIX**  
**Label: CALCULATION**

**Why:** The stated pocket depth is consistent, but elevation alone does not specify the cutting cylinder's height or the face being cut. The companion supplies a 1.7 mm-tall cutter and a cap lying top down. For a top plate spanning 0 to 3 mm above the base workplane, a cutter spanning 1.5 to 3.2 mm removes the inner 1.5 mm and leaves the outer 1.5 mm. The Short's abbreviated graphic omits the information needed to reproduce that geometry reliably.

**Replacement wording:** “I cut a seventy point two millimeter pocket, one and a half millimeters deep, into the cap's three millimeter top.” This can replace the original sentence while the graphic carries the cutter setup.

**Visual replacement:** Show the cap top down on the base workplane and the cutter centered on it. Label “CYLINDER: Ø70.2 mm × 1.7 mm HIGH,” “BOTTOM: 1.5 mm ABOVE BASE WORKPLANE,” then “HOLE → GROUP.” In section, label “POCKET DEPTH: 1.5 mm” and “TOP LEFT: 1.5 mm.”

**Evidence and sources:** companion.md, GASKET POCKET, provides the design dimensions; independent arithmetic appears below. [Layerling, Solids and holes](https://layerling.com/guide/solids-and-holes.html) is official documentation confirming that grouped holes subtract intersecting material and a partial-depth hole makes a pocket. [Layerling, Measuring and notes](https://layerling.com/guide/measuring-and-notes.html) is official documentation for height above the workplane. The exact English UI label “Elevation” was not independently located in the inspected documentation; use the recorded UI's actual label if presenting a menu field rather than an explanatory overlay.

### 3. Identify the 0.3 mm overlap as a design value

**Script:** “Now a thin ridge on the rim overlaps the gasket by about three tenths of a millimeter when it's locked.” Visual label: “~0.3 mm overlap locked”.

**Grade: SHOULD FIX**  
**Label: CALCULATION**

**Why:** The arithmetic checks out using the companion's gasket thickness, ridge projection, pocket depth and axial clearance. However, the companion explicitly calls it nominal overlap, while the Short drops that distinction immediately before real closure and water-test footage. An undeformed CAD intersection is not a measurement of how much the printed gasket compresses. Actual dimensions, seating and deformation would need separate evidence.

**Replacement wording:** “In the design, the rim's thin ridge overlaps the gasket by about three tenths of a millimeter when locked.”

**Visual replacement:** “NOMINAL OVERLAP: ~0.3 mm LOCKED.” Add a compact design callout: “GASKET 1.5 mm · RIDGE PROJECTION 0.6 mm · HEIGHT GAP 0.3 mm.” Show the overlap along the jar's axis. Do not label it measured squeeze or animate the undeformed intersection as a measured material response.

**Evidence and sources:** companion.md, THE SQUEEZE and the design specification; independent calculation below. [Layerling's bayonet documentation](https://layerling.com/guide/edges-and-hollowing.html) documents the height clearance. [Parker Hannifin, Edge-Bonded Gasket Sealing Technology](https://discover.parker.com/edge-bonded-integral-seal-technology) is manufacturer technical documentation explaining designed elastomer compression and contact. Parker's product is a different seal construction; it supports the general distinction, not this printed gasket's performance.

### 4. “Same place every time” can be made more precise

**Script:** “A twist-lock cap stops in the same place every time you close it. That's handy for a seal, but only if you leave room for the gasket.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**

**Why:** The fixed-stop explanation is sound for this design. The loose phrasing could nevertheless imply an exact three-dimensional position or a guarantee about every twist-lock design. A rotational stop does not eliminate the height clearance used in the overlap calculation. This is a precision improvement, not grounds to reject the basic explanation.

**Replacement wording:** “This twist-lock cap turns to a fixed stop. That's handy for a seal, but the gasket still needs room.”

**Visual:** “PUSH · TWIST · LOCKED” can stay. Show a rotational stop without implying zero axial movement.

**Evidence and source:** [Layerling's bayonet documentation](https://layerling.com/guide/edges-and-hollowing.html), official documentation, distinguishes the turn-ending stop from the cap's permitted vertical lift.

## 3. Claims that check out

| Claim or visual | Label | Check and evidence |
|---|---|---|
| Lid tool, Bayonet, Lugs 3 | OBSERVED FACT | These controls and the three-lug default are documented. [Official Layerling guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Jar lugs engage L-shaped cap slots; a ledge retains them | OBSERVED FACT | The proposed cutaway matches the documented mechanism. [Official Layerling guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Push down and twist 40 degrees with three lugs | OBSERVED FACT | Supported for the automatic turn setting used in companion.md. The angle is rotation about the jar axis from insertion to lock. Show “Turn: 0 (automatic)” if displaying settings. [Official Layerling guide](https://layerling.com/guide/edges-and-hollowing.html). |
| A small rib resists reverse rotation | OBSERVED FACT | This is the documented detent. “Resists” is appropriately limited; the real click still requires footage. [Official Layerling guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Cylinder, Hole, Group can make a pocket | OBSERVED FACT | The operation is correct when the cutter intersects only the intended material. [Official Layerling guide](https://layerling.com/guide/solids-and-holes.html). |
| Section view can show the pocket, gasket, ridge and locking geometry | OBSERVED FACT | It exposes model cross-sections without physically cutting the design. It does not itself simulate gasket deformation. [Official Layerling guide](https://layerling.com/guide/view-and-workplane.html). |
| 70.2 mm pocket diameter, 1.5 mm depth, 3 mm top and approximately 0.3 mm locked overlap | CALCULATION | All agree with the companion's relevant dimensions. Arithmetic is below; actual printed dimensions remain unverified. |
| “The full video compares it with a screw-top in a real water test” | OBSERVED FACT | Coverage matches companion.md, PROMISE, THE TEST and WHICH ONE. Those sections specify both jars and the towel comparison. The supplied text retains outcome blanks, so it confirms coverage rather than a particular result. No web search for the companion was performed. |

The closing request to like, share and subscribe is not a factual claim. The side-by-side jar visual is consistent with the comparison. There are no temperatures, so Fahrenheit-first formatting is not applicable. No unsafe action is specified in the Short's ordinary water demonstration, and it makes no food-safety or pressure-rating claim; no additional safety finding is warranted on this text alone.

## 4. Calculations rechecked

**Label for every row: CALCULATION.** These are independent checks of the Short's numbers using relevant design inputs from companion.md, not measurements or a broader fact-check of that video. Linear dimensions are millimeters; the pocket calculation assumes the cap's exterior top is on the base workplane.

| Check | Arithmetic | Result |
|---|---|---|
| Cutter's upper face | 1.5 elevation + 1.7 height | 3.2 mm above the workplane |
| Pocket depth through a 3 mm top | min(3, 3.2) − max(0, 1.5) | 1.5 mm removed |
| Top material remaining | 3 − 1.5 | 1.5 mm |
| Cutter extends beyond the inner top surface | 3.2 − 3 | 0.2 mm; cutter height is not pocket depth |
| Ridge projection above the original rim | 74.8 + 0.8 − 75 | 0.6 mm |
| Locked nominal overlap | ridge projection + gasket thickness − pocket depth − height gap = 0.6 + 1.5 − 1.5 − 0.3 | 0.3 mm |
| Pushed-down nominal overlap | 0.6 + 1.5 − 1.5 − 0 | 0.6 mm; 0.6 ÷ 0.3 = 2 times the locked value, matching the companion |
| Gasket inner diameter | 69.8 − 2 × 3.9 | 62 mm |
| Pocket-to-gasket clearance | 70.2 − 69.8 = 0.4 diametrically; 0.4 ÷ 2 | 0.2 mm per side when centered |
| Ridge lies beneath the gasket radially | Ridge inner diameter = 69 − 2 × 1 = 67; gasket radial span = 31 to 34.9; ridge radial span = 33.5 to 34.5 | Full nominal radial coverage when centered; 0.4 mm outer margin and 2.5 mm inner margin |
| Three-lug spacing versus locking turn | 360° ÷ 3 = 120° spacing; 40° ÷ 360° = 1/9 turn | Spacing and locking travel are different angles. The documented setting supplies 40°; lug count alone does not derive it. |

The overlap arithmetic assumes a seated, undeformed 1.5 mm gasket and the nominal axial positions described in companion.md. Neither the 0.3 mm number nor a dry towel establishes compression force, sealing pressure or uniform strain.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION — UNVERIFIABLE:** Whether the unpocketed printed cap actually failed to lock with this gasket, and whether the pocketed cap closes without forcing it. Show the relevant parts and closure attempt.
- **INTERPRETATION — UNVERIFIABLE:** The real click, closing effort, resistance to turning back and repeatability after several openings. Documentation establishes intended operation, not the performance of these prints.
- **CALCULATION — physical realization UNVERIFIABLE:** Printed pocket depth, remaining top thickness, gasket thickness and actual compression. Model inspection and dimensional measurements are needed; a section-view graphic only establishes nominal geometry.
- **INTERPRETATION — UNVERIFIABLE:** The water-test outcome and elapsed time. Use actual records, dry the exterior first, and show each jar's own towel. A wet towel alone does not locate the leak or isolate the pocket's contribution; a dry one establishes only no visible leakage detected under those conditions.
- **INTERPRETATION — UNVERIFIABLE:** Final graphics and recording accuracy. Only proposed visuals were supplied, so the displayed UI labels, selected automatic turn setting, cutter placement and filmed 40-degree travel cannot be checked against footage.

No forum or issue report was used as supporting evidence. Official documentation, the supplied scripts, independent arithmetic and the explicitly identified manufacturer experiment report are kept distinct throughout.
