---
thread: 0or65qdx
agent: codex
title: Independently review a 3D-printable ornament, "Lip Ornament", and repo
project: Lips Ornaments
status: archived
updated: 2026-11-07T21:18:09.890Z
---

# Independently review a 3D-printable ornament, "Lip Ornament", and repo

## You · 2026-10-08 22:46

Independently review a 3D-printable ornament, "Lip Ornament", and report problems. Make no edits to any existing file; write your findings only to H:\ClaudeStuff\3d-print-team\outputs\lip_ornament\codex_review.md. Project: a Christmas ornament of fuchsia lips with white upper teeth and a gold lower grill, built from a Meshy AI model, printed on a Bambu P2S with a 0.4 mm nozzle in PLA (indoor use, colours matter, so it is not PETG). It has seven parts: front shell, back shell (flat seam, tongue-and-groove edge, 5 uneven alignment pegs and sockets so the halves fit one way only), upper teeth insert, lower teeth and grill insert (white and gold bodies), and a printed cap with a loop. Both inserts press-fit onto posts inside the front shell, and the install order is upper insert, lower insert, back shell, cap. Design targets: 0.15-0.25 mm clearance per side on joints, shell walls 2.0-2.4 mm, no printed feature thinner than 0.8 mm, and the cap on the lip's top ridge with the ornament hanging level (the cap moved about 4.5 mm toward the centre of gravity, about 110 g print-weighted at 15% infill). The boss has accepted the Meshy proportions (about 114.3 mm wide, 60.3 mm deep, 96.4 mm tall including the cap). Files are in H:\ClaudeStuff\3d-print-team\outputs\lip_ornament\: 01_front_shell.stl, 02_back_shell.stl, 03_upper_teeth.stl, 04_lower_teeth_grill.stl, 04a_lower_teeth_white_body.stl, 04b_lower_grill_gold_body.stl, 05_cap_printed_loop.stl, 04_lower_teeth_grill_2colour.3mf and 00_assembled_combined_VISUAL_ONLY.stl (view only). The modeler is still finishing the re-export, so the STLs for 01, 02, 03, 04b and 05 are new (22:41-22:42 on 10-08) while 04, 04a and the 3MF may still be older, and build_report.md is still the old 10-07 version. progress.md in the same folder is current, and so are the previous tests at H:\ClaudeStuff\3d-print-team\dot_pipeline\tests.md and verdict.md, which came from an earlier round and are partly stale. Use Python (trimesh, numpy, scipy are installed) with short inline commands, and decimate to about 20k faces for slow checks. Check: (1) every STL is watertight and the right body count, with correct mm units and no inverted normals; (2) the parts do not intersect when assembled, and the clearances on the tongue-and-groove, pegs, sockets, insert posts, insert windows and cap peg are in range; (3) both inserts can slide in along their install path without hitting the front shell flange; (4) wall thickness of both shells and any features under 0.8 mm; (5) printability: orientation, support need, overhangs on the lip and teeth, and any parts too thin for PLA; (6) the centre of gravity relative to the cap axis and the estimated hang tilt; (7) whether the lower teeth rows, the end teeth and the upper and lower midline are consistent (use the PNG close-ups teeth_bare_front.png and teeth_lowerleft_front.png in the same folder). Give a clear verdict (PASS, CONDITIONAL PASS or FAIL) with a prioritised fix list, and say which files were stale or inconsistent.

## codex · 2026-10-08 22:59

**FAIL:** the back-shell groove land measures **0.403–0.601 mm**, below the 0.8 mm minimum. Insert clearances measure **0.046–0.076 mm per side**, below the 0.15–0.25 mm target.

All seven printable STLs pass watertightness, winding and body-count checks. Verified assembled dimensions: **114.228 × 60.280 × 96.386 mm**. Sampled insertion paths are clear. The refreshed STLs and 3MF are consistent; the build report remains stale.

**No files changed.** I could not save `codex_review.md`: the requested destination is outside this session’s writable folder. The detailed review is prepared, but saving requires that folder enabled or authorization to use `codex-workspace`.

Checks used a read-only JavaScript fallback because Python was unavailable; exhaustive collision and thickness validation remains incomplete.
