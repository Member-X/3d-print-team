---
thread: 9ihnpf47
agent: sub:meigen-ai-design/image-generator
title: Clean up a REAL product photo into an Etsy product image without chang
project: Grinch Pole Ornament
status: archived
updated: 2026-11-07T21:18:09.895Z
---

# Clean up a REAL product photo into an Etsy product image without chang

## You · 2026-10-26 11:20

Clean up a REAL product photo into an Etsy product image without changing the product itself. Source: H:\ClaudeStuff\agents-hq-local\data\uploads\h6xnxygb-PXL_20261026_143155357.MP.jpg. Use ONLY the RIGHT-hand ornament (white raised text on four signs, front view) and crop out the left ornament, the black table, window glare and wall. Cut the ornament out and place it centered on a clean seamless white to very light warm-gray studio background with a soft natural contact shadow under the snow base, square 2000x2000, ornament filling about 80 percent of the height, even soft lighting, gently correct white balance so whites look white and the red and green stay true to the real colors, mild sharpening. Do NOT redraw, restyle, repaint or regenerate the ornament, do NOT change sign text, shapes, colors or print texture, and do NOT add props; this is a retouch of a real photo that must stay honest. Save as H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\review\product_front_v1_draft.png.

## Image Generator · 2026-10-26 11:25

I made the front product image from your real photo: `review\product_front_v1_draft.png`, 2000 × 2000. It's a retouch, not AI. Every pixel of the ornament comes straight from the photo, and the sign text, shapes, colours and print texture are unchanged.

- **What's in it:** only the right-hand ornament (front view, white raised text). The left ornament, black table, window glare and wall are all gone.
- **Size in frame:** it fills 80% of the height (1600 px) and is centred.
- **Background:** white at the top, fading to a very light warm gray, with a soft shadow under the snow base. No props.
- **Lighting and colour:** I used the white backdrop as a reference for white and evened out the light from that one measurement. The snow base now reads near-white. The red and green keep their real hue, and are about 25% brighter because the lighting is now even.
- **Cutting out the snow:** the snow on the signs is the same gray as your backdrop in this photo, so the computer couldn't tell them apart by colour. I traced the snow base and the cap outlines by hand and cut with a slightly wide edge. The leftover backdrop inside that edge blends into the new background, so nothing shows.

**Things to check:**
- **Softness:** the uploaded photo is only 1506 × 847, so the ornament had to be enlarged 3.35 times. It looks soft and shows some compression blockiness when you zoom in. The full-size original from your phone would give a much sharper result with the same script.
- **Faint whites:** the loop and snow are white on a white background, so they look faint. That's true to the real print. The light peach tints on the base are real reflections from the red signs.
- **"GRINCHMAS WAY":** the third sign says this. Earlier you wanted Grinch and Seuss words kept out of listing photos, but this brief said not to change the text, so I left it. You may want a print with different text for the listing.

I added a dated section to `notes.md` with the measurements.

Worth keeping:
- `review\product_front_v1_draft.png`, the deliverable
- `recipe\product_front_retouch.py`, which rebuilds it from the photo
- `_work\product_front_v1_mask_overlay.png`, the cut-out outline drawn over the original

The other images in `_work` are just inspection crops.

The recipe folder now holds three scripts: other agents saved `product_back_retouch.py` and `product_angle_retouch.py` there for the other two photos. That's more than the one-script rule, so you may want to decide how to handle it.
