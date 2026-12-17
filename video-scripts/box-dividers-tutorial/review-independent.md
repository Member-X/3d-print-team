# Independent review: box-dividers-tutorial.md (2026-12-16)

Reviewer checked the script against the Layerling source in C:/Users/steve/layerling (messages.en.ts, lidTool.ts, ShellPanel.tsx, shellGridLimits.ts, docs/guide/en/06-edges-and-hollowing.md), against three earlier scripts (stacking-box-tutorial, layerling-bin-with-lid/layerling-lids-long, layerling-new-lid-features), and against web sources on battery storage and organizer design. The script was not edited.

Summary: 4 MUST FIX, 12 SHOULD FIX, 7 OPTIONAL. The biggest problem is the card box labels. With 50 % dividers the lid finds only one compartment, so it gets one label, not one per set. The stacking-box video ran into the same thing.

---

## MUST FIX

### M1. Card box labels can't work with 50 % dividers (contradicts the stacking-box finding)
The lid finds compartments by cutting the box 0.3 mm below the rim (`lidRoomsForShapes` → `lidRimHeight` in lidTool.ts:6746 / 4029). Dividers at 50 % don't reach that cut, so the lid sees one opening and the panel offers **one** label. It does not give one per set. The stacking-box notes record the same thing: "labels NOT used: a stackable box's dividers stop 4.25 mm below the rim, so the lid sees one opening". Split lids use the same measurement, so the battery box (Flush) is fine.

Current (card box):
> For the height, I don't want the walls as tall as the cards. Fifty percent holds them upright, and the tops stand clear, so you can grab a whole stack. (pause)
> ...
> Then Labels for the compartments. The panel numbers each compartment and gives me a line of text for each, so I type the set names.

**Recommended fix (B): move the labels to the battery box.** It already has Flush dividers, and split lids do take labels (lidTool.ts:4140-4147 hands each split lid its own compartments' labels). Labelled lids that say AA / AAA / 9V / COIN are also more useful than set names. Check this on screen before recording.

Card box: keep 50 % and the Over the top lid, and drop the two label paragraphs. Replace them with:
> For the lid, I pick Over the top. Its rim goes around the outside, so nothing reaches down inside to press on the cards. (pause)
> I'd love to cut the set names into this lid, but labels need dividers that reach the rim, because that's where the lid looks for the compartments. With low dividers, it only sees one big opening. So I'll save labels for the next box.

Battery box, after "Every lane gets its own lid.", add:
> And because these dividers go right up to the rim, I can label them. Under Labels for the compartments, I pick Outside and type AA, triple A, nine volt and coin. Each name is cut into its own lid.

Hook: change "A card box sized for sleeved cards, with the set names cut into the lid." to
> A card box sized for sleeved cards. A battery box with its own labelled lid for each size.
(and delete the old battery sentence in the hook).

Chapter list: "3:10 Card box: lanes and low dividers" and "5:00 Battery box: a labelled lid for each lane".

**Alternative fix (A), if the card box must keep its labels:** click Flush. Then replace the height paragraph with:
> For labels, the walls have to reach the rim, because that's where the lid looks for the compartments. So I click Flush. The cards sit a little below the rim, so leave some finger room in each lane.
In that case the lanes need to be wider than 70 mm or the cards are hard to pull out. Version B is simpler.

The [VISUAL] cues need to move with whichever version you pick. Version B means taking "Labels: Outside, four text rows filled with set names" out of the card box and putting "Labels: Outside, AA / AAA / 9V / COIN on the four lids" into the battery box.

### M2. USB stand: "Depth of the last pocket" only changes the newest pocket
ShellPanel.tsx:733-734: the slider edits `pockets[pockets.length - 1].depth`. Each new pocket starts as deep as its part is tall, so every stick slot would be 45 mm deep and every SD slot 32 mm deep unless you set the depth again after each one. The narration says "make the next pocket, and the next" and never mentions this.

Replace:
> Then I move the stand-in over and make the next pocket, and the next. Eight slots, in two rows.
with:
> Then I move the stand-in over and make the next pocket. The depth setting only changes the newest pocket, so I set each one to twenty as I go. Eight slots, in two rows.

And replace the SD line with:
> And a row of thinner slots for SD cards. Those are thirty-two by twenty-four millimeters, and just over two thick, so again, I add a little play, and set each slot about fifteen deep.
[VISUAL] add: "Depth of the last pocket" set again after each new pocket.

### M3. Battery safety: no line on 9V terminals or coin cells
The box puts 9V batteries and loose "coin cells and spares" together in a drawer. US fire departments warn that 9V posts shorted by metal objects in junk drawers have started house fires. The CPSC says a swallowed coin cell can burn through a child's throat in as little as two hours. The video calls this a kitchen drawer box, so it needs both warnings.

After "Now you open just the triple As, take one, and the rest stay shut." add:
> Two safety notes. Keep coin cells in their packaging, and keep this box out of children's reach, because a swallowed coin cell can do serious harm within hours. And keep keys, coins and paper clips out of the battery lanes. Metal across the two posts of a nine volt can short it and start a fire.
[VISUAL] card: "COIN CELLS: KEEP IN PACK, OUT OF REACH · NO METAL NEAR 9 V POSTS".

Sources: [Colorado Springs FD, 9-volt battery fire safety](https://csfd.coloradosprings.gov/page/9-volt-battery-fire-safety), [Idaho DOI, 9-Volt Battery Safety](https://doi.idaho.gov/psa/9-volt-battery-safety/), [CPSC Button Cell / Coin Battery Information Center](https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Button-Cell-Coin-Battery-Information-Center), [HealthyChildren.org (AAP)](https://healthychildren.org/English/safety-prevention/at-home/Pages/What-Parents-Need-to-Know-about-Button-and-Lithium-Coin-Batteries.aspx).

### M4. Toy box: no small-parts line for young children
The toy box holds "small figures, building bricks" for "small fingers" and "a kid". It needs one line.

After "Now a piece slides up and out with one finger, instead of getting stuck in a corner." add:
> Small pieces like these are a choking risk for kids under three, so this one's for older kids.

---

## SHOULD FIX

### S1. Toy box is built with 1.2 mm dividers, then "Before you print" says go thicker for a toy box
The build never changes Divider thickness, so it stays at 1.2. Then line 100 says: "For a toy box that's going to get dropped, go thicker." That contradicts what we just built. Set it during the build.
After "That's six compartments. (pause)" add:
> This one's going to get dropped, so I set Divider thickness to two millimeters.
Change line 100 to:
> First, divider thickness. One point two millimeters is fine for cards and small parts. For anything that gets dropped, like the toy box, go thicker. It goes up to three.
[VISUAL] toy box: Divider thickness 1.2 → 2.

### S2. Finger notch reads differently from the lid video
Lid video (layerling-lids-long.md, HANDLE): "Finger notch cuts a little scoop into the front wall, just under the lid, so a fingertip can lift it."
This script: "under Handle, Finger notch gives the lid four grooves for your thumb."
Both are correct, because a slide-in lid gets grooves (lid.handleHint.notchSlide). The script should say so, so returning viewers don't think it changed.
> And under Handle, Finger notch does something different on a slide-in lid. Instead of a notch in the wall, you get four grooves across the end of the lid, to push it out with your thumb.
[VISUAL] add a close-up of the four grooves. They aren't shown right now.

### S3. Click bumps also read differently from the lid video
Lid video: "small round bumps on the lip, and matching dimples in the bin's wall. Push the lid down, and it clicks." This script describes one bump under the lid's end. Add the same short framing:
> I tick Click bumps. On a slide-in lid, that's one small bump under the end of the lid. It clicks past the front wall, so the lid doesn't slide open in the toy bag.
(This also fixes the 29-word sentence.)

### S4. "Slides in from picks that wall." will sound wrong in TTS
Replace with:
> There's a setting called Slides in from, which picks that wall. I leave it on the front.

### S5. Battery box narration never picks the lid type
The [VISUAL] shows "Lid: Push in", but the narration skips it. Split lids only work with Push in, Over the top, Both sides or Flat, and the hinge needs Push in, Flat or Over the top. Replace "Now the lid, and this is a good one. In the Lid panel, under Split the lid, I pick One per compartment." with:
> Now the lid. I pick Push in, and then, under Split the lid, One per compartment.
(This also removes the staged "this is a good one".)

### S6. Loose insert on the copy: the split lids won't stay split
The insert takes the dividers out of the box. A lid follows its box, and with no dividers left a split lid stays one lid (lid.splitNoDividers). The script implies that copy still has its per-lane lids. Change the last battery line to:
> Its outer wall stops four and a half millimeters below the rim, so a lid still fits, but it's one lid now, since the box itself has no dividers.
[VISUAL] add a "4.5 mm" label on a section view. The narration says it but nothing shows it now.

### S7. "Cotton buds" is UK wording
> That's handy in a bathroom drawer, with hair ties, cotton swabs and things that leak.

### S8. Desk tray: pens and a ruler don't fit a front-to-back wedge
The tray is 220 x 140, so the inside is 216 x 136. A Bic Cristal is about 149 mm long, and a 6-inch / 15 cm ruler is about 160 mm overall. A wedge "on the left" runs front to back (136 mm), so neither lies flat in it. Either run the pen section along the back (216 mm), or say the pens stand up:
> I use one to make a long, narrow wedge along the back, for pens and pencils, and a small corner at the end for erasers.
(Then "Mirror left to right" still copies the corner. Or keep the left wedge and change it to "for pens that stand up".) Also add the eraser corner to the [VISUAL], which doesn't show it now.

### S9. Bed size for the 217 mm card box and the 220 mm desk tray
The channel speaks to the wider community. Many printers have 220 x 220 beds (Ender 3) or 180 mm beds (A1 mini). The card box lid comes out about 221 mm, so it won't fit a 220 bed. Replace "At this size, print the box and the lid as two separate jobs." with:
> At this size, print the box and the lid as two separate jobs. And check your bed first. The lid is over two hundred and twenty millimeters long. On a smaller printer, make two lanes instead of three.
Desk tray: add "If your bed is two hundred and twenty or smaller, trim the tray a little, so there's room around it."

### S10. USB stand: box size and the "half a millimeter each way" play
The narration never gives the stand's size (every other box gets one), and the design notes don't either. Also, "plus half a millimeter each way" could mean 0.5 in total or 0.5 per side. The stacking video used "a quarter of a millimeter on each side" for its foot. Suggested:
> I make a box the size of the stick, plus half a millimeter in width and thickness. That's a quarter on each side, so it won't be too tight.
Then add the base box size after "That box is hollowed with the top open" (for example "about a hundred and ten by sixty, and thirty tall"). Use the real built size, and make sure it's at least 20 mm plus the floor tall.

### S11. Hook overpromises "a slot shaped to each USB drive"
The build uses one stand-in for all eight slots. Replace with:
> A stand with slots shaped to your own USB drives.
Or add one line in the build: "If your drives are all different, use a stand-in for each one."

### S12. Fit advice: point to the fit test instead of only Tight / Normal / Loose (lid and stacking videos)
Lid video: "If you've measured your printer, the gap already starts at your number, so nudge that instead of clicking Normal." Stacking video: "If you've run Layerling's fit test, it starts from your own number instead." This script only says to pick the next looser fit, and it leaves out "on each side". Replace line 102 with:
> And third, print one small box with its lid first. Normal is a gap of point two millimeters on each side, and loose is point three. Better still, print Layerling's fit test once, and every lid starts from your printer's own number. That's in my video on lids.
Also replace line 103, because "every lid Layerling makes" is out of date now that the new-lid-features video exists:
> If you want more on lids, I've got two videos on Layerling's lids, and one on stacking boxes. They're all linked in the description.

---

## OPTIONAL

- **O1.** Elephant's foot. The lid and stacking videos both name it when lids are tight at the bottom edge. One clause on line 102 would match them: "If it only catches at the bottom edge, that's usually elephant's foot, and your slicer can fix it."
- **O2.** Point to the lid video instead of re-explaining the hinge. Battery box after "...as the pin.": "I covered filament pins in the lid video, so I'll keep this quick." Split lids need the Outside hinge (lid.error.splitHingeStyle). You could add: "A split lid needs the Outside hinge, so that's the one to pick."
- **O3.** Long sentences (over 25 words):
  - Line 16 (28 words): "They all start as the same plain box. Every divider in them comes from one panel in Layerling, a free CAD program that runs in your browser."
  - Line 108 (34 words): "So that's five boxes from one panel. Even grid when you want it quick, and By hand for exact sizes. Scoops for small fingers, shaped pockets for odd shapes, and a lid for each compartment when you only want to open one."
- **O4.** Small AI-sounding lines. "Yours will be different, and that's the point." → "Yours will be different, so measure your own." Also, "Okay, let's build something real." is fine, but "something real" is a bit of filler; "Okay, let's build the first one." works.
- **O5.** Toy box: "Flush dividers make deep, narrow pits". The compartments are about 58 x 57 mm, so "narrow" isn't quite right. Try "Flush dividers make deep pits, and small hands have to dig."
- **O6.** Narration not shown in the [VISUAL]s. Add shots for: the dividers cut down under the slide-in lid (section view); "nothing reaches down inside to press on the cards" (section view of the Over the top rim); "open just the triple As" (one lid lifted on its hinge); "more than half of it stands up to grab" (stick dropped into a slot); paper clips sliding out over the scoop.
- **O7.** Chapter times are estimates that run to 9:50, but the voiceover is 8:50. Retime them from the final voiceover. All the fixes above add roughly 30-45 s and take nothing out, so the video stays above the 8:10 minimum.

---

## Checks that passed
- Facts checked against source: up to 8 dividers each way; 1.2 mm default divider thickness, 3 max (shellGridLimits); 12 mm default scoop radius; quick heights 25/50/75/Flush; sizes shown on the box while the panel is open; the first switch to By hand turns the grid into walls; "Click a compartment and a new wall splits just that one"; Slant and Mirror left ↔ right exist; slide-in grooves in three walls with the fourth cut down, and dividers cut down under it; the slide-in bump and the four thumb grooves; split lid knuckles in one line with one pin; the insert wall 4.5 mm below the rim; the Shaped pocket text; the Filling height text; fit 0.1/0.2/0.3.
- Battery sizes (AA 14.5 x 50.5, AAA 10.5 x 44.5, 9 V 26.5 x 17.5 x 48.5) and card sizes (63 x 88, sleeved about 66 x 91) are right. The lane widths (32/24/30, about 70 for cards) leave play. Sticky notes: 3 in = 76.2 mm, so a 78 mm compartment works.
- The outro asks for like, share AND subscribe. No temperatures. No em dashes in the narration. US spelling throughout except "cotton buds".
- Framing: all five examples are built, and the hook's list matches the sections (see S11 for the USB wording).
- Matches the stacking video on 2 mm walls, 1.2 mm dividers and the loose insert. Matches the lid video on the 1.75 mm filament pin and the Outside hinge. Matches the new-lids video on hinge and lid types.

## Web check on omissions
Organizer guides mostly add three things the script lacks: print a small test first, thicker dividers for heavy use (1.6 mm standard, 2.4 mm+ heavy duty), and bed size. S1, S9 and S12 cover these. [Snapmaker organization guide](https://www.snapmaker.com/blog/3d-printed-organizers/), [MakerWorld parametric storage box](https://makerworld.com/en/models/1859912-parametric-storage-box-with-customizable-dividers), [DigiKey Bento3D box tutorial](https://www.digikey.com/en/maker/tutorials/2025/how-to-design-a-custom-storage-box-in-bento3d).
