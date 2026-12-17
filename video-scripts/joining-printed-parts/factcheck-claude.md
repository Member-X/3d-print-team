# Fact-check: joining-printed-parts.md (Layerling 1.195.0)

Checked 2026-12-08 against the Layerling source at C:/Users/steve/layerling (package.json says 1.195.0).
Guide paths are shortened: `05:` = docs/guide/en/05-solids-and-holes.md, `04:` = 04-select-and-arrange.md, `09:` = 09-threads-and-mechanics.md, `02:` = 02-view-and-workplane.md. Code paths are under apps/web/src/.
Only the [NARRATION] blocks were checked as spoken claims. I flagged [VISUAL] notes only where they affect the demo.

Replacement lines keep the casual tone and about the same word count, so the script stays above 1,400 words.

---

## MUST FIX (summary)

1. **Fit test claim is too broad (line 26).** After "Every one of them needs a little room", the line "these tools start from your printer's own number" suggests all nine joints use the fit test. Only these settings read Printer play: the Split connector clearance (dowels, dovetail, lip, magnets), snap-fit clearance, and thread nut clearance. Thread insert, Magnet pocket tool, Screw boss, Counterbore, Nut pocket, Hirth, and thread "Play along the axis" do not.
2. **Dovetail print orientation is wrong for the tray demo (lines 55-57).** "Lay each half on its cut face" is the guide's general advice. On a standing cut like the tray's, though, Auto-turn (on by default) runs the tongue up the cut face so it prints without supports with the tray flat on its bottom. Following the script would mean printing a tray half standing 150 mm tall on its end.
3. **Snap-fit strain wording (line 133).** 2 % and 4 % are Layerling's safe design limits, not the points where PLA and PETG break. PLA's elongation at break is roughly 4-8 %. Reword as "safe limit".
4. **"Turn on centering pins" (line 122).** The pins are already on by default (ShapeInspector.tsx:6976 `useState(true)`). The on-screen label is spelled "With centring pins".
5. **Counterbore "make it a hole" (line 104).** It comes from the library as a hole already (shapeCatalog.ts:349 `hole: true`), and its defaults already fit M3.
6. **Hook "One click" (line 12).** That's an overstatement. It takes Split, then Connectors = Dovetail, then Split model.
7. **Demo risk (not a script error): check the tray's wall thickness before recording.** A 5 mm dowel needs about 7.4 mm of cut face (5 + 2 × 1.2 mm edge margin, 05:125). Dovetail tongues need room as well. A thin-walled hollow tray may get no connectors at all. Make the demo tray thick-walled or solid, or confirm the white rings and outlines actually appear.

---

## Claim by claim

### HOOK
| Claim | Verdict | Source |
|---|---|---|
| 300 mm tray doesn't fit a 256 mm bed | VERIFIED. A 300 × 90 footprint doesn't fit even diagonally (at 45° it needs (300+90)/√2 = 276 mm), and 300 is taller than a 256 mm build height. | geometry |
| "One click cuts it in half, and adds a dovetail" | NEEDS FIX (overstatement) | 05:109, 05:119, messages.en.ts:6759 "Split model" |
| "slide together and lock" | VERIFIED as a description of the joint. Note that it locks across the cut, not along it (see the Dovetail section). | 05:136 |
| Layerling is free and runs in your browser | VERIFIED | README.md:11, README.md:39 ("Free, no account, nothing to install") |

Replacement for line 12:
> But watch this. (pause) A couple of clicks cut it in half, and add a dovetail, so the two halves slide together and lock. (pause)

### THREE KINDS
| Claim | Verdict | Source |
|---|---|---|
| Dowels, dovetail, lip and magnets are built into the split | VERIFIED (Plugs also exist and aren't mentioned, which is fine) | 05:125-151, splitConnectors.ts:34 |
| Fit test: "these tools start from your printer's own number" | NEEDS FIX (implies all nine) | printerPlay.ts:89-151, the full list of which settings follow the play. Thread insert, magnet pocket, screw boss and Hirth files have no printerPlay reference. 02:283 lists "new lids, dovetails, snap-fits, nuts and the clearance check". |

Replacement for line 26:
> Layerling has a fit test for that. Print it once, and the split joints, the snap-fit and printed nuts start from your printer's own number instead of a guess.

### DOWEL PINS
| Claim | Verdict | Source |
|---|---|---|
| Split and shape → Split; see-through plane | VERIFIED | messages.en.ts:5812 "Split & shape", :1330 "Split"; 05:109 |
| Cut in the middle by default | VERIFIED ("It starts in the middle") | 05:113 |
| Connectors → Dowels; white rings show the pins | VERIFIED | 05:125, messages.en.ts:6770/6772 |
| Picks how many fit; you set diameter; 5 mm start | VERIFIED (count 0 = automatic, at least two; diameter range 2-20 mm) | 05:125, 05:127, splitConnectors.ts:76, :108-109 |
| Holes in each half, pins print as a third part standing so they come out round | VERIFIED | 05:125 |
| Pins shorter than two holes together, so they never bottom out | VERIFIED: length = 2 × (depth − 0.3) at 0.2 clearance, so 0.6 mm short | splitConnectors.ts:297-299, 05:128 |
| "Split model" button | VERIFIED | messages.en.ts:6759 |
| "Dowels line the halves up perfectly" | Mild overstatement. They line up within the clearance (0.2 mm per side by default). Optional fix. | 05:132 |
| Thin part like a sign → "Filament as dowels"; 1.75 filament pieces | VERIFIED. Works on plates from 3 mm; the panel tells you how long to cut each piece; no pins are printed. | 05:130, messages.en.ts:6794 "Filament as dowels (1.75 mm)" |

Optional line 41:
> Dowels line the halves up nice and straight. Add a little glue, and it's done. (pause)

Missing fact worth adding (the panel tells you the cut length), line 43:
> Then you cut short pieces of one seventy-five filament and use those as the pins. The panel even tells you how long to cut them.

### DOVETAIL
| Claim | Verdict | Source |
|---|---|---|
| Tongue widens away from the cut, runs across one half, groove in the other | VERIFIED | 05:136 |
| Arrows show the slide direction | VERIFIED | 05:145 |
| Can't pull straight apart, only slide out | VERIFIED | 05:136 |
| Width 6, depth 4, angle 15° | VERIFIED (angle range 5-30°) | 05:138-140, splitConnectors.ts:79-81, :162-163 |
| Bigger angle → wider top, holds tighter | VERIFIED ("the firmer it holds") | 05:140 |
| Groove half on its cut face, tongue half cut face up, 15° lean, no supports | VERIFIED as the guide's general rule, but NEEDS FIX for the tray demo. Auto-turn is on by default and runs the tongues up a standing cut face "so they print without supports". The tray is cut upright, so it prints flat on its bottom as normal. | 05:142, 05:149, splitConnectors.ts:83 |

Replacement for lines 55-57 (same length):
> For printing, here's the nice part. On an upright cut like this, Layerling runs the tongue straight up the cut face. (pause)
> So both tray halves print flat on their bottoms, like normal. (pause)
> The tongue only leans out at fifteen degrees, so it prints without supports.

Framing note for the WHICH ONE section, line 154 ("hold with no glue at all? Dovetail"): this is accurate, but a dovetail only stops the halves pulling apart across the cut. They can still slide back out along the tongue. For the tray, the tongues run up the face, so the halves can lift apart vertically. A drop of glue or a snug clearance helps. Optional extra line after line 52:
> It can still slide back out the way it went in, so if that matters, add a drop of glue. (pause)

### LIP
| Claim | Verdict | Source |
|---|---|---|
| "A dovetail needs a solid face" | Mostly fine. Precisely, a tongue needs a wide enough cut face (tongue + 1.2 mm margins); a thin tube ring is too narrow. | 05:136 |
| Inner part of wall → ring on one half, recess in other; push together | VERIFIED | 05:134 |
| Inside stays smooth, outside keeps its shape | VERIFIED | 05:134 |
| Wall about 2 mm or a little less; panel warns before split | VERIFIED. Minimum = 0.8 lip + 0.8 outer wall + 0.2 clearance = 1.8 mm ("about 1.8 mm" in guide). | 05:134, splitConnectors.ts:92-106 |

Optional tighter line 68:
> The wall does need to be thick enough, about one point eight millimeters. If it's too thin, the panel tells you before you split.

### MAGNETS
| Claim | Verdict | Source |
|---|---|---|
| Pocket in each half, face to face | VERIFIED | 05:151 |
| Sizes 2 × 1 to 12 × 3 mm | VERIFIED (14 presets, plus custom size) | magnetPocket.ts:25-40, 05:151, 04:198 |
| Narrower glue well underneath; magnet sits on a ledge | VERIFIED (well on by default) | 04:196, magnetPocket.ts:46 |
| Magnet pocket tool for parts already split | VERIFIED. The guide pitches it for separate parts (figures, lids); split halves work the same. | 04:194-203 |
| Click a face; finds the touching part and gives it a matching pocket | VERIFIED. "Same pocket in the part that meets it" is on by default and searches up to 1 mm away. Pockets are cut only when you click "Make pocket". | 04:200-201, messages.en.ts:1976, :1986 |
| Snap pairs together and mark the outside face before gluing | VERIFIED (Layerling guide + common practice) | 04:203, 05:151 |

### HEAT-SET INSERTS
| Claim | Verdict | Source |
|---|---|---|
| Brass insert pressed in with a soldering iron | VERIFIED | 04:185; CNC Kitchen install tips https://cnckitchen.com/blog/tipps-amp-tricks-fr-gewindeeinstze-im-3d-druck-3awey |
| Screws go in and out repeatedly without wearing out the plastic | VERIFIED (the guide says "a thread that does not wear out"; this is widely documented) | 04:185; https://markforged.com/blog/heat-set-inserts ; https://qidi3d.com/blogs/guides/heat-set-inserts-3d-prints |
| Shape library → Holes and cut-outs → Thread insert | VERIFIED (label is "Holes & cut-outs"). You must select exactly one body first. | 04:185, messages.en.ts:3703, :1964; shapeLibrarySections.ts:33 |
| Choose size (M3), click to place | VERIFIED (M3 is default; M2-M8, short M3/M4/M5, 1/4-20) | 04:187, threadInsert.ts:32 |
| Green = enough wall beside and depth behind; red says what is short and by how much | VERIFIED | 04:188 |
| "Make hole" | VERIFIED (only works where the ring is green) | messages.en.ts:1939, 04:190 |
| Screw boss = post with insert hole, sized for common inserts | VERIFIED (default fastener Insert, M3: 4.0 mm hole for a 5.7 mm insert). It is under "Enclosure parts". | 09:380, screwBoss.ts:81-82, shapeLibrarySections.ts:35 |
| Printed holes come out small; print one post first and adjust | VERIFIED | 09:384; CNC Kitchen (holes "usually come out smaller than in CAD"); https://www.goodprints3d.com/blogs/3d/why-do-3d-printed-holes-come-out-too-small-and-how-do-you-fix-them |

Missing fact a viewer might want: the hole is a little deeper than the insert in the Screw boss ("a millimetre deeper ... so the plastic it pushes aside has room", 09:380). Optional.

### SCREW AND NUT
| Claim | Verdict | Source |
|---|---|---|
| Grab a Counterbore and make it a hole | NEEDS FIX: it is a hole already when it comes from the library | shapeCatalog.ts:349 `hole: true` |
| Screw size M3; shaft and head follow the standard | VERIFIED (ISO 273 medium clearance, DIN 974-1). M3 is already the default fit. | 09:360, 09:364, messages.en.ts:4293 |
| Six-sided Polygon as a hole; Nut pocket M3, a little room for printing | VERIFIED. ISO 4032 nut + 0.4 mm on width across flats and height. The "Nut pocket" field appears on a 6-sided polygon. | 09:364, nutPocketSizes.ts:33-46, messages.en.ts:4296 |
| Group with part; head sits flush; nut can't spin | VERIFIED (head sits at or below the surface) | 09:364 |

Replacement for line 104:
> Grab a Counterbore from the library. It already comes in as a hole. (pause)

### PRINTED THREADS
| Claim | Verdict | Source |
|---|---|---|
| Clearance widens the nut; Play along the axis thins the teeth | VERIFIED | 09:42, 09:46, 09:59; labels messages.en.ts:4268 "Clearance (XY)", :4275 "Play along the axis (Z)" |
| Guide suggests 0.2-0.3 clearance and 0.2 along the axis | VERIFIED | 09:73 |
| Print a short test pair first | VERIFIED (guide says "Print a test pair first") | 09:42 |
| Screw printed standing can snap along layers under load | VERIFIED | 09:83; https://grassrootsmotorsports.com/video/video-how-3d-print-strongest-bolt ; https://makersmakingchange.github.io/OpenAT_Design_Guide/Design_Elements_For_3D_Printed_Parts/Threads.html |
| "Split lengthwise and lay flat": cuts through the axis, halves lie flat | VERIFIED | messages.en.ts:7528, 09:83 |
| Layers run along the screw, a lot stronger | VERIFIED (guide: "many times stronger"). Lying-down prints are generally stronger in tension. | 09:83 |
| "Turn on centering pins" | NEEDS FIX: on by default; label "With centring pins" | ShapeInspector.tsx:6976, messages.en.ts:7532 |

Important missing fact: a new nut starts at 0.4 mm clearance and 0 play along the axis (or 2 × your fit test play). The suggested 0.2 + 0.2 must be typed in. Without saying this, viewers will see 0.4 and 0 on screen and get confused. Replacement for line 116:
> A new nut starts at point four clearance and no play along the axis. Layerling's guide suggests trying about point two to point three for clearance, plus point two along the axis. (pause)

Replacement for line 122:
> Centering pins are on already, so the halves line up exactly when you glue them. (pause)
> Below M6, switch to filament pins instead.

(Filament pins: 09:83, messages.en.ts:7535. Printed pins fit the thread only from M6, filament from M4. This keeps the word count and adds a useful limit; the demo uses M10, so printed pins are fine.)

### SNAP-FIT
| Claim | Verdict | Source |
|---|---|---|
| Hook and catch placed together where they meet | VERIFIED ("Hook and catch") | 09:388, messages.en.ts:4458 |
| Slope lets it slide in; face above holds | VERIFIED (labels "Entry angle", "Holding angle") | 09:388, messages.en.ts:4454-4455 |
| 90° holds for good; 45° can be pulled apart | VERIFIED | 09:388, messages.en.ts:4468 |
| Strain readout under Arm thickness | VERIFIED: it is the hint of the "Arm thickness" row | ShapeInspector.tsx:4050-4056 + 4084, messages.en.ts:4452, 09:390 |
| PLA breaks at ~2 %, PETG/ABS ~4 % | NEEDS FIX (framing). These are Layerling's safe limits: under 2 % the panel says "fine for PLA", between 2 and 4 % "fine for PETG or ABS", and over 4 % "it will break". Real PLA elongation at break is about 4-8 %. | snapFit.ts:53-54, messages.en.ts:4464-4466; https://www.fictiv.com/articles/how-to-design-snap-fit-components ; https://hackaday.com/2022/11/11/oh-snap-3d-printing-snapping-parts-without-breakage |
| Too high → longer or thinner arm, or smaller hook | Close. The app says "smaller undercut", meaning how far the hook reaches. Optional fix. | messages.en.ts:4466, 09:390 |
| Print arm lying flat; standing arm bends across layers | VERIFIED | 09:392 |

Replacement for line 133:
> For PLA, Layerling wants that under about two percent. PETG and ABS can safely go to about four. (pause)

Optional line 134:
> Too high? Make the arm longer or thinner, or make the hook reach in less. (pause)

### HIRTH JOINT
| Claim | Verdict | Source |
|---|---|---|
| Disc with a ring of teeth | VERIFIED | 09:105 |
| Flip a copy, locks at any tooth | VERIFIED, with a caveat. It must be turned 180° front to back (about X) and lifted onto the first; "turned about another axis it may not fit". | 09:105 |
| Turn to an angle and it clicks into place | Mostly fine (the guide itself says "a knob that clicks into place"). Strictly, it locks when the bolt is tight; to change the angle you loosen, turn, and tighten. | 09:105 |
| Teeth center the halves | VERIFIED | 09:105 |
| Bolt through the middle | VERIFIED (a 10 mm center hole by default, settable, 0 = none) | hirthGeometry.ts:37, 09:105 |
| More teeth = smaller steps | VERIFIED (6-90 teeth) | 09:105 |
| Fit test / Printer play | Not claimed in this section. Note that the Hirth has no clearance field that reads Printer play (only the motor-shaft bore clearance, which is deliberately excluded). | printerPlay.ts:148-150 |

Missing fact worth saying: the default is 24 teeth, so it steps every 15 degrees. Replacement for line 146:
> More teeth means smaller steps. The default twenty-four teeth gives you a click every fifteen degrees. (pause)

Optional line 142 (more exact):
> Flip a copy over front to back, and the two lock together at any tooth. (pause)

### WHICH ONE / OUTRO
These summarize the claims above; no new facts. See the dovetail glue note.

---

## Framing problems (not errors, but worth a look)
- Line 26: implies one fit test covers every joint (see MUST FIX 1).
- Line 41: "line the halves up perfectly" is a slight overstatement.
- Line 133: describes a design limit as a break point (see MUST FIX 3).
- Line 154: "hold with no glue at all" is true across the cut, but a dovetail can slide back out along the tongue.
- Line 140 vs. line 88: "my favorite" is used for the Hirth, and line 88 promises "the last one's my favorite". These match (Hirth is the last joint before the summary). OK.

## Important missing facts a viewer would expect
1. Thread defaults: 0.4 mm clearance and 0 axial play out of the box, so the 0.2 / 0.2 must be typed in (see replacement above).
2. Hirth default of 24 teeth = 15° steps.
3. Filament dowels: the panel tells you the cut length.
4. Which tools actually read the fit test (folded into the line 26 fix).
5. Pins in "Split lengthwise": printed pins only from M6; filament pins from M4.

## Demo checks (for the recorder, not the narration)
- Tray wall and floor thickness must fit the connectors (5 mm dowel ≈ 7.4 mm of face; dovetail 6 mm tongue needs a 3 mm+ plate and room for its wide top + 1.2 mm margins). A thin-walled tray may get none. Check that the white rings/outlines show before recording.
- Tube wall ≥ 1.8 mm for Lip.
- The centring-pins checkbox label is British-spelled "With centring pins"; on-screen callouts should match the UI.
- The library section label is "Holes & cut-outs"; the Screw boss is under "Enclosure parts" and the Hirth under "Mechanics & moving parts".
