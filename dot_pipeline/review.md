# Lip Ornament (Meshy build) - final review

Reviewer: independent review of the stage-9 files (7 STLs + 3MF), 2026-10-08.

## DECISION: APPROVE WITH CONDITIONS (gated)

This is not a clean approval. The first two conditions are hard gates that must be met before the full front shell is printed. The design looks right and the modeler's numbers hold together. The fit-critical clearances are still ESTIMATED (never printed), and the final files have not been independently tested. Under the team rules, an ESTIMATED fit dimension is a blocker for a final sign-off. I am turning that blocker into a gate: the cheap parts can be printed now, and the expensive shell must wait for the test results.

No marketing render was made, because this is a gated approval and not a final one. The render is produced only once the conditions clear, and it must come from the real geometry.

## What I could and could not check

Verified myself:
- I read the spec, build report, progress log, tests.md and verdict.md.
- I viewed 12 images against the boss's Meshy reference, the original photo, concept-front-r2 and brief.md.
- I re-did the arithmetic in the report:
  - Part volumes sum to 124.19 cm3. At 1.24 g/cm3 that is 154.0 g solid, which matches the report.
  - The per-part print estimates sum to 109.1 g, which matches 109.2 g.
  - Tilt = offset / 54 mm: 0.66/54 = 0.70 deg, 0.15/54 = 0.16 deg, nod 1.17 and 0.72 deg. All consistent.
- Photos only: the teeth look aligned, with a matched midline. Both ends of the lower row show a white tooth. The six gold teeth are single smooth teeth with only vertical separations. No horizontal split is visible.
- Photos only: the cap sits on the upper-lip ridge, left of the cupid's-bow dip.

Could NOT verify:
- My Bash/Python was denied, so I ran no trimesh or geometry checks of my own. The watertight, single-body, bounding-box and volume facts are the coordinator's trimesh check.
- Not independently measured by anyone on the final files:
  - the clearances (window 0.33, tongue 0.15, pegs, cap peg);
  - the install-path result of 0 ray hits;
  - the front wall thickness after the 2.4 to 2.1 mm change (the report says so itself);
  - the exact mass and centre of gravity;
  - the overhang and support area on the final shells.
- There is no slicer run. Print time and support volume are my estimates only.
- codex_review.md does not exist yet, so there was no second-model review to compare against.
- Track record: in the previous test round the tester found the modeler's claims were too good. The report said window clearance was 0.20 mm and measured 0.133. The report said there were 0 install collisions and the tester found interference. The modeler has since fixed both. Even so, treat the new numbers as claims until a second tool re-measures them.

## Question 1: Business fit - PASS

- It looks like the boss's Meshy reference. Lip shape, sneer, tooth rows, cap position and loop all match.
- The built teeth are more natural and more aligned than the Meshy teeth.
- It drifts from concept-front-r2 in these ways:
  - The lips are fuller and deeper (60.3 mm deep against the concept's 48.3).
  - The gold teeth are boxier and less glossy-looking (a print, not a render).
  - The loop is chunkier.
  - The boss accepted the Meshy proportions, and the teeth follow his feedback and teeth_reference.png. Not a concern.
- The 0.3 mm tooth gaps and the 0.10 mm upper-to-lower gap are below a 0.4 mm nozzle's resolution. The gaps will print as soft creases, not open slits, and the upper and lower rows will touch. That is acceptable. Set expectations, and consider a thin black paint pen line to bring the separations back.
- The 0.33 mm window gap shows as a thin dark ring around the teeth in the renders. Painting the mouth interior black is already planned. Do it.

## Question 2: Technical parity - NOT YET PROVEN (the gate)

Everything fit-related is ESTIMATED until a coupon is printed on the P2S in the real filament:

| Joint | Designed (per side) | Risk |
|---|---|---|
| Insert pegs in sockets | 0.045-0.065 mm (about 0.1 mm diametral) | HIGH. Printed holes usually come out 0.1-0.2 mm small, so these pegs may not enter. |
| Seam tongue and groove, seam pegs | 0.15 mm | Medium |
| Cap peg in neck socket | 0.15 mm | Medium |
| Insert through window | 0.33 mm | Low |

Printability problems the report understates:
1. **The insert pegs print hanging on supports.**
   - The front shell prints seam-down. The posts (dia 5, up to about 29 mm long) hang from the lip skin down toward the bed, so each 3 mm peg tip is printed on interior support.
   - A peg printed on support will not hold a 0.05 mm per side tolerance.
   - If a peg or post is forced it can snap inside the shell, where it cannot be repaired.
   - The report calls these loaded "mainly in compression", but a press-fit pushes on them.
2. **The seam lands print above the bed.**
   - The tongue is 3 mm tall and the 5 mm flange land sits 3 mm above the bed, on support.
   - The mating face is therefore a rough support-contact surface. It can leave a seam gap or step.
   - Expect to sand the lands flat. Dry-fit and feeler-gauge before gluing (target 0.3 mm or less).
3. **The front-shell wall is not re-measured.**
   - The pre-change measurement was 2.1 mm minimum against a 2.4 mm nominal.
   - At 2.1 mm nominal the true minimum is probably about 1.8 to 2.1 mm.
   - It is still above the 0.8 mm floor, but the report's "2.1 mm" is not a measurement.
4. **The front shell is huge.** It has 1.19 million triangles (59 MB). The slicer may be slow or run out of memory.
5. **The ornament is heavy for a tree.**
   - About 95 to 110 g printed, against the original 70 to 85 g target.
   - The hang rating is good (a 400 g test is still recommended), but weight matters on thin branches. Hang it on a strong branch or hook.

Honesty of the build report: mostly good. It flags the estimates, the unmodelled 6 degree tilt and MOUTH_FRAME, the crowded top peg boss (2.3 mm against the 3 mm spec), and that the hollowing attempt was reverted.
- It overstates in two places. "0.1th percentile of thickness is 1.0 mm" sits beside "8 faces under 0.8 mm", which is unclear.
- "Wall 2.1 mm" is described as verified when it was not re-measured.
- The spec's 16.1 mm seam depth was superseded by 20.1 mm. This is fine, but the report should state it as a deviation.

## Documentation - INCOMPLETE (a condition)

- Present: build_report.md (decent parts table, assembly order, open items) and an in-.blend PARAMETERS block.
- Missing:
  1. A README with the intended print orientation, a support strategy that is clear to a non-technical reader, material reasoning and known limitations. The material is currently covered only by a line in the build report.
  2. A parameter sheet marking each dimension VERIFIED or ESTIMATED. Today all fits are ESTIMATED, which should be stated plainly.
  3. A revision history. The design changed materially (proportions, cap moved, posts moved, tongue widened, wall reduced) and it is only in progress.md.
  4. **The test coupon (spec section 11).** It was never delivered.
  5. A slicer profile recommendation, a cost line and a print-time line.
  6. A cleanup of the folder. It holds about 2.4 GB, including more than 15 old .blend stage files.

## Cost and print time (my rough estimate, not a slicer result)

- Filament: about 95 to 110 g printed, plus supports (about 15 to 25 g) and colour-change purge. Roughly 130 to 150 g in total.
- At typical PLA prices that is about $3 to $4. This is cheap for a gift.
- Time: the shells are large and finely layered. Expect 25 to 40 hours in total at 0.12 mm layers. 0.16 to 0.20 mm cuts that a lot. Real figures need the slicer.

## Prioritised conditions and fix list

1. **GATE: print the coupon first (about 20 minutes).**
   - It needs peg and socket pairs at 0.00, 0.10, 0.20 and 0.30 mm diametral, tongue and groove, and a diamond peg and socket.
   - Print it in the real fuchsia PLA, caliper it, and note what actually fits. Do this before starting the front shell.
   - The coordinator or modeler must create the coupon file. It does not exist.
2. **GATE: independent re-test of the final STLs.**
   - Someone with working Python or trimesh re-runs the 7 tester checks on the stage-9 files:
     - the install path, with a swept boolean;
     - window and joint clearances;
     - the front wall minimum after the 2.1 mm change;
     - the mass and CoG;
     - the overhang area of the shell in print pose.
   - Update the report with the real numbers.
3. **Peg fit fix.**
   - Decide from the coupon. If a 3.10 mm socket will not take a 3.0 mm peg, either rebuild the sockets at 3.3 mm or plan to ream them with a 3.2 mm bit.
   - Do not force the pegs.
   - Plan on glue for the inserts either way. Do not rely on the press-fit.
4. **Slice the front shell and check the preview.** Look at the supports under the posts, the lands, the mouth plate and the cap boss. If the slicer chokes on 1.19 million triangles, decimate in Bambu Studio only if the checker says the fits survive.
5. **Dry-fit before glue.**
   - Check that both inserts seat on the post tops and that the back shell closes with a seam gap of 0.3 mm or less.
   - Sand the lands if they are rough.
6. **Write the README and parameter sheet**, with a revision history and the print-time and cost lines, and remove the stale .blend files.
7. **Physical test:** hang 400 g from the cap for 24 hours before it goes on a tree.
8. **Optional:** a black paint pen on the mouth interior and the tooth creases.

## Print and assembly guide (plain language)

**Parts and how to print them**

| # | File | Colour | Orientation | Supports |
|---|---|---|---|---|
| 1 | 01_front_shell.stl | Fuchsia | Already lips-up, seam side on the bed | Yes, inside only. Under the insert posts and pegs, under the mouth plate and in the cap neck. Choose supports that touch the bed only. |
| 2 | 02_back_shell.stl | Fuchsia | Already seam down, dome up | Interior only, if the preview shows any |
| 3 | 03_upper_teeth.stl | White | Flat back on the bed, teeth up | None expected. Check the preview. |
| 4 | 04_lower_teeth_grill_2colour.3mf | White end teeth, gold middle six | Flat back on the bed | None expected. The 3MF already has the two colours. If you have no multicolour, print 04 in gold and paint the two end teeth. |
| 5 | 05_cap_printed_loop.stl | Gold | On its side, loop flat | Small supports only where flagged. Use 100% infill. |

Notes:
- The files are already in print pose. Do not rotate them.
- Do not print 00_assembled_combined_VISUAL_ONLY.stl. It is for viewing only.
- Material is PLA. The ornament is for indoor use only: PLA softens near 55 C, so keep it out of a hot window or car.
- Settings to try, which are not tested: 0.12 mm layers for the shells, 5 to 6 walls on the shells, 3 walls on the inserts, and lower infill (10% or less) on the inserts only. The shells are mostly wall already, so infill saves little there.
- Suggested slicer settings: elephant-foot compensation on, and slower speed for silk PLA.

**Before you print the big parts:** print the coupon and measure it. Then check that a 3.0 mm peg goes into the socket size you will use.

**Assembly order**
1. Dry-fit everything first, with no glue.
2. Paint the inside walls of the mouth black.
3. Put the upper teeth insert in from the open back of the front shell. Press the pegs gently into the post sockets, then glue.
4. Put the lower insert in the same way, after the upper one. The upper teeth overlap the lower, so the order cannot be reversed.
5. Close the back shell onto the front: tongue into groove, with the 5 pegs lined up. Glue the lands and the groove. Clamp it until it cures.
6. Epoxy the cap's diamond peg into the neck socket.
7. Let everything cure, then hang it on a strong hook or branch.

**Glue:** use CA gel or two-part epoxy for the seam, the inserts and the cap. Glue is required.
