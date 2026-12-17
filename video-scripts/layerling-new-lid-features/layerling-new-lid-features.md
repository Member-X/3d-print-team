# New Ways to Close a 3D Printed Box (Layerling Lid Tool Update)

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling demo (menus + fake cursor, same flow as layerling-bin-with-lid)
Layerling version: 1.191.0 (updated 2026-12-03). Button names from apps/web/src/lib/messages.en.ts: Latches > kind tiles: Clips, Sliders, Bolts, Snap hooks, Draw latches, Turn buttons, Hook clasps; Print the clips on the lid; Snap-in hinge; Wall as deep as the hinge; Only the two corners opposite the hinge / Only the two front corners; Body flush with the cap; Show a preview beside the box.
Follows the lid video (layerling-bin-with-lid, https://youtu.be/CsmECflPWLI), which covered push-in, over the top, click bumps, magnets, hinges, clip latches, slide-in, screw, bayonet, flip-top and tether. This one covers only what's new since.
v2 2026-12-03: Claude fact check (factcheck-claude.md, vs the 1.191.0 source) + independent review (review-independent.md) merged; Codex (factcheck-openai.md, 3 MUST / 10 SHOULD) merged 2026-12-03 evening.
Honesty note: Layerling's own changelog says turn buttons, draw latches and clips printed on the lid were checked in the CAD kernel but not test-printed yet. User decision 2026-12-03: the video shows the lid TYPES (designs), so don't mention whether they've been printed; no per-latch "test first" lines, one general "print one box first" tip in WHICH ONE. Still no strength/durability claims. Narration says to print a test of any new latch first. No claims about how strong or durable they are.

## HOOK (0:00)
[NARRATION]
A printed box is easy. Keeping the lid shut in a bag is the hard part. So how about a lever that pulls the lid down tight, like on a tool case? Or a little hook that swings up and holds it, like on an old jewellery box? Or a hinge that you just click together? All three are new in Layerling's Lid tool, and they print with the box.
[VISUAL] Quick cuts: draw latch lever snapping down, hook clasp swinging up round its stud, snap-in hinge clicking on. All in Layerling.

## SETUP (0:20)
[NARRATION]
A while ago, I made a video on every kind of lid Layerling could make. Push-in, over the top, magnets, hinges, sliding lids and screw caps. It's linked in the description. Since then, the Lid tool has picked up a lot of new options. In this video, we'll go through them. Six new ways to lock a lid, a hinge that clicks on, magnets in just two corners, a screw jar that closes flush, and a sliding lid for a box with a sloped top.
I'll show you how each one works, what the settings do, and where to be careful.
[VISUAL] Lid video thumbnail card. Then a checklist pops in: NEW LATCHES · SNAP-IN HINGE · TWO CORNERS · FLUSH SCREW JAR · SLOPED SLIDE-IN.

## THE BOX AND THE PREVIEW (0:55)
[NARRATION]
Start with a box. I'm using a rounded box, eighty by sixty, and fifty millimeters tall, hollowed with a two millimeter wall and the top open. Select it, and open the Lid tool.
The first new thing you'll notice is the preview. While the Lid panel is open, a grey, see-through lid sits beside the box, right where Make lid will put it. Change a setting, and the preview changes with it. So you can try a hinge or a latch and see it before you commit. If it gets in the way, untick Show a preview beside the box.
[VISUAL] Rounded box 80 x 60 x 50, Hollow 2 mm top open. Lid tool open: grey preview appears beside the box; a setting changes and the preview updates. Checkbox: Show a preview beside the box.

## LATCHES: THE PICTURE TILES (1:40)
[NARRATION]
Latches used to mean one thing in Layerling: a clip, like on a camera's battery door. Now there are seven kinds, and you pick them from picture tiles. Each tile shows a side view of the latch closed, so you can see how it holds before you choose. Choose Push in or Flat, then set Latches to one or more, and the tiles appear. Pick a number that fits along your front wall, then pick a tile. On this box, I'll use one.
Latches go on the side the lid opens at. That's the front, or the side opposite a hinge. And they take the same spot as a handle, so it's one or the other.
[VISUAL] Lid panel: Push in selected, Latches 1, the grid of seven picture tiles (three columns). Zoom on two tiles.

## CLIPS, NOW PRINTED ON THE LID (2:15)
[NARRATION]
The clip is still there, and it got an upgrade. In the first video, the clips printed as small parts beside the lid. Now you can tick Print the clips on the lid, and each clip prints already sitting on its pin at the lid's edge. The end on the lid is a closed ring, loose enough to turn, so it can't fall off and get lost. You print the lid and the clips in one go. Just swing the clips out of the way before you put the lid on.
[VISUAL] Clips tile. Tick Print the clips on the lid. Preview: clips on the lid's pins, the closed ring highlighted.

## SLIDERS AND BOLTS (2:50)
[NARRATION]
Sliders work like the catch on a pencil case. The box gets a rail just below the rim, and the lid gets a nose with a pocket. Each slider prints flat beside the lid, and you slide it into its rail from the right. Slide it left, and it holds the lid. Slide it right, and the lid's free. The sliders print separately, then click past small bumps into their rails, and they're designed to stay there when you open the lid. Each one has grip grooves, an arrow, and the word OPEN on the front, so nobody has to guess which way it goes. It needs about twenty millimeters of wall below the rim. If a slider is stiff or rattles in its rail, change the play. Three tenths of a millimeter per side is the starting value.
Bolts are a little barrel bolt, like on a garden gate, printed in place in a tube that runs along the box's wall. Slide the bolt sideways by its knob, and it goes into a keeper on the lid. Tip the knob into its notch, and it stays there. Tip it back and slide it out, and the lid's free. The bolt starts at six millimeters across, and Bolt travel starts at four millimeters. You can change both. The wall needs room for the tube, and Layerling tells you if there isn't enough.
[VISUAL] Sliders tile; rail on the box, slider beside the lid; arrow and OPEN label close-up. Bolts tile; tube along the wall, bolt slid sideways into the lid's keeper, knob in its notch. Show the real horizontal tube and keeper; if the old "push up" hint or tile is on screen, caption: SLIDES SIDEWAYS IN THIS VERSION.

## SNAP HOOKS (3:45)
[NARRATION]
Snap hooks print as part of the lid, so there's nothing loose at all. Each hook hangs down from the lid's edge, and its barb clicks under a catch on the box's wall. To open it, pull the tab at the bottom of the hook outward. Layerling sizes the arm with a rule meant for PLA, to keep the bend gentle. The layers and the filament still decide whether it cracks. The Undercut setting is how far the barb reaches under the catch. More holds tighter, and makes the arm longer.
[VISUAL] Snap hooks tile; hook hanging from the lid's nose; Section view: barb under the catch. Undercut field.

## A LATCH ON ANYTHING (4:25)
[NARRATION]
Quick side note. The clip latch is also a shape of its own now. You'll find it in the shape library, under the enclosure shapes, called Latch. So you can put one on any box, lid or case you've already made, without building a new box just to get the latch. Click Separate Parts, and it splits into the box's pin, the lid's pin and the clip. Place the pins, then group one with the box and one with the lid.
[VISUAL] Shape library, enclosure section, Latch dragged onto the workplane (Enclosure parts); click Separate Parts.

## RE-HOOK (4:55)
[NARRATION]
Still coming up, the latch from a tool case, a hinge you click on, and a screw jar with no step between the lid and the jar. But first, the turn button.
[VISUAL] Quick teaser of the draw latch, snap-in hinge and flush jar.

## TURN BUTTONS (4:35)
[NARRATION]
A turn button is the little bar you see on a cupboard door. It prints in place on its own pin, on a ledge just below the rim. Turn it a quarter turn, and its end lies over the lid's edge. Turn it back along the wall to open. A small bump clicks it into place at every quarter turn, so it doesn't swing loose. There's no flexible arm holding the lid. The bar just turns over the edge, and a small bump helps it stay there. The bar starts at twenty four millimeters long, and about six millimeters of it reaches over the lid when it's turned. Make it longer for a bigger box.
[VISUAL] Turn buttons tile; bar on its pin on the ledge; rotate it a quarter turn over the lid (manual move / overlay). Button length field.

## DRAW LATCHES (5:15)
[NARRATION]
This is the one from the hook. A draw latch is what you'll find on a tool case. A lever turns on a pin below the rim, and a link hangs from the lever with a hook at the top. Put the lid on, hook the link over the pin at the lid's edge, and push the lever down to the wall. It snaps past the middle point and stays shut, pulling the lid down as it goes. The Clamp setting is how far the link has to stretch when it's closed, and two tenths of a millimeter is the starting value. More pulls it in further, but it's harder to close. To open it, pull the lip at the lever's foot outward.
The moving parts are designed to print in place, upright with the box, without supports. It does need some height, about twenty five millimeters of wall below the rim for a twelve millimeter wide latch.
[VISUAL] Draw latches tile; lever, link and lid pin; lever pushed down past centre (Section view + arrow overlay). Clamp field 0.2 (CLAMP: 0.2 MM · LINK STRETCH); LATCH WIDTH: 12 MM.

## HOOK CLASPS (6:10)
[NARRATION]
And the newest latch, the hook clasp, like on an old jewellery box or a small chest. A flat hook is printed in place on a pin below the rim, and the lid gets a nose with a stud on it. Put the lid on, and swing the hook up, so its slot goes round the stud. Pulling up on the lid shouldn't turn the hook, so it stays shut. To open it, push the tab to the left, and the hook drops down. Keep the box standing upright, and the hook's own weight helps keep it closed.
[VISUAL] Hook clasps tile; hook on its pin, the lid's nose and stud; hook swings up round the stud (overlay).

## A HINGE THAT CLICKS ON (6:55)
[NARRATION]
Now hinges. With the hinge set to Outside, there's a new switch, Snap-in hinge. The pin is printed right on the box's knuckles, and the lid's knuckles become open clips. Hold the lid upright, set it on the pin from above, and press until it clicks. Pull it up to take it off again. So there's no pin to find, and no bit of filament to cut. Layerling recommends a pin of at least three millimeters across.
Here's how the click works. Each clip has a slot that's three tenths of a millimeter narrower than the pin, with a sloped lead-in at its mouth. Pressing down spreads the clip open just a little, until the pin pops into the round part behind it. Once the lid is closed, it's designed not to pull off the pin. It comes off when you hold it upright again. The switch only shows up when the hinge is set to Outside.
There are two more hinge changes. In my first lid video, I said a hinge only goes with a push-in or flat lid, because a rim round the outside would hit the back wall. That's changed. A cap that goes over the outside of the box can now take a hinge too, because Layerling moves the hinge back so the rim swings clear. And for a flush hinge in a thin wall, tick Wall as deep as the hinge, so the hinge doesn't stick into the inside of the box.
[VISUAL] Section view through a lid knuckle: slot narrower than the pin, 45 degree lead-in; arrow pressing down, the pin clicking into the round seat (overlay). Hinge on, Outside, Snap-in hinge ticked; pin on the box's knuckles, open clips on the lid's knuckles. Over the top + hinge. Flush hinge + Wall as deep as the hinge, before and after in Section view.

## MAGNETS IN TWO CORNERS (7:45)
[NARRATION]
Magnets in the corners used to fill all four corners, with a magnet in the box and one in the lid at each. Now there's Only the two corners opposite the hinge. The hinge holds the back, and the two corners hold the side the lid opens at, so that's four magnets instead of eight. That helps on a narrow box that doesn't have room for four. It works for corner screws too, with the hinge outside. Without a hinge, the same switch puts them in the two front corners.
[VISUAL] Magnets in the corners + hinge; tick Only the two corners opposite the hinge; two corners' pockets stay in the box AND the lid, two disappear. Card: TWO CORNERS · FOUR MAGNETS TOTAL.

## A SCREW JAR THAT CLOSES FLUSH (8:15)
[NARRATION]
On a straight jar like this one, the Screw on cap sticks out past the body, so you get a little step. Tick Body flush with the cap, and Layerling widens the jar below the cap to the cap's width, all the way down to its foot. Close it, and the jar and the cap line up like one smooth shape. It works with Screw on lids, but not together with a tether. The extra width is a ring from the jar's foot up to just under the cap's rim, grouped with the jar the same way the thread is. If your jar has a rounded or narrower foot, it gets filled out to a straight side.
[VISUAL] Cylinder hollowed; Lid: Screw on; step between cap and jar; tick Body flush with the cap; jar widens; cap on, flush (Transparent off).

## A SLIDING LID ON A SLOPE (8:45)
[NARRATION]
And one for display boxes. If you've cut the top of a box off at an angle, up to thirty degrees from flat, it can now take a slide-in lid. The grooves run down the slope, and the lid slides along it. Anything steeper gets a message telling you so.
[VISUAL] Box with the top cut at 20 degrees; Lid: Slide-in; grooves running down the slope; lid slides along it.

## PRINT CHECK AND PRINTING (9:10)
[NARRATION]
When you click Make lid, the box and the lid now move together into the middle of the plate, and a hinged lid lies with its hinge on the box's side. Run Print check before you export, so you can see any thin spots or overhangs.
Most of these latches print in place, so the box prints upright, and the lid prints turned over on its top. Keep supports out of the moving parts, and if you use a brim, check it doesn't join anything that has to move. Either can fill the small gaps the moving parts need, and then they won't move. Don't scale the box down in the slicer either, because the gaps shrink with it. When it's done, let it cool, then free each moving part gently. For a box you'll open a lot, PETG bends more before it cracks, just like the flip-top in the first video. Watch for strings, though, because PETG can leave fine strings across those small gaps.
[VISUAL] Make lid: box and lid slide to the middle of the plate. Print check panel. Slicer card: BOX UPRIGHT · LID ON ITS TOP · NO SUPPORTS ON THE LATCHES. Card: OPENED A LOT? TRY PETG.

## WHICH ONE (9:50)
[NARRATION]
So which one? For a box you open every day, snap hooks are quick, and they print with no loose bits. Sliders are quick too, and their rails are designed to keep them attached. Turn buttons have no flexible arm holding the lid. For a lid you want pulled down tight, try a draw latch. A hook clasp suits a keepsake box or a little chest. And if the lid has to come off now and then, the snap-in hinge lets you click it off.
Whichever you pick, print one box and try it before you make ten, because every printer comes out a little different.
[VISUAL] Cheat sheet card: EVERYDAY → SNAP HOOKS / SLIDERS · NO FLEXIBLE ARM → TURN BUTTONS · PULLED DOWN TIGHT → DRAW LATCH · KEEPSAKE → HOOK CLASP · REMOVABLE LID → SNAP-IN HINGE. Card: PRINT ONE, THEN MAKE TEN.

## OUTRO (9:40)
[NARRATION]
That's the new stuff in the Lid tool. Which one would you put on your next box? Tell me in the comments. If this helped, give it a like, share it with someone who prints boxes, and subscribe for more designs you can make in Layerling. And if you missed the first lid video, it's linked below.
[VISUAL] All the boxes side by side in Layerling. LIKE / SHARE / SUBSCRIBE. End screen: lid video.

---
CHAPTERS (from the v3 voiceover, 9:19): 0:00 Intro · 0:46 The box and the preview · 1:14 Seven kinds of latch · 1:45 Clips on the lid · 2:06 Sliders and bolts · 3:08 Snap hooks · 3:33 A latch on anything · 4:03 Turn buttons · 4:33 Draw latches · 5:13 Hook clasps · 5:37 Snap-in hinge · 6:46 Magnets in two corners · 7:09 Flush screw jar · 7:38 Sloped slide-in · 7:51 Printing · 8:37 Which one
Titles: "7 Ways to Lock a 3D Printed Box (New in Layerling)" · "Draw Latches, Hook Clasps and More: Layerling's New Lids" · "New Lid Tricks for 3D Printed Boxes"
Thumbnail text: 6 NEW LATCHES
Tags: 3d printed box latch, draw latch, snap fit hook, print in place hinge, Layerling
