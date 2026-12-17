# 9 Ways to Join 3D Printed Parts (and Which One to Use)

Narration: one · Voice: en-US-Caleb:DragonHDOmniLatestNeural, rate 0, voiced one request per chapter (voice_paragraphs.py, as holiday-snack-tray), (pause) marks, casual tone · Length: long+short · Style: Layerling screen recording (Playwright recorder + Remotion)
Layerling 1.195.0 (updated 2026-12-08). Facts from the Layerling guide (docs/guide/en 04, 05, 09) and messages.en.ts labels.
Companions (stay consistent, link in description): lid video https://youtu.be/CsmECflPWLI (magnets, clip latches, snap hooks on lids), print-in-place video https://youtu.be/hBrOON0i11o (flexi joints, 0.4 mm), 7 settings / fit test.
Demo parts (to build in the recorder): a desk tray 300 × 90 × 40 mm (too long for a 256 mm bed), a tube 300 mm long, 50 mm across, a small figure-style block, an electronics box, an M10 bolt and nut, a snap-fit pair, a Hirth joint pair.

## HOOK @0:00
[NARRATION]
So this desk tray is three hundred millimeters long. (pause)
My printer bed is two fifty-six. It doesn't fit. (pause)
But watch this. (pause) One click cuts it in half, and adds a dovetail, so the two halves slide together and lock. (pause)
That's one way to join printed parts. (pause)
In this video, I'll show you nine, all in Layerling, which is free and runs right in your browser. (pause)
And at the end, I'll tell you which one I'd pick for what.
[VISUAL] Tray too long: red outline over a 256 mm plate. Split → Dovetail preview with slide arrows. The two halves slide together. Label: 300 mm TRAY · 256 mm BED.

## THREE KINDS OF JOINT @0:30
[NARRATION]
Okay, quick map first. (pause)
There are really three kinds. (pause)
Some joints get built right into the cut when you split a part. Dowels, a dovetail, a lip, and magnets. (pause)
Some use hardware you buy. Brass inserts, and a regular screw and nut. (pause)
And some are printed all the way. Threads, a snap-fit, and a joint that clicks into angles. (pause)
Every one of them needs a little room to fit, called clearance. (pause)
Layerling has a fit test for that. Print it once, and these tools start from your printer's own number instead of a guess.
[VISUAL] Card with three columns: BUILT INTO THE CUT · HARDWARE · PRINTED. Then the Printer play field "From your fit test".

## DOWEL PINS @1:15
[NARRATION]
Let's start with the tray. (pause)
Select it, and in Split and shape, click Split. (pause)
That see-through plane is where the cut goes. (pause)
I'll cut across the middle, so each half is a hundred and fifty long. (pause)
Now under Connectors, pick Dowels. (pause)
See the white rings? That's where the pins go. (pause)
Layerling picks how many fit, and you can set the diameter. Five millimeters is the starting size. (pause)
Each half gets holes, and the pins print as a third part, standing up, so they come out round. (pause)
The pins are a little shorter than the two holes together, so they never bottom out, and the halves close all the way. (pause)
Now hit Split model. (pause)
Dowels line the halves up perfectly. Add a little glue, and it's done. (pause)
Got a thin part, like a sign? Turn on Filament as dowels. (pause)
Then you cut short pieces of one seventy-five filament and use those as the pins.
[VISUAL] Split panel, Connectors = Dowels, white rings on the plane, Diameter 5 mm. After split: two halves + pins. Callouts: Ø 5 mm · PINS PRINT STANDING · FILAMENT AS DOWELS (1.75 mm).

## DOVETAIL @2:15
[NARRATION]
Let me undo that, and try the one from the start. (pause)
Same split, but this time Connectors is Dovetail. (pause)
A tongue that gets wider at the top runs across one half, and the other half gets the groove. (pause)
The arrows show which way they slide together. (pause)
Once it's in, you can't pull the halves straight apart. You can only slide them back out. (pause)
Width is six millimeters to start, depth is four, and the flank angle is fifteen degrees. (pause)
A bigger angle makes a wider top, and it holds tighter. (pause)
For printing, lay the half with the groove on its cut face. (pause)
And print the tongue half the other way up, so its cut face is on top. (pause)
That way the tongue leans out at just fifteen degrees, and it prints without supports.
[VISUAL] Connectors = Dovetail, tongue preview + slide arrows. Numbers card: WIDTH 6 mm · DEPTH 4 mm · ANGLE 15°. Print orientation: groove half face down, tongue half face up.

## A LIP FOR TUBES @3:05
[NARRATION]
Now, a dovetail needs a solid face to sit on. (pause)
So what about something hollow, like this tube? (pause)
For that, there's Lip. (pause)
It turns the inner part of the wall into a ring on one half, and a recess in the other. (pause)
You just push them together. (pause)
The inside stays smooth, and the outside keeps its shape. (pause)
The wall does need to be thick enough, about two millimeters or a little less. If it's too thin, the panel tells you before you split.
[VISUAL] 300 mm tube, Split, Connectors = Lip, white ring lines. Section view of the joined lip. Label: PUSH TOGETHER.

## MAGNETS @3:45
[NARRATION]
Sometimes you want parts that come apart again. (pause)
Like a figure you're painting, or a box that opens. (pause)
That's what Magnets is for. (pause)
It puts a pocket in each half, face to face. (pause)
Pick your magnet size, anywhere from two by one, up to twelve by three millimeters. (pause)
Each pocket also gets a narrower glue well underneath, so the glue has somewhere to go, and the magnet sits on a little ledge. (pause)
There's also a Magnet pocket tool, for parts you've already split. (pause)
Click a face, and it finds the part touching it and gives that one a matching pocket. (pause)
One tip. Before you glue them in, snap each pair together and mark the outside face. (pause)
Otherwise one magnet goes in backwards, and your parts push apart.
[VISUAL] Connectors = Magnets on a figure-style block. Magnet pocket tool: green rings on both parts. Card: 2 × 1 → 12 × 3 mm · GLUE WELL · MARK THE OUTSIDE FACE.

## HEAT-SET INSERTS @4:40
[NARRATION]
Alright, hardware. (pause)
Half way through, and the last one's my favorite, so stick around. (pause)
A heat-set insert is a little brass thread you press in with a soldering iron. (pause)
Screws go in and out of it over and over without wearing out the plastic. (pause)
Select your part, open the shape library, and under Holes and cut-outs, pick Thread insert. (pause)
Choose the size, say M3, and click where you want it. (pause)
See the ring? Green means there's enough plastic around and behind the hole. (pause)
Red tells you what's missing, and by how much. (pause)
Then Make hole. (pause)
Building a box for electronics? Use a Screw boss instead. (pause)
That's a post with the insert hole already in it, sized for common inserts. (pause)
Printed holes often come out a bit small, so print one post first and adjust if you need to.
[VISUAL] Thread insert window, Insert size M3, green ring on a face, then a red ring near an edge with its message. Screw boss in a hollow box. Card: GREEN = ENOUGH WALL · RED = TOO THIN.

## SCREW AND NUT @5:35
[NARRATION]
No soldering iron? A plain screw and nut works too. (pause)
Grab a Counterbore from the library and make it a hole. (pause)
Set Screw size to M3, and the shaft and head pocket follow the standard. (pause)
For the nut, use a six-sided Polygon, also as a hole. (pause)
Set Nut pocket to M3, and it's sized for a standard nut with a little room for printing. (pause)
Group them with the part, and the screw head sits flush on one side, and the nut can't spin on the other.
[VISUAL] Counterbore → hole, Screw size M3. Polygon 6 sides → hole, Nut pocket M3. Section view through the part showing head pocket + nut pocket. Labels: M3 HEAD POCKET · M3 NUT POCKET.

## PRINTED THREADS @6:10
[NARRATION]
Or skip the hardware and print the thread too. (pause)
A printed thread needs room in two places. (pause)
Clearance makes the nut a bit wider, and Play along the axis gives the teeth a bit of space up and down. (pause)
Layerling's guide suggests about point two to point three for clearance, and point two along the axis. (pause)
Print a short test screw and nut first. It only takes a few minutes. (pause)
Now, a screw printed standing up can snap along its layers under load. (pause)
So here's a neat trick. Select the screw and click Split lengthwise and lay flat. (pause)
It cuts the screw in half down the middle, and both halves lie flat on the bed. (pause)
That way the layers run along the screw instead of across it, and it's a lot stronger. (pause)
Turn on centering pins, so the halves line up exactly when you glue them.
[VISUAL] Thread shape properties: Clearance (XY) 0.2, Play along the axis (Z) 0.2. Bolt → Split lengthwise and lay flat: two halves lying on the plate, pin holes visible. Card: LAYERS ACROSS ✗ · LAYERS ALONG ✓.

## SNAP-FIT @7:05
[NARRATION]
Next, the snap-fit. No screws, no glue, it just clicks. (pause)
You get a hook and a catch, placed together where they meet. (pause)
The slope under the hook lets it slide in. The face above it holds. (pause)
Set that face to ninety degrees and it holds for good. At forty-five, it can be pulled apart again. (pause)
Now here's the part I like. (pause)
Under Arm thickness, the panel tells you how much the arm stretches as it bends. (pause)
PLA starts to break at about two percent. PETG and ABS can take about four. (pause)
Too high? Make the arm longer or thinner, or the hook smaller. (pause)
And if you can, print it so the arm lies flat, because an arm standing up bends across its layers.
[VISUAL] Snap-fit (both) on a lid edge, lead and retain angles labeled. Zoom on the stretch line under Arm thickness. Card: PLA ≈ 2 % · PETG / ABS ≈ 4 %.

## HIRTH JOINT @7:55
[NARRATION]
And my favorite one. The Hirth joint. (pause)
It's a disc with a ring of teeth. (pause)
Flip a copy over, and the two lock together at any tooth. (pause)
So you can turn it to an angle, and it clicks into place. (pause)
The teeth also center the two halves on each other. (pause)
Put a bolt through the middle and tighten it, and you've got a hinge you can set to any step. (pause)
More teeth means smaller steps. (pause)
It's great for a phone stand, a camera mount, or a lamp arm.
[VISUAL] Hirth Joint from the library, Teeth field, copy flipped and lowered onto it, turned one tooth. Label: CLICKS EVERY TOOTH.

## WHICH ONE @8:30
[NARRATION]
So, which one should you use? (pause)
Part too big for your bed, and you want it glued for good? Dowels. (pause)
Want it to hold with no glue at all? Dovetail. (pause)
Hollow tube? Lip. (pause)
Has to come apart again? Magnets. (pause)
Screws going in and out a lot? Heat-set inserts. (pause)
No soldering iron? A screw and a nut pocket. (pause)
All printed? Threads, or a snap-fit if it just needs to click shut. (pause)
And for an angle you can change, the Hirth joint.
[VISUAL] Summary card, one row per joint with its use. Ends on the joined tray.

## OUTRO @9:05
[NARRATION]
If you want to see these on lids, I made a whole video on that, and it's linked below. (pause)
Which one are you going to try first? Tell me in the comments. (pause)
And if this helped, hit like, share it with someone who prints, and subscribe for more.
[VISUAL] Lineup of all nine joined parts, slow turn. End screen.

---
Titles:
1. 9 Ways to Join 3D Printed Parts (and Which One to Use)
2. Part Too Big for Your Printer? Split It With a Dovetail
3. How to Join 3D Printed Parts Without Glue
Thumbnail text: TOO BIG? JOIN IT
Tags: join 3d printed parts, dovetail joint 3d print, heat set inserts, split model too big for printer, snap fit 3d printing
