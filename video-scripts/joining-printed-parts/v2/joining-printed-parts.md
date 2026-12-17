# 9 Ways to Join 3D Printed Parts (and Which One to Use)

Narration: one · Voice: en-US-Caleb:DragonHDOmniLatestNeural, rate 0, voiced one request per chapter (voice_paragraphs.py, as holiday-snack-tray), (pause) marks, casual tone · Length: long+short · Style: Layerling screen recording (Playwright recorder + Remotion)
Layerling 1.195.0 (updated 2026-12-08). Facts from the Layerling guide (docs/guide/en 04, 05, 09, 11) and messages.en.ts labels. v2 2026-12-08: all fact-check fixes applied (Codex + Claude + independent review), the 9 demo parts the user picked.
Companions (stay consistent, link in description): lid video https://youtu.be/CsmECflPWLI (magnets, clip latches, snap hooks on lids), print-in-place video https://youtu.be/hBrOON0i11o (flexi joints, 0.4 mm), 7 settings / fit test.
Demo parts (built and approved 2026-12-08): solid desk organizer 300 mm long (dovetail), WORKSHOP name sign (dowels), 300 mm tall cup (lip), round figure with a head (magnets), project box with 4 M3 screw posts + USB-C hole (inserts), L-bracket with M5 counterbore + nut pocket (screw and nut), M12 bolt + nut + split bolt (threads), snap-fit hook and catch, Hirth joint pair (24 teeth).

## HOOK @0:00
[NARRATION]
So this desk organizer is three hundred millimeters long. (pause)
My printer bed is two fifty-six. It doesn't fit. (pause)
But watch this. (pause) A couple of clicks cut it in half and add a dovetail, so the two halves slide together and lock. (pause)
That's one way to join printed parts. (pause)
In this video, I'll show you nine, all in Layerling, which is free and runs right in your browser. (pause)
And at the end, I'll tell you which one I'd pick for what.
[VISUAL] Organizer too long: red outline over a 256 mm plate. Split → Dovetail preview with slide arrows. The two halves slide together. Label: 300 mm PART · 256 mm BED.

## THREE KINDS OF JOINT @0:30
[NARRATION]
Okay, quick map first. (pause)
There are really three kinds. (pause)
Some joints get built right into the cut when you split a part. Dowels, a dovetail, a lip, and magnets. (pause)
Some use hardware you buy. Brass inserts, and a regular screw and nut. (pause)
And some are printed all the way. Threads, a snap-fit, and a joint that clicks into angles. (pause)
Most of them need a little room to fit, called clearance. (pause)
Layerling has a fit test for that. Print it once, and the split joints, the snap-fit and printed nuts start from your printer's own number instead of a guess.
[VISUAL] Card with three columns: BUILT INTO THE CUT · HARDWARE · PRINTED. Then the Printer play field "From your fit test".

## DOWEL PINS @1:15
[NARRATION]
Let's start with this name sign. It's too long for the bed too. (pause)
Select it, and in Split and shape, click Split. (pause)
That see-through plane is where the cut goes. I'll put it right between the two words. (pause)
Now under Connectors, pick Dowels. (pause)
See the white rings? That's where the pins go. (pause)
Layerling picks how many fit, and you can set how thick they are. (pause)
Each half gets holes, and the pins print as a third part, standing up, so they come out round. (pause)
The pins are a little shorter than the two holes together, so they never bottom out, and the halves close all the way. (pause)
Now hit Split model. (pause)
Dowels line the halves up neatly. Add a little glue, and it's done. (pause)
For PLA, regular superglue works well. For a big joint, or one with a small gap to fill, two-part epoxy gives you more time to line it up. (pause)
Personally, I use B7000. It has a tiny applicator nozzle, so it works great on small parts. (pause)
Don't want loose pins at all? Pick Plugs instead, and the pegs stand right on one half. (pause)
And for a really thin part, turn on Filament as dowels. (pause)
Then you cut short pieces of one point seven five millimeter filament and use those as the pins. The panel tells you how long to cut them.
[VISUAL] Sign, Split panel, Connectors = Dowels, white rings on the plane. After split: two halves + pins. Quick flip to Plugs and back. Callouts: PINS PRINT STANDING · SUPERGLUE (PLA) · EPOXY (BIG JOINTS) · I USE B7000 (FINE NOZZLE) · FILAMENT AS DOWELS (1.75 mm).

## DOVETAIL @2:25
[NARRATION]
Now the organizer from the start. (pause)
Same split, but this time Connectors is Dovetail. (pause)
A tongue that gets wider at the top runs across one half, and the other half gets the groove. (pause)
The arrows show which way they slide together. (pause)
Once it's in, you can't pull the halves straight apart. (pause)
It can still slide back out the way it went in, though, so if that matters, add a drop of glue. (pause)
Width is six millimeters to start, depth is four, and the flank angle is fifteen degrees. (pause)
A bigger angle makes a wider top, and it holds tighter. (pause)
For printing, leave Auto-turn on. (pause)
Then the tongue runs up the cut face, and both halves print flat on their bottoms, no supports needed. (pause)
One thing to watch. The dovetail needs a solid face to sit on. (pause)
On a hollow part, the tongue would only fit in the thin floor. So for hollow parts, there's something better.
[VISUAL] Organizer, Connectors = Dovetail, tongue preview + slide arrows. Numbers card: WIDTH 6 mm · DEPTH 4 mm · ANGLE 15°. Auto-turn checkbox. Both halves flat on the plate.

## A LIP FOR HOLLOW PARTS @3:25
[NARRATION]
So what about something hollow, like this tall cup? (pause)
It's three hundred millimeters, so it has to be cut too. (pause)
For that, there's Lip. (pause)
It turns the inner part of the wall into a ring on one half, and a recess in the other. (pause)
You just push them together. (pause)
The inside stays smooth, and the outside keeps its shape. (pause)
The wall does need to be thick enough, about one point eight millimeters. If it's too thin, the panel tells you before you split. (pause)
A lip lines things up, but it doesn't really lock. So if it has to stay put, glue it.
[VISUAL] 300 mm cup, Split, Connectors = Lip, white ring lines. Section view of the joined lip. Labels: PUSH TOGETHER · WALL ≥ 1.8 mm.

## MAGNETS @4:05
[NARRATION]
Sometimes you want parts that come apart again. (pause)
Like this little figure. I want the head to pull off. (pause)
That's what Magnets is for. (pause)
I cut it at the neck, and it puts a pocket in each half, face to face. (pause)
Pick your magnet size, anywhere from two by one, up to twelve by three millimeters. (pause)
Each pocket also gets a narrower glue well underneath, so the glue has somewhere to go, and the magnet sits on a little ledge. (pause)
There's also a Magnet pocket tool, for parts you've already split. (pause)
Click a face, and it finds the part touching it and gives that one a matching pocket. (pause)
One tip. Before you glue them in, stick each pair together and mark the faces that touch. (pause)
Otherwise one magnet goes in backwards, and your parts push apart. (pause)
And keep small magnets away from kids and pets. They're dangerous if swallowed.
[VISUAL] Figure (cylinder body + round head), split at the neck, Connectors = Magnets, two pockets. Magnet pocket tool: green rings on both parts. Card: 2 × 1 → 12 × 3 mm · GLUE WELL · MARK THE FACES THAT TOUCH.

## HEAT-SET INSERTS @5:05
[NARRATION]
Alright, hardware. (pause)
We're halfway through, and the last one's my favorite, so stick around. (pause)
A heat-set insert is a little brass thread you press in with a soldering iron. (pause)
Screws go in and out of it over and over without wearing out the plastic. (pause)
Here's a box for some electronics. (pause)
From the library, under Enclosure parts, grab a Screw boss. (pause)
That's a post with the insert hole already in it, sized for common inserts. I'll put one in each corner, M3. (pause)
Got a part that's already built? Use Thread insert, under Holes and cut-outs. Pick the size and click where you want it. (pause)
See the ring? Green means there's enough plastic around and behind the hole. Red tells you what's missing, and by how much. (pause)
Printed holes often come out a bit small, so print one post first and adjust if you need to. (pause)
When you press them in, set the iron a little hotter than you print. For PLA, that's around four hundred thirty to four hundred sixty Fahrenheit, about two twenty to two forty Celsius. (pause)
That tip will burn you, so keep the iron in its stand, and don't touch the insert until it cools. (pause)
No insert at all? Set the boss's Fastener to Self-tapping screw, and the screw cuts its own thread in the plastic. It wears out if you open it a lot, though.
[VISUAL] Project box, Screw boss from Enclosure parts, four posts placed, USB-C opening. Thread insert window, green ring, then a red ring near an edge with its message. Card: PLA ≈ 430–460 °F (220–240 °C) · IRON IN ITS STAND. Fastener dropdown: Self-tapping screw.

## SCREW AND NUT @6:20
[NARRATION]
A plain screw and nut works too, and you don't need any heat. (pause)
This bracket gets an M5 socket head screw. (pause)
Grab a Counterbore from the library. It already comes in as a hole. (pause)
Set Screw size to M5, and the shaft and the pocket for the head follow the standard. (pause)
For the nut, use a six-sided Polygon, also as a hole. (pause)
Set Nut pocket to M5, and it's sized for a standard nut with a little room for printing. (pause)
Group them with the part, and the screw head sits flush on one side, and the nut can't spin on the other.
[VISUAL] L-bracket. Counterbore (already a hole), Screw size M5. Polygon 6 sides → hole, Nut pocket M5. Section view showing head pocket + nut pocket. Labels: M5 SOCKET HEAD POCKET · M5 NUT POCKET.

## PRINTED THREADS @6:55
[NARRATION]
Or skip the hardware and print the thread too. Here's an M12 bolt and nut. (pause)
A printed thread needs room in two places. (pause)
Clearance makes the nut a bit wider across. Play along the axis gives the teeth a bit of space up and down. (pause)
A new nut starts at point four clearance and no play along the axis. (pause)
Layerling's guide suggests trying about point two to point three for clearance, plus point two along the axis. You type those in yourself. (pause)
Print a short test screw and nut first, before you print the real thing. (pause)
Now, a screw printed standing up can snap along its layers under load. (pause)
So here's a neat trick. Select the screw and click Split lengthwise and lay flat. (pause)
It cuts the screw in half down the middle, and both halves lie flat on the bed. (pause)
That way the layers run along the screw instead of across it, and it holds up much better. (pause)
Centering pins are on already, so the halves line up when you glue them. (pause)
Below M6, switch to filament pins instead.
[VISUAL] M12 bolt + nut. Thread properties: Clearance 0.4 → 0.2, Play along the axis 0 → 0.2. Bolt → Split lengthwise and lay flat: two halves on the plate, three pins, "With centring pins" checked. Card: LAYERS ACROSS ✗ · LAYERS ALONG ✓.

## SNAP-FIT @7:55
[NARRATION]
Next, the snap-fit. No screws, no glue, it just clicks. (pause)
You get a hook and a catch, placed together where they meet. (pause)
The slope under the hook lets it slide in. The face above it holds. (pause)
Set that face to ninety degrees and it holds for good. At forty-five, it can be pulled apart again. (pause)
Now, this next bit is really clever. (pause)
Under Arm thickness, the panel tells you how much the arm stretches as it bends. (pause)
For PLA, Layerling wants that under about two percent. PETG and ABS can safely go to about four. (pause)
Too high? Make the arm longer or thinner, or make the hook reach in less. (pause)
And if you can, print it so the arm lies flat on the bed. An arm printed standing up bends across its layers, and that's where it cracks.
[VISUAL] Snap-fit (hook + catch), lead and retain angles labeled. Zoom on the stretch line under Arm thickness. Card: PLA < 2 % · PETG / ABS < 4 %.

## HIRTH JOINT @8:45
[NARRATION]
And my favorite one. The Hirth joint. (pause)
It's a disc with a ring of teeth. (pause)
Flip a copy over front to back, and the two lock together at any tooth. (pause)
The teeth also center the two halves on each other. (pause)
Put a bolt through the middle and tighten it, and it holds. (pause)
Loosen it, turn it a few teeth, tighten it again, and you've got a new angle. (pause)
More teeth means smaller steps. The default twenty-four teeth gives you a step every fifteen degrees. (pause)
It's great for a phone stand, a camera mount, or a lamp arm.
[VISUAL] Hirth Joint from Mechanics & moving parts, Teeth field 24, copy flipped and lowered onto it, turned one tooth. Label: 24 TEETH = 15° STEPS.

## WHICH ONE @9:25
[NARRATION]
So, which one should you use? (pause)
Part too big for your bed, and you want it glued for good? Dowels. (pause)
Want it to lock without pins? Dovetail. (pause)
Hollow, like a cup or a tube? Lip. (pause)
Has to come apart again? Magnets. (pause)
Screws going in and out a lot? Heat-set inserts. (pause)
No soldering iron? A screw and a nut pocket. (pause)
All printed? Threads, or a snap-fit if it just needs to click shut. (pause)
And for an angle you can change, the Hirth joint.
[VISUAL] Summary card, one row per joint with its use. Ends on the joined organizer.

## OUTRO @10:00
[NARRATION]
If you want to see magnets and snap hooks on lids, I made a whole video on that, and it's linked below. (pause)
Which one are you going to try first? Tell me in the comments. (pause)
And if this helped, hit like, share it with someone who prints, and subscribe for more.
[VISUAL] Lineup of all nine parts, slow turn. End screen.

---
Titles:
1. 9 Ways to Join 3D Printed Parts (and Which One to Use)
2. Part Too Big for Your Printer? Split It With a Dovetail
3. Dowels, Magnets or Threads? Joining 3D Printed Parts
Thumbnail text: TOO BIG? JOIN IT
Tags: join 3d printed parts, dovetail joint 3d print, heat set inserts, split model too big for printer, snap fit 3d printing
