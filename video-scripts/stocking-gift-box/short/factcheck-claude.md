# Fact check: Stocking gift box Short (Claude)

Sources: `msg` = C:/Users/steve/layerling/apps/web/src/lib/messages.en.ts, `g06` = docs/guide/en/06-edges-and-hollowing.md, `g07` = docs/guide/en/07-sketches.md, `lyl` = shaped-boxes-lids/samples/lids/stocking-gift-box.lyl (project.json read directly, lid mesh parsed).

Narration is about 162 words, roughly 51 s at 190 wpm. The fixes below bring it to about 165 words, still inside 45-58 s.

## Claims

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | Open a sketch and import an SVG | VERIFIED | `msg:6896` "Import SVG", in the Draw group (`msg:6821`); `g07:92-93`. It comes in at the file's mm size, and stocking-body.svg says `width="114.80mm" height="172.00mm"` |
| 2 | Put a picture under the sketch and trace it | VERIFIED | `msg:6866` "Add Image"; `g07:166-167` "Put a template picture under the sketch to trace it"; `msg:642` "Trace". This matches the cookie cutter script (line 31) |
| 3 | About 115 x 170 mm | VERIFIED | `lyl`: Stocking box is 114.8 x 172.2 mm. The on-screen label 115 x 172 is fine |
| 4 | 40 mm tall (extruded) | VERIFIED | `lyl`: height 40, sketchOperation extrude |
| 5 | Hollow, walls 2 mm, open at the top | VERIFIED | `msg:1396` "Hollow", `msg:1444` "Wall thickness"; `g06:74` says Top is already on when the window opens; `lyl`: shell amount 2, openings "top" |
| 6 | Pick Push in for the lid | VERIFIED | `msg:904` lid.type.plug = "Push in"; `lyl`: type plug, plate 2.4 mm, gap 0.2, lip 4 mm deep, lip wall 1.6 |
| 7 | Lip follows the outline, heel and toe included | VERIFIED | `g06:158` "The lid follows any outline, round or angular, because it is taken from the body itself just below its rim" |
| 8 | Tick Click bumps, "it snaps into place" / hook "the lid clicks shut" | VERIFIED as a feature, RISK on this build | `msg:1118` "Small bumps on the lip or rim snap into dimples in the body, so the lid clicks into place." But `lyl` holds **one** dimple only: the "Stocking box click dimples" object is a single 3.2 mm piece (512 triangles). Bumps need a straight side of 12 mm or more (`msg:1127`), and the stocking outline is mostly short segments. One bump gives a weak, one-sided click. Check the status line on screen ("{count} click bumps…", `msg:1277`) and test the printed sample before you say "snaps" |
| 9 | Cuff: import just its outline, 2 mm thick, in white | Sizes VERIFIED | `lyl`: White cuff 94.8 x 63.6 x 2, color #ffffff, built from stocking-cuff.svg |
| 10 | "Sit it on top of the lid in white" (how two colors print) | **NEEDS FIX** | See below |
| 11 | Small ring with a hole for a ribbon | VERIFIED | `lyl`: Loop cylinder 18 mm across x 3 mm, Loop hole 7 mm (a Hole cylinder), grouped onto the box body at the cuff end. The band is 5.5 mm wide, and it overlaps the outline by about 2.8 mm (the group is 187.4 deep, the box 172.2) |

## NEEDS FIX: the cuff cannot print as placed

- In `lyl` the lid has rotationX 180, so it sits plate-up, the way it looks closed. Its mesh puts the plate at 0-2.4 mm and the lip top at 6.4 mm. The cuff sits at elevation 6.4, on the outside face of the plate. That is the right look, but it is not how the lid prints.
- The guide says a lid prints "turned over with its plate down, so it prints without support" (`g06:158`). Printed that way, the outside face is on the bed, so a raised cuff would have to go underneath the lid.
- Printed as saved (plate up, lip down), the cuff could come from a filament change at 6.4 mm, but then the 2.4 mm plate spans about 110 mm over the open lip and needs supports.
- So the header's two options ("separate part in white for a multi-color printer, or a filament change at that layer") both fail unless the lid gets supports. The script doesn't say how the white gets printed.
- Simplest fix, and it works on any printer: print the cuff flat as its own white part and glue it on.

Replace:
> Then the cuff. Import just the cuff's outline, make it two millimeters thick, and sit it on top of the lid in white.

With:
> Then the cuff. Import just the cuff's outline, make it two millimeters thick, print it in white, and glue it on the lid.

Change the [VISUAL] to match: show the cuff placed on the lid for the look, then a card reading "PRINT SEPARATELY · GLUE ON". If you'd rather have a flush multi-color inlay, that's a different build: the cuff gets sunk into the plate, and the lid prints plate-down with a multi-color unit. Re-record if you go that way.

## Click bumps line (from #8)

Replace:
> For the lid, pick Push in and tick Click bumps. The lid's lip follows the stocking's outline, heel and toe included, and it snaps into place.

With:
> For the lid, pick Push in and turn on Click bumps. The lid's lip follows the stocking's outline, heel and toe included, and a little bump clicks it shut.

If the printed sample doesn't click, also change the hook's "and the lid clicks shut" to "and the lid pushes in".
