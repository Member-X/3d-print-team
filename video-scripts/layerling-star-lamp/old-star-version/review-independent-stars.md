# Independent review: Star Lamp Long (layerling-star-lamp-long.md)

Reviewed 2026-11-23. Script not edited. Checked against: Layerling `apps/web/src/lib/messages.en.ts`, the real project file `print-files/star-lamp-v1.lyl`, the STLs, the sliced `Untitled.gcode.3mf`, earlier scripts (lids, print-in-place, plant pot, 7 filaments), and Bambu Lab store listings for the LED Lamp Kit 001.

## Summary

| # | Grade | Issue |
|---|---|---|
| 1 | MUST FIX | Too short. At the channel's real Ryan +10% pace this voices at about 6:45 to 7:10, not 8:10 |
| 2 | MUST FIX | The base has to be turned 22.5 degrees too. Without that, the shade won't go over the ring |
| 3 | MUST FIX | The tool is called "Print check", not "Check print" (app label and three earlier videos) |
| 4 | MUST FIX | Wrong bridge claim. The slot and the pocket have no roof. The only bridge is the groove's roof |
| 5 | SHOULD FIX | Nothing on LED heat and PLA |
| 6 | SHOULD FIX | No print settings, filament type, times or weights, though all are in the 3MF |
| 7 | SHOULD FIX | The seat gap reads as a promise. The lids video says it's only a starting point |
| 8 | SHOULD FIX | Slot and groove sizes are missing, there's no "group the holes with the base" step, and the button box has to fit through the slot |
| 9 | SHOULD FIX | Hook overclaims: "every part ... four tools" |
| 10 | SHOULD FIX | The Loft-limits section should say "in the version I used" and be checked against the current build |
| 11 | SHOULD FIX | "Notch" appears only in assembly. Everywhere else it's "slot" |
| 12 | SHOULD FIX | "Bridge" is the wrong word for the star holes in a vertical wall |
| 13 | OPTIONAL | Point to the lids, print-in-place and plant pot videos, and mention the Vase shape |
| 14 | OPTIONAL | How to get Layerling, spoken once |
| 15 | OPTIONAL | Style tells (minor) |

---

## 1. MUST FIX: length

The narration is **1,487 words**. The brief assumes 185 wpm, which gives 8:02. That's already under 8:10. Measured on earlier Ryan voiceovers:
- Lids Long: the HOOK runs 37 words in 10.1 s, about 220 wpm of pure speech. The whole file runs 197 wpm only because pauses were padded to fit footage.
- Plant pot: 2,209 words in 591 s, 224 wpm.
- Print-in-place: 2,100 words in 576 s, 219 wpm.

At about 220 wpm, 1,487 words is **about 6:45** of speech, or about 7:00 with section gaps. To clear 8:10 with margin, the script needs **about 1,850 words or more, so add roughly 350 to 400 words.** The additions in items 2, 5, 6, 8, 13 and 14 come to about 330 words and fix real gaps at the same time. Two more fillers:

- **Check the fit on screen** (new short section after LOFT THE SHADE, about 60 words, and it links to the print-in-place video):
  "Before printing, I want to know the shade really fits over the ring. Put the shade on top of the base, select both, and open Check clearance. It measures the gap between the two parts and tells you if anything touches. Mine showed about half a millimeter all the way round. If you see Touching or Overlap, make the ring a little smaller."
  Run it on the real project first. My own calculation from the files gives about 0.5 mm per side, square to the faces.
- **Make it yours** (before the OUTRO, about 50 words):
  "You don't have to use stars. Any shape works as a punch: a moon, a heart, letters from the Text shape. Keep the openings at least a few millimeters across, so they print cleanly and let enough light through. Bigger holes throw sharper shapes on the wall, and smaller ones blur."
  Check the sharp-versus-blur claim on the real lamp before keeping that last sentence.

Also: the CHAPTERS list assumes a 10:50 runtime. Rebuild it from sections.json after voicing.

## 2. MUST FIX: the base isn't turned to match the shade

In `star-lamp-v1.lyl`, the group **"Lamp base" has rotation 22.5**, and the shade loft also has rotation 22.5. Inside the base group, the loft, the ledge and the seat octagons all sit at rotation 0. The STLs confirm that both parts end up with their corners at 22.5, 67.5 degrees and so on. So the base was turned too, and the script never says so. A viewer who only turns the shade gets ring corners lined up with shade flats. The ring is 76.6 mm across the corners, and the inside of the shade is only about 72 mm across the flats, so **the shade won't go on.**

Replace in LOFT THE SHADE:
> "Then turn it twenty two and a half degrees, so a flat face points straight at you. That matters for the next step."

with:
> "Then turn it twenty two and a half degrees, so a flat face points straight at you. Turn the whole base by the same amount too. Otherwise the corners of the ring line up with the flat sides of the shade, and the shade won't go on. With both turned, the flat faces point straight at you, and that matters for the next step."

## 3. MUST FIX: tool name

App label: `"editor.tool.printCheck": "Print check"`. The lids, print-in-place and plant pot videos all say "Print check". Replace in WHERE LOFT HIT ITS LIMITS (and in the VISUAL "Check print panel"):
> "The lesson: after a loft, run Check print, or try one quick cut."

with:
> "So after a loft, run Print check. It looks for open meshes, among other things. Or just try one quick cut."

(Print check does flag open meshes: `printCheck.openMesh.title`.)

## 4. MUST FIX: base bridge claim

From the project file: the plug slot is 40 mm tall from -1 mm, so it runs right through the 36 mm base. The pocket is open at the top. The cable groove is a box 7 mm wide, 34 mm long and 6 mm tall from -1 mm, so it's open underneath with a 5 mm roof. The groove's roof is the only bridge. Replace in PRINTING:
> "The base prints flat on its foot. The tops of the cable slot and the pocket are short bridges, so it doesn't need supports."

with:
> "The base prints flat on its foot. The slot goes straight up, and the pocket is open at the top. The only bit over thin air is the roof of the cable groove, and that's just seven millimeters across. The printer bridges that easily, so the base doesn't need supports."

## 5. SHOULD FIX: LED heat and PLA (omission plus safety)

Bambu's store listings give the kit as **5 V DC over USB, 3 W, 1.5 m cable** (Japan store: "DC 5V, 3W"; EU store and resellers: 1.5 m cable). Both parts were printed in **PLA Basic** (from the 3MF). A knowledgeable viewer will ask whether a light pressed into PLA gets hot. The channel's 7-filaments video already says: "PLA starts to soften around a hundred and forty Fahrenheit, about sixty degrees Celsius." Add to THE LIGHT or ASSEMBLY:
> "It's a small, three watt light that runs on five volts from USB, so PLA is fine here. PLA starts to soften around a hundred and forty Fahrenheit, about sixty Celsius, and after an hour mine was only warm to the touch. Don't swap in a bigger mains bulb, though. That's a job for a heat-resistant filament and a proper lamp fitting."

**The user must actually check the "after an hour" claim** (touch, or an IR thermometer reading) before it's voiced. If it isn't checked, cut that clause.

## 6. SHOULD FIX: print settings (omission)

From `Untitled.gcode.3mf`: Bambu P2S, 0.4 mm nozzle, "0.20mm Standard @BBL P2S", 2 wall loops, 15% infill, no supports, auto brim, textured plate, Bambu PLA Basic. Base: about 1 h 13 min, 63 g. Shade: about 2 h 10 min, 67 g. The plant pot video spoke this kind of detail, so this keeps the format the same. Also, the base slot uses colour **#000000 (black)**, while the script says "dark gray". Check which filament was actually loaded. Replace the first two PRINTING sentences after item 4 with:
> "I printed both parts in PLA Basic on a Bambu P2S, with the standard point two millimeter preset, two walls, fifteen percent infill, and no supports. The base took about an hour and a quarter and sixty three grams. The shade took just over two hours and sixty seven grams."

## 7. SHOULD FIX: the seat gap reads as a promise (consistency)

The lids video was corrected to: "Zero point two millimeters on each side is a good starting gap, but no two printers come out quite the same... a small test that gives you a starting gap." This script says:
> "That leaves a few tenths of a millimeter all the way round, enough for it to drop on easily without rattling."

Replace with:
> "That leaves a few tenths of a millimeter all the way round. On my printer, the shade drops on easily without rattling. If yours prints a bit tighter, take another tenth or two off the ring."

In CUT OUT THE POCKET, the app's own hint says "0.2 mm is a usual clearance for a printed fit", and this script uses 0.4. The reason given is fine. Add a pointer to the earlier video after "...easier to fit with a bit of room.":
> "If you printed the fit test from my lids video, start from your own number instead."

## 8. SHOULD FIX: slot and groove sizes, grouping, and the button box

The project file has two hole cylinders, 10.5 mm across and 40 mm tall, 7 mm apart, which hull into a slot 17.5 by 10.5 mm. The groove is 7 mm wide and 5 mm deep. The script never gives the slot's height or the groove's size, and never says to group the holes with the base. Replace in HULL THE PLUG SLOT:
> "Make two round holes, ten and a half millimeters across, seven millimeters apart."

with:
> "Make two round holes, ten and a half millimeters across and tall enough to go right through the base, with their centers seven millimeters apart."

and add after "...a slot with round ends.":
> "That's seventeen and a half by ten and a half, enough for the plug to pass."

Replace:
> "Last, one long box set as a hole across the bottom, from the slot out to the back."

with:
> "Last, one long box set as a hole across the bottom, seven millimeters wide and five deep, from the slot out to the back. Group the slot and the groove with the base, and both cut through."

The inline button box sits between the light and the plug, so it has to pass through the slot as well. Check that it does on the real part. If it does, add to ASSEMBLY:
> "The button box follows the plug through, and ends up outside, where you can reach it."

If it doesn't fit, the slot size has to change. Don't voice the line until that's checked.

## 9. SHOULD FIX: hook overclaim

"Every part of it came out of four tools" isn't true: the light is bought, and Star, Pattern and Group are used too. Replace:
> "Every part of it came out of four tools in a free CAD program that runs in your browser."

with:
> "Both printed parts came mostly from four tools in a free CAD program that runs in your browser."

Framing otherwise checks out. The title fits the content. The hook's promise ("one of those tools couldn't do what I asked... the workaround") and the PROMISE's "stick around for the end" are both paid off in WHERE LOFT HIT ITS LIMITS. The workaround, octagon to octagon for the shade and round to octagon only on the solid base, is stated clearly.

## 10. SHOULD FIX: Loft limits, version and wording

The section reports app failures: broken surfaces, open edges, cuts failing after a twist. If Layerling is updated before upload, this could be out of date. Confirm it still happens in the current build. Change the opener to:
> "Now the part I promised. My first plan was a six-sided shade that turned round at the top. In the version of Layerling I used, the base and shade came out with broken surfaces, and the cuts wouldn't go through. Two things caused it."

"A loft polygon fits inside a box... when I set the box to match it, the loft broke" is hard to follow by ear. Suggested:
> "First, a loft polygon is sized by a box around it. A hexagon is wider across its corners than across its flats, so its box isn't square. When I set the box to match, the loft broke. An octagon fits a square box, so it works."

## 11. SHOULD FIX: "notch"

ASSEMBLY: "tuck the cable into the notch". "Notch" appears nowhere else in the script. Replace with:
> "...press it into the pocket, and tuck the cable into the slot beside it."

## 12. SHOULD FIX: star holes and "bridge"

The print-in-place video teaches the 45-degree rule and why round holes in a vertical wall sag. The star holes sit in a vertical wall, so they don't print as bridges. Replace:
> "The star points are small enough to bridge cleanly."

with:
> "The stars are small, so the short flat bits at the top of each hole print cleanly without supports."

## 13. OPTIONAL: point to earlier videos

- Cut out: the lids video fit test (item 7).
- Print check and Check clearance: the print-in-place video covered both. Add to the limits lesson: "I showed Print check in more detail in the print-in-place video."
- The plant pot video said: "the Vase shape ... is made for vases, pots and lampshades." Viewers who saw it will ask why not Vase. Add to LOFT THE SHADE (about 35 words): "Layerling's Vase shape can make lampshades too, and I used it for the plant pot. Here I'm using Loft, because I want flat octagon faces for the stars to punch through."
- Link the lids and print-in-place videos on the end screen or in the description.

## 14. OPTIONAL: how to get Layerling

The earlier scripts give the address only in the description (`Layerling: https://layerling.com`), so this is consistent. Since this is a start-to-finish build, one spoken line helps. Add to PROMISE:
> "It's free, there's a link in the description, and it runs in your browser, so there's nothing to install."

Check "nothing to install" and whether an account is needed before voicing.

## 15. OPTIONAL: style and spoken-English tells

- No em dashes, no "plastic", no temperatures in the current text. Item 5 adds one, Fahrenheit first, which is correct.
- The outro asks to like, share AND subscribe. OK.
- Only one sentence is over 25 words (32, in PROMISE). Split it: "Those four tools cover a lot of everyday design. Shapes that change from one outline to another, pockets for real parts, slots and rounded joins, and patterns cut straight through a wall."
- Forced fours: the PROMISE list and the OUTRO recap both list four tools. That's fine because there really are four, but the hook and the title card say it a third time. Leave it as is.
- Staged openers: "Here's a neat trick with Hull." and "Here's how to size it." Optional: "Hull has a handy trick for this." and "To size it:"
- "So I need a slot, not a round hole." This is a mild not-X contrast. Optional: "so I need a slot shaped like it."
- "Then turn the lights off." This is a one-line closer, but it's a cue for the reveal on screen. Keep it.
- "The lesson:" is a colon label. Item 3's replacement removes it.

Sources: [Bambu Lab Japan store, LED Lamp Kit 001](https://jp.store.bambulab.com/en/products/led-lamp-kit-001), [Bambu Lab EU store](https://eu.store.bambulab.com/en-pt/products/led-lamp-kit-001), [makerlab.ph listing](https://makerlab.ph/products/bambu-lab-led-lamp-kit-001-mh001), [stemfinity listing](https://stemfinity.com/collections/bambu-lab/products/bambu-labs-led-lamp-kit).
