# Shaped boxes + lids: build recipes v2 (matches the approved script, 2026-12-17)

Sizes in mm. Layerling axes: x = width, z = depth (front/back), y = up. UI names in quotes are what the narration says.
Order in the video: hexagon, round, heart, capsule, star, triangle.

1. Hexagon box (purple #8b5cf6)
   - "Polygon", "Sides" 6. Size 130 W x 150 D x 50 H (regular: flats left/right, points front/back). "Flat side in front" OFF (shown, not changed).
   - "Hollow": wall 2. "Even grid": 2 across, 1 along (6 compartments). "Divider thickness" 1.6. "Divider height" 38.
   - Lid: "Push in", "Hinge", "Hinge side" Left, pin diameter 3, "Print the pin too" on, "Latches" 1, "Kind" Clips (lands on the right flat).
2. Round twist box (green #10b981)
   - "Cylinder" 100 x 100 x 60. "Hollow" wall 2.4. NO dividers.
   - Lid: "Bayonet", 3 lugs (default), "Detent" (default on, pointed out), "Flip-top" on, "Opening" 20.
3. Heart box (pink #ec4899)
   - "Decorative outlines" > Heart, 140 W x 130 D x 40 H. "Hollow" wall 2.4.
   - "Even grid": 1 across, 0 along (one wall down the middle). Divider height "Flush".
   - Lid: "Push in", "Magnets in the corners" on (4 pockets, 6 x 2 default; check where they land). "Labels for the compartments": Outside, "HIS" / "HERS".
4. Capsule pencil box (blue #0ea5e9)
   - "Capsule" 240 L x 80 W x 40 H. "Hollow" wall 2.
   - "By hand": "Remove all walls", add ONE "Wall" across the full length (two long lanes). Divider height 25.
   - Lid: "Push in", "Hinge" at the back, pin 3, "Print the pin too", "Latches" 1, "Kind" Hook clasps (hook on the box, stud on the lid).
5. Star box (yellow #eab308)
   - "Star": type size 170 x 170 x 40 FIRST, then "Inner dimension" 20 -> 55, "Outer fillet" 8, "Inner fillet" 6.
   - "Hollow" wall 2. "Even grid" 1 + 1. "Divider height" 30.
   - Lid: "Over the top", "Click bumps" on.
6. Triangle box (red #ef4444)
   - "Polygon", "Sides" 3, 180 W x 156 D x 40 H (not "Roof", it lies on its side).
   - "Hollow" wall 2. "By hand", "Remove all walls"; one wall from the middle of the back toward the center, two more from there out to the sides (drag one end of each off its line so they slant). Divider height "Flush". (Slant is an offset in mm in the source: never say degrees.)
   - Lid: "Push in". Then the "Split" tool on the lid, once along each wall (rotate the cut to match). Front section comes out in 2 halves: select both, "Group". = 3 lids.
   Old MCP recipe for reference: walls z at 88 from 0 to 51; x at 51 from 88 to 140 slant 30; x at 81 from 36 to 88 slant -30; lid split x at 190, then y rotZ 30 / -30 at -73.35, y rotZ 30 at 116.65.

Christmas stocking gift box: its own Short (released), samples/lids/stocking-gift-box.lyl.
Notes: dividers clip to curved and slanted walls by themselves on every shape. None print-tested yet.
