# Fact-check: A Printed Stamp and Die for Leather

## 1. Overall verdict

The Short accurately describes Layerling's main controls, and its 1 mm cutting-clearance example is correct. Its central promise of cutting leather with this particular printed tool remains unverified, while the general clearance rule omits a minimum and several lines turn design intentions into guaranteed physical results. The six-other-types referral matches companion.md, with no conflicting numerical examples or setting names between the two scripts.

Reviewed on December 14, 2026. Evidence includes web searches, official documentation, and the public Layerling v1.201.0 source at commit `af3d16777ed7454de4fbd10e9f0278911e81fe2b`. Source inspection establishes programmed geometry, not successful printing or cutting. Setup headers were excluded from the claim audit; companion.md was used only for coverage and consistency, not as independent factual evidence. No slicer, printer, press, or physical experiment was run.

## 2. Findings ordered by severity

### 1. The hook promises an unverified physical result and can imply one printed pair does both jobs

**Script:** “This printed stamp and die can press a star into leather, or cut it right out. One setting decides which.”

**Grade: MUST FIX**  
**Label: HYPOTHESIS** for successful cutting with the pictured tool; **OBSERVED FACT** for the different generated geometries.  
**Evidence:** Official documentation and inspected source code. **Status: UNVERIFIABLE** for this particular printed tool's leather-cutting performance.

Layerling provides forming and cutting designs, but a mode name and a CAD preview do not demonstrate that the printed star cuts leather. The source changes the clearance, removes the forming radius, and makes the cutting cavity go through the die. These are different geometries to generate and print, not a setting that changes an already printed pair.

No supplied physical result or located primary test validates this exact tool, leather, and printing setup. Prusa's documentation also explains that fit depends on calibration, geometry, orientation, and material. Therefore the displayed 0.07 mm is a nominal design gap, not a measured printed gap. This is not evidence that printed leather cutting is impossible; it is insufficient evidence for the specific promise.

**Replacement:** “Layerling designs a star stamp and die for leather. One setting switches between forming and cutting designs before you print.”

**Visual:** Label the software footage “FORMING DESIGN” and “CUTTING DESIGN.” Retain a claim of successful leather cutting only with an actual test of the shown design. The title's cutting promise has the same evidence gap; a suitable design-focused title is “Design a Leather Stamp and Die in Layerling #Shorts.”

**Sources:** [Layerling official guide, Molds and dies](https://layerling.com/guide/edges-and-hollowing.html); [v1.201.0 geometry generation, lines 2560–2667](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2560-L2667); [Prusa official guidance, Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 2. Seven percent is not the complete cutting-clearance rule

**Script:** “Switch to Cut, and the gap drops to about seven percent of the sheet per side.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Inspected source code, `moldDieClearance`, lines 364–370.

The program rounds seven percent of thickness to the nearest 0.01 mm, then applies a 0.05 mm minimum. The stated 1 mm example is correct, but the general statement misleads for thinner sheets: a 0.5 mm sheet receives 0.05 mm per side, which is 10 percent. This is Layerling's design rule, not a verified universal optimum for leather and card.

**Replacement:** “Cut uses about seven percent per side, with a minimum gap of five hundredths of a millimeter.”

**Visual:** Keep “CUT: 0.07 mm PER SIDE” while showing “Material thickness: 1 mm.” A small “MINIMUM: 0.05 mm” note can carry the exception if spoken timing is tight.

**Source:** [Layerling v1.201.0 clearance function](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L364-L370).

### 3. Clearance and rounding reduce a risk; they do not guarantee no crushing or inevitable tearing

**Script:** “On Form or emboss, the gap around the stamp matches the sheet's thickness, so the leather bends instead of getting crushed. The stamp's edge is rounded too, because a sharp edge tears leather.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Source code and official documentation describe the design and its intent; they are not material-test results.

The sheet-thickness clearance is correct, and the default forming stamp has a rounded edge. However, a lateral allowance does not establish the outcome under every pressing load, with every leather, or at every part of an outline. Likewise, “a sharp edge tears leather” states an inevitable outcome that the inspected evidence does not establish. The code itself includes a warning for narrow outline details, so clearance alone is not its entire suitability check.

Keep the ordinary explanation, but express the protection as intended risk reduction. This also avoids making the companion's separate sharp-detail relief mode sound inherently unusable, without fact-checking that published video.

**Replacement:** “Form or emboss leaves the sheet's thickness on each side, giving the leather room to bend. The rounded stamp edge helps reduce tearing.”

**Visual:** Replace “GAP = SHEET” with “GAP PER SIDE = SHEET THICKNESS.” Keep “ROUNDED EDGE” on the default forming stamp only. The drawing should indicate the lateral wall gap, not imply every distance around the rounded profile equals the thickness.

**Sources:** [Clearance function](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L364-L370); [default forming parameters](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L230); [rounding and narrow-detail warning logic](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2567-L2612); [official guide](https://layerling.com/guide/edges-and-hollowing.html).

### 4. A through-opening does not establish that the piece drops out

**Script:** “The die is open underneath, so the piece drops through.”  
**Visual:** “Use: Cut, die open below.”

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence:** Source code establishes the opening and assembly orientation. Free release remains **UNVERIFIABLE** without a physical demonstration.

The cutting cavity passes through the whole die. However, “underneath” depends on orientation: the source and companion's STAMP AND DIE chapter place the die over the stamp after turning it over. In that assembly, a cut piece can be pushed toward the upper opening; downward free fall is not established. The official guide repeats the falling-out description, but that wording is not an observed release test.

**Replacement:** “The cutting die has a through-opening for the cut piece to come out.”

**Visual:** Show a section labeled “THROUGH-OPENING.” If assembly is animated, turn the die over onto the stamp as the companion specifies. Do not animate a gravity-driven drop as proof of successful release.

**Sources:** [cavity orientation and through-cut geometry](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2615-L2652); [guide-pin assembly](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2653-L2667); [official guide](https://layerling.com/guide/edges-and-hollowing.html). Companion comparison: local `companion.md`, STAMP AND DIE; no web lookup of the published video.

### 5. The pressing advice needs a brief safety cue

**Script:** “Guide pins line the plates up when you press. Try it on a scrap first.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT** for press hazards; **INTERPRETATION** for adding the cue here.  
**Evidence:** Manufacturer safety documentation, Grizzly H7830/H7831 arbor-press manual, PDF page 2.

Scrap testing checks a result; it does not protect hands or eyes. The press manual identifies pinch/crush hazards and the possibility of workpieces being ejected, and instructs operators to use eye protection and keep hands clear. The Short does not specify the force or press, so no safe load for these printed parts can be certified from it.

**Replacement:** Keep the existing narration. Add the short on-screen instruction: “Wear safety glasses. Keep fingers clear.”

**Visual:** Any physical pressing footage should follow the actual press manufacturer's instructions and keep fingers outside the closing area. This does not require a longer spoken safety segment.

**Source:** [Grizzly manufacturer arbor-press manual, Safety Instructions](https://cdn0.grizzly.com/manuals/h7830_m.pdf#page=2).

### 6. Identify a suitable leather and its preparation for the forming test

**Script/section:** FORM's unqualified “leather,” and CUT's “Try it on a scrap first.”

**Grade: SHOULD FIX**  
**Label: OBSERVED FACT**  
**Evidence:** Tandy Leather's own instructional article, published on its blog. This is supplier guidance, not a controlled study of the Layerling tool.

Tandy recommends slightly damp vegetable-tanned leather for stamping and testing an impression on scrap. The Short offers a practical leather-stamping use without identifying this useful starting material or preparation. This does not establish that other leathers cannot be embossed, and it does not validate cutting.

**Replacement for the scrap line:** “For forming, test slightly damp vegetable-tanned leather on scrap first.”

**Visual:** Place “FORMING: SLIGHTLY DAMP VEG-TANNED LEATHER” in FORM, so viewers do not mistake casing advice for a requirement of the card-cutting example. Retain “TEST ON SCRAP” for cutting too; the intended cutting material needs its own test.

**Source:** [Tandy Leather, How to Stamp Leather: A Beginner's Guide](https://tandyleather.com/blogs/tandy-blog/how-to-stamp-leather-a-beginner-s-guide).

## 3. Claims that check out

| Claim or visual | Label and evidence type | Result and source |
|---|---|---|
| Open “Mold and die”; choose “Stamp and die”; “Use,” “Form / emboss,” “Cut,” and “Material thickness” | OBSERVED FACT; official documentation and source code | Names are correct. Speaking “and” for “&,” or “or” for “/,” is harmless. [Guide](https://layerling.com/guide/edges-and-hollowing.html), [English labels](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7463-L7506). |
| Form mode uses the sheet thickness as clearance per side; the visual uses 1 mm material | OBSERVED FACT; source code | Correct nominal lateral clearance: 1 mm for the 1 mm setting. [Function](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L364-L370). |
| The default forming stamp has a rounded edge | OBSERVED FACT; source code | Default rounding is 1 mm, applied in Form mode. The “ROUNDED EDGE” graphic agrees with that setup. [Default](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L230), [implementation](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2567-L2612). |
| A 1 mm card gives 0.07 mm cutting clearance per side | CALCULATION; independently recomputed against source code | Correct. Narration and “CUT: 0.07 mm PER SIDE” agree. This is a design dimension, not a cutting-performance measurement. [Function](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L364-L370). |
| The cutting die is open through its thickness; guide pins align the plates | OBSERVED FACT; source code | Both features are present. “STAMP + DIE” and “GUIDE PINS” are appropriate labels. Actual fit remains untested. [Geometry](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2645-L2667). |
| Try a stamp on scrap first | OBSERVED FACT; supplier documentation | Supported for checking impression appearance and depth. It does not measure clearance or establish a safe force. [Tandy instructions](https://tandyleather.com/blogs/tandy-blog/how-to-stamp-leather-a-beginner-s-guide). |
| “Six more kinds of molds are in the full video” | OBSERVED FACT; supplied companion manuscript, coverage check only | The companion covers two-part mold, open mold, silicone pour box, silicone skin mold, core mold for a vessel, and two cases for mold halves. These are six other tool choices; the latter two silicone options and the cases are mold-making workflows. The referral is fair shorthand. Source: local `companion.md`, corresponding chapters. |

**Companion consistency — OBSERVED FACT, supplied manuscript:** The STAMP AND DIE chapter agrees on the 1 mm forming example, 0.07 mm cutting example, per-side reference, mode names, rounding, and guide pins. Its final assembly instruction explains the orientation concern in finding 4. The closing “Here's the star stamp and its die” and end card are consistent with the planned subject, but the actual footage and working channel link were not supplied for inspection.

**Other checks — OBSERVED FACT, reviewed script text:** There are no temperature claims in the Short, so Fahrenheit-first ordering needs no correction. There are no angle claims or mixed angle references. Millimeters are used consistently. No additional unsupported prevalence or comparative claims such as “most,” “usually,” or “far less” occur.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed. Input rule: [Layerling v1.201.0 `moldDieClearance`](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L364-L370).

Let `t` be sheet thickness in millimeters and `c` be clearance on one side.

- **Form:** `c = t`. For `t = 1 mm`, `c = 1 mm` per side. Across two opposing parallel walls, the opening is `2 × 1 = 2 mm` wider than the stamp.
- **Cut, exact programmed rule:** `c = max(0.05, round(0.07 × t × 100) / 100)` mm. The rounding is to the nearest hundredth of a millimeter.
- **Short's example:** `7 / 100 × 1 mm = 0.07 mm`. Applying the code gives `max(0.05, round(7) / 100) = max(0.05, 0.07) = 0.07 mm`. Seven hundredths is correct.
- **Per-side versus total:** `2 × 0.07 = 0.14 mm` total width difference across opposing parallel walls. The Short correctly labels 0.07 mm as per side; it must not be drawn as the total width difference.
- **Minimum-gap counterexample:** For `t = 0.5 mm`, `0.07 × 0.5 = 0.035 mm`; rounded to hundredths, `0.04 mm`; minimum applied, `max(0.05, 0.04) = 0.05 mm`. Relative clearance is `0.05 / 0.5 × 100 = 10%` per side.
- **Companion count:** Seven named tool choices, minus this Short's stamp-and-die choice, gives `7 − 1 = 6` other choices. Verified by enumerating companion.md, not by looking up the video.

The two-side width calculations describe opposite parallel walls. They are not a claim about every tip-to-tip dimension of a star's offset outline.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE:** This particular printed star cleanly forms or cuts the intended leather, or cuts the stated card. A useful demonstration must identify the sheet, thickness, print material and settings, pressing setup, and show the resulting piece. CAD animation verifies none of those physical outcomes. [Programmed geometry](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2560-L2670).
- **HYPOTHESIS — UNVERIFIABLE:** The physical cutting gap is 0.07 mm everywhere and the pins maintain sufficient alignment under load. A successful scrap cut alone does not measure that gap. Dimensional inspection with stated measurement uncertainty and an alignment check are needed. [Prusa tolerance guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).
- **HYPOTHESIS — UNVERIFIABLE:** The cut piece falls freely through the die in the shown orientation. The actual release must be observed; a through-hole in the model establishes only an exit path. [Cavity and orientation source](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2615-L2652).
- **HYPOTHESIS — UNVERIFIABLE:** One scrap trial establishes repeatability, tool life, or a maximum safe force. Repeated trials and load-specific evidence would be needed for those additional claims, which the Short should not imply. [Press safety documentation](https://cdn0.grizzly.com/manuals/h7830_m.pdf#page=2).

Only textual visual directions were supplied. The actual screen recording, rendered numbers, star geometry, physical prints, and end-card destination remain uninspected. No forum or issue report was used as decisive evidence, and no located study directly validated this exact leather-cutting setup.

**Finding totals: 1 MUST FIX, 5 SHOULD FIX, 0 OPTIONAL.**
