# Drawer set r01: knives + cutlery (Layerling)

Drawer inside: 19" × 19½" (483 × 495 mm). The drawer sides are about 7 cm tall (ruler photo 2026-11-22: video-scripts/_photos/PXL_20261122_174854496...jpg). Height rule: nothing in the set, knives included, goes above 70 mm, so the drawer closes whatever space the cabinet has above it. Set footprint: 479 × 491 mm (2 mm play each side).

| File | Size (mm) | Notes |
|---|---|---|
| knife-block-left.stl | 150 × 200 × 30 | slots 1-5. Slot 1 is 7 mm wide, for the knife with the sheath. The others are 4 mm. |
| knife-block-right.stl | 150 × 200 × 30 | slots 6-10 |
| cutlery-tray-back.stl | 179 × 245.5 × 45 | 3 compartments, 2 mm walls |
| cutlery-tray-front.stl | 179 × 245.5 × 45 | 3 compartments, finger scoop on the front wall |
| bow-tie-key-print-6.stl | 20 × 16 × 12 | **print 6**. Each key drops into the pockets on both sides of a seam. |
| joint-test-blocks.stl | 2 × (40 × 30 × 30) | **print first.** Two small blocks, each with one half-pocket cut the same way as the real set (0.2 mm gap). Print them with 1 key from bow-tie-key-print-6.stl. |
| drawer-set-r01.lyl | | the Layerling project (the test blocks sit off to the side at x 280-352) |

Joint test 1 result (2026-11-22): too loose, about 1 mm gap at the seam. Cause: the 16→10 mm bow tie flares only about 17°, so the 0.2 mm side gap turns into about 0.7 mm of slide per half (1.4 mm in total on paper).
Joint test 2 (joint-test-2-AB.stl, project joint-test-2.lyl): a steeper bow tie, 20 mm wide with an 8 mm neck, 10 long per half (about 31°). Pair A has a 0.10 mm gap, pair B 0.15 mm, with the letter engraved on the left block. Prints 2 keys. The winner's shape and gap go into every pocket and key of the full set; check that the wider pockets still fit inside the tray posts.

Joint test 2 result (2026-11-22, photo _photos/PXL_20261122_234139250): still loose, A (0.10) better than B (0.15). Goal: snug enough that lifting one section carries the other (friction is all that holds it vertically). Footage: footage/joint-test-2 (joint-test-2-lapse.mp4).
Joint test 3 (joint-test-3-keys-1-2-3.stl, project joint-test-3-keys.lyl): keys only, reuse the A blocks. Same 20/8 shape, keys made bigger: key 1 = 20.1/8.1 (0.05 gap left in an A pocket), key 2 = 20.2/8.2 (no gap), key 3 = 20.3/8.3 (0.05 squeeze). Number engraved on top. Pick the biggest key that still presses fully down by hand; its effective gap goes into the full set.

Joint test 3 result (2026-11-22): key 3 in the A pocket fits snug and holds the other block when one is lifted. That fit is now in the full set.

## r04 (current, print-files/r04/ + drawer-set-r04.lyl, layout-r04.png): keys underneath
User asked (2026-11-23) for the joining clips to go underneath, and picked flat keys under the floor for the trays and the knife block.
- Trays: the posts inside are gone, so every compartment is fully clear. The tray floor is now 8 mm thick (gridfinityFloorHeight 8, was 1.2); the inside is 6.8 mm shallower (about 37 mm deep, plenty for flatware). Two half bow-tie pockets are cut into the underside at the middle seam.
- Knife block: the same pockets moved from the top to the underside (2 for the join, 2 on the right edge kept for a third tray).
- Pockets: 20 mm wide, 8 mm neck, 10 long per half, 0.10 gap, 6 mm deep from the bottom (6.1 cut from -0.1).
- Key: bow-tie-key-flat-print-4.stl, 20.3 / 8.3 like test key 3 but 5.8 mm tall (was 12), so it sits 0.2 mm inside the pocket and never lifts a part off the drawer floor. Print 4 plus a spare or two.
- To assemble: set the parts upside down side by side, press the keys into the pockets, turn them over and set them in the drawer. The drawer floor keeps the keys from falling out.
- Hold when lifted: the key is half as tall as test key 3, so it has about half the gripping surface. Worth a quick lift test after printing.
- Print check: no thin walls, nothing floating. The 20 mm pocket ceilings print as short bridges; no supports needed.
- Slice check (trimesh): trays solid to 8 mm, 2 pockets each at 3 mm height; knife block L 2 pockets, R 4.

## r03 (superseded by r04, print-files/r03/ + drawer-set-r03.lyl): trays side by side
User asked (2026-11-22) for the two cutlery trays to connect side by side. The right-hand strip beside the knife block is only 179 mm wide, so the trays now run across the whole front:
- Knife block (2 halves, J1 joint) stays at the back-left, blades pointing back. The longest knife's handle reaches about 66 mm past the block's front edge.
- Cutlery tray LEFT and RIGHT: 239.5 x 170 x 45 mm each, side by side across the front (z 75.5 to 245.5, about 9 mm clear of the handle tips). 3 rows each running left to right, so forks and spoons lie sideways (inside length about 235 mm), finger scoops on the front side of every row.
- J2 (new): the trays join at the middle seam with 2 keys, posts 14 x 24 inside each tray. Their pockets now run up to the top of the 45 mm walls so the key drops in from above (in r02 the tray pockets stopped 14 mm below the top, so no key could get in).
- Back-right corner (about 179 x 320 mm) is free for a third tray later; the knife block's right-edge pockets stay ready for it.
- Keys: 4 (2 for the knife block, 2 for the trays): bow-tie-key-print-4.stl, the key 3 size. Print a spare or two.
- Print check: no thin walls, nothing floating, no overhangs on the trays.
r02 is kept for the record; print r03.

## r02 (superseded by r03, print-files/r02/ + drawer-set-r02.lyl): the joint fix
Every pocket is a 20 mm bow tie with an 8 mm neck, 10 long per half, 13 deep, 0.10 mm gap (as test block A). The key (bow-tie-key-print-6.stl, print 6) is 20.3 wide with an 8.3 neck, 12 tall (as test key 3), so it presses in about 0.05 mm tight per side. Walls checked: 1.9 mm of post beside each tray pocket, 2.9 mm between a knife-block pocket and the nearest slot; no thin walls in the print check. The old 16 mm test blocks are removed from the project. The r01 files below are kept for the record; print r02.

Joint test: put the blocks side by side and press the key down into the pocket from the top. A good fit goes in with firm thumb pressure, sits flush, and the blocks don't wiggle apart. If it's too tight, change the pockets' dovetailClearance to 0.25 or 0.3. If it's loose, change it to 0.15. Then export again.

Layout, seen from above with the drawer front at the bottom:
- The knife block sits back-left, with the blades pointing to the back. The handles stick out over the open front-left area.
- The two cutlery trays fill the right side, one behind the other.

Joints. Each pocket is 13 mm deep from the top, and the gap is 0.2 mm per side.
- J1: the two knife block halves.
- J2: knife block right ↔ back tray. The tray has posts inside its left wall to hold the pockets.
- J3: back tray ↔ front tray. Both trays have posts at the seam.

Each joint uses 2 keys.

Knife blades stand edge-down on a 2 mm floor. The slots are 28 mm deep and 196 mm long, with a closed back end and an open front.

Estimate (PLA, 15% infill, 2 walls): about 930 g in total.
