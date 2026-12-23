# Elevat3d Lithophane Studio

Browser app that turns photos into a lit trophy: lithophane cup, twist-lock base, rim ring and two handles.

## Run
Double-click `start.bat` (needs Node.js), or `node serve.js` and open http://localhost:4870. Everything runs on this PC.

## Shapes

Pick one from **Shape** at the top of the right panel.

| Shape | Parts | Light | Photos |
|---|---|---|---|
| Trophy cup | cup, twist-lock base, rim ring, 2 handles | inside the base | front and back, or full wrap |
| Cylinder | cylinder, twist-lock base, rim ring | inside the base | front and back, or full wrap |
| American football | football lying on its side, end cap, cradle stand | inside the stand, shining up through an opening in the belly | front and back; laces on top, front, back or off |
| Flat panel | panel, stand with a front slot, light cup, angle foot | in the light cup, tilted 40-90 degrees at the panel | one |
| Curved panel | panel, round stand with a curved slot, light cup, angle foot | in the light cup, tilted 40-90 degrees at the panel | one |

On the flat and curved panels the light starts 80 mm behind the panel at a 75° tilt (itslitho.com layout, moved back). Both are sliders.

## Print settings in the 3MF

The 3MF is written as a Bambu Studio project: one part per plate, stock P2S / A1 / P3C settings from `bambu/*.json`, plus per-part overrides set in `export.js` (`printSettings`). The file has to carry Bambu's Application tag; without it Bambu Studio loads the geometry and drops all settings. `bambu/*.json` came from `Metadata/project_settings.config` of a file Bambu Studio 2.9.2 wrote itself.

## Preview shades

The default thickest wall is 4.0 mm (raised from 3.2 after the test strip showed 3.2 mm still passing about half the light).

The lit preview uses values measured from a printed shade test strip backlit by the user's light (`SHADE` in `app.js`): luminance fades about 0.31 per mm, so 3.2 mm passes about 47% of what 0.8 mm does. Measured from phone video, so phone processing and lens haze probably make it read a bit low in contrast. Only the preview uses it; exported thicknesses are unchanged.

## Part colors

Base/stand, rim and handles each have a color picker. In the 3MF the lithophane is filament 1 (white) and each different color becomes its own filament slot, with the part assigned to it. `bambu/filament-keys.json` lists the settings Bambu keeps once per filament (found by diffing 1-, 2- and 3-filament projects it wrote).

## Jerseys

Basketball (tank top) and football (short sleeves) outlines, printed standing like the flat panel on the same stand, light cup and angle foot. Outlines are in `jersey.js`. The football sleeves rise at 45 degrees underneath so they print without supports.

The colored outline is a separate 1.2 mm frame (5 mm wide) printed flat and glued to the plain band on the front. Printing it into the standing panel would need a filament swap on nearly every layer.

## Full wrap

Set **Layout** to "Wrap all the way round" to run 1 to 8 photos right round the cup. Each gets an equal share; the middle of photo 1 faces the front and the rest follow to the right. Click a photo on the unrolled strip to crop it, move it or remove it.

- **Photo shape:** "Crop to fill" keeps faces in proportion. "Stretch the whole photo" shows all of it, squeezed or widened to fit.
- **Plain gap** puts a smooth band between photos. **Turn the wrap** rotates them all.
- A flared cup makes the picture wider at the top than the bottom. The app says by how much.
- Handles stand in front of the wrap on both sides, and the wall stays plain under their lower sockets. Choose no handles for an unbroken picture.

## Files
| File | What it does |
|---|---|
| geometry.js | All part shapes (mm, Z up). No browser code, so node can test it |
| panels.js | Flat and curved panels, their stands and the angled light holder |
| football.js | Football body, end cap and cradle stand |
| image.js | Crop, levels, shadow lift, face detail, sharpening |
| export.js | STL, 3MF and zip writers |
| app.js / index.html / styles.css | Screen and 3D preview |
| test.mjs | `node test.mjs` checks every part is watertight |
| vendor/ | three.js (MIT), copied locally |

`test-photos/` holds real photos of people and is left out of git.

## Twist lock
Three lugs on the cup drop into the base and turn 30 degrees clockwise over a small bump.
`Fit gap` sets the clearance (0.3 mm to start).
The base has an 8 x 5 mm upright cable channel behind the light, joined to a slot in the floor and a groove under the base. Point the light's cable to the back.

Order: cup, ring, then both handles. Scroll and loop handles push in sideways (rim ring + cup socket); long handles drop in from above (rim ring + base).

## Not built yet
Color lithophanes, nameplate, lights-hardware extras, balls, ornament, heart, helmet, custom STL import, OwensDev button.

## Not proven yet
No part has been printed. Twist-lock fit, handle fit and shade values need a real print.

## Rounded jerseys (basketball and football)

A hollow jersey (`shirt.js`) that stands on its hem in an oval base with the light inside.

- The front photo faces forward. The back photo wraps round the sides and back.
- The football jersey has hanging tube sleeves, so its 3MF turns on tree supports (build plate only) under the cuffs.
- A name and number can be typed in; they are printed into the back picture.
- Optional color strips (collar, sleeve ends or armholes) print flat and glue on.
- Test slices on the P2S: about 7 1/2 hours for the jersey, under 2 hours for the base, 13 minutes for the strips.
- Not yet printed: check that the light is even and that the strips bend into place.

## Heart

A hollow, puffy 3D heart (`heart.js`) with the photo on the front (and optionally one on the back).
A short collar at its point drops into a flared pedestal. The light loads into the pedestal from
underneath and a push-in cover holds it there.
Prints standing on the collar with a brim. Not yet printed.
