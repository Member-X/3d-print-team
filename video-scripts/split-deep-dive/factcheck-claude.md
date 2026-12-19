# Fact-check: split-deep-dive.md (Claude)

Checked 2026-12-19 against Layerling origin/main a1f458818 (2026-12-19 12:59 +0100), read with `git show origin/main:<path>`.
Sources used:
- DOC = docs/guide/en/05-solids-and-holes.md, "## Splitting" (lines 111-183)
- SHAPES = docs/guide/en/03-shapes.md, "## Painting in several colours" (lines 269-274)
- MSG = apps/web/src/lib/messages.en.ts
- PANEL = apps/web/src/components/workplane/SplitPanel.tsx
- FIT = apps/web/src/lib/splitFit.ts; CONN = apps/web/src/lib/splitConnectors.ts; COLOR = apps/web/src/lib/colorSplit.ts
- TOOLBAR = apps/web/src/components/workplane/SecondaryToolbar.tsx

Script line numbers refer to split-deep-dive.md.

## Summary

- 4 NEEDS FIX that a viewer would act on wrongly:
  1. Fit printer turns the part 90° on a **rectangular** plate, never on a square one (line 75). On the P2S 256 x 256 plate it never turns.
  2. By colour's button reads **Split by colour**, not "Split model" (line 98).
  3. "Lay every cut piece on its cut face" (line 105) is wrong for this video's own flat parts. The sign and the "2" would end up standing on a 12 mm or 30 mm edge, and Teeth are made to print lying flat.
  4. "Multi-color prints on a single nozzle" (line 113) is misleading. AMS-style multi-color printers also have one nozzle. The point is one spool.
- 4 smaller wording fixes: line 83 ("second job" after Fit printer was already shown), line 89 (Replace method), line 98 (where the pockets are and how many pieces come out), line 62 ("plate" is ambiguous).
- Everything else checks out, including all on-screen labels.

## Claim by claim

| # | Script line | Claim | Grade | Source |
|---|---|---|---|---|
| 1 | 27 | Split is in the toolbar under "Split & shape" | VERIFIED | TOOLBAR:207 section "splitShape" = MSG:6506 "Split & shape"; TOOLBAR:1269 `{ id: "split", section: "shape" ... }`; MSG:1413 "Split" |
| 2 | 27 | Select one or more parts; see-through plane previews the cut; white line marks it on the part | VERIFIED | DOC:113 |
| 3 | 28 | Nothing changes until "Split model" | VERIFIED | DOC:113 "nothing changes until you apply it"; MSG:7526 "Split model" |
| 4 | 29 | Mode row at the top with Split in two, Stretch, Fit printer, By colour | VERIFIED | PANEL:66-71 (that order), PANEL:467-483 (first control after the target summary); MSG:7616-7623 |
| 5 | 30 | Teeth is a new connector | VERIFIED | added in commit b8aa3a792, 2026-12-17 ("Split: interlocking teeth connector", Discussion #2800) |
| 6 | 36 | X = left/right, Y = front/back, Z = level top/bottom | VERIFIED | DOC:115; label "Plane orientation" MSG:7496 |
| 7 | 37 | Plane starts in the middle; slider, typed value, drag the arrow, arrow keys | VERIFIED | DOC:117, DOC:119; MSG:7523 |
| 8 | 38 | Two rotation sliders under the position, for an angled cut | VERIFIED | PANEL:618-627 (after the position control); DOC:123 "up to 180° either way ... can be combined"; label "Rotation around {axis}" MSG:7504 |
| 9 | 39 | T = See-through, view only | VERIFIED | DOC:118; MSG:7524-7525 |
| 10 | 40 | Enter = Split model; each crossed part becomes two closed parts named + and - | VERIFIED | DOC:125 ("Box (Z+)" and "Box (Z-)"; a hollowed body keeps its cavity) |
| 11 | 41 | "Lay flat on face" exists and is the advice for cut parts | VERIFIED | MSG:1663; DOC:125 |
| 12 | 51 | Pick face, blue plane under the pointer, plane snaps to the face | VERIFIED | DOC:120; MSG:7517 |
| 13 | 52 | "From face" field appears; -15 = 15 mm below the face | VERIFIED | DOC:121 ("Type -25 and the plane goes 25 mm below the face"); MSG:7519/7521; PANEL:595-604 |
| 14 | 54 | Pick face works on a sloped face | VERIFIED | DOC:120 "Orientation, both rotations and position are set to match" |
| 15 | 54 | "Align to workplane" row appears once the workplane is moved | VERIFIED | DOC:116; PANEL:525-537; buttons Parallel / Across X / Across Y MSG:7497-7503 |
| 16 | 60 | Pieces: evenly spaced, same length, not same volume | VERIFIED | DOC:127; MSG:7512-7513 |
| 17 | 60 | 600 / 3 = three pieces 200 long | VERIFIED (math); confirm on screen |
| 18 | 61 | Up to 10 pieces; one Undo; numbered "(1/3)" along the cut | VERIFIED | DOC:127; modelSplit.ts:452 `MAX_SPLIT_PIECES = 10`; PANEL:653-663 |
| 19 | 62 | Teeth run straight through, mesh, print flat without supports | VERIFIED (wording fix suggested, see below) | DOC:164; MSG:7557 |
| 20 | 63 | Tooth shape Triangle (sawtooth) / Square (finger joint) | VERIFIED | MSG:7558-7560 |
| 21 | 63 | Tooth depth = total height across the seam, half each side; white wave preview | VERIFIED | DOC:164 ("total height ... half on each side, 1.5 to 20 mm"; "A white wave ribbon on the plane previews the teeth"); CONN:114 default 4 mm, CONN:125-126 range 1.5-20 |
| 22 | 64 | Glue the seams | VERIFIED as advice | DOC:164 says the teeth mesh. It never says they lock, so glue is sensible |
| 23 | 65 | Plugs, lip, dovetail: the sticking-out part goes on the half behind the arrow; Swap sides trades roles without moving the cut | VERIFIED | DOC:162; MSG:7677-7678 |
| 24 | 66 | Place by hand for dowels, plugs, magnets, dovetail; click on the plane | VERIFIED | DOC:169; CONN:299-300; MSG:7596-7597. Not offered in Fit printer or By colour (PANEL:773) |
| 25 | 73 | Fit printer takes the plate from the printer in the design's settings; fewest pieces in X, Y, Z at once | VERIFIED | DOC:129; MSG:7622, 7651 |
| 26 | 74 | Plan shown before cutting, incl. largest piece | VERIFIED | DOC:129; MSG:7658 `"{x} × {y} × {z} = {count} pieces, each at most {width} × {depth} × {height} {unit} before connectors."` |
| 27 | 74 | Margin from the plate edge | VERIFIED | DOC:129; MSG:7657 "Margin to the edge"; FIT:34 default 5 mm |
| 28 | 74 | No printer: workplane, no height limit; plate size can be typed for this cut | VERIFIED | DOC:129; MSG:7652 |
| 29 | 75 | **"On a square plate"** it also tries the part turned 90° | **NEEDS FIX** | FIT:154 `if (bed.round \|\| bed.width === bed.depth) return straight;`. A square plate is never tried turned. DOC:129 says "On a rectangular plate". |
| 30 | 75 | If turned needs fewer pieces it says to lay them turned | VERIFIED | FIT:155-159; MSG:7662 "Lay the pieces on the plate turned by 90°." |
| 31 | 76 | A peg or tongue that sticks out counts toward the piece size | VERIFIED | DOC:129; FIT:93-96 (plugs, lip, dovetail, teeth count; dowels add 0) |
| 32 | 76 | Connectors keep clear of the other cuts, none cut in half | VERIFIED | DOC:129; MSG:7667 |
| 33 | 77 | Status bar re-checks every piece | VERIFIED | DOC:129 |
| 34 | 78 | Dovetail, lip, teeth only for a part cut in one direction; grid: dowels, plugs, magnets | VERIFIED | FIT:87-88; MSG:7666, 7569; PANEL:747-748 (those buttons are greyed out on a grid) |
| 35 | 72/79 | "2" 400 x 280 on a 256 plate = 2 x 2 x 1 = 4 | VERIFIED (math): room = 256 - 2 x 5 = 246 mm; dowels add no overhang (FIT:96) → 280 and 400 each need 2. Confirm the real plan line on screen. |
| 36 | 84 | Stretch: "Longer by" | VERIFIED | MSG:7674, full label "Longer by (minus: shorter)" |
| 37 | 85 | Dashed outline, then see-through preview | VERIFIED | DOC:173; MSG:7680 |
| 38 | 86 | Button "Stretch"; straight walls and floor get longer; compartments, rounded corners, holes keep size; minus = shorter; Flip direction | VERIFIED | DOC:173; MSG:7675, 7681 |
| 39 | 87 | Keep the plane where the body runs straight | VERIFIED | DOC:173 |
| 40 | 88 | Fill with: Cut turns a pattern into stripes; Pattern repeats it | VERIFIED | DOC:175; MSG:7683-7687 |
| 41 | 88 | "a couple of repeats behind it" | VERIFIED as advice (exactness fix optional) | DOC:175: one repeat is enough when the spacing is set by hand, **two** are needed for Layerling to find the spacing itself. MSG:7692 (panel help) only says "at least one repeat". Two is the safe advice for "Pattern spacing (0: find it)". |
| 42 | 89 | Replace wipes a texture off over a set length, nothing moves | VERIFIED, method incomplete (fix below) | DOC:175: plane on a **plain** part, arrow toward the texture, set "Replace over" (MSG:7690); button "Replace" (MSG:7694) |
| 43 | 95 | Paint is in the Surface group; Paint with: Fill | VERIFIED | SHAPES:271 (Surface group, next to Surface texture); MSG:6508, 2357, 2360-2361 |
| 44 | 95 | Fill paints a face to its sharp edges | VERIFIED | MSG:2364, 2367; SHAPES:273 |
| 45 | 96 | Lists colours found; most area stays as main part; others cut out | VERIFIED | DOC:131; MSG:7627, 7629 |
| 46 | 97 | Depth by size (lettering 1-2 mm, larger deeper); Depth 0 = automatic; or your own limit | VERIFIED | DOC:131; MSG:7631-7633 |
| 47 | 98 | **"Split model"** in By colour | **NEEDS FIX** | PANEL:1070 shows `split.colorsApply` in By colour = MSG:7636 "Split by colour" |
| 48 | 98 | White letters come out as their own pieces, in pockets in the tag | NEEDS FIX (wording) | COLOR:305-317: all islands of one colour are composed into **one** solid per colour, so the list shows one white part (named "... (colour 2)", MSG:7643) holding all the letters. With only the letter tops painted, the pockets sit in the tops of the raised letters, not in the flat tag. |
| 49 | 98 | Colour pieces get no connectors; they find their place by shape | VERIFIED | DOC:131 |
| 50 | 99 | Checkbox "Then cut pieces too large for the printer to fit" sends them through Fit printer | VERIFIED | MSG:7634-7635; PANEL:631-650 (below the colour section) |
| 51 | 106 | Clearance starts at 0.2 mm, or from the fit test result | VERIFIED | DOC:142; CONN:98 `clearance: 0.2`; CONN:324-327 `printerPlayStart(..., play)`; label "Clearance per side" MSG:7581. Nuance: DOC:158, the panel also remembers your last changed value in this browser |
| 52 | 105 | "Lay every cut piece on its cut face" | **NEEDS FIX** | DOC:164: teeth are made so the halves "print flat". The sign (12 mm) and the "2" (30 mm) would stand on a thin edge. DOC:160 also says to print a dovetail's tongue half the other way up. |
| 53 | 21 | By colour = print on one nozzle and one spool | VERIFIED | MSG:7624; COLOR:10 |
| 54 | 113 | "multi-color prints on a single nozzle" | **NEEDS FIX** (framing) | AMS-type printers are multi-color with a single nozzle. The tool is for no filament changer (MSG:7624) |
| 55 | 19 | Layerling is free and runs in the browser | UNVERIFIABLE from these files (channel-standard claim, not checked here) |
| 56 | 18 | "Most people use the Split tool for one thing" | UNVERIFIABLE (opinion, harmless as a hook) |

## Exact replacement lines

**Line 75 (NEEDS FIX):**
> On a plate that's longer one way than the other, it also tries the part turned ninety degrees. If that needs fewer pieces, it says so and tells you to lay them on the plate turned. On a square plate like this one, turning wouldn't change anything, so it doesn't.

**Line 98 (NEEDS FIX, button label + pockets + one part):**
> Click Split by colour, and the white comes out as one new part, the tops of all the letters, sitting in shallow pockets in the blue. Print the tag in blue, the letters in white, and glue them in. Each letter fits its own pocket, so they find their place by their shape.

Also fix the [VISUAL] at line 100: "Split model" → "Split by colour".

**Line 105 (NEEDS FIX):**
> When you cut a tall part across, lay each piece on its cut face, so the seam prints flat and clean. Flat parts, like the sign and the number, just stay lying flat, and the teeth are made to print that way.

Also fix the [VISUAL] at line 108 so it shows only pieces that should be flipped (pen holder or a tall part), not the sign or the "2".

**Line 113 (NEEDS FIX, framing):**
> Fit printer, for models that are too big. And By colour, for multi-color prints on a printer with one spool. (pause)

**Line 83 (wording: Stretch is the second button but the third job shown):**
> Now back to the second button in the Mode row, Stretch, and it's one of my favorites. Say you downloaded a box as an STL, with no CAD file, and the middle compartment is a bit too short. (pause)

**Line 89 (wording: Replace needs the plane on a plain part):**
> And Replace does the opposite. Put the plane on a plain part, point the arrow at the texture, and set Replace over to its length. The texture over that stretch is wiped off, and nothing moves.

**Line 62 (optional: "the plate" sounds like the print plate):**
> For the seams, I'll use the new connector, Teeth. It turns each seam into a row of interlocking teeth that runs straight through the thickness of the sign. The pieces mesh together and print flat, with no supports. (pause)

**Line 88 (optional, more exact):**
> Pattern repeats it instead, so the ribs stay ribs. Put the plane inside the pattern, with at least two repeats behind it, so Layerling can find the spacing by itself.

## Framing notes (no fix strictly needed)

- Line 30, "Everything I show today is in that one panel": Paint and Lay flat on face are separate tools. Optional: "Apart from painting, everything I show today is in that one panel."
- Line 76: the demo uses dowels, which add no overhang (FIT:96), so the "counts toward its size" point is not visible in the demo. Optional: "With plugs, a lip or teeth, the part that sticks out of a piece counts toward its size..."
- Line 79 [VISUAL]: the real plan line ends "before connectors" (MSG:7658). Read it as it is.
- Line 90 [VISUAL]: Replace needs a plain ring on the handle for the plane (DOC:175). Build the handle with a smooth band, or the Replace shot won't work. Also, Pattern only makes a part longer (MSG:7697).
- Line 11 notes: the P2S plate is square, so the 90° turn will not show in this demo. If you want to show it, set a rectangular plate (for example 256 x 200) in Plate width / Plate depth.

## Missing facts a viewer would expect (each adds a few words, which helps the 8:10 minimum)

1. **The halves are plain meshes** (DOC:179): a cylinder's sides or a text's lettering can't be edited after the cut, so finish those settings first. Suggested, after line 40:
   > One thing to know first: after a split, the parts are plain meshes, so settings like a cylinder's sides or a text's letters can't be changed anymore. Set those before you cut.
2. **Grid pieces are named by position** (DOC:129, FIT:307-315), for example "Box (X2 Y1)". Suggested, after line 77:
   > Cut in more than one direction, the pieces are named by where they sit, like X2 Y1, so you know which goes where.
3. **Default margin is 5 mm** (FIT:34). Suggested change in line 74: "Each piece keeps a small margin from the edge of the plate, five millimeters to start with."
4. **Limits**: up to 10 pieces in one direction and 64 in all in Fit printer (FIT:40, MSG:7664-7665).
5. **Slicer paint isn't read yet** (DOC:131): paint from a 3MF painted in the slicer is not used, so paint the body in Layerling. Suggested, after line 95:
   > If you painted the model in your slicer, that paint doesn't come across yet, so paint it here in Layerling.
6. **Pattern only makes things longer** (MSG:7697): to shorten, use Cut.
7. **Teeth depth range** 1.5 to 20 mm, default 4 (CONN:114, 125-126). The demo uses 8.
8. **Settings are remembered** in this browser (DOC:158), so the clearance may not read 0.2 on a second visit.
9. **Esc cancels** and Ctrl+Z brings the original back in one step (DOC:125, DOC:179).
10. **Holes are split without connectors**, and locked or hidden objects can't be split (DOC:171, DOC:179).
