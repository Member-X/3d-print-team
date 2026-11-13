---
thread: 0jtd1m42
agent: sub:meigen-ai-design/image-generator
title: Clean up a REAL product photo into an Etsy product image without chang
project: Grinch Pole Ornament
status: archived
updated: 2026-11-07T21:18:09.896Z
---

# Clean up a REAL product photo into an Etsy product image without chang

## You · 2026-10-26 11:20

Clean up a REAL product photo into an Etsy product image without changing the product itself. Source: H:\ClaudeStuff\agents-hq-local\data\uploads\ygkvzyvx-PXL_20261026_143206127.MP.jpg (two ornaments at an angle showing the arms and depth, blank signs). Keep BOTH ornaments, crop out the curved white backdrop edges, window glare, wall and black table. Place them centered on a clean seamless white to very light warm-gray studio background with soft natural contact shadows, landscape 2400x1800, ornaments filling about 75 percent of the height, even soft lighting, gently correct white balance so whites look white and red and green stay true, mild sharpening. Do NOT redraw, restyle, repaint or regenerate the ornaments, and do NOT alter shapes, colors or print texture; this is a retouch of a real photo that must stay honest. Save as H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\review\product_angle_v1_draft.png.

## Image Generator · 2026-10-26 11:25

I made the angled product image from your real photo, and no AI generation was used. Nothing on the ornaments was redrawn; their pixels come straight from the photo.

**Output:** `review\product_angle_v1_draft.png`, 2400×1800 landscape, with both ornaments centered.

- **Size in frame:** the ornaments are 1350 px tall, hook top to base bottom, which is 75% of the height.
- **Cleanup:** the curved backdrop edges, wall, window glare and black table are gone. The background runs from white at the top (252–253) to a very light warm gray at the bottom (about 231–238). Near the ornaments it stays within about 5 levels of that clean gradient, so no edge should show.
- **Lighting and color:** I measured the backdrop's lighting and divided it out across the whole image, the same way as the back-view photo. That one even step makes the lighting uniform and fixes the white balance. The red and green keep their true color because nothing was recolored in one spot only.
- **Shadows and sharpness:** the real contact shadows under the bases are kept, with a faint soft shadow added under each one. The image has mild sharpening.
- **Limits:** the source photo is only 1506×847, so the image is enlarged about 2.8× and fine print texture looks a bit soft. A higher-resolution reshoot would look sharper. The right ornament's hanging loop and snow cap are white on white with little contrast, the same as in the original photo.

I added a dated section with the measured numbers to `notes.md`.

**Worth keeping:**
- `recipe\product_angle_retouch.py`: the script that recreates the image.
- `_work\angle_inspect.py` and `_work\angle_inspect.png`: the gridded zoom I used to measure the ornaments.
