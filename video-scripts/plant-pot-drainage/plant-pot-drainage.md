# Does a 3D Printed Saucer Hold Water? (Layerling plant pot)
Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling demo (real Layerling footage via layerling-recorder, menus + fake cursor, like print-in-place-hinges) + motion overlays + real footage (P2S timelapse, phone water test)
STATUS: fact-checked 2026-11-19 (Codex factcheck-openai.md + Claude factcheck-claude.md + review-independent.md), fixes applied. Voiced 2026-11-19; one saucer sentence spliced (capacity isn't shown in Layerling's English UI). Long built: Does_a_3D_Printed_Saucer_Hold_Water_Long.mp4 (9:53).
Companion videos: Which filament for which job (https://youtu.be/ZHXa13-CfIo): outdoors ASA, PETG for shade, planters need thicker walls/sealed finish/drain hole, freezing water. Walls vs infill (https://youtu.be/1Y3BxZFpgPU): default 2 walls, wall loops setting. Food-safe filaments (https://youtu.be/v0EuWurVl1U).
Real test facts (user's print, 2026-11-19): Bambu P2S, Bambu PETG Translucent, 0.20mm Standard @BBL P2S preset: wall loops 2, bottom shell layers 3, top 5, 15% sparse infill, no supports, not vase mode. Pot + saucer on one plate: slicer estimate 3 h 50 min, 83 g including an 8 g prime tower. Phone clip PXL_20261119_220816901.mp4 (empty pot, no soil): pour into the pot, water drains into the saucer, pot lifted (water in saucer), saucer lifted (paper towel dry), saucer water tipped onto the towel (wet patch). Quick test only; no long sit shown.
Layerling facts (messages.en.ts, vase-parts.mjs, vase-geometry.mjs): Vase shape · Body form Funnel · Build "Hollow with wall" · Wall, Bottom · Drain holes, Hole diameter, Slope to the hole: actual drop = min(slope, bottom − 1.2) → 3 entered on a 2.4 bottom gives 1.2 mm, with the note "Slope limited to 1.2 mm (bottom 2.4 mm)" · Hollow foot · Accessories card: Saucer None / Bowl / Hidden in the foot; Saucer height, Gap to the pot, Saucer wall, Rests (ribs), Spout, Grip recess; "Lay out accessories"; ribs lift the pot 2.5 mm above the saucer FLOOR (not the waterline), centring tabs, spout front, grip back, info "holds about N ml" (empty saucer) · Hidden saucer needs a hollow foot ≥ 5.5 mm (15 mm generated fine in the design; never printed) · Self-watering = "Insert with reservoir": perforated floor (10 mm centre hole + ring of holes) on three columns at the top of the reservoir, refill shaft at the wall, NO wick part; needs a watertight hollow vase; no overflow hole · "Must hold water" conflicts with drain holes · Watertight note: "at least three wall lines and five bottom layers, rather a little more flow or temperature. Test it with water over the sink first."
Test-file history: a 4 mm hollow foot left most of the floor unsupported (2,650 mm² overhang in the print check; Codex estimates the span at ~60 mm for the plain Funnel, so no number is spoken); foot removed because the saucer ribs already lift the pot. Self-watering + hidden saucer exclusion NOT confirmed in code, so not claimed.

## HOOK
**[NARRATION]**
Watch where the water goes. It runs out of five little holes in the bottom of this pot and into the saucer. Then I lift the saucer, and the paper towel under it is still dry. Both parts came straight off the printer, with no sealant and no paint. So how do you print one part that's meant to leak and another that isn't?
**[VISUAL]** Real phone clip: pour into the pot, pot lifted to show the water in the saucer, saucer lifted, dry towel. Title: "THE POT DRAINS. THE SAUCER HOLDS."

## SETUP
**[NARRATION]**
That's what we're building today, a plant pot and its saucer. We'll start with why a pot needs holes at all, and why printed parts tend to leak where you don't want them to. Then we'll design both parts in Layerling, a free CAD program that runs in your browser. I'll show you a mistake I made on the first try, and the check that caught it before I printed. After that, we'll pick a filament, and then I'll show you the real test, start to finish. At the end I'll answer the question I had going in. Does a printed saucer need sealing to hold water?
**[VISUAL]** Chapter cards: HOLES, LEAKS, BUILD, SAUCER, FILAMENT, TEST. Layerling opening in a browser. Question card: "DOES THE SAUCER NEED SEALING?"

## WHY POTS NEED HOLES
**[NARRATION]**
Roots need air as well as water. Potting mix is full of tiny pockets. After you water, the bigger ones should drain and fill back up with air. The small ones hold on to the water the roots drink. In a pot with no way out, the extra water just sits there. If the bottom of the mix stays soaked for long, the roots can run short of oxygen and start to rot. Root rot is hard to spot until the plant's already struggling, and it can kill it.

Drainage holes let that extra water out. There's a second job too. Tap water and fertilizer leave salts behind in the mix, and water running through the pot carries some of them out with it. Holes won't save a plant from heavy soil or too much watering, though. You still want a good potting mix and a sensible watering routine.

You might have heard you can skip the holes and put a layer of gravel in the bottom instead. Gravel doesn't give the water a way out. It can even make the wet layer sit higher in the pot, right where the roots are, though how much depends on the mix. So keep the holes. On a printed pot, they cost you nothing.
**[VISUAL]** Cutaway of potting mix: big pores fill with air after watering, small pores stay blue. No-hole pot: water pooled at the bottom, label "PROLONGED WATERLOGGING", roots turning brown. Holes: water dripping out, dissolved salts carried with it. Card: "GRAVEL DOESN'T REPLACE HOLES".

## WHY PRINTED PARTS LEAK
**[NARRATION]**
So the pot is meant to leak, but only through the holes. The saucer isn't meant to leak at all. And printed parts have a habit of leaking in places you didn't plan.

The nozzle presses filament into flattened lines, laid side by side and stacked layer on layer. They don't always fuse completely. Tiny gaps can stay between the lines, at the seam where each layer starts, or where the floor meets the wall. Water can find its way through those gaps. Some leaks show up right away, and some take hours.

The fixes all help those lines bond better, or make the water's path longer. More walls help, because water has to get through several lines instead of one or two. A little more temperature or flow, within the filament maker's range, helps the lines melt together. A thicker bottom helps too, and so does a good first layer, squished firmly onto the plate. Dry filament matters as well, because a damp spool can print bubbly lines with gaps in them. If you want to be sure, a suitable coating can help seal a print. Follow its curing and safety instructions, and test it afterwards. You might not need one at all. We'll find out.
**[VISUAL]** Macro of layer lines; animation of flattened lines with three leak paths highlighted: between lines, at the seam, floor-to-wall corner. Then: three walls side by side (longer path), a hotter nozzle icon, a squished first layer, a filament dryer. Card: "COATING MAY HELP · FOLLOW PRODUCT INSTRUCTIONS".

## BUILDING THE POT IN LAYERLING
**[NARRATION]**
Now let's build it. In Layerling, the Vase shape is in the shape library, and it's made for vases, pots and lampshades. Drag it onto the workplane, and all its settings show up on the right.

First, the body form. I picked Funnel, which is wider at the top than at the bottom. That matters later, when the plant outgrows the pot. A shape that narrows toward the bottom makes it easier to slide the root ball out in one piece. A pot that bulges in the middle with a narrow opening can trap the roots in there.

Next, set the size. Mine is a hundred millimeters across the top, that's about four inches, and ninety millimeters tall. It's a small test pot, sized for a young herb or a small succulent.

Then the build. There are two choices here. Solid is for your slicer's vase mode, which prints a few bottom layers and then one wall in a spiral. That's quick, but there's only one line of filament for water to get through, and Layerling's drain holes need a real bottom to cut into. So I chose Hollow with wall. That gives a proper wall and bottom, printed the normal way. I set the wall to two millimeters and the bottom to two point four.
**[VISUAL]** Layerling: shape library, Vase dragged onto the workplane. Body form dropdown, "Funnel" chosen; side view with a root ball sliding out of a funnel pot vs stuck behind a narrow neck. Diameter 100, height 90 typed in (label "100 mm ≈ 4 in"). Build: "Solid (vase mode)" hint shown, then "Hollow with wall" picked; Wall 2, Bottom 2.4.

## DRAINAGE DONE RIGHT
**[NARRATION]**
Drainage lives in the Bottom and wall section. I set Drain holes to five, one in the middle and four around it. Then the Hole diameter to six millimeters, which is about a quarter inch. That's a common size for pot holes. A single hole can be enough for a small pot, and there's no rule for the count. More holes just give the water more ways out. If your mix is fine and starts to wash out, a scrap of mesh or a coffee filter over the holes keeps it in.

Next is Slope to the hole. It tilts the inside of the floor down toward the holes, so water runs out instead of sitting in a thin puddle between them. I typed in three millimeters, and Layerling told me it had limited the slope to one point two. A two point four millimeter bottom only has so much to give. It keeps enough filament under the holes. If you want a steeper slope, make the bottom thicker.

Now for my mistake. Layerling has a Hollow foot setting, which lifts the pot on a ring so air can get underneath. I set four millimeters, and then I ran the print check. It flagged a big overhang. With the foot hollow, most of the floor of the pot was now hanging over thin air. A printer can bridge a short gap, but a span that wide is likely to sag.

The fix was easy, because I didn't need the foot at all. The saucer we're about to make has its own rests that lift the pot. So I set the foot back to zero, ran the check again, and it came back with no warnings.
**[VISUAL]** Bottom view: "5 HOLES · Ø 6 mm (≈ ¼ in)". Mesh/coffee filter over a hole. Slope to the hole: field shows 3, then the note "Slope limited to 1.2 mm (bottom 2.4 mm)"; card "ENTERED 3 mm · ACTUAL DROP 1.2 mm"; section view of the floor tilting toward the holes. Hollow foot 4 mm; Print check overhang warning, red area under the floor, label "WIDE UNSUPPORTED SPAN". Foot set to 0, print check with no warnings.

## RE-HOOK
**[NARRATION]**
That's the pot, and it's supposed to leak. The saucer's the part that has to hold water. It's the one I was most curious about, so let's build that next.
**[VISUAL]** Pot spins; a dashed outline of a saucer appears under it with a question mark.

## THE SAUCER
**[NARRATION]**
The saucer isn't a separate design. It's on the vase's Accessories card. Under Saucer, I picked Bowl, and Layerling sizes it to the pot by itself. You can still change its height, its wall, and the Gap to the pot, which is the space between the pot and the saucer's rim.

Look inside it. Those ribs are called Rests. The pot stands on them, two and a half millimeters above the saucer's floor. That way the last bit of drained water isn't soaking straight back up into the pot. At the end of each rib there's a small tab that keeps the pot centered. There's also a little spout at the front, for tipping the water out, and a dip at the back so you can get a finger under it.

Click Lay out accessories, and the saucer appears beside the pot, ready to print. It's a part of its own, so you could even print it in a different color. Whatever you print it in, tip it out after watering. A saucer that stays full brings back the soggy-roots problem from the start.

Here's a setting to know about. Layerling has a box called Must hold water, and if you tick it on the pot, it warns you that it clashes with drain holes. That makes sense, because the pot is meant to let water out. The saucer is the part that has to hold it.
**[VISUAL]** Accessories card: Saucer = Bowl; fields Saucer height, Saucer wall, Gap to the pot (highlight). 3D close-up of the saucer: ribs labelled "RESTS", dimension "2.5 mm ABOVE SAUCER FLOOR" with a separate low waterline, centring tabs, spout at front, grip dip at back. "Lay out accessories" click; saucer appears beside the pot; the "ready to print beside the vase" status note. Tip-out animation. "Must hold water" tick and its conflict warning with "drain holes".

## WHICH FILAMENT
**[NARRATION]**
Filament for a pot mostly comes down to where it'll live. I did a whole video on picking filament by the job, and it's linked in the description, so here's the short version.

For a pot indoors or in the shade, PETG is a good pick. It handles water well, and it's tougher than PLA, so a knock is less likely to crack it. For a pot out in full sun, go with ASA, because it's made to stand up to sunlight. Print it with good ventilation, and follow your printer's guidance for an enclosure. PLA outdoors in the sun is the one to avoid, because the heat can soften it, and long sun exposure can wear it down over time. And if your pot stays outside through the winter, water trapped in tiny gaps in the print can freeze, expand and crack it. Thicker walls help, and so do those drain holes.

One more thing about color. I printed this one in translucent PETG so you can see the water. For a pot you'll keep, pick a solid color. Light coming through the wall can grow algae on the inside, and roots generally prefer the dark.

If you're growing herbs to eat, that raises a separate question about the filament itself. My food-safe filaments video gives some background, and it's linked too, but it doesn't certify a printed pot for growing food.
**[VISUAL]** Three cards: INDOORS/SHADE → PETG; FULL SUN → ASA (+ "VENTILATE WHEN PRINTING"); PLA IN SUN → avoid (softens in heat). Snowflake + expanding ice card. Translucent pot vs solid-color pot, green algae film inside the translucent one. Thumbnails of the filament-by-job and food-safe videos, "LINKED BELOW", plus "EDIBLE GROWING: CHECK YOUR MATERIAL".

## THE REAL TEST
**[NARRATION]**
Time to print it for real. Pot and saucer went on one plate, in translucent PETG, on a Bambu P2S. I used the P2S point two millimeter Standard preset, with wall loops set to two, fifteen percent infill and no supports. It's not in vase mode. The slicer estimated just under four hours and about eighty-three grams of filament, with a little prime tower included in that.

Then the water test. I poured water into the empty pot. It ran out of the holes and into the saucer. When I lifted the pot, the water was sitting in the saucer, right where it should be. Then I lifted the saucer. The paper towel under it was dry. Then I tipped the water still in the saucer onto the towel. There's the wet patch, so you can see what a leak would have looked like.

So for this test, both parts did their jobs straight off the printer. It was a quick check, though, and a houseplant saucer gets wet over and over for months. For long-term use, I'd follow Layerling's own advice for parts that must hold water. That means at least three wall lines and five bottom layers, and a little more flow or temperature. Then check the sliced preview. And whatever you print, test it with water over the sink before it goes near your furniture.
**[VISUAL]** P2S timelapse (printer's Smooth timelapse) of the pot and saucer growing. Slicer card: "0.20 mm LAYERS · WALL LOOPS: 2 · SPARSE INFILL: 15% · BOTTOM SHELL LAYERS: 3 · EST. 3 h 50 min · 83 g INCL. PRIME TOWER". Real phone clip: pour, pot lifted, saucer lifted, dry towel, water tipped onto the towel. Card: "QUICK CHECK, NOT A LONG-TERM TEST". Layerling watertight note: "3+ wall lines · 5 bottom layers · test over the sink".

## BONUS: HIDDEN SAUCER AND SELF-WATERING
**[NARRATION]**
Before we finish, two more options on that Accessories card.

The first is a saucer hidden in the foot. Instead of a dish that sits under the pot, it tucks up inside a hollow foot, so you see one clean shape on the shelf. The foot has to be tall enough. Layerling wants at least five and a half millimeters, and I tried fifteen in the design. That brings back the hollow foot from earlier, though, so run the print check before you print it.

The second is a self-watering insert. This is a different setup. The outer pot becomes the water tank, so it has no drain holes, and it needs to be watertight. A basket with a holey floor sits at the top of the tank. A tube at the side lets you top up the water without lifting the plant.

Water moves up into the mix by capillary action, the same way a paper towel soaks up a spill. That only works while something connects the two. Soil touching the water will do it while the tank is full. To keep it going as the level drops, thread a cotton or nylon cord through the middle hole, down into the tank. I haven't tested this insert with a plant yet, so treat it as a starting point. Water from the top at first, until the roots grow down. If it lives outside, keep the rain off it, because this tank has no overflow hole.
**[VISUAL]** Accessories: Saucer = "Hidden in the foot"; cutaway showing the dish inside the foot; Hollow foot 15 mm; label "DESIGN ONLY". Print check icon. Insert = "Self-watering"; cutaway: outer pot (tank), basket with holey floor on columns, refill tube at the side; a cord running from the centre hole down into the water, blue arrows up the cord into the mix; paper towel with its end in water. Card: "INSERT DESIGN · NOT PLANT-TESTED YET". Rain cloud with "NO OVERFLOW HOLE".

## PAYOFF
**[NARRATION]**
So, does a printed saucer need sealing to hold water? In my quick test, no. A PETG saucer on standard settings held the water, and the towel underneath stayed dry. Your printer and filament might bond those layers differently, so test yours over the sink first. If it seeps, add walls and bottom layers before you reach for a coating.

And the pot itself? Give it holes, slope the floor toward them, sit it on the saucer's rests, and tip out the saucer after watering. Run the print check before you hit print. It caught a mistake of mine that could've wasted a four-hour print.
**[VISUAL]** Checklist animates in: Holes ✓ · Sloped floor ✓ · Saucer with rests ✓ · Tip it out ✓ · Print check ✓ · Water test over the sink ✓. Real clip of the dry towel again.

## OUTRO
**[NARRATION]**
What would you grow in a printed pot? Tell me in the comments. If this helped, give it a like and share it with someone who's been meaning to print one. And subscribe, because there's more Layerling coming.
**[VISUAL]** Pot and saucer on the counter. Like, share and subscribe buttons. End screen with the filament-by-job video.

## CHAPTER LIST (from the spliced voiceover, 9:51)
0:00 Intro
0:43 Why pots need holes
1:37 Why printed parts leak
2:35 Building the pot in Layerling
3:35 Drainage and a mistake
4:56 The saucer
5:58 Which filament
7:02 The real test
8:06 Bonus: hidden saucer and self-watering
9:11 Does the saucer need sealing?

## TITLES
- Does a 3D Printed Saucer Hold Water? (Pot, Drain Holes, Real Test)
- I 3D Printed a Plant Pot and Saucer, Then Poured Water In
- A 3D Printed Plant Pot With Drainage, Built in Layerling

Thumbnail text: "DOES IT LEAK?"
Tags: 3D printed plant pot, 3D printed planter with drainage, 3D printed saucer, watertight 3D printing, Layerling
