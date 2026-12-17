# Make a Moon Lamp in Free Browser CAD (Layerling)
Narration: one · Voice: ryan-uk-hd (rate +10%) · Length: long+short · Format: Long, 16:9, menus + fake cursor · Target 8:10+ (Ryan +10% runs about 220 wpm, so 1,850+ words)
Tools covered: Loft, Cut out, Hull, Punch (plus Show overhangs, Pattern, Group, Print check). Lamp: Bambu Lab LED Lamp Kit 001 (5 V, 3 W, cable measured about 56 in (1.4 m); puck measured about 59.5 across and 8.3 thick, stuck down with an adhesive pad, cable leaves the side edge, inline button box, USB plug).
Fact-checked 2026-11-23: Codex (factcheck-openai.md), Claude (factcheck-claude.md), independent review (review-independent.md). Earlier draft: scratchpad layerling-star-lamp-long.md (v1).
Design v3 (base: print-files/lamp-base-v3.lyl + lamp-base-v3.stl, printed and assembled 2026-11-24, cable presses past the nubs and stays; earlier base star-lamp-v2.lyl; shade: moon-shade.stl + moon-shade.lyl from layerling-recorder/moon-shade.mjs. Switched from stars to moons 2026-11-23 at the user's request; star script kept as layerling-star-lamp-long.stars-v1.md): base v3: drop hole 17 x 16 (rounded box) at the back of the pocket floor, through the base, sized for the button box (15.8 x 14.7) and USB plug (14.3); underside channel 3.7 wide x 4.2 high (Hull of two hole cylinders) from the drop hole to the back edge, for the 3 mm cable; six nubs 2 mm wide x 1.4 tall in three pairs along the channel mouth, 2.8 mm apart. Assembly photos: footage/photos2-edited.
UI names (messages.en.ts): Loft (Bottom / Top outline: Circle / ellipse, Rectangle, Polygon; Width, Length; Smooth transition %; Wall), Cut out (Part (stays), Body to cut, Clearance), Hull, Punch (Punch (stays), Body to punch, Direction, Clearance), Star (Outer dimension, Inner dimension), Pattern, Group, Print check.
CHECK BEFORE VOICING: the HOOK and REVEAL lines about the moons must match the real lights-off footage (Codex M1). The PRINTING line about the moons printing clean must match the real moon shade print (P2S, slicer 2 h 12 m, 60.8 g). Moon overhang numbers (Layerling Show overhangs, 45 degrees): the built-in Crescent kept 11 to 31 mm2 of flat top edge per hole at every tilt tried; the two-circle moon (12 mm disc, 21.6 mm bite 9.6 mm off at 12.5 degrees) has 860 mm2 over all 104 holes, about 8 mm2 each, roughly 4 mm of top edge past 45 degrees; the star shade had 2,769 mm2. The heat line assumes the light only gets warm; the user confirms after an hour on.

## HOOK @0:00
**[NARRATION]**
This mini lamp has a shade full of crescent moons, and the light inside is a small LED you can buy as a kit. I designed the base and the shade with four tools in a free CAD program that runs in your browser. One of those tools wouldn't do what I first asked it to, so I'll show you the workaround too.
**[VISUAL]** Lights-off reveal: the lit lamp on a nightstand, the glowing moon holes and whatever the moons do on the wall. Quick cuts of the four tools in action.

## PROMISE @0:20
**[NARRATION]**
Today we're building it in Layerling, start to finish. A base that holds the light and hides the cable, and a shade with moon-shaped holes. Along the way you'll learn Loft, Cut out, Hull and Punch. Those four cover a lot of everyday design. Shapes that change from one outline to another, pockets for parts you bought, slots and smooth joins, and patterns cut straight through a wall. Layerling is free, and the link is in the description. Later on, I'll show you where Loft hit its limits in my tests, and what I did instead.
**[VISUAL]** Title card: LOFT · CUT OUT · HULL · PUNCH. Each name pops in with a short clip of the tool.

## THE LIGHT @0:55
**[NARRATION]**
Everything starts with the part you're designing around. This is Bambu Lab's LED Lamp Kit. It's a five volt, three watt light with a cable about one point four meters long, that's about fifty six inches. The light itself is a flat disc. Mine measures about fifty nine and a half millimeters across and eight point three thick. Listings don't all agree on the size, so measure yours before you design.
It sticks down with an adhesive pad on the back, so there are no screw holes to line up. The cable comes out of the side edge, runs to a little button box, and ends in a USB plug.
That gives us three jobs. A pocket the light sits in. A way for the cable to get out underneath without the lamp rocking on the table. And a shade that drops on and lifts off again.
**[VISUAL]** The kit with the measured sizes. Three job labels: POCKET, CABLE, SHADE.

## LOFT THE BASE @1:45
**[NARRATION]**
First, the base. A plain cylinder would work, but it looks like a hockey puck. I want a wide, steady foot that rises into the shape of the shade. That's what Loft is for.
A loft joins one outline at the bottom to a different outline at the top. Drop a Loft shape onto the workplane. Set the bottom outline to Circle, one hundred and ten millimeters wide and long. Set the top outline to Polygon with eight corners, eighty two millimeters. Make it twenty four tall.
Next, Smooth transition. At zero the sides run straight, like a cone. At one hundred they leave both ends straight up and curve in between, like a hose adapter. I'm using sixty percent, which gives the foot a soft flare, a bit like the bottom of a candlestick.
**[VISUAL]** Loft dropped in. Bottom outline: Circle 110 x 110. Top outline: Polygon, 8 corners, 82. Height 24. Smooth transition dragged from 0 to 100 and back to 60, the side profile bending.

## THE SHADE SEAT @2:45
**[NARRATION]**
On top of the loft go two flat octagons. The first is the same eighty two millimeters, six tall. That's the ledge the shade stands on.
The second is smaller and sits on top of that. It's a ring the shade slips over, so it can't slide off the base. The shade wall will be two millimeters thick, so the inside of the shade is about seventy eight across the points. Take a little off for play, and the ring ends up seventy six point six.
That leaves a few tenths of a millimeter of room at the bottom, and a bit less at the top, because the shade tapers. Treat it as a starting gap, because every printer and filament is a little different. If you want to find your own number, my lids video walks through a quick fit test, and it's linked in the description.
**[VISUAL]** Ledge octagon 82 x 6 at height 24. Seat octagon 76.6 x 6 at height 30. Callout: shade wall 2 mm, starting gap of a few tenths.

## CUT OUT THE POCKET @3:40
**[NARRATION]**
Group the loft and the two octagons into one body. Now for the light. I make a stand-in for it, a cylinder fifty nine and a half across and nine tall. That's the light plus a little for the adhesive pad. Lift it so its top lines up with the top of the ring.
Select the stand-in, then the base, and pick Cut out. The stand-in is the Part, and it stays. The base is the Body to cut. Clearance sets how much bigger the hole is than the part, on every side. I'm using zero point four millimeters, because a pocket this wide is easier to fit with a bit of room.
Click Cut out, and the base gets a pocket the shape of the light. The clearance goes all the way round, the bottom too, so the light ends up sitting just below the rim. I like that. It hides the silver edge a little.
The stand-in stays where it was, so you can hide it or move it out of the way.
**[VISUAL]** Group. Cylinder 59.5 x 9 placed. Cut out panel: Part (stays), Body to cut, Clearance 0.4, Cut out. Section view through the pocket showing the side gap and the floor.

## HULL THE CABLE CHANNEL @4:45
**[NARRATION]**
Now the cable. It has to go down through the base, so it needs a hole. The plug and the button box both have to fit through it. On my kit the button box is fifteen point eight millimeters wide and fourteen point seven thick, and the plug is fourteen point three. So I made a hole seventeen by sixteen, with rounded corners, at the back of the pocket floor. That leaves about a millimeter to spare. Measure your own kit, because they may not all be the same.
Then the cable needs a path under the base, so the lamp doesn't sit on it. This is where Hull comes in. Hull wraps everything you select in one smooth shape, as if you'd shrink-wrapped it. Make a round hole three point seven millimeters across and four point two tall, sitting on the workplane, inside the drop hole. Make a second one at the back edge of the base.
Select both and click Hull. With two circles, you get a long slot with round ends. And because both circles were holes, the slot is a hole too. Group it with the base, and you get a channel along the bottom, from the drop hole out to the back. My cable is three millimeters thick, so it sits just inside the channel, and the base still sits flat.
One last touch. A cable in an open channel can drop out when you pick the lamp up. So I added three pairs of little bumps along the bottom edge of the channel, each two millimeters wide and one point four tall. Each pair leaves a gap of two point eight millimeters, a bit less than the cable. The cable squeezes past them when you press it in, and then it stays put. Add the bumps after you've grouped the holes, so the holes don't cut them away.
**[VISUAL]** Rounded box hole 17 x 16 at the back of the pocket floor, through the base; callout with the button box and plug sizes. Two hole cylinders 3.7 x 4.2 on the workplane, one at the drop hole, one at the back edge. Hull button. The slot forms. Group with the base. View from below: the channel. Three pairs of 2 x 1.4 bumps added along the channel mouth, callout 2.8 mm gap, 3 mm cable.

## TURN THE BASE @5:50
**[NARRATION]**
One more thing before the base is done. Turn it twenty two and a half degrees, so a flat side faces the front. We'll turn the shade the same way in a minute, and the two have to match. If only one of them is turned, the corners of the ring land on the flat sides of the shade, and it won't go on.
That's the whole base. A lofted foot, a seat for the shade, a pocket for the light, and a hole and a channel for the cable. I'll get it printing while we make the shade.
**[VISUAL]** Base rotated 22.5. Callout showing corners matching. Cut to the real printer: time-lapse of the base printing.

## LOFT THE SHADE @6:25
**[NARRATION]**
The shade is another loft. Bottom outline: Polygon, eight corners, eighty two millimeters, so it matches the ledge. Top outline: the same octagon, but sixty six millimeters. Height one hundred and forty. That gives a gentle taper toward the top.
Set the wall to two millimeters. The loft becomes a tube, open at both ends. The open top lets light wash up onto the ceiling.
Lift it so it stands on the ledge, then turn it twenty two and a half degrees, the same as the base. Now a flat face points straight at you, and that matters for the punching.
**[VISUAL]** Second Loft. Polygon 82 bottom, Polygon 66 top, height 140, Wall 2. Elevation 30. Rotation 22.5. Top view showing a flat face toward the front.

## MOONS WITHOUT SUPPORTS @7:15
**[NARRATION]**
Now the moons. Layerling has a Crescent shape in its library, so that's the obvious place to start. Before you punch it into the whole shade, test it. Stand up a small box, two millimeters thick, and punch the crescent through it. Then open the visibility menu and turn on Show overhangs. It paints red anywhere the printer would have to lay filament over thin air. That's anything leaning out more than about forty five degrees from straight up.
That matters a lot on a lamp shade. Every hole in a standing wall has a top edge, and the printer has to build across it. The flatter that edge is, the more it can droop. The hole from the built-in crescent has a shallow, almost flat stretch across the top, and at every tilt I tried, the red stayed.
So I made my own moon from two circles. Drop a cylinder twelve millimeters across, stand it up so it faces the shade, and move it out in front. Then make a bigger cylinder, about twenty one and a half across, and set it to Hole. Slide it about nine and a half millimeters to the right and two up, so it bites most of the first circle away. Group the two, and you've got a crescent.
That small tilt on the bite leaves only about four millimeters of top edge that's flatter than the printer likes. A gap that short is easy for the printer to bridge, so the moons should print without supports. You'll see how they came out in a minute. For a plain round hole, Layerling has a Teardrop hole shape that does the same job with a pointed top. I went deeper on overhangs and bridges in my supports video, and it's linked in the description.
One moon isn't much of a night sky. Use Pattern to repeat it in a row going up: seven moons, seventeen millimeters apart. Copy that column and move it twelve millimeters to the side and eight and a half up. Then delete its top moon, so it stays clear of the rim. Group them all. Thirteen moons, ready to punch.
**[VISUAL]** Upright test wall 2 mm thick. Crescent from the library punched through it, Show overhangs on (45 degrees from vertical), red across the top of the hole; turn the crescent a couple of ways and punch again, the red stays. Then cylinder 12 stood upright, bigger cylinder 21.6 set to Hole, moved 9.4 right and 2.1 up, Group: a crescent. Punched through a second test wall. Show overhangs: only a sliver of red at the top of the hole. Callout: about 4 mm. Then on to the shade: first moon at x -4.5. Pattern: row going up, 7, 17 mm. Copy, move 12 across and 8.5 up, delete the top one. Group.

## PUNCH @8:05
**[NARRATION]**
Select the moons, then the shade, and open Punch. Punch takes the outline of the first object, seen along one direction, and cuts it straight through the other. The moons don't even have to touch the shade. Set the direction to Y, which runs front to back, and click Punch.
Now look at the back. Punch goes all the way through, so the back face got the same moons. Two faces done with one click.
Turn the moons to face the side, set the direction to X, and punch again. That's four faces. Then turn the shade forty five degrees and punch both directions once more. All eight faces now have moons.
The moons stay exactly as they were, so hide them when you're done. Then run Print check. It looks for thin walls, floating parts and broken surfaces before you waste any filament, and it lists the overhangs too. All that's left is a little red at the top of each moon. It's only a few millimeters long, short enough for the printer to bridge. Give it one more look in your slicer before you print.
**[VISUAL]** Punch panel: Punch (stays), Body to punch, Direction Y, Punch. Orbit to the back face. Moons turned, Direction X. Shade rotated 45, two more punches. Moons hidden. Print check panel: no broken surfaces, small overhangs at the moon tops.

## WHERE LOFT HIT ITS LIMITS @9:10
**[NARRATION]**
Now the part I promised. My first plan was a six-sided shade that turned round at the top. In the version of Layerling I used, three things went wrong in my tests.
First, the hexagon. A loft sizes its polygon by the box around it. A regular hexagon is a bit wider one way than the other. When I set the box to match that, the loft stopped working with the other tools. An octagon fits a square box, so it was happy.
Second, going from a polygon to a circle with a wall on it left gaps in the surface. Third, when I added a twist, the cuts failed again.
So I kept the shade octagon to octagon with a plain taper. The round-to-octagon change went on the base instead, where the loft is solid. If you need a round, curvy shade, the Vase shape might be a better fit. I used it in my plant pot video, and it's linked in the description.
The lesson: after you make a loft, run Print check or try one quick cut. If it fails, simplify the loft before you build anything on top of it.
**[VISUAL]** The hexagon, round-top and twisted attempts, with the error. Then the working octagon versions side by side. Print check panel.

## PRINTING @10:20
**[NARRATION]**
Export both parts. I printed them in PLA on a zero point two millimeter standard profile, with two walls and fifteen percent infill. No supports on either part. The base prints flat on its foot. The pocket is open at the top, and the channel's roof is under four millimeters across, short enough for the printer to bridge. It took a bit over an hour.
Print the shade in white or a pale color, so light shows through the walls as well as the moons. Try a short test if you're not sure, because a two millimeter wall glows more in some filaments than others. It stands upright with no supports, and on my printer it took a bit over two hours. The moons printed clean, straight up the wall.
**[VISUAL]** Export dialog. Slicer summary. Real time-lapse of the base and the shade printing. Close-up of the finished moon holes.

## ASSEMBLY AND REVEAL @11:10
**[NARRATION]**
Assembly takes about a minute. Drop the plug down through the hole, then the button box. Pull the cable through underneath and press it into the channel, from the hole out to the back. It clicks past the bumps and stays there. Peel the backing off the pad, and press the light into the pocket. Drop the shade over the ring. Then plug it into a five volt USB charger with a full-size USB port.
A quick note on heat. Even a small LED makes some heat, so after it's been on for a while, feel the base and the shade near the light. PLA can start to soften at around a hundred and forty Fahrenheit, that's about sixty Celsius. So stick with a small LED like this one, and don't put a hot bulb in a printed shade.
Then turn the lights off.
**[VISUAL]** Real photos (footage/photos2-edited 01-08): plug dropping through the hole, button box through, light going in and seated, shade on. Cable pressed into the channel underneath. Plug into a USB charger. Lights off. The real result on the shade, wall and ceiling.

## OUTRO @12:00
**[NARRATION]**
Loft for shapes that change, Cut out for pockets that fit, Hull for slots and smooth joins, and Punch for patterns straight through a wall. This is a mini lamp, about seventeen centimeters tall, that's just under seven inches, so it fits on a desk or a nightstand. Now it's your turn. Design your own mini lamp, with a different base, a different shade, whatever you like, and share it. Post a link in the comments so we can all see it. What would you punch into yours? Stars, hearts, your initials? If this helped, give it a like, share it with someone who'd want a lamp like this, and subscribe for more free design builds.
**[VISUAL]** The four tool names over the lit lamp. End screen.

## CHAPTERS (estimated, re-time from the .srt)
0:00 Intro
0:55 The light kit
1:45 Loft the base
2:45 The shade seat
3:40 Cut out the light pocket
4:45 Hull the cable channel
5:50 Turn the base
6:25 Loft the shade
7:15 Moons without supports
8:05 Punch
9:10 Where Loft hit its limits
10:20 Printing
11:10 Assembly and reveal
