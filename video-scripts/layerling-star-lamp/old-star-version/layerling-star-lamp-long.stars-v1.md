# Make a Star Lamp in Free Browser CAD (Layerling)
Narration: one · Voice: ryan-uk-hd (rate +10%) · Length: long+short · Format: Long, 16:9, menus + fake cursor · Target 8:10+ (Ryan +10% runs about 220 wpm, so 1,850+ words)
Tools covered: Loft, Cut out, Hull, Punch (plus Star, Pattern, Group, Print check). Lamp: Bambu Lab LED Lamp Kit 001 (5 V, 3 W, 1.5 m cable; puck measured about 59.5 across and 8.3 thick, stuck down with an adhesive pad, cable leaves the side edge, inline button box, USB plug).
Fact-checked 2026-11-23: Codex (factcheck-openai.md), Claude (factcheck-claude.md), independent review (review-independent.md). Earlier draft: scratchpad layerling-star-lamp-long.md (v1).
Design v2 (print-files/star-lamp-v2.lyl, lamp-base-v2.stl, star-shade.stl): the cable runs in an open slit (Hull of two 5 mm holes) from the pocket out the back, so the button box never has to pass through anything.
UI names (messages.en.ts): Loft (Bottom / Top outline: Circle / ellipse, Rectangle, Polygon; Width, Length; Smooth transition %; Wall), Cut out (Part (stays), Body to cut, Clearance), Hull, Punch (Punch (stays), Body to punch, Direction, Clearance), Star (Outer dimension, Inner dimension), Pattern, Group, Print check.
CHECK BEFORE VOICING: the HOOK and REVEAL lines about stars on the wall must match the real lights-off footage (Codex M1). The heat line assumes the light only gets warm; the user confirms after an hour on.

## HOOK @0:00
**[NARRATION]**
This little lamp has a shade full of stars, and the light inside is a small LED you can buy as a kit. I designed the base and the shade with four tools in a free CAD program that runs in your browser. One of those tools wouldn't do what I first asked it to, so I'll show you the workaround too.
**[VISUAL]** Lights-off reveal: the lit lamp on a nightstand, the glowing star holes and whatever the stars do on the wall. Quick cuts of the four tools in action.

## PROMISE @0:20
**[NARRATION]**
Today we're building it in Layerling, start to finish. A base that holds the light and hides the cable, and a shade with star-shaped holes. Along the way you'll learn Loft, Cut out, Hull and Punch. Those four cover a lot of everyday design. Shapes that change from one outline to another, pockets for parts you bought, slots and smooth joins, and patterns cut straight through a wall. Layerling is free, and the link is in the description. Stick around for the end, because I'll show you where Loft hit its limits in my tests, and what I did instead.
**[VISUAL]** Title card: LOFT · CUT OUT · HULL · PUNCH. Each name pops in with a short clip of the tool.

## THE LIGHT @0:55
**[NARRATION]**
Everything starts with the part you're designing around. This is Bambu Lab's LED Lamp Kit. It's a five volt, three watt light with a cable about a meter and a half long. The light itself is a flat disc. Mine measures about fifty nine and a half millimeters across and eight point three thick. Listings don't all agree on the size, so measure yours before you design.
It sticks down with an adhesive pad on the back, so there are no screw holes to line up. The cable comes out of the side edge, runs to a little button box, and ends in a USB plug.
That gives us three jobs. A pocket the light sits in. A way for the cable to get out without the lamp rocking on the table, and without having to push that button box through anything. And a shade that drops on and lifts off again.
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
That leaves a few tenths of a millimeter of room. Treat it as a starting gap, because every printer and filament is a little different. If you want to find your own number, my lids video walks through a quick fit test, and it's linked in the description.
**[VISUAL]** Ledge octagon 82 x 6 at height 24. Seat octagon 76.6 x 6 at height 30. Callout: shade wall 2 mm, starting gap of a few tenths.

## CUT OUT THE POCKET @3:40
**[NARRATION]**
Group the loft and the two octagons into one body. Now for the light. I make a stand-in for it, a cylinder fifty nine and a half across and nine tall. That's the light plus a little for the adhesive pad. Lift it so its top lines up with the top of the ring.
Select the stand-in, then the base, and pick Cut out. The stand-in is the Part, and it stays. The base is the Body to cut. Clearance sets how much bigger the hole is than the part, on every side. I'm using zero point four millimeters, because a pocket this wide is easier to fit with a bit of room.
Click Cut out, and the base gets a pocket the shape of the light. The clearance goes all the way round, the bottom too, so the light ends up sitting just below the rim. I like that. It hides the silver edge a little.
The stand-in stays where it was, so you can hide it or move it out of the way.
**[VISUAL]** Group. Cylinder 59.5 x 9 placed. Cut out panel: Part (stays), Body to cut, Clearance 0.4, Cut out. Section view through the pocket showing the side gap and the floor.

## HULL THE CABLE SLIT @4:45
**[NARRATION]**
Now the cable. My first version had a hole for the USB plug to go down through. Then I remembered the button box. The plug would get through, but the box behind it wouldn't. So the cable needs a path it can just press into.
This is where Hull comes in. Hull wraps everything you select in one smooth shape, as if you'd shrink-wrapped it. Make a round hole five millimeters across, right at the back edge of the pocket. Make a second one just outside the base. Both are taller than the base, so they cut all the way from the top to the bottom.
Select both and click Hull. With two circles, you get a long slot with round ends. And because both circles were holes, the slot is a hole too.
Group it with the base, and you've got a slit from the pocket straight out through the back. The cable drops in from above and leaves at table level, so the lamp sits flat. The button box stays outside, where your hand can reach it.
**[VISUAL]** Two 5 mm hole cylinders, one at the pocket edge, one outside the back. Hull button. The slot forms. Group with the base. View from behind and from below.

## TURN THE BASE @5:50
**[NARRATION]**
One more thing before the base is done. Turn it twenty two and a half degrees, so a flat side faces the front. We'll turn the shade the same way in a minute, and the two have to match. If only one of them is turned, the corners of the ring land on the flat sides of the shade, and it won't go on.
That's the whole base. A lofted foot, a seat for the shade, a pocket for the light, and a slit for the cable. I'll get it printing while we make the shade.
**[VISUAL]** Base rotated 22.5. Callout showing corners matching. Cut to the real printer: time-lapse of the base printing.

## LOFT THE SHADE @6:25
**[NARRATION]**
The shade is another loft. Bottom outline: Polygon, eight corners, eighty two millimeters, so it matches the ledge. Top outline: the same octagon, but sixty six millimeters. Height one hundred and forty. That gives a gentle taper toward the top.
Set the wall to two millimeters. The loft becomes a tube, open at both ends. The open top lets light wash up onto the ceiling.
Lift it so it stands on the ledge, then turn it twenty two and a half degrees, the same as the base. Now a flat face points straight at you, and that matters for the punching.
**[VISUAL]** Second Loft. Polygon 82 bottom, Polygon 66 top, height 140, Wall 2. Elevation 30. Rotation 22.5. Top view showing a flat face toward the front.

## STARS WITH PATTERN @7:15
**[NARRATION]**
Now the stars. Drop a Star shape. Five points, an outer dimension of eight millimeters. Bring the inner dimension down to about four, so the points get sharp. Then stand it up so it faces the shade, and move it out in front.
One star isn't much of a sky. Use Pattern to repeat it in a row going up: eight stars, fifteen millimeters apart. Then copy that whole column and move it fourteen millimeters to the side and seven and a half up, so the two columns zigzag. Group the stars into one object. Sixteen stars, ready to punch.
**[VISUAL]** Star shape, 5 points, Outer dimension 8, Inner dimension about 4. Stood upright in front of the shade. Pattern: row going up, 8, 15 mm. Copy, move 14 across and 7.5 up. Group.

## PUNCH @8:05
**[NARRATION]**
Select the stars, then the shade, and open Punch. Punch takes the outline of the first object, seen along one direction, and cuts it straight through the other. The stars don't even have to touch the shade. Set the direction to Y, which runs front to back, and click Punch.
Now look at the back. Punch goes all the way through, so the back face got the same stars. Two faces done with one click.
Turn the stars to face the side, set the direction to X, and punch again. That's four faces. Then turn the shade forty five degrees and punch both directions once more. All eight faces now have stars.
The stars stay exactly as they were, so hide them when you're done. Then run Print check. It looks for thin walls, floating parts and broken surfaces before you waste any filament.
**[VISUAL]** Punch panel: Punch (stays), Body to punch, Direction Y, Punch. Orbit to the back face. Stars turned, Direction X. Shade rotated 45, two more punches. Stars hidden. Print check panel: no problems.

## WHERE LOFT HIT ITS LIMITS @9:10
**[NARRATION]**
Now the part I promised. My first plan was a six-sided shade that turned round at the top. In the version of Layerling I used, three things went wrong in my tests.
First, the hexagon. A loft sizes its polygon by the box around it. A regular hexagon is a bit wider one way than the other. When I set the box to match that, the loft stopped working with the other tools. An octagon fits a square box, so it was happy.
Second, going from a polygon to a circle with a wall on it left gaps in the surface. Third, when I added a twist, the cuts failed again.
So I kept the shade octagon to octagon with a plain taper, and saved the round-to-octagon change for the base, where the loft is solid. If you need a round, curvy shade, the Vase shape might be a better fit. I used it in my plant pot video.
The lesson: after you make a loft, run Print check or try one quick cut. If it fails, simplify the loft before you build anything on top of it.
**[VISUAL]** The hexagon and round-top attempts, with the error. Then the working octagon versions side by side. Print check panel.

## PRINTING @10:20
**[NARRATION]**
Export both parts. I printed them in PLA on a zero point two millimeter standard profile, with two walls and fifteen percent infill. No supports on either part. The base prints flat on its foot, and since the pocket and the slit are open at the top, there's nothing hanging in the air. It took a bit over an hour.
Print the shade in white or a pale color, so light shows through the walls as well as the stars. Try a short test if you're not sure, because a two millimeter wall glows more in some filaments than others. It stands upright, and it took a bit over two hours. The small star holes printed fine straight up the wall.
**[VISUAL]** Export dialog. Slicer summary. Real time-lapse of the base and the shade printing. Close-up of the finished star holes.

## ASSEMBLY AND REVEAL @11:10
**[NARRATION]**
Assembly takes about a minute. Press the cable into the slit, from the pocket out to the back. Peel the backing off the pad, and press the light into the pocket. Drop the shade over the ring. Then plug it into any USB phone charger.
A quick note on heat. This is a low-power LED, so it runs warm, not hot. PLA starts to soften at around a hundred and forty Fahrenheit, that's about sixty Celsius. So stick with a small LED like this one, and don't put a hot bulb in a printed shade.
Then turn the lights off.
**[VISUAL]** Real hands: cable pressed into the slit, light pressed in, shade dropped on, plug into a USB charger. Lights off. The real result on the shade, wall and ceiling.

## OUTRO @12:00
**[NARRATION]**
Loft for shapes that change, Cut out for pockets that fit, Hull for slots and smooth joins, and Punch for patterns straight through a wall. What would you punch into your shade? Moons, hearts, your initials? Tell me in the comments. If this helped, give it a like, share it with someone who'd want a lamp like this, and subscribe for more free design builds.
**[VISUAL]** The four tool names over the lit lamp. End screen.

## CHAPTERS (estimated, re-time from the .srt)
0:00 Intro
0:55 The light kit
1:45 Loft the base
2:45 The shade seat
3:40 Cut out the light pocket
4:45 Hull the cable slit
5:50 Turn the base
6:25 Loft the shade
7:15 Stars with Pattern
8:05 Punch
9:10 Where Loft hit its limits
10:20 Printing
11:10 Assembly and reveal
