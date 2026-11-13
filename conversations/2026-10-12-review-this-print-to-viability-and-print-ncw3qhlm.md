---
thread: ncw3qhlm
agent: 3d-director
title: Review this print to viability and printability.  This is  a scaled do
status: archived
updated: 2026-11-07T21:18:09.892Z
---

# Review this print to viability and printability.  This is  a scaled do

## You · 2026-10-12 13:14

Review this print to viability and printability.  This is  a scaled down version of a larger sized print and only a draft. I want to test settings and see what the output would be like. What recommendations are there for the supports to be removed cleanly without scarring the print? and any other suggested print settings. Enlist the aid of any sub-agent if needed

## Director · 2026-10-12 13:16

### Plantee draft review

**Verdict:** the draft is viable and should print, but with the current support settings it will scar. The model is a rosebud-afro bust planter, about 97 × 91 × 98 mm, sliced for the P2S in Bambu PLA Basic at 0.24 mm layers. It takes 4h38m and uses 103 g. Plate 1 in the file is empty, and plate 2 ("Draft") holds the only object.

### Why the supports will scar
- **Interface spacing:** it is 0.5 mm with a 0.42 mm line, which is nearly solid.
- **Z gap:** only 0.2 mm, and the support is the same PLA as the part, so it fuses.
- **Surface texture:** the hair underside is rosebud texture, so the support presses into many tiny crevices.
- **Support height:** supports run from the plate up to about Z 84 mm, because "support only on build plate" is on. That makes tall, wobbly towers beside the body.

### Other risks
- **Stability:** the hair is top-heavy over a small bust base, and no brim actually printed. Auto-brim produced nothing and the skirt is set to 0 loops.
- **Detail:** outer wall at 200 mm/s and acceleration of 5000 will soften the rose detail.
- **Access:** the hand-under-chin crevice and the hair-against-neck areas will be hard to reach for support removal.

### Change these first

| # | Setting | Current | Change to |
|---|---|---|---|
| 1 | Support top Z distance | 0.2 | 0.28 |
| 2 | Support interface spacing | 0.5 | 0.8 (1.0 if still stuck) |
| 3 | Support XY distance | 0.35 | 0.45 |
| 4 | Brim | auto (none printed), 5 mm | outer brim, 6–8 mm |
| 5 | Interface pattern | auto | rectilinear |
| 6 | Threshold angle | 35 | 40–45 (then check the chin and bowl rim) |
| 7 | Support blockers | none | paint on face, hand and bracelet |
| 8 | Min layer time | 4 s | 8 s |
| 9 | Outer wall speed / acceleration (detail-faithful draft) | 200 / 5000 | 120 / 3000 |
| 10 | Interface filament (final print only) | PLA | PETG interface, or soluble |
| 11 | Layer height (final print only) | 0.24 | 0.16–0.20 |

### For the larger final print
- **Walls and infill:** use 4 walls and 20% gyroid infill, because the neck is the weak point.
- **Supports:** use a PETG interface under PLA for a clean release, and a brim of 8–10 mm.
- **Scale-up:** time and filament scale roughly with the cube of the scale factor. At 1.5× expect about 15 h and 350 g before any layer-height change.

### What the tester couldn't determine
- **Contact points:** exact overhang area and where the support branches touch the face, hand and bracelet. Scrub through the support-only preview in Bambu Studio to check.
- **The bowl:** whether it has a drain hole, and its wall thickness.
- **Scale factor:** the draft-to-final scale, so the scale-up numbers above are general rules.
- **Support share:** how much of the 103 g is support.
- **Plate 1:** what it was meant to hold.

The slicer's "total filament volume" figure in the file (81908 cm³) is bogus and was ignored.

Files are in `H:\ClaudeStuff\3d-print-team\outputs`:
- `plantee_draft_review.md` (the full report)
- `plantee_draft_x\` (the unpacked 3MF, which can be deleted)
