# Spec: Rice-Washing Strainer, v2 improvement (aroma rice cooker inner pot)

Status: v1 critique and improvement spec, 2026-10-24. SPEC ONLY. No geometry has been made. Workflow: Fusion (3d-coder) suits this prismatic part. Blender is not needed.

The previous contents of this file (Lip Ornament v2) were moved verbatim to `dot_pipeline/specs_lip_ornament.md`. Nothing was lost.

Inputs: `H:\ClaudeStuff\agents-hq-local\data\uploads\esk3ynwd-Rice_Strainer.stl` (boss v1 design), three photos of the printed v1 sitting on the pot (`zzf4m5g1-...3553259.MP.jpg`, `x7r7kdvo-...3547834.MP.jpg`, `53vxu45i-...3539945.MP.jpg`).

## 0. Provenance legend and the headline

- `MEASURED`: read from the v1 STL bounding box (supplied by the coordinator). True for the v1 part only.
- `DERIVED`: arithmetic from MEASURED or ESTIMATED numbers. Only as good as the inputs.
- `ESTIMATED`: eyeballed from photos, a printing convention, or a best guess. Not independently confirmed.

Headline: the strainer mates with a real pot, and **no pot dimension has been measured**. The pot inner diameter (about 175-180 mm) is read off a photo with no scale object. The pot has a stepped, flared rim, so "inner diameter" depends on how far down you measure. Every pot-fit number below is `ESTIMATED` and listed as a named risk in section 10. Section 9 is the measurement request. Do not model the lip, skirt or tab positions until the boss returns those numbers.

## 1. Printer constraints (stated up front)

| Item | Value | Tag |
|---|---|---|
| Printers | Bambu P2S (all filaments) and Bambu A1 (no ABS/ASA) | per user printer notes |
| Build volume | P2S 256 x 256 x 256 mm; A1 256 x 256 x 256 mm. Part is about 175 x 100 x 10 mm so it fits flat on either, no splitting | VERIFIED for P2S (user notes); A1 per Bambu published spec, ESTIMATED here |
| Nozzle | 0.4 mm assumed. Boss to confirm | ESTIMATED |
| Min wall or boss under load | 2 x nozzle = 0.8 mm floor. Design target 1.2 mm minimum anywhere, 2.0 mm for skirt and rails | ESTIMATED (convention) |
| Min hole or slot width that prints cleanly in a vertical axis | about 1.5 mm; design uses 1.8 to 2.0 mm | ESTIMATED (convention) |
| Material | PETG (first choice), PLA acceptable | see section 7 |

## 2. What v1 is (and what it tells us)

| Dimension | Value | Tag |
|---|---|---|
| Plate X extent | -87 to 88 mm = 175 mm | MEASURED |
| Plate Y extent | -4 to 85 mm = 89 mm | MEASURED |
| Plate Z thickness | 0 to 5 mm | MEASURED |
| Mesh size | about 815 kB, dense perforation | MEASURED |
| Round hole diameter | about 2 mm | ESTIMATED (photo; coordinator note) |
| Hole pitch | about 6 to 7 mm square grid (about 25 holes across the 175 mm chord in photo 2) | ESTIMATED (photo count) |
| Open area | about 3.14 / (6.5 x 6.5) = about 7 to 8 percent | DERIVED |
| Chord (flat edge) vs radius | 175 mm chord, 89 mm depth: a half disc of radius 87.5 would be 87.5 mm deep, so Y -4..85 suggests the flat edge sits about 4 mm beyond the disc centre, or the arc is slightly flatter than a true circle. Not resolved from bbox alone | DERIVED, UNCERTAIN |

Photo reading: the flat edge spans the pot; the curved edge follows the wall; the plate sits on the stepped rim of the black speckled nonstick pot. The plate is flat and its arc edge is square-cut. The edge just rests on the rim with nothing positively locating it.

## 3. Critique: what is likely weak (ordered by how much it hurts)

1. **No positive location on the pot.** The plate only rests on the rim. Tilting the pot to pour makes it slide, and one hand has to pin it. A good strainer should hang or key onto the rim.
2. **No grip.** No tab or handle. You pinch a 5 mm edge with wet, starchy fingers.
3. **Gap at the arc edge.** The plate is cut to about the pot diameter with no controlled fit. Where pot diameter exceeds plate by even 1 to 2 mm, rice grains (about 2 to 3 mm wide, 5 to 7 mm long, ESTIMATED) slip through the sliver. Where the plate is larger, it perches on the flare and tips.
4. **Drain speed.** About 7 to 8 percent open area with 2 mm holes through a 5 mm plate. That is a 2.5:1 depth-to-diameter hole. Surface tension bridges small holes, so water drains slowly and in glugs.
5. **Rice can ride over the flat edge.** No dam on the flat edge. When pot is tilted, grains pile against the flat edge and can spill over it or around it.
6. **Starch trapping.** FDM layer lines inside 2 mm holes, with square top and bottom edges, give starch somewhere to cake and dry. Hard to scrub a 2 mm hole.
7. **Nonstick scratch risk.** The arc edge is a hard, square PLA/PETG edge on a coated pot. Trapped grit or a sliding plate can scratch the coating. This is moderate, not catastrophic, but the pot is the expensive part.
8. **Weight and material.** 5 mm full-thickness plate at 175 x 89 mm half disc uses roughly 5 x 0.5 x pi x 87.5^2 x 0.92 (open fraction) = about 5 x 12,000 x 0.92 = about 55,000 mm3 (about 55 cm3, DERIVED), roughly 65 to 70 g in PETG. It is heavy for one-handed holding and slow to print. Rigidity comes from thickness rather than design.
9. **No hang-up point.** Wet plastic lives in a drawer.

## 4. Improvement spec, in priority order

### MUST-DO

**M1. Positive rim lock on the arc edge ("skirt + shelf").**
Make the plate sit on the pot rim ledge via a shelf, and add a downward skirt on the arc that nests inside the pot wall.
- Shelf: the arc-edge border (6 mm wide band) is the contact face on the rim, flat, 2.4 mm thick.
- Skirt: a 2.0 mm thick wall following the arc, hanging 6 to 8 mm into the pot, outer radius = pot inner radius at the skirt depth minus 0.6 mm clearance. This stops sideways slide and closes the gap grains would escape through.
- Skirt radius, shelf width and skirt depth are all ESTIMATED until section 9 is answered. Expose them as named parameters: `R_pot_in_at_skirt`, `skirt_clearance` (0.6), `skirt_h` (7), `shelf_w` (6).
- Skirt is a smooth vertical wall with a 1.0 mm outer fillet at the bottom edge so it does not dig in.

**M2. Grip tabs.**
- Two flat finger tabs, one at each end of the flat edge, extending outward in the plate plane beyond the pot wall by 28 mm, 24 mm wide, 3.0 mm thick, with 4 mm corner radii (all ESTIMATED). Two tabs let either hand hold it; they sit away from the pour stream at the arc midpoint.
- One tab gets a 8 mm hanging hole (ESTIMATED), 6 mm from its end.
- Tabs print in the plate plane so they are strong across layers.

**M3. Rice dam on the flat edge.**
- A 1.5 to 2.0 mm thick, 8 mm tall wall running the full chord on the rice-facing side (the underside in use, hanging into the pot, same side as the skirt). Rounded top edge, 1.0 mm fillet.
- Keeps the grain pile from riding over the flat edge when the pot is tilted. ESTIMATED height. Rice depth in the pot varies, so 8 mm is a starting point to confirm on the first print.

**M4. Redesigned perforation.**
- Hole narrowest dimension 1.8 mm (printed result roughly 1.7 to 1.9 mm, since holes print slightly small). A 2.0 mm hole already blocks whole grains (2 to 3 mm wide, ESTIMATED), but grain width is not verified; boss should measure his actual rice. Broken grains and bran flecks can still pass. That is acceptable for rinsing.
- Layout: hex (staggered) grid, 4.5 mm centre pitch. DERIVED open area = (pi/4 x 1.8^2) / (0.866 x 4.5^2) = 2.54 / 17.5 = about 14.5 percent, roughly double v1. Web between holes is 4.5 - 1.8 = 2.7 mm, well above the 1.2 mm floor.
- Slot alternative (better flow per area, but a long slot can let a grain through endwise): 1.8 mm wide x 6 mm long with rounded ends, long axis parallel to the flat edge. Needs a prototype test with real rice. Default is the hex round-hole version; slots are an option to compare.
- Cross-section: plate 2.4 mm thick (see M5), hole tapers from 1.8 mm on the rice side (inlet) to 2.2 mm on the drain side (outlet). The widening in flow direction lets stuck starch fall through instead of wedging. 0.2 mm per side over 2.4 mm depth is roughly an 4.8 degree draft; it prints with no support.
- 0.4 mm x 45 degree chamfer on the drain side only, helps water release and scrubbing.
- Keep a 6 mm solid border (no holes) along the arc, 5 mm along the flat edge, and a 10 mm radius around each tab root.
- Hole count: about 175 x 85 x 0.5 = about 7,400 mm2 perforated area / 17.5 mm2 per cell = about 420 holes, many fewer faces than v1 at 7 to 8 percent open area (DERIVED, rough). The file will be lighter to slice.

**M5. Thinner plate with stiffening.**
- Plate thickness 2.4 mm (6 perimeters of 0.4 mm). v1 is 5 mm.
- Add a perimeter stiffening rib: the 6 mm border is thickened to 4.0 mm, and the dam and skirt add stiffness along their edges. Optional 2 radial ribs, 1.6 mm wide x 3 mm tall, on the drain side between hole bands. Check flex in test: plate should deflect under 2 mm at mid-chord with 500 g of wet rice on it (requirement, to be tested physically; not provable in CAD).
- Weight target: under 35 g (DERIVED from the volume cut, to be confirmed by the modeler).

**M6. Edge softening.**
- 1.0 mm fillet on every outside edge touching the pot and every edge a hand touches. Min 0.5 mm anywhere.
- No sharp 90 degree corners on the arc contact surface.

### NICE-TO-HAVE

**N1. Soft contact: TPU gasket on the arc.**
- 1.2 mm thick TPU 95A band, 5 mm wide, on the shelf underside and outside of the skirt. Multi-material or a second separately printed ring that snaps/glues on. Protects the nonstick and seals the arc gap. TPU is soft, so this is the best scratch fix.
- Mark clearly: P2S can do TPU; if the boss only prints one material, skip N1 and rely on M6 fillets plus the 0.6 mm skirt clearance.
- Printing TPU parts that touch rice water: same food-safety caveats as section 7.

**N2. Slight dish.**
- A shallow dish, 3 to 4 mm sag over the 175 mm chord, concave toward the rice (ESTIMATED). It lets the plate rest on the stepped rim by edge contact rather than flat on a flare, and stiffens it. Costs print complexity (visible stair-stepping, hole axes no longer vertical). Low priority: M5 ribs already stiffen, and a flat plate prints best. Decide after the pot measurements (rim step depth).

**N3. Pour spout / drain notch.**
- A shallow 25 mm wide V-notch in the shelf at the arc midpoint to concentrate the stream. Optional and only if the pot rim has no pouring lip. Risk: it opens a gap where rice can escape, so it must be paired with a skirt that closes it. Marginal gain, so low priority.

**N4. Texture and finish.**
- Print the drain face (the face that touches the bed) with a smooth PEI plate for a smoother face, fewer starch crevices.
- Optional light sand of the contact skirt.

## 5. Proposed dimensions (v2)

| Item | Value | Tag |
|---|---|---|
| Overall outline | Half disc, chord 175 mm, depth about 88 mm. Final value follows the measured pot (section 9) | ESTIMATED (follows v1 MEASURED) |
| Plate thickness | 2.4 mm | ESTIMATED (convention: 6 perimeters) |
| Border band (shelf), arc | 6 mm wide, 4.0 mm thick | ESTIMATED |
| Border band, flat edge | 5 mm wide, 4.0 mm thick | ESTIMATED |
| Skirt | 2.0 mm thick, 7 mm tall, outer radius = pot inner radius at depth minus 0.6 mm | ESTIMATED, pot-dependent, RISK |
| Dam | 1.8 mm thick, 8 mm tall, full chord | ESTIMATED |
| Hole inlet / outlet | 1.8 mm / 2.2 mm, 4.8 degree draft | ESTIMATED (convention); check against real grain |
| Hole pitch | 4.5 mm hex | ESTIMATED |
| Open area | about 14.5 percent | DERIVED |
| Chamfer on outlet | 0.4 mm x 45 degrees | ESTIMATED |
| Grip tabs | 2 x (28 long x 24 wide x 3.0 thick), 4 mm corner radius | ESTIMATED |
| Hang hole | 8 mm dia, in one tab | ESTIMATED |
| Edge fillets | 1.0 mm (contact and hand edges) | ESTIMATED |
| TPU gasket (optional) | 1.2 mm x 5 mm | ESTIMATED |
| Weight target | under 35 g | DERIVED / ESTIMATED |

Tab positions assume the plate's chord ends reach the pot inner wall; with the shelf resting on the rim, the tabs hang over the rim top and outside wall. If the pot has handles or a flared lip at those points, tab geometry needs revision (section 9, item 7).

## 6. Print orientation

- **Bed-facing face: the plate's use-time top face (the drain/outlet face, the one you look down on when holding it over the pot).** The plate prints upside down relative to use. The skirt and dam then rise from the plate upward during the print (they hang downward in use). This keeps the skirt, dam and ribs as simple vertical walls with no overhangs, no supports. The tab and hang hole lie in the plate plane.
- Reason: layers run parallel to the plate, so the plate is strong in its plane; skirt and dam grow straight up. Holes are vertical (Z axis), the most accurate hole direction.
- Hole orientation: the inlet (1.8 mm narrow end) faces up in print (rice side in use), and the 2.2 mm outlet is toward the bed. 0.2 mm lean per side over 2.4 mm, so no support needed. Elephant foot widens the bed layer and narrows the 2.2 mm outlet mouth by about 0.1 mm, acceptable; use the elephant-foot compensation setting.
- Bed face texture: smooth PEI gives the smooth surface on the use-time top face (the side the user's hand and water pass over).
- Brim: none needed. Warping risk on a 175 mm PETG half disc is moderate, so use a 5 mm brim on PETG if edges lift. Print flat; do not split.
- Dish (N2) would change this to vase-like layers; avoid in v2.

## 7. Material and food-safety (honest version)

- **Recommend PETG.** Reasons: tolerates warm to hot rinse water and dishwashing at moderate temperature better than PLA, tougher, less brittle at the thin ribs, and slightly less rigid so it does not crack on the rim. PLA softens at roughly 55 to 60 degrees C, so a hot-water rinse or a hot dishwasher cycle can warp it. PLA is acceptable if the boss only uses cold or lukewarm water and hand-washes.
- **TPU** for the optional gasket. Printed on P2S or A1 (TPU is fine on both).
- **Food-safety caveat, honestly:** FDM prints are not certified food-safe. Reasons: (a) layer lines and tiny gaps harbour bacteria and starch residue; (b) filament colorants and additives are not guaranteed food grade; (c) a brass nozzle can carry trace lead; (d) if the printer has printed other materials the nozzle may carry residue. Risk here is lower than a plate or cup: this part contacts raw rice and rinse water for a minute or two, never cooked food and never held hot. Mitigations: use a dedicated stainless or hardened-steel nozzle if possible, choose a natural/uncoloured or reputable PETG, wash by hand with hot soapy water and a brush right after use (starch dries hard), dry fully, do not leave wet in a drawer (hang it with the hang hole), replace if the surface scratches heavily. A food-safe sealer/epoxy coat is possible but is itself a risk (flaking into food) and would close the small holes; not recommended here.
- Keep it out of the dishwasher unless it is PETG and the boss accepts some warp risk. PLA: hand-wash only.

## 8. Edge cases (three, plus extras)

1. **Pot diameter differs from the estimate or the pot has a flared/stepped rim that the skirt cannot clear.** If the plate is too big it tips on the flare; too small and rice slips by the gap. Mitigation: named parameters, a one-hour test coupon (a 40 mm wide arc slice of the shelf + skirt with a 0.4, 0.6, 0.8 mm clearance ladder) that the boss drops into the pot before the full print, and TPU gasket (N1) to absorb 1 to 2 mm of error.
2. **Rice grain smaller than expected (jasmine, broken, or short fine grain), or starch clogs the holes.** Grain 2 mm wide could pass a 2.2 mm outlet endwise only if it first passes the 1.8 mm inlet, which it cannot, so the inlet size governs. Clogging: the tapered hole makes jammed starch easier to flush; a stiff toothbrush works. Boss to confirm with real rice by trying the hole-size coupon (1.6, 1.8, 2.0 mm inlet) first.
3. **Hot water or dishwasher (PLA warp) and humidity.** PLA warps above about 55 degrees C and a PETG part can absorb a little moisture over time, which is harmless for this use but can cause stringing on reprint if the filament is wet. Mitigation: PETG, no boiling water, hand wash, and dry the filament before printing.
4. Extra: **Pot has a pouring lip or handle at the pour point.** Tabs may foul it. Check section 9 item 7.
5. Extra: **Grains jam against the dam.** The rounded dam top and 1.0 mm fillets reduce this.
6. Extra: **Plate flexes with a full load of rice.** M5 ribs; test with 500 g of rice or water.

## 9. Measurements to take from the real pot (boss, 10 minutes, ruler or calipers)

The pot mates with real hardware and nothing about it is verified. Please send a ruler-in-frame photo for each, or the numbers.

1. **Inner diameter at the very top of the rim** (mm). Measure across the widest chord, in two directions 90 degrees apart (the pot may be slightly oval).
2. **Inner diameter 5 mm below the rim top, and 10 mm below** (mm). Skirt radius depends on this, and the rim is stepped/flared per the photos.
3. **Rim lip width** (the flat top ring, wall to wall, mm) and **rim lip height/step** (mm, the height of the stepped ledge visible at the rim in the photos).
4. **Rim outer diameter** (mm), and whether the outside edge flares outward.
5. **Pot depth** (mm, top of rim to floor) and **inner floor diameter**. Only needed for dam height and rice depth sanity.
6. **Rice**: the actual grain you use. Photo of a few grains on a ruler (width, length). Verifies the 2 to 3 mm by 5 to 7 mm assumption.
7. **Anything at the rim that could interfere**: pour spout, handles, wing nuts, thermal sensor, or a sealing ring where the tabs would land. A photo of the whole rim from above is enough.
8. **Coating**: roughly how scratched or soft the nonstick already is (affects how aggressive to be with N1).
9. **Which direction you tilt and pour** (towards the strainer edge?) so the dam and tabs go on the right sides.
10. **Slicer questions**: see section 11.

## 10. Risks (named)

- R1 **Pot inner diameter and rim profile are ESTIMATED** from an unscaled photo. Skirt radius, shelf width and the arc outline all depend on it. Highest risk item. A part built on a "standard" 175 to 180 mm guess may look right and not seat. Mitigated by section 9 plus the fit coupon.
- R2 v1 bbox does not read as a clean half disc (Y -4..85 vs radius 87.5). Treat v1 geometry as a reference for style, not as the pot-fit truth.
- R3 Hole size 1.8 mm vs real grain is ESTIMATED. Test with real rice.
- R4 Open area (14.5 percent) and drain speed gain is DERIVED, not measured. Real drain speed depends on surface tension and starch; confirm by timing a rinse.
- R5 Dam height 8 mm, tab size and tab position are ESTIMATED and untested with the real pour.
- R6 Food safety of FDM prints (section 7). Not certified; user judgement.
- R7 PETG warp on a 175 mm half disc. Brim and slow cooling help.
- R8 TPU gasket attachment (N1) is unproven and may peel when wet; optional.

## 11. Questions back to the requester

1. **Slicer settings (required question):** what layer height and infill should be used? Proposal if you have no preference: PETG, 0.16 mm layers, 4 to 6 perimeters (the plate is almost all perimeters at 2.4 mm), 20 percent gyroid infill (mostly irrelevant), 5 mm brim if edges lift, elephant-foot compensation about 0.1 to 0.15 mm, no supports. Nozzle 0.4 mm?
2. Which printer, P2S or A1? Either is fine; P2S is preferred for PETG enclosure.
3. Is a TPU gasket (N1) worth the hassle, or skip it?
4. Can you send the section 9 measurements plus a top-down ruler photo of the pot rim?
5. Tilt-and-pour direction (section 9 item 9)?
6. Is the boss's v1 colour (green) a constraint? Any colour is fine functionally; light colours show starch and stains better.

## 12. Deliverables for the Coder (once section 9 is answered)

- `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2.stl` (print pose per section 6, Z up).
- `H:\ClaudeStuff\3d-print-team\outputs\rice_strainer\rice_strainer_v2_fit_coupon.stl` (40 mm arc slice with skirt clearance ladder 0.4/0.6/0.8 mm, plus a small hole-size ladder 1.6/1.8/2.0 mm).
- Optional: `rice_strainer_v2_tpu_gasket.stl` if N1 approved.
- All dimensions in section 5 as named parameters.

## 13. Revision history

- v1, 2026-10-24: first improvement/critique spec for the rice strainer. Moved the prior Lip Ornament v2 spec from this file to `dot_pipeline/specs_lip_ornament.md` so it was not overwritten.
