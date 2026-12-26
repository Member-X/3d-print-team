# Layers Explained | Layerling update fact-check

## 1. Overall verdict

**INTERPRETATION** · As of 25 December 2026, [layerling.com](https://layerling.com/version.json) reported **1.214.0**, which supports seven of the eight topics. Blend is a development preview, and the drawer walkthrough includes a control the chosen box can’t show. Correct those shots, the chain support instructions and the heavy-load advice before recording, and keep illustrated motion separate from evidence of a working print.

## 2. Findings in order of severity

### 1. MUST FIX · OBSERVED FACT · Hook, setup, 6:50–7:45 and end card

> “You can make every one of these in Layerling now.”

The [public build identifier](https://layerling.com/version.json) and [releases](https://github.com/henmedia/layerling/releases) agree. The [development changelog](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/docs/CHANGELOG.md#L7-L11) puts Blend under Unreleased. The [public guide](https://layerling.com/guide/solids-and-holes.html) goes from Hull to Adapter. The [development toolbar](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/apps/web/src/components/workplane/SecondaryToolbar.tsx#L1290-L1292) puts Blend between them. **Evidence** · Deployment metadata, documentation and source code.

**Say** “I’ll show you seven things you can do in Layerling today, plus a preview of a new tool called Blend.”

**Show** “Blend • Preview” on the checklist, hook, teaser, demo and end card. Use development footage or label a mock-up as an illustration. If Blend ships before recording, recheck both the live toolbar and the release count.

### 2. MUST FIX · INTERPRETATION · French cleats, 4:30

> “Test with something heavy and cheap first.”

A falling weight can injure someone regardless of cost. A brief hold can’t establish a safe working load. Printed PETG specimens deformed over time under sustained stress. Fixing capacities also vary by wall material. Matching rail geometry establishes fit only. **Evidence** · [Layerling documentation](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/09-threads-and-mechanics.md#L355-L361), [original PETG creep study, §4 and Fig. 22](https://www.mdpi.com/2073-4360/17/15/2075) and [fischer fixing specifications](https://www.fischer.co.uk/en-gb/products/standard-fixings/plastic-fixings/duopower/535453-duopower-6-x-30). Neither the study nor the fixing table rates this assembly.

**Say** “Use fixings suited to your wall. Start with something light, close to the floor, and keep clear. A quick test can’t tell you what’s safe long term.”

**Show** The light box lifting on and off. Don’t demonstrate a heavy shelf or spool rack as a proven load.

### 3. MUST FIX · OBSERVED FACT · Cable chain, 3:35

> “The links need no supports, but the end pieces do, painted on by hand in your slicer.”

The instructions depend on the end pieces. With them off, the outermost link needs support. With them on, the two brackets need support and the doors print separately, standing on end. End pieces default to **on**. **Evidence** · [Illustrated print guide](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/09-threads-and-mechanics.md#L406-L416), [default settings](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChain.ts#L18-L33) and [conditional card text](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L6656-L6662) in source code.

**Say** “With end pieces, paint supports under the top of each U-shaped bracket. Without them, support the last link underneath, around the pin.”

**Show** Toggle off first, then back on. Hover over the dotted text for each picture. Show the two loose doors beside the spiral. The doors need fitting after printing.

### 4. MUST FIX · OBSERVED FACT · Drawer setup and fronts, 0:55–2:30

> “Then switch on the loose tray without dividers.” / “Click Apply…”

A fresh Hollow operation starts with **Top** open. **Box extras** starts collapsed. Some hints say “Apply”, but the confirmation button reads **Hollow**. **Evidence** · [Editor defaults](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/LayerlingEditor.tsx#L12810), [panel layout](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShellPanel.tsx#L506-L516), [button code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShellPanel.tsx#L1152-L1155) and [English label](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L1624). The [release notes](https://github.com/henmedia/layerling/blob/v1.214.0/docs/CHANGELOG.md#L1427) explain the folded section.

**Say** “Turn Top off and Front on. Open Box extras and tick Loose tray without dividers.” Later, “Click Hollow and the drawer appears in front of the box.”

**Show** Keep the wall direction Inward. Use **Drawer front** and **Knob to pull the tray out** as the actual headings. “Handles” works as a caption. [English controls](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L1261-L1296)

### 5. MUST FIX · OBSERVED FACT · Fronts and handles, 1:45

> “If you want compartments inside, switch on dividers…” / “Drawer slides into the box. Dividers switched on.”

Confirming closes the panel. More importantly, **Dividers** sits inside the top-only branch of the panel. A front-open drawer takes a different branch, even if its top is also open. The general tray hint is misleading here. **Evidence** · [Top-only condition](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/LayerlingEditor.tsx#L33069-L33071), [drawer and divider controls](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShellPanel.tsx#L506-L606), [panel closing](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/LayerlingEditor.tsx#L14685-L14691) and [earlier box demonstration](https://www.youtube.com/watch?v=pRrfIAG95YI) (indexed channel description).

**Say** “Want compartments like the ones in my box video? That Dividers switch is for a box that’s open only at the top.”

**Show** Cut to a separate top-open box for that sentence, or omit the sentence and the switch shot together.

### 6. SHOULD FIX · INTERPRETATION · Drawer print layout, 0:55–2:30

> “Move it in, and check it from the side before you print.”

The slide is a useful assembly preview. Leaving the drawer inside creates a different print job. The rail guidance also doesn’t cover the wide horizontal ceiling of an upright cabinet. **Evidence** · [Layerling placement and rail hints](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L1276-L1286) in source code and [Prusa documentation on bridges and orientation](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

**Say** “Slide it in to check the fit, then move it back out for printing. Check the cabinet roof in your slicer.”

**Show** End with the parts apart. Preview the roof span and rails in the actual print orientation.

### 7. SHOULD FIX · INTERPRETATION · Hook and bearing, 0:00 and 2:30

> “Already spinning.” / “Most of these took a few clicks.” / “Forty-five degrees, which means no supports.”

The later stuck-ring advice acknowledges a possible failure. The 45° flanks are designed to print unsupported, but print settings affect overhangs. **UNVERIFIABLE** for this print and the creator’s click count. **Evidence** · [Bearing design documentation](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/09-threads-and-mechanics.md#L122) and [Prusa printing guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135). A rendered rotation proves neither.

**Say** “A bearing you print with both rings already in place.” End the hook with “It’s free, it runs in your browser, and I’ll show you the steps.” Later, “Those 45-degree slopes are designed to print without supports.”

**Show** Turn one ring relative to the other. Label simulated movement. Keep the warning against riding on printed bearings.

### 8. SHOULD FIX · INTERPRETATION · Fit test, 2:30 and 8:25

> “Find the gap that moves the way you like…” / “That answer helps with every other moving part…”

The test uses a separate pin and hole plate. Choosing a loose fit changes the starting value. A bearing checks one geometry and print setup. It can’t isolate the cause of sticking or predict every moving fit. Layerling explicitly excludes print-in-place hinges and flexi joints from this default. Increasing clearance too far can also let the rings separate. **Evidence** · [Test instructions](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/11-printing.md#L77-L84), [source code for defaults](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/printerPlay.ts#L126-L154), [retention warning](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L3428-L3430) and [Prusa tolerance guidance](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

**Say** “Print the test plate and pin. Find the tightest hole where the pin still turns. Save that number under Printer play.” For tuning, “If it sticks, try a little more clearance. If it rattles, try less. Keep Ridge depth bigger than Clearance.”

**Close with** “Print one small bearing. That tells you how this fit works on your printer. Try a sample again when the part or filament changes.”

### 9. SHOULD FIX · INTERPRETATION · Cable choice and length, 3:35

> “Like the ones on a lot of 3D printers.” / “Give yourself a link or two to spare. You can always take links off.”

Examples exist, but prevalence and damage-free removal are **UNVERIFIABLE**. Layerling warns that PLA side plates can break during disassembly. Length alone misses the cable’s minimum bend radius in motion. The chain has two nominal inside bend radii, 18 and 27 mm. Neither is automatically the actual cable path. **Evidence** · [Bambu Lab product documentation](https://bambu-lab-global.myshopify.com/en-cn/products/cable-chain-assembly), [Layerling guide](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/09-threads-and-mechanics.md#L406-L412) and [igus engineering guidance](https://www.igus.com/company/energy-chains-select-bend-radius-cable-carrier-ca).

**Say** “You’ll see these on printers like Bambu’s X1 series.” Later, “Check the full travel and your cable’s minimum bend radius. Adjust the link count before printing.”

**Say** “Layerling recommends PETG. It warns that PLA link plates can snap when you take the chain apart.”

**Show** Label **Size (inside, mm)** separately from bend radius. Check the displayed length again after changing ends. The plate warning compares width and depth with the configured plate, allowing 0.5 mm. It can’t certify slicer fit. [Card code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShapeInspector.tsx#L13303-L13366)

### 10. SHOULD FIX · OBSERVED FACT · Adapter demonstration, 6:05

> “So air or cables can get through.” / “Cylinder and square tube with a gap.”

A solid Cylinder caps one end of the illustrated assembly. The adapter can have a passage, but the tool leaves both originals unchanged. **Evidence** · [Adapter documentation](https://layerling.com/guide/solids-and-holes.html), [Tube profiles](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/03-shapes.md#L70) and [English controls](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L810-L820).

**Say** “Start with a round tube and a square tube. Leave a gap, select both and click Adapter near Hull.”

**Show** Keep Solid as the first preview. Switch to **With a wall** for **Wall thickness**, or **Opening to opening** to connect existing bores. Show a section all the way through. Use **Smooth transition (%)** and **Reach into the bodies** for the curved example.

### 11. SHOULD FIX · CALCULATION · Blend, 6:55

> “Shapes will join across a gap up to half that width.”

The [development guide](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/docs/guide/en/05-solids-and-holes.md#L81) gives the ideal two-body limit. At exactly half, the ideal field only reaches the surface threshold. The [implementation](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/apps/web/src/lib/blendShapes.ts#L115-L185) insets the fill and [samples a grid](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/apps/web/src/lib/blendShapes.ts#L373-L394). A positive bridge at equality isn’t assured. See §4. **Evidence** · Documentation and source code.

**Say** “Select at least two solid shapes. Blend over sets the reach. For a clean join, keep the gap below half that number.”

**Show** Start with the nose overlapping the head. Use two solids plus a separate hole cutter for a hole demonstration. A lone solid and its cutter don’t meet the [two-solid requirement](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/apps/web/src/lib/messages.en.ts#L3378-L3379).

### 12. SHOULD FIX · OBSERVED FACT · Setup and outro, 0:25 and 8:45

> “My last update video stopped at version 1.194, and Layerling has had twenty releases since.”

Twenty counts releases **after the version**. Fewer than twenty came after the upload. The [earlier video](https://www.youtube.com/watch?v=ghMNB2_hmtI) is dated 13 December. [Release records](https://api.github.com/repos/henmedia/layerling/releases?per_page=30) put 1.194.0 on 6 December and 1.195.0 on 7 December. The [1.194.0 notes](https://github.com/henmedia/layerling/blob/v1.214.0/docs/CHANGELOG.md#L2111-L2126) match the topics. The exact build used in that footage is **UNVERIFIABLE** from its description. **Evidence** · Indexed YouTube description and official release metadata.

**Say** “Since version 1.194, Layerling’s had twenty releases through 1.214.” For the outro, “My earlier update covers pegboard hooks and a tool tray made from a photo.”

### 13. SHOULD FIX · OBSERVED FACT · Menu graphics, 2:30, 3:35 and 4:30

> “Mechanics section” / “Systems section” / “Screw holes”

Shorthand works in speech. For a recreated English interface, match the [section definitions](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/shapeLibrarySections.ts#L52-L56), [section names](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L4446-L4448) and [cleat labels](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L6617-L6635). **Evidence** · Source code.

**Say** “You’ll find Bearing under Mechanics and moving parts.” The spoken “Systems and templates” already works.

**Show** **Mechanics & moving parts → Bearing**, **Systems & templates → Energy chain**, **Wall-System → French cleat** and **Screw holes per rail**. The bearing list shows dimensions alongside each preset. [List rendering](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShapeInspector.tsx#L8401-L8410)

### 14. OPTIONAL · OBSERVED FACT · Roof, 5:25

> “Leave some there, because a roof that runs out to a knife edge prints badly.”

The [English hint](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L4016-L4035) warns about zero, but the [normal control](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShapeInspector.tsx#L3714-L3725) starts at 0.1 mm. Don’t animate it to zero. **Evidence** · Source code.

**Say** “Edge at the eaves gives the roof a little upright lip, so you don’t have to print a knife edge.”

**Show** Demonstrate **Pitch** on Gable. For Gambrel or Mansard show **Upper pitch**, **Lower pitch** and **Steep part (%)**.

### 15. OPTIONAL · OBSERVED FACT · Turntable, 7:45

> “A short video or an animated GIF…” / “Save > Video / Animated GIF.”

The durations are right. Video requires compatible browser encoding. The menu can name the format, and GIF is the fallback. “Nothing gets uploaded” is supported for this export. Keep the claim limited to saving the clip. **Evidence** · [Release documentation](https://github.com/henmedia/layerling/blob/v1.214.0/docs/CHANGELOG.md#L39), [encoder selection](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/turnRecording.ts#L66-L89) and [actual labels](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L1793-L1809) in source code.

**Say** “Save makes a looping GIF or, if your browser supports it, a video. Your browser makes the file locally.”

**Show** Match the actual **Video (MP4)** or **Video (WebM)** entry and **Animated GIF**. Use the saved clip for playback timing.

### 16. OPTIONAL · INTERPRETATION · Like request, 2:30

> “It really helps the channel grow…”

YouTube uses likes among several satisfaction signals. The growth attributable to that action on this channel is **UNVERIFIABLE**. **Evidence** · [YouTube recommendation documentation](https://support.google.com/youtube/answer/11914225/).

**Say** “If this is giving you ideas, give the video a like. It means a lot to us.”

## 3. Claims that check out

Each row is an **OBSERVED FACT** about documented behavior, design intent or published metadata. No forum or issue report is used as proof.

| Section | Verified claim and visual | Evidence |
|---|---|---|
| Hook, setup and outro | Free browser CAD. The pegboard and photo tray update, fit-test Short and box divider example exist. | [Official site](https://layerling.com/) and indexed YouTube descriptions for the [update](https://www.youtube.com/watch?v=ghMNB2_hmtI), [fit test](https://www.youtube.com/watch?v=mPVuS5Y26lg) and [dividers](https://www.youtube.com/watch?v=pRrfIAG95YI) |
| Drawer | Front opening, optional top, smaller tray for rounded openings, guide strips below or sloping side rails integrated into the box. Own wall or Flat, Bevelled, Framed. Round knob and Grip bar predate Bow, Cup and Notch. The grip descriptions match. | [1.212.0 documentation](https://github.com/henmedia/layerling/blob/v1.214.0/docs/CHANGELOG.md#L380) and [control text](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L1269-L1298) |
| Bearing | Two captive sliding rings, no balls, flat print, inner ridge and outer groove. The four presets and editable dimensions are correct. A real 608 skateboard bearing shares the dimensions only. | [Geometry code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/bearingGeometry.ts#L35-L79) and [TRAMPA manufacturer specifications](https://trampaboards.com/r608-8mm-axle-longboard-bearings-c-634.html) |
| Chain | Joined links laid on their side in a spiral, one-way stops, two inside sizes, lighter windowed sides, screw brackets, sliding doors, typed and stepped length. Layerling creates the model for printing. | [Mechanics guide](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/09-threads-and-mechanics.md#L406-L416) and [card code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/workplane/ShapeInspector.tsx#L13315-L13371) |
| Cleats | Gravity seats matching slopes. Wall slope up, hanger slope down. Select both or one. Match nominal thickness and angle. Play adds thickness to the hanger. For an integrated cleat, use For the object, zero holes, small face against the part, then group. | [Guide](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/09-threads-and-mechanics.md#L355-L361) and [geometry code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/frenchCleat.ts#L146-L165) |
| Roof | All six named types, outside wall dimensions, overhang all round, height and pitch updating each other, flat solid underside for support-free printing. Surface texture → Roof → S-tiles is correct. | [Shape guide](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/03-shapes.md#L415-L421), [texture labels](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/messages.en.ts#L6016-L6023) and [1.214.0 notes](https://github.com/henmedia/layerling/blob/v1.214.0/docs/CHANGELOG.md#L27) |
| Adapter | Two spaced bodies, facing ends found automatically, manual override, live preview, third body, original shapes retained, straight or curved paths including elbows and optional overlap. | [Public guide](https://layerling.com/guide/solids-and-holes.html) and [release notes](https://github.com/henmedia/layerling/blob/v1.214.0/docs/CHANGELOG.md#L398) |
| Blend preview | Blend over, local smoothing with distant edges retained, Edit group and rebuild, selected holes cut afterward. The documented mesh result lacks exact faces for subsequent fillets and STEP export. | [Development guide](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/docs/guide/en/05-solids-and-holes.md#L81-L83) and [development labels](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/apps/web/src/lib/messages.en.ts#L3361-L3362) |
| Presentation | Default Ctrl+Alt+F, then T. Save exports one orbit from the current view and zoom. The browser renders frames locally. | [Shortcut documentation](https://layerling.com/guide/shortcuts.html), [release notes](https://github.com/henmedia/layerling/blob/v1.214.0/docs/CHANGELOG.md#L39) and [recording code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/turnRecording.ts#L118-L191) |

## 4. Calculations rechecked

- **CALCULATION · Releases and checklist.** The [official list](https://api.github.com/repos/henmedia/layerling/releases?per_page=30) contains 1.195.0 through 1.214.0 consecutively, no intervening patches. 214 − 195 + 1 = **20**. The two drawer sections count once. Drawer, bearing, chain, cleat, roof and adapter make six. 8 − 6 = **2** left at the re-hook, Blend and turntable. “Most” of eight would require at least 8 ÷ 2 + 1 = **5** examples under a defined click limit.
- **CALCULATION · Bearing and fit test.** [608 dimensions and defaults](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/bearingGeometry.ts#L41-L78) give 8 mm bore, 22 mm outside, 7 mm axial width. Radial space = (22 − 8) ÷ 2 = **7 mm**, coincidentally equal to the width. Four tenths = 4 ÷ 10 = **0.4 mm**. [Default retention](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/bearingGeometry.ts#L162-L173) = 1.2 − 0.4 = **0.8 mm**. The sloping faces have equal rise and run, so arctan(1) = **45°** from the bed, also 90° − 45° = 45° from vertical. Draw clearance perpendicular to the flank. For the [5 mm test pin](https://github.com/henmedia/layerling/blob/v1.214.0/docs/guide/en/11-printing.md#L77-L81), a 0.20 mm per-side label means 5 + 2 × 0.20 = **5.40 mm** nominal hole diameter.
- **CALCULATION · Chain.** 1.5 × 1,000 = **1,500 mm** maximum allowed. [Geometry and length code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/energyChain.ts#L127-L198) sets pitch to 20 mm and the fixed addition to 2 × (7.5 + 5 + 24) = 73 mm with ends, or 7.5 + 10 = 17.5 mm without. The larger profile scales these by 1.5, giving 30 mm pitch, 109.5 or 26.25 mm extra and 18 × 1.5 = 27 mm bend radius. The input rounds to whole links. For each maximum below, round (1,500 − extra) ÷ pitch **down**.

| Inside size, mm | Ends | Maximum links | Maximum straight length |
|---|---|---|---|
| 10 × 15 | Yes | floor(1,427 ÷ 20) = 71 | 71 × 20 + 73 = **1,493 mm** |
| 10 × 15 | No | floor(1,482.5 ÷ 20) = 74 | 74 × 20 + 17.5 = **1,497.5 mm** |
| 15 × 20 | Yes | floor(1,390.5 ÷ 30) = 46 | 46 × 30 + 109.5 = **1,489.5 mm** |
| 15 × 20 | No | floor(1,473.75 ÷ 30) = 49 | 49 × 30 + 26.25 = **1,496.25 mm** |

- **CALCULATION · Angle references.** The [cleat angle](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/frenchCleat.ts#L14) is measured to the rail’s large face. The [roof code](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/houseRoof.ts#L103-L121) measures pitch from horizontal. For a gable, run = (house width + 2 × overhang) ÷ 2. Height = eaves edge + run × tan(pitch). A shed uses the full span. A broken roof adds lower run × tan(lower pitch) and upper run × tan(upper pitch) to the edge height. No conflicting angle numbers appear.
- **CALCULATION · Blend.** For two parallel faces spaced g apart, both midpoint distances are g/2. The [two-shape formula](https://github.com/henmedia/layerling/blob/ee5aab9c3c0fe1462efba99ca0e58cc3f10d8f0f/apps/web/src/lib/blendShapes.ts#L23-L41) at width k gives g/2 − k²/(4k) = g/2 − k/4. Setting that to zero gives g = k/2. At k = 4 mm and g = 2 mm, 1 − 1 = **0 mm** before the inset. At g = 1 mm, 0.5 − 1 = **−0.5 mm**, inside the ideal blend.
- **CALCULATION · Turntable.** [Video](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/turnRecording.ts#L24-L37) uses 12 × 30 = **360 frames**, 360° ÷ 360 = 1° per frame. [GIF](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/turnRecording.ts#L118-L138) uses 8 × 100 ÷ 8 = **100 frames** of 0.08 seconds each, 360° ÷ 100 = 3.6° per frame. The [loop count is zero](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/lib/gifWriter.ts#L241-L245), meaning repeat indefinitely. The [live preview](https://github.com/henmedia/layerling/blob/v1.214.0/apps/web/src/components/WorkplaneViewport.tsx#L209-L210) takes 360° ÷ (15°/s) = **24 seconds**. The narration correctly times the saved files.
- **OBSERVED FACT · Script inspection.** No temperatures appear in the narration or visual directions. No Fahrenheit/Celsius ordering correction is needed.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS · UNVERIFIABLE** · Smooth drawer travel, a free bearing straight off the bed, support-free results on the chosen printer, a working chain and damage-free link removal need physical samples. Show any freeing or cleanup. A digital section shows geometry, and a moving graphic illustrates intended motion.
- **HYPOTHESIS · UNVERIFIABLE** · A spool holder, turntable, toy, tool adapter or loaded wall mount needs its own fit and use checks. One successful lift or spin establishes neither lifetime nor load capacity. A section can show an open duct, but can’t establish airflow or sealing.
- **INTERPRETATION · UNVERIFIABLE** · Actual click counts, print speed, browser export success, final playback, the original recording’s build and links in the future description require the relevant footage, files or publication draft. The two relevant video pages are linked in §3. I checked source code, documentation, public metadata and the supplied script. I didn’t run the editor, a slicer, a printer or a load test.
