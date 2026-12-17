---
thread: gvet8y5x
agent: codex
title: Write ONE Python script (Pillow and numpy only, run with python -I, do
project: Grinch Pole Ornament
status: archived
updated: 2026-12-13T19:27:48.251Z
---

# Write ONE Python script (Pillow and numpy only, run with python -I, do

## You · 2026-10-26 13:55

Write ONE Python script (Pillow and numpy only, run with python -I, do NOT pip install anything and do NOT use any AI or generative model) at H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\recipe\make_product_images.py that turns two existing transparent-background cutouts of a real 3D-printed Christmas signpost ornament into clean Etsy product images, then RUN it. Inputs (read-only, never modify): (1) H:\ClaudeStuff\agents-hq-local\data\uploads\7gxeudkx-download-removebg-signpost-3.png (single ornament, front view, about 390x670 RGBA); (2) H:\ClaudeStuff\agents-hq-local\data\uploads\abm1r920-download-removebg-signpost-5.png (two ornaments side by side, rear and front, about 650x370 RGBA). Rules: keep the original pixels, no redrawing, smoothing, sharpening-by-AI or recoloring of details; only do these steps in order: (a) crop to the alpha bounding box with a small margin; (b) gentle white-balance correction using the white snow/base pixels (bright, low-saturation, alpha>250) as the reference so whites look white instead of cream, applying the per-channel gain only partially (cap each gain between 0.9 and 1.12) and do not oversaturate; (c) enlarge with LANCZOS only as much as needed and report the exact scale factor used, never more than 4x; (d) composite onto a seamless pure white (255,255,255) background; image 1 is square 2000x2000 with the ornament height about 80 percent of the frame, centered with the loop and base fully inside; image 2 is landscape 2400x1800 with both ornaments centered and about 70 percent of the frame height; (e) add a soft natural contact shadow under each base (blurred dark ellipse, opacity about 25 percent, Gaussian blur radius about 2 percent of image width) so nothing floats; (f) light mild unsharp mask only (radius 1.2, percent 40, threshold 3) after enlarging. Save results as PNG to H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\review\product_front_v2_draft.png and H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\review\product_pair_v2_draft.png. Put any logs or intermediates in H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\_work and do not leave scratch files elsewhere; never name a file final or approved and do not delete anything. Then append a short dated section to H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\notes.md (read it first, keep existing content, do not create other .md files) with the input sizes, scale factors, white-balance gains and output sizes. In your reply say plainly whether the images look soft because of the enlargement, and list the files you created. Honesty note: the product is a real photo and must stay faithful; if you cannot do it without altering details, say so instead of guessing.

## codex · 2026-10-26 13:58

Created and reran the script with `python -I`; outputs were identical. No AI used; source files remain unchanged.

- `review/product_front_v2_draft.png` — VERIFIED 2000×2000.
- `review/product_pair_v2_draft.png` — VERIFIED 2400×1800.
- `recipe/make_product_images.py`
- `_work/product_images_v2_log.json`

Appended measurements and white-balance gains to `notes.md`.

Both use exactly **4× enlargement and visibly look soft**. The cap limits frame occupancy to approximately 76% and 58%, below the requested targets. Original lettering and product details remain photo-derived.
