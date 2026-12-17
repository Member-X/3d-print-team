# Independent review: Moon Lamp long script (moons v1)

Script: layerling-star-lamp-long.md. Reviewed 2026-11-23. The script was not edited.

Length: 2,049 spoken words. At about 216 wpm that is about 9:29, well over 8:10, so the fixes below can add or cut a few lines safely. Note: the existing .srt (ends 8:27) is from the star version. Re-voice before re-timing the chapters.

## Summary

| # | Grade | Issue |
|---|---|---|
| 1 | MUST FIX | "the same way a small round hole does" contradicts the hinges video, which says round side holes sag |
| 2 | MUST FIX | "My first version had a hole for the USB plug" refers to work viewers don't see |
| 3 | MUST FIX | "when I added a twist" is not in the Loft-limits VISUAL |
| 4 | SHOULD FIX | The moon chapter never says the 45 degree rule, and never says why the leftover red is fine (a short bridge) |
| 5 | SHOULD FIX | Teardrop holes are missing. A knowledgeable viewer will ask about them, and our hinges video already covers them |
| 6 | SHOULD FIX | "flat part at the top of the moon" is unclear |
| 7 | SHOULD FIX | Point viewers to the supports and hinges videos for overhangs and bridging |
| 8 | SHOULD FIX | Two overlong sentences (28 and 25 words) |
| 9 | OPTIONAL | PROMISE says "Stick around for the end", but the limits chapter is at 9:10 of about 12 minutes |
| 10 | OPTIONAL | "runs warm, not hot" and "any USB phone charger" |
| 11 | CHECK | Lines that depend on real footage or prints (listed at the bottom) |

## 1. MUST FIX: round-hole claim conflicts with an earlier video

Lamp (MOONS): "A short arch like that prints without supports, the same way a small round hole does."

print-in-place-hinges (ROUND HOLES ON THEIR SIDE): "A round hole printed lying on its side has a ceiling that's almost flat at the very top, so it tends to sag. That's why you'll see teardrop holes..."

Web guidance agrees with the hinges video. A round side hole has a flat roof that sags more as the hole gets bigger, and teardrop or diamond shapes are the usual fix. The moon's 12 mm disc is bigger than a typical screw hole.

Replace with:
> That small tilt on the bite leaves only about four millimeters of top edge that's flatter than the printer likes. The printer can bridge a gap that short, so the moons print without supports.

## 2. MUST FIX: unseen first version (HULL)

"My first version had a hole for the USB plug to go down through. Then I remembered the button box." The VISUAL shows no first version. Reword it as a choice the viewer can follow:
> Now the cable. The easy idea is a hole for the USB plug to go down through. But look at the button box. The plug would get through, but the box behind it wouldn't. So the cable needs a path it can just press into.

## 3. MUST FIX: the twist attempt isn't shown (LOFT LIMITS)

"Third, when I added a twist, the cuts failed again." The VISUAL lists only the hexagon and round-top attempts. Either add "twisted loft attempt with the failed cut" to the VISUAL, or cut the sentence and change "three things went wrong" to "two things went wrong". The hexagon and polygon-to-circle lines are fine as long as that footage is on screen.

The "no matter how I tilted it" line in MOONS is fine only if at least one tilt is shown. The VISUAL doesn't list a tilt yet. Add: "Crescent rotated a couple of times, red stays."

## 4. SHOULD FIX: say the rule and the bridge (omission)

The overhang setting is never put into numbers, and the leftover red in Print check ("All that's left is a little red at the top of each moon") isn't explained. A viewer will wonder why red is OK. Earlier videos use the same rule (tree-vs-normal-supports, print-in-place-hinges, 7-print-fails: "about forty-five degrees from straight up").

After "It paints red anywhere the printer would have to lay filament over thin air." add:
> It marks anything that leans out more than about forty five degrees from straight up. That's the usual rule of thumb for printing without supports.

In PUNCH, replace "All that's left is a little red at the top of each moon." with:
> All that's left is a little red at the top of each moon. That's a gap of a few millimeters, short enough for the printer to bridge.

## 5. SHOULD FIX: teardrop holes (omission)

Anyone who knows printing will think "why not a teardrop?" The hinges video already says Layerling has a Teardrop hole shape. One line keeps the channel consistent and answers the question. Add it after the two-circle build:
> For round holes, Layerling has a Teardrop hole shape that does the same job with a pointed top. A moon can't have a point there, so the tilted bite does it instead.

(Check first that the shape is still called "Teardrop hole" in messages.en.ts.)

## 6. SHOULD FIX: "flat part at the top of the moon"

As written, it sounds like the moon has a flat edge. Fix #1 already rewords this line ("top edge that's flatter than the printer likes"). Also make sure the VISUAL shows the red sliver with a "≈4 mm" callout, so the number has something on screen to match.

## 7. SHOULD FIX: point to earlier videos

Overhangs and bridges were covered in depth in **tree-vs-normal-supports** (WHY OVERHANGS NEED HELP: the 45 degree rule, short bridges) and **print-in-place-hinges** (ROUND HOLES ON THEIR SIDE: teardrops). Add at the end of the second MOONS paragraph:
> I went deeper on overhangs and bridges in my supports video, and it's linked in the description.

Put both links (https://youtu.be/vaIQ2YV8C_M and https://youtu.be/hBrOON0i11o) in youtube-description.md, along with the plant pot (https://youtu.be/BwmDMQHyi5Y) and lids (https://youtu.be/CsmECflPWLI) links the script already mentions. The Vase line ("I used it in my plant pot video") should also say "linked in the description".

Other cross-video checks came out consistent:
- Print check wording matches the lids and hinges videos.
- The Vase-for-lampshades line matches the plant pot video ("made for vases, pots and lampshades").
- The fit test reference matches the lids video.
- PLA at 140 F / 60 C matches food-safe-filaments.
- "Crescent", "Punch" and "Pattern" don't appear in any earlier script, so there is nothing to conflict with.

## 8. SHOULD FIX: long sentences

- "Copy that column, move it fourteen millimeters to the side and eight and a half up, and delete the top moon so it stays clear of the rim." (28 words). Replace with:
  > Copy that column, and move it fourteen millimeters to the side and eight and a half up. Then delete its top moon, so it stays clear of the rim.
- "So I kept the shade octagon to octagon with a plain taper, and saved the round-to-octagon change for the base, where the loft is solid." Replace with:
  > So I kept the shade octagon to octagon, with a plain taper. The change from round to octagon went on the base, where the loft is solid.

The other 25-word sentences are borderline and read fine aloud. No em dashes, no "Here's the thing/why", no "plastic". The only "star" left is "Stars, hearts, your initials?" in the outro, which works as a suggestion. Temperatures are F first. The outro asks for like, share and subscribe.

## 9. OPTIONAL: PROMISE timing

The limits chapter isn't at the end. Replace "Stick around for the end, because I'll show you where Loft hit its limits in my tests, and what I did instead." with:
> Later on, I'll show you where Loft hit its limits, and what I did instead.

(This also drops "in my tests".) The question does get answered (hexagon, polygon to circle, then octagon plus the Vase suggestion), and the title matches the content.

## 10. OPTIONAL: heat and charger lines

- "runs warm, not hot" is a mild not-X contrast, and it isn't confirmed yet (the header says the user checks after an hour). Once that's confirmed, replace with:
  > This is a low-power LED, so it only gets a little warm. After an hour on, mine was just warm to the touch.
- "plug it into any USB phone charger" → "plug it into a USB phone charger". It's a 5 V, 3 W kit, so nearly any will do, but "any" is an absolute.

The safety content is otherwise good: the PLA softening point, "don't put a hot bulb in a printed shade", and the open top.

## 11. CHECK before voicing

- "The moons printed clean, straight up the wall" has to match the real shade print and the close-up.
- "on my printer it took a bit over two hours" matches the slicer's 2 h 12 m. Confirm the base's "a bit over an hour" against the real slice too.
- The HOOK/REVEAL lines about moons on the wall have to match the lights-off footage.

Sources:
- [All3DP: 3D Printing Holes, 5 Simple Tips](https://all3dp.com/2/3d-printing-holes-screw-guide/)
- [Maker.io: smart 3D printing tips, holes](https://www.digikey.at/en/maker/blogs/2026/10-smart-3d-printing-tips-tolerances-holes-and-slicer-tricks)
- [3DPrinterly: printing holes without supports](https://3dprinterly.com/how-to-3d-print-holes-without-supports-is-it-possible/)
- [GoEngineer: self-supporting holes](https://www.goengineer.com/videos/grabcad-advanced-fdm-tutorial-self-supporting-holes)
