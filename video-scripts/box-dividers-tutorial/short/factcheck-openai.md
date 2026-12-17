# Fact-check: Finger Scoops for Toy Boxes

## 1. Overall verdict

The Short's CAD workflow, compartment count, and full-video promise are supported by Layerling's documentation/source code and the supplied companion script. No definite factual error requires a MUST FIX, but the dimensions need a unit and the physical retrieval claims need either a real demonstration or narrower wording. There are **0 MUST FIX, 2 SHOULD FIX, and 2 OPTIONAL findings**; neither printed performance nor the proposed footage was supplied for inspection.

Scope: Reviewed every narration sentence and every proposed visual in `script.md`, ignoring the setup header as requested. Read `companion.md` only to check coverage and consistency, without searching for or independently fact-checking that video. Web research was conducted on December 16, 2026; code citations are pinned to public repository commit `ccd62a1ca29d81b4eb346c8c233822a0e56570d1`, not independently identified as the recording's local build. No slicer, printer, CAD application, or physical experiment was run. Evidence used below is primary documentation and source code, not forum reports or studies.

## 2. Findings ordered by severity

### 1. Physical retrieval is presented more conclusively than the available evidence supports

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence: Official documentation and source code; specific performance UNVERIFIABLE without demonstration.**

**Quoted lines:**

> “Small pieces get stuck in the corners of a toy box. A scoop fixes that…”
>
> “…so a kid can reach right over them…”
>
> “Now the pieces slide up and out with one finger.”

**Related visuals:** HOOK's piece sliding up the curve; CLOSE's piece sliding out. The cover text, “NO MORE STUCK PIECES,” repeats the same absolute promise outside the narration.

**Why:** Layerling documents scoops as an aid to finger retrieval. That supports the concept, but does not establish the behavior of these pieces, this print, or an unspecified child's reach. The default scoop radius is 12 mm. With the companion's 2 mm floor, the half-height dividers stand 24 mm above the floor and the outer walls 48 mm. The curve therefore does not itself reach either top. This does not prove one-finger removal impossible, but an animation of a piece leaving the box would not prove it works physically. The blanket cover promise is also stronger than a successful example could establish.

**Replacement wording:**

- HOOK: “Small pieces can be tricky to pick out of corners. Add a finger scoop in Layerling with one click.”
- Height clause: “I set the dividers to fifty percent for easier access…”
- Final sentence: “These scoops help you push pieces upward.”
- Cover: “EASIER TO SCOOP OUT”.

**Visual correction:** Show the actual curve and wall heights. Use a real printed-box shot for a demonstrated removal claim; label any illustrative movement “Animation.” If genuine footage shows one-finger removal, the final line can instead say, “This piece slides up and out with one finger.” Keep the claim specific to what viewers see.

**Sources:** [Layerling hollowing guide](https://layerling.com/guide/edges-and-hollowing.html); [default scoop radius, source code](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/lib/shellGridLimits.ts#L74-L83); [scoop geometry and radius limits, source code](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/lib/cadShellGrid.ts#L329-L385); [height presets, source code](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellPanel.tsx#L606-L629).

### 2. State the unit for the box dimensions

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence: Supplied script/companion comparison and official project documentation.**

**Quoted line:**

> “This box is a hundred and eighty by a hundred and twenty, and fifty tall.”

**Related visual:** “sizes on the box.”

**Why:** The three numbers agree with the companion, but the Short never explicitly attaches a unit to them. The later “two millimeters thick” describes dividers. Layerling supports millimetres and inches, so the software name alone does not resolve this. The visual instruction does not explicitly require a unit either. This is an ambiguity, not a numerical contradiction.

**Replacement wording:** “This box is a hundred and eighty by a hundred and twenty millimeters, and fifty tall.”

**Visual correction:** Display “180 × 120 × 50 mm” for the outside dimensions. Retain “Divider height: 50%” and “Divider thickness: 2 mm.” Compartment-size annotations measure a different quantity and should remain visually distinct.

**Sources:** [Layerling project README, supported measurement units](https://github.com/henmedia/layerling#what-you-can-do); supplied `companion.md`, “THE TOY BOX” narration and visual. The companion is a local comparison source and has no supplied public URL.

### 3. Add a brief test reminder to the thickness choice

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence: Manufacturer documentation; this box's drop performance UNVERIFIABLE.**

**Quoted line:**

> “…and two millimeters thick, because toy boxes get dropped.”

**Why:** This is a reasonable personal design choice, not an explicit claim of drop-proof construction. Nevertheless, 2 mm alone does not establish impact performance: printed strength also depends on the deposited walls, material, and print orientation. The companion already advises testing the printed box. A small substitution carries that useful limitation into the Short without adding a technical digression. No evidence was found establishing a drop-survival threshold of 2 mm for this design.

**Replacement wording:** “…and two millimeters thick. Test the printed box for rough handling.”

**Sources:** [Prusa, Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748); [Prusa, Modeling with 3D printing in mind, material considerations and orientation](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). These are manufacturer documentation, not a drop study of this box.

### 4. Keep the child-access example age-appropriate

**Grade: OPTIONAL**  
**Label: OBSERVED FACT**  
**Evidence: Official consumer-safety guidance.**

**Section:** The combination of small toy pieces, “a kid,” and easy finger access.

**Why:** CPSC advises keeping toys with small parts away from children younger than three and following toy age guidance. The script does not specify toddlers or direct anyone to give them small parts, so there is no demonstrated unsafe instruction to classify as MUST FIX. An unobtrusive safety caption would clarify the intended use, especially if a child's hand appears. A clicking lid should not be presented as child-resistant storage.

**Replacement/addition as an on-screen caption:** “Follow the toys' age guidance. Keep small parts away from children under three.”

No additional narration is needed, preserving the running time.

**Source:** [CPSC, Toys safety guidance](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Toys).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence |
|---|---|---|
| A finger scoop addresses the awkward floor-to-wall corner | OBSERVED FACT: This is the documented intended use; performance limits are Finding 1. | [Official hollowing documentation](https://layerling.com/guide/edges-and-hollowing.html) |
| Adding a scoop is “one click”; HOOK label “ONE CLICK” | OBSERVED FACT: Valid for adding the scoop after setup. It does not describe creating the whole organizer. | [Source code, all-compartment button](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellWallsEditor.tsx#L219-L225) |
| Hollow → Box extras → Dividers → Even grid | OBSERVED FACT: Names and arrangement are supported. Keep the top open and show the final apply action in the recording. | [Official hollowing documentation](https://layerling.com/guide/edges-and-hollowing.html); [panel source](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellPanel.tsx) |
| Two dividers in one direction and one in the other produce six compartments | CALCULATION: Correct for the pictured crossing grid; narration and visuals agree. | Arithmetic below; [grid source](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellWallsEditor.tsx#L23-L28) |
| 50% height and 2 mm divider thickness | OBSERVED FACT: Both are supported settings and match the companion. The percentage uses inside floor-to-rim height. | [Thickness and height controls, source code](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellPanel.tsx#L580-L632) |
| Compartment sizes and little hand icons appear while the panel is open | OBSERVED FACT: Documented interface behavior; the proposed HOW visual matches. | [English interface strings, source code](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/lib/messages.en.ts#L7864-L7876) |
| Tapping the hand makes a curved floor-to-wall transition | OBSERVED FACT: Supported scoop operation and geometry. | [Official hollowing documentation](https://layerling.com/guide/edges-and-hollowing.html) |
| “Scoop in every compartment” gives all compartments a scoop | OBSERVED FACT: Exact button label verified; its handler fills compartments without scoops. | [Button implementation, source code](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellWallsEditor.tsx#L219-L225) |
| “The full video adds a slide-in lid that clicks shut” | OBSERVED FACT: The companion's toy-box chapter selects Slide-in and enables Click bumps. The mechanism is documented. The proposed sliding-lid shot matches. | Supplied `companion.md`, “THE TOY BOX”; [official lid documentation](https://layerling.com/guide/edges-and-hollowing.html#a-lid-for-an-open-body) |
| “…plus four more boxes” | OBSERVED FACT / CALCULATION: Card box, battery box, USB stand, and desk tray are all present. “Boxes” is reasonable shorthand for these box-based organizers. | Supplied `companion.md`, those four chapter headings; 5 − 1 = 4. No web search of the companion. |
| Title's “Free CAD” | OBSERVED FACT: Supported by the project's own description. | [Official project README](https://github.com/henmedia/layerling#who-it-is-for) |

The end card agrees with the supplied premise that the companion is published; its actual channel placement and link destination were not independently checked. There are no conflicting names, quantities, or settings between the Short and companion. No angles or temperatures occur in the Short, so angle-reference consistency and Fahrenheit-first formatting require no changes.

## 4. Calculations rechecked

1. **CALCULATION: Compartment count.** Two crossing-direction divider counts produce `(2 + 1) × (1 + 1) = 3 × 2 = 6` compartments. This counts spaces, not divider walls.

2. **CALCULATION: Additional organizers.** The companion contains five builds total. `5 − 1 toy box = 4 additional builds`. Correct.

3. **CALCULATION: Meaning of 50% height.** Assuming the companion's plain box with a 2 mm floor and no stacking or shelf features, inside height is `50 − 2 = 48 mm`. Half height is `48 × 0.50 = 24 mm` above the inside floor, or `2 + 24 = 26 mm` above the underside. The divider top is `50 − 26 = 24 mm` below the rim. Do not substitute “25 mm dividers” from `50 × 0.50`; that uses the outside height. [Source code defines the reference and preset](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/components/workplane/ShellPanel.tsx#L606-L629).

4. **CALCULATION: Scoop reach, explanatory check.** Using the companion's 12 mm radius, the nominal quarter-round rises 12 mm. The remaining height is `24 − 12 = 12 mm` to a divider top, or `48 − 12 = 36 mm` to the outer rim before lid modifications. This checks geometry, not friction, finger reach, or retrieval success. [Default radius](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/lib/shellGridLimits.ts#L74-L81); [geometry implementation](https://github.com/henmedia/layerling/blob/ccd62a1ca29d81b4eb346c8c233822a0e56570d1/apps/web/src/lib/cadShellGrid.ts#L345-L381).

The outside dimensions and 2 mm thickness are chosen inputs, not calculated outputs. The Short supplies no numerical compartment-size labels to recompute; the finished recording's displayed sizes remain unverified. No unit conversions, temperature conversions, or strength calculations are claimed.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, UNVERIFIABLE here:** The selected toy pieces leave the printed compartments using one finger. Show an uninterrupted retrieval with the actual print and representative pieces; one successful example does not establish “no more stuck pieces.” CAD movement demonstrates geometry only.
- **HYPOTHESIS, UNVERIFIABLE here:** The layout is comfortably reachable for the intended child. Height arithmetic establishes clearance, not usability across ages or hand sizes.
- **HYPOTHESIS, UNVERIFIABLE here:** The 2 mm dividers withstand the intended rough handling. A meaningful comparison would control material, print settings, contents, drop height, impact orientation, and landing surface. No such test was provided or performed.
- **HYPOTHESIS, UNVERIFIABLE here:** The printed lid slides freely, clicks shut, and retains reliably. Documentation establishes the intended mechanism; actual fit depends on fabrication. The companion's instruction to test fit remains appropriate. [Prusa's tolerance guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) documents why printed fits require testing.
- **OBSERVED FACT about the supplied evidence:** Only scripts were available. The actual UI footage, dimensional labels, six visible scoops, lid movement, and end-card link cannot be verified from production directions. Check the recording against the supported workflow above; none of these visuals has been claimed as observed.
