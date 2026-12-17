# Print-in-Place: How Hinges Print Already Moving (Layerling)
Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling demo (real Layerling footage via layerling-recorder, menus + fake cursor, like layerling-bin-with-lid) + motion overlays
STATUS: fact-checked 2026-11-16 (Codex factcheck-openai.md + Claude fact-checker against Layerling source + independent reviewer), fixes applied.
Companion videos: Every Kind of Lid (https://youtu.be/CsmECflPWLI): fit test, lid hinge with a filament pin, teardrop pin holes. 7 print fails (elephant's foot fixes). Tree vs normal supports (45° from straight up, PETG gap, part cooling).
Layerling facts (messages.en.ts / flexiJoints.ts / FlexiPanel.tsx): Flexi joints, subtitle "Cut a flat body into links that move" · Cut along (Longer side default / X / Y) · Links move (To the sides default / Up and down) · Joints = slider pre-filled from the body's size (no "automatic") · Clearance 0.4 default, 0.1–1, hint "0.4 mm suits most printers; take more if the links stick together" · Swing to each side 30° default (actual can be less; status line reports it) · Fold up and down by (45° default) · Links all the same length (ticked by default; untick to get First/Last joint from the start/end) · Make links → links returned in one Bundle "<name> (flexi)", each link its own body · knuckle = two 45° cones, radial gap = clearance×√2 so the gap across the faces equals the clearance · Flexi does NOT read Printer play · Check clearance has "Check the separate parts of one object (print in place)" · Print check: thin walls, parts in the air, small plate contact, overhangs (45°), open meshes; never changes the design · Lid hinge: 1.75 mm pin, teardrop pin holes ON by default. Hinge SHAPE (hingeGeometry.ts): default style With pin (printed pin through the knuckles); With cones = cones on every other knuckle nest into recesses, no pin, no bridge, prints lying flat (45° cones); clearance 0.4, 5 knuckles default; fields Knuckles, Opening angle, Clearance. Section added 2026-11-16 after the voiceover was approved; spliced in.
Footage plan: fish sketch → extrude 8 mm → Flexi joints (side) → Make links → section view through a joint → wiggle (manual rotation of links for the B-roll, labelled as a preview) → strip → Flexi joints (Up and down) → section view → three test strips 0.3/0.4/0.5 → Check clearance → Print check. No physical prints exist yet: never claim a printed result on screen.

## HOOK
**[NARRATION]**
A fish like this can come off the printer in one piece, with every joint already built in. Nobody puts it together. There's no glue and no pins. So how does a printer make a joint that can move, when it builds everything as one stack of layers?
**[VISUAL]** The flexi fish in Layerling, links turned to show the swing (labelled "LAYERLING PREVIEW"). Title: "PRINTED ALREADY ASSEMBLED".

## SETUP
**[NARRATION]**
That's called print-in-place. The parts print already put together, and they move after a gentle wiggle once they cool. Today I'll show you the three tricks that make it work. Then we'll build two kinds of joint in Layerling, a free CAD program that runs in your browser. One wiggles side to side, and one folds up and down like a keychain. At the end I'll answer the question you might be asking. If the printer lays hot filament right next to the joint, why doesn't it just weld itself shut?
**[VISUAL]** Three numbered cards: GAP, SHAPE, PRINT IT RIGHT. Layerling opening in a browser. A wiggle fish and a folding band side by side. A question mark over a joint.

## TRICK 1: THE GAP
**[NARRATION]**
The first trick is a gap. Inside each part, the hot filament bonds to the layers around it. Between the moving parts, we leave a small space of air, all the way round the joint. It's usually a few tenths of a millimeter on each side. Layerling starts at zero point four.

That gap is a balance. Too small, and the filament from one side squishes or strings into the other, and the joint fuses. Too big, and the joint wobbles and feels loose, or the knuckle can pop out. Every printer is a little different, so the right gap depends on your printer, your filament and your settings.

If you watched the lids video, this is the same idea as the fit test there. But that test is a pin in a hole, printed apart. These joints print together, so they need their own test, and Layerling's joints don't read that fit test number. I'll show you a quick joint test later, and the lids video is linked in the description.
**[VISUAL]** Cutaway diagram: knuckle inside socket, an air gap ring highlighted; label "0.4 MM EACH SIDE". A slider: TOO SMALL (fused, red) ... TOO BIG (wobble, orange). Thumbnail of the lids video with "FIT TEST: PIN IN A HOLE".

## TRICK 2: THE SHAPE
**[NARRATION]**
A gap on its own isn't enough, because the printer builds from the bottom up. Each new layer needs something under it. If too much of the joint hangs out over thin air, the filament can droop into the gap below, and the joint sticks.

Most printers can handle an overhang up to about forty-five degrees from straight up without support. Go much past that, and it gets harder, though the real limit depends on your printer and cooling. So print-in-place joints are shaped around that rule. The knuckle in Layerling's joints is wider in the middle and narrower at the ends, made of two cones at forty-five degrees. The bottom cone grows outward a little on every layer, each layer mostly resting on the one below. The socket's roof slopes in at the same angle, so it never hangs out over the gap either.

That shape does a second job. Because the knuckle is fatter in the middle, it's trapped. It can't slide up out of the socket, and it can't pull out sideways. So the joint holds together, even though the two parts never touched while they were printing.
**[VISUAL]** Side view: a flat-topped pin over a gap (droop, red X) vs a double-cone knuckle (green check). A 45° marker measured from vertical. Layers stacking up the cone one by one. Arrows trying to pull the knuckle up and sideways, blocked.

## TRICK 3: PRINT IT RIGHT
**[NARRATION]**
The third trick happens at the printer. Print these links flat, exactly as they were designed, with supports turned off. Supports could fill the gaps and glue things together. Skip the brim too, because it can join the bottoms of the links.

Watch the first layer. It gets squished onto the plate, so it spreads a little wider than the rest. That's called elephant's foot, and it can close up a gap right at the bottom, where these joints start. Raising the nozzle a hair on the first layer helps, and most slicers have an elephant foot compensation setting that shrinks the bottom layer. The print fails video has more on it.

When the print is done, let it cool, then work each joint gently. Bend it a little each way until it frees up. If one is really stuck, don't pry it with a knife or pliers. Try a bit more clearance next time instead.
**[VISUAL]** Slicer panel: "Supports: OFF", "Brim: OFF". First-layer close-up: bottom layer spreading into the gap (warn). "ELEPHANT FOOT COMPENSATION" setting. Links flexing a little more each time (animation).

## SIDEWAYS GAPS VS UP-AND-DOWN GAPS
**[NARRATION]**
There's a catch with gaps that's easy to miss. A gap beside a part, side to side, depends on how accurately the nozzle places each line. A gap above or below a part works differently, because the slicer cuts the model into layers. With zero point two millimeter layers, a flat gap thinner than one layer can disappear completely when it's sliced, and the two parts print as one.

So flat gaps above or below a part need at least one full layer of air, and two is safer. Check the layer preview to be sure. That's one more reason joints use cones instead of flat shelves. A sloped gap gets sliced into lots of small steps, instead of one thin layer that might vanish.
**[VISUAL]** Side view: a 0.1 mm flat gap between two 0.2 mm layers gets swallowed by one layer (red). Then a 0.4 mm gap = two layers (green). A sloped cone gap sliced into stair steps.

## ROUND HOLES ON THEIR SIDE
**[NARRATION]**
The forty-five degree rule shows up in holes too. A round hole printed lying on its side has a ceiling that's almost flat at the very top, so it tends to sag. That's why you'll see teardrop holes, with a pointed top made of two forty-five degree slopes. Layerling has a teardrop hole shape, and its lid hinges use teardrop pin holes by default, so they print without that droop.
**[VISUAL]** A round hole on its side with a droopy top (warn), then a teardrop hole with a 45° roof (check). Layerling "Teardrop hole" shape and the lid hinge "Teardrop pin holes" checkbox (ticked).

## RE-HOOK
**[NARRATION]**
Those are the tricks. Now let's build some, and at the end I'll come back to that question about welding shut.
**[VISUAL]** Cards collapse into a checklist; cut to Layerling.

## DRAW THE FISH
**[NARRATION]**
Here's Layerling, open in Chrome. I've drawn a simple fish outline and pulled it up into a flat body, about eight millimeters thick. Flexi joints needs a body lying flat on the plate. Where the joints go, it should be at least about six millimeters high and twelve wide, so there's room for the knuckle.
**[VISUAL]** Layerling editor: fish sketch extruded to 8 mm, lying on the workplane. Dimension labels.

## FLEXI JOINTS
**[NARRATION]**
With the fish selected, I click Flexi joints. The panel says it cuts a flat body into links that move. Cut along is set to the longer side, which is nose to tail. Links move is set to the sides, so the fish will wiggle.

Then there's Joints, how many cuts to make. Layerling has already filled in a number that fits the body, so I'll leave it as it is for now.
**[VISUAL]** Cursor clicks "Flexi joints" in the ribbon. Panel: Cut along = Longer side, Links move = To the sides, Joints slider with its number. Highlight ring on each control as it's named.

## CLEARANCE AND SWING
**[NARRATION]**
Clearance is the gap from trick one, zero point four millimeters to start. The hint underneath says that suits most printers, and to take more if the links stick together.

Swing to each side is how far each link can turn before it bumps into the next one. Thirty degrees is the default. The cut between the links opens out in a V, so they have room to turn. On a small joint the real swing can come out a bit less, and the message at the end tells you the number you actually got.
**[VISUAL]** Clearance field 0.4 with its hint text zoomed. Swing to each side 30°. Overlay: a V-shaped cut with an arc either side.

## MAKE LINKS
**[NARRATION]**
Then Make links. The fish gets cut into links, each joined to the next with a knuckle and socket. The status line tells you how many links and joints it made, and how far each one swings. It also says to print them as they lie, in one piece.

The links come back bundled together, and each one is its own body. So you can still give one link its own color for a multicolor print. Just don't move a link on its own, or its joint won't line up.
**[VISUAL]** Click "Make links". Fish splits into links. Status message zoomed. A link recolored.

## SEE THE JOINT
**[NARRATION]**
Let's look inside. I'll turn on the section view and cut straight through a joint. There's the knuckle, standing upright in its socket, with the thin gap all the way round it. You can see the two cones, top and bottom, and how the socket wraps around the fat middle, so the knuckle can't come out. Layerling sets the clearance across those sloped faces, not just straight out to the side. So the gap stays even all the way up the cone.
**[VISUAL]** Section view on, cutting plane through one joint; hatch fill on cut faces. Zoom on the knuckle; overlay arrows point at the gap and the cones.

## TWEAK IT
**[NARRATION]**
If you want the joints in particular places, you can set the number of joints yourself. Links all the same length is ticked to start with. Untick it, and you can set how far the first joint sits from the nose, and the last one from the tail. If a joint doesn't fit, Layerling tells you which one and what's wrong, like how wide the body is there, so you know what to change.
**[VISUAL]** Joints slider changed; "Links all the same length" unticked; First joint from the start / Last joint from the end appear. An error message example (overlay).

## FOLDING KEYCHAIN
**[NARRATION]**
Now the second kind. I've made a flat strip with rounded ends, like a keychain tag. This time, in Flexi joints, I set Links move to Up and down. Now each cut becomes a hinge that folds, instead of a pivot that swings.

For folding, the body needs a bit more room. Where the hinges go, it should be at least about five millimeters high and fifteen to twenty wide.
**[VISUAL]** Strip body. Flexi joints panel: Links move = Up and down. Size guidance overlay "≈5 MM HIGH · 15–20 MM WIDE".

## FOLD SETTINGS
**[NARRATION]**
The swing setting turns into Fold up and down by, the angle each band can fold. I'll make the links and look at a hinge. Here the knuckles sit side by side across the cut, taking turns between the two bands, with a cone on one knuckle reaching into the next. It's the same idea as before, a trapped shape with a gap all round, just turned on its side.
**[VISUAL]** "Fold up and down by" set. Make links. Section view across a fold hinge; knuckles alternate; cone highlighted.

## THE HINGE SHAPE
**[NARRATION]**
Layerling also has a ready-made Hinge in its shapes. Its default style prints a pin right through the knuckles. Switch Style to With cones, and there's no pin at all. Cones on every other knuckle nest into recesses in the others, so it prints lying flat without sagging. Those cones are forty-five degrees, the same rule again. Clearance starts at zero point four, like the joints, and you can set the number of knuckles and the opening angle.
**[VISUAL]** Shapes panel: Hinge dropped on the plate. Inspector: Style = With pin, then With cones (hint text zoomed). Section view through the knuckles showing a cone in its recess. Clearance 0.4, Knuckles, Opening angle fields ringed.

## A CLEARANCE TEST
**[NARRATION]**
Here's a quick way to find your number. Make three short strips, each with two or three joints. Give the first one zero point three millimeters of clearance, the next zero point four, and the last zero point five. Print all three together. Then check which joints move freely and still hold together. The smallest gap that does both is your starting point for joints like these. Write it on a piece of tape on the printer, with the filament and layer height you used, and test again when those change.
**[VISUAL]** Three small strips in Layerling, labeled 0.3 / 0.4 / 0.5 MM. Overlay (illustration): 0.3 stuck (red), 0.4 moves (green), 0.5 loose (orange). A tape label on a printer.

## CHECK BEFORE YOU PRINT
**[NARRATION]**
Before you export, run Print check. It flags walls that are too thin for your nozzle, parts floating in the air, and overhangs that may need supports. It only reports, and never changes your design. It doesn't check moving parts, though. For that, there's Check clearance, with an option for print-in-place parts. It finds links that touch or sit too close. Even then, only a printed test tells you for sure.
**[VISUAL]** Print check button; results panel. Check clearance with "Check the separate parts of one object (print in place)" ticked; results.

## CHOOSING A HINGE
**[NARRATION]**
If you're making a box, there's another option. In the lids video, Layerling's lid tool made a hinge with a separate pin, often just a piece of filament pushed through. You fit that pin after printing, and you can take the hinge apart again. A print-in-place hinge saves the pin and the putting together, but it only works if the gap is right. So if your printer is new to you, print a short test strip first.
**[VISUAL]** Split screen: lid hinge with a 1.75 mm filament pin (from the lids video) vs a print-in-place fold hinge. Pills: "FIT AFTER PRINTING" / "NO ASSEMBLY".

## PRINT TIPS
**[NARRATION]**
A few tips before you print. PLA is fine for most of these. Print them flat, as they lie, with supports and brim off. Keep the part cooling fan strong, so the cones set before they can sag. PETG strings more than PLA, and those strings can bridge a small gap. Fix the stringing first, then try a little more clearance. If every joint fuses, check your flow, because extra filament makes the knuckles fatter and eats the gap. And don't scale a print-in-place model down in the slicer. The gap shrinks with it, and the joints fuse. Print a short section with two or three joints before you print a whole fish.
**[VISUAL]** Checklist builds: PLA ✓, FLAT, SUPPORTS + BRIM OFF, FAN STRONG, PETG: FIX STRINGING, CHECK FLOW, DON'T SCALE DOWN, TEST A SHORT SECTION. Caption: "SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS".

## WHAT ELSE USES THIS
**[NARRATION]**
You'll see these ideas all over the place. Fidget toys, articulated animals, chain links, box hinges and little ratchets often print in place, using the same tricks. The details change, but there's always a gap where things move.
**[VISUAL]** Quick montage of icons: articulated animal, chain, box with hinge, ratchet, fidget.

## PAYOFF: WHY IT DOESN'T WELD SHUT
**[NARRATION]**
So, back to the question from the start. The filament next to the joint is only hot for a moment. With the cooling fan on, each line firms up quickly, so the gap only has to make it through that short window. The cones keep each new layer resting on the one below, so nothing droops into the gap. With supports off, nothing fills it either. Now and then a few thin strands still cross the gap. That's why you bend each joint a little at first. You're snapping those strands, not breaking the joint.
**[VISUAL]** Animated cross-section printing layer by layer: two parts rising side by side with a gap between, cones growing at 45°, a fan cooling each line; a few thin strands snap as the joint bends.

## OUTRO
**[NARRATION]**
Try a flexi fish first. It's small, quick, and it tells you a lot about your printer. What would you make with joints that print already put together? Tell me in the comments. If this helped, give it a like, share it with someone who loves fidget toys, and subscribe for the next one.
**[VISUAL]** The fish (Layerling preview) swings; comment bubble; like, share, subscribe.
