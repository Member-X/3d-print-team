# Shaped boxes + lids: build recipes (from the 2026-12-16 Layerling MCP builds)

Sizes in mm. Layerling axes: x = width, z = depth (front/back), y = up. "dividerWalls" = hand-placed walls (Hollow > dividers by hand).

1. Triangle box (red #ef4444)
   - create_shape polygon, sides 3, 180 x 156 x 40
   - hollow: thickness 2, divider 1.6, walls by hand:
     z at 88 from 0 to 51; x at 51 from 88 to 140 slant 30; x at 81 from 36 to 88 slant -30
     (an even grid leaves slivers in the corners, so 3 walls by hand, two of them slanted 30 deg)
   - make_lid plug
   - lid split into 3 sections along the dividers: split x at 190, then y rotZ 30 / -30 at -73.35, y rotZ 30 at 116.65; group the two front halves -> "Lid section front", plus back left + back right
     (Layerling's "lid per compartment" only splits in rows, so this is done with Split)
2. Hexagon box (purple #8b5cf6)
   - polygon, sides 6, 150 x 130 x 50
   - hollow: thickness 2, dividersX 2, dividersZ 1, divider 1.6, divider height 40
   - make_lid plug, hinge LEFT, 1 latch, style clip, latch width 16
     (hex has points front/back, so the latch needs a flat side: hinge left, clip right)
3. Round twist box (green #10b981)
   - cylinder 100 x 100 x 60
   - hollow: thickness 2.4, dividersX 1, divider 1.6, divider height 45
   - make_lid bayonet, 3 lugs, flip top on, opening 20, thickness 2.4, top edge round
     (PETG suggested for the flip-top's flap hinge)
   - (alt seen earlier: cylinder 120x120x50 with a screw lid)
4. Heart box (pink #ec4899)
   - heart 140 x 130 x 40
   - hollow: thickness 2.4, divider 1.6, one wall by hand: z at 67.6 from 0 to 125.2 (splits left/right)
   - make_lid plug, magnets on, thickness 3, labels outside "HIS" / "HERS"
5. Pill pencil box (blue #0ea5e9)
   - slot 220 x 80 x 40
   - hollow: thickness 2, divider 1.6, divider height 25, walls by hand:
     z at 45 (0-76), z at 171 (0-76), x at 38 from 45 to 171 (two round end cups + middle split lengthwise)
   - make_lid plug, hinge back, 1 latch, style hook
6. Star box (yellow #eab308)
   - star 170 x 170 x 40, settings starInnerSize 55, starOuterFillet 8, starInnerFillet 6
     (default star points are too thin for walls)
   - hollow: thickness 2, dividersX 1, dividersZ 1, divider 1.6, divider height 30
   - make_lid cap, click bumps on, depth 8 (10 click bumps)
7. Christmas stocking gift box (seasonal): samples/lids/stocking-gift-box.lyl, outline SVGs in samples/lids/.

Notes: dividers clip to curved and slanted walls by themselves on every shape. None print-tested yet.
