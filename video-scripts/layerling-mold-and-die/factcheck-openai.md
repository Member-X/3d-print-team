# Fact-check: Seven Molds From One Click

## 1. Overall verdict

The script describes real Layerling features, and most names, defaults and numerical examples agree with the v1.201.0 source code. It isn't ready to record because the pawn demonstration, candle setup, four-part workflow and heat advice contain material errors or unsupported promises. Correct the six MUST FIX findings, address the practical qualifications below, and distinguish software estimates from demonstrated printing and casting results.

Reviewed on December 13, 2026. Scope: every factual assertion in the narration and every proposed visual, excluding the specified setup headers. The draft's own “Facts from Layerling's code” paragraph was treated as an unverified lead, not evidence or instructions. Evidence below comes from web searches, official documentation and independently retrieved files at the `v1.201.0` tag. No editor, slicer, printer, press or casting experiment was run. No forum or issue report is used as substantiation. A source-code comment or interface warning establishes what the developer claims, not a physical law.

## 2. Findings, ordered by severity

### 1. PETG or ASA is not a sufficient heat-safety specification

**Script:** HEAT: “For those, Layerling tells you to print in PETG or ASA.” OPEN MOLD: “Melt and pour soap goes in hot, so this is one to print in PETG.” Visual: `PLA SOFTENS ~130°F / 55°C → PETG OR ASA`.

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and source code.**

The attribution to Layerling is correct, but repeating its recommendation as sufficient casting advice is unsafe. Prusament lists PETG temperature resistance at 154.4°F (68°C); CandleScience specifies 175°F (79.4°C) for one pillar wax. Resin cure temperature also depends on the product and casting mass. Neither a polymer name nor a heat-deflection value certifies this mold for a hot pour. Soap can suit PETG at appropriate temperatures, but that isn't established for an unspecified product and print. The approximate PLA temperature is reasonable, not an error needing a separate finding.

**Replacement:** “PLA can soften around 130 degrees Fahrenheit, about 55 Celsius. Check your material's pouring and curing temperatures against the printed mold's heat limits.” “PETG or ASA may work, but neither suits every hot pour.” For soap: “Use a mold rated for your soap's pouring temperature. Let the bar cool fully before removing it.”

**Visual correction:** Replace the arrow with `CHECK POUR AND CURE TEMPERATURES`. The app's native warning is Celsius-only in this version; add a Fahrenheit-first explanatory overlay when showing it. Use `about 130°F (55°C)` or the exact conversion `131°F (55°C)` consistently.

**Sources:** [Prusament PETG](https://prusament.com/materials/prusament-petg/); [CandleScience pour temperatures](https://support.candlescience.com/what-is-the-correct-pour-temperature-for-my-wax-HJTeU8fCWe); [Smooth-Cast 300Q instructions and cure warning](https://www.smooth-on.com/products/smooth-cast-300q/); [Layerling warning text](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7885).

### 2. The mixing calculator needs the actual product's weight ratio

**Script:** WHAT TO MIX: “Pick what you're casting, and the panel does some math for you.” “Then it tells you how much to mix ... how many grams of part A and part B.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code and manufacturer documentation.**

The presets are not product recipes. Resin and silicone initially use 100:100 by weight. Smooth-Cast 300Q, for example, needs 100:90 by weight although its volume ratio is 1:1. Copying a volume ratio into these fields gives the wrong proportions. Density affects the estimated amount; for pour boxes, skin molds and plaster/silicone cases, `moldMix` uses preset mold-material density. Also, wax, soap and slip are single-component entries; plaster and concrete display powder/water rather than A/B. The ten-percent allowance must increase both components proportionally.

**Replacement:** “First enter your product's mixing ratio by weight. A volume ratio can be different. Check the density estimate too. The panel then estimates the batch, with ten percent extra for the cup.”

**Visual correction:** Show `Mixing ratio and price` and `BY WEIGHT` before the A/B totals. Use a named product and its technical sheet. Keep the A/B graphic on a two-component example.

**Sources:** [Presets](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L102-L124); [moldMix](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L409-L418); [Smooth-Cast 300Q ratios](https://www.smooth-on.com/products/smooth-cast-300q/).

### 3. The proposed pawn result and “widest point” rule are not established

**Script:** TWO-PART: “Layerling looks for the level where the pawn is widest...” “For the pawn, up and down wins easily...” Visual: `PARTING = WIDEST POINT`. WHERE IT IS and WHICH ONE: the parting setting/warnings “decide” whether the cast comes out.

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: source code and manufacturer mold-design documentation. Pawn result: UNVERIFIABLE without the actual model and analysis.**

The algorithm samples 41 parting levels, 2.5 percentage points apart, prioritizes low undercut, then favors a wider section and proximity to the middle. It doesn't simply find the globally widest level. A conventional upright pawn's neck below its head can obstruct vertical withdrawal even when the base is widest; a split through its vertical symmetry plane may work better. The supplied script has no pawn mesh or results to establish which direction wins. Percentages are flagged surface area, not likelihood of successful release. Draft, adhesion, surface finish and material flexibility also matter. Straight walls aren't geometrically locked just because they don't widen, though draft helps release.

**Replacement:** “Layerling compares opening directions and parting heights, looking for fewer undercuts. A wider section helps, but the widest point alone doesn't guarantee release.” “I'll compare the results for this pawn before choosing.” Ending: “Watch the parting line and undercut warnings, then check that your material and mold can release.”

**Visual correction:** Use actual model results. Label `SUGGESTED PARTING` and `UNDERCUT = OBSTRUCTED PULL`. Identify percentages as `FLAGGED SURFACE AREA`, not success rates.

**Sources:** [Parting algorithm](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L759-L828); [Protolabs: undercuts and withdrawal](https://www.protolabs.com/resources/design-tips/using-side-actions-in-molding-design/); [Protolabs moldability guidance](https://www.protolabs.com/en-gb/resources/guides-and-trend-reports/designing-for-mouldability-volume-1/).

### 4. One solid pawn cannot demonstrate all seven modes as seven molds

**Script:** HOOK: “This little chess pawn just became seven different molds ... Each one took a single click...” Visual and outro: seven results around the same pawn; `7 MOLDS · 1 CLICK`.

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code and documentation.**

There are seven modes, but a solid pawn cannot supply the open hollow required by Core mold for a vessel. The app explicitly rejects a master without that hollow. A candle is a two-part configuration, not an eighth or separate member of the seven. Pour boxes and cases make tooling for another mold-making step; Stamp & die is not a casting mold, as the later narration correctly admits. Users also select a mode and settings before pressing Make, and the script later switches to soap, a planter and a coin/star.

**Replacement:** “This browser tool offers seven ways to make molds and dies. I'll use a pawn, a planter and a few other shapes to show them. Choose a mode, set it up, then click Make.”

**Visual correction:** `7 MODES · ONE TOOL`. Show the appropriate master beside each result, or make clear that the pawn montage is illustrative rather than one successful seven-mode operation.

**Sources:** [Seven mode definitions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L16-L52); [No-hollow rejection message](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7884); [Mode-selection buttons](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L155-L173).

### 5. The candle instructions omit a required opening direction

**Script:** CANDLES: “Set Poured to Standing, through the seam. Now the mold stands up...” Earlier, the script keeps Up/down for the pawn.

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code and documentation.**

Seam pouring is implemented for two halves opening Left/right or Front/back. Up/down and Free fall back to top pouring with a warning. Thus the described transition fails if the earlier setting is retained. The wick guidance also calls for the candle to be upside down, pouring through its foot. “Standing” describes the assembled casting orientation; print-ready output remains laid out for printing.

**Replacement:** “For a candle, turn the master upside down and choose a sideways opening direction. Then select Standing, through the seam. Add the wick hole and pour through the candle's foot.”

**Visual correction:** Show Left/right or Front/back, the inverted candle master, then the assembled pouring orientation. Don't imply that changing Poured automatically assembles the print layout.

**Sources:** [Seam condition and fallback](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L1973-L1978); [Pour and wick instructions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7891-L7903).

### 6. Four parts do not guarantee release, and cannot use Contour shell here

**Script:** CANDLES: “If your shape has undercuts all the way around, two halves will always stick somewhere. Switch Parts to Four.” Immediately afterward: “And to save filament, set Outside to Contour shell.”

**Grade: MUST FIX. Label: OBSERVED FACT. Evidence: source code; INTERPRETATION for the release promise.**

Undercuts are relative to withdrawal direction, not just their distribution around the object. Four sideways pieces can improve some shapes without freeing every trapped feature. The code still calculates residual undercut, and a four-part suggestion need only reduce the flagged area by more than half. More decisively, the panel hides Outside in Four parts mode, and geometry explicitly disables the shell there. The proposed consecutive screen actions cannot be performed as written.

**Replacement:** “If two halves still trap the shape, try Four parts and check the remaining undercuts. Hold the pieces with rubber bands. Switch back to Two halves to try Contour shell.”

**Visual correction:** Show the Four parts warning/result honestly, then visibly switch to Two halves before the shell comparison. Keep this qualification in the decision chart.

**Sources:** [Panel conditions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L176-L200); [Shell condition](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2006); [Residual undercut comparison](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2407-L2413).

### 7. Resin or wax is not a universal seal-and-release recipe

**Script:** HEAT: “Whatever you print it in ... A coat of resin or wax works, and then a release agent before every pour.” SILICONE: “seal the master and the box first.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: manufacturer documentation.**

Surface preparation is worthwhile, but compatibility depends on the printed material, coating and casting compound. Smooth-On documents silicone cure inhibition from certain surfaces, freshly cast resins and inadequately dried sealers. SLA masters require appropriate washing/post-curing. A sealer doesn't always prevent inhibition, and release agent isn't universally required for every silicone application. The draft's “works” is too broad.

**Replacement:** “Smooth and seal the print with a coating compatible with your casting material. Follow its release-agent instructions, let the coating cure, and test a small patch first.”

**Visual correction:** `COMPATIBLE COATING · CURE FULLY · TEST FIRST`. If using a resin-printed master, show its specified post-cure preparation.

**Sources:** [Smooth-On sealer/release guide](https://www.smooth-on.com/page/sealers-releases/); [Cure inhibition](https://www.smooth-on.com/support/faq/104/); [SLA master preparation](https://www.smooth-on.com/support/faq/210/); [Mold Star 15 instructions](https://www.smooth-on.com/products/mold-star-15-slow/).

### 8. Add one brief, material-specific safety instruction

**Section:** WHAT TO MIX, HEAT, SILICONE and PLANTERS give practical mixing/pouring instructions without personal-protection guidance.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: government safety guidance and manufacturer documentation.**

Uncured resin calls for product-appropriate gloves, eye protection and ventilation. Wet cement can cause chemical burns, and plaster/cement powders create inhalation hazards. Plaster can also become hot while setting, so the three app heat-warning categories aren't a complete hazard inventory. A short instruction and matched demonstration visuals suffice; this does not require turning the CAD video into a safety course.

**Suggested insertion:** “Before mixing, follow your product's safety sheet for gloves, eye protection and ventilation. Avoid breathing powders, and keep wet concrete off your skin.”

**Visual correction:** Show protection suitable for the actual products, stable containment for hot pours, and fully cooled casts before handling.

**Sources:** [CDC/NIOSH resin precautions](https://www.cdc.gov/niosh/reproductive-health/prevention/epoxies-resins.html); [HSE cement hazards](https://www.hse.gov.uk/construction/faq-skin.htm); [USG pottery plaster precautions](https://www.usg.com/content/dam/USG/pdpmovedocuments/usg-pottery-plaster-submittal-en-IG1365.pdf).

### 9. Face-up cavities do not prove that supports are unnecessary

**Script:** PRINTING: “That way the cavity opens upward as it prints, and nothing needs supports.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code and printer-manufacturer documentation.**

The face-up layout is implemented and can avoid supports for suitable cavities. The software still permits masters with undercuts and difficult geometry. Orientation alone doesn't establish that every internal ledge, bridge or steep surface prints acceptably. Neither the warning display nor a CAD section is a slicer overhang check or a physical print test.

**Replacement:** “Both halves print with the parting face up. That helps keep the cavity accessible, but check the slicer preview for overhangs and supports.”

**Visual correction:** A support-free claim for this specific example needs its actual sliced preview and, preferably, the finished print.

**Sources:** [Layout implementation and intent](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L16-L24); [Prusa support guidance](https://help.prusa3d.com/article/failing-supports_1807?product=mk3-5s).

### 10. A flat side alone does not make a workable open mold

**Script:** OPEN MOLD and WHICH ONE: “If your shape has one flat side ... choose Open mold.” “Let the bar cool fully before you flex it out.” Visual: `ONE FLAT SIDE → OPEN MOLD`.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code; INTERPRETATION for practical release.**

This version flips the master's existing underside to become the opening; it doesn't search for an arbitrary flat face. Put the intended opening face down before generating the mold. The tray branch checks undercuts, so one flat face is not sufficient. A PETG tray with a 3 mm floor and 5 mm walls is not a guaranteed flexible soap mold. Cooling is sensible, but successful flex-release of this design is UNVERIFIABLE.

**Replacement:** “For an open mold, put the flat opening face underneath the master first. Check for undercuts before making the tray. Let the soap cool fully, then ease it out.”

**Visual correction:** `FLAT OPENING FACE + CLEAR RELEASE PATH`. Show the initial master orientation and the embossed face becoming the cavity detail.

**Sources:** [Open-mold construction and check](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2549-L2558); [Undercut definition](https://www.protolabs.com/resources/design-tips/using-side-actions-in-molding-design/).

### 11. Not every material preset enlarges every mold

**Script:** WHAT TO MIX: “Each material has a starting shrink value, so the cavity is made a touch bigger.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code.**

Plaster, wax, soap, concrete and Other start at zero shrinkage. Silicone, resin and slip start at 0.1%, 0.5% and 10%. Enlargement is used in the two-part, core and mold-half-case geometry, but the open-tray branch subtracts the unscaled master. Pour-box and skin geometry also don't implement general finished-cast shrink compensation. The source calls the presets data-sheet assumptions without identifying the underlying sheets, so their provenance as universal material values is UNVERIFIABLE.

**Replacement:** “Some presets enlarge the mold to allow for shrinkage. Others start at zero. These are starting estimates, so check your material and the mode you're using.”

**Visual correction:** Don't animate enlargement for every material. Keep `SHRINK %` attached to a mode that actually applies it.

**Sources:** [Preset values](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L102-L124); [Scaling function](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L831-L854); [Tray without scaling](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2549-L2558).

### 12. Ten-percent enlargement is not exact compensation for ten-percent shrinkage

**Script:** PLANTERS: “the mold is made about ten percent bigger, because clay shrinks as it dries and fires.” Visual: `SLIP +10 %`.

**Grade: SHOULD FIX. Label: CALCULATION. Evidence: source code for the implementation.**

The description of the preset is correct, but the implied compensation needs qualification. Layerling multiplies lengths by `1 + percentage/100`. A conventional 10% linear shrink applied afterward gives `1.10 × 0.90 = 0.99`, leaving the cast 1% undersize. Exact compensation would enlarge lengths by about 11.11%. The actual slip's shrinkage and firing schedule are unspecified; don't turn the default into a ceramic material constant. Also distinguish linear enlargement from volume growth.

**Replacement:** “Slip starts with ten percent enlargement. That's a starting point, not exact compensation. Use your slip's shrinkage figure and check a test casting.”

**Visual correction:** `DEFAULT: +10% LINEAR SIZE · CALIBRATE FOR YOUR SLIP`.

**Source:** [Actual scale calculation](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L831-L854). Arithmetic appears in section 4.

### 13. The cutting rule has a minimum and is not a cutting-performance guarantee

**Script:** STAMP: “The gap shrinks to a few percent of the sheet...” Visual: `CUT: ~7 %`.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and tooling-manufacturer technical documentation.**

The function is `max(0.05 mm, round(0.07 × thickness to 0.01 mm))`. The 1 mm example correctly produces 0.07 mm per side. At 0.1 mm sheet thickness it produces 0.05 mm, or 50%, so the general graphic is misleading, especially alongside foil. Industrial cutting clearance depends on material and tooling; those sources do not validate a printed plastic die cutting this particular card, foil or leather. Nominal CAD clearance isn't measured printed clearance.

**Replacement:** “Cut uses roughly seven percent per side, with a minimum gap of 0.05 millimeters. For this one-millimeter sheet, that's 0.07 millimeters. Test the printed tool on scrap.”

**Visual correction:** `CUT: ~7% PER SIDE · MIN 0.05 mm`. Show actual cutting only if demonstrated.

**Sources:** [moldDieClearance](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L365-L371); [MISUMI technical tutorial: clearance varies by material](https://www.misumi-techcentral.com/tt/en/press/2009/08/005-clearance-in-the-blanking-operation.html).

### 14. The narrow-feature warning is a geometric screen, not a tear prediction

**Script:** STAMP: “If part of your outline is narrower than twice the sheet, the panel warns you, because that spot will tear.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code.**

The code erodes and restores the outline, then checks residual regions against an area threshold. It doesn't flag every arbitrarily small narrow feature, and it skips this warning in relief mode. It models neither material strain nor press load, so “will tear” is not established. The accompanying form-clearance claim likewise describes intended tool geometry, not proof that the sheet won't compress or tear.

**Replacement:** “The panel checks for narrow features that may tear or cut poorly. Treat that as a warning to test, not a prediction.”

**Visual correction:** `NARROW FEATURE: TEST ON SCRAP`, with the genuine warning shown as software advice.

**Source:** [Narrow-region test and relief exception](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2565-L2576).

### 15. Emboss relief does not automatically round the stamp edge

**Script:** STAMP: after introducing Emboss relief, “Guide pins line up the two plates, and the stamp's edge is rounded...” Visual sequence ends with a relief coin and `ROUNDED EDGE`.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and official documentation.**

Rounding is applied only in Form / emboss mode. Cut and Emboss relief set this rounding to zero. A suitable relief master can be copied exactly, preserving sharp edges. The current sequence makes the rounding claim appear to describe the relief coin, and “everything follows” from sheet thickness also overstates automation: rounding, plate thickness and stamp height are separate settings.

**Replacement:** “Guide pins line up the plates. Form mode has adjustable edge rounding. Emboss relief copies the master, so sharp edges can remain.”

**Visual correction:** Show `ROUNDED EDGE` only on the Form example. Select Emboss relief under Use; it is a mode, not an independent on/off switch.

**Sources:** [Rounding and exact-relief construction](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2565-L2605); [Use controls](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L354-L380).

### 16. Not all of the listed features can be resized or moved

**Script:** KEYS: “Each of these can be switched off, resized, or moved.” This follows keys, sprue, vents and pry slots.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code.**

Keys have size/play controls, but no arbitrary position control. Pry slots have an on/off switch and fixed code dimensions, not user size/position sliders. Sprues and vents have the described placement controls, subject to the mode. Manual openings aren't used in the seam-pour or four-part branches. The current sentence implies capabilities the panel doesn't offer.

**Replacement:** “You can switch these features off. Resize the keys and openings, and place the sprue and vents yourself when pouring through the top.”

**Visual correction:** Restrict the click-to-place demonstration to two halves with top pouring. Select Vent under `A click sets` before placing the blue vent post.

**Sources:** [Fixed pry-slot dimensions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L264-L267); [Advanced controls](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L390-L405); [Manual-opening restriction](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L1973-L1978).

### 17. The proposed dropdown shots and some labels don't match this version

**Visuals:** WHERE IT IS: “Make dropdown open.” WHAT TO MIX: “Casting material dropdown.” KEYS: “Keys, sprue and vents section.” STAMP: “Use: Form.”

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: interface source code and English message catalog.**

Make and Casting material use groups of selectable buttons, not dropdown menus. The advanced section is `Keys, sprue, vents and bolts`; the mode is `Form / emboss`. The ribbon text is `Split & shape`, and the tool is `Mold & die`. Capitalization differences in an editorial card are harmless, but a fabricated dropdown or nonexistent menu label is not appropriate for a literal UI demonstration.

**Replacement narration:** “Choose the kind under Make, then press Make at the bottom.” Other narration can stay.

**Visual correction:** Capture the actual button groups and exact interface labels. Distinguish the Make category label from the Make action button.

**Sources:** [Panel controls](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L84-L100); [Make group](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L155-L176); [English names](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7459-L7508).

### 18. A locating groove isn't a demonstrated liquid seal; secure the shell

**Script:** SILICONE: “a frame that stands in a groove so it seals.” The pouring directions omit fixing the master/frame and holding the skin shell down. PLANTERS omits securing/sealing the sleeve.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code and manufacturer documentation.**

The frame groove deliberately has 0.3 mm play per side. A seating feature with clearance doesn't prove a printed assembly is watertight. Smooth-On's block-mold instructions secure the master and box to the base. Layerling's own skin-mold instructions explicitly require holding the shell down because silicone can lift it; its core-mold instructions call for restraint and seam sealing before thin pours. These are consequential missing steps, not optional cosmetic details.

**Replacement:** “The groove locates the frame. Secure the master and seal the joints before pouring.” “Hold the skin shell down, then pour through its funnel until silicone reaches the vents.” For the planter: “Clamp the sleeve and seal its seams before pouring.”

**Visual correction:** Show the seal and restraints. Distinguish the shell's roof-down printing orientation from its orientation while making the silicone mold.

**Sources:** [Groove clearance](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L260-L265); [Shell/core instructions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7929-L7931); [Smooth-On block-mold procedure](https://www.youtube.com/watch?v=8HyVCVfZ_g8).

### 19. Specify plaster as the mold material, and explain its absorption

**Script:** PLANTERS: “choose Two cases for mold halves ... pour plaster into each ... Pick Slip as the material.” Visual only shows `PLASTER HALVES · SLIP +10 %`.

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: source code and plaster-manufacturer documentation.**

The panel has two distinct choices: the material used to make the mold halves, and the material later cast in them. Mold-halves material defaults to silicone; explicitly choose Plaster so the mixing estimate corresponds to what is poured. Layerling recommends about 25 mm around the master for plaster, unlike the 10 mm silicone starting point. Pottery plaster's water absorption is the reason it works for conventional slip casting. Prepare the printed cases for release, but retain an absorbent working plaster surface rather than treating it like a sealed plastic resin mold.

**Replacement:** “Choose Plaster under The halves are poured from, then Slip under Casting material. Use pottery plaster and follow its mixing and drying instructions. Its pores draw water from the slip.”

**Visual correction:** Show both choices and the plaster thickness guidance. Natches align the halves; they aren't clamps, so show the mold held closed for casting.

**Sources:** [Separate controls](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L325-L344); [Plaster-specific guidance](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7914-L7918); [USG pottery plaster](https://assemblies-tools.usg.com/content/usgcom/en/products/industrial/ceramics/pottery-plaster-regular.html).

### 20. A lids fit test cannot establish the final mold-key fit

**Script:** PRINTING: “The fit test from the lids video gives you the right number.” Visual: `KEY PLAY 0.2 mm · FIT TEST → LIDS VIDEO`.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code. Referenced demonstration: UNVERIFIABLE.**

The linked video's contents could not be retrieved, so its actual coupon, method and result aren't verified. The mold uses conical keys with separate radial and tip allowances. A coupon measures its own geometry, print orientation, material and settings; a lid fit doesn't establish this coated mold's key fit or liquid seal. The 0.2 mm per-side default itself is correct.

**Replacement:** “The lids fit test gives you a starting point. Check these keys with your chosen filament, print settings and coating before making the full mold.”

**Visual correction:** `0.2 mm PER SIDE · TEST THE KEY FIT`. A lid-test link can remain, without presenting its result as conclusive.

**Sources:** [Conical key construction](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2298-L2308); [Referenced video, contents unavailable in this review](https://www.youtube.com/watch?v=CsmECflPWLI).

### 21. Vent warnings identify risk, not the exact outcome of a pour

**Script:** KEYS: “that's exactly where a bubble would end up.” SILICONE: “so it pushes the air ahead of it.”

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code and manufacturer pouring guidance.**

The software identifies potential air traps from geometry. It doesn't simulate viscosity, surface wetting, entrained air, flow rate or curing. A removed high-point vent can cause a trapped pocket, but the warning alone can't establish where every bubble ends up. Pouring silicone slowly into a low corner is supported practice; it reduces entrapment rather than guaranteeing its elimination.

**Replacement:** “Remove a vent at a high point, and air may get trapped there. The warning shows a likely trouble spot.” “Pour slowly into one corner and let the silicone rise around the master to reduce trapped air.”

**Visual correction:** Label red markers `POTENTIAL AIR TRAP`. A bubble graphic should be an illustration, not a claimed measured result.

**Sources:** [High-point analysis fields](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L451-L474); [Smooth-On pouring procedure](https://www.youtube.com/watch?v=8HyVCVfZ_g8).

### 22. Material savings and wall thickness need the actual geometry

**Script:** CANDLES: “the mold follows the shape with an even wall.” SILICONE: “it takes a fraction of the silicone.” Visuals: `LESS FILAMENT`, `10 mm SILICONE`, `LESS SILICONE`.

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: source code. Claimed saving for these examples: UNVERIFIABLE without models/results.**

The contour shell is a stepped construction with a seam flange and printability constraints, not a uniform normal offset everywhere. Geometric mold-volume reduction doesn't directly measure filament saved under particular wall/infill settings. Silicone savings depend on the model and the comparison box; the code compares against a rectangular box with the same gap and clamps negative savings to zero. “A fraction” suggests a large saving that hasn't been supplied. The 10 mm setting is a documented starting gap, not proof of equal silicone thickness everywhere or adequate tear strength for every shape.

**Replacement:** “Contour shell follows the shape and adds a flange at the seam. Compare the sliced filament totals.” “A skin mold can use less silicone. The panel estimates the saving for this shape.”

**Visual correction:** Show actual like-for-like figures. Label `10 mm STARTING GAP`; distinguish the separate above-master allowance, which defaults to 12 mm. Keep physical tear resistance as a test-dependent result.

**Sources:** [Contour-shell construction](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L856-L863); [Skin saving calculation](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L1651-L1666); [Defaults](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L227-L235); [Savings display](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2762-L2773).

### 23. Call the cost estimate a material cost

**Script:** WHAT TO MIX: “it even tells you what the cast costs.”

**Grade: OPTIONAL. Label: OBSERVED FACT. Evidence: source code.**

The result is batch mass including allowance, multiplied by price per kilogram. It excludes the printed mold, coatings, release agent, energy, labor and failed attempts. In box/skin/case modes the material being priced is the mold-making compound, not the eventual cast. The UI already calls it material cost.

**Replacement:** “Add the price per kilo, and it estimates the material cost for that batch.”

**Visual correction:** `ESTIMATED BATCH MATERIAL COST`.

**Source:** [Cost formula](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L409-L418).

## 3. Claims that check out

These are positive checks of the remaining factual groups, not claims of independent physical testing. Qualifications in section 2 still apply.

| Section / claim | Label and evidence type | Result and source |
|---|---|---|
| Free CAD in a browser | OBSERVED FACT; official documentation | Supported by the [official site](https://layerling.com/). |
| v1.201.0 exists; v1.201 is a reasonable shortened screen tag | OBSERVED FACT; release documentation | [Release published December 13](https://github.com/henmedia/layerling/releases/tag/v1.201.0); the retrieved guide links that version. This doesn't establish the version in an unrecorded session. |
| Split & shape, Mold & die, selecting a master, seven named modes, Make action | OBSERVED FACT; source code | Names and seven-mode count match the [English catalog](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7459-L7508) and [mode list](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L50-L52). |
| Master preserved; new parts placed beside it; two halves face up; Closed round the master and Ready to print | OBSERVED FACT; source code | Implemented intentions/options in [moldTool](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L1837-L1842) and [result labels](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7821-L7825). Doesn't prove every output is printable. |
| Three axial comparisons, suggestion, red undercuts, freely tilted opening | OBSERVED FACT; source code | Confirmed by [analysis types](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L437-L505) and [direction controls](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/components/workplane/MoldPanel.tsx#L176-L195). |
| Undercut as an obstruction to withdrawal; mushroom rim example | OBSERVED FACT; manufacturer documentation | Sound when tied to the chosen pulling direction: [Protolabs](https://www.protolabs.com/resources/design-tips/using-side-actions-in-molding-design/). |
| Cone keys and one smaller key; sprue/funnel, vents and screwdriver pry slots | OBSERVED FACT; source code | Implemented in [moldTool](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2298-L2359). The smaller key prevents the alternative rotational match when those keys are generated. |
| 8 mm key size; 0.2 mm play per side; 8 mm sprue diameter; 2.5 mm vents; 5 mm wall; 3 mm tray floor | OBSERVED FACT; source code | Correct [defaults](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L227-L235). They are defaults, not measured print dimensions. |
| Warning below 3 mm; three listed fastening options; sealing lip and mating groove | OBSERVED FACT; source code | The warning and options exist in [settings/messages](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7473-L7478), [thin-wall warning](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7525) and [fastening labels](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7818-L7820). The lip can help; leakage resistance still needs testing. |
| Listed casting materials; volume, weight, mixing allowance and cost fields | OBSERVED FACT; source code | All exist. The list also includes Other. [Presets and formulas](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L102-L124), [mix calculation](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L409-L418). |
| PLA near 130°F (55°C); wax/soap heat and resin exotherm | OBSERVED FACT; manufacturer documentation | Appropriate approximate PLA warning, supported by [Prusament's material portfolio](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2023/11/811b8f1c-prusament-portfolio-web.pdf). Hot soap is supported by [Bramble Berry](https://glossary.brambleberry.com/glossary/temperature-melt-and-pour); resin cure heat by [Smooth-On](https://www.smooth-on.com/products/smooth-cast-300q/). |
| Wick hole and funnel notch; four pieces; contour option | OBSERVED FACT; source code | Real options, with the limitations in findings 5–6. [Names and instructions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7891-L7908). |
| Silicone can flex around suitable undercuts; corner-pouring technique | OBSERVED FACT; manufacturer documentation | Supported by [Smooth-On's mold-making procedure](https://www.youtube.com/watch?v=8HyVCVfZ_g8). Flexibility is not unlimited; release of a particular detailed figure remains untested. |
| Pour-box seat/frame; contour frame; skin shell support and roof-down print orientation | OBSERVED FACT; source code | These geometries and orientations are implemented: [mode descriptions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L25-L44), [skin status/instructions](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7872-L7873). |
| Core, outer sleeve, upside-down vessel casting, drain pin, internal restriction warning, rim trim and flat-foot advice | OBSERVED FACT; source code | Confirmed by [core construction](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L1716-L1815) and [warnings](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L7884-L7889). The rim change affects generated casting geometry, not the preserved original master. |
| Two cases, half-master geometry, complementary natches, no clay bedding step | OBSERVED FACT; source code | Confirmed by [case construction](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2430-L2479). Natches are registration features, not fastening hardware. |
| Form clearance equal to sheet thickness; 1 mm example; cutting die open below; guide pins and turned-over assembly | OBSERVED FACT; source code | Confirmed by [clearance function](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L365-L371) and [die construction](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts#L2559-L2669). Physical forming/cutting success is separate. |
| Stencil bridges and Support rib are real tool names | OBSERVED FACT; source code | Confirmed by the [English tool text](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/messages.en.ts#L2157-L2225). The planned next episode is an editorial promise, not externally verifiable. |

The decision chart is a reasonable introductory guide once findings 3, 6 and 10 are incorporated: “no big undercuts” should become “a clear release path,” since a small rigid hook can still trap a cast. “Lots of detail” is a reason to consider silicone, not a requirement that every detailed shape use it. Calls to comment, like, share and subscribe contain no checkable technical claims. The assertion that the next two tools save “a lot” of failed prints has no supplied measurement; it is promotional wording rather than a verified quantified result.

## 4. Calculations rechecked

**All entries below are CALCULATION**, independently recomputed from the stated inputs or inspected source formulas. Examples introduced here are arithmetic checks, not measurements of the script's missing models. Source-code numerical inputs are documented in [moldTool.ts](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldTool.ts).

| Calculation | Arithmetic | Result / implication |
|---|---|---|
| Temperature conversion | Fahrenheit = Celsius × 9/5 + 32; `55 × 9/5 + 32 = 131`. Conversely, `(130 − 32) × 5/9 = 54.444…`. | **131°F (55°C)** is exact. **About 130°F (55°C)** is acceptable rounding. Fahrenheit precedes Celsius in the script; retain that order in overlays too. |
| Heat comparison in finding 1 | `68 × 9/5 + 32 = 154.4`; `(175 − 32) × 5/9 = 79.444…`. | PETG example **154.4°F (68°C)** versus wax example **175°F (79.4°C)**. These values illustrate why the recommendation needs product-specific limits, not a universal safe boundary. |
| Seven modes | twoPart + box + skin + core + halves + tray + die = `7`. | Correct mode count; not seven direct casting molds from one solid pawn. |
| Forming clearance for 1 mm sheet | `c = t = 1 mm` per side; opposite-side total `2c = 2 mm`. | The narration's per-side value is correct. A diagram must not label the whole width difference as 1 mm. |
| Cutting clearance for 1 mm sheet | `max(0.05, round(1 × 0.07 × 100)/100) = max(0.05, 0.07)`. | **0.07 mm per side**, **0.14 mm across two sides**. |
| Thin-sheet counterexample | For `t = 0.1 mm`, `max(0.05, round(0.1 × 0.07 × 100)/100) = max(0.05, 0.01)`. | **0.05 mm per side**; `0.05/0.1 × 100 = 50%`. The 7% card needs the minimum qualifier. |
| “Twice the sheet” | `2 × 1 mm = 2 mm`. | Correct nominal feature-width comparison for the example. The actual warning includes an area threshold and excludes relief; this is not a fracture calculation. |
| Key play | `0.2 mm = two tenths`; two radial sides at the nominal key base give `2 × 0.2 = 0.4 mm`. | With an unreduced 8 mm key base, the nominal mating base diameter is `8 + 0.4 = 8.4 mm`. Conical geometry and tip extension mean this isn't a uniform 0.2 mm normal gap everywhere. |
| Thin-wall example | `2.5 mm < 3 mm`. | The proposed warning shot is valid. The threshold is a software rule, not a demonstrated universal failure threshold. |
| Ten-percent linear enlargement | `L_mold = L_master × 1.10`; volume multiplier `1.10³ = 1.331`. | **10% in length**, **33.1% in volume**, before other geometry changes. |
| Ten-percent shrink after that enlargement | For a 100 mm target: `100 × 1.10 × 0.90 = 99 mm`. Exact compensation: `100/0.90 = 111.111… mm`; enlargement `(1/0.90 − 1) × 100 = 11.111…%`. | Layerling's +10% preset leaves a 1% dimensional shortfall under this assumed shrink definition. Actual shrinkage remains product/process-dependent. |
| Other enlargement presets | `1 + 0.1/100 = 1.001`; `1 + 0.5/100 = 1.005`; `1 + 0/100 = 1`. | Silicone/resin/zero presets where the mode applies scaling. The script's “each ... bigger” does not hold. |
| Mixing allowance, mass and components | Let pour volume `V = 100 ml`, resin preset density `ρ = 1.15 g/ml`, allowance `a = 10%`, ratio `100:100`. `V_mix = 100 × 1.10 = 110 ml`; `m = 110 × 1.15 = 126.5 g`; `A = B = 126.5/2 = 63.25 g`. | Illustrative only. Use the actual product's density and weight ratio. The code rounds displayed component grams independently, so displayed parts can differ from the displayed total by 1 g. |
| Different weight-ratio example | For a 110 g total and `100:90`: `A = 110 × 100/190 = 57.895 g`; `B = 110 × 90/190 = 52.105 g`. | A 1:1 volume product can require unequal masses, as the cited Smooth-Cast example does. |
| Material cost | At an illustrative 20 currency units/kg: `126.5/1000 × 20 = 2.53`. | Batch material cost including allowance, not total production cost. |
| Volume units | `1 cm³ = 1 ml = 1,000 mm³`; code uses `29.5735 ml/US fl oz`; `100/29.5735 = 3.3814…`. | **100 ml ≈ 3.38 US fl oz**. For editorial graphics, label US fl oz rather than leaving the US/Imperial distinction ambiguous. |
| Pour quantity versus cavity quantity | Two-part `V_pour = V_cavity + V_sprue`; `V_mix = V_pour × 1.10` at default allowance. | The cavity note and mixing total are not expected to match directly. The analysis “Cast weight” also uses its pour-volume value, including the sprue, not just the trimmed object. |
| Silicone saving | `saved = max(0, V_rectangular_box − V_current)`; displayed percentage `100 × saved/(saved + V_current)`, rounded to an integer. | No actual volumes are supplied, so no percentage or “fraction” for this demonstration can be verified. |
| Angle references | Free opening tilt is **0° from upright** for Up/down and **90° from upright** for sideways. | The script supplies no conflicting numeric angle, but any added angle graphic must use that reference. Don't confuse it with slicer overhang angles measured from horizontal. |

**OBSERVED FACT; source code:** The 5 mm walls, 3 mm floor, 8 mm keys/sprue and 2.5 mm vents are inputs, not derived strength calculations. Likewise, the 10 mm silicone gap and 12 mm top allowance are distinct settings. No mold height, liquid pressure, printed strength or deflection data are supplied, so the draft cannot establish a safe wall thickness from calculation.

## 5. What cannot be verified without a real demonstration

The following remain **UNVERIFIABLE** from the supplied script. Proposed outcomes are **HYPOTHESIS** until demonstrated; the explanations of what a test could establish are **INTERPRETATION**.

| Missing evidence | What a meaningful demonstration would establish |
|---|---|
| Actual pawn, soap bar, planter, mushroom and stamp models | Run the specified v1.201.0 settings on those files. Record the opening-direction ratings, warning locations, parting height and generated parts. A generic screenshot cannot establish that Up/down wins for the pawn. |
| Panel state and “one click” footage | Record the real actions and resulting geometry. Settings persist in the browser, so matching versions need not start with matching values. See [settings persistence](https://github.com/henmedia/layerling/blob/v1.201.0/apps/web/src/lib/moldSettings.ts). |
| Support-free printing and filament savings | Slice the actual alternatives using the same printer/material, layer height, perimeters and infill. Inspect the preview and print the relevant geometry. CAD volume or face-up orientation alone cannot establish either claim. |
| Key fit, one-way closure and sealing | Print representative keys in the final orientation/material, apply the planned coating, and check assembly. Test leakage separately; a lid coupon and a successful key fit do not measure seal performance. |
| Bubble locations and successful demolding | Use the named casting material with recorded mix, temperature, vent arrangement and cure conditions. Warning graphics identify geometric risks, not observed bubbles, release force or damage. |
| Heat resistance and repeated use | Measure the relevant pour/cure temperatures and inspect the actual printed mold for distortion and leakage under its intended conditions. One successful pour doesn't establish a safe limit or service life for all PETG/ASA prints. |
| Silicone cure, shell restraint and tear resistance | Test the actual print/coating/silicone combination and demold the actual undercuts. A small compatibility patch checks curing at that surface; it doesn't prove full-mold strength or leak resistance. |
| Sheet cutting, embossing and leather tearing | Measure the finished tool's clearance and test the specified sheet on scrap with the intended press. CAD clearance doesn't measure printed tolerance, cutting force, tearing or tool durability. |
| Slip shrink compensation | Cast, dry and fire the selected slip under its specified schedule; compare dimensions with the intended master. A 10% software preset is not a measured shrinkage result. |
| Displayed quantities and prices | Replace all ellipses with actual geometry, product data and entered prices. The formulas are checked above; no actual batch mass, silicone saving or cost was supplied to validate. |
| Referenced lids test and future episode | The lids video's contents weren't accessible in this review. The next episode and “a lot” of saved prints are not verified production or experimental results. |

**Finding count: 6 MUST FIX, 16 SHOULD FIX, 1 OPTIONAL.**
