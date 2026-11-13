# Spec: Lip Ornament (glossy fuchsia lips, white teeth, one-piece gold grill)

Status: v1, 2026-10-05. Workflow: BLENDER (3d-blender-modeler). Not Fusion. This is a spec only; no geometry has been made.
Supersedes the earlier lightswitch-cover spec (unrelated; recoverable from git history).

(Moved here 2026-10-24 from dot_pipeline/specs.md, which was overwritten by the rice-strainer critique. Content below is the v2 text as it stood, verbatim apart from this note. See the section 15 revision history.)

Inputs: `lip_ornament/concept/brief.md`, `second_opinion.md`, `concept-front-r2.png` (boss-approved front-view target; plain single-tooth gold grill), `concept-v7.png`, `concept-v8.png`, boss reference photo (large left photo is the target), boss grill close-up (the look he does NOT want).

## 0. Provenance legend and the honest headline

The only physical references are AI-generated renders and a photo of an AI render. There is no ruler photo or drawing of a real object. So almost nothing here can be VERIFIED yet.

- `VERIFIED`: manufacturer-published or physically measured. Only the P2S build volume qualifies right now.
- `ESTIMATED [boss]`: target number the boss stated. It is a requirement, not a measurement.
- `ESTIMATED [ref]`: scaled off the reference image (scale taken from 114.3 mm = outline width, about 0.108 mm per pixel on front-r2; the r1-derived numbers below were checked against r2 by eye, not re-measured, so the modeler should re-trace r2). Shape proportions only.
- `ESTIMATED [conv]`: printing convention or best guess.

Every clearance in section 5 is `ESTIMATED [conv]` until the coupon in section 11 is printed and measured with calipers. That is the single most important fit risk. See section 12 for the FIT-CRITICAL list.

## 1. Printer constraints (stated up front)

| Item | Value | Tag |
|---|---|---|
| Printer | Bambu Lab P2S | VERIFIED (user printer specs) |
| Build volume | 256 x 256 x 256 mm. Design limit per part: 250 mm any axis | VERIFIED |
| Largest part footprint | Shells about 114 x 92 mm. Fits flat with no rotation or splitting | ESTIMATED [boss] |
| Nozzle | 0.4 mm assumed. Boss to confirm | ESTIMATED [conv] |
| Min wall or boss under load | 2 x nozzle = 0.8 mm absolute floor | ESTIMATED [conv] |
| Min wall in this design | 2.0 mm anywhere on shells (see 3) | ESTIMATED [conv] |
| Min free-standing feature (tongue, grooves, flutes) | 1.2 mm wide, 0.6 mm raised or deep | ESTIMATED [conv] |
| Sharpest external radius | 3.0 mm (left tip). A true point prints as a blob | ESTIMATED [conv] |
| Material | PLA. Silk or metallic fuchsia, silk gold, white PLA (basic or silk) for teeth | ESTIMATED [boss] |

PLA caveat: softens above about 55 C and creeps under constant load. Fine for an indoor tree. Not for a sunny window or a hot car. PETG is the swap if that matters (it would need clearance re-tuning).

## 2. Envelope and coordinates

Design frame (viewer looking at the front of the ornament): u = right, v = up, w = toward the viewer. Mapping to Blender is the modeler's choice (suggest X = u, Z = v, Y = -w). The modeler must document the mapping in the .blend. Units: mm, scene unit scale 0.001, 1 Blender unit = 1 mm.

Left/right always means the viewer's left/right. Percent positions are of width W from the left, or height H from the top of the lips (cap excluded).

| Dimension | Value | Tag |
|---|---|---|
| Lip width W (outline bounding box in the as-photographed, tilted pose) | 114.3 mm (4.5 in) | ESTIMATED [boss] |
| Lip height H (cap excluded) | 91.4 mm (3.6 in) | ESTIMATED [boss] |
| Overall height with cap (top of the far peak or the loop, whichever is higher, to the lowest lip point) | about 114 mm (4.5 in); accept 113 to 115 mm (4.4 to 4.5 in) | ESTIMATED [boss] |
| Depth D (back apex to the front of the lower lip) | 48.3 mm (1.9 in). Acceptable range 38 to 51 mm | ESTIMATED [boss] |
| Seam plane position | 16.1 mm from the back apex (1/3 of D). Front shell depth 32.2 mm | ESTIMATED [boss] |

Note: second_opinion.md said 20 mm. The boss said about 1/3, so 16.1 mm governs.

Depth tapers with the outline: about 25 to 30 mm at the left tip, 48 mm at the right-centre mass. Side profile: lower lip furthest forward, upper lip 3 to 5 mm behind it, tooth fronts recessed 6 to 8 mm behind the lip fronts. All ESTIMATED [ref].

### 2.1 Front outline key points (mm, u from the left, v from the top)

Converted from the second_opinion.md percentages. These are ESTIMATED [ref] and drawn from an AI image, so treat them as proportions. The modeler should trace `concept-front-r2.png`, scaled so the outline width is 114.3 mm, and use these points as a sanity check.

- Left tip (0%, 55%): (0, 50.3). External tip radius 3.0 mm.
- Upper lip top contour: near peak (52%, 2%) = (59.4, 1.8). Notch (66%, 6%) = (75.4, 5.5). Far peak (78%, 0%) = (89.2, 0). It then rolls down the blunt right side through (100%, 35%) = (114.3, 32.0) to (97%, 60%) = (110.9, 54.8).
- Lower lip bottom: lowest point (68%, 100%) = (77.7, 91.4). Right side rises to (92%, 80%) = (105.2, 73.1).
- Outline long axis tilts about 12 deg up to the right. Teeth and grill counter-tilt about 6 deg down to the right (about 18 deg relative to the outline axis).
- Cupid's-bow notch and the gap between the central upper incisors at about 63 to 66% W (72 to 75 mm).

### 2.2 Mouth window (the through-opening in the front shell, wedge shape)

All ESTIMATED [ref]. Apex (3%, 55%) = (3.4, 50.3). Upper inner edge: (28.6, 45.7), (51.4, 30.2), (80.0, 27.4), (100.6, 33.8). Lower inner edge: (28.6, 54.8), (57.2, 62.2), (91.4, 67.6). Far end closes at about (102.9, 50.3). Maximum opening height about 40 mm near u = 80 mm.

The sneer: the upper-lip inner edge sits about 10 to 12% of H higher on the right than a symmetric mouth would. Lips are very full, smooth and glossy, with no facets and no sculpted wrinkles. Lower lip is heavier (30 to 33% of H thick, upper 25 to 28%).

## 3. Part list, files, colours

All deliverables live in `H:\ClaudeStuff\3d-print-team\outputs\lip_ornament\` (git-relative `outputs/lip_ornament/`), with no stl/blender/preview subfolders. Everything is flat in that one folder. Concept images stay where they are in `lip_ornament/concept/`.

| # | Part | Colour | STL file |
|---|---|---|---|
| 1 | Front lip shell | Fuchsia silk | `outputs/lip_ornament/01_front_shell.stl` |
| 2 | Back shell (rounded dome) | Fuchsia silk | `outputs/lip_ornament/02_back_shell.stl` |
| 3 | Upper teeth insert (6 teeth) | White | `outputs/lip_ornament/03_upper_teeth.stl` |
| 4 | Lower teeth plus gold grill, ONE piece (2 small white teeth at the left end, 6 gold teeth) | White and gold (see 4.3) | `outputs/lip_ornament/04_lower_teeth_grill.stl` |
| 5 | Cap with printed loop (the only cap) | Gold silk | `outputs/lip_ornament/05_cap_printed_loop.stl` |

The screw-eye cap variant (formerly 5b) is DEFERRED by the boss. Do not model it (see 8.3).

Also deliver:

- `outputs/lip_ornament/lip_ornament.blend`: assembled-frame master, named collections per part, a parameters text block, and an `ASSEMBLED` and an `EXPLODED` collection.
- `outputs/lip_ornament/04a_lower_teeth_white_body.stl` and `04b_lower_grill_gold_body.stl`: the same part split into its two colour bodies (they sum to part 4 exactly). Used for slicer colour assignment.
- `outputs/lip_ornament/assembled.png` and `outputs/lip_ornament/exploded.png` (render from the front-left 3/4 and a straight front; the exploded view separates parts along the front-to-back axis).
- `outputs/lip_ornament/build_report.md`: the measured values from the acceptance tests (section 10). The modeler writes it, not the Architect.
- STLs: export in PRINT orientation (section 6), Z up, origin at bed-contact centre, binary STL, mm. The `.blend` keeps the assembled frame.

Weight budget (all ESTIMATED [conv]): shells at 2.0 to 2.4 mm walls plus flange and bosses about 50 to 60 g; both inserts about 15 to 20 g with 10 to 15% infill; cap about 5 g (larger cap). Total about 70 to 85 g. This is above the 45 to 55 g in second_opinion.md because that figure covered the bare shells at 2 mm and excluded the inserts, flange and bosses. The modeler must report real volumes (mm3 x 1.24 g/cm3 for PLA) so we get an honest number.

## 4. Per-part design

### 4.1 Front lip shell (part 1)

- Open-backed hollow shell. Wall 2.4 mm nominal, floor 2.0 mm (ESTIMATED [boss] range 2 to 2.4). Slicer will use 5 or 6 perimeters at 0.42 mm.
- The front shell's exterior never exceeds the seam outline when seen along w. No undercut anywhere on the exterior. This is a hard rule: it gives the "widest outline at the seam", and lets the shell print seam-down with no exterior supports.
- Near the seam the outer wall is within +/-10 deg of the seam-plane normal for the first 4 mm, then rolls inward.
- Left tip radius 3.0 mm. The tip region (outline radius under 6 mm) may be filled solid.
- Seam flange (see section 7): inward thickening of the wall to 5.0 mm over the last 5.0 mm of depth (v2: was 4.0 and 4.0).
- Mouth window: through-opening per 2.2. Window wall flares OUTWARD toward the front (no more than 35 deg of lean back over the pocket on the upper lip roll; no visible-face surface may be steeper than 35 deg overhang from vertical). The pocket walls are at least 45 deg from the seam plane everywhere except the roll-over, so the visible mouth needs no supports.
- Insert ledge: a band at least 4.0 mm wide and 2.4 mm thick running around the window on the inside (rear) of the shell. The insert flange presses against its rear face. Position it so the tooth front faces end up 6 to 8 mm behind the lip fronts (ESTIMATED [ref]).
- Ledge pegs (2 per insert, 4 total): each is 3.0 mm dia x 3.0 mm long, standing on the ledge's rear face and pointing toward the back. 0.4 mm lead-in chamfer. The two upper-insert pegs and the two lower-insert pegs are at different spacing so a swap is impossible.
- Mouth frame: all insert features are modelled in a local frame rotated 6 deg clockwise from the as-photographed pose. Create an Empty named `MOUTH_FRAME` and parent the pockets, ledge, pegs and inserts to it. Do not build them on world axes, or the teeth sit level and the snarl is lost.
- Cap socket: see 8.

### 4.2 Back shell (part 2)

- Hollow smooth rounded pillow dome. The outline is the same tilted, asymmetric outline as the seam. Not an ellipse, not faceted. It does not need to sit flat.
- Dome rise 16.1 mm from the seam plane. Apex offset toward the fuller upper-right mass, at about (62%, 45%) (ESTIMATED [ref]).
- Tangent within +/-10 deg of the seam normal for at least the first 4 mm (this straight band must be kept; see section 7 for why), then smooth. Wall 2.1 mm nominal, floor 2.0 mm.
- Seam flange per section 7 (groove side). Pegs' sockets live in the flange bosses.
- Interior: no ribs required. Optional 2 to 3 "retainer posts" that stop 0.3 mm short of the inserts' rear faces when assembled, so the shell can't let an insert walk out if the glue lets go. Modeler's call. Report which.

### 4.3 Teeth and grill inserts (parts 3 and 4)

Shared:

- Each insert = visible teeth plus a rear flange 4.0 mm thick. The flange outline is the window outline offset 4.0 mm outward (ESTIMATED [conv]) so it lands on the ledge.
- Insert-to-window clearance (teeth passing through the window): 0.25 mm per side (ESTIMATED [conv], FIT-CRITICAL).
- Each flange has 2 blind sockets, 3.10 mm dia x 3.6 mm deep, opening on the flange face that touches the ledge (the same face the teeth stand on). Socket is 3.0 mm peg + 0.10 mm diametral clearance, a firm press-fit (ESTIMATED [conv], FIT-CRITICAL). Add a 0.3 mm lead-in chamfer.
- Teeth are smooth, rounded, glossy shapes. No sculpted detail beyond tooth separations.

Upper teeth (part 3), all ESTIMATED [ref]:

- Exactly 6 white teeth on a curved arch. The two central incisors are the biggest, sit right of centre, and are separated at about 63 to 66% W (72 to 75 mm).
- Widths left to right: about 9, 11, 17.5, 17.5, 11, 7 mm (total about 73 mm, spanning u of about 28 to 100 mm). Central incisor visible height about 13 to 15 mm. The left teeth are small and recede into the mouth. The far-right teeth narrow as they wrap around.
- Tooth tips follow the 6 deg downward-right slope (in the mouth frame).
- Tooth top edges slide up under the upper lip roll. The inserts' footprint is larger than the visible window on purpose. This is why they load from behind.
- Separation between neighbouring teeth: V or U groove, 0.8 mm wide at the surface, at least 1.0 mm deep. The teeth stay joined by the solid body. Same rule for all separations in parts 3 and 4.

Lower teeth plus gold grill, ONE piece (part 4), ESTIMATED [ref]:

- 8 lower teeth in one continuous insert: 2 small white teeth at the left end (about 3.5 mm wide each, left edge near u = 22 mm) plus 6 gold teeth. Gold span about u = 29 to 97 mm (about 68 mm). The grill sits tight up against the upper teeth, with a thin dark gap.
- Gold tooth widths left to right: about 14, 13, 13.5, 11.5, 8, 7.5 mm. The left tooth is the largest and they shrink to the right. Gold tooth height about 13 mm.
- **CHANGE FROM CONCEPT (boss decision):** each gold tooth is ONE smooth domed tooth. NO horizontal line, groove, crease or step splitting a gold tooth into top and bottom cells. Only vertical separations between neighbouring teeth. 6 gold teeth, not 12 cells. This overrides brief.md and second_opinion.md section 3 and 4 (6 x 2 cells), and concept-v7/v8 (which still show split cells and must NOT be copied for this feature). concept-front-r2.png already shows 6 single smooth gold teeth and is the target for this feature; its gold teeth look more uniform in width (about 10 to 14 mm) than the widths below, so re-trace the widths from r2 (ESTIMATED [ref]). The boss's grill close-up is the explicit "do not want" image.
- Vertical separations: 0.8 mm wide, at least 1.0 mm deep (so they show with a 0.4 mm nozzle, ESTIMATED [conv]). Domed fronts, with at least 2.0 mm of solid material behind the deepest dome point.
- Colour split: a clean vertical plane between the second white tooth and the first gold tooth, down the separation groove. Export `04a` (white) and `04b` (gold) bodies for slicer colour assignment, plus the unified `04` file. If the boss has no AMS, the fallback is to print the whole insert gold and paint the two small teeth white (ask, section 13).
- Dark mouth: the mouth interior should read dark. Not a modelled part. Finishing step (boss APPROVED): matte black paint pen on the inside walls of the front shell around the window before closing the shells (see risk R6). No sixth part.

## 5. Fit tolerances for P2S PLA (every value ESTIMATED [conv] until coupon-verified)

The numbers below are CAD clearances on the nominal sizes. Printed holes come out slightly small and pegs slightly large, which is why the numbers are as they are. All pegs, sockets and the groove print with their axis along Z, which gives the best accuracy.

| Feature | Peg or tongue | Socket or groove | Clearance | Fit intent |
|---|---|---|---|---|
| Shell alignment pegs (5), on the front flange | 3.0 mm dia x 3.0 mm tall | 3.30 mm dia x 3.6 mm deep, on the back flange | 0.30 mm diametral (0.15 per side) | Slip fit, glued. The tongue does the precise aligning |
| Tongue and groove | 1.6 mm wide x 3.0 mm tall | 1.9 mm wide x 3.3 mm deep | 0.15 mm per side; 0.3 mm deeper than the tongue | Slip fit with a glue gap |
| Insert pegs (4 total) | 3.0 mm dia x 3.0 mm tall (ledge) | 3.10 mm dia x 3.6 mm deep (insert flange) | 0.10 mm diametral (0.05 per side) | Firm press-fit plus a drop of glue |
| Insert through window | tooth outline | window outline | 0.25 mm per side | Free drop-in from behind |
| Cap peg in socket | Diamond (square rotated 45 deg), 6.0 mm across flats, 12.0 mm long, corners truncated 1.0 mm | Same shape, 6.3 mm across flats, 13.0 mm deep | 0.15 mm per side | Slip fit, epoxy |

Notes:

- First-layer elephant foot widens the tongue tip and narrows the groove mouth. Put a 0.3 mm x 45 deg chamfer on the tongue tip and on the groove mouth, and ask the slicer for elephant-foot compensation.
- PLA, and silk PLA especially, is brittle. Peg and socket edges get lead-in chamfers so nothing is forced.
- Tongue sits on the front shell, groove on the back shell. Tongue and groove stop 6 mm short of the left tip radius, where a peg sits instead (see 7).

## 6. Print orientation, supports, overhangs

Principle: shells print seam-face down. The seam flange, tongue and pegs are the first thing on the bed. Layers then run parallel to the front face, so on the steep lip sides they read as horizontal silk bands. On gentle slopes they stair-step, so use fine layers (section 13).

| Part | Bed-facing face | Axis/notes | Supports |
|---|---|---|---|
| 1 Front shell | Seam face (tongue, 5 pegs and cap V-trench on the bed). Lips face up | Screw/peg axes all along Z. The upper lip is the highest point | Slicer supports INSIDE the hollow only (touching interior surfaces, not exterior): under the insert ledge and ledge pegs, under the cavity roof where the lower lip's front is near horizontal, and under the cap boss. Interior is reachable through the open seam side after removal from the bed. No supports on any visible exterior face. |
| 2 Back shell | Seam face (groove and sockets open to the bed). Dome up | Dome is 16 mm tall. Near its apex the roof is close to horizontal | Same: interior supports only (the open face is on the bed side, accessible once the part is off the plate). Exterior of dome gets no support marks. |
| 3 Upper teeth | Flange rear face on the bed. Teeth fronts face up | Sockets open upward, so they print as clean vertical holes | None expected. The tooth-top overhang where it tucks under the lip is part of the insert's hidden rear. Check in slicer preview. |
| 4 Lower teeth plus grill | Same as part 3 | Domed gold fronts face up for top-surface quality. Colour split is by region | None expected. |
| 5 Cap (printed loop) | On its side with the loop ring flat on the bed | The ring layers then lie in the ring plane, so tension is carried along perimeters and not across layers. Truncated diamond peg lies flat on a 1.0 mm flat | Small supports only under the crown's lower flutes and the peg if the slicer flags them |

Overhang rules to design to:

- **Upper-lip overhang:** the upper lip roll may lean over the teeth pocket by no more than 35 deg from vertical, and only on the pocket side. Beyond that the roll underside is a visible supported face and will mark. If the sneer needs more, report back to the Architect and we will accept a small tree support there, and add sanding or clear coat in the finish notes.
- **Dome:** the dome roof is supported internally, never externally. The dome tangent at the seam is near-perpendicular to the plane so there is no exterior overhang at the base.
- **Exterior ceiling rule:** after export, no exterior face of the shells may exceed 45 deg overhang in the print pose. The only allowed exceptions are the interior faces listed in the table above.

Colour or finish: silk filaments want slower speeds. The boss's slicer profile governs.

## 7. Seam and joint design

- One flat split plane, parallel to the back, placed at the maximum outline, 16.1 mm from the back apex. The seam traces the whole tilted outline. No horizontal split through the mouth. No split through a lip roll.
- Seam flange (v2): the wall thickens inward to 5.0 mm over the last 5.0 mm of depth, on both halves, around the whole outline (ESTIMATED [conv]).
- Tongue (front shell): 1.6 mm wide x 3.0 mm tall, centred 2.5 mm from the outer surface. Groove (back shell): 1.9 mm wide x 3.3 mm deep, same centreline. Land beside the groove at the seam: 1.55 mm outer, 1.55 mm inner. Material behind the groove floor: 1.7 mm.
- **Back shell is nearly all dome (boss note), so the straight band at the seam is short. Check done:** the groove only reaches 3.3 mm deep, so it needs a straight band (outer tangent within +/-10 deg of the seam normal, as in 4.2) of at least 4 mm. In that band the outer surface drifts inward at most 4 x tan(10 deg) = 0.7 mm (0.58 mm at 3.3 mm depth). Original numbers failed this margin: the outer land was 1.05 mm, leaving about 0.47 mm at the groove floor, below the 0.8 mm floor. With the groove moved inward to a 2.5 mm centreline and a 5.0 mm flange, the worst-case outer land is 1.55 - 0.58 = 0.97 mm, which passes. So the joint still fits if the band is at least 4 mm. If the modeled dome cannot hold 4 mm, use this fallback instead: tongue 2.0 mm tall, groove 2.3 mm deep, all 5 pegs 2.0 mm tall (sockets 2.6 mm deep), band of at least 3 mm, and report the change. Never move the groove outward to fit the band; thin the dome tangent instead.
- The interior flange thickening is on the inside of the dome, so it does not need the straight band. At the left tip, where the outline radius is below 6 mm, tongue and groove stop 6 mm short and the flange is solid, with a peg there.
- The flange land faces butt flat and flush, parallel. Put a 0.3 mm x 45 deg chamfer on both outer seam edges so a slight mismatch reads as a deliberate groove line, not a step.
- 5 alignment pegs on the front flange, each in an inward flange boss (about 8 mm dia, wall at least 2.4 mm around the peg, tied into the shell wall), and 5 matching sockets in the back flange. Peg tip height equals tongue tip height (3.0 mm), so the part sits on the tongue and pegs together and prints flat. Uneven spacing, none closer than 25 mm to its neighbour, none within 3 mm of the cap boss. Indicative positions (ESTIMATED, modeler finalises and records them): near the left tip (about 12% W), upper edge at about 38% and 75% W, right side at about 92% W, lower edge at about 55% W.
- Glue: CA gel or 2-part epoxy on both flange lands and in the groove. Glue is required. Do not rely on press-fit alone.
- The asymmetric outline already allows only one orientation. The uneven pegs are a second guard.

## 8. Hanging

### 8.1 Load

Loop must carry about 45 to 80 g (ESTIMATED [boss]). Design to at least 5x with margin for bounce: 400 g static, no creep over 24 h. This is a requirement for the physical test (section 11). It cannot be proven in Blender.

### 8.2 Cap and printed loop (part 5)

- Gold fluted crown with a printed loop, a separate part, sized as pictured in concept-front-r2.png (boss decision: the BIGGER cap). Skirt OD 22.0 mm, crown height 14.5 mm, loop ring rising about 10.5 mm above the crown (total 25.0 mm from seat plane to loop top). ESTIMATED [ref] (boss-approved size; the picture reads about 22 wide x 24 tall).
- Resulting overall height: 91.4 mm lips, minus 1.8 mm because the left peak sits below the far peak, plus 25.0 mm, minus the 1.0 mm seat sink, is about 113.6 mm (4.47 in). Accept 113 to 115 mm. If the modeler's traced outline moves this, adjust the crown height, not the skirt width, and report it.
- Loop (resized for the larger cap): ring OD 13.0 mm, ID 7.0 mm (fits a hook or ribbon), cross-section 3.0 mm x 3.0 mm round or slightly oval (ESTIMATED [conv]). Print it lying flat (see 6) so the ring is as strong as a perimeter loop. Fillet all ring-to-crown junctions at least 2.0 mm. The loop plane is parallel to the front face. A bigger ring bends more under load, but 3 mm x 3 mm still carries well over 400 g in tension along the perimeters.
- Fluting: at least 8 flutes, each at least 1.2 mm wide and 0.8 mm deep, or they will not print.
- Seat: the crown's flat underside sits in a flat spot-face about 1.0 mm deep on the lip ridge, perpendicular to the cap axis, so the skirt has no gap. The spot-face gets filleted in.

### 8.3 Metal screw-eye variant: DEFERRED

Deferred by the boss. Do not model or export it. If it is revived later, it stays blocked until the boss supplies a ruler or caliper photo of the real screw eye (thread diameter, thread length, eye OD); no "standard" screw size may be assumed.

### 8.4 Cap socket (part 5)

- The cap sits on the left peak of the upper lip at about 54% W (ESTIMATED [boss]), at the topmost ridge, as the near-side peak. Allowed range 46 to 60% W if the balance calculation requires it.
- **Seam consequence:** because the seam follows the widest outline, the top ridge at the cap is at the seam plane. So the cap socket straddles the seam: each shell carries half of a V-trench (a diamond peg is half in each). Each half has a solid cap boss (about 14 mm square cross-section, 14 mm long, wall at least 2.4 mm) tied into the shell wall and the flange. Trench flanks are 45 deg, so they print without support. The trench axis runs inward from the ridge along the cap axis.
- Peg and socket dimensions: section 5. The cap peg is a truncated diamond, so the cap can only be seated in one or two orientations.
- If the modeler finds the ridge is NOT on the seam plane in practice, report it. We will revise to a socket wholly in one shell.

### 8.5 Balance, hang angle and loop placement

The asymmetric mass rotates to wherever its centre of gravity (CoG) falls under the loop. Nothing guarantees the photo pose. So the loop position comes from a calculation, not from the 54% figure alone.

Procedure (modeler, in Blender):

1. Assemble all parts in the assembled frame, with the cap and flange/boss volumes. Treat each part as PLA at 1.24 g/cm3 and ignore glue. Compute the volume-weighted CoG (u, v, w) from the real shell volumes (not surface area).
2. Place the cap seat at the ridge position (46 to 60% W) so that the cap axis, extended, passes within 2 mm of the CoG. The cap axis is the pull line.
3. Report: cap axis lean c from the design-frame vertical (clockwise positive); the resulting hung tilt of the outline; the forward pitch (see below).

Expected hang (all ESTIMATED [conv]; a rough guess from the shell shapes, not a calculation):

- The outline is modeled 12 deg up to the right. Hung tilt = 12 deg + c. Target hung tilt 12 deg +/- 3 deg (so c within +/-3 deg).
- Rule of thumb: the pull-line drop from the loop's hang point to the CoG is about 65 mm with the bigger cap (was 55 mm), so each 1 mm of horizontal offset between the cap seat and the CoG is about 0.9 deg of rotation. A CoG to the right of the cap swings the right side down, reducing the tilt.
- The first-guess CoG is at about 54 to 58% W, so the cap at 54% should land in range. This is unproven.
- **Forward pitch:** the thick front shell and the inserts put the CoG about 8 to 12 mm in front of the seam plane, where the loop is. So the ornament will nod: the face points about 8 to 12 deg downward toward the floor when hung. Walls cannot fix this: pulling it to under 5 deg would need about 20 g more mass in the back shell. Accept it (many ornaments nod). The modeler reports the computed pitch. If it comes out above 12 deg, send it back to the Architect.
- If CoG offset exceeds the limits and moving the cap along the ridge cannot fix it, options in order: thicken the lighter side's wall locally, then add a small internal counterweight pocket (the boss's call, e.g. a steel washer). A 5 g weight 40 mm from the CoG shifts it about 2.5 to 3 mm.

## 9. Edge cases

1. **Seam gap, step or warp.** Large PLA rims warp and can leave a gap or an uneven step all around the tilted outline. Mitigations: 5.0 mm flange, tongue and groove, chamfered seam edges, 5 pegs, glue on all lands, clamp while curing. Test: dry-fit before glue, feeler-gauge the seam; a gap over 0.3 mm anywhere means reprint the warped half (brim or enclosed chamber helps).
2. **Ornament too heavy for the branch or loop.** At 70 to 85 g the ornament droops thin branches, and the loop sees bounce loads. Mitigations: printed ring flat-printed at 3 x 3 mm, 400 g static test, and a note to hang on a strong branch or hook. The metal screw-eye option is deferred.
3. **Press-fit teeth loosen or crack.** PLA creeps and silk PLA is brittle, so a snug insert can loosen over weeks or split on insertion. Mitigations: 0.10 mm diametral clearance with a lead-in chamfer, a drop of glue, optional back-shell retainer posts, and the insert flange is clamped between ledge and posts. Test fit once before gluing.
4. Minor: left tip prints blunt (3.0 mm radius is the floor, so it will still read as sharp in silk PLA); the 6 deg counter-tilt gets lost if features are built on world axes (hence `MOUTH_FRAME`); stair-stepping on gentle lip slopes (fine layers).

## 10. Acceptance tests (for the Tester)

Methods use Blender (3D-Print Toolbox if installed, otherwise bmesh or BVHTree scripts). Report all numbers in `outputs/lip_ornament/build_report.md`.

**T1. Manifold (every STL, all 6 plus the two colour bodies).** Zero non-manifold edges, zero loose vertices or faces, zero zero-area faces, no self-intersection, consistent outward normals, positive volume. Each body is a single connected shell (except 04a plus 04b, which touch along the colour plane). Pass: all counts zero.

**T2. Wall thickness.** Run the thickness check or inward ray-cast from every face on shells and the cap.

| Region | Min | Nominal |
|---|---|---|
| Front shell wall | 2.0 mm | 2.4 mm |
| Back shell wall | 2.0 mm | 2.1 mm |
| Cap boss around the V-trench | 2.4 mm | 2.4 mm |
| Insert flange | 4.0 mm | 4.0 mm |
| Gold teeth behind deepest dome point | 2.0 mm | 2.0 mm |
| Cap crown and loop | 1.2 mm crown; 3.0 mm loop cross-section | n/a |

Allowed exceptions (listed explicitly, anything else fails): tongue (1.6 mm wide by design), tooth separation grooves (0.8 mm wide by design), chamfers. Absolute floor for any wall or boss anywhere: 0.8 mm. List every region under nominal; fail if below the table minimum.

**T3. Assembly fit by overlay.** Import all parts into the assembled frame (the `ASSEMBLED` collection). Measure clearances using nearest-surface distance between sample points on mating faces.

- Parts must not intersect except where listed. Boolean intersection volume between each pair = 0 (use the MANIFOLD solver for booleans).
- Seam lands: coplanar, gap 0.00 (+/-0.02) mm. Tongue-to-groove side clearance 0.15 mm per side (0.12 to 0.18). Tongue tip to groove floor 0.3 mm.
- Shell pegs to sockets 0.15 mm per side (0.12 to 0.18); insert pegs to sockets 0.05 mm per side (0.03 to 0.07); cap peg to socket 0.15 mm per side (0.12 to 0.18).
- Insert through window: 0.25 mm per side (0.20 to 0.30) everywhere around the visible teeth. The flange sits on the ledge with 0 mm gap.
- Rotation-keying: confirm each part's pegs only fit one way (try flipping and rotating 180 deg; at least one peg collides).
- Envelope: W 114.3 mm, H 91.4 mm, D 48.3 mm, overall height with cap 113 to 115 mm (4.4 to 4.5 in; nominal about 113.6 mm), with W, H and D each within +/-1.0 mm. Seam at 16.1 mm +/-0.5 mm.
- No-undercut check: the front shell's projection along w must lie inside the seam outline (zero overshoot). Print-orientation overhang check per section 6.
- Silhouette overlay: front render against `concept-front-r2.png` scaled to the same width. Key points of 2.1 within 5 mm (about 5% W). Left tip low and sharp, right blunt and tall, tilt about 12 deg, teeth counter-tilt about 6 deg.
- Build volume: each STL bounding box 250 mm or less on every axis.

**T4. Grill: one smooth tooth each.** (Boss's main change.)

- Exactly 6 gold teeth, 6 upper teeth, and 2 small white lower teeth.
- No horizontal split: sample the front surface profile of each gold tooth along a vertical line through its centre. It must be convex and monotonic, with no dip, groove or step over 0.05 mm. A front render of the grill must show only vertical separations, and must differ visibly from the boss's close-up.
- Vertical separations are 0.8 mm wide (+/-0.1) and at least 1.0 mm deep.

**T5. Balance and mass.** The report states: volumes, mass (PLA 1.24 g/cm3), CoG, cap-axis-to-CoG distance (pass 2 mm or less), cap axis lean c (pass within +/-3 deg), predicted hung tilt (pass 9 to 15 deg), and forward pitch (report; send back if above 12 deg). Total mass is expected to be about 70 to 85 g. If above 90 g, report.

**T6. Print-pose check.** Each STL opens in print pose with its stated face on the bed; shells have the tongue and pegs as the only lowest contact (flat within 0.05 mm).

**Physical (after printing, not Blender):** coupon results (section 11), dry-fit seam gap under 0.3 mm, insert fit, and a 400 g static hang for 24 h.

## 11. Pre-build coupon (turns ESTIMATED into VERIFIED)

Before any full print, print one small coupon plate (about 20 minutes): peg and socket pairs at 0.00, 0.10, 0.20, 0.30 mm diametral clearance; a 3 mm tall tongue with grooves at 0.10, 0.15, 0.20, 0.25 mm per side; and a diamond peg and socket at 0.10, 0.15, 0.20 mm per side. The boss prints it on the P2S with the actual silk PLA and measures with calipers. The result replaces the section 5 values and the tags change to VERIFIED. The modeler should expose all clearances as named parameters in the `.blend` so a change is one edit. Do not skip this: it is cheap and every full shell takes hours.

## 12. FIT-CRITICAL ESTIMATED values (flagged for the boss)

1. All clearances in section 5 (peg and socket 0.10 and 0.30 mm, tongue and groove 0.15 mm per side, window 0.25 mm per side, cap peg 0.15 mm per side). Not verified on your printer and filament.
2. Cap seat, cap socket and the 22 mm x 25 mm cap size: all are printed parts with no real physical reference, so they are ESTIMATED until the coupon and a first cap are printed. With the screw eye deferred there is no purchased mating part, so this is lower risk than before.
3. Cap axis position and the claim that the seam lies on the top ridge, which puts the socket across the seam.
4. Tooth, grill and mouth-window dimensions, scaled from an AI image, not a physical object.
5. Hang tilt, forward pitch and mass: guesses until the modeler computes them.
6. Depth and seam position: boss gave about 1.9 in and about 1/3, hence 16.1 mm. Second opinion said 20 mm.
7. Wall thickness against real slicer loops (5 or 6 perimeters).

## 13. Questions back to the requester

1. **Slicer settings (required question):** what layer height and infill should be used? Proposal if you have no preference: shells 0.12 mm layers (or Bambu adaptive layer height 0.08 to 0.16 mm), 5 to 6 perimeters, 10% gyroid infill if the slicer fills anything. Inserts 0.12 mm, 3 perimeters, 15% gyroid. Cap 0.12 mm, 100% infill. Support: normal or tree, "touching build plate and on interior only". Elephant-foot compensation 0.15 mm or per your profile. Is the nozzle 0.4 mm?
2. Does your P2S have an AMS, so part 4 can print white and gold in one run? If not, we print it gold and paint the 2 small teeth white.
3. (RESOLVED v2) Cap: the bigger cap as pictured, 22 x 25 mm, overall about 113.6 mm.
4. (RESOLVED v2) Screw eye: deferred. Printed-loop cap only.
5. Forward nod: the ornament will hang with the face tipped down about 8 to 12 deg. Acceptable?
6. (RESOLVED v2) Dark mouth: black paint pen approved, no sixth part.
7. Can you print the coupon (section 11) first and send the caliper readings?

## 14. Risks (named)

- R1 Press-fit and shell clearances are guesses (section 12 item 1). Mitigated by the coupon.
- R2 Reference is AI-generated. Shapes are proportion only. The modeler may revise outline details to look right; dimensions in the envelope table govern.
- R3 Cap socket across the seam may not survive real geometry (item 3 above).
- R4 Weight 70 to 85 g (above the second opinion's 45 to 55 g). Loop rated 400 g.
- R5 Interior supports in the front shell are heavy (tall hollow) and slow. Fallback: allow a solid-with-sparse-infill front shell; report the weight.
- R6 Dark mouth relies on a finishing step (black paint pen, approved). Without it, the gaps around the teeth show fuchsia interior.
- R7 Upper-lip overhang over 35 deg forces visible support marks.
- R8 Silk PLA looks glossy but brittle, and stair-steps on shallow slopes. Fine layers and a clear coat help.
- R9 Concept images v7 and v8 still show the 12-cell split grill. Do not copy it.

## 15. Revision history

- v2, 2026-10-05 (boss decisions via coordinator): bigger cap as pictured (22 mm skirt, 25 mm tall, loop ring OD 13 / ID 7 / 3 mm section), overall height now 113 to 115 mm and T3 updated; front-view target and T3 silhouette check now concept-front-r2.png; screw-eye variant deferred (5b removed, single cap part 05); black paint pen approved; all deliverables now flat in `outputs/lip_ornament/`; seam flange enlarged 4.0 to 5.0 mm and groove centreline moved 2.0 to 2.5 mm from the outer surface because the original numbers left only about 0.47 mm of outer land in the short straight band of the dome (fallback given).
- v1, 2026-10-05: first spec for Lip Ornament (Blender). Incorporated boss decisions: 6 + 6 teeth, ONE smooth tooth per gold tooth (no horizontal split), seam at 1/3 depth, 4.5 in W, 3.6 in lips, 4.2 in overall, 1.9 in deep. Overrode second_opinion.md on the 6 x 2 grill cells and on the 20 mm seam depth. Replaced the earlier lightswitch-cover spec (unrelated).
