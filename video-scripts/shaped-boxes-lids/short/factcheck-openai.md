# Fact-check: A Heart Box with HIS and HERS

## 1. Overall verdict

The Short's main CAD claims are supported by Layerling's official guide and source code, and its heart-box recipe agrees with the supplied companion. There are no confirmed MUST FIX errors; add a brief magnet-safety caption and optionally clarify that the other builds use different lid setups. The exact generated heart and its printed performance remain unverified because no model, footage, or physical demonstration was supplied.

Reviewed on December 18, 2026. Scope: all narration and visual directions in script.md; setup headers were ignored. companion.md was used only to check agreement and promised coverage, without searching for or independently fact-checking that video. Evidence is official documentation, repository source code, and the supplied scripts; no forum or issue report is used as proof. Source inspection used repository commit `126cbded55f1080a2084d5ef0236fd9cc00c761b`. Reading code and existing test files is not running them.

## 2. Findings ordered by severity

### 1. Add a short magnet-safety caption

**Section:** HOW: “The lid is Push in, and I tick Magnets in the corners.” The accompanying visual shows the pockets but gives no handling precaution.

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence type:** Official safety documentation.

**Why:** CPSC warns that swallowed small magnets can attract across intestinal walls and cause serious injury, including when magnets come from non-toy products. This is a relevant omission in a build using small removable components, not evidence that this particular box has loose magnets or is intended for children. The Short need not interrupt its narration with a lengthy warning.

**Replacement/additional on-screen wording:** “Keep small magnets away from children. Check for loose magnets.”

Place this over the existing magnet shot; the spoken line can stay unchanged. It adds no narration time.

**Source:** [CPSC Magnet Safety Alert, including non-toy products and loose magnets](https://www.cpsc.gov/s3fs-public/5221.pdf).

### 2. Clarify what “different lid” means

**Quoted line:** “The full video has five more shapes, each with a different lid.”

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Evidence type:** Supplied companion script, used as primary documentation of its coverage.

**Why:** The five additional shapes are present. They have distinct lid configurations, but the hexagon, capsule, and triangle all begin with Push in, as does the heart. The current wording is defensible in ordinary speech; “setup” prevents viewers expecting five additional lid types in the menu.

**Replacement wording:** “The full video has five more shapes, each with a different lid setup.”

**Source:** [companion.md](companion.md), THE HEXAGON BOX, THE ROUND TWIST BOX, THE CAPSULE PENCIL BOX, THE STAR BOX, and THE TRIANGLE BOX. There is no source URL for this supplied local file, and the published video was not searched.

**Finding totals:** 0 MUST FIX, 1 SHOULD FIX, 1 OPTIONAL.

## 3. Claims that check out

| Claim or visual | Label and evidence type | Check and source |
|---|---|---|
| Heart appears under Decorative outlines. | OBSERVED FACT; official documentation. | The library listing explicitly includes Heart in that category. [Shape guide](https://layerling.com/guide/shapes.html). |
| Set the body to 140 wide, 130 deep, 40 tall. | OBSERVED FACT; documentation and supplied script comparison. | Numeric width, depth, and height controls exist. These are chosen design dimensions, not a measured result. All three match the companion's heart chapter. [Shape guide](https://layerling.com/guide/shapes.html). |
| Hollow with 2.4 mm walls; visual “hollow 2.4.” | OBSERVED FACT; official documentation. | Hollow accepts wall thickness; the number and visual agree with the companion. Confirm the recording shows millimeters and the top open. [Hollow guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Even grid, one across and none along, produces one central divider. | OBSERVED FACT; source code. | The across loop positions walls across the width and extends them along the depth. One wall is placed halfway across. The visual's 1 + 0 agrees. [cadShellGrid.ts, lines 245–247 and 314–320](https://github.com/henmedia/layerling/blob/126cbded55f1080a2084d5ef0236fd9cc00c761b/apps/web/src/lib/cadShellGrid.ts#L245-L320). |
| Flush reaches the rim and supports separate compartment labels. | OBSERVED FACT; source code. | The UI defines Flush as rim height. Label compartments are detected in a slice just below the rim, so a substantially lowered divider would not separate them there. The explanation is reasonable for this recipe. [UI wording](https://github.com/henmedia/layerling/blob/126cbded55f1080a2084d5ef0236fd9cc00c761b/apps/web/src/lib/messages.en.ts#L7950-L7957); [compartment detection](https://github.com/henmedia/layerling/blob/126cbded55f1080a2084d5ef0236fd9cc00c761b/apps/web/src/lib/lidTool.ts#L6996-L7020). |
| Push in; Magnets in the corners; four pockets in each part. | OBSERVED FACT; documentation and source code. | The named controls and four paired locations are supported. Placement follows the outline; “corners” is the control's name, not a claim that a heart has four geometric vertices. Exact heart placement still needs inspection. [Lid guide](https://layerling.com/guide/edges-and-hollowing.html); [placement code](https://github.com/henmedia/layerling/blob/126cbded55f1080a2084d5ef0236fd9cc00c761b/apps/web/src/lib/lidTool.ts#L2322-L2373). |
| Labels for the compartments → Outside; HIS and HERS are recessed in the top. | OBSERVED FACT; official documentation. | The documented option engraves the exterior face. HIS/HERS, the hook, cover wording, and the proposed label visuals agree. [Lid guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Recessed lettering lets the lid print flat; visual flips the lid to reveal it. | OBSERVED FACT; official documentation. | This is the documented orientation: exterior face down, lip up. Flipping it to reveal outside lettering is consistent. It does not demonstrate print quality. [Lid guide](https://layerling.com/guide/edges-and-hollowing.html). |
| A box “for two,” with magnets holding it shut. | INTERPRETATION; documented mechanism and design intent. | Two compartments support the intended use. Magnetic closure is documented; actual holding strength is not established by a CAD view. [Lid guide](https://layerling.com/guide/edges-and-hollowing.html). |
| Five more shapes in the full video. | OBSERVED FACT; supplied companion documentation. | Hexagon: hinged Push in with clip; round: Bayonet with flip-top; capsule: hinged Push in with hook clasp; star: Over the top with click bumps; triangle: Push in divided into three lids. [companion.md](companion.md). |
| “Free CAD” in the title. | OBSERVED FACT; official project documentation. | The project describes the browser CAD application as free. [Official README](https://github.com/henmedia/layerling#readme). |

**INTERPRETATION — internal consistency:** No contradictory number, label, or unit appears in the written visual directions. “Size” should show the stated 140 × 130 × 40 mm; HIS AND HERS is a caption, while HIS and HERS are the separate lid labels. The heart recipe matches the companion in size, wall thickness, divider counts, Flush height, lid choice, magnet-pocket count, and label placement. There are no temperatures, angle claims, comparative performance claims, or unsupported “always/never/most” statements to correct. The Fahrenheit-first requirement therefore does not apply.

## 4. Calculations rechecked

The Short contains no explicit arithmetic, but its implied counts were independently checked:

| Item | Label | Arithmetic and result |
|---|---|---|
| Divider count | CALCULATION | 1 across + 0 along = **1 wall**. |
| Compartments for the intended central split | CALCULATION | (1 + 1) × (0 + 1) = 2 × 1 = **2 compartments**, provided the wall spans the heart's interior as intended. |
| Central wall position | CALCULATION | The code uses i / (n + 1). For i = 1 and n = 1: 1 / 2 = **halfway across the interior width**. |
| Magnet pockets and hardware | CALCULATION | 4 box pockets + 4 lid pockets = **8 pockets**. One magnet per pocket gives **8 magnets**, arranged as 8 / 2 = **4 attracting pairs**. The Short correctly counts pockets rather than claiming only four magnets total. |
| Additional shapes | CALCULATION | 6 total shapes − 1 heart = **5 other shapes**. |

Sources for the geometry/count rules: [divider code](https://github.com/henmedia/layerling/blob/126cbded55f1080a2084d5ef0236fd9cc00c761b/apps/web/src/lib/cadShellGrid.ts#L314-L320), [magnet placement](https://github.com/henmedia/layerling/blob/126cbded55f1080a2084d5ef0236fd9cc00c761b/apps/web/src/lib/lidTool.ts#L2322-L2373), and the supplied [companion.md](companion.md). The values 140, 130, 40, and 2.4 are design inputs; they do not require a calculation. No volume, capacity, print-time, or strength estimate can be inferred from them alone.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE for this exact model:** The 140 × 130 × 40 mm heart generates successfully with all eight pockets supported by material, aligned, and clear of the divider and lid lip. Documentation and code support the feature; an actual saved model or recording must confirm this combination. Show both parts' pockets, not just one top view.
- **HYPOTHESIS — UNVERIFIABLE physically:** The printed lid seats correctly, its lettering is readable, and installed magnets retain the lid and remain secured during use. These require printing, assembly, and handling. A rendered closure animation cannot measure magnetic force or establish durability.
- **INTERPRETATION — UNVERIFIABLE as completed footage:** The directions specify matching settings and readable labels, but no finished footage was supplied. A CAD render can demonstrate geometry and intended orientation, not prove successful printing. Keep “prints flat” as an orientation claim, not a claim of zero warping.
- **OBSERVED FACT — verification limit:** The supplied companion establishes the promised content. The actual channel listing, final upload, and end-card destination were not checked, in accordance with the instruction not to search for the published companion.

No slicer, printer, CAD build, physical experiment, or repository test was run for this review.
