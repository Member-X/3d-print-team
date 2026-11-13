# Spec: Stacked Cat Succulent Planter (add planting cavity to an existing sculpt)

Status: v1, 2026-10-07. Workflow: BLENDER (3d-blender-modeler). Spec only, no geometry made.
Note on location: the existing `dot_pipeline/specs.md` holds the uncommitted Lip Ornament spec. I did not overwrite it. If you want this to be the live spec, copy that file somewhere safe first, then copy this one over it.

## 0. Provenance legend and honest headline

- `MEASURED`: read off the mesh or from the boss's real slicer. Everything tagged MEASURED here is second-hand (reported to me with the task). I could NOT open the STL myself (no scripting tool in this session). The modeler must re-measure it in Step 1 before trusting it.
- `ESTIMATED [ref]`: eyeballed from the listing image. That image is a stylised render/mockup, so it gives proportions only.
- `ESTIMATED [conv]`: printing convention or a best guess.
- No dimension of any real plant or pot has been supplied. Every cavity size below is therefore `ESTIMATED`. This is the biggest risk (R1).

The claim "the STL has no pocket" is UNCONFIRMED by me. The listing image shows a succulent seated in the top head, which suggests the original product had a pocket, or the image is a mockup. Step 1 settles it.

## 1. Printer constraints (up front)

| Item | Value | Tag |
|---|---|---|
| Printers | Bambu P2S (256 x 256 x 256 mm), A1 (256 x 256 x 256 mm, no ABS/ASA) | P2S per user printer notes; A1 build volume not re-checked this session |
| Part size | about 95 x 88 x 150 mm, fits either printer upright | MEASURED (reported) |
| Nozzle | 0.4 mm assumed, boss to confirm | ESTIMATED [conv] |
| Min wall / boss | 2 x nozzle = 0.8 mm absolute floor | ESTIMATED [conv] |
| Min wall for THIS design (cavity to any outside surface) | 2.5 mm, never less | boss requirement |
| Units | mm, 1 Blender unit = 1 mm | MEASURED (reported) |
| Reference print | 182.28 g total (160.24 g model + 22.04 g support), 5 h 46 min | MEASURED (boss slicer) |

## 2. Files the modeler produces

All in `H:\ClaudeStuff\3d-print-team\outputs\cat_planter\`, flat folder:

- `cat_planter_nohole.stl` : cavity, no drain hole.
- `cat_planter_drain.stl` : same, plus the drain hole (section 5).
- `cat_planter.blend` : original imported mesh kept untouched in a hidden collection `ORIGINAL`, cutters in `CUTTERS`, results in `RESULT_*`. Parameters (cavity diameter, depth, taper, wall, hole diameter) as named values in a text block.
- `build_report.md` : the measurements from section 8, written by the modeler.
- `before_after.png` : front and top views, original vs result, same camera.

Source (read-only, never edit in place): `H:\ClaudeStuff\agents-hq-local\data\uploads\9gwvs2kh-Cat_Planter.stl`. Reference image: `...\0btsrbf2-Stacked-Cat-Planter-...png`. Licence: boss holds a Creative Fabrica commercial licence, so a derivative cavity is his call; this spec assumes that is fine.

## 3. Step 1: confirm whether a pocket already exists (do this first)

The mesh is about 430k triangles. Work on a duplicate; use the MANIFOLD boolean solver (EXACT fails on touching faces); do not decimate or remesh the original.

1. Import the STL, verify bounding box about 95 x 88 x 150 mm and note which axis is up and which direction the cats face. Confirm the top cat is at the high end of the up axis.
2. Take horizontal cross-sections (bmesh bisect or slice) every 5 mm through the top 50 mm. In each, count closed loops. One outer loop only = solid. An inner loop (nested) = an internal void or pocket.
3. Raycast a grid straight down from 10 mm above the head. Look at the first two hits per ray. A ray that enters, then exits within 60 mm, then hits again means a pocket or void. Record the deepest such hit.
4. Check the surface for a visible opening on the head crown between the ears (top-down render).
5. Branch:
   - Pocket exists (open to the top): do NOT cut a second one. Measure it (opening, depth, minimum wall) and report. Only add the drain option if the boss wants it. Stop and report to the Architect if the measured wall is under 2.5 mm.
   - Closed internal void only: report. That is a defect, not a planter. Stop and report.
   - Solid, no pocket (the expected result): continue to section 4.

Also record in Step 1 (these set the cavity limits): the head crown height, the horizontal width of the head between the ear bases, the ear base positions, and whether the lowest cat has a flat base.

## 4. Planting cavity (only if Step 1 says solid)

Design intent: a smooth bowl-shaped well in the crown of the top head, between the ears, so a small succulent sits in it as in the listing image. Outside the opening the cat's shape, ears, face and tail do not change at all.

Target values (all `ESTIMATED` until the modeler measures real room; the listing image suggests the opening is about 55 to 65% of the top cat's body width, `ESTIMATED [ref]`):

| Feature | Value | Tag |
|---|---|---|
| Opening shape | round (or a slight oval that follows the head), centred between the ears, axis vertical | ESTIMATED [ref] |
| Opening diameter at the top | 40 mm target, allowed range 32 to 46 mm | ESTIMATED [conv] |
| Floor diameter | 34 mm (wall tapers about 5 deg, wider at the top) | ESTIMATED [conv] |
| Depth from the rim plane to the floor | 25 mm target, allowed 18 to 30 mm | ESTIMATED [conv] |
| Min wall, cavity to ANY outer surface (front, back, sides, ear base, underside of head) | 2.5 mm; aim 3.0 mm | boss requirement |
| Floor | flat, level, with a 2.0 mm fillet to the wall | ESTIMATED [conv] |
| Solid floor thickness below the cavity | at least 3.0 mm to the nearest outside surface | ESTIMATED [conv] |
| Rim | horizontal cut plane; 0.5 mm edge chamfer so the rim doesn't chip | ESTIMATED [conv] |

Rules for the modeler:

- Size by measurement, not by the table. Build the cutter as a tapered cylinder, then check the 2.5 mm wall rule by raycasting from every cutter-surface sample point to the outside. The cavity is the largest cutter that passes. If it comes out under 32 mm at the top, stop and report: a 32 mm well is about the smallest that holds a 2 in nursery cup plus soil.
- No new overhangs: the cavity is wider at the top than the bottom, so printed upright there are no inward-leaning walls, no bridges and no supports inside. Do not add undercuts, a lip ring, or a saucer shelf.
- Rim plane: choose it where the cut leaves the rim at least 2.5 mm thick all round. If the head crown is dome-shaped, the cut plane may sit 1 to 3 mm below the crown peak. The ears must keep their full height and shape.
- Do not put the cavity in a spot that thins the cat's face. Report the minimum wall and where it is.
- Water-tightness: the cavity wall must be one closed manifold surface with no pinholes. The cutter must be a clean, closed, high-poly-enough shape (at least 64 segments round) so the rim and floor are smooth against the dense sculpt mesh.

## 5. Drainage options

| Variant | Description | Notes |
|---|---|---|
| A: no hole (`cat_planter_nohole.stl`) | Sealed well, like a cache pot | Simplest, no leaks. Plant sits in a small nursery cup or in soil with a gravel base. Relies on careful watering |
| B: drain hole (`cat_planter_drain.stl`) | One round channel, 4.5 mm diameter (ESTIMATED [conv]), from the floor centre down and out through a hidden surface | See below |

Drain hole rules (variant B):

- Diameter 4.5 mm. Allowed 4 to 5 mm. Under 4 mm clogs with soil.
- The stacked cats are fused solid, so there is no empty space under the well. The channel must run through solid body. The modeler traces a path with these limits: it keeps at least 2.5 mm of wall from every outside surface except at the exit; any section that is not vertical leans at least 45 deg from horizontal so it prints with no supports; it exits at a spot that is not visible from the front view, preferably the rear underside of the top cat or the bottom of the whole stack. Round holes at 45 deg print better as a teardrop (point up).
- Preferred path 1: straight down to the base of the stack, if the three cats' bodies line up. Report whether it can. Length would be about 110 to 130 mm, `ESTIMATED`; vertical holes print cleanly but are hard to unclog.
- Path 2 if path 1 is blocked: a short angled channel out of the back of the top cat. Water then runs down the back of the cats, which stains the lower cats and the table.
- Report the chosen path, exit location (photo of the exit), and how much it intrudes on any wall.

Recommendation: ship Variant A (no hole) as the standard listing. Reasons: (1) any drain path here either soaks the table and the two lower cats or is a very long, clog-prone channel; (2) buyers of a decorative figure usually keep the plant in a nursery cup anyway; (3) it carries no leak risk. Say so in the listing: "use a nursery pot or a gravel layer; water sparingly". Offer B only if the boss wants to sell a "drainage" version; then include a note to use a saucer. The boss decides (section 10).

## 6. Print orientation, supports, material

- Orientation: upright, as modelled, bottom of the lowest cat on the bed. This keeps the cavity opening upward (no supports inside), keeps the drain hole vertical or steep, and matches the boss's existing 5 h 46 min slicer result. The modeler confirms the lowest cat has a flat enough base; if it does not, flag it. (Tag: ESTIMATED [conv], the true base shape is unchecked.)
- Supports: the existing 22 g of support under the cats, tails, ears and chins stays as is. The cavity adds none. Do not shape the cavity so that it creates any support need. The slicer must not put tree supports inside the well; confirm in the preview.
- Material: PETG for the sold item (wet soil, watering, sunny shelves; PLA softens near 55 C and soaks in moisture over time). PLA is acceptable for a dry decorative use. Use PLA on the A1 and PETG on either printer; ABS/ASA are not needed.
- Water-tightness (PETG): 4 or more perimeters, 15 to 20% infill or more, and 4 or more top and bottom layers. Optional: seal the well with a clear food-safe epoxy or a coat of a waterproofing sealer if the boss wants a leak-free well. Layer lines in FDM leak slowly, so Variant A is not truly waterproof without sealing.
- Weight: removing a well of about 40 mm diameter and 25 mm deep takes out about 30 cm3 of volume. The saving in print weight depends on infill. The boss's slicer will report it.

## 7. Edge cases

1. Plant too big or too small. A succulent in a 2 in (50 mm) nursery pot will not fit a 40 mm well. Fix: confirm plant/pot size with the boss (section 10), size the well to 4 to 6 mm bigger than the plant's root ball width, and sell the listing as "small succulent or cutting, up to X mm wide".
2. Overwatering with no drain (Variant A). Roots rot, and water seeps through layer lines and weeps down the cat's face. Mitigations: sealed PETG print, listing instructions, optional drain variant.
3. Heat or sun on PLA, and wet soil. PLA goes soft near 55 C and absorbs moisture; the heavy top head on thin walls could sag. Use PETG for sale. Check the 2.5 mm walls hold when the well is full of wet soil, about 40 to 60 g.
4. (Minor) Cavity thins the head so a visible bulge or a layer shadow shows on the cat's face. Cure: the 2.5 mm wall rule and checking the front view overlay.

## 8. Acceptance tests (Tester)

Report all numbers in `outputs/cat_planter/build_report.md`.

1. Original unchanged outside the cavity: Hausdorff-like check. Sample 10k points on the result's outer surface, farther than 3 mm from the cavity rim; nearest distance to the original is 0.05 mm or less. Bounding box matches the original within 0.05 mm in every axis.
2. Manifold: zero non-manifold edges, zero loose parts, positive volume, single shell, normals outward.
3. Wall thickness: minimum wall around the cavity 2.5 mm or more (list the thinnest point and its location). Ear bases and face walls are not thinned below 2.5 mm.
4. Cavity measured: opening diameter, floor diameter, depth, floor flatness (within 0.1 mm), rim planarity (within 0.2 mm). Report what was cut, not what was planned.
5. No overhang: every cavity wall face has a normal that points up or horizontally (0 faces with a downward-facing normal inside the well, other than the drain channel's 45 deg teardrop section).
6. Drain variant: channel diameter 4.0 to 5.0 mm; wall 2.5 mm from all outside surfaces except the exit; no section flatter than 45 deg; reports the path length and exit location.
7. Print check: slice-preview (boss) shows no support inside the well and total weight of order 182 g or less.

## 9. Named risks

- R1 (fit-critical): the cavity size is a guess. No plant, nursery pot, or ruler photo of the real target plant has been supplied. If a buyer's plant doesn't fit, the part looks right and doesn't work. Mitigation: boss supplies the plant/pot width, or the listing states the cavity size.
- R2: the STL's real geometry has not been inspected by me; Step 1 may contradict "no pocket".
- R3: head wall thickness at the crown is unknown; the well may be forced much smaller than 40 mm by the 2.5 mm rule.
- R4: drain path through solid stacked cats is long or stains the table (section 5).
- R5: dense 430k-triangle sculpt: booleans can be slow or leave tiny artifacts. Use MANIFOLD and verify numerically; screenshots of dense meshes show aliasing noise that is not a real defect.
- R6: derivative of a purchased design; the commercial licence terms are the boss's to check.

## 10. Decisions and questions for the boss

1. What plant will go in: a bare succulent or cutting, or one in a nursery cup? Width of the root ball or cup in mm (a ruler photo is best). This sets the well size.
2. Drain hole or no hole: I recommend no hole as the standard. Do you want a second drain version for sale?
3. Material for the product: PETG recommended for wet use. OK?
4. Is the listing image (three cats, plant in the top head) the real printed product or a mockup? Does the real design hold the plant in the head the way it shows?
5. Slicer settings (required): what layer height and infill? Proposal: 0.2 mm layers, 4 perimeters, 15% gyroid infill, supports as in your current slice, PETG on the P2S.
6. Is the nozzle 0.4 mm?
7. Do you want the well sealed (clear epoxy), or listed as "use a nursery pot inside"?
8. Is a 40 mm top opening (about 35 to 45%) of the top cat's visible width acceptable visually, or do you want it larger or smaller?

## 11. Revision history

- v1, 2026-10-07: first spec. Written without the ability to open the STL, so the pocket check is delegated to the modeler as a gated Step 1. Saved as `specs_cat_planter.md` so the uncommitted Lip Ornament spec in `specs.md` is not overwritten.
