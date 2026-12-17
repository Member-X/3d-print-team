# Independent review: layerling-new-lid-features.md

Reviewed 2026-12-03 against:
- the script and its voiceover (`layerling-new-lid-features-voiceover.txt` / `.srt`)
- the earlier lid video `layerling-bin-with-lid/layerling-lids-long.md` and its Shorts (`short/`, `short2-section-view/`, `short3-fit-test/`)
- `print-in-place-hinges/print-in-place-hinges.md` and `name-ornament/name-ornament-long.md`
- Layerling's own hint text in `C:\Users\steve\layerling\apps\web\src\lib\messages.en.ts`

The script was not edited.

**Length:** the voiceover is 1,867 words and the SRT ends at **8:10.5**, which is exactly the floor. Every fix below adds words or swaps like for like, so nothing here pushes it under 8:10. With the MUST and SHOULD fixes in, expect roughly 2,000 words (about 8:50).

**Overall:** the explanations are accurate and readable, and they match the app's own wording closely. Most of the problems come from that same closeness: the script repeats Layerling's design claims ("bends without breaking in PLA", "nothing bends, so it does not wear out", "the hook's own weight keeps it shut") as if they were proven. The latch run is also long and every section follows the same pattern.

---

## MUST

### M1. A whole paragraph is missing from the voiceover
In A HINGE THAT CLICKS ON (lines 78-79), a `[VISUAL]` line sits between two narration paragraphs. The voice extraction stopped at that `[VISUAL]`, so this paragraph is **not in the voiceover .txt or .srt**:
> "There are two more hinge changes. A cap that goes over the outside of the box can now take a hinge too. And for a flush hinge in a thin wall, tick Wall as deep as the hinge, so the hinge doesn't stick into the inside of the box."

**Fix:** move the line-78 `[VISUAL]` below that paragraph, or merge the two VISUAL lines into one at the end of the section, then re-voice. It's also the paragraph M3 changes.

### M2. Chapter timestamps are wrong and out of order
The voiceover ends at 8:10, but the chapter list runs to 9:10 and the section headers run to 9:50. RE-HOOK (4:55) comes before TURN BUTTONS (4:35), and OUTRO (9:40) comes before WHICH ONE (9:50). The chapter list also leaves out "A latch on anything", which is fine, but leaves out "Printing" as well.
**Fix:** rebuild the chapters from the final SRT after re-voicing. Don't ship the estimates. YouTube also needs the first chapter at 0:00 and chapters in ascending order.

### M3. The hinge advice contradicts the first video, and the script doesn't say why
- Old (layerling-lids-long.md, HINGE): "A hinge goes with a push-in or flat lid. A rim around the outside would hit the back wall as it opens."
- New (line 79): "A cap that goes over the outside of the box can now take a hinge too."

Viewers of the first video will hear this as a contradiction. Replace the line-79 paragraph with:
> "There are two more hinge changes. In the first video, I said a hinge only goes with a push-in or flat lid, because a rim around the outside would hit the back wall. That's changed. An Over the top lid can now take a hinge too. And for a flush hinge in a thin wall, tick Wall as deep as the hinge, so the hinge doesn't stick into the inside of the box."

Before recording, check in Layerling which hinge types the over-the-top hinge works with (Outside only?), and add "with the hinge outside" if that's the limit.

### M4. Turn buttons: "nothing has to bend" contradicts the click two sentences earlier
Line 60: "A small bump clicks it into place at every quarter turn, so it doesn't swing loose. And because nothing has to bend, there's nothing to wear out."
A click needs something to give a little, and that bump wears. The second sentence also copies the app hint ("Nothing bends, so it does not wear out"), which hasn't been tested.
**Replace with:**
> "A small bump clicks it into place at every quarter turn, so it doesn't swing loose. There's no arm that has to bend to hold the lid, so there's less to wear out than with a clip."

Fix the same claim in WHICH ONE:
- "Turn buttons have nothing that bends." becomes "Turn buttons have no arm that bends to hold the lid."
- Cheat-sheet card: `NOTHING BENDS → TURN BUTTONS` becomes `NO BENDING ARM → TURN BUTTONS`

### M5. Snap hooks: the PLA strength claim is the app's design rule, said as a fact
- Line 45: "Layerling makes the arm long enough to bend without breaking in PLA."
- Line 100: "The parts that bend, like the snap hooks and the clips, are made to work in PLA."

The app hint says the same thing, but it's a sizing rule, not a print test. **Replace line 45's sentence with:**
> "Layerling sizes the arm so it should bend without breaking in PLA. That's a design rule, not a print test, so try one before you rely on it."

**And in line 100:** "...are made to work in PLA." becomes "...are sized for PLA."

### M6. The honesty caveat doesn't cover the newest latches, and nothing says nothing was printed
The honesty note names turn buttons and clips-on-lid as not test-printed, and the narration gives those two a "print a test first". The hook clasp ("the newest latch"), the draw latch and the snap-in hinge get no caveat at all, and the hook clasp section ends on a strength claim. All the footage is on screen in Layerling, and a viewer will assume these were printed unless told otherwise.
**Replace SETUP line 16** ("Some of these are brand new, so I'll show you how each one works, and where to be careful.") **with:**
> "Some of these are so new that Layerling's own notes say they haven't been test-printed yet, and I haven't printed them either. So I'll show you how each one works on screen, and where to be careful."

(Only use "I haven't printed them either" if it's true. If you print some before publishing, show them and say which ones.)

**Hook clasp section, replace the last three sentences:**
- "Pulling up on the lid can't turn the hook, so it stays shut." becomes "Pulling up on the lid doesn't turn the hook, so it stays shut."
- "Keep the box standing upright, and the hook's own weight keeps it closed." becomes "Layerling says that if the box stands upright, the hook's own weight keeps it closed. It's the newest of the lot, so print one and try it first."

**Snap-in hinge, line 77:** "Once the lid is closed, it can't pull off the pin." becomes "Once the lid is closed, it should stay on the pin."

### M7. The thumbnail says "7 NEW LATCHES", but the setup says six new ones
Clips aren't new; printing them on the lid is. The setup's "Six new ways to lock a lid" is the correct count.
**Thumbnail:** `7 WAYS TO LOCK A BOX` or `6 NEW LATCHES`. Title 1 ("7 Ways to Lock a 3D Printed Box (New in Layerling)") is fine as it is.

---

## SHOULD

### S1. Pacing: the latch run is about 5 minutes of the same pattern
From 1:40 to about 6:10 there are eight sections, and each follows the same shape: "X is like the thing on a [everyday object]. It prints in place on a pin below the rim. Push/turn/swing it. The setting starts at N." The everyday-object comparison comes six times in a row: camera battery door, pencil case, garden gate, cupboard door, tool case, jewellery box. Here's how to vary it:

1. **Give the run a frame**, so it becomes a comparison rather than a list. Add after "...and pick a tile." in LATCHES: THE PICTURE TILES:
   > "The seven kinds hold the lid in different ways. Clips and snap hooks bend to click on. Sliders and bolts slide into place. Turn buttons and hook clasps swing round. And the draw latch is a lever."
2. **Reorder to match that frame**, and save the hero for last: Clips on the lid → Snap hooks → Sliders and bolts → re-hook → Turn buttons → Hook clasps → **Draw latch last**. "This is the one from the hook" works better as the payoff at the end of the run. Change "And the newest latch, the hook clasp" to "Next, the hook clasp, the newest of the lot."
3. **Re-hook text after the reorder:**
   > "Still coming up, the tool-case latch from the start, a hinge you click on, and a screw jar with no step between the lid and the jar. But first, two latches that swing round."
4. **Move "A latch on anything"** out of the middle of the run, to just before PRINT CHECK AND PRINTING ("One more thing before we print."). That gives a breather between the jar or slope sections and the printing advice.
5. **Vary the visuals:** give each latch a small repeating card (`LOOSE PARTS? · WALL NEEDED · HOW IT OPENS`) that fills in as it's explained. Alternate Section view (bolt, snap hook, draw latch) with overlays (slider, turn button, hook clasp) so no two sections in a row look the same. Before WHICH ONE, add a quick side-by-side of all seven tiles.
6. **Drop two of the six everyday comparisons**, for example the garden gate and the cupboard door. Keep the tool case and the jewellery box, because the hook uses them.

### S2. The draw latch never says how to open it
The app hint says: "To open, pull the lip at its foot outward." Add after "More holds tighter, but it's harder to close.":
> "To open it, pull the lip at the bottom of the lever outward."

### S3. The printing advice is thinner than the channel's other print-in-place videos
The print-in-place hinges video says "Print them flat, as they lie, with supports and brim off", plus "don't scale a print-in-place model down in the slicer", "let it cool, then work each joint gently", and "PETG strings more than PLA, and those strings can bridge a small gap". The name-ornament video repeats supports off, skip the brim, and don't scale. This script only says supports off, then recommends PETG for moving parts with no stringing caveat. "Leave supports off for the latch parts" also suggests supports can be switched off for some parts only.
**Replace the second paragraph of PRINT CHECK AND PRINTING with:**
> "Most of these latches print in place, so the box prints upright, and the lid prints turned over on its top. Turn supports off, and skip the brim. Supports can fill the small gaps the moving parts need, and then they won't move. Don't scale the box down in your slicer either, because the gaps shrink with it. When it's done, let it cool, then work each latch gently until it moves freely. The parts that bend, like the snap hooks and the clips, are sized for PLA. Like the flip-top in the first video, a box you'll open a lot is better in PETG, because it bends more before it cracks. Just keep the stringing down, because PETG strings can bridge a small gap."

Update the slicer card to `BOX UPRIGHT · LID ON ITS TOP · SUPPORTS + BRIM OFF · DON'T SCALE`.
(The flip-top line ties it to the old video: "That strip bends a lot, so print it in PETG. In PLA it can snap after a few uses." That way PLA-for-hooks and PETG-for-flip-tops don't sound like a mixed message.)

### S4. The hook has pictures but no problem to solve, and ends on a forced list of three
"No screws, no glue, and no hardware to buy." is a stock list of three. "No screws" also clashes with Screws in the corners later in the video. The first 15 seconds show three nice things but give no reason to care. **Replace HOOK narration with:**
> "Printing a box is easy. Keeping the lid shut when it tips over in a bag is the hard part. A lever that pulls the lid down tight, like on a tool case. A little hook that swings up round a stud, like on an old jewellery box. A hinge you just click together. Layerling's Lid tool can make all of these now, and they print with the box, so there's nothing extra to buy."

### S5. The clip upgrade line clashes with the old description
- Old: "Each latch is a small clip that stays on the lid, turns, and snaps over a pin on the bin... The clips print on their side, as their own small part."
- New: "...a closed ring, loose enough to turn, so it can't fall off and get lost."

Viewers will wonder how a clip that "stays on the lid" could get lost. Add a bridge after "The clip is still there, and it got an upgrade.":
> "Before, each clip printed as its own small part, and you snapped it on."

Also change "so it can't fall off and get lost" to "so it can't come off", which is the app's wording.

### S6. "Corner screws" was never introduced, and magnet limits need restating
"It works for corner screws too, with the hinge outside." The first video never covered screws, and the button is called **Screws in the corners**. The old video also said "Flush and Pivot pins don't work with magnets". The two-corner option with a hinge only makes sense with an Outside hinge, so say so. **Replace with:**
> "It works for Screws in the corners too, which hold the lid down with real screws, but only with the hinge outside. And like before, magnets still need the Outside hinge, not Flush or Pivot pins."

(Check the magnets-plus-Flush/Pivot limit is still true in 1.191.0 before recording. If it's been lifted, say that instead, because it's another change from the old video.)

### S7. Flush jar: use the button name, and cut the code-speak sentence
- "It works with screw lids, but not together with a tether." becomes "It works with Screw on, but not together with a tether." (A Screw in plug has no step to fill.)
- Cut "The extra width is a ring from the jar's foot up to just under the cap's rim, grouped with the jar the same way the thread is." It's 27 words, copied from the app hint, and "grouped... the same way the thread is" means nothing to a viewer. **Replace with:**
  > "That extra ring is solid, so the jar uses a bit more filament."

  (Check the ring really is solid, not hollow, before recording.)

### S8. Safety captions (on screen only, no extra words)
- MAGNETS IN TWO CORNERS: add the caption from the old video, `KEEP MAGNETS AWAY FROM KIDS AND PETS`.
- SLIDERS AND BOLTS and CLIPS: sliders print as loose small parts. Add the channel's standard `SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS`, as in the print-in-place and ornament videos.

### S9. Sentences over about 25 words
- SETUP: "In this video, we'll go through them. Six new ways to lock a lid, a hinge that clicks on, magnets in just two corners, a screw jar that closes flush, and a sliding lid for a box with a sloped top." (the list runs 31 words) becomes:
  > "In this video, we'll go through them. There are six new ways to lock a lid, and a hinge that clicks on. Then magnets in just two corners, a screw jar that closes flush, and a sliding lid for a box with a sloped top."
- PRINT CHECK: "When you click Make lid, the box and the lid now move together into the middle of the plate, and a hinged lid lies with its hinge on the box's side." (31 words) becomes:
  > "When you click Make lid, the box and the lid now move together into the middle of the plate. A hinged lid lies with its hinge on the same side as the box's."

### S10. Questions for the fact-checker (not narration changes)
- **Printer play:** the old video says "new lids, hinge pins, and snap fits start from your number". Do slider play, bolt play and the snap-in hinge's 0.3 mm read Printer play? If they do, "Three tenths of a millimeter per side is the starting value" is wrong for anyone who has set their number. If they don't, consider adding "These don't use your fit test number." (The print-in-place video says the same thing about Flexi joints.)
- **Changelog test status:** confirm which latches beyond turn buttons and clips-on-lid haven't been test-printed (draw latch? hook clasp? snap-in hinge?), and check M6 still fits.

---

## OPTIONAL

- **Jargon:** gloss "nose" the first time (Sliders): "the lid gets a nose, a small block sticking out from its edge, with a pocket in it." For the draw latch, gloss Clamp: "That's how much it squeezes the lid down."
- **Slider direction:** "Slide it left" changes with the camera angle. Use "As you face the front, slide it left..."
- **Repeated test advice:** "print a test first" comes four times, plus the closing line. With M6's setup line, you could cut the clips line "This one is new, so print one lid and try it before you make a batch." Keep the turn button and hook clasp ones. This is a small saving, so only do it if the word count allows.
- **Height card:** sliders need about 20 mm of wall, the draw latch about 25 mm, and bolts "tall enough". A quick `WALL BELOW THE RIM` card in WHICH ONE would help people choose.
- **Not covered:** "Latches on the back too" (`lid.latchBack`) is a new-looking option the script never mentions. One line would do, if it's new since the first video.
- **Sloped slide-in:** viewers will ask how to cut the top at an angle. Name the tool (an angled Split, from the welcome text "split them with a plane, slanted too"), but check the button name first.
- **Spelling:** narration mixes UK ("jewellery", "grey") with the channel's US "millimeters". The UK voice says them the same either way, so this only matters if the text goes into captions.
- **Setup promise:** the setup checklist leaves out the live preview, which is the first section. Add `LIVE PREVIEW` to the card, or "plus a live preview" to the line.

---

## Checks that passed
- **"Filament" not "plastic":** no "plastic" anywhere in the narration.
- **Em dashes:** none in the narration. No "not X, it's Y" lines, and the one-line closers are fine ("Anything steeper gets a message telling you so." reads as information).
- **Outro:** asks to like, share AND subscribe, and points back to the first lid video.
- **Button names** match messages.en.ts: Print the clips on the lid, Snap-in hinge, Wall as deep as the hinge, Only the two corners opposite the hinge / Only the two front corners, Body flush with the cap, Show a preview beside the box, Undercut, Clamp.
- **Consistent with the earlier lid video and the print-in-place video:** the 3 mm printed-pin advice (old: "make it about three millimeters, so it's strong enough"; new: "a pin of three millimeters or more is strong enough"), latches vs handle sharing the same spot, the clip described like a camera battery door, the tether exclusion, and the lid printing top-down.
