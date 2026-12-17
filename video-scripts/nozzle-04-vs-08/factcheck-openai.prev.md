# Fact-check: 0.4 vs 0.8 mm Nozzle

## 1. Overall verdict

The stated savings work out to 61 minutes and 19.5 grams, but the script isn't ready to present those estimates as demonstrated results. Its largest problems are the claim that only nozzle diameter changed, the universal 30% filament penalty, and treating a two-line CAD warning as a prediction of print failure. The explanation is salvageable with targeted corrections, disclosure of the actual profiles, and footage supporting the claimed results.

Scope: reviewed every narration block and its visual directions, excluding the setup header as requested. The folder supplied contains script.md and prompt.md, but no CAD model, slicer screenshots, project settings, or print recordings. Web research was checked on November 28, 2026; I did not run Layerling, a slicer, a printer, or a physical experiment. Findings below count distinct issues, with repeated instances grouped together: **6 MUST FIX, 11 SHOULD FIX, 1 OPTIONAL**. Documentation establishes software behavior, not what happened in this particular project. Current source code also does not establish the version used for the video. No forum or issue report is used as decisive evidence.

## 2. Findings ordered by severity

### 1. The test changes more than nozzle diameter

**MUST FIX | INTERPRETATION | Evidence: manufacturer documentation and the narration's own description.**

**Script:** HOOK: “The only thing I changed was the nozzle.” PROMISE: “you'll know how much time a 0.8 millimeter nozzle really saves.” Later passages introduce a high-flow hotend and doubled layer heights.

**Why:** This is a useful comparison of two printing setups, but it cannot isolate diameter. Layer height, extrusion widths, and potentially flow capacity differ. The unspecified 0.4 hardware also prevents a like-for-like hotend comparison. One model cannot establish a universal saving. Disclose both hotend types, filament, process profiles, layer heights, wall settings, infill, cooling, and volumetric limits. Changing a profile is acceptable; hiding its contribution is the problem.

**Replacement:** “I changed the nozzle and its slicer profile. This compares two practical setups, including a high-flow 0.8, on the same stand.”

For the promise: “By the end, you'll see what these two setups save on this stand, and what happens to its details.”

**Visual:** Identify each setup, including standard or high flow, actual layer height, and profile name. Keep these labels beside both timers.

**Sources:** [Prusa layer-height documentation](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer); [Bambu high-flow product documentation, available diameters and compatibility](https://bambu-lab-jp.myshopify.com/en/products/bambu-high-flow-hotend-h2d).

### 2. Actual results are asserted before they are documented

**MUST FIX | INTERPRETATION | Status: UNVERIFIABLE | Evidence: supplied draft; no experiment record supplied.**

**Script:** HOOK: “So I printed both, timed them”; THE STAND: “that prints fine”; WHERE THE DETAIL WENT: “The 0.4 stand kept all of it”; IS IT STILL A GOOD STAND?: “it's still a perfectly good phone stand”; OUTRO: “saved about an hour ... gave up the finest details.” The real-time and detail sections still contain placeholders.

**Why:** These are empirical claims, not facts a web source can verify. The draft may anticipate future footage, but it must not reach publication with predetermined outcomes. The final saving could differ from the estimate; the 0.8 may preserve some or all test features. Timer overlays, macro footage, and the outro must use actual observations. A timelapse alone is not an elapsed-time record unless its timing is independently preserved.

**Replacement pending evidence:** “The slicer predicts about an hour saved and nearly twenty grams extra. The prints will show what happens to the details.”

For the detail passage: “I'll compare the ribs, gaps and lettering on both prints, then check the fit with the actual phone and cable.”

After testing, replace these provisional lines with the measured outcome, whether favorable or unfavorable. Do not retain the claims that the 0.4 kept everything or the 0.8 lost detail unless close-ups support them.

**Visual:** Clearly distinguish “slicer estimate” from “measured time.” Use identical timer start and end events for both runs.

**Source URLs:** None can establish these private test outcomes. The missing sources are the original print records and footage.

### 3. Two nozzle diameters is a warning threshold, not a failure boundary

**MUST FIX | OBSERVED FACT | Evidence: documentation and Bambu Studio source code.**

**Script:** PRINT CHECK: “It flags any wall thinner than two lines of that nozzle”; “where the big nozzle is going to struggle.” WHEN TO USE EACH: “walls under about one and a half millimeters ... will either thicken them, print them weak, or leave them out.” SWAPPING: “shows you which walls are about to get thicker, weaker or disappear.”

**Why:** Layerling documents a two-nozzle-diameter screening rule, with exclusions for tiny areas and sharp edges. It is not a simulation of the selected slicer's toolpaths or a strength test. Arachne can vary extrusion width; Bambu's minimum feature size and minimum wall width are configurable. A 1.4 mm rib is therefore not automatically unprintable or weak with a 0.8 mm nozzle. Also, the stated CAD threshold is 1.6 mm, not 1.5 mm. Layerling's own description overstates the physical consequence; it supports what the software flags, not an inevitable failure.

**Replacement:** “Print check flags walls below twice the nozzle diameter. That's a warning to inspect the sliced lines, not proof they'll fail.”

For WHEN TO USE EACH: “With thin walls, check the sliced preview. A 0.8 can print some as single lines, depending on the wall generator and settings.”

For SWAPPING: “Run Print check with the new nozzle size, then inspect the flagged areas in the slicer's preview.”

**Visual:** Label red areas “thin-wall warning.” Do not label them missing, weak, or enlarged until the relevant preview or test demonstrates that result.

**Sources:** [Layerling Print check documentation](https://layerling.com/guide/printing.html); [Arachne documentation](https://help.prusa3d.com/article/arachne-perimeter-generator_352769); [Bambu Studio setting definitions: min_feature_size and min_bead_width](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp).

### 4. The 30% material increase cannot be generalized

**MUST FIX | CALCULATION and INTERPRETATION | Evidence: supplied estimates and documented slicer settings.**

**Script:** THE FILAMENT SURPRISE: “But it's the same thirty percent on everything, so if you print big parts all day with a 0.8, you'll get through spools noticeably faster.”

**Why:** The calculated increase is 28.76% for these stated estimates. It is not a nozzle-specific material tax. Geometry, shell thickness, infill, and profile choices determine material consumption. Faster consumption per hour also differs from greater consumption per identical finished part. A part with matched deposited volume would not acquire a 30% mass increase merely because the nozzle changed.

**Replacement:** “That's about thirty percent more for this stand with these profiles. Other shapes and settings can give a very different result.”

**Visual:** Use “+28.8% estimated filament on this stand,” or the spoken rounding “about 30%.”

**Sources:** [Prusa layers and perimeters](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer); [Slic3r extrusion and volume model](https://manual.slic3r.org/advanced/flow-math). Arithmetic is reproduced in section 4.

### 5. The rib explanation does not establish where 19.5 grams came from

**MUST FIX | HYPOTHESIS | Evidence: geometry calculation and slicer documentation; project-specific cause UNVERIFIABLE.**

**Script:** THE FILAMENT SURPRISE: “the slicer builds the walls from whole lines”; “those thicker walls fill in almost everything, so the stand comes out nearly solid.” VISUAL: “two thin lines vs fat solid lines.”

**Why:** Modern variable-width toolpaths contradict the fixed-width premise. Two wall loops also run around a rib's outline, including opposite sides, rather than becoming just two straight lines across its width. With the illustrated 0.42 mm lines, two loops from opposite sides can already consume a 1.4 mm rib's width. Thus the script hasn't shown that these ribs contain substantial infill in the 0.4 version, or that filling them explains the increase. The wide base, lower panel, shell settings, and top/bottom layers need inspection too. “Nearly solid” is unverified for the whole stand.

**Replacement:** “The bigger-nozzle profile can put more plastic into walls and solid layers. I'll check the sliced sections to see where this extra material goes.”

**Visual:** Show actual matching-height cross-sections of the base, lower panel, and ribs. Include wall, solid-fill, and sparse-infill colors. Do not invent a hollow 0.4 rib for the diagram.

**Sources:** [Arachne's variable-width paths](https://help.prusa3d.com/article/arachne-perimeter-generator_352769); [Slic3r path spacing](https://manual.slic3r.org/advanced/flow-math); [Prusa shell and perimeter settings](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer).

### 6. The nozzle-swap advice omits the P2S safety step and printer-side setting

**MUST FIX | OBSERVED FACT | Evidence: manufacturer manual.**

**Script:** SWAPPING NOZZLES begins with “First, tell the slicer,” followed by calibration and Print check.

**Why:** This action-oriented checklist should include safe handling. Bambu's P2S manual requires cooling before replacement and disconnecting power for maintenance. It also instructs users to update the nozzle type on the printer when diameter or material changes. Setting only the slicer leaves that important step out.

**Replacement:** “Unload the filament, let the hotend cool, then switch off and unplug the P2S before swapping. Follow its hotend replacement guide.”

Then: “Set the correct nozzle on the printer and in the slicer, and choose a matching print profile.”

**Visual:** Show the printer's Nozzle & Extruder setting alongside the slicer profile. Add “Cool, power off, unplug” before any handling footage.

**Source:** [Bambu P2S manual, sections 11 and 11.2.2, printed pages 105 and 112–113](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf).

### 7. Four times the extrusion area does not directly mean a quarter of the job time

**SHOULD FIX | CALCULATION | Evidence: flow documentation and explicit mathematical assumptions.**

**Script:** WHY A BIGGER NOZZLE IS FASTER: “Twice as wide times twice as tall ... In theory, that's a print in a quarter of the time.”

**Why:** “About four times” is a good approximation for the illustrated cross-sections. Turning it into one-quarter duration additionally assumes equal deposited volume, equal head speed, appropriate toolpath reduction, and negligible overhead. This script's estimated material volumes are unequal. Keep the helpful explanation, but state what the idealization holds constant.

**Replacement:** “That's roughly four times the plastic per millimeter. At the same head speed, the same plastic volume could take about a quarter as long.”

**Visual:** Add “illustrative line width × layer height” and “same volume, same head speed.” Use mm on both dimensions. The diagram shows deposited lines, not nozzle bore cross-sections.

**Sources:** [Slic3r flow model](https://manual.slic3r.org/advanced/flow-math); [Prusa volumetric-speed documentation](https://help.prusa3d.com/article/max-volumetric-speed_127176?product=mk3s). See section 4 for both rectangular and rounded calculations.

### 8. Flow is a possible bottleneck, not a measured explanation for these times

**SHOULD FIX | HYPOTHESIS | Evidence: documentation; application to this print UNVERIFIABLE.**

**Script:** WHY A BIGGER NOZZLE IS FASTER: “the reason is melting”; “That's called the volumetric flow, and it's the real speed limit.” WHAT THE SLICER SAID: “Part of that is the flow limit.”

**Why:** Volumetric flow is the rate of deposited material; maximum volumetric speed is a limit on that rate. Motion, feature speeds, acceleration, overhangs, and cooling may impose lower limits. No supplied settings or preview demonstrate that flow caps this print. The slicer uses configured limits, not a direct measurement of how much this hotend is melting during the run.

**Replacement:** “One possible limit is how much plastic the hotend can melt each second. The slicer calls that limit maximum volumetric speed.”

Then: “Flow limits, motion and cooling can all reduce the saving. The settings and preview tell us which limits this print reaches.”

**Visual:** Label the gauge “maximum volumetric speed, mm³/s.” Mark it as an illustration unless actual preview values support the depicted limit.

**Source:** [Prusa maximum volumetric speed](https://help.prusa3d.com/article/max-volumetric-speed_127176?product=mk3s).

### 9. High flow does not necessarily mean a longer melt zone

**SHOULD FIX | OBSERVED FACT | Evidence: manufacturer product documentation.**

**Script:** “bigger nozzles often come as high flow versions, with a longer melt zone ... Mine is one of those.”

**Why:** High flow can come from increased internal heat-transfer area without a longer hotend. E3D explicitly documents this distinction. Bambu describes an optimized melt zone; the inspected product page does not establish that this narrator's 0.8 has a longer one. Nor is a larger diameter itself synonymous with high flow.

**Replacement:** “High-flow hotends improve heat transfer so they can melt more plastic each second. That can come from a longer melt zone or different internal geometry.”

**Visual:** “HIGH FLOW = HIGHER MELTING CAPACITY” is suitable. Do not depict the installed Bambu hotend as longer without a verified cutaway.

**Sources:** [E3D Revo High Flow, manufacturer explanation](https://e3d-online.com/products/revo-high-flow-nozzles); [Bambu high-flow product documentation](https://bambu-lab-jp.myshopify.com/en/products/bambu-high-flow-hotend-h2d).

### 10. Minimum layer time is neither universal nor guaranteed, and the preview doesn't diagnose it

**SHOULD FIX | OBSERVED FACT and HYPOTHESIS | Evidence: official source code; cause of this slowdown UNVERIFIABLE.**

**Script:** WHERE THE REST OF THE TIME GOES: “Slicers make sure every layer gets a minimum amount of time”; “Usually it's a few seconds”; “slows right down, or waits”; “it spends more of its time slowed down for cooling.”

**Why:** Bambu's cooling slowdown is configurable and subject to minimum speed and other options. Its implementation can reach the minimum allowed feedrate without attaining the target layer time; a mandatory wait is not established. The unspecified filament profile prevents verifying a typical number here. Speed coloring shows planned speed, not its cause. Also, taller layers mean fewer cooling events, so this passage needs evidence before attributing reduced savings to cooling.

**Replacement:** “With cooling slowdown enabled, Bambu Studio can slow short layers to give them more cooling time. The target depends on the filament profile.”

Then: “Minimum speed can limit that slowdown. These ribs might trigger it, but a speed preview alone doesn't prove cooling is the cause.”

**Visual:** Show the actual “Slow printing down for better layer cooling” option, layer-time threshold, minimum speed, and a common speed-color scale. A controlled comparison of slices with that setting changed can identify its contribution; don't print the altered version merely to establish this.

**Sources:** [Bambu Studio cooling settings](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/PrintConfig.cpp); [Bambu Studio CoolingBuffer implementation, including minimum-feedrate fallback](https://raw.githubusercontent.com/bambulab/BambuStudio/master/src/libslic3r/GCode/CoolingBuffer.cpp).

### 11. Specify one angle reference and avoid promising support-free success

**SHOULD FIX | INTERPRETATION | Evidence: geometry and manufacturer design guidance.**

**Script:** THE STAND: “every part ... at forty five degrees or steeper”; immediately followed by “Only a thin strip ... a few degrees past forty five, and that prints fine.”

**Why:** “Steeper” suggests an angle from the horizontal bed, whereas “leans ... past” suggests an angle from vertical. The references are not stated, and “every part” contradicts the exception. A smooth loft's local slope must be checked between sections, not just at section endpoints. Forty-five degrees is a design rule of thumb, not a universal success threshold.

**Replacement:** “Most of the curve stays within forty-five degrees of vertical. The top leans a little farther, so that section needs a print test.”

**Visual:** Draw a vertical reference and angle arc. Show the actual overhang threshold and flagged top strip; avoid treating “almost no red” as a guarantee.

**Sources:** [Prusa modeling and overhang guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135?product=prusaslicer); [Layerling overhang display](https://layerling.com/guide/printing.html).

### 12. “Nothing touched” conflicts with the intended support contacts

**SHOULD FIX | INTERPRETATION | Evidence: CAD documentation; physical fit UNVERIFIABLE.**

**Script:** CHECKING THE PHONE AND CABLE: “After that, nothing touched ... the phone rests against the wave.” VISUAL: “Clearance clean.”

**Why:** The phone must touch its supporting ledges and back. Layerling's check reports touching pairs, so an all-green result for all stand-ins is not necessarily the correct success criterion. Clearance checking measures modeled geometry; it cannot establish cable flexibility, insertion access, connector loading, or fit of an unspecified Pixel/case. The 22 mm plug and 22 mm lift alone do not prove clearance, especially with a tilted phone and a cable bend.

**Replacement:** “The unwanted overlaps were gone in the model. The phone touches its supports, while the plug has room between the ledges.”

Then: “I'll check the actual phone and cable too, including whether the cable bends freely through the notch.”

**Visual:** Mark intended contacts separately from plug clearance. Label the phone and plug as approximate stand-ins, not official Pixel or USB-C dimensions.

**Source:** [Layerling Check clearance documentation, including touching, minimum gap, mesh measurement and unchecked pairs](https://layerling.com/guide/measuring-and-notes.html).

### 13. Exact CAD outputs and slicer displays need their original evidence

**SHOULD FIX | INTERPRETATION | Status: UNVERIFIABLE | Evidence: supplied text only for project values.**

**Script/visuals:** THE STAND's dimensions, nine sections, slot pattern and text size; CHECKING's 2 mm clearances; PRINT CHECK's approximately 20 mm² and 15,000 mm²; WHAT THE SLICER SAID's times; FILAMENT SURPRISE's masses and costs.

**Why:** These numbers can be checked for consistency, but their claimed provenance cannot be verified without the project and screenshots. The CAD values are flagged surface area, not material volume or a count of failed features. “Every single rib” also needs the actual highlight. The slot arithmetic yields 1.4 mm only when 3 mm is the repeat pitch, not the clear gap. “Copied it twenty five times” could mean 26 slots including the original, unlike a count of 25.

**Replacement for pattern:** “I made twenty-five slots in total, spaced three millimeters center to center. That leaves about one point four millimeters between neighboring slots.”

**Replacement for area claim until recorded:** “The larger nozzle setting should flag more of the thin ribs. I'll show the measured warning area from this model.”

**Visual:** Use “flagged surface area, mm²,” and “25 total; 3 mm pitch.” Preserve the actual capture behind every numeric overlay. The base's 90 × 85 × 12 label agrees with the narration; the other instructed numbers also agree textually, subject to the caveats above.

**Sources:** [Layerling pattern controls](https://layerling.com/guide/select-and-arrange.html); [Layerling reported thin-surface area](https://layerling.com/guide/printing.html). These document the controls, not the missing project outputs.

### 14. Doubled layer lines come from the chosen profile

**SHOULD FIX | OBSERVED FACT | Evidence: manufacturer documentation; actual profile values UNVERIFIABLE.**

**Script:** WHERE THE DETAIL WENT: “On the 0.8 print they're about twice as tall, so you can see and feel them on the curves.”

**Why:** A nozzle diameter does not force a particular layer height. The illustrated 0.20 and 0.40 mm heights are plausible examples, but the actual profiles are not supplied. Taller layers can make curved surfaces coarser; touch and appearance remain observations. Text resolution also depends on stroke width and orientation, not just the stated 4 mm character height.

**Replacement:** “If these profiles use 0.2 and 0.4 millimeter layers, the second has twice the layer height. That's a profile choice.”

For a recorded result, replace “if” with the confirmed settings and describe only the visible difference.

**Visual:** Put actual layer height beside nozzle diameter. Distinguish vertical stepping from horizontal fine-detail loss in the text close-up.

**Sources:** [Prusa layer height and resolution](https://help.prusa3d.com/article/layers-and-perimeters_1748?product=prusaslicer); [Prusa nozzle-diameter explainer](https://blog.prusa3d.com/everything-about-nozzles-with-a-different-diameter_8344/).

### 15. A phone-fit demonstration cannot establish increased strength

**SHOULD FIX | HYPOTHESIS | Evidence: original mechanical study; this stand's strength UNVERIFIABLE.**

**Script:** IS IT STILL A GOOD STAND?: “Thick lines often make a part feel sturdier ... each layer has more contact with the one below.” FILAMENT SURPRISE: “drop the wall count or the infill ... each of its lines already does more work.”

**Why:** Wider paths can help bonding, but doubled layer height and changed mass complicate the comparison. An original PLA study found layer-height-dependent strength across 0.4, 0.6 and 0.8 mm nozzles. It does not prove the result for this stand or unspecified filament. Subjective stiffness, failure strength, layer adhesion and long-term stability are different properties. Reducing walls or infill changes performance and must not be justified solely by nozzle size.

**Replacement:** “Wider lines can help bonding, but layer height and settings matter too. Holding this phone shows basic function, not how strong the stand is.”

For material savings: “To reduce material, try fewer walls or less infill, then check the sliced thickness and test whether the part still does its job.”

**Visual:** A phone placement demonstrates fit and immediate support. Reserve strength claims for a defined load or deflection test, with repeated specimens if comparing setups.

**Sources:** [Kuznetsov and colleagues, original PLA strength study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6414919/); [Slic3r discussion of extrusion width and bonding](https://manual.slic3r.org/advanced/flow-math). The study is evidence that outcomes depend on process parameters, not a prediction of these prints.

### 16. Equal estimated preparation does not prove equal real overhead or travel time

**SHOULD FIX | CALCULATION and INTERPRETATION | Evidence: supplied estimates, printer manual and toolpath reasoning.**

**Script:** WHAT THE SLICER SAID: “The seven minutes of heating, levelling and calibrating are the same either way, and travel moves don't care what size the nozzle is.”

**Why:** Both listed totals exceed printing time by seven minutes, which verifies the subtraction, not the breakdown or actual startup duration. The P2S can conditionally skip calibration steps. Equal travel-speed settings also do not imply equal travel duration: different layer counts and toolpaths can change the number and length of moves.

**Replacement:** “Both estimates include seven minutes of preparation. Travel speed may stay the same, but the new toolpaths can change the total travel time.”

**Visual:** Keep “estimated prep: about 7 min each.” The 2:16 versus 1:15 chart must say “estimated total time,” not “printing time.”

**Source:** [P2S manual, section 6.3, automatic calibration behavior](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf). The travel-time conclusion is an interpretation of changed paths, not a measured result.

### 17. Overall size alone doesn't determine the saving

**SHOULD FIX | INTERPRETATION | Evidence: manufacturer guidance.**

**Script:** WHEN TO USE EACH: “The bigger the part, the more of the job is plain wall and infill, and the more time you save.” Related claim: big nozzles save “the most” on chunky layers and “the least” on delicate ones.

**Why:** The suggested bins, simple brackets, vases, pots and prototypes are reasonable examples, but size is not a sufficient predictor. A large intricate model can remain detail-limited; a simple vase has little or no infill. Absolute minutes saved and percentage saved also differ. E3D explicitly makes benefits dependent on model and settings.

**Replacement:** “Long, simple walls and broad infill give a bigger nozzle room to save time. Overall size alone doesn't tell you the saving.”

**Visual:** Keep the recommendation cards, described as good candidates rather than guaranteed wins. Fine-detail and thin-feature cards for 0.4 are reasonable guidance.

**Source:** [E3D High Flow product FAQ on model-dependent time reduction](https://e3d-online.com/products/revo-high-flow-nozzles).

### 18. The 0.6 recommendation is reasonable; the adoption claim is unsupported

**OPTIONAL | INTERPRETATION | Status: popularity claim UNVERIFIABLE | Evidence: manufacturer editorial guidance, not a usage survey.**

**Script:** SWAPPING NOZZLES: “A lot of people leave one on for everyday printing.”

**Why:** No representative adoption evidence was found. The practical compromise is supported as guidance, but its speed advantage still depends on profiles and model.

**Replacement:** “A 0.6 is another option. It can trade some of the 0.4's fine detail for faster printing without going as far as a 0.8.”

**Visual:** The middle nozzle card is appropriate; it should not imply a measured intermediate time for this stand.

**Source:** [Prusa's manufacturer explainer and 0.6 recommendation](https://blog.prusa3d.com/everything-about-nozzles-with-a-different-diameter_8344/). This is a manufacturer blog with examples, weaker than a controlled general performance study and not evidence of user prevalence.

## 3. Claims that check out

| Claim or visual | Label and evidence type | Result and source |
|---|---|---|
| Layerling is free CAD running in a browser. | OBSERVED FACT; official product documentation | Supported by [Layerling](https://layerling.com/). Personal authorship of this stand remains unverified. |
| Loft joins outlines and supports offset intermediate sections; Smooth makes a curved transition. | OBSERVED FACT; official documentation | Supported. The relevant mode is “Through the Sections” → “Smooth,” distinct from the two-end “Smooth transition (%)” control. [Loft guide](https://layerling.com/guide/threads-and-mechanics.html) |
| A hole can be patterned and grouped to cut slots into a solid. | OBSERVED FACT; official documentation | Supported by [solids and holes](https://layerling.com/guide/solids-and-holes.html) and [Pattern](https://layerling.com/guide/select-and-arrange.html). |
| Check clearance, Show overhangs, and Print check are real Layerling features. | OBSERVED FACT; official documentation | Names check out. Their use here still needs recording. [Clearance](https://layerling.com/guide/measuring-and-notes.html), [printing tools](https://layerling.com/guide/printing.html) |
| Larger nozzles allow wider paths and taller layers; smaller nozzles can preserve finer horizontal features. | OBSERVED FACT; manufacturer guidance | Supported as capabilities, not mandatory settings or guaranteed outcomes. [Prusa nozzle explanation](https://blog.prusa3d.com/everything-about-nozzles-with-a-different-diameter_8344/) |
| A flow ceiling can require slower head movement for larger extrusion cross-sections. | OBSERVED FACT; documentation | Supported by [maximum volumetric speed](https://help.prusa3d.com/article/max-volumetric-speed_127176?product=mk3s). |
| A P2S-compatible 0.8 high-flow hotend exists. | OBSERVED FACT; manufacturer listing | The [Bambu listing](https://bambu-lab-jp.myshopify.com/en/products/bambu-high-flow-hotend-h2d) includes P2S and 0.8. It does not identify the narrator's installed part. |
| Matching the slicer profile to the nozzle and recalibrating after a hotend change are sensible. | OBSERVED FACT; manufacturer documentation | Supported. For P2S, specify Flow Dynamics Calibration, rather than implying every calibration is interchangeable. [P2S manual, sections 8 and 11](https://csm.bblcdn.com/hub/9425242c00344b0e801b6179f9a243aa.pdf) |
| About an hour saved, a bit under half the print time, nearly twenty grams extra, about thirty percent more. | CALCULATION; supplied numbers | All valid rounding of the stated estimates. Full arithmetic follows; the underlying screenshots are unverified. |
| Temperatures are Fahrenheit first, then Celsius. | INTERPRETATION; inspection of supplied narration and visual directions | No numerical temperature appears, so there is no ordering violation. If temperature settings become visible or narrated, provide Fahrenheit first, then Celsius in accompanying labels. |

The remaining personal descriptions are covered by findings 2 and 13 and the verification list below. Calls to comment, like, share and subscribe contain no factual claim requiring verification.

## 4. Calculations rechecked

All entries here are **CALCULATION**, using the draft's numbers rather than independently authenticated measurement inputs.

| Calculation | Independent arithmetic | Assessment |
|---|---|---|
| Printing times | 2 × 60 + 9 = 129 min; 1 × 60 + 8 = 68 min | Correct conversion. |
| Total times | 2 × 60 + 16 = 136 min; 1 × 60 + 15 = 75 min | Correct conversion. |
| Time saved | 129 − 68 = 61 min; 136 − 75 = 61 min | “About an hour” is correct for both estimates. |
| Percentage reduction | 61 ÷ 129 × 100 = 47.29% printing; 61 ÷ 136 × 100 = 44.85% total | Do not attach 47.3% to the total-time bar chart. |
| Speedup factor | 129 ÷ 68 = 1.897; 136 ÷ 75 = 1.813 | About 1.90× printing throughput or 1.81× including stated overhead, not 4×. |
| Preparation difference | 136 − 129 = 7 min; 75 − 68 = 7 min | Correct inferred allowance; activities and real duration unverified. |
| Material increase | 87.30 − 67.80 = 19.50 g | “Nearly twenty grams” is correct. |
| Material percentage | 19.50 ÷ 67.80 × 100 = 28.761% | “About thirty percent” is fair rounding. |
| Material ratio | 87.30 ÷ 67.80 = 1.28761 | Applies to these estimates only. |
| Displayed cost increase | $1.40 − $1.08 = $0.32; $0.32 ÷ $1.08 × 100 = 29.63% | Rounding explains a different percentage from mass. Currency and configured price need confirmation. |
| Implied price | $1.08 ÷ 0.0678 kg = $15.93/kg; $1.40 ÷ 0.0873 kg = $16.04/kg | Consistent with about $16/kg after cent rounding, not proof of the entered price. At $16/kg: $1.0848 → $1.08; $1.3968 → $1.40. |
| Illustrative line dimensions | Width ratio = 0.82 ÷ 0.42 = 1.9524; height ratio = 0.40 ÷ 0.20 = 2 | “About twice” is correct. |
| Rectangular cross-section approximation | 0.42 × 0.20 = 0.084 mm²; 0.82 × 0.40 = 0.328 mm²; 0.328 ÷ 0.084 = 3.9048 | “About 4×” is correct. Per millimeter of travel these are 0.084 and 0.328 mm³. |
| Rounded cross-section check | A = h(w − h) + πh²/4. A₀.₄ = 0.075416 mm²; A₀.₈ = 0.293664 mm²; ratio = 3.8939 | Rounded-bead geometry preserves the approximate 4× conclusion. This is an illustrative model, not a measurement of these beads. |
| Ideal duration at equal volume and head speed | T₂/T₁ ≈ 1/3.9048 = 0.2561 | About a quarter, under the assumptions in finding 7. |
| Ideal duration allowing the stated extra material | T₂/T₁ ≈ 1.28761/3.9048 = 0.32975 | Roughly one-third under the same idealized motion assumptions. Not a prediction of the actual toolpaths. |
| Adjacent line widths | 2 × 0.42 = 0.84 mm; 2 × 0.82 = 1.64 mm | Supports the rough spoken sizes, but 1.64 is only slightly above 1.5. These sums ignore overlap and are not whole-rib toolpaths. |
| Opposing wall-loop illustration | Four nominal 0.42 mm lines sum to 1.68 mm. With rounded-bead spacing p = 0.42 − 0.20(1 − π/4), width = 0.42 + 3p = 1.5512 mm | Still exceeds a 1.4 mm rib. The slicer must adapt paths; do not assume a hollow rib in the 0.4 slice. |
| Rib spacing | 3.0 mm pitch − 1.6 mm slot width = 1.4 mm | Correct for the interior ribs if 3 mm means pitch. |
| 25-slot extent | (25 − 1) × 3 + 1.6 = 73.6 mm; (80 − 73.6)/2 = 3.2 mm end margin if centered | Produces 24 interior ribs plus two edge strips. The edge strips would not all be 1.4 mm. Actual positioning is unknown. |
| If “copied 25 times” means 26 slots | (26 − 1) × 3 + 1.6 = 76.6 mm; (80 − 76.6)/2 = 1.7 mm centered margins | Shows why count wording matters. |
| Thin-wall heuristic | 2 × 0.4 = 0.8 mm; 2 × 0.8 = 1.6 mm; 0.8 < 1.4 < 1.6 | The nominal rib crosses Layerling's warning threshold, not a proven failure threshold. |
| Warning-area comparison | 15,000 ÷ 20 = 750; 15,000 mm² = 150 cm²; 20 mm² = 0.2 cm² | A nominal 750× increase in flagged surface area. Neither value nor uniform rib highlighting can be reconstructed from the text. |
| Panel proportions | 90 × 2/3 = 60 mm ribbed height; 90 × 1/3 = 30 mm solid height | Consistent as approximate vertical dimensions, not curve length. |
| Angle reference | Angle from bed + angle from vertical = 90° in the relevant vertical section | 45° from either reference agrees only at 45°. A 50° lean from vertical is 40° above the bed. |
| Cooling-limited illustration | For equal target τ and height H: number of layers ≈ H/h; cooling-limited duration ≈ Hτ/h | Doubling h approximately halves the number of target-time intervals. This does not prove the script's cooling explanation. |

The rounded-bead and path-spacing models are documented in the [Slic3r flow manual](https://manual.slic3r.org/advanced/flow-math). The 90 × 85 × 12 mm base, 80 × 5 mm panel sections, nine loft sections, 4 mm lettering, 157 × 77 × 12 mm phone stand-in, 22 mm plug, 22 mm ledges, and 2 mm clearances are specified inputs or asserted measurements, not derivable results. Their geometry cannot be reconstructed fully from the narration. No additional temperature conversion is required by the supplied text.

## 5. What cannot be verified without a real demonstration

These are **INTERPRETATION** statements about the limits of the available evidence, with the listed project claims **UNVERIFIABLE** at this stage.

- **Actual time and repeatability:** Record both complete runs with consistent start/end definitions. Distinguish printing-only from total duration, include preparation consistently, and disclose interruptions. One run per setup supports those runs, not a general nozzle speed factor.
- **Actual filament use and expense:** Slicer grams and currency are estimates. Weigh comparable finished parts if claiming measured mass; include or separate purge, brim and other waste consistently. The configured filament cost is not electricity or total production cost.
- **Detail and overhang outcomes:** Supply matching macro views of both prints, especially ribs, slot openings, lettering and the top overhang. Confirm the actual layer heights and inspect whether features were omitted in slicing or failed during printing.
- **Phone and cable function:** Test the identified phone, case and cable. Check seating, insertion and removal, cable routing, connector clearance and stability. CAD clearance alone cannot establish these outcomes or long-term durability.
- **Strength:** Placing a phone is a basic functional demonstration. Comparative strength or stiffness needs a defined load, orientation and measurement; ordinary touch does not measure interlayer bonding.
- **CAD evidence, which requires a software demonstration rather than a physical print:** Show the actual dimensions, nine loft sections, smooth mode, slot count and pitch, text geometry, angle threshold, clearance results and thin-wall surface areas. Record which objects were included in each check.
- **Slicer evidence, also verifiable without printing:** Supply both saved projects or full settings and unaltered results captures. Check nozzle type, profile, filament, layer height, widths, wall generator/count, shell thicknesses, infill, volumetric limit and cooling. Use matching cross-sections to identify the extra material. A controlled slicing comparison can test the cooling explanation; a speed-colored image alone cannot.

The instructed title cards, stand rotations and end screen introduce no additional factual problem. The timer overlays, rib cross-sections, clearance graphics and numerical labels must follow the verified results rather than illustrating an assumed outcome.
