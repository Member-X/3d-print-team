# Fact-check (Claude): Moon Lamp Long (layerling-star-lamp-long.md)

Checked 2026-11-23. Only the NARRATION was checked, and the script was not edited. Points already settled in the star-version reports (factcheck-claude-stars.md, factcheck-openai-stars.md, review-independent-stars.md) are not repeated. Those cover the kit specs, the Loft, Cut out, Hull and Punch labels, the 22.5° base turn, the "Print check" name and the Loft limits.

The narration is **2,049 words**. At about 216 wpm that is about 9:29 of speech, so it clears 8:10. None of the fixes below shorten it.

Sources used:
- Layerling `apps/web/src/lib/messages.en.ts`
- `print-files/Untitled.gcode.3mf`: P2S, 0.20mm Standard @BBL P2S, 2 wall loops, 15% infill, no supports. This file is the **v1 base** (lamp-base.stl), sliced at 4,400 s = 1 h 13 m, 62.9 g.
- Web pages linked in the table

## Claims

| # | Claim (narration) | Status | Source / note |
|---|---|---|---|
| 1 | The top edge of a hole in a standing wall is built over air, and flatter edges droop more | VERIFIED | [3DPrinterly](https://3dprinterly.com/how-to-3d-print-holes-without-supports-is-it-possible/) says "the top of a circle would be a flat layer of extruded material". [All3DP holes guide](https://all3dp.com/2/3d-printing-holes-screw-guide/). The teardrop fix exists because of this ([Fabbaloo](https://www.fabbaloo.com/2011/12/the-new-teardrop-html)) |
| 2 | 45° as the overhang limit | VERIFIED (rule of thumb) | 3DPrinterly: keep overhangs from going "beyond 45°". Layerling's default is 45°, adjustable from 30 to 70 (`workspace.overhangAngle`) |
| 3 | A short arch of about 4 mm on a 12 mm moon prints without supports "the same way a small round hole does" | VERIFIED in principle, MUST CONFIRM on the print | 3DPrinterly: teardrops matter "more for larger holes and you may be able to get away with not doing this for smaller holes". [GoEngineer/Stratasys](https://www.goengineer.com/blog/stratasys-fdm-holes) says to find your own limit with a test part. Small round holes do print unsupported, often with a slight droop. "Prints without supports" is fair, but the print has to show it |
| 4 | Show overhangs is in the visibility menu and "paints red anywhere the printer would have to lay filament over thin air" | VERIFIED, with nuance | `guide.select.overhangs`: "Show overhangs (in the menu next to the eye) **hatches** every face red and white that overhangs more steeply than 45° and would need supports". The plain-language version is fair, but the app says those faces **"would need supports"**. That clashes with the script ending on "a little red" and still saying no supports (see S2) |
| 5 | Print check "lists the overhangs too" | VERIFIED | `printCheck.help`, `printCheck.overhang.meaning` |
| 6 | Kit: 5 V, 3 W, about 1.5 m cable, pad, side exit, button box, USB plug | VERIFIED earlier, nothing contradicts it | See the star reports. The plug is USB-A according to Bambu's drawing (Codex report), which matters for the charger line (S4) |
| 7 | PLA softens around 140°F / 60°C, Fahrenheit first | VERIFIED | [Prusa Knowledge Base, PLA](https://help.prusa3d.com/article/pla_2062): "gets soft and deforms at temperatures over 60 °C" |
| 8 | "Low-power LED, so it runs warm, not hot" | UNVERIFIABLE, MUST CONFIRM | No published running temperature for the kit. The script note already says the user will check after an hour on |
| 9 | PLA, 0.2 mm standard profile, 2 walls, 15% infill, no supports | VERIFIED | 3MF: `0.20mm Standard @BBL P2S`, wall_loops 2, 15%, enable_support 0 |
| 10 | Base "took a bit over an hour" | VERIFIED for v1 (1 h 13 m slice) | v2 adds the slit and removes the groove. Re-slice lamp-base-v2 to confirm the time; it is probably still about an hour |
| 11 | Shade "a bit over two hours" | VERIFIED | The user's slice is 2 h 12 m, 60.8 g |
| 12 | "The moons printed clean, straight up the wall" | MUST CONFIRM | Still a placeholder until the real shade is printed |
| 13 | Built-in Crescent: "no matter how I tilted it, the red didn't go away" | NEEDS FIX (slight overclaim) | The designer's data covers "every tilt tried" (11 to 31 mm² per hole). "No matter how" implies every possible angle |
| 14 | Two-circle moon: 12 mm disc, about 21.5 mm hole, "to the right and a little up", "bites most of the circle away" | VERIFIED as geometry | Offset 9.6 mm at 12.5° = about 9.4 right and 2.1 up. That leaves a crescent about 8 mm wide and 12 tall, at most 4.8 mm thick. The script gives no offset number, so a viewer can't copy it (S3) |
| 15 | "Keeps the flat part at the top of the moon down to about four millimeters" | VERIFIED, wording loose | Data: about 4 mm of top edge **past 45°**, about 8 mm² per hole. "Flat part" sounds like level, and it isn't level |
| 16 | 7 + 6 moons = 13 per face, 8 faces | VERIFIED | 13 × 8 = 104, which matches the note's "all 104 holes". The column height is 6 × 17 + 8.5 + 12 = 122.5, which fits in 140 |
| 17 | Two columns 14 mm apart fit across a face | VERIFIED (arithmetic) | Each crescent is about 7.9 mm wide, so a pair is about 22 mm wide. The inner face is about 23.6 mm wide at the very top, so the pair only fits when centered. The real model passes |
| 18 | Hook: "One of those tools wouldn't do what I first asked it to" | VERIFIED, and the video pays it off | The Loft limits chapter |
| 19 | Promise: "Stick around for the end … where Loft hit its limits" | NEEDS FIX | That chapter is at 9:10. Printing, the reveal and the outro all come after it (this was flagged before as O1 and is still open) |
| 20 | Chapter title "Moons that print clean" (also in CHAPTERS) | MUST CONFIRM | It claims a print result before the print exists |
| 21 | "Plug it into any USB phone charger" | NEEDS FIX | The plug is USB-A, and many current chargers only have USB-C ports |
| 22 | Outro: "Stars, hearts, your initials?" | VERIFIED, but a fact is missing | Letters with closed loops (o, a, b, d) would lose their middles. Layerling has Stencil bridges for this (`guide.shapes.stencilBridges`) |

## Must fix (confirm before voicing)

**M1. The printing result (PRINTING).** Keep the line only if the real shade shows clean moons. If the tops sag a little, use this:
> "The moons printed fine, straight up the wall. Look closely and the top edges have a tiny bit of droop, but nobody notices once it's lit."

**M2. The chapter name "MOONS THAT PRINT CLEAN"** (section heading and CHAPTERS list). If the print isn't confirmed, use **"Moons without supports"**. This change is in the chapter list only, so it doesn't change the spoken length.

**M3. The heat line (ASSEMBLY).** Keep "runs warm, not hot" only after the one-hour touch test. If the shade gets noticeably warm, use this:
> "This is a low-power LED, so it only gets warm. After an hour on, mine was just warm to the touch. PLA starts to soften at around a hundred and forty Fahrenheit, that's about sixty Celsius."

## Should fix

**S1. Overclaim about the Crescent tilts (MOONS):**
> "The built-in crescent has a flat stretch right across the top, and at every tilt I tried, the red didn't go away."

**S2. Explain why the leftover red is fine.** The app labels red faces as needing supports. In PUNCH, replace "All that's left is a little red at the top of each moon." with:
> "All that's left is a little red at the very top of each moon. Layerling flags anything past forty five degrees, but a stretch that short is fine without supports on most printers."

Also add the hatching detail in MOONS so the on-screen look matches the words:
> "It hatches red anywhere the printer would have to lay filament over thin air."

**S3. Give the offset so viewers can copy the moon (MOONS):**
> "Then make a bigger cylinder, about twenty one and a half across, and set it to Hole. Slide it about nine and a half millimeters to the right and two up, so it bites most of the first circle away."

and:
> "That small lift on the bite keeps the part of the top edge flatter than forty five degrees down to about four millimeters."

**S4. Charger (ASSEMBLY):**
> "Then plug it into a USB phone charger. The kit has the full-size USB-A plug, so use a charger with that kind of port."

**S5. The promise wording (PROMISE):**
> "Stick around, because later on I'll show you where Loft hit its limits in my tests, and what I did instead."

**S6. Base print time.** Re-slice lamp-base-v2.stl. The 3MF time (1 h 13 m) is for the v1 base. Keep "a bit over an hour" if v2 still slices at 1 to 1.5 hours.

## Optional (each one adds words, which helps the length)

- **O1. Total count (PUNCH, after "All eight faces now have moons"):**
  > "That's a hundred and four moons, from one little group."
- **O2. A warning about initials (OUTRO):**
  > "What would you punch into your shade? Stars, hearts, your initials? Just remember the middle of an o or a b would fall out. Layerling's Stencil bridges tool holds them in."
- **O3. Overhang angle setting (MOONS):**
  > "Forty five degrees is the default. If your printer cools well, you can raise it in the settings."

  This one is backed by `workspace.overhangAngle`, which goes from 30 to 70.
- **O4. The shade's weight (PRINTING):**
  > "It used about sixty one grams of filament."
- **O5. Teardrop context (MOONS, after the short-arch line).** Viewers who know the teardrop trick will recognize this:
  > "It's the same idea as the teardrop holes you see on printed parts: keep the roof of the hole steep, and the printer never has to bridge far."
