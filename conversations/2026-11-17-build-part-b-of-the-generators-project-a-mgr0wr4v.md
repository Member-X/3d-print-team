---
thread: mgr0wr4v
agent: codex
title: Build Part B of the "Generators" project, a real jewelry generator for
project: Generators
status: open
updated: 2026-12-13T19:27:48.256Z
---

# Build Part B of the "Generators" project, a real jewelry generator for

## You · 2026-11-17 15:42

Build Part B of the "Generators" project, a real jewelry generator for OwensDev, written from scratch (do not copy any third-party page). Working folder is H:\ClaudeStuff\3d-print-team; use relative paths only (never cd to an absolute or /h/ path, never chain cd, delete nothing). Make a standalone single-file, no-CDN page that works offline, using three.js loaded from a local copy at H:\ClaudeStuff\agents-hq-local\public\namesign\libs\three.core.js (read how namesign.html imports it and reuse that pattern; do not put libraries in outputs/Generators). Page styled like H:\ClaudeStuff\agents-hq-local\public\pricer.html and honoring ?theme=dark&embed=1. Tools: (1) Ring: US size 3 to 15 mapped to inner diameter (size 7 = 17.3 mm), band width 2 to 12 mm, thickness 1.2 to 4 mm, optional engraved or raised name or initial on the outside, comfort-fit profile option. (2) Pendant: shape (circle, rounded rectangle, heart, oval), width 15 to 60 mm, thickness 2 to 6 mm, optional raised name or initial text, with an integrated bail loop. (3) Bail: standalone bail with inner hole diameter 2 to 8 mm, width, thickness. Live 3D preview with orbit, a printable-size readout in mm, a warning when walls fall below 1.2 mm, and Export STL (binary) and Export 3MF (zip with 3D/3dmodel.model, millimeters, written with a tiny built-in zip writer, no libraries). Draft file: outputs/Generators/review/jewelrygen_v1_draft.html. Keep ONE regenerate script in outputs/Generators/recipe (it may be a node or python script that builds the html and also runs a headless check that the exported STL and 3MF are watertight and the ring inner diameter matches the size within 0.1 mm). Scratch and one preview screenshot go in outputs/Generators/_work. After the draft exists, install a copy to H:\ClaudeStuff\agents-hq-local\public\jewelrygen.html and add a 'Jewelry Generator' button to public\index.html matching how the 'Prompt Studio' button opens promptstudio.html (read it first, edit minimally, back up index.html into outputs/Generators/_work first). Append a short dated section to outputs/Generators/notes.md with measured numbers; no other .md files. Do NOT deploy or publish anything.

## codex · 2026-11-17 15:55

Built and verified the jewelry generator draft.

- [Page](review/jewelrygen_v1_draft.html)
- Keep script: `recipe/build_jewelrygen.cjs`
- Keep preview: `_work/jewelrygen_preview.png`

**VERIFIED:** All nine test cases passed STL/3MF watertightness checks. Default ring: **21.298 × 21.299 × 6.000 mm**, bore **17.295 mm**, volume **723.940 mm³**, sampled wall **1.998 mm**.

Fine lettering needs slicer inspection. Measurements and assumptions are recorded in `notes.md`.

**Installation blocked:** `public` is outside the permitted writable folder. Backup and `_work/jewelry_index.patch` are prepared. Nothing published.
