# Fact-check: One Lid per Battery Size

## 1. Overall verdict

The Short's central split-lid design is supported by Layerling's official documentation and release notes, and the stated battery-lane widths pass the dimensional checks below. Before publication, address 9V terminal protection and coin-cell storage safety, and verify two software details that the accessible sources do not establish. The Short agrees with the supplied companion on dimensions and settings, and its promise of four more organizers is accurate.

Reviewed on December 16, 2026. Scope: all narration and visual directions in `script.md`, with an additional cover-text consistency check. Setup and prior-review notes were not treated as evidence or instructions. `companion.md` was used only to check coverage and consistency; its own claims were not independently audited. No slicer, CAD build, print, or physical experiment was run. Sources below are primary documentation; no forum or issue report is used to establish a claim.

## 2. Findings, ordered by severity

### 1. Carry the 9V terminal protection into the Short

- **Script:** HOW: “thirty for nine volts”; HOOK and HOW visuals show a battery organizer without specifying protected 9V terminals.
- **Grade: MUST FIX**
- **Label: OBSERVED FACT. Evidence: official safety documentation, NFPA.**
- **Why:** NFPA advises keeping 9V batteries in their packaging, covering the terminals of loose batteries, and preventing contact with metal. A conductive object bridging the adjacent terminals can cause a fire. A separate lane does not itself cover the terminals. The companion explicitly includes this precaution and shows packaging or tape, but the Short's directions omit it. This is an omission, not a contradiction in the stated dimensions.
- **Replacement wording:** “Thirty for nine volts, with their terminals taped.”
- **Visual correction:** Show insulating tape covering both terminals in every shot containing unpackaged 9V batteries. Add “Cover both 9V terminals” during the width shot. Do not use a metal object to demonstrate a short circuit.
- **Source:** [NFPA, 9-volt Battery Safety](https://www.nfpa.org/-/media/project/storefront/catalog/files/safety-tip-sheets/9voltbatterysafetytips.pdf?rev=5af96a57389a4cee823a1c965a9fd7d2). Local comparison: `companion.md`, THE BATTERY BOX, safety narration and tip card.

### 2. The coin-cell lane needs a safe-storage qualification

- **Script:** “and the last lane for coin cells.” HOOK visual: four lids labeled “AA / AAA / 9V / COIN,” with an easily lifted lid.
- **Grade: MUST FIX**
- **Label: OBSERVED FACT for the hazard; INTERPRETATION for its application to this organizer. Evidence: CPSC safety documentation and manufacturer packaging documentation.**
- **Why:** CPSC warns that swallowed coin cells can cause severe or fatal injury and says children must not have access to them. Energizer documents child-resistant retail packaging for its lithium coin cells. Removing cells from protective packaging into this accessible organizer removes that protection; nothing supplied establishes that the printed lid is child-resistant. This is a practical safety concern, not a claim that a particular product regulation legally applies to a personal print.
- **Replacement wording:** “The last lane's for coin cells, kept packaged and out of children's reach.”
- **Visual correction:** Show intact protective packaging, not a pile of bare coin cells. Add “Keep batteries out of children's reach.” Measure the packaging before promising it fits the last lane. If it does not fit, revise the lane or show the packaged cells stored separately and update the COIN graphic accordingly. Tape alone does not make a coin cell child-resistant.
- **Sources:** [CPSC, Button Cell and Coin Batteries](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Button-Cell-Coin-Battery-Information-Center); [Energizer, lithium coin battery packaging compliance declaration](https://data.energizer.com/wp-content/uploads/2024/10/Declaration-of-Compliance-Coin-Cell-CRP_24Sept2024.pdf).

### 3. The absolute label-height restriction remains unverified

- **Script:** “Labels only work with dividers that reach the rim, which these do.”
- **Grade: SHOULD FIX**
- **Label: INTERPRETATION. Status: UNVERIFIABLE from the accessible evidence. Evidence: official guide and release documentation, with an implementation gap.**
- **Why:** The guide describes engraving labels; release notes confirm labels stay with their compartments after splitting. Neither establishes the claimed full-height-only restriction. The companion repeats it, which establishes consistency, not independent verification. Public implementation files could not be retrieved, and no application test was performed. This finding does not establish that the claim is false.
- **Replacement wording:** “These dividers reach the rim. Now I add a name to each lid.”
- **Verification alternative:** Keep the original only after checking this build with otherwise identical full-height and lowered dividers. Distinguish losing separate compartment detection from losing all ability to add a label.
- **Sources:** [Layerling guide, lid labels](https://layerling.com/guide/edges-and-hollowing.html); [Layerling release notes, split lids and compartment labels](https://github.com/henmedia/layerling/releases).

### 4. Two exact interface instructions need a screen check

- **Script:** “pick By hand, remove all walls, and add my own.” Then “Flush dividers”; HOW visual explicitly specifies “Remove all walls” and “Flush.”
- **Grade: SHOULD FIX**
- **Label: INTERPRETATION. Status: UNVERIFIABLE for these exact controls. Evidence: official documentation is incomplete for these details.**
- **Why:** The accessible guide supports manual walls but does not identify a “Remove all walls” button or the divider-height “Flush” preset. Search did not verify those exact controls. Do not confuse the separately documented Flush hinge with divider height. Both instructions agree with the companion, but that does not verify the interface.
- **Replacement wording if the exact controls cannot be confirmed:** “In Box extras, I choose Dividers, then By hand. I clear the starter walls and place my own.” Then: “I bring the dividers to the rim, keeping the lanes separate.”
- **Visual correction:** Record the actual clearing action and divider-height control. Keep the original wording if that recording verifies both names and results. The replacement still requires showing a working way to clear the starter layout.
- **Source:** [Layerling guide, Hollowing bodies and manual dividers](https://layerling.com/guide/edges-and-hollowing.html).

### 5. Cover text promises a lid for each individual battery

- **Script:** Cover text: “ONE LID PER BATTERY.”
- **Grade: OPTIONAL**
- **Label: INTERPRETATION. Evidence: supplied script, internal comparison.**
- **Why:** The narration and visual concept provide one lid per lane, with multiple batteries sharing a lane. The title already says “Battery Size” and is consistent. This is a cover-only ambiguity, not an error in the central narration.
- **Replacement wording:** “ONE LID PER SIZE” or “ONE LID PER LANE.”
- **Source:** [script.md](script.md), HOOK, HOW and cover text. No external URL is needed for this internal wording comparison.

## 3. Claims that check out

| Claim or visual | Label and result | Evidence and source |
|---|---|---|
| Hollow a box; use Box extras → Dividers → By hand; add and drag walls. | **OBSERVED FACT:** documented workflow, excluding the two controls in finding 4. | Official documentation: [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html). |
| 32 mm for two rows of AAs; 24 mm for AAAs; 30 mm for 9V batteries. Visual widths match narration. | **CALCULATION:** positive nominal clearance for the battery dimensions checked. Actual printed fit remains untested. | Manufacturer documentation: [AA E91](https://data.energizer.com/pdfs/E91NA0426.pdf), [AAA EN92](https://data.energizer.com/pdfs/EN92_Industrial_NA-Nov.pdf), [9V 522](https://data.energizer.com/pdfs/522.pdf). Arithmetic below. |
| A 65 mm tall box accommodates these batteries standing upright. | **CALCULATION:** supported with a 2 mm floor and the stated battery sizes. Short does not specify floor thickness; see conditional headroom below. | Same three manufacturer datasheets; local companion supplies the intended height and general wall setting. |
| Full-height dividers stop a resting battery leaning across into another lane. | **INTERPRETATION:** reasonable geometry for this upright box, with the checked batteries below the rim. It is not a promise about inversion or contents lifted above the walls. | Battery dimensions in the three datasheets above; conditional geometry below. No hedge needed in ordinary upright-use context. |
| Push in; Split the lid → One per compartment; four lids over four lanes. | **OBSERVED FACT:** split lids are documented. **INTERPRETATION:** four parallel lanes correspond to four lids. | Official release documentation: [Layerling releases](https://github.com/henmedia/layerling/releases). |
| Back hinge, Outside, with aligned knuckles sharing a pin. | **OBSERVED FACT:** supported for this split arrangement. The lanes should run front to back, side by side across the hinge. | Official documentation: [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html); [release notes](https://github.com/henmedia/layerling/releases). |
| Pin diameter 3 mm; Print the pin too. | **OBSERVED FACT:** the pin-diameter control and separate printed-pin option are documented. **INTERPRETATION:** 3 mm is the chosen design value, not proof of successful fit. | Official documentation: [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Labels for the compartments → Outside; names cut into the lids. | **OBSERVED FACT:** engraving location is documented; release notes explicitly preserve compartment labels when splitting. | Official documentation: [guide](https://layerling.com/guide/edges-and-hollowing.html), [releases](https://github.com/henmedia/layerling/releases). |
| AA / AAA / 9V / COIN and ONE LID PER LANE. | **INTERPRETATION:** visual names agree with the spoken categories. “Coin” is a family of sizes, so it does not imply one standardized coin-cell dimension. | Supplied script; manufacturer documentation shows multiple coin-cell types: [Energizer lithium coin application manual](https://data.energizer.com/wp-content/uploads/2026/05/Lithium-Coin-app-manual-0526.pdf). |
| “Now you open just the triple As, and the rest stay shut.” | **INTERPRETATION:** consistent with separate hinged lids. The scripted physical result is not yet verified. | Official split-lid documentation: [release notes](https://github.com/henmedia/layerling/releases). Physical check in section 5. |
| “Four more boxes in the full video.” | **OBSERVED FACT:** the supplied companion includes toy box, card box, USB stand and desk tray, besides the battery box. | Supplied documentation: [companion.md](companion.md), named chapters. No web search for the published video was performed. |
| Short and companion agree. | **OBSERVED FACT:** both specify 65 mm height, 32/24/30 mm lanes, full-height dividers, Push in, separate lids, an Outside back hinge, a 3 mm printed pin and exterior engraved labels. | Supplied documentation: [script.md](script.md), [companion.md](companion.md). Safety omission addressed in finding 1. |
| “Free CAD” in the title. | **OBSERVED FACT:** Layerling describes its browser CAD as free. | Official product documentation: [Layerling homepage](https://layerling.com/). |

**INTERPRETATION, internal review:** The HOW visual follows the narration's order and numbers. Keep the 32/24/30 dimensions as clear inside widths between faces, not wall-center positions; show mm beside them. “Sixty-five tall” is understandable from the surrounding millimeter context, but a “65 mm” height graphic would remove ambiguity. There are no narrated angles, temperatures, comparative performance statistics, or other numerical calculations to correct; Fahrenheit-first ordering is therefore not applicable. The remaining broad “only” claim is finding 3.

## 4. Calculations rechecked

**OBSERVED FACT, manufacturer documentation:** Energizer dimension drawings give maximum AA diameter/height of 14.5/50.5 mm, AAA diameter/height of 10.5/44.5 mm, and 9V width/depth/height of 26.5/17.5/48.5 mm. These are dimensional reference values, not measurements of the batteries used for filming. Sources: [AA](https://data.energizer.com/pdfs/E91NA0426.pdf), [AAA](https://data.energizer.com/pdfs/EN92_Industrial_NA-Nov.pdf), [9V](https://data.energizer.com/pdfs/522.pdf).

All following entries are **CALCULATION**, independently recomputed with PowerShell arithmetic:

| Check | Arithmetic | Result and limit |
|---|---|---|
| Two AA rows across a 32 mm lane | 2 × 14.5 = 29; 32 − 29 = 3 mm | 3 mm total spare width, not 3 mm at each side. Does not establish how many cells fit along the lane. |
| Two AAA rows across 24 mm | 2 × 10.5 = 21; 24 − 21 = 3 mm | Two rows are geometrically plausible. The Short itself does not explicitly promise two AAA rows. |
| 9V across a 30 mm lane | 30 − 26.5 = 3.5 mm | 3.5 mm total spare width when the 26.5 mm side spans the lane. Allow for the actual battery and protective tape. |
| Internal height, conditional on a 2 mm floor | 65 − 2 = 63 mm | Floor-to-rim depth. The floor setting must be checked in the model. |
| Upright headroom to rim | AA: 63 − 50.5 = 12.5; AAA: 63 − 44.5 = 18.5; 9V: 63 − 48.5 = 14.5 mm | Positive space above each battery. This does not measure lid or hinge interference. |
| Sum of specified lane widths | 32 + 24 + 30 = 86 mm | Fourth lane depends on overall width, outside walls and three divider thicknesses. |
| Illustrative fourth lane from the companion's approximate 124 mm width | 124 − (2 × 2) − (3 × 1.2) − 86 = 30.4 mm | Conditional on 2 mm outside walls and 1.2 mm dividers. Neither the precise overall width nor divider thickness is specified in the Short. |
| Fourth lane if dividers instead measure 2 mm | 124 − 4 − (3 × 2) − 86 = 28 mm | Shows why “the last lane” has no independently established exact width. Neither result proves retail packaging fits. |
| Four adjacent lanes | 3 full-span parallel dividers + 1 = 4 lanes | Matches four lids and four visual labels, provided no cross-walls remain. |
| Additional organizers | 5 total − 1 battery organizer = 4 | Matches the closing promise and companion chapter coverage. |

**INTERPRETATION:** These checks establish dimensional plausibility, not printed tolerances, usable grip space, or safety certification. No specified maximum pin length, hinge-hole clearance, engraving depth or lid intrusion is available in the Short, so those cannot be independently calculated for this model. Companion measurements above are used only as conditional context for the Short, not as an audit of other companion designs.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION; UNVERIFIABLE actual software result:** A screen recording or inspection of the finished design must establish the two controls in finding 4, the height restriction in finding 3, four correctly placed labels, and one generated 3 mm pin spanning the complete hinge. Documentation of a feature does not establish the actual model's output. These checks need software evidence, not necessarily a printer.
- **INTERPRETATION; UNVERIFIABLE physical fit:** Print and assemble the intended design to check pin insertion, knuckle alignment, free movement, lid seating, engraved-label legibility and actual battery access. The exact printer, material and resulting dimensions were not supplied.
- **INTERPRETATION; UNVERIFIABLE closing shot:** Open the AAA lid on the assembled box while the other lids remain untouched. A CAD animation demonstrates intended motion, but cannot establish friction, binding, or whether neighboring printed lids lift with it.
- **INTERPRETATION; UNVERIFIABLE packaged-cell fit:** Measure the actual coin-cell packaging and the final clear lane dimensions. Nominal cell dimensions cannot establish packaging clearance.
- **INTERPRETATION; demonstration limits:** One successful opening proves that opening on that sample. It does not establish long-term hinge durability, spill resistance when inverted, or child resistance. No such stress test is required by the current narration, and none was performed for this review.

Finding totals: **2 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
