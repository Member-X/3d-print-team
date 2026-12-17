# Fact-check: A Tool-Case Draw Latch, Printed in Place

## 1. Overall verdict

The Short is substantially supported by Layerling's documentation and version 1.191.0 source code, and its full-video promise matches companion.md. Clarify what “centre” means and change the wall allowance to about 26 mm for the default lid thickness. No MUST FIX errors were found; physical printing and retention remain unverified, while the existing “designed to print” wording appropriately describes design intent.

Scope: All narration and proposed visuals were reviewed. Setup headers were excluded as claims; companion.md was used only to check coverage and consistency, never as independent technical evidence. Web searches located official documentation and release notes; version-tagged source files were then retrieved directly from GitHub and read. No slicer, CAD application, printer, repository tests or physical experiment was run. No forum or issue report is used as factual support.

## 2. Findings ordered by severity

### 1. Clarify the mechanical centre

**Quoted line:** “It snaps past the middle point and stays shut, pulling the lid down as it goes.”

**Related visual:** “OVER CENTRE = STAYS SHUT.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code and manufacturer documentation.**

“Middle point” can sound like halfway through the lever's travel. The source defines dead centre as the cross pin reaching the line through the box pivot and lid pin, with greatest required link extension there. The closed geometry lies 20 degrees beyond that alignment. The caption names the correct principle, but the narration never explains that name. This is a clarity problem with the mechanical explanation, not evidence that the mechanism is incorrectly designed.

**Replacement:** “The lever goes over centre, where the three pins line up, then stays shut with the link pulling the lid down.”

**Visual replacement:** “OVER CENTRE: PAST PIN ALIGNMENT.” Show a side-view line through the box and lid pins, and the cross pin passing it. A close-up alone may not make the alignment visible.

**Sources:** [Layerling geometry, lines 4–25 and 45–46](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts); [Southco's explanation of lever-operated over-centre draw latches](https://southco.com/en_gb_int/latches/draw-latches/fixed-grip-draw-latches/tl-over-center-series-latches).

### 2. Allow about 26 mm below the rim at the defaults

**Quoted line:** “At the standard twelve millimeter width, it needs about twenty five millimeters of wall below the rim.”

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: source code; official documentation supplies a coarser approximation.**

The 12 mm default is correct. At the default 2 mm lid thickness, the lowest attachment extends 25.77785 mm below the rim. The software rounds the insufficient-height message upward to 26 mm. The guide does say approximately 25 mm, so the script faithfully follows it, but a box with exactly 25 mm available fails the source's height check. This matters because the sentence tells viewers how much room to provide. Lid thickness also enters the calculation; width alone does not completely determine the requirement.

**Replacement:** “At twelve millimeters wide, with the default lid thickness, allow about twenty six millimeters of wall below the rim.”

**Visual:** If a dimension is added, label it “BELOW RIM: ABOUT 26 MM” and retain the default lid thickness for that example.

**Sources:** [Default width, line 18](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidLatch.ts); [lid defaults and height check, lines 313–320 and 4628–4632](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidTool.ts); [geometry formulas, lines 114–155](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts); [official guide's approximate allowance](https://layerling.com/guide/edges-and-hollowing.html).

**Companion consistency:** The published companion also says about 25 mm. This proposed correction deliberately makes the Short more precise; the original files currently agree. It does not require editing or otherwise fact-checking the companion.

### 3. Consider retaining the companion's brief test-print reminder

**Section:** CLOSE, particularly “Like, share and subscribe.”

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: official release documentation and supplied companion text.**

The introductory release notes explicitly distinguish kernel checks from physical printing. That historical statement does not establish whether anybody has printed the design since. The Short already says “designed to print,” so no blanket hedge or announcement that the design is untested is required. A brief practical reminder would nevertheless carry over the companion's advice to try one before making several, without extending the Short.

**Replacement for the engagement request:** “Print one and try it first.”

**Sources:** [Layerling 1.179.0 release notes, draw-latch entry](https://github.com/henmedia/layerling/releases/tag/v1.179.0); supplied companion.md, “WHICH ONE,” final narration sentence. The local companion has no supplied public URL and was not searched for online.

## 3. Claims that check out

All rows below are **OBSERVED FACT** unless otherwise stated. “Supported” means supported by the specified documentation or code, not independently demonstrated in plastic.

| Claim or visual | Result and evidence |
|---|---|
| A tool-case-style latch is available in Layerling's Lid tool and prints with the box. | Supported as a product feature and intended print arrangement. Official [release documentation](https://github.com/henmedia/layerling/releases/tag/v1.179.0) and [product description](https://layerling.com/). “Now” is reasonable for this recent addition. |
| Lever pivots below the rim; its link has an upper hook that engages the lid pin. | Supported by [source geometry](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts), lines 4–25. |
| Put the lid on, engage the hook, press the lever toward the wall; pull its lower lip outward to open. | Supported operating sequence in the [English interface text](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/messages.en.ts), lines 6711–6716. |
| The mechanism pulls the lid down and holds the lever closed. | Supported design principle. [Southco manufacturer documentation](https://southco.com/en_gb_int/latches/draw-latches/fixed-grip-draw-latches/tl-over-center-series-latches) independently explains this action; [Layerling's geometry](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts) implements it. Finding 1 concerns the explanation of centre. |
| Select Push in or Flat, set Latches to one, choose Draw latches. | Names and conditional tile display confirmed in [English labels](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/messages.en.ts) and [LidPanel](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/workplane/LidPanel.tsx), lines 907–970. Assumes a suitable box with room for the latch. |
| Clamp starts at two tenths of a millimeter; visual shows Clamp 0.2. | Default and label confirmed in [geometry constants](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts), line 28, and [panel code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/components/workplane/LidPanel.tsx), line 970. Narration and proposed number agree. |
| Clamp describes how far the link has to stretch when closed. | Correct as nominal end-to-end elastic deflection after play is taken up. It is neither force nor a measured lid displacement. [Source comments and pull calculation](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts), lines 16–25 and 159–166. |
| Moving parts are designed to print in place, upright, without supports. | Supported design intent in the [official guide](https://layerling.com/guide/edges-and-hollowing.html) and [source construction](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts). The word “designed” appropriately limits the claim. |
| The standard width is 12 mm. | Confirmed by [default constant](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidLatch.ts), line 18, and its use in [lid defaults](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidTool.ts), line 319. |
| “The other six latches, and a hinge that clicks on” are in the full video. | Supplied companion.md covers Clips, Sliders, Bolts, Snap hooks, Turn buttons and Hook clasps, plus “A HINGE THAT CLICKS ON.” Its Draw Latches chapter agrees with the Short's names, values and operating sequence. This checks the supplied script, not the published edit. |
| Hook visual, settings visual and end card match their narration. | **INTERPRETATION:** Their written directions agree with the narration. Actual footage and the destination of the end card were not supplied. The over-centre caption is addressed in finding 1. |

No temperatures appear, so Fahrenheit-first formatting is not applicable. No numerical angle is stated in the Short. No additional unsupported “always,” “never,” “most,” “usually” or comparative performance claim was found. No specific unsafe instruction warrants a separate safety finding; the tool-case comparison should not be treated as a load rating.

## 4. Calculations rechecked

### Decimal and latch count

**CALCULATION:** Two tenths of a millimeter = 2 / 10 mm = **0.2 mm**, matching the settings visual.

**CALCULATION:** Seven latch kinds minus the featured draw latch = 7 − 1 = **six other kinds**. The six named companion sections independently match this count. Seven kinds are also enumerated in [source code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidTool.ts), lines 293–294.

### Wall allowance, independently evaluated from the formulas

**CALCULATION; evidence: source code.** I evaluated the arithmetic separately in Python, without running Layerling. Inputs are width 12 mm, lid thickness 2 mm and Clamp 0.2 mm. Coordinates below use the lid-pin centre as vertical zero, matching the source.

From [lidDrawLatch.ts](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidDrawLatch.ts), lines 118–151:

- Pin radius: 12 / 8 = **1.5 mm**.
- Lever ring radius: 1.5 + 0.3 + 1.6 = **3.4 mm**.
- Link ring radius: 1.5 + 0.3 + 1.4 = **3.2 mm**.
- Cross-pin arm: 3.4 + 3.2 + 0.4 = **7.0 mm**.
- Cheek radius: 1.5 + (0.8 × 1.5) = **2.7 mm**.
- Pivot depth: 2.7 + 3.4 + 0.3 + 0.3 = **6.7 mm**.
- Cross-pin height: −6.7 − 7 × cos(20°) = **−13.27785 mm**.
- Outward offset: max(3.8, 4.2, 3.1, 7 × sin(20°) + 3.2 + 0.4) = **5.99414 mm**.
- Cross-pin outward position: 5.99414 − 7 × sin(20°) = **3.6 mm**.
- Rest reach: 3.6 − (1.5 + 1.6) + 1.5 = **2.0 mm**.
- Rest top: −13.27785 − 7 − 0.3 = **−20.57785 mm**.
- Rest bottom: −20.57785 − 1 − (2.0 + 0.4) = **−23.97785 mm**.
- Cheek bottom: −6.7 − 5.99414 − 0.4 − 2.7 × √2 = **−16.91252 mm**. The rest is lower and controls the allowance.
- Hook outer radius: 1.5 + 0.3 + 2 = **3.8 mm**.

The lid pin sits 2 − 3.8 = **−1.8 mm relative to the rim**. Required wall height is therefore 1.8 + 23.97785 = **25.77785 mm**. The [height-check code](https://raw.githubusercontent.com/henmedia/layerling/v1.191.0/apps/web/src/lib/lidTool.ts), lines 4630–4632, reports ceil(25.77785 × 2) / 2 = 52 / 2 = **26 mm**. This is the basis for finding 2.

### Clamp and over-centre geometry

**CALCULATION; evidence: the same source geometry.** Closed pin separation is √((7 × sin(20°))² + (6.7 + 7 × cos(20°))²) = **13.49197 mm**. The designed shortening is 3 × 0.3 + 0.2 = **1.1 mm**, so nominal link length is 13.49197 − 1.1 = **12.39197 mm**.

After taking up the three clearances, closed deflection is 13.49197 − 12.39197 − 0.9 = **0.2 mm**. At dead centre it is (6.7 + 7) − 12.39197 − 0.9 = **0.40803 mm**, exceeding closed deflection by **0.20803 mm**. This verifies the geometric over-centre premise, not physical spring force or durability. The 20° reference is the lever's departure from pin alignment, not an angle measured from the print bed.

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION — UNVERIFIABLE from the supplied material:** Whether a particular printer and filament produce freely moving, support-free parts with the intended fit. CAD separation establishes geometry, not print success.
- **INTERPRETATION — UNVERIFIABLE:** Actual closing force, elastic recovery, retention under handling and repeated-use life. The [introductory release notes](https://github.com/henmedia/layerling/releases/tag/v1.179.0) report kernel checks rather than a physical print. No strength or lifetime claim should be inferred from a CAD animation.
- **INTERPRETATION — UNVERIFIABLE:** Actual link deformation of precisely 0.2 mm. A Clamp field or animation shows a setting; direct measurements under load would be needed to establish real deformation. Opening and closing a sample alone would not quantify it.
- **INTERPRETATION — UNVERIFIABLE:** Whether the DRAW_LATCHES clip visibly demonstrates the described motion, the final graphic shows the correct pin alignment, and the end card points to the intended upload. Only written visual directions were supplied. Companion coverage was verified against companion.md as requested, without searching for the published video.

**Finding count: 0 MUST FIX, 2 SHOULD FIX, 1 OPTIONAL.**
