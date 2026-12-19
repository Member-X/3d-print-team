# Split deep dive Shorts: fact check + independent review (Claude, 2026-12-19)

Sources: `C:/Users/steve/layerling/apps/web/src/lib/messages.en.ts` (msg), `C:/Users/steve/layerling/docs/guide/en/05-solids-and-holes.md` (guide), `SplitPanel.tsx`, the Long `split-deep-dive.md` (Long), and the jar STL itself (measured).

**Summary:** none of the three Shorts has a factual error. There are 0 MUST FIX, 6 SHOULD FIX and 6 OPTIONAL findings. All three are under 60 s, use US spelling (only the button labels "By colour" and "Split by colour" keep the UK spelling), have no temperatures, have no like or subscribe asks, and end on the hook's item while pointing to the full video.

Word counts and spoken time at 190 wpm, before pauses: Colour 161 words (about 51 s), Lid 164 words (about 52 s), Stretch 147 words (about 46 s).

---

## Short 1: By colour die (sd-colour-short.md)

| # | Claim | Status | Source |
|---|---|---|---|
| 1 | No color changer, die with dots on all six sides | VERIFIED. By colour is "for a printer without a filament changer". | msg:7671; guide:131 |
| 2 | Paint has a Circle option | VERIFIED. The setting is "Paint with" > "Circle". | msg:2360-2365 |
| 3 | Split, mode By colour | VERIFIED | msg:7663, 7670 |
| 4 | The color with the most area stays as the main part, and every other color gets cut out of it | VERIFIED | guide:131 ("the one with the most area is what is left of the body, the others are cut out of it"); msg:7676 |
| 5 | Depth 0 means each color goes in as deep as its size suggests | VERIFIED | msg:7678-7679; guide:131 |
| 6 | All the white comes out as one part, in matching pockets | VERIFIED: one piece per color, and a spot becomes "a plug that sits in a socket". The Short leaves out the Long's "made of separate dots", though (see S1-A). | guide:131; Long:110 |
| 7 | The pockets are the exact size, with no clearance | VERIFIED. Every inside point takes the color of the nearest surface, so the pieces share one boundary. By colour has no clearance setting: the only clearance field is under Connectors, and color pieces get no connectors. | guide:131; SplitPanel.tsx:1037 |
| 8 | Print each color separately, so there are no filament swaps and no purge waste | VERIFIED in general 3D printing terms: a single-filament print never changes filament or purges. One nuance: you still change the spool once between the two prints (see S1-D). | general practice |
| 9 | On-screen "Colours found: 2" and "Split by colour" | VERIFIED | msg:7674, 7683 |

Review:
- **S1-A SHOULD FIX (beginner clarity).** "all the white comes out as one part" makes it sound like the dots are one solid lump. Use: "Click Split by colour, and all the white comes out as one part, made of separate dots, sitting in matching pockets in the die."
- **S1-B SHOULD FIX (spoken flow).** "I painted each dot white, with Paint and Circle" sounds like two products. Use: "I painted each dot white with the Paint tool, set to Circle."
- **S1-C OPTIONAL.** "Then Split, mode By colour." is clipped for TTS. Use: "Then I open Split and set the mode to By colour."
- **S1-D OPTIONAL (accuracy).** You do change the spool between the two prints. Use: "Each prints on its own, so there are no color changes mid-print and no purge waste."
- **S1-E OPTIONAL.** With zero clearance, the dots usually need sanding, or a little XY hole compensation in the slicer. The script already says "test one dot first, sand it if it's tight", which is enough for a Short.
- Hook promise delivered: yes. The ending is on the die: yes ("this die is the one I'd print first"). "Three more jobs" is correct, because the Long has four modes.

## Short 2: Lid from any box (sd-lid-short.md)

| # | Claim | Status | Source |
|---|---|---|---|
| 1 | Pick face, then click the top, and the plane jumps onto that face | VERIFIED. "Orientation, both rotations and position are set to match." | guide:120; msg:7564-7565 |
| 2 | A new field shows up, called From face, which is the distance from the picked face | VERIFIED | guide:121; msg:7566-7568 |
| 3 | -15 puts the plane 15 mm below the face | VERIFIED ("Type -25 and the plane goes 25 mm below the face") | guide:121; msg:7568 |
| 4 | Under Connectors, Lip, which is made for hollow parts | VERIFIED | guide:144; msg:7583, 7591 |
| 5 | A ring stands up from the wall of one half and fits into a recess in the other | VERIFIED. The ring is made from the inner part of the wall, on the minus half. | guide:144, 162 |
| 6 | 3 mm walls work for a lip | VERIFIED. The wall needs to be at least about 1.8 mm. At Width 0, the ring is half the wall, so 1.5 mm. | guide:144; msg:7595-7596 |
| 7 | "Split model", and the lid pushes into place | VERIFIED ("push the halves together") | msg:7573; guide:144 |
| 8 | Pick face works on a sloped face too, with no angles to work out | VERIFIED (both rotations are set to match the face) | guide:120 |

Review:
- **S2-A SHOULD FIX (overclaim in the hook).** "Any closed box" is too broad, because a solid box gets no lip, and neither does a wall under about 1.8 mm (guide:144). Use: "Any hollow box can give you its own lid, and you don't have to measure a thing."
- **S2-B SHOULD FIX (the house rule that the demo shows what is said).** The Short's [VISUAL] line has no sloped-face shot, but the narration claims it. Add the Long's quick cut ("Pick face on a sloped face of a Roof shape, plane lies on the slope") to this Short's visuals, or drop the sentence.
- **S2-C OPTIONAL.** "and that lid is only the first trick" is not accurate in the Long's order, where the pen holder comes first, and it sounds vague. Use: "The full video shows three more jobs for the Split tool, but this lid is the trick I use most." That matches the Long's "a trick I use a lot" (Long:53).
- **S2-D OPTIONAL.** "In Layerling I open Split" skips selecting the box. That's fine for a Short.
- Hook promise delivered: yes. Under 60 s: yes.

## Short 3: Stretch the jar (sd-stretch-short.md)

| # | Claim | Status | Source |
|---|---|---|---|
| 1 | The jar is 80 across and 60 tall | VERIFIED. I measured the STL bounding box: 80.0 x 79.99 x 60.0 mm. | models/storage-jar_WebLabor_MW2163353.stl |
| 2 | The credit (WebLabor, MakerWorld 2163353, CC BY-NC) | VERIFIED | models/CREDITS.md:3 |
| 3 | Mode Stretch; Z makes the plane lie level | VERIFIED | msg:7666; guide:115 |
| 4 | "Longer by" 40, then "Stretch" | VERIFIED | msg:7721, 7728 |
| 5 | The grooves get longer, and the thread at the top keeps its size | VERIFIED as behavior: straight walls get longer, and everything else keeps its size and only moves. Whether the cap really still screws on is UNVERIFIABLE from the source; the Long's header says to check it on screen. | msg:7727; guide:173; Long:13 |
| 6 | It only works where the wall runs straight; through a curve the shape changes | VERIFIED ("Where the plane runs through a slanted or round part, its cut is drawn out straight") | guide:173 |
| 7 | Stretch needs a closed mesh | VERIFIED. An imported mesh needs a closed surface to be split, and Layerling closes small or flat openings itself. The lattice container was dropped because its STL is not closed. | guide:183; CREDITS.md:4 |

Review:
- **S3-A SHOULD FIX (TTS and grammar).** "It's Storage jar by WebLabor" reads badly aloud. Use: "It's the Storage jar by WebLabor, from MakerWorld, eighty millimeters across and sixty tall."
- **S3-B SHOULD FIX (continuity).** "The grooves just got longer" refers to grooves the Short never mentions, because the Long's "with grooves down the side" (Long:94) was cut. Use: "The grooves down the side just got longer, and the thread at the top didn't change, so the same cap still screws on."
- **S3-C SHOULD FIX (plain language).** "closed mesh" is jargon for beginners. Use: "Stretch also needs a closed mesh, with no gaps in the surface. Layerling fills small gaps by itself."
- **S3-D OPTIONAL.** "and the shape changes" is vague. Use: "Put the plane through a curve, like the bottom of a bowl, and the curve gets drawn out straight, so the shape changes."
- The ending ("this jar is the easy one") lands on the jar and matches the Long, which also stretches a box and a grip.

---

## Consistency with past scripts

- **Filament change at a height / multi-color without AMS.** The Long (split-deep-dive.md:106) says a height change can't do six-sided dots and points to the name ornament video. That matches name-ornament-long.md:81 ("Because the name is all on top... Add a filament change at the height where the letters start"). No contradiction. The Colour Short only says "no color changer", which is fine.
- **Lip connector.** joining-printed-parts.md:68-72 says: "It turns the inner part of the wall into a ring on one half, and a recess in the other... You just push them together... about one point eight millimeters... A lip lines things up, but it doesn't really lock. So if it has to stay put, glue it." The Lid Short says: "A ring stands up from the wall of one half and fits into a recess in the other... a lid that pushes into place." These are consistent. A lid is meant to come off, so leaving out "glue it" is correct.
- **Lid fit / clearance.** layerling-lids-long.md:99 covers Make lid's Fit buttons (0.1 / 0.2 / 0.3). The Lid Short claims no clearance numbers, so there is no conflict. The Lip's clearance starts at 0.2 mm or your fit-test number (guide:142-144), and the Short doesn't contradict that.
- **Zero-clearance pockets (Colour Short)** vs the channel's usual "leave clearance" advice: no conflict, because the Short says outright that the pockets have no extra room and tells viewers to test one dot and sand it.

No contradictions found.
