# Fact-check: Where to Find 3D Models to Print (Short)

## 1. Overall verdict

The Short is substantially accurate, including Thingiverse's 2008 launch and its acquisition by MyMiniFactory in 2026. One correction is required: the slicer compatibility claim and graphic overpromise, and should distinguish importing model geometry from transferring print settings. The supplied companion supports the first-week-guide promise and agrees with the Short's overlapping claims, although it repeats the same compatibility wording.

Reviewed December 19, 2026. Scope: every factual assertion in the Short's narration and its specified graphics; setup headers excluded. The companion was read only for coverage and consistency, not independently fact-checked or searched for online. **Finding count: 1 MUST FIX, 0 SHOULD FIX, 0 OPTIONAL.**

## 2. Findings ordered by severity

### 1. MUST FIX: narrow the compatibility promise and correct the graphic

**Quoted narration:** “Any slicer can open an STL, and most can open 3MF files too. So a Bambu owner can print from Printables, and a Prusa owner can print from MakerWorld.”

**Quoted visual:** “STL + 3MF OPEN IN ANY SLICER.”

**Labels:** **OBSERVED FACT** for the documented capabilities and limitations; **INTERPRETATION** for the misleading implication and severity.

**Evidence type:** manufacturer documentation, standards-body compatibility documentation, and manufacturer technical guidance. Prusa's GitHub import matrix is repository documentation, not a source-code execution or a test of an installed release.

**Why:** The graphic changes the narration's “most” for 3MF into “any,” creating a direct internal inconsistency. PrusaSlicer and Bambu Studio document STL and 3MF support, but checking those products does not establish that every slicer accepts STL or that every 3MF works everywhere. The 3MF Consortium lists different levels of extension support, and explicitly says its compatibility entries are vendor-reported rather than independently verified. The literal “any” claim is **UNVERIFIABLE as a universal**, and the sources do not establish a denominator for “most.”

More importantly, importing a model and importing its complete print profile are different capabilities. Prusa's technical explanation warns that settings may not transfer between slicers; its repository documentation specifically describes importing Bambu Studio 3MF geometry without PrusaSlicer configuration. These sources support the cross-brand examples, provided the model is prepared with suitable settings for the destination printer. They do not support universal transfer of ready-to-print projects. This qualification is particularly useful immediately after mentioning Handy's integrated workflow.

**Replacement narration for the whole paragraph, including “You're not stuck…”:**

> You're not stuck with your printer's own site. Bambu Studio and PrusaSlicer open STL and 3MF files, though 3MF settings may not transfer. Bambu owners can use Printables, and Prusa owners can use MakerWorld. Slice for your printer.

**Replacement graphic:**

> STL + 3MF: BAMBU STUDIO / PRUSASLICER
>
> SLICE FOR YOUR PRINTER

This replaces 38 spoken words with 38, using sentences no longer than 15 words. The two specific slicers avoid unsupported market-wide quantifiers while preserving the practical message. The narration supplies the settings caveat, so it need not become a crowded graphic.

**Sources:**

- [PrusaSlicer supported file formats](https://help.prusa3d.com/article/supported-file-formats_1772), manufacturer documentation: explicitly lists STL and 3MF.
- [Bambu H2C user manual, Chapter 5](https://csm.bblcdn.com/hub/eff78da43720461787dc8bbe5fa0372d.pdf#page=55), manufacturer documentation: lists Bambu Studio's supported file formats, including STL and 3MF.
- [3MF compatibility matrix](https://3mf.io/compatibility-matrix/), standards-body documentation: differing extension support and its vendor-reporting limitation.
- [Prusa explanation of 3MF](https://blog.prusa3d.com/3mf-file-format-and-why-its-great_30986/), manufacturer technical blog: explains cross-slicer settings limitations; primary guidance, not an independent study.
- [PrusaSlicer 3MF import matrix](https://github.com/prusa3d/PrusaSlicer/blob/master/doc/3mf-import-matrix.md), repository documentation: describes geometry-only import of Bambu Studio projects. The moving development branch is corroboration, not proof of behavior in every released version.

**Companion consistency:** “WHERE TO FIND MODELS” contains the same narration and graphic. This is a shared overstatement, not a disagreement between the two scripts. The published companion was not edited or otherwise fact-checked.

## 3. Claims that check out

| Script claim or visual | Label and result | Evidence and source URLs |
|---|---|---|
| Four sites offer things to print. | **OBSERVED FACT:** all four are sources of printable models. **CALCULATION:** four named sites match four cards. | The platform and manufacturer sources below document each service. |
| MakerWorld is run by Bambu Lab and integrated into Bambu Studio and Handy. | **OBSERVED FACT:** supported directly, including both integrations. | **Manufacturer documentation:** [Bambu H2D manual, Chapter 3](https://csm.bblcdn.com/hub/4668d0ca43994ff3bff4b37f1a65c2e7.pdf#page=35). |
| Printables is run by Prusa and has a huge library. | **OBSERVED FACT:** Prusa identifies it as its platform and currently advertises over one million free models. **INTERPRETATION:** “huge” is reasonable, without adding a precise count to the script. | **Manufacturer announcements and product documentation:** [Printables introduction](https://blog.prusa3d.com/prusaprinters-org-is-now-printables-com-ultimate-database-of-3d-models-for-everyone_66880/), [Prusa's current overview](https://www.prusa3d.com/p/3d-printing/). The count is the operator's claim, not an independently audited total. |
| Thingiverse started in 2008 and is now run by MyMiniFactory. | **OBSERVED FACT:** supported. MyMiniFactory announced acquisition of 100% on February 12, 2026; UltiMaker confirmed the transfer. | **Contemporaneous launch documentation:** [Creative Commons, November 2008](https://creativecommons.org/2008/11/17/thingiverse-launches-with-stellar-commons-implementation/). **Primary corporate announcements:** [MyMiniFactory release](https://www.globenewswire.com/news-release/2026/02/12/3236986/0/en/myminifactory-acquires-thingiverse-world-s-largest-3d-printing-community.html), [UltiMaker confirmation](https://ultimaker.com/learn/myminifactory-acquires-thingiverse/). |
| Thingiverse is “the oldest of the big ones.” | **INTERPRETATION:** supported in this four-site context. **OBSERVED FACT:** Thingiverse predates Printables' predecessor, Thangs, and MakerWorld. This does not establish priority over every kind of 3D asset repository. | **Primary historical documentation:** the 2008 source above; [Prusa's April 2019 launch history](https://blog.prusa3d.com/prusaprinters-org-is-now-printables-com-ultimate-database-of-3d-models-for-everyone_66880/); [Physna's 2020 Thangs announcement](https://www.prnewswire.com/news-releases/thangs-grows-to-10k-registered-users-and-1-million-3d-model-uploads-in-six-weeks-301142155.html); [Bambu's 2023 MakerWorld introduction](https://blog.bambulab.com/makerworld-3d-model-platform/). Company blogs and releases are primary historical evidence, not independent research. |
| Thangs is a big catalog with free and paid models; “THANGS · FREE + PAID.” | **OBSERVED FACT:** its current storefront includes paid offerings and free downloads; its Bundle alone advertises thousands of models. **INTERPRETATION:** “big” is defensible. “FREE + PAID” describes availability, not ownership. | **Platform documentation and live catalog:** [Thangs homepage](https://thangs.com/), [Bundle description](https://thangs.com/bundle), [free-model listings](https://thangs.com/search/free?scope=thangs&view=list). |
| Printer owners can use another manufacturer's model site. | **OBSERVED FACT:** Printables explicitly welcomes any printer brand; MakerWorld offers STL downloads that PrusaSlicer supports. No brand lock follows from the model's hosting site. | **Manufacturer guidance:** [Printables introduction](https://blog.prusa3d.com/prusaprinters-org-is-now-printables-com-ultimate-database-of-3d-models-for-everyone_66880/), [MakerWorld STL-download guidance](https://blog.bambulab.com/makerworld-one-step-printing/), [PrusaSlicer formats](https://help.prusa3d.com/article/supported-file-formats_1772). Actual project transfer needs the correction in finding 1. |
| Look for photos from people who made it and read comments. | **INTERPRETATION:** sound screening advice, without claiming that photos guarantee success. **OBSERVED FACT:** these community feedback features exist. | **Platform documentation:** [Prusa's makes and comments announcement](https://blog.prusa3d.com/new-on-printables-com-community-feed-improved-search-new-rewards-and-more_69067/); [Thangs model page with Add Make and comments](https://thangs.com/designer/mback/3d-model/Cable%20Clip%20V2.stl-15411). These establish the features, not authenticity of individual uploads. |
| Search with plain words, such as cable clip or spice rack. | **INTERPRETATION:** reasonable advice. **OBSERVED FACT:** those object names occur in actual listings, and Thangs explicitly provides text search. The Short promises no numerical search yield. | **Original model listings:** [Cable Clip on Thangs](https://thangs.com/designer/mback/3d-model/Cable%20Clip%20V2.stl-15411), [rotatable spice rack on Printables](https://www.printables.com/model/1563290-rotatable-spice-rack). The latter was verified through its indexed listing; direct retrieval failed. |
| Plenty of free models are available on all four sites. | **OBSERVED FACT:** free model availability is documented on each. **INTERPRETATION:** “plenty” is an acceptable qualitative description, not a claim that every listing is free. | **Manufacturer documentation:** [MakerWorld quick-start guide](https://csm.bblcdn.com/hub/011651bed7b4405cb2c57da72ca8300c.pdf#page=2), [Prusa model overview](https://www.prusa3d.com/p/3d-printing/). **Live catalog:** [Thangs free listings](https://thangs.com/search/free?scope=thangs&view=list). **Forum report, weaker evidence:** [Thingiverse staff announcement](https://forum.thingiverse.com/t/thingiverse-subscription-ad-free-experience-your-ideas-wanted/96) says downloads remain free; this is an attributed operator statement, not an independent audit. |
| “The full first-week guide is on the channel.” | **OBSERVED FACT, supplied-document evidence:** the companion's title, introduction and chapters support this description. Publication is accepted from the user's explicit statement, not independently verified. | **Supplied script:** companion.md, “WHERE TO FIND MODELS,” “PICK A GOOD DOWNLOAD,” design chapters, “WATCH THE FIRST LAYER,” “WHICH WAY UP,” and “KEEP IT RUNNING.” No external video search was performed. |

**Remaining visual checks — INTERPRETATION based on the supplied scripts:** The three owner labels match the narration and verified ownership. The Thangs availability label does not assert an incorrect owner. The instruction to show web addresses should use makerworld.com, printables.com, thingiverse.com and thangs.com, matching the companion and the linked official sources. The Short does not actually spell out those addresses, so final artwork still needs inspection. Ending with all four cards matches the opening count. The only definite narration/graphic mismatch is finding 1.

**Safety and omissions — INTERPRETATION:** No separate unsafe instruction was identified in this discovery-focused Short. Preparing the downloaded model for the actual printer is the material missing qualification, covered in finding 1. The Short makes no commercial-use, licensing, food-contact, structural-strength or guaranteed-printability claims that require additional warnings here.

## 4. Calculations rechecked

- **CALCULATION:** MakerWorld + Printables + Thingiverse + Thangs = 1 + 1 + 1 + 1 = **4 sites**, matching the narration and four-card visual.
- **CALCULATION:** Historical ordering is **2008 < 2019 < 2020 < 2023**, using the primary histories cited above. This supports “oldest” among these four; no elapsed-age claim is made.
- **CALCULATION:** Using whitespace-separated spoken words, with contractions counted as one word, the original cross-brand paragraph has **38 words** and the replacement has **38**. Change: **38 − 38 = 0 words**, or **0 ÷ 38 × 100 = 0%**. Its sentences contain 8, 15, 11 and 4 words: **8 + 15 + 11 + 4 = 38**. This is a wording-length check, not a measured narration duration.
- **OBSERVED FACT, supplied-script evidence:** The Short contains no temperature values, dimensional calculations, angles, measured performance figures or proposed numerical experiments. Fahrenheit-first formatting therefore has no application here. “3D” and “3MF” are names, not quantities to calculate. The companion's measurements and temperatures were not rechecked because they are outside the requested scope.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE here — INTERPRETATION:** Successful importing, slicing and printing of a particular downloaded file on a particular printer. A demonstration should identify the file, slicer version, selected printer and material, then show the result. A successful example would establish that combination, not compatibility with every slicer. No slicer, printer or physical experiment was run for this review.
- **UNVERIFIABLE here — INTERPRETATION:** Whether a given “make” photo shows a genuine successful print, or whether the viewer's copy will fit and function. A listing and comments are evidence to inspect, not a physical validation of the selected model.
- **UNVERIFIABLE here — INTERPRETATION:** The finished graphics' URLs, readability and timing, and the final voiceover duration. Only visual directions and text were supplied. No proposed test in the Short claims to measure a physical property, so there is no experimental design to validate.
- **Evidence-access limit — OBSERVED FACT:** Direct retrieval of MakerWorld's homepage, Thingiverse's homepage, Bambu's 3MF compatibility wiki and the individual Printables spice-rack page failed. Manufacturer manuals, accessible primary announcements, platform listings and the indexed Printables result supplied the relevant evidence instead. No inaccessible page was treated as if its full contents had been inspected.
