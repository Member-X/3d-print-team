# Fact-check: A Jewellery-Box Clasp for Your 3D Printed Box

## 1. Overall verdict

The Short's clasp description agrees with Layerling's official guide and version 1.191.0 release documentation. One correction is required: the full video covers seven latch kinds, including an existing clip design, so calling them seven new ways misstates its contents. The operating claims are supported as documented design behavior, while successful printing and actual retention remain unverified here.

Scope: reviewed every narration sentence and visual direction in script.md, excluding the setup metadata. Read companion.md only to check coverage and consistency; did not search for the published video or fact-check the companion's other claims. Evidence below is official documentation unless otherwise identified; no printer, slicer, CAD simulation or physical experiment was run.

## 2. Findings ordered by severity

### 1. Seven kinds is not seven new kinds

**Quoted line, CLOSE:** “It's one of seven new ways to close a box in the full video on the channel.”

**Grade: MUST FIX**  
**Labels: OBSERVED FACT; CALCULATION**  
**Evidence type:** supplied companion script for the coverage comparison; official release documentation for the seventh-kind terminology.

**Why:** companion.md's LATCHES chapter says there are seven kinds, while its CLIPS chapter explicitly describes an existing clip receiving an upgrade. Its SETUP promises six new ways to lock a lid. The Short conflates the total number of latch categories with the number presented as new. The official release likewise calls the hook clasp the seventh kind, not one of seven newly introduced kinds. The companion does cover the hook clasp and all seven categories, so the referral itself is sound.

**Replacement:** “It's one of seven latch types we cover in the full video on the channel.”

**Visual:** the existing end card needs no change; it contains no count.

**Sources:** companion.md, SETUP, LATCHES: THE PICTURE TILES, CLIPS, NOW PRINTED ON THE LID, and HOOK CLASPS; [Layerling 1.191.0 release, Lid section](https://github.com/henmedia/layerling/releases/tag/v1.191.0).

No SHOULD FIX or OPTIONAL findings. The remaining limitations below are verification boundaries, not additional demanded script edits.

## 3. Claims that check out

| Script claim or visual | Label and evidence | Assessment |
| --- | --- | --- |
| HOOK: jewellery-box comparison; the Lid tool can now add this clasp | OBSERVED FACT, official release documentation | Version 1.191.0 introduces this clasp and uses the same analogy. [Release](https://github.com/henmedia/layerling/releases/tag/v1.191.0) |
| HOOK / HOW IT WORKS: prints with the box; flat hook on a pin below the rim; lid nose and stud | OBSERVED FACT, official release documentation | Supported as the generated design's construction and intended print arrangement. [Release](https://github.com/henmedia/layerling/releases/tag/v1.191.0) |
| HOW IT WORKS: fit the lid and swing the hook's slot around the stud | OBSERVED FACT, official documentation | Matches the documented closing operation. [Guide](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body) |
| HOW IT WORKS: lifting the lid “shouldn't turn the hook” | OBSERVED FACT, official release documentation | Explicitly supported as intended behavior. The script's “shouldn't” is appropriately restrained; it supplies no strength rating. [Release](https://github.com/henmedia/layerling/releases/tag/v1.191.0) |
| HOW IT WORKS: push the tab left; hook drops down; SWING UP · PUSH TAB LEFT TO OPEN | OBSERVED FACT, official documentation | Direction and caption agree. Show the clasp face-on without mirroring the footage. [Guide](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body) |
| WHERE IT IS: select the box, use Lid, choose Push in or Flat and Hook clasps | OBSERVED FACT, official documentation | The named tool, lid choices and clasp option match. [Guide](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body) |
| WHERE IT IS: choose a picture tile; Latches one in narration and 1 on screen | OBSERVED FACT, official release documentation; INTERPRETATION for the example count | Picture tiles are documented. One and 1 agree; this is an example setting, not a minimum-strength claim. Exact control visibility was not inspected live. [Release history](https://github.com/henmedia/layerling/releases) |
| WHERE IT IS: grey preview before making the lid | OBSERVED FACT, official documentation; INTERPRETATION of “it” | The preview includes body additions. “It” can mean the clasp on the box; the lid previews beside it. This agrees with the companion. [Guide](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body) |
| CLOSE: upright orientation lets the hook's weight help hold it shut | INTERPRETATION of documented geometry | The documented rightward lean and rest support this explanation. Actual retention is not measured here. [Guide](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body) |
| Full video covers hook clasps; end card points to that video | OBSERVED FACT, supplied companion script | HOOK CLASPS contains the same mechanism and upright-use advice. No contradiction in those descriptions. |

**INTERPRETATION, editorial audit:** the visual directions for the clasp, panel and end card match their narration. “Lineup of finished boxes” can describe completed CAD designs in the stated footage context; it does not itself establish physical print success. Actual footage was not supplied. The request to like, share and subscribe is not a factual claim.

**INTERPRETATION, safety and completeness review:** no specific unsafe instruction or unsupported universal was identified. The upright-use limitation is already stated. No additional fact is essential to this Short's narrow explanation; the companion already includes a test-print recommendation. No temperatures, units or numerical angles occur in the reviewed narration or visuals, so Fahrenheit-first formatting and angle-reference consistency require no correction.

## 4. Calculations rechecked

**CALCULATION, from the companion's category list:** Clips + Sliders + Bolts + Snap hooks + Draw latches + Turn buttons + Hook clasps = 1 + 1 + 1 + 1 + 1 + 1 + 1 = **7 latch kinds**.

**CALCULATION, companion consistency only:** 7 total kinds − 1 existing Clips category = **6 other kinds**, matching the companion's SETUP count. An upgrade to Clips does not create an eighth category or make the original category newly introduced. This is not an independent fact-check of the companion's release history.

**CALCULATION:** spoken “one” = on-screen “1”. No conversions, dimensional calculations, force values or temperature calculations appear in the Short.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS; UNVERIFIABLE for the actual print:** the hook prints free on its pin and moves smoothly after printing. Documentation establishes intent, not this printer's result.
- **HYPOTHESIS; UNVERIFIABLE for the actual print:** the slot engages and releases reliably, and the hook drops under its own weight. Show a real printed specimen completing both movements.
- **HYPOTHESIS; UNVERIFIABLE for the actual print:** upward lid loading leaves the clasp engaged, and upright gravity helps keep it closed. A hands-off upright shot and a controlled upward pull can demonstrate behavior of that specimen. An animation cannot measure force, holding strength or durability; none is quantified in the script.
- **INTERPRETATION, demonstration limits:** manually rotating CAD parts or adding motion overlays illustrates the intended mechanism. It does not establish friction, clearance after printing, load capacity or cycle life. A successful physical example would still establish only the tested conditions.
- **OBSERVED FACT, review limitation:** the HOOK_CLASPS clip, finished-box lineup, live panel and final edit were not supplied. Their actual direction, labels, preview placement and correspondence to the narrated actions are **UNVERIFIABLE** from the text alone. The inaccessible version-tagged source files were not used as evidence; no claim of source-code verification is made.

**Finding totals: 1 MUST FIX, 0 SHOULD FIX, 0 OPTIONAL.**
