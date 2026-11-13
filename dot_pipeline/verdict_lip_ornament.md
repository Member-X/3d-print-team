# Lip Ornament (Meshy build) - verdict

## STATUS: NOT TESTED on the final (stage 9) files. No verdict for the reworked build.

The previous provisional verdict (CONDITIONAL PASS, 2026-10-08) applied only to the pre-rework files and is superseded.
The tester's Bash access was denied on every attempt in the final re-test pass, so none of the 7 requested checks was run on the reworked files.
Denied command forms in this pass:
1. `cd /h/ClaudeStuff/3d-print-team/outputs/lip_ornament && ls -la --time-style=long-iso *.stl *.3mf *.md | awk '{...}'`
2. `cd /h/ClaudeStuff/3d-print-team/outputs/lip_ornament && python - <<'EOF' ... EOF` (trimesh watertight / body count / 3MF check)

Nothing in dot_pipeline/tests.md describes the final files. It records the pre-rework build, and its numbers (e.g. window clearance 0.133 mm, install interference, 160 g solid) must not be used for the final parts.

## Modeler claims that remain UNVERIFIED by the tester
- Window clearance 0.33 mm minimum; install path with 0 hits; tongue 0.142-0.156, shell pegs 0.136-0.161, cap peg 0.139-0.164 per side.
- Front wall 2.1 mm (the report itself says it was not re-measured after the change); 8 faces under 0.8 mm.
- Print mass 109.2 g, solid 154.0 g, CoG 0.15 mm from the cap axis, tilt 0.16 deg.
- Upper posts moved to (9.0, 59.8) and (33.0, 59.5); upper post cantilever about 29 mm long with dia-3 pegs.

## Points to watch when the tests are run
- The modeler's mass figures at 15% infill are estimates, and the tilt of 0.16 deg is for the infill-weighted model; the solid model gives 0.70 deg. Both would pass the spec if confirmed.
- Insert peg clearance stays 0.045-0.065 mm per side (tight press fit on silk PLA); coupon needed.
- The top seam peg boss is about 2.3 mm from the cap neck boss (spec 3 mm), and the cap moved 4.5 mm toward the centre, so check that region first.
- The 29 mm long dia-5 posts carrying dia-3 pegs are the brittlest feature in the design in PLA.

## To finish
Re-enable Bash for Python (or have the coordinator run the earlier scripts), then re-run the 7 checks on the current STLs and the 3MF.
