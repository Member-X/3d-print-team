# Fact-check: Print a Stencil for Paint, Spray or Cake

## 1. Overall verdict

The Short's printing and painting advice is broadly supported, and its promise about the full video's letter-center explanation matches companion.md. Before publication, make the food-contact advice actionable and restore the instruction to follow the spray paint label. The proposed labels agree with the narration, but the actual BOOK model, finished prints and stock footage were not supplied for verification.

Scope: All [NARRATION] text and proposed [VISUAL] content in script.md were reviewed. Setup headers were excluded. companion.md was checked only for coverage and consistency, without searching for or independently fact-checking the published video. Web sources were checked on December 15, 2026. No slicer, printer or physical experiment was run.

## 2. Findings ordered by severity

### 1. Give viewers a usable food-contact decision

**Grade: MUST FIX**  
**Label: INTERPRETATION**, based on **OBSERVED FACT** from manufacturer safety documentation and FDA consumer documentation.

**Script:** HOOK: “A 3D printed stencil works for paint, spray paint, even powdered sugar on a cake.” USE: “The sugar touches the stencil too, so check your filament and printer first.” Visual: “CHECK FOOD SAFETY.”

**Why:** Sugar stenciling is real, and the warning correctly recognizes food contact. However, “check your filament and printer” does not tell a beginner what would make the finished stencil suitable. Prusa identifies additives, nozzle materials and cleaning of printed surfaces as considerations; a PLA or PETG name alone does not settle them. FDA describes safety assessment in terms of the substance's intended use and migration into food. Neither source certifies this unspecified printed stencil.

This is an incomplete safety instruction, not evidence that brief contact with dry sugar is necessarily dangerous. Do not replace it with an unsupported claim that every print is unsafe, or that a different nozzle alone makes a print food-safe. The Short needs a clear fallback when suitability cannot be established.

**Replacement wording:**

HOOK: “A 3D printed stencil works for paint and spray paint. For powdered sugar, it needs to be suitable for food contact.”

USE: “Can't confirm your finished print is suitable for food contact? Use a purpose-made cake stencil.”

**Visual replacement:** “SUGAR: USE A FOOD-CONTACT STENCIL.” Show a cake stencil intended for that use; do not imply the unspecified BOOK print has been verified for food contact.

**Sources:** [Prusa: Food safe FDM printing](https://help.prusa3d.com/article/food-safe-fdm-printing_112313) (manufacturer documentation, especially Materials, Application and Nozzle); [FDA: Food-contact substances, information for consumers](https://www.fda.gov/food/food-ingredients-packaging/food-packaging-other-substances-come-contact-food-information-consumers) (official documentation). The existence of sugar stenciling is independently supported by [Designer Stencils' manufacturer tutorial](https://www.youtube.com/watch?v=Snhi6QftNKc) (tutorial description reviewed; not a verification of a 3D printed stencil).

### 2. Restore the spray paint label instruction

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**, based on **OBSERVED FACT** from paint-manufacturer application and safety documentation.

**Script:** “With spray, a few light coats beat one heavy one, outside or somewhere well ventilated.” Visual: “LIGHT COATS.”

**Why:** Both light coats and ventilation are supported. The omission is product-specific safety instructions: ventilation does not address ignition sources, skin and eye exposure, or every product's required precautions. Krylon directs users to the can and separately warns against sparks and flames. The companion includes “follow what the can says,” so this fix restores useful guidance already present in the full script without adding a lengthy safety lecture.

**Replacement wording:** “With spray, use light coats outdoors or with good ventilation, and follow the can's safety instructions.”

**Visual replacement:** “LIGHT COATS · FOLLOW THE CAN.” Keep the spraying location consistent with the ventilation advice and free of visible ignition sources.

**Sources:** [Krylon: How to Spray Paint](https://www.krylon.com/en/how-to/how-to-spray-paint) (manufacturer application documentation); [Krylon: Spray Paint Safety Tips & Requirements](https://www.krylon.com/en/how-to/resources/spray-painting-safety) (manufacturer safety documentation).

**Finding totals:** 1 MUST FIX, 1 SHOULD FIX, 0 OPTIONAL. No additional wording hedges are needed for the supported general advice below.

## 3. Claims that check out

| Script claim or visual | Label and result | Evidence and limits |
|---|---|---|
| A printed stencil can be used with paint or spray. | **OBSERVED FACT:** Supported as a general application. | [Prusa's printed-stencil tutorial](https://cdn.blog.prusa3d.com/airbrushing-tricks-with-3d-printed-stencils_136901/) documents airbrushing with printed masks. This is a manufacturer-authored blog/tutorial with examples, weaker than a controlled study. [Fit and Fun's stencil instructions](https://www.fitandfunplayscapes.com/hubfs/Reusable%20Stencils%20General%20Paint%20and%20Prep%20Instructions%202021.pdf) cover liquid and spray paint, but do not validate this print or every solvent/material combination. |
| “Print it flat on the plate”; “try about one millimeter thick and test it”; “PRINT IT FLAT · TRY ~1 MM.” | **INTERPRETATION:** Reasonable trial instructions, not an established optimum. | [Stenciled's product guide](https://stenciled.app/3d-printed-stencil/) recommends flat printing and 0.8–1.2 mm for a stiff stencil. This is vendor guidance with no controlled validation reported, so it is supporting evidence rather than a standard. Prusa's tutorial uses much thinner stencils for other applications, confirming that thickness depends on use. “Try” and “test” already express the necessary qualification. |
| “A thinner stencil hugs the surface, so paint has less room to creep under.” | **OBSERVED FACT** for the documented general principle; **INTERPRETATION** when applied to this print. | [Stencils Online's material guidance](https://www.stencilsonline.com/mylar-stencil-material/) explains closer contact with thinner stencils. Prusa's printed-stencil tutorial recommends thinner prints for conforming to curves. Neither establishes a measured reduction in bleeding for BOOK; the Short claims no numerical improvement. |
| “PLA stays stiff for straight letters. PETG bends a little more”; “PLA STIFF · PETG BENDS”; try thinner PETG on a pot. | **OBSERVED FACT** for the ordinary-material comparison; **INTERPRETATION** for the suggested pot application. | [Prusament PETG](https://prusament.com/materials/prusament-petg/) (manufacturer product documentation) explicitly compares PETG's greater flexibility with PLA. [UltiMaker's comparison](https://ultimaker.com/learn/petg-vs-pla-vs-abs-3d-printing-strength-comparison/) (manufacturer blog, explanatory evidence rather than an independent study) supports the stiffness distinction. No claim about all modified grades or a quantified bending difference is needed. |
| “Lay it bed side down and tape it flat”; “TAPE IT.” | **INTERPRETATION:** A consistent orientation instruction for this design, with supported fastening advice. | companion.md, THE SETTINGS, explicitly establishes bed side down and locates bottom bridges against the work. [Cutting Edge Stencils' tutorial](https://www.cuttingedgestencils.com/blogs/painting-tips-and-tricks-from-pros/how-to-stencil-a-corner-with-cutting-edge-stencils) uses tape to position stencils (manufacturer blog/tutorial). This is not a claim that every build-plate finish produces a perfect paint seal. |
| “Use very little paint and dab straight down”; “DAB STRAIGHT DOWN.” | **OBSERVED FACT:** Supported application advice. | [Cutting Edge Stencils' FAQ](https://www.cuttingedgestencils.com/pages/wall-stencil-cutting-edge-stencils-faq) recommends removing excess paint and avoiding pressure that pushes paint underneath. Its [corner tutorial](https://www.cuttingedgestencils.com/blogs/painting-tips-and-tricks-from-pros/how-to-stencil-a-corner-with-cutting-edge-stencils) specifies straight up-and-down pouncing. Evidence: manufacturer documentation and a manufacturer blog/tutorial, not a comparative study. |
| Light spray coats and outdoor or well-ventilated application. | **OBSERVED FACT:** Both are supported. | [Krylon application instructions](https://www.krylon.com/en/how-to/how-to-spray-paint) and [safety instructions](https://www.krylon.com/en/how-to/resources/spray-painting-safety). Finding 2 concerns missing guidance, not an error in these claims. |
| Sugar can be sifted through a stencil onto cake, and contacts the stencil. | **OBSERVED FACT:** Supported technique. | [Designer Stencils' powdered-sugar tutorial](https://www.youtube.com/watch?v=Snhi6QftNKc), a manufacturer's instructional-video description. It supports the use of culinary stencils, not the safety of an unspecified printed object. See finding 1. |
| “The full video shows how to keep letters like O and B from losing their middles.” | **OBSERVED FACT:** Confirmed in the supplied companion text. | Local source: companion.md, WHY LETTERS FALL OUT, WHERE IT IS AND FIRST RUN, and THE SETTINGS. These sections explicitly discuss O and B islands and adding bridges. Evidence is the supplied script, not source code or an inspection of the published video; no web URL is applicable. |

**Visual and companion consistency — OBSERVED FACT / INTERPRETATION:** All four proposed visual blocks were checked against their narration. PAINT · SPRAY · SUGAR matches the hook, subject to finding 1. The print labels match the stated orientation, trial thickness and relative material behavior. The use labels match the techniques, subject to the two safety edits. BOOK with bridges matches the close and companion's example. The actual images and slice preview are unavailable, so their execution remains unverified.

The Short repeats the companion's approximately 1 mm spoken starting point. The companion's 1–2 mm visual range includes 1 mm, so the Short does not contradict it. The names BOOK, PLA and PETG agree. No Short claim promises coverage of another topic absent from companion.md, and no additional numerical or orientation contradiction was found. The companion's other technical claims were not fact-checked.

## 4. Calculations rechecked

**CALCULATION:** The Short contains no derived totals, percentages, layer counts, bend angles or temperature conversions. Its only explicit dimension is the trial thickness.

- Narration-to-label comparison: one millimeter = 1 mm; difference from the label's nominal value = 1 mm − 1 mm = 0 mm. “About” and “~” both mark approximation.
- Companion comparison: 1 mm lies within 1–2 mm because 1 ≤ 1 ≤ 2. The Short's nominal value equals the lower endpoint; it does not promise that the entire range behaves identically.

**OBSERVED FACT, supplied text:** There are no temperatures in the Short, so the Fahrenheit-first requirement has no violations. There are no numerical angles or conflicting angular reference frames. “Dab straight down” is a technique instruction, not a quantified angle measurement. No arithmetic from the companion's unrelated sections was added to this review.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE for this object:** The proposed approximately 1 mm BOOK stencil will print successfully, release intact, retain its centers and produce clean lettering. A CAD view or slicer preview can show geometry or planned paths, but cannot establish physical strength, flatness or paint performance. “Here's the BOOK stencil, ready to print” is therefore not independently verified from the supplied text.
- **HYPOTHESIS — UNVERIFIABLE for this comparison:** The selected thinner print will conform better and bleed less on the selected pot. A useful comparison would keep the pattern, material, surface, fastening, paint load and technique constant while changing thickness. A separate same-thickness PLA/PETG comparison can examine material effects. Changing both material and thickness together cannot identify which caused a difference. A single attractive result demonstrates feasibility for that setup, not a general reduction in bleeding.
- **INTERPRETATION — UNVERIFIABLE from ordinary footage:** Suitability for food contact cannot be established by showing sugar pass through a print. Relevant material/process documentation and, where necessary, appropriate testing are needed. A successful cake decoration is not a food-safety test. See the FDA and Prusa sources in finding 1.
- **OBSERVED FACT, supplied materials — UNVERIFIABLE production details:** No final render, model, slice output or identifiable Pexels clip URLs were supplied. The footage's material, technique, credits and match to the proposed labels cannot be confirmed. Stock footage can illustrate stenciling, but cannot demonstrate that this printed BOOK stencil was tested. The end-card link's destination also cannot be checked from the script alone.

No forum or issue reports were used to establish a verdict. Manufacturer blog/tutorial evidence is identified above and is not presented as a controlled study.
