# Fact-check: Box Dividers in Layerling

## 1. Overall verdict

The tutorial is largely supported by Layerling's public documentation and source code, and its main storage dimensions are plausible. Before recording, correct the battery-storage guidance and the repeated-pocket workflow, then clarify clearance and several claims about fit and transport. The review finds **3 MUST FIX, 8 SHOULD FIX and 2 OPTIONAL findings**; CAD previews alone cannot establish the promised physical performance.

Reviewed on December 16, 2026. Scope: every factual statement in the narration and the accompanying visual directions, excluding the setup header. Proposed dimensions and first-person intentions are design choices, not independently observed results. Web searches located official documentation, manufacturer specifications and the public repository; critical pocket behavior was checked in the published `v1.203.0` source. Other code citations identify a fixed public snapshot. Neither source establishes the behavior of an uninspected local build. No slicer, CAD application, printer or physical experiment was run. No forum or issue report is used as factual authority; issue numbers inside code comments are not treated as independent evidence.

## 2. Findings, ordered by severity

### 1. Protect loose battery terminals

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence: fire-safety documentation.**

**Script:** Battery box: “Now something for the kitchen drawer. Batteries.” / “Thirty for the nine volts.” The visual shows several batteries sharing a lane.

**Why:** Upright storage and a plastic divider do not protect exposed terminals from other batteries or stray metal. NFPA specifically warns against loose 9 V batteries in drawers or containers with other batteries, and advises original packaging or covered terminals. Separate lanes do not isolate batteries within each lane. This is a concrete omission in a storage demonstration, not a claim that the printed plastic itself conducts electricity.

**Replacement:** “Keep battery terminals protected. Leave nine-volts in their packaging, or cover both terminals with electrical tape before storing them upright.”

**Visual correction:** Show protected terminals or retained packaging. Do not depict bare 9 V batteries jumbled together. Recheck clearance for any packaging or terminal caps.

**Source:** [NFPA, 9-volt Battery Safety](https://www.nfpa.org/-/media/project/storefront/catalog/files/safety-tip-sheets/9voltbatterysafetytips.pdf?rev=5af96a57389a4cee823a1c965a9fd7d2).

### 2. A flip-open lane is not secure storage for loose coin cells

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence: government safety documentation; application to this design is an INTERPRETATION.**

**Script:** “And the last lane for coin cells and spares.” / “Now you open just the triple As, take one, and the rest stay shut.”

**Why:** CPSC warns that accessible coin cells pose a serious ingestion hazard, particularly to children. Nothing in the described push-in, hinged lid establishes a secure or child-resistant closure. The kitchen-drawer context and the earlier discussion of children make loose coin-cell storage especially inappropriate to present without a qualification. This is not a legal-compliance finding about a homemade box.

**Replacement:** “Keep coin cells secured separately, away from children. This easy-opening box isn't a child-resistant battery container.”

**Visual correction:** Omit loose coin cells from the open lane. Show secure separate storage, and label the printed organizer “Keep away from children.”

**Source:** [CPSC, Dangers with Button Cell or Coin Batteries](https://www.cpsc.gov/s3fs-public/ButtonBatteries_SafetyAlert_5225_09-12-2022.pdf?VersionId=1SNN.dWw4Z2Gl5gSoG.qHA7c9sRsJmch).

### 3. Setting the first pocket to 20 mm does not set subsequent pockets

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Evidence: source code.**

**Script:** “So I set Depth of the last pocket to twenty millimeters.” Then: “Then I move the stand-in over and make the next pocket, and the next. Eight slots, in two rows.” The SD-card slots follow without a depth adjustment.

**Why:** `addShellPocket` initializes each new pocket from the part's `height`, rounded to 0.1 mm and subject to a minimum. It does not inherit the previous pocket's edited depth. The panel changes only the last pocket. Following the described sequence therefore does not establish eight 20 mm pockets. Rotating a stand-in also makes it important to inspect the resulting depth rather than assume which dimension the application uses.

**Replacement:** “After each new pocket, I set its depth to twenty millimeters. I repeat that for all eight slots, then set the SD-slot depths.”

**Visual correction:** Show the depth adjustment after each creation, or show a verified alternative workflow. Specify the stand's height and preserve a floor beneath the pockets. A 20 mm pocket needs at least 20 mm of filling above that floor.

**Sources:** [v1.203.0 pocket creation, `addShellPocket`](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/LayerlingEditor.tsx#L18262); [last-pocket-only depth control](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/workplane/ShellPanel.tsx#L699).

### 4. The USB clearance omits Layerling's automatic allowance

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT; CALCULATION**  
**Evidence: source code and manufacturer printing guidance.**

**Script:** “I make a box the size of the stick, plus half a millimeter each way, so it won't be too tight.” Visual: “(+0.5 mm play).” Also: “Every size in this video has a little room built in. A compartment sized exactly to the part will feel tight once it's printed.”

**Why:** “Each way” does not distinguish an addition to the overall dimension from clearance on each side. More importantly, this pocket workflow already expands the outline by 0.3 mm per side. Adding 0.5 mm to both overall cross-section dimensions produces 1.1 mm total nominal clearance, or 0.55 mm per side when centered. Adding 0.5 mm per side first produces 0.8 mm per side afterward. Neither fits the simple visual label. Printed fit also depends on the material, printer and settings; added clearance cannot guarantee the result.

**Replacement:** “I start with a stand-in matching the drive. Layerling adds point three millimeters around the outline, so I'll test one pocket first.”

**Replacement for the later generalization:** “Leave room around the things you're storing. Exact-size compartments can bind, so check the printed fit.”

**Visual correction:** Label “Automatic pocket allowance: 0.3 mm per side.” If extra allowance is intentional, show the stand-in dimensions and the resulting total clearance separately. Apply the same accounting to SD slots.

**Sources:** [automatic 0.3 mm argument](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/LayerlingEditor.tsx#L18285); [outline expansion](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/lib/shellWalls.ts#L415); [Prusa, tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 5. The toy-box transport claims exceed what the design establishes

**Grade: SHOULD FIX**  
**Label: INTERPRETATION; CALCULATION**  
**Evidence: source code and documented lid geometry. Physical retention is UNVERIFIABLE without a demonstration.**

**Script:** “The pieces stay sorted” / “For the lid, I want one that's hard to lose” / “the lid doesn't slide open in the toy bag.”

**Why:** With the stated 50 mm height and 2 mm floor, the half-height dividers stand 24 mm above the floor. There is substantial space over them, so small toys can migrate between compartments when the box tips. A slide-in lid can also slide completely out; it is not a tethered lid. Click bumps provide a retention feature, but neither source code nor a grey preview proves that this particular printed lid stays closed in a bag.

**Replacement for sorting:** “Low walls make the pieces easier to reach, but small pieces can cross over them if the box tips.”

**Replacement for the lid introduction:** “For the lid, I want something that slides shut. I pick Slide-in, like a wooden pencil box.”

**Replacement for retention:** “I tick Click bumps to help hold it closed. I'll test that fit before putting the box in a toy bag.”

**Visual correction:** Keep the low-divider design, but do not imply transport-proof sorting. Any animation of the lid closing demonstrates geometry, not holding force.

**Sources:** [divider height controls](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/workplane/ShellPanel.tsx); [slide-in geometry and click bumps](https://layerling.com/guide/edges-and-hollowing.html); [divider construction](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/lib/cadShellGrid.ts).

### 6. Card dimensions are a size class, and the inch conversion is approximate

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT; CALCULATION**  
**Evidence: manufacturer documentation and NIST measurement documentation.**

**Script:** “Most trading cards are sixty-three by eighty-eight millimeters. That's two and a half by three and a half inches.” Visual: “63 x 88 mm (2.5 x 3.5 in).”

**Why:** Dragon Shield documents a standard-size card class up to 63 × 88 mm and a smaller Japanese-size class. That does not establish a numerical majority of all trading cards. Also, 2.5 × 3.5 inches converts exactly to 63.5 × 88.9 mm. The script equates nominal metric and imperial descriptions without indicating approximation. The next sentence's approximate 66 × 91 mm sleeve dimensions are supported by Ultimate Guard, and the instruction to measure the actual sleeves should stay.

**Replacement:** “Standard-size trading cards are around sixty-three by eighty-eight millimeters, roughly two and a half by three and a half inches.”

**Visual correction:** “Standard-size cards: about 63 × 88 mm · roughly 2.5 × 3.5 in.” Retain “SLEEVED ~66 × 91 mm.”

**Sources:** [Dragon Shield size classes](https://www.dragonshield.com/collections/card-sleeves?page=0); [Ultimate Guard Katana sleeve dimensions](https://ultimateguard.com/en/Card-Sleeves/Katana-Sleeves-Standard-Size-100-Black/UGD010112/); [NIST, inch definition](https://www.nist.gov/pml/owm/si-units-length).

### 7. Two print jobs are a choice, not a consequence of this box size alone

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence: manufacturer documentation; the actual layout is UNVERIFIABLE without exported geometry and a specified printer.**

**Script:** “At this size, print the box and the lid as two separate jobs.”

**Why:** Whether both parts fit together depends on the printer's usable bed, the lid's larger footprint, orientation, margins and any brim. A 217 × 120 mm box does not by itself require separate jobs. Conversely, separate jobs do not ensure that either part fits a small printer. For example, Bambu's published H2D single-nozzle build area is 325 × 320 mm, illustrating why the printer matters.

**Replacement:** “Check both parts against your printer's bed. If they won't fit together, print the box and lid as separate jobs.”

**Visual correction:** Show the actual selected bed and arrangement if making a printer-specific claim.

**Source:** [Bambu Lab H2D specifications, build-volume table](https://cdn1.bambulab.com/documentation/h2d/en/H2D_Laser_Full_Combo_20250305.pdf).

### 8. The desk-tray visual must establish a real square, not just its bounding dimensions

**Grade: SHOULD FIX**  
**Label: INTERPRETATION; CALCULATION**  
**Evidence: source code. The proposed layout is UNVERIFIABLE from the written directions alone.**

**Script:** “In the middle, a square for sticky notes.” Visual: “Two walls make a 78 x 78 mm square (sizes shown on the box).” This follows a slanted wall and its mirrored copy.

**Why:** The compartment data includes minimum and maximum coordinates. A slanted compartment's overall width and depth do not establish that a square pad fits inside it. Two new walls produce a square only if suitable existing perpendicular boundaries supply the other sides. Those boundaries and positions are not specified here. Do not declare the design impossible, but do not treat two dimension labels as proof of a clear square either.

**Replacement:** “In the middle, I make a clear seventy-eight-millimeter square, with straight sides, for the sticky notes.”

**Visual correction:** Show all four perpendicular boundaries and a 76.2 × 76.2 mm square footprint inside them, with clearance. Add walls if the existing slanted layout does not provide those boundaries.

**Sources:** [compartment geometry and `shellWallRoom`](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/lib/shellWalls.ts); [3M, 3 × 3 inch notes](https://www.post-it.com/3M/en_US/p/d/v101665017/); [NIST length conversion](https://www.nist.gov/pml/owm/si-units-length).

### 9. Specify that lid-fit values are per side

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT; CALCULATION**  
**Evidence: official documentation and interface source code.**

**Script:** “Normal is a gap of point two millimeters, loose is point three.” Visual: “Fit: Tight 0.1 · Normal 0.2 · Loose 0.3.”

**Why:** These are gaps per side, not the total difference across the width or depth. Normal therefore represents 0.4 mm across two opposing sides, and Loose 0.6 mm. The visual also needs units. The preceding small-box test is a supported starting point, but its result should not be presented as a measurement of full-size lid performance.

**Replacement:** “Normal leaves point two millimeters per side. Loose leaves point three per side.”

**Visual correction:** “Gap per side, mm: Tight 0.1 · Normal 0.2 · Loose 0.3.”

**Sources:** [Layerling lid-fit documentation](https://layerling.com/guide/edges-and-hollowing.html); [interface key `lid.gap`](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/messages.en.ts).

### 10. Present 1.2 mm as a starting choice, not a tested strength threshold

**Grade: SHOULD FIX**  
**Label: HYPOTHESIS**  
**Evidence: manufacturer printing guidance and source code. Fitness for these loads is UNVERIFIABLE without testing.**

**Script:** “One point two millimeters is fine for cards and small parts. For a toy box that's going to get dropped, go thicker.”

**Why:** The software default is verifiable; suitability for unspecified small parts or drops is not. Strength depends on geometry, material and printing choices. Increasing divider thickness alone does not establish that the complete toy box survives drops. Keep this as practical design advice with a small change of wording.

**Replacement:** “I'll start with one point two millimeters for light storage. For rough handling, try thicker dividers and test the printed box.”

**Visual correction:** The slider demonstration from 1.2 to 2 mm, with a 3 mm maximum, is supported. Do not label it a drop-test result.

**Sources:** [divider thickness constants](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/gridfinityGeometry.ts); [Prusa, material, geometry and print orientation](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 11. A rectangular stand-in demonstrates sizing, not matching every drive's shape

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence: source code and the script's visual directions.**

**Script:** Hook: “A stand with a slot shaped to each USB drive.” Outro: “shaped pockets for odd shapes.” The USB section creates only box-shaped stand-ins.

**Why:** A rectangular stand-in makes a rectangular-envelope pocket, with the automatic rounded offset. It does not reproduce an irregular drive's contours. The actual tool projects an outline from above and extrudes a pocket to a depth; it does not copy a complete three-dimensional surface. The tool can support the general outline claim, but this particular demonstration does not show it.

**Replacement for hook:** “A stand with a slot sized for each USB drive.”

**Replacement for outro:** “custom pockets for your parts.”

**Visual correction:** Keep the rectangular examples under that wording, or actually model an irregular outline before promising a matching shape.

**Sources:** [silhouette-based pocket creation](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/LayerlingEditor.tsx#L18262); [pocket outline construction](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/lib/shellWalls.ts#L407).

### 12. Match the spoken AA length to the graphic

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Evidence: manufacturer datasheet, with an accessible third-party transcription of its dimension drawing.**

**Script:** “An AA is about fourteen and a half millimeters across and fifty long.” Visual: “AA 14.5 x 50.5 mm.”

**Why:** “About fifty” is acceptable rounding, so this is not a substantive error. However, a sizing tutorial benefits from matching the graphic's 50.5 mm design envelope. The cited dimensions are maximum envelope dimensions, not measurements of every battery. The AAA and 9 V graphics agree with the cited dimensions below.

**Replacement:** “An AA is about fourteen and a half millimeters across and fifty and a half long.”

**Visual correction:** Optionally label the battery card “Maximum envelope dimensions; measure your batteries.”

**Sources:** [Energizer E91 manufacturer PDF](https://energizer.com/wp-content/uploads/2025/01/e91_max_na.pdf); [E91 dimension drawing transcription, weaker third-party access](https://device.report/m/b8d3d2400935a2dc3a20c0d822b9e3ae5de87fde1ffdc309f2e228d9c81358dd).

### 13. Confirm the companion videos before publishing the end cards

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence status: UNVERIFIABLE from accessible primary pages.**

**Script:** “I've got a video on every lid Layerling makes, and one on stacking boxes. They're both linked in the description.” Visual: end cards of those two videos.

**Why:** Direct retrieval of the supplied YouTube destinations failed. Search found third-party social reposts containing the IDs, but those do not establish the videos' full contents, accessibility or the eventual description links. “Every lid” also makes a completeness claim that may age as the software changes. This is an access limitation, not evidence that either video is missing or wrong.

**Replacement:** “More Layerling lid and stacking tutorials are linked in the description.”

**Visual correction:** Check that each final end card and description link opens the intended video. Retain the more specific original wording if the contents support it.

**URLs requiring verification:** [lid video](https://youtu.be/CsmECflPWLI); [stacking video](https://youtu.be/mjdVCZi1whg). **Weaker search evidence:** [third-party repost index](https://www.livequote.org/hashtag/layerling?tab=latest). No claim here relies on that index as authoritative evidence.

## 3. Claims that check out

The table groups related claims to keep the audit compact. **OBSERVED FACT** means observed in the named source, not independently reproduced in the application or in print.

| Section and claims | Label / evidence | Result and source |
|---|---|---|
| Hook: free CAD in a browser; shapes can be placed on the workplane | OBSERVED FACT / official documentation | Supported by [Layerling's home page](https://layerling.com/). The five-box count matches the five named sections. |
| Hollow; 2 mm wall as an available choice; Top open; Even grid; eight dividers in either direction; By hand | OBSERVED FACT / documentation and source code | Supported by the [guide](https://layerling.com/guide/edges-and-hollowing.html) and [divider limits](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/shellGridLimits.ts). These are ordinary hollow boxes, not a requirement to enable a Gridfinity floor. |
| Divider thickness 1.2 mm default and 3 mm maximum; 25%, 50%, 75%, Flush | OBSERVED FACT / source code | Supported by [thickness constants](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/gridfinityGeometry.ts) and [panel controls](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/workplane/ShellPanel.tsx). “Any height you like” is colloquial: the slider is bounded, with a 3 mm minimum and 0.5 mm steps. |
| Compartment size labels, hand icons, front scoop then next side, all-compartment scoop, 12 mm initial radius | OBSERVED FACT / source code | Supported by [interface strings](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/messages.en.ts) and [scoop constants](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/shellGridLimits.ts). A larger radius occupies more compartment space; easier use by a particular child remains untested. |
| Toy slide-in grooves in three walls; entry over fourth; Front initial side; Click bumps; Finger notch produces four lid grooves; dividers trimmed below lid | OBSERVED FACT / official documentation | Supported by the [slide-in lid section](https://layerling.com/guide/edges-and-hollowing.html). This Finger notch behavior is specific to Slide-in; it is not the wall recess used by other lid types. |
| 66 × 91 mm sleeves; three approximately 70 mm lanes; 105 mm box leaves headroom | OBSERVED FACT / manufacturer documentation; CALCULATION | Sleeve example supported by [Ultimate Guard](https://ultimateguard.com/en/Card-Sleeves/Katana-Sleeves-Standard-Size-100-Black/UGD010112/). Lane width and headroom pass under the assumptions in section 4. |
| First grid-to-manual switch preserves walls; plan has back at top; clicked lane alone split; slanted walls and mirror controls | OBSERVED FACT / source code | Supported by [wall editor](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/components/workplane/ShellWallsEditor.tsx) and [interface wording](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/messages.en.ts). Slant is an endpoint offset in length units, not a typed angle in degrees. |
| Over the top outside rim; numbered compartment text rows; Outside engraves top; labels are recessed; lid regeneration | OBSERVED FACT / official documentation and source code | Supported by the [lid documentation](https://layerling.com/guide/edges-and-hollowing.html) and [label strings](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/messages.en.ts). Recessed text does not create a raised feature beneath the print. Verify actual label placement after editing. |
| AAA 10.5 × 44.5 mm; 9 V 26.5 × 17.5 × 48.5 mm | OBSERVED FACT / manufacturer datasheets | Supported as maximum envelope dimensions by [Duracell MN2400, manufacturer PDF hosted by Mouser](https://www.mouser.com/catalog/specsheets/Duracell_7-4-2023_MN24USCT0122_AAA.pdf) and [Energizer 522](https://data.energizer.com/pdfs/522.pdf). They are not universal dimensions for every battery chemistry or package. |
| Push in; One per compartment; Outside hinge; aligned knuckles and a shared filament pin | OBSERVED FACT / official release documentation | Supported by [v1.203.0 release notes](https://github.com/henmedia/layerling/releases). For these four lanes, all lanes must meet the back hinge side. On a grid, this option operates along a row, not necessarily as an independent lid over every cell. |
| Loose insert becomes a separate tray; outer wall stops 4.5 mm below rim | OBSERVED FACT / source code | Supported by [insert interface description](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/messages.en.ts). Scoops and shaped pockets require fixed dividers, which is consistent with using this option on the plain battery-box copy. |
| Shaped pocket and depth/fill control names; filled CAD body; 48-pocket limit; flat full-height surface with openings | OBSERVED FACT / source code | Supported by [panel](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/workplane/ShellPanel.tsx) and [pocket limits](https://github.com/henmedia/layerling/blob/7f5a7d8f63e538af3865abb10fbed1b65730499e/apps/web/src/lib/shellGridLimits.ts). Eight USB pockets is within the limit; the counter must increase when SD pockets are added. CAD filling does not specify slicer infill percentage. |
| SD 32 × 24 × 2.1 mm; 3 × 3 inch sticky notes approximately 76 mm | OBSERVED FACT / standards-body and manufacturer documentation | Supported for normal full-size SD cards by the [SD Association](https://www.sdcard.org/developers/sd-standard-overview/capacity-sd-sdhc-sdxc-sduc/) and for the cited note format by [3M](https://www.post-it.com/3M/en_US/p/d/v101665017/). These do not describe microSD cards or every sticky-note format. |
| Small lid test and increasing fit allowance when too tight | OBSERVED FACT / official documentation | The [Layerling guide](https://layerling.com/guide/edges-and-hollowing.html) recommends this. It is a useful preliminary fit check, not a complete validation of all five designs. |

**Remaining narration and visuals:** Box dimensions are consistent between narration and on-screen labels wherever both are given. The hook and outro describe the same five projects. The proposed 45 × 18 × 8 mm drive measurement, the author's card-set size, completed builds, physical actions and future plans cannot be independently confirmed from a script. “USB drives come in every shape” and “whatever's taking over the floor” are ordinary rhetorical wording, not literal measurable universals requiring correction. Paper-clip scoops follow the documented scoop mechanism. Rinsing a removable tray is a proposed use, not evidence of leak containment or resistance to unspecified bathroom chemicals. There are no temperatures in the reviewed narration or visuals, so Fahrenheit-first formatting needs no correction. No numeric angle is asserted; do not add a degree symbol to the length-based Slant field.

## 4. Calculations rechecked

All entries below are **CALCULATION**. Unless stated otherwise, assume an axis-aligned plain box, 2 mm inward walls and floor, 1.2 mm dividers, no stacking foot, shelf, special floor or other intrusion. These assumptions follow the narrated starting box; changes made during recording require recalculation. Dimensions are millimeters unless marked otherwise.

The grid source places divider centerlines at equal fractions of the cavity. Edge compartments lose half a divider thickness and middle compartments lose a full thickness. Therefore the average-width shortcut is not the exact width of every cell. Source: [grid divider construction](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/lib/cadShellGrid.ts#L291).

| Claim or dimension | Independent arithmetic | Result |
|---|---|---|
| Toy compartment count | (2 + 1) × (1 + 1) | **6**, correct. |
| Toy cavity | 180 − 2×2; 120 − 2×2; 50 − 2 | **176 × 116 × 48** before dividers/scoops. |
| Toy clear compartment sizes | Across: 176/3 − 0.6 at the edges; 176/3 − 1.2 in the middle. Along: 116/2 − 0.6 | Widths **58.07, 57.47, 58.07**; depths **57.4**. Scoops change usable space near the floor. |
| Toy half-height dividers | (50 − 2) × 0.5 | **24 above the floor**, top 26 above the outside base. They are not 25 mm above the floor. |
| Toy radius cost | A nominal quarter-round of radius r extends r vertically and horizontally | **12 mm** radius consumes up to 12 mm in each direction before any geometry clipping. Larger radius does not add storage space. |
| Card lanes | Cavity width = 217 − 4 = 213. Centerline spacing = 213/3 = 71. Edge widths = 71 − 0.6; middle = 71 − 1.2 | **70.4, 69.8, 70.4**. All reasonably described as about 70. |
| Card mean lane width | (217 − 4 − 2×1.2)/3 | **70.2**, an average, not three identical clear widths. |
| Sleeve width allowance | 70.4 − 66; 69.8 − 66 | **4.4 total** in outer lanes, **3.8 total** in middle; centered side allowances 2.2 and 1.9. |
| Card height and divider height | 105 − 2 = 103; 103 − 91 = 12; 103 × 0.5 = 51.5; 91 − 51.5 = 39.5 | **12 headroom** below a lid seated at the rim; **39.5** of a 91 mm sleeve extends above the divider. Does not prove a sparse stack stays upright. |
| Split one card lane | 3 existing compartments + 1 additional compartment | **4**, matching four label rows. Remaining stack capacity depends on the cross-wall position and card/sleeve thickness. |
| Inch conversion for cards | 2.5 × 25.4; 3.5 × 25.4. Conversely, 63/25.4; 88/25.4 | **63.5 × 88.9 mm**; **2.4803 × 3.4646 inches**. The claimed equivalence needs “roughly.” |
| Two battery rows | AA: 2×14.5 = 29; 32 − 29 = 3. AAA: 2×10.5 = 21; 24 − 21 = 3 | Both lane widths leave **3 total** across two touching rows, before any holders/packaging. This is not 3 mm around each cell. |
| Nine-volt lane | 30 − 26.5 | **3.5 total** width allowance, with the 26.5 mm dimension across the lane. |
| Battery headroom | 65 − 2 = 63. Then 63 − 50.5; 63 − 44.5; 63 − 48.5 | AA **12.5**, AAA **18.5**, 9 V **14.5** below rim. A push-in lip can consume some space near edges. These recesses warrant a removal demonstration. |
| Minimum battery-box width from three known lanes | 32 + 24 + 30 + 3×1.2 + 2×2 + R | **93.6 + R**, where R is the fourth lane's clear width. Narration does not specify R or total width, so the final lane cannot be certified. |
| Loose insert rim offset | 65 − 4.5 | Outer-wall top is **60.5 above the box's outside base**, if the original rim is at 65. This does not state the insert's own wall height above its own floor. |
| USB exposed length | 45 − 20 = 25; 25/45 × 100 | **25 exposed**, **55.56%**, so “more than half” is correct if the drive seats 20 mm into the stand. |
| USB clearance as presently worded | Overall +0.5: 18 + 0.5 + 2×0.3; 8 + 0.5 + 2×0.3 | Pocket envelope **19.1 × 9.1**, or **0.55 per side** relative to an 18 × 8 drive. Assumes no clipping against the stand's walls. |
| Alternative reading of +0.5 “each way” | Per side +0.5: 18 + 2×0.5 + 2×0.3; 8 + 2×0.5 + 2×0.3 | **19.6 × 9.6**, or **0.8 per side**. This is why the wording matters. |
| USB revised exact-size stand-in | 18 + 2×0.3; 8 + 2×0.3 | **18.6 × 8.6**, nominal **0.3 per side** before printing error. |
| Minimum stand height for 20 mm pockets | 20 pocket depth + 2 floor | At least **22 total height** for that nominal depth and floor. No stand dimensions are supplied in the narration. |
| USB pocket count | 2 rows × 4 pockets; 48 − 8 | **8** USB pockets, **40** remaining for SD or other pockets. Eight is not the final total after adding SD slots. |
| SD fit allowance | Normal card 32 × 24 × 2.1; for an upright 32-high card, exact-size cross-section 24 × 2.1 plus 0.6 overall | Nominal pocket **24.6 × 2.7**; depth must be set separately. At depth 20, a 32-high card exposes **12**. Actual orientation and measurements control. |
| Sticky notes and clearance | 3 × 25.4 = 76.2; 78 − 76.2 = 1.8; 1.8/2 = 0.9 | **76.2 square**, leaving **0.9 per side** when centered in a true 78 mm square. Using the manufacturer's rounded 76 mm gives 1 mm per side. |
| Desk cavity and room for the square | 220 − 4 = 216; 140 − 4 = 136. 216 − 78 = 138; 136 − 78 = 58 | The pad can fit within the unpartitioned cavity. Remaining totals must accommodate divider thickness, wedges and clip storage; the final layout is unspecified. |
| Lid fit | 2×0.1; 2×0.2; 2×0.3 | **0.2 / 0.4 / 0.6 total** across opposing sides for Tight / Normal / Loose, respectively. |

Conversion source: [NIST, exactly 25.4 mm per inch](https://www.nist.gov/pml/owm/si-units-length). Pocket-expansion sources: [creation code](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/components/LayerlingEditor.tsx#L18285) and [offset implementation](https://github.com/henmedia/layerling/blob/v1.203.0/apps/web/src/lib/shellWalls.ts#L415). Battery, sleeve, note and SD dimensions are sourced in section 3. No print-duration, cost, volume or object-capacity calculation is asserted in the narration; none can be inferred from the estimated chapter times.

## 5. What cannot be verified without a real demonstration

- **OBSERVED FACT sought, currently UNVERIFIABLE:** The recorded application's exact labels, successful generation of all five final bodies, and correspondence between the project and the planned visuals. Documentation and code establish intended behavior, not that the local build produced the pictured result. Check the finished toy grid, four card compartments/labels, four independently opening battery lids, all pocket depths and the actual desk square.
- **OBSERVED FACT sought, currently UNVERIFIABLE:** The presenter's 45 × 18 × 8 mm drive measurement, sleeve measurements, intended pens/ruler/toys, and the final battery-box/USB-stand footprints. Measure the actual objects. A displayed CAD number is not a measurement of the physical item.
- **HYPOTHESIS:** Scoops work easily with the chosen parts and fingers; a larger scoop is easier for a particular child; 50% walls keep the chosen cards upright; a stack can be grasped easily; and batteries can be removed from the 65 mm box. Show ordinary use. For the battery box, especially test the recessed AAA row without bridging terminals with a metal tool.
- **HYPOTHESIS:** The slide-in click bump holds the lid during transport, the toy box tolerates drops, and loose-insert extraction works with the chosen lid arrangement. CAD animations cannot measure retention force, durability or handling. Any physical demonstration establishes results only for its tested print and conditions.
- **OBSERVED FACT sought, currently UNVERIFIABLE:** A filament pin passes through every hinge and allows independent lid movement. Specify the actual filament and matching Pin diameter, then assemble it. The guide describes 1.75 mm filament for a 1.75 mm pin setting, with additional pin play, but this does not certify the printed bores. [Layerling hinge documentation](https://layerling.com/guide/edges-and-hollowing.html).
- **INTERPRETATION:** The small box-and-lid test can identify an initial fit allowance for its own material and settings. It cannot establish full-size warping, bag retention, hinge assembly, drop resistance, or the fit of USB/SD pockets. Test the actual critical interfaces after sizing them. [Prusa tolerance and iteration guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
- **HYPOTHESIS:** The selected insert can be rinsed and reused conveniently with the proposed bathroom contents. No material or contaminant is specified. Do not infer chemical resistance, dishwasher suitability or leakproofness from a CAD tray. The script does not need a new temperature warning or a general hygiene claim.
- **INTERPRETATION:** A final slicer inspection is needed to establish usable print-bed fit, orientation, thin-wall toolpaths and printing of engraved labels. “Filled” CAD geometry does not mean 100% printed infill. No slicer inspection or print was performed for this review.

Calls to like, subscribe or comment, and statements of future intent, are not independently checkable factual claims. The finished upload description and end cards also remain unverified until they exist and can be inspected.
