---
thread: 17w0x3af
agent: sub:meigen-ai-design/image-generator
title: Clean up a REAL product photo into an Etsy product image without chang
project: Grinch Pole Ornament
status: archived
updated: 2026-12-13T19:27:48.250Z
---

# Clean up a REAL product photo into an Etsy product image without chang

## You · 2026-10-26 11:20

Clean up a REAL product photo into an Etsy product image without changing the product itself. Source: H:\ClaudeStuff\agents-hq-local\data\uploads\o3jlbx8u-PXL_20261026_143218529.MP.jpg (two ornaments seen from the back with blank signs). Keep BOTH ornaments, crop out the curved white backdrop edges, window glare, wall and black table. Place them centered on a clean seamless white to very light warm-gray studio background with soft natural contact shadows, landscape 2400x1800, ornaments filling about 75 percent of the height, even soft lighting, gently correct white balance so whites look white and red and green stay true, mild sharpening. Do NOT redraw, restyle, repaint or regenerate the ornaments, and do NOT alter shapes, colors or print texture; this is a retouch of a real photo that must stay honest. Save as H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\review\product_back_v1_draft.png.

## Image Generator · 2026-10-26 11:23

I made the cleaned-up back-view product photo of both ornaments. It's an actual retouch of your photo: no AI generation was used, and nothing on the ornaments was redrawn.

**Output:** `review\product_back_v1_draft.png`, 2400x1800 landscape.

- **Composition:** both ornaments are centered and fill 1350 px of height (75%). The curved backdrop edges, wall, window glare and black table are gone. The background runs from white at the top (250–253) to a very light warm gray at the bottom (about 233).
- **Lighting and color:** one smooth correction measured from the backdrop evens the lighting and fixes white balance. Whites now look white, and the red, green and brown stay true. Bright snow fades out smoothly instead of blowing out.
- **Shadows and sharpening:** the real contact shadows under the snow bases come from the photo, with a faint extra soft shadow added under each base. I applied mild sharpening after scaling.

**Things to check:**
- **Softness:** the source photo is only 1506x847, so the ornaments had to be enlarged about 3x. The print texture is softer than a native high-res shot would be, and a higher-resolution reshoot would look noticeably sharper.
- **Left base tint:** it has a slight pink tint, which is in the original photo. I didn't paint over it.
- **Hooks:** they're white on white, so they don't stand out much.
- **Faint edge:** at full zoom, a very faint edge of the retouched area may show near the upper left.

**Files worth keeping:**
- `review\product_back_v1_draft.png`: the deliverable.
- `recipe\product_back_retouch.py`: the script that regenerates it.

`_work\product_back_mask_v1.png` and `_work\src_crop_check.png` are scratch files from a first try that didn't work and aren't needed. I added a dated entry to `notes.md` with the method and measured numbers.
