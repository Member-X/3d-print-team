# Fact-check: The Truth About "Stronger" Infill Patterns

## 1. Overall verdict

The central message is sound: useful infill choices depend on the part, its printing orientation, and how it is loaded. The draft needs substantive corrections to its direction-only selection rule, gyroid isotropy, concentric performance, and unsupported strength rankings. Keep the accessible structure, but revise the graphics alongside the narration and present the bracket settings as an unvalidated starting point.

Review date: November 16, 2026. Scope: all [NARRATION] passages and proposed [VISUAL] content; setup headers were excluded. No slicer, printer, mechanical experiment, or finished animation was run or inspected. Manufacturer recommendations are identified as documentation, not independent measurements; no finding relies on a forum, blog by an unrelated author, or issue report.

**Finding totals: 7 MUST FIX, 8 SHOULD FIX, 2 OPTIONAL.** Repeated versions of the same problem are grouped.

## 2. Findings ordered by severity

### 1. Force direction alone cannot select the pattern

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Sections:** Hook, 1:15, 3:10, 7:45, and closing takeaway.

> "Most loads come in three flavors."
>
> "If it's mostly weight from the top, like feet, stands and shelf supports, use a column pattern."

**Why:** Compression, bending, twisting, and impact are not interchangeable with directions. A downward load can bend a bracket, as the payoff correctly explains. "Everything at once" also conflates different loading modes. The DOWN branch therefore contradicts the bracket example. Moreover, the columns run along the printer's build direction, which need not remain vertical when the part is installed.

Engineering Statics explicitly distinguishes axial force, shear, and bending moment. Its L-shaped example is particularly relevant. This is mechanics documentation, not a pattern-ranking experiment. [Engineering Statics: Internal Forces](https://engineeringstatics.org/Chapter_08-internal-forces.html).

**Replacement:**

> "Start with how the part is loaded: squeezed, bent, pulled, or twisted. The force's direction matters, but so do the supports."
>
> "For compression along the printed columns, grid or triangles are sensible starting points. Shelf brackets need the bending check first."
>
> "Before you pick a pattern, ask how the part carries the load."

**Visual:** Replace DOWN with COMPRESSION ALONG BUILD Z. Add BENDING → WALLS AND PRINT ORIENTATION FIRST. Keep a build-axis marker when the part rotates. "Mixed or uncertain loads → consider gyroid/cubic" can remain a recommendation.

### 2. Gyroid does not remove every weak direction

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Section:** 5:00.

> "There's no weak axis to worry about."
>
> "What gyroid gives you is no bad direction..."

**Why:** Some manufacturer descriptions do call gyroid equally strong in all directions, but that is not a guarantee for a printed part. A 2021 PLA study reported low anisotropy specifically under compression. A 2026 PA6-CF study measured gyroid compressive yield-strength anisotropy ratios of 1.5–1.9. The latter is a material-specific counterexample, not a predicted ratio for this video's prints. Geometry, material, and layer bonding still matter.

Evidence: original experimental studies, not a test performed for this review. [2021 gyroid study, university abstract](https://researchportal.ulisboa.pt/en/publications/study-on-3d-printing-of-gyroid-based-structures-for-superior-stru/); [2026 PA6-CF study, anisotropy discussion](https://link.springer.com/article/10.1007/s00170-026-18397-8).

**Replacement:**

> "Gyroid spreads support through three dimensions, so it's a useful all-rounder. But printed parts can still be weaker across their layers."
>
> "It gives you a balanced starting point when the loading direction is uncertain."

**Visual:** Remove "all held equally." Show support in three directions without identical strength bars or an implication that layer separation is impossible.

### 3. Rotating alternating lines does not align every layer with one pull

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Sections:** 2:10 and 7:45.

> "Lines, which some slicers call rectilinear..."
>
> "If it's a pull in one known direction, lines turned to follow that pull will do the job."

**Why:** Default rectilinear alternates perpendicular directions. Rotating that pattern rotates both directions; it does not make all strands parallel to the pull. Grid also retains two directions, so the singular "weak spot ... off that axis" is misleading. The script's alternating-layer animation conflicts with its later single-axis recommendation.

Names also need care: Cura's **Lines** corresponds to this description, whereas PrusaSlicer's **Line** is a separate pattern. **Aligned rectilinear** is the relevant Prusa option for parallel layers. Prusa's setting is **Fill angle**, and its documentation explicitly notes cross-hatching. Cura uses **Infill Line Directions**. Bambu Studio's source defines **Infill direction**.

Evidence: slicer documentation and inspected source code. [Prusa pattern definitions](https://help.prusa3d.com/article/infill-patterns_177130); [Prusa Fill angle](https://help.prusa3d.com/article/infill_42); [Cura direction settings](https://support.ultimaker.com/s/article/1667411002588); [Bambu Studio PrintConfig.cpp](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp).

**Replacement:**

> "Cura's Lines and PrusaSlicer's Rectilinear normally turn ninety degrees between layers. Grid prints both directions in each layer."
>
> "For a known pull, aligned rectilinear can put the infill along it. Check several layers in preview before trusting the setting."

**Visual:** Show both layers rotating together for ordinary rectilinear. Use a separate ALIGNED RECTILINEAR example for the pull recommendation. Match the actual slicer's setting name and show the angle reference.

### 4. Concentric is not categorically poor for rigid parts

**Grade: MUST FIX**  
**Label: OBSERVED FACT**  
**Section:** 6:05.

> "For a rigid part it's a poor pick, because the rings only touch each other along their edges, and they can peel apart under load."

**Why:** This generalization is contradicted by experiments. In a 2020 PLA study at 50% infill, concentric had a slightly better overall tensile response than the other tested patterns. A 2021 PLA study found concentric strongest in flexure among its five patterns. These are specimen-specific results, but they rule out dismissing concentric for rigid materials.

The proposed explanation also assumes touching rings. Sparse concentric infill can have gaps between loops; contact depends on density and implementation. Even the manufacturer's description treats it as useful for both flexible prints and solid infill.

Evidence: two experimental studies and project documentation. [2020 study, section 4.1.3](https://link.springer.com/article/10.1007/s00170-020-06138-4); [2021 study, flexural results and conclusions](https://www.daaam.info/Downloads/Pdfs/proceedings/proceedings_2021/029.pdf); [OrcaSlicer Concentric](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns#concentric).

**Replacement:**

> "Concentric follows the outline inward. It can work well for flexible parts, but how evenly it squashes depends on the shape and settings."
>
> "It can also work in rigid parts. Strength depends on whether those loops follow the load and how they're connected."

**Visual:** Keep the flexible example as an illustration. Remove the categorical rigid-bracket cross and guaranteed ring-splitting animation unless an actual specimen demonstrates that failure.

### 5. The gyroid research majority and winner scoreboard are unsupported

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Section:** 5:00.

> "In most published tests it lands near the top for parts loaded from more than one direction."
>
> "CRUSH (column wins), PULL ALONG (lines win), ALL SIDES (gyroid wins)."

**Why:** **UNVERIFIABLE as stated:** no defined literature set or qualifying multidirectional test series establishes "most." Testing separate tensile, bending, or compression specimens does not demonstrate a winner under combined loading, drops, and torsion. "Can beat" in narration becomes an unconditional "wins" in the graphic. Stiffness, breaking strength, and impact energy also measure different things.

A relevant PLA study tested several loading modes and densities, but its existence cannot establish a majority across publications. [Original gyroid study, scope and abstract](https://researchportal.ulisboa.pt/en/publications/study-on-3d-printing-of-gyroid-based-structures-for-superior-stru/). An independent PLA+ study separately measured tensile and impact performance and found honeycomb ahead of gyroid within its tested configurations. [Original PLA+ study, sections 3.3–3.4](https://link.springer.com/article/10.1007/s40964-026-01770-0).

**Replacement:**

> "Gyroid is a useful all-rounder, but there's no universal winner. A pattern that works well in one test can lose in another."
>
> "Compare the same material, print settings, and type of load before choosing from a chart."

**Visual:** Replace the podium with "Compression: consider grid"; "Aligned pull: consider aligned lines"; "Mixed loads: consider gyroid or cubic." Label these STARTING POINTS, not test results. Any retained chart needs its actual source, metric, material, orientation, and density.

### 6. The density-versus-pattern rule is stronger than the evidence

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Section:** 6:55.

> "Across tests from makers and university labs, the infill percentage and the wall count usually move strength more than the pattern does."
>
> "Going from fifteen to thirty percent of the same pattern tends to make a bigger difference than switching patterns at fifteen."

**Why:** **UNVERIFIABLE for the stated 15%/30% comparison and broad frequency claim.** A 2020 study supports a smaller pattern effect under its particular tensile conditions, but that does not establish this rule. In the 2021 compression study, 20% grid exceeded 40% gyroid and concentric. Pattern can therefore outweigh even doubling density in a tested case. Neither result is a universal ranking, and neither establishes the proposed wall-count comparison.

Evidence: experimental studies. [2020 tensile findings](https://link.springer.com/article/10.1007/s00170-020-06138-4); [2021 compression conclusions](https://www.daaam.info/Downloads/Pdfs/proceedings/proceedings_2021/029.pdf).

**Replacement:**

> "Density and wall count are important strength settings, but their importance depends on the part and the test."
>
> "Increasing infill can help. Don't assume it will beat a pattern change without comparing the actual prints."

**Visual:** Remove predetermined small PATTERN and large PERCENT/WALLS effects. Use unscaled controls, or a cited chart for one identified experiment. Label infill percentages as slicer settings, not percentages of whole-part strength or mass.

### 7. The shelf-bracket recipe needs a sustained-load limit

**Grade: MUST FIX**  
**Label: INTERPRETATION**  
**Section:** 8:25.

> "...give it four walls, and add an extra top and bottom layer."
>
> "...gyroid or cubic at around twenty percent..."

**Why:** These can be starting settings, but they cannot establish a safe shelf load. The draft supplies no bracket dimensions, material, nozzle/line width, layer height, existing skin thickness, fasteners, wall attachment, or load duration. "Four walls" and "+1 layer" do not define physical thickness without those settings.

A relevant original PLA flexural-creep study found continuing deformation over long periods below the glass transition. Breaking a fresh bracket once cannot establish its sustained-load behavior. [Fischbach and Weinberg, original study manuscript](https://arxiv.org/abs/2302.11240). Prusa documents the dependence of skin thickness on layer height. [Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748).

**Replacement for the settings portion:**

> "For a prototype, I'd lay the L shape flat and start with four walls, extra solid layers, and about twenty percent gyroid or cubic."
>
> "Those settings aren't a load rating. The material, bracket shape, screws, and wall fixings all matter."
>
> "Plastic can creep under a steady load, so a quick break test won't prove a shelf safe."

**Visual:** Retain the matching settings card, but label it PROTOTYPE STARTING POINT. Show the actual line width, layer height, and final top/bottom layer counts when available. Do not add a safe weight or permanent-load checkmark without validation.

### 8. "2D" does not mean the identical path repeats every layer

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Section:** 1:15.

> "Two-dimensional patterns repeat the same shape on every layer, so they build straight columns from the bottom to the top."

**Why:** This conflicts with the correctly described alternating rectilinear layers. "2D" is a useful slicer category, but it is not a literal definition of identical layer geometry. The proposed stack should illustrate a named pattern rather than represent every member of a family. Documentation distinguishes rectilinear, grid, and changing cubic cells. [OrcaSlicer pattern documentation](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns).

**Replacement:**

> "Some patterns, like grid and triangles, stack into vertical cells. Lines alternate direction between layers."
>
> "Others, like cubic and gyroid, change shape through the height, building more varied paths through the part."

**Visual:** Label the straight stack GRID EXAMPLE. Add alternating lines separately. Keep CUBIC/GYROID on the changing examples.

### 9. The layer-bond explanation creates a false 2D/3D distinction

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Section:** 3:10, in context with chapters 4–5.

> "Because every layer is the same shape, they don't do much to tie layers together."
>
> "...a column pattern won't save it."

**Why:** Repeating a path does not by itself mean poor layer bonding. Prusa explicitly describes grid as having better layer adhesion than rectilinear. Three-dimensional infill also remains layer-built; it does not stitch continuous vertical strands through layer interfaces. The implication that only column patterns leave a delamination problem is misleading.

Evidence: manufacturer documentation plus an original study identifying orientation-dependent interlayer failure. [Prusa Grid](https://help.prusa3d.com/article/infill-patterns_177130); [2020 PLA study, shear and fracture sections](https://link.springer.com/article/10.1007/s00170-020-06138-4).

**Replacement:**

> "These patterns still depend on bonds between printed layers. So do cubic and gyroid."
>
> "If the load pulls layers apart, print orientation and bonding need attention whichever pattern you choose."

**Visual:** Keep the layer-peeling illustration, labeled POSSIBLE INTERLAYER FAILURE. Do not assign it only to the column family.

### 10. The ideal triangle explanation excludes real deformation modes

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Section:** 3:10.

> "A triangle can't change shape unless one of its sides stretches or breaks..."

**Why:** That is an ideal rigid-member explanation, not a complete statement about printed struts. Members can shorten, bend, or buckle without breaking. A triangular frame resists in-plane shape changes; that does not make a plate unbendable out of its plane. The square comparison should use hinged joints, since joint rigidity affects the comparison.

Evidence: educational mechanics documentation explicitly discussing truss assumptions and buckling. [Engineering Statics: Trusses](https://engineeringstatics.org/Chapter_06-trusses.html).

**Replacement:**

> "Triangles resist changing shape within a layer, which can help parts stay stiff sideways. Their thin printed sides can still bend or buckle."

**Visual:** Label the frame demonstration IDEAL HINGED FRAMES and IN-PLANE PUSH. Do not present it as a measured infill-strength comparison.

### 11. Faster honeycomb alternatives are plausible, but equal performance is unproved

**Grade: SHOULD FIX**  
**Label: HYPOTHESIS**  
**Section:** 3:10.

> "In practice, triangles or grid at a slightly higher percentage often get you a similar result in less time."

**Why:** **UNVERIFIABLE without a defined part, percentage, and performance measure.** Documentation supports honeycomb's comparatively long print time. It does not establish how much extra grid or triangles reproduces its strength, stiffness, or impact response. Equal nominal percentages may also produce different material use. [OrcaSlicer pattern/material/time comparison](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns).

**Replacement:**

> "Honeycomb can take longer to print. Grid or triangles may be quicker alternatives, but compare the estimated time and test the strength you need."

**Visual:** The clock warning can stay qualitative. Do not show matching strength or a quantified time saving without matched data.

### 12. Gyroid avoids crossing bumps, not every nozzle collision

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Sections:** 2:10, 3:10, 4:10, 5:00, and 7:45.

> "The nozzle never crosses its own path on a layer, so there are no bumps to catch on."

**Why:** Non-self-intersecting infill extrusion avoids that particular buildup mechanism; it cannot guarantee a bump-free print or collision-free travel. Triangles also has same-layer crossings, which the chapter currently omits while recommending it. Current UltiMaker documentation warns against crossing patterns on its S6, S8, and Factor Series.

Evidence: manufacturer documentation. [Prusa Gyroid and Grid](https://help.prusa3d.com/article/infill-patterns_177130); [UltiMaker crossing-pattern warning](https://support.ultimaker.com/articles/Knowledge/1667411002588).

**Replacement:**

> "Gyroid's infill lines don't cross within a layer, so it avoids the buildup at those crossings."
>
> "Triangles also crosses itself. Check your printer's guidance before choosing a crossing pattern."

**Visual:** Use NO SAME-LAYER INFILL CROSSINGS, not NO COLLISIONS. Put the crossing warning on triangles as well as grid and cubic. Treat the tall-part knock-off as a possible failure, not a demonstrated outcome.

### 13. Two broken parts are a demonstration, not general validation

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Section:** 6:55.

> "That includes mine. If a part really matters, print two versions and break them."

**Why:** One specimen per version cannot establish variability. Without controlling geometry, material, orientation, skins, density, and loading, it may not isolate pattern at all. Specify whether the comparison holds nominal density, actual mass, or print time constant; those answer different questions. A break load does not measure stiffness without deflection data, and neither establishes impact, twisting, or creep performance.

ASTM D790's public description identifies controlled flexural testing and sensitivity to dimensions and conditions. No claim is made here to have accessed the complete paid standard. Instron's equipment guidance identifies flying-debris hazards and protective measures. [ASTM D790-25](https://store.astm.org/d0790-25.html); [Instron operator guide](https://www.instron.com/wp-content/uploads/2024/06/6800-Series-Dual-Column-Floor-Model-Operator-Guide.pdf).

**Replacement:**

> "If it matters, compare repeated samples under the same realistic load. Change one setting, measure the results, and protect against flying pieces."
>
> "A quick break test won't prove long-term safety."

**Visual:** Show controlled fixtures, recorded load and deflection, repeated samples, eye protection, a barrier, and contained falling weights. Retain "mine" only if a real, documented channel test exists; none was supplied.

### 14. Resin filling needs access and curing precautions

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Section:** 5:00.

> "And the spaces inside connect, so air or resin can flow through them. That's handy if you plan to fill a print with something later."

**Why:** Flow through gyroid is a supported benefit, but connected channels do not make a sealed print fillable. An ideal gyroid separates space into two distinct labyrinths, so do not depict every void as one shared cavity. Actual access and venting depend on the sliced geometry.

If demonstrating epoxy filling, confined curing resin can generate damaging heat. Manufacturer guidance confirms risks of melting plastic and burns. This is a specific addition warranted by the proposed filling use, not a general resin prohibition. [Schoen's original geometric account](https://www.schoengeometry.com/e-tpms.html); [WEST SYSTEM uncontrolled-cure guidance](https://eu.westsystem.com/safety/uncontrolled-cure/).

**Replacement:**

> "Its channels can let air or liquid through, if there's a way in and out."
>
> "For resin filling, follow the product's casting and safety instructions. Some resins heat up as they cure."

**Visual:** Show inlet and vent openings, and do not animate flow through solid walls or between separated channels. Demonstrate actual filling only with a suitable resin and its specified precautions.

### 15. Lightning's savings are geometry-dependent, and the shell still carries load

**Grade: SHOULD FIX**  
**Label: INTERPRETATION**  
**Sections:** 6:05 and 7:45.

> "...it uses almost no filament and prints very fast."
>
> "It's the wrong choice for anything that carries weight..."
>
> "And if nothing pushes on it at all, use lightning..."

**Why:** Lightning reduces internal material, not the material needed for the whole shell. UltiMaker says its material use depends on geometry and its percentage is not a linear material fraction. Display models are a sensible recommendation, but "anything that carries weight" overlooks the shell contribution already emphasized in this script.

Evidence: the manufacturer's explanation, not a measured saving for the proposed figurine. [UltiMaker: Lightning infill](https://ultimaker.com/learn/how-to-print-like-a-flash-with-lightning-infill/).

**Replacement:**

> "Lightning builds branches under top surfaces, saving internal material and often time. The saving depends on the shape."
>
> "It's useful for display models when the shell provides enough strength. Don't count on it for internal reinforcement."

**Visual:** Label the figurine LIGHT DUTY and the hook LITTLE INTERNAL REINFORCEMENT. A guaranteed failure animation requires an actual test.

### 16. Popularity and misuse claims are rhetorical, not verified frequencies

**Grade: OPTIONAL**  
**Label: INTERPRETATION**  
**Sections:** Hook, 4:10, and 6:05.

> "The odd part is that most of them are right..."
>
> "...the pattern most people call the strongest."
>
> "...the ones people use for the wrong job most often."

**Why:** **UNVERIFIABLE:** no audience survey or defined sample establishes these majorities or misuse frequencies. They are harmless conversational framing if softened, but should not sound like measured facts. Manufacturer enthusiasm cannot establish public opinion. Prusa's own recommendation establishes only its recommendation. [Prusa infill-pattern documentation](https://help.prusa3d.com/article/infill-patterns_177130).

**Replacement:**

> "Different answers can make sense for different jobs."
>
> "Next up is gyroid, a popular all-rounder."
>
> "The last two patterns have more specialized jobs."

"Popular" here is informal characterization, not a measured ranking; "Next up is gyroid" removes that implication entirely.

**Visual:** The football-scarf metaphor is clearly illustrative and needs no change.

### 17. The halfway cue conflicts with the timeline

**Grade: OPTIONAL**  
**Label: CALCULATION**  
**Section:** 6:05.

> "That's about the halfway point..."

**Why:** The outro starts at 9:05. On the supplied timing, 6:05 is about two-thirds of the way to the outro, not halfway. See the arithmetic below. A finished recording could change the timing, but no recording was supplied.

**Replacement:**

> "Now for the last two patterns, which have more specialized jobs."

**Visual:** No halfway marker should appear.  
**Source:** Supplied script timestamps; no external URL applies to this internal calculation.

## 3. Claims that check out

These are source-supported statements, not independently reproduced test results. Qualifications in the findings still apply.

| Script claim or visual | Label and evidence type | Assessment and source |
|---|---|---|
| A pattern's compression and bending rankings can differ. | OBSERVED FACT; experimental study | The 2021 PLA study reported different leading patterns in compression and flexure. The hook's conditional claim is sound. [Study](https://www.daaam.info/Downloads/Pdfs/proceedings/proceedings_2021/029.pdf) |
| Infill is inside the print; walls and solid skins matter to strength. | OBSERVED FACT; documentation | Sound introductory guidance. Prusa recommends prioritizing perimeters and explains solid top/bottom layers. It does not prove that adding top layers always beats infill. [Layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748) |
| Bending stresses are largest near outer surfaces in the simple beam example. | OBSERVED FACT; mechanics documentation | Supports the hook/bracket explanation and "walls first" graphic for this bending example. [MIT beam notes](https://ocw.mit.edu/courses/3-91-mechanical-behavior-of-plastics-spring-2007/19f0e5ed0cd050837baa34bff76ad347_13_bstress.pdf) |
| Rectilinear alternates by 90°; grid has perpendicular paths on each layer; both are relatively quick. | OBSERVED FACT; documentation | Correct for the named conventional implementations. The pull-direction recommendation needs finding 3. [UltiMaker pattern guide](https://ultimaker.com/learn/mastering-3d-printing-infill-patterns-from-gyroid-to-lightning/); [Prusa pattern geometry](https://help.prusa3d.com/article/infill-patterns_177130) |
| Filament aligned with a tensile load can perform well. | OBSERVED FACT; experimental study | Supported for tested filament orientations, not an assurance that a default alternating pattern is optimally aligned. [2021 gyroid/orientation study](https://researchportal.ulisboa.pt/en/publications/study-on-3d-printing-of-gyroid-based-structures-for-superior-stru/) |
| Cubic consists of corner-oriented cells that change cross-section with height; conventional paths cross. | OBSERVED FACT; project documentation | The tilted-cube slicing visual is appropriate. [OrcaSlicer Cubic](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns#cubic) |
| Adaptive cubic is denser near surfaces and sparser internally; Cura calls its similar approach Cubic Subdivision. | OBSERVED FACT; documentation and source code | Names and availability check out: PrusaSlicer, OrcaSlicer, and Bambu Studio offer Adaptive Cubic. Savings are design intent, not a measured strength-retention percentage. [Prusa](https://help.prusa3d.com/article/infill-patterns_177130); [Orca](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns#adaptive-cubic); [Bambu source](https://github.com/bambulab/BambuStudio/blob/master/src/libslic3r/PrintConfig.cpp); [Cura](https://support.ultimaker.com/articles/Knowledge/1667411002588) |
| Gyroid is based on a minimal surface. | OBSERVED FACT; original mathematical research/account | "Based on" correctly avoids calling the finite printed structure an exact mathematical surface. [Schoen](https://www.schoengeometry.com/e-tpms.html); [original mathematical paper](https://schoengeometry.com/e-tpms-media/prl1_wtg.pdf) |
| Honeycomb can be slow; gyroid can be slower than straight-line choices. | OBSERVED FACT; documentation | Appropriate qualitative cautions. Actual time depends on geometry and machine settings. [Orca pattern comparison](https://github.com/OrcaSlicer/OrcaSlicer/wiki/strength_settings_patterns); [UltiMaker speed guidance](https://ultimaker.com/learn/mastering-3d-printing-infill-patterns-from-gyroid-to-lightning/) |
| Concentric follows the outline; concentric and gyroid are reasonable options to try for flexible prints. | OBSERVED FACT; documentation | Acceptable as suggested starting points, not guarantees of even rebound or universal TPU suitability. [Cura flexible-pattern descriptions](https://support.ultimaker.com/articles/Knowledge/1667411002588) |
| Lightning creates branching support beneath top surfaces. | OBSERVED FACT; manufacturer documentation | Supports the branch animation and display-model example. [UltiMaker](https://ultimaker.com/learn/how-to-print-like-a-flash-with-lightning-infill/) |
| Thin parts may leave little room for infill; preview can distinguish features. | OBSERVED FACT; documentation | Correct. Select a feature-type view and retain its legend; colors are not universal. [Prusa thin-wall explanation](https://help.prusa3d.com/article/layers-and-perimeters_1748); [G-code viewer](https://help.prusa3d.com/article/prusaslicer-g-code-viewer_193152) |
| Different materials and test conditions can change results. | OBSERVED FACT; study and standard documentation | Correct reason to treat charts as conditional. [Material/pattern study](https://link.springer.com/article/10.1007/s11665-026-15100-6); [ASTM D790](https://store.astm.org/d0790-25.html) |
| The cantilevered shelf arm bends under a downward load. | OBSERVED FACT; mechanics documentation | Correct. The visual must show the wall constraint and load on the arm; bending is distributed, not a literal hinge only at the corner. [MIT cantilever example](https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/c72e70d7d9ad5e2d5a23bd4fe57734ae_MIT2_007s09_lec12_note.pdf) |
| The bracket card matches the spoken counts and density. | INTERPRETATION; supplied script comparison | Both specify four walls, one extra top and bottom layer, and approximately 20% gyroid/cubic. Matching does not validate capacity; see finding 7. |

The setup promises, hypothetical examples, title, questions, and outro calls to action add no separately testable scientific claims. "Most impressive" is explicitly aesthetic opinion. The ten-second picker is a usability promise, not an experimentally verified duration. The named companion video and its linked description/settings cannot be verified from the supplied file alone.

## 4. Calculations rechecked

All entries below are **CALCULATION**, independently recomputed from the script or explicitly stated illustrative assumptions.

| Item | Arithmetic | Result and limit |
|---|---|---|
| 15% → 30% infill | 30 − 15 = 15 percentage points; 30 / 15 = 2; (30 − 15) / 15 × 100 = 100%. | Doubles the nominal setting. It does not establish twice the part mass, strength, or print time. |
| Whole-part material under an idealized fixed-shell model | Let S be fixed shell volume and V the available internal volume. Material changes from S + 0.15V to S + 0.30V. Ratio = (S + 0.30V) / (S + 0.15V). | With S > 0 and V > 0, the ratio is below 2. This is explanatory algebra, not a slicer prediction; adaptive and lightning patterns need separate interpretation. |
| Alternating 90° lines | Start at angle a. Next layer: a + 90°. Following layer: a + 180°, equivalent to a for an undirected straight line. Rotating by b gives a + b and a + b + 90°. | Alternation persists after rotating the pattern. With a pull parallel to one set, the other set remains perpendicular. |
| Angle reference | Cura documents 0° parallel to Y and 90° parallel to X. | A rotation *between layers* is distinct from a slicer angle measured from an axis. Match the chosen UI and preview; do not transfer a numerical angle between slicers without checking. [Cura documentation](https://support.ultimaker.com/s/article/1667411002588) |
| Halfway cue | 6:05 = 6 × 60 + 5 = 365 s. 9:05 = 9 × 60 + 5 = 545 s. 365 / 545 × 100 = 66.97%. Half of 545 s = 272.5 s = 4:32.5. | 6:05 is about two-thirds of the way to the outro. To be exactly halfway, the final video would need to last 2 × 365 = 730 s = 12:10. |
| "+1 top/bottom" | If original counts are T and B, new counts are T + 1 and B + 1. At uniform layer height h, each skin gains h; combined nominal added thickness is 2h. | Two added layer counts in total, not one shared layer. Original counts and h are absent, so final thickness cannot be calculated. [Prusa skin-thickness documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748) |
| Four walls and roughly 20% infill | Four is a count; 20 / 100 = 0.20 is a nominal sparse-infill setting. | No force rating follows. Wall spacing, extrusion width, geometry, material, and actual toolpaths are missing. Do not silently assume a nozzle or wall thickness. |
| Bracket bending moment | For the idealized end load: M = F × L. | No load F or lever arm L is given, so no numerical moment or stress can be verified. [MIT cantilever notes](https://ocw.mit.edu/courses/2-007-design-and-manufacturing-i-spring-2009/c72e70d7d9ad5e2d5a23bd4fe57734ae_MIT2_007s09_lec12_note.pdf) |

No temperatures appear in the narration or visuals, so the Fahrenheit-first requirement has no existing violation. No numerical temperature was added to the proposed narration. No other numerical strength, time-saving, weight, or load calculations occur in the script.

## 5. What cannot be verified without a real demonstration

These are **HYPOTHESIS / UNVERIFIABLE for the particular objects in this video**, even where a general mechanism has documentary support:

- **Pattern winners and slider magnitudes.** Print matched, repeated specimens and specify the comparison basis. Measure the intended property: load/deflection for stiffness, failure load for that setup, and separate procedures for impact or torsion. A compression demonstration cannot validate the ALL SIDES category. See findings 5, 6, and 13.
- **The bracket's safe load and service life.** Validate the actual geometry, filament, orientation, skins, hardware, attachment, and sustained-load conditions. A quick failure demonstration cannot establish long-term capacity. See finding 7.
- **Honeycomb versus denser grid/triangles timing and performance.** A named slicer/version, model, and profiles can check estimates; physical timing and mechanical testing are needed for claimed measured results. See finding 11.
- **Specific failure animations.** The tall print detaching, concentric bracket splitting, column layers peeling, and lightning hook bending are possible illustrations, not observed outcomes supplied with this script.
- **Even TPU rebound.** The proposed phone case and foot need their actual material, geometry, density, and loading checked. The word "try" in the picker is appropriate.
- **Resin flow and complete filling.** The actual sliced channels, ports, vents, leaks, trapped air, and compatible curing process must be checked. Geometry alone cannot verify a completely filled object.
- **Final screen accuracy.** No slicer project or rendered graphics were supplied. Check real menu labels, layer paths, build-axis markers, feature-color legends, and the corrected captions against the final assets.

Separately, the companion video's existence, description link, prior two-bar experiment, and matching starting settings are **UNVERIFIABLE from the supplied materials**. They require the referenced video/script or production records, not a new printer experiment. Nothing in this report should be presented as a test conducted by the fact-checker.
