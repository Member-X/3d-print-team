# Fact-check: Why My Gyroscope Ornament Fell Apart

## 1. Overall verdict

The Short matches the companion's names, dimensions and promised coverage, and its nominal overlap arithmetic checks out. The central failure explanation needs correction because the ring gap alone does not establish actual travel or prove why the first print came apart. Two smaller corrections clarify which pieces turn on pivots and remove the guarantee that a 0.4 mm clearance prevents fusion: **1 MUST FIX, 2 SHOULD FIX, 0 OPTIONAL**.

Scope: reviewed all narration and visual directions in `script.md`, excluding setup metadata. Used `companion.md` only to check consistency and promised coverage, not as independent verification of physical results or as a draft to fact-check. Web sources were checked on November 28, 2026. Evidence below is official product documentation, government guidance or veterinary guidance; no forum reports, source-code inspection or experimental studies are used. No CAD model, slicer session, printer, footage or physical experiment was inspected or run.

## 2. Findings ordered by severity

### 1. Ring clearance is not a measurement of joint travel or proof of the failure mechanism

**Grade: MUST FIX**  
**Labels: CALCULATION; INTERPRETATION; HYPOTHESIS**  
**Evidence type:** independent geometry calculations using the supplied design description and official CAD documentation. The cause of the actual failure remains **UNVERIFIABLE** from the supplied files.

**Quoted lines:**

> “I worked out why, and it comes down to one rule.”
>
> “A ring can slide sideways by up to the whole gap. Slide it one way, and the pivot on the far side pulls right out.”
>
> “Each pivot reaches about one point nine millimeters in, so even pushed all the way over, it still holds about one point three.”

**Visuals:** “Diagram: ring sliding by the gap, far pivot pulling out.” Rule card: “PIN DEPTH > GAP + A MARGIN.”

**Why:** For rigid, coplanar concentric rings, the one-sided edge gap bounds displacement from the centred position. It does not establish that a complete pivoted assembly can travel that far. The opposing cone can contact its socket first; rotation, flex and print deviations also change the escape path. Saying “up to” is reasonable as an upper bound, but the next sentence and animation turn that bound into a demonstrated cause.

Layerling documents that Cut out uses an offset to enlarge the cavity, and that Offset moves faces by a distance. For an ideal 45-degree conical flank with 0.4 mm normal clearance, contact during axial insertion occurs at about 0.566 mm, before a 0.6 mm edge gap closes. This is an illustrative rigid-geometry calculation for the stated v2 geometry, not a measurement of either print. It shows why the two clearances cannot be treated as interchangeable. [Layerling: Cut out](https://layerling.com/guide/solids-and-holes.html), [Layerling: Offsetting bodies](https://layerling.com/guide/edges-and-hollowing.html).

The subtraction 1.9 − 0.6 = 1.3 mm is correct as a hypothetical axial-overlap calculation. It does not measure holding force or establish retention while the rings flex or rotate. The existing spoken rule of thumb, based on how far the ring can move plus flex allowance, is useful; the card should say the same thing rather than substitute an undefined “GAP.” Matching this explanation in the companion does not independently validate it.

**Replacement wording:**

- Hook's last sentence: “I think shallow pivots were the problem, so I changed the design.”
- Replace the two sideways-slide sentences: “That left very little overlap. Sideways movement pulls one pivot farther out, and flex can let it escape.”
- Replace the v2 overlap sentence: “Each pivot reaches about one point nine millimeters in. A zero point six millimeter sideways shift would still leave about one point three.”
- Keep the spoken rule of thumb. Card: **PIVOT DEPTH > SIDEWAYS TRAVEL + FLEX MARGIN**.

**Visual correction:** Label the diagram “Simplified, rings flat.” Show motion along the pivot axis, not an arbitrary sideways direction. Identify 0.6 mm as the centred ring-edge gap and 1.3 mm as calculated overlap for an assumed 0.6 mm shift. Do not animate one cone passing through solid socket material; show contact and any assumed flex. A spinning clip supports free movement in that moment, not the stated failure cause or a measured retention margin.

### 2. Four pieces do not each have a supporting pair of pivots

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Evidence type:** supplied companion script, specifically “The pivots,” “Cut out the sockets,” and “Inner pivots and the name”; internal topology check, not external documentation of this particular ornament.

**Quoted line:**

> “Three rings and a name disc, each one turning on two little cone pivots.”

**Why:** The construction describes three pivot pairs connecting four bodies. The outer ring carries the first pair and the hanging loop; it is not itself mounted in an additional pair. The two inner rings and the disc each turn relative to the next surrounding ring. Read literally, “each one” assigns a fourth pivot pair to the outer ring.

**Replacement wording:**

> “Three rings and a name disc, linked by three pairs of little cone pivots.”

**Visual correction:** GYRO2 should identify three pairs, six cones total, and distinguish the outer frame from the pieces mounted inside it.

**Source:** `companion.md`, the sections named above. No public URL was supplied for the design, and none is invented. General product documentation confirms grouping bodies but cannot establish the part count of an unseen project: [Layerling: Solids and holes](https://layerling.com/guide/solids-and-holes.html).

### 3. A 0.4 mm design clearance does not guarantee that the print will not fuse

**Grade: SHOULD FIX**  
**Labels: OBSERVED FACT; INTERPRETATION**  
**Evidence type:** official manufacturer and software documentation.

**Quoted line:**

> “In Layerling, Cut out makes a socket for each pivot, with zero point four millimeters of air around it, so nothing fuses while it prints.”

**Why:** “Cut out” and “Clearance” are correct names, and the documentation supports enlarging the cavity around the retained part. The last clause promises a physical outcome that the setting cannot guarantee. Prusa explicitly says there is no universal fit allowance; geometry, calibration, settings and material matter. Layerling also notes that between-layer gaps must survive layer discretization. [Layerling: Cut out](https://layerling.com/guide/solids-and-holes.html), [Prusa: Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135), [Layerling: Checking clearance](https://layerling.com/guide/measuring-and-notes.html).

**Replacement wording:**

> “In Layerling, Cut out makes each socket with zero point four millimeters of clearance around the pivot. That helps keep the parts from fusing.”

**Visual correction and confirmed missing context:** Keep “Cut out / Clearance 0.4,” but label the section-view dimension **DESIGNED PIVOT CLEARANCE: 0.4 mm**. Add a brief caption near the printing instruction: **CHECK THE SLICED GAPS AND FIRST LAYER**. First-layer spread can reduce clearance, which matters even with supports and brim disabled. The companion already includes this check, so the caption restores relevant context without adding narration. [Prusa: Elephant foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487).

Measure the 0.4 mm offset perpendicular to the cone flank. An arrow along the pivot axis represents a different distance; do not label that arrow 0.4 mm without measuring it.

## 3. Claims that check out

“Checks out” below distinguishes documented behavior, arithmetic and agreement between scripts. Agreement between scripts is not proof that the physical print performed as described.

| Claim or visual | Label and evidence type | Result and source |
|---|---|---|
| Four pieces: three rings and a name disc | CALCULATION; supplied script comparison | 3 + 1 = 4. Matches the companion's construction. The pivot wording needs Finding 2. |
| Cut out, Clearance 0.4, and a section view of the socket | OBSERVED FACT; official documentation | Tool names and intended operation are correct. Section view with Measure can inspect a designed internal gap. [Cut out](https://layerling.com/guide/solids-and-holes.html), [Measuring](https://layerling.com/guide/measuring-and-notes.html). Actual GYRO3 footage is unavailable. |
| V1: about 1 mm gap and 1 mm engagement; v2: 0.6 mm gap, thicker walls and bigger cones | OBSERVED FACT; supplied text comparison only | These descriptions match the companion's failure/fix section. V2's ring gap is independently consistent with its listed dimensions. V1 dimensions and the physical size comparison remain unverified. |
| About 1.9 mm engagement and 1.3 mm remaining after a 0.6 mm axial shift | CALCULATION | Correct nominal arithmetic, with the assumptions in Section 4. Finding 1 addresses its physical interpretation. |
| Supports off and no brim for this design | INTERPRETATION; official documentation plus companion consistency | Reasonable model-specific instructions for preserving moving gaps. Brims add first-layer material; support needs depend on geometry and settings. This exact model still needs a sliced preview and successful print. [Prusa: Brim](https://help.prusa3d.com/article/skirt-and-brim_133969), [Prusa: Modeling for printing](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). |
| Scaling down shrinks the gaps | CALCULATION; official scaling documentation | Uniform scaling multiplies every model distance, including gaps, by the scale factor. Keeping this design at its intended size is sound advice. [Prusa: Scale tools](https://help.prusa3d.com/article/move-rotate-scale-tools_1914). |
| “This one's for Lailani” and GYRO5 name disc | OBSERVED FACT; supplied text comparison only | “Lailani” matches the companion's gyroscope name and GYRO5 label. The actual recipient and printed spelling are not independently verified. |
| “The full build, plus a tree and a snowflake” | OBSERVED FACT; supplied companion text | Confirmed: the companion covers all three builds and the gyroscope revision. It was not searched for online. Live publication/channel placement is outside the supplied evidence. |
| “SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS” | OBSERVED FACT; government and veterinary guidance | Appropriate precaution. CPSC recommends keeping decorations with small removable parts away from children; VCA identifies small ornaments as a pet choking hazard. This is not a safety certification of the print. [CPSC](https://www.cpsc.gov/s3fs-public/611.pdf), [VCA](https://vcahospitals.com/resources/lifestyle/tips-for-a-safe-hazard-free-pet-holiday). |

**INTERPRETATION, visual consistency:** The requested v1/v2 comparison should distinguish **ring-edge gap** (1.0 / 0.6 mm), **nominal pivot engagement** (about 1.0 / 1.9 mm), and the separate **v2 pivot clearance** (0.4 mm). The Short's visual directions contain no conflicting numeric value. GYRO1, GYRO2, GYRO3 and GYRO5 refer to the matching subjects in the companion; actual images were not supplied.

**OBSERVED FACT, supplied text:** The Short contains no temperatures or explicit angular measurements, so there is no Fahrenheit/Celsius ordering violation or spoken angle-reference mismatch. “Gyroscope ornament” functions as the design's name here; the Short makes no claim about gyroscopic stabilization or precession.

## 4. Calculations rechecked

All entries here are **CALCULATION**, not experimental measurements. Companion dimensions are inputs for checking the Short, not independently verified measurements of a model or print.

1. **Body and pivot count:** 3 rings + 1 disc = **4 bodies**. Three connections × 2 cones = **6 pivots**.

2. **V2 one-sided ring-edge gaps:** With a 4.5 mm radial wall, inner diameter = outer diameter − 2 × 4.5 mm.

   | Interface | Arithmetic | One-sided gap |
   |---|---|---|
   | Outer ring / second ring | [70 − (2 × 4.5) − 59.8] / 2 | **0.6 mm** |
   | Second / third ring | [59.8 − (2 × 4.5) − 49.6] / 2 | **0.6 mm** |
   | Third ring / name disc | [49.6 − (2 × 4.5) − 39.4] / 2 | **0.6 mm** |

   The diameter difference is 1.2 mm, not the one-sided gap. Ignoring pivots, rigid flat rings can move 0.6 mm from centred to edge contact; extreme-to-extreme travel would be 2 × 0.6 = 1.2 mm. Neither value measures travel of the complete joint.

3. **Nominal v2 pivot engagement:** Assume the companion's 3 mm cone length, inward-pointing orientation, and centre-based X/Y position. Layerling documents X/Y as bounding-box centres when “Measured from” is “Centre.” [Position documentation](https://layerling.com/guide/select-and-arrange.html).

   | Receiving part | Tip position on positive axis | Receiving outer radius minus tip position |
   |---|---|---|
   | Second ring | 29.5 − 3/2 = 28.0 mm | 59.8/2 − 28.0 = **1.9 mm** |
   | Third ring | 24.4 − 3/2 = 22.9 mm | 49.6/2 − 22.9 = **1.9 mm** |
   | Name disc | 19.3 − 3/2 = 17.8 mm | 39.4/2 − 17.8 = **1.9 mm** |

   These are axial penetrations past the receiving body's original outer boundary. They are not the cone's full 3 mm length, a socket-bottom distance, or a force rating.

4. **Remaining nominal overlap:** V2: 1.9 − 0.6 = **1.3 mm**. V1: about 1.0 − 1.0 = **about 0 mm**, only if that much axial withdrawal actually occurs. Approximate inputs do not establish an exact release threshold.

5. **Cone-contact cross-check:** The companion's v2 cone has radius 3 mm and axial height 3 mm. Its flank angle to the cone axis is arctan(3/3) = **45°**; its included apex angle is **90°**. For ideal matching flanks with normal offset c = 0.4 mm, axial displacement d closes the gap by d × sin(45°). Thus d = 0.4 / 0.70710678 = **0.5657 mm**. This is ideal flank contact, not a measured travel limit or a recalculation of the printed ornament. It assumes rigid aligned cones, an intact matching flank and a true normal offset. [Layerling: Offset behavior](https://layerling.com/guide/edges-and-hollowing.html).

6. **Scaling example, illustrative rather than a script value:** At 50% uniform scale, 0.4 × 0.5 = **0.2 mm** pivot clearance; 0.6 × 0.5 = **0.3 mm** ring-edge gap. Printed dimensional errors need not shrink proportionally. [Prusa: Scale tools](https://help.prusa3d.com/article/move-rotate-scale-tools_1914), [Prusa: Tolerances](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

## 5. What cannot be verified without a real demonstration

- **INTERPRETATION; UNVERIFIABLE personal observations:** “My first gyroscope ornament spun perfectly,” “fell apart in my hand,” and “this one ... stays together.” Both scripts report these events, but neither is independent evidence. The proposed v1 and v2 clips can substantiate what happens on camera. A single spinning shot cannot establish durability or isolate the reason for failure. These observations can remain plain if the footage supports them.
- **HYPOTHESIS; UNVERIFIABLE failure cause:** Shallow engagement, sideways displacement and flex plausibly explain escape, but a clip of separated pieces does not establish that sequence. Demonstrate the joint under controlled movement, showing where contact occurs and how the far pivot exits. Changing gap, wall thickness and cone size together cannot isolate which change caused improvement.
- **INTERPRETATION; UNVERIFIABLE dimensions and visuals:** No v1 CAD file, either printed specimen, or GYRO footage was supplied. Measure v1's gap and engagement; confirm v2's settings and labelled section before treating the comparison as measured fact. A CAD section establishes designed dimensions, not as-printed clearance. [Layerling: Measuring](https://layerling.com/guide/measuring-and-notes.html).
- **INTERPRETATION; UNVERIFIABLE printing outcome:** A successful print and its slicer settings are needed to confirm that this exact model prints linked, moves freely, and needs neither supports nor brim on the demonstrated setup. Check the actual first layer too; a sliced preview does not reproduce physical first-layer spread. [Prusa: Elephant foot compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487).
- **INTERPRETATION; UNVERIFIABLE retention performance:** Nominal overlap is not a load test. A repeatable handling demonstration can support the limited claim that this sample stayed together under that handling; it cannot certify child safety or lifetime performance.
