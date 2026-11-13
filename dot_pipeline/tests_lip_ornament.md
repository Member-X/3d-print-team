# Lip Ornament (Meshy build) - test results (PARTIAL: items 4 and 5 and 6 NOT run by the tester)

Tester run 2026-10-08 on the CURRENT files in outputs/lip_ornament/ (front shell and lower insert re-exported after the end-tooth fix).
Method: trimesh 4.6 / manifold3d / scipy / shapely on the full-resolution STLs. Assembled coordinates were recovered exactly from
00_assembled_combined_VISUAL_ONLY.stl (it is parts 01-05 concatenated; rigid-transform fit error 0.0000 mm). Frame: X right, Y front = -Y, Z up.
All clearances are vector cross-sections or true point-to-surface distances, not the modeler's voxel numbers.

STATUS: the Bash tool was denied (twice in a row) on the script that computes mass, centre of gravity and hang tilt. Nothing below
for mass, CoG, tilt, overhang/support area, or the teeth-gap and midline numbers was measured by the tester. Those items are
marked UNVERIFIED and the modeler's figures are quoted only as claims.

## T1 Manifold / bodies / bounding boxes (print pose, mm): PASS

| File | Faces | Watertight | Winding | Bodies | Volume cm3 | Bounding box (x, y, z) | Notes |
|---|---|---|---|---|---|---|---|
| 01_front_shell | 1,204,936 | yes | consistent | 1 | 49.01 | 114.25 x 81.19 x 43.09 | 19 sliver faces < 1e-6 mm2; Euler -12 (genus 7) |
| 02_back_shell | 504,200 | yes | consistent | 1 | 19.59 | 106.80 x 65.86 x 20.20 | 16 sliver faces < 1e-6 mm2 |
| 03_upper_teeth | 220,488 | yes | consistent | 1 | 29.28 | 83.70 x 25.32 x 30.18 | |
| 04_lower_teeth_grill | 231,180 | yes | consistent | 1 | 28.97 | 93.30 x 25.00 x 27.28 | Euler -2 (genus 2) |
| 04a white | 65,620 | yes | consistent | 2 (L0 and L7 end teeth, by design) | 4.31 | 93.3 x 20.4 x 17.45 | |
| 04b gold | 196,428 | yes | consistent | 1 | 24.65 | 68.63 x 25.00 x 27.28 | |
| 05_cap | 67,552 | yes | consistent | 1 | 2.37 | 21.01 x 27.49 x 21.73 | |

No duplicate faces, positive volume, units are mm (width matches the 114.3 mm target). 04a + 04b = 28.96 vs 28.97. Largest print dimension 114.3 mm (limit 256 mm).
Minor: 35 near-zero-area sliver faces across the two shells; harmless to slicers but should be cleaned.
Assembled envelope: W 114.24, H (lips) 81.19, D 60.29 (z 0..96.39 with the loop). Seam at y = 9.95 (20.2 mm from the back apex).
Envelope vs spec: depth 60.3 vs 48.3 (accepted range 38-51) and overall height 96.4 vs 113-115 are OUTSIDE the spec T3 window. Documented by the modeler as a deliberate Meshy-proportions deviation; needs boss sign-off.

## T2 Assembly (exact, assembled frame)

### Interference, all 10 part pairs (manifold3d boolean): PASS
Intersection volume = 0.0000 mm3 for every pair.

### Seam joint (vector cross-sections at y = 10.5 to 12.5): PASS
- Seam lands: both at y = 9.95. Gap 0.00.
- Tongue to groove side clearance 0.147-0.154 mm per side (design 0.15; window 0.12-0.18).
- Tongue tip (y 12.95) to groove floor (y about 13.25): 0.30 mm.
- 5 seam pegs to sockets 0.137-0.154 mm per side (window 0.12-0.18). Socket floor at y about 13.55-13.6, 0.6 mm of air above the peg tip.
- Land widths: back outer land 1.54-1.59 mm, front tongue 1.60-1.61 mm, back inner wall beside the groove 3.0 mm.
- The tongue is one closed loop. Spec 7 asked for it to stop 6 mm short of the left tip; not an observed problem.
- Keying: peg centres (x,z) = (2.1,60.6) (44.1,26.4) (18.0,11.1) (-18.0,12.6) (-43.5,27.9), minimum spacing 29.7 mm (spec >= 25). No rotation maps the peg set onto itself within 1 mm or even 3 mm (180 deg leaves pegs 17.8-26.9 mm off). The pattern is nearly mirror-symmetric, which does not matter because a shell cannot be mirrored. PASS, one orientation only.

### Insert pegs and sockets: PASS but very tight
- 4 posts (dia 5) with dia-3 pegs: upper (-4.5,57.9), (30.9,60.3); lower (-23.4,17.4), (-0.3,16.8). Different spacing (upper 35.5 mm, lower 23.1 mm), so the inserts cannot be swapped.
- Peg to socket clearance 0.046-0.063 mm per side (0.046-0.086 in the chamfer zone). Spec window 0.03-0.07. That is about 0.1 mm diametral on a printed part: expect to need a reamer or sanding. Coupon required.
- Post top to insert flange: 0.00 minimum, median 0.07, maximum 0.17 mm. Flange rests on the post tops, so glue is mandatory.

### Teeth to front-shell window (true point-to-surface): FAIL against spec 0.20-0.30 mm per side (no overlap)
- Upper insert: minimum 0.170 mm at (39.9, -4.9, 49.8); 229 vertices below 0.20 mm (x -21.6..40.8, z 48.6..54.0).
- Lower insert: minimum 0.133 mm at (36.2, -0.2, 27.4); 215 vertices below 0.15 mm in a cluster at x 36.0..43.1, z 27.2..30.7 (the re-cut window by the right end tooth); 1091 vertices below 0.20 mm.
- The updated build report says the lower insert minimum is 0.20. Measured minimum is 0.133, so the report overstates it by 0.067 mm.
- A 0.13 mm gap on a slip-in part is likely to bind after print shrinkage on holes. Fix: re-cut the window by the lower right end tooth to at least 0.20.
- Upper-to-lower insert minimum gap 0.055 mm (at x -3.5, y -15.4, z 39.0): effectively touching once printed.

### Cap fit
- Cap peg to socket (cap vs front shell minimum) 0.131 mm per side at (-6.2, 5.9, 80.5) (window 0.12-0.18): OK.
- Cap crown (z > 81.3) to front shell >= 1.14 mm; cap to back shell 4.1 mm; cap to upper insert 8.5 mm.

### Install order / swept path (manifold3d translations)
- Back shell withdrawn along +Y with both inserts in place: no collision. PASS (shells can be closed last).
- Cap withdrawn along +Z: no collision. PASS.
- Wrong order (upper after lower): heavy collision (4.9 mm3 at 1 mm of travel, up to 32 mm3). Confirms: upper first, then lower. PASS.
- Each insert withdrawn along +Y against the front shell: FAIL, small but real. Collision volume 0.03 mm3 at 2 mm travel, peak 0.20 mm3 (upper) and 0.15 mm3 (lower) at 4 mm, 0.06-0.08 at 5 mm, zero at 0 and from 6 mm. The modeler reported zero (voxel check). The overlaps are slivers 0.5-1.2 mm across (penetration about 0.3-0.7 mm) at y about 9.4, where the insert flange edge passes the front shell's thickened seam flange:
  - upper insert at x -25.7..-12, z 50.9..58.5
  - lower insert at x -42.6..-39.9, z 33.7..37.2
  The inserts cannot be pushed fully home without about 0.5 mm of interference at those edges unless the flange outline is relieved by about 1 mm there.

## T3 Wall thickness

Back shell (voxel local thickness, 0.25 mm pitch): median 2.19 mm, 5th percentile 1.99 mm (the 2.0 mm wall, grid-quantised). Dome wall effectively >= 2.0. Straight band 3.0 mm. Groove outer land 1.54-1.59 mm (design value 1.55; below 2.0 by design, a listed exception). Nine small clusters flagged at print height z about 6.8 mm are voxel artefacts at the flange block top (mesh sections show 2.7-2.9 mm of solid). PASS.

Front shell (2D sections at x = 34, 40, 46, -20, 0.1 mm raster, plus a 0.15 mm voxel pass at the right mouth):
- Median wall 2.6-4.0 mm; 5th percentile 2.2-2.45 mm; 1st percentile 1.2-2.0 mm. Main walls PASS.
- Thin material below 1.2 mm exists only as small slivers (about 1 x 1.5 mm in section, 0.4-1.2 mm wide) at the mouth interior, y about 0.2-3.4 behind the lip front, e.g. at (x 34, z 55), (x 40, z 28.5 and z 50), (x 46, z 33), (x -20, z 49.7). These are the remains of the cut-away ledge plate between the tooth corners. They are in the black-painted mouth interior and will print as stringy or dropped detail, and may snap off. Cosmetic/minor; the ledge fragments are below the 0.8 mm absolute floor.
- Insert flange 4.0-5.0 mm thick (y 4.15..8.95): PASS by construction.
- Gold teeth behind deepest dome point: NOT MEASURED.
- Neck boss, 14 mm square around a 6.3 mm AF socket: wall about 3.9 mm to the boss faces (not measured to the shell skin).

## T4/T5 Cap and loop (sections of 05_cap, assembled frame)
- Peg: 6.0 mm AF truncated diamond, section area 31.9 mm2, z 68.9..81 (12.1 mm long).
- Crown flutes: 8-9 flute pieces per section, each 1.6-2.2 mm minimum inscribed diameter (spec >= 1.2 mm crown). PASS.
- Ring: hole 7.36 x 7.32 mm (spec ID 7.0), top bar 2.8 mm thick (z 93.6..96.4), legs 3.0-3.05 mm wide with 15.3-16.0 mm2 section each (30.6 mm2 total at the narrowest height z = 88.5).
- Narrowest load path in tension: 30.6 mm2 (two legs). Stress at 150 g (1.47 N): 0.05 MPa; at 400 g static: 0.13 MPa. Ring bending from a hook at the top (R = 5 mm, d = 3): about 1 MPa at 150 g. Even with a 10x factor this is far below the ~20 MPa interlayer figure for PLA, and the ring is printed flat (ring plane on the bed), so it is loaded along the perimeters. PASS for the loop itself.
- The real weak link is not the loop but the glued cap joint. The peg/socket is a slip fit (0.13 mm per side) epoxied into a front-shell boss; the whole ornament's weight (by the modeler's figures 124-160 g) hangs on that epoxy joint and the 2.4 mm shell skin. Not testable here; needs the physical 400 g static hang from spec 10.
- Loop section is closer to 3.0 mm wide by a larger out-of-plane depth than the 3 x 3 round in the spec; not an issue.

## T6 Print orientation and overhangs: PARTLY CHECKED (geometry only, no slicer run)
- Orientation from the STL poses: shells seam-down (front shell lowest contact = tongue and peg tips at z = 0; back shell flat seam face), inserts flange-back down, cap on its side with the ring flat on the bed. These match the spec.
- Not measured by the tester: overhang area and support need. The modeler's claim: front shell 483 mm2 of 16,740 mm2 past 45 deg (357 in the 0.3 mm seam chamfer band, 126 on hidden lip undersides); back shell 0. The front shell stands on a 1.6 mm tongue ring plus five 3 mm pegs, so the 5 mm seam land beside the tongue bridges about 1.7 mm per side (rough underside).
- The mouth-side insert posts (dia 5) and the cap boss hang inside the front shell when printed seam-down and need interior supports, as the spec expected.

## UNVERIFIED by the tester (tool access was denied)
- Mass and total: modeler claims 159.6 g solid and about 124 g with infill (target 70-85 g). From the tester's volumes alone (solid): 61.0 + 24.3 + 36.3 + 35.9 + 2.9 = 160.4 g. (Arithmetic from the measured STL volumes.) The 124 g figure assumes about 50% effective insert infill and was not checked.
- CoG and hang tilt: modeler claims CoG (4.3, -0.6, 39.1), 4.9 mm right of the cap axis (spec <= 2.0 mm), tilt about 5 deg right side down (spec target 9-15 deg total, +/-3 deg of the design pose), nod -1.5 deg. Loop hole centre from the tester's section is x = -0.61, which agrees with the modeler's cap axis at x = -0.6.
- Teeth: gaps between neighbours 0.295-0.305 mm and midline difference 0.000 mm are the modeler's numbers; not remeasured. The screenshots were not reviewed by the tester in this pass.
