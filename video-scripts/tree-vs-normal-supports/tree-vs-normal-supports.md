# Tree vs Normal Supports: How to Get Clean Undersides (Long, ~9 min)

Voice: Kokoro "Kory" af_heart+af_kore, speed 1.3 (narrate.py). Style: sketch scenes + Lottie icon pop-ins.
STATUS: fact-checked 2026-11-09 (2 split checkers + 1 second-opinion checker), fixes applied. Letter names written "P-L-A", "P-E-T-G", "P-V-A", "B-V-O-H", "A-B-S", "A-S-A" so the voice spells them; "Zee" and "X Y" written out for the voice; "Prusa Slicer" as two words.

---

## HOOK (0:00–0:30)
**[NARRATION]**
You pull the supports off a print you're proud of, and the underside looks like it went through a cheese grater. Torn strings, rough patches, little stubs you can't get off. But the same model can come off almost clean. The difference is usually a couple of settings and which kind of support you picked.
**[VISUAL]** A figure snapped off its supports, scarred underside close-up. Then the same part with a smooth underside. *Pop-in: cross, then check.*

## SETUP (0:30–1:15)
**[NARRATION]**
In this video we'll cover why overhangs need help at all, how normal and tree supports are built, and when each one is the better pick. Then we'll get into the gap and interface settings that decide how clean the underside comes out. There's also a quick test print you can run, and some tricks to need fewer supports in the first place. And keep one question in mind. (pause) Why do some supports peel off like a sticker, while others weld themselves to the part? We'll answer it at the end.
**[VISUAL]** Checklist icons: overhang, two support styles, a gap ruler, test print, removal pliers. A question mark between a peeling support and a welded one.

## WHY OVERHANGS NEED HELP (1:15–2:10)
**[NARRATION]**
Every layer has to sit on something. When part of a layer sticks out past the one below it, that's an overhang, and the filament there is being laid down partly on thin air.

A little lean is fine. The usual rule of thumb is that most printers handle overhangs up to about forty-five degrees from straight up without help. At that angle, each new line still rests about halfway on the line underneath it. Past that, the lines start to droop and curl, and the underside gets ugly fast. Your slicer may use a slightly different angle, but forty-five is the classic starting point.

Bridges are the exception. A short, flat span between two posts can often print in mid-air, because the filament is anchored at both ends, and the fan cools it fast enough to stay in a straight line. A long bridge, or an overhang with nothing on the other side, needs something underneath it. That's what supports are for.
**[VISUAL]** Side view of layers stepping out at 20°, 45° and 70°; the 70° one drooping. A short bridge between two pillars with a fan cooling the taut line. *Pop-ins: check at 45°, warning at 70°.*

## NORMAL VS TREE: HOW THEY'RE BUILT (2:10–3:20)
**[NARRATION]**
Normal supports are the classic kind. The slicer looks at every overhang and fills the space straight down, usually to the plate, with a pattern of thin walls or lines. It's simple and very even, like a block of scaffolding under a balcony.

Tree supports work differently. They start from a few spots on the plate and grow upward like branches holding up a canopy, splitting and leaning so the tips only touch the part where it really needs holding up. Less of the part touches support, and the whole thing usually uses less filament.

Different slicers name these a little differently. In Bambu Studio and Orca Slicer, you'll find normal and tree under the Support settings, each with an auto or manual option. Prusa Slicer calls its tree version organic supports, and its normal ones snug or grid. Cura calls it tree support. They're all doing roughly the same job. And if you use Creality Print, Elegoo Slicer or Anycubic Slicer Next, those are built on Orca Slicer, so the setting names in this video will usually match.
**[VISUAL]** Side-by-side: a balcony shape with a solid block of support vs a branching tree reaching up to touch a few points. Slicer menu pills: "normal / tree", "organic · snug · grid", "tree support". *Pop-in: bulb.*

## WHEN TO PICK WHICH (3:20–4:30)
**[NARRATION]**
You'll hear people say tree supports are always better. That's not quite true. Each one has a job.

Tree supports shine on rounded, organic shapes. Figures, animals, arms sticking out, chins and noses. They reach in from the side, touch only small spots, and they usually leave fewer marks. They also tend to come off in one big piece, which is a nice feeling.

Normal supports are better for big, flat overhangs. Think the underside of a shelf, a lid, or a wide flat roof on a box. A flat surface wants even support across the whole area, and that's exactly what a block of normal support gives it. Tree tips spread across a big flat area can leave it a little wavy between the touch points.

Trees can take longer to slice, though they often print faster. So a decent rule of thumb is trees for shapes, normal for flats. It's a rule of thumb, not a law. Bambu Studio and Orca Slicer also offer tree styles called slim, strong, hybrid and organic, and hybrid mixes the two, with branches for small spots and a solid block under big flat areas.

And for a clean underside, the next setting often matters even more than the style.
**[VISUAL]** A dragon figure on tree supports (check). A flat lid on normal supports (check). Tree tips under a flat roof with a slight wave between them (warning). Card: "TREES FOR SHAPES · NORMAL FOR FLATS". Tree style pills: slim, strong, hybrid, organic. *Pop-ins: check, check, warning, star for the re-hook.*

## THE GAP THAT DECIDES EVERYTHING (4:30–5:45)
**[NARRATION]**
Between the top of the support and the bottom of your part, the slicer leaves a tiny gap on purpose. In Bambu Studio and Orca Slicer it's called Top Zee distance. Prusa Slicer calls it Top contact Zee distance, and in Cura it's Support Top Distance.

That gap is a tradeoff. If it's too small, the part sits right on the support and the two fuse together. You'll get a nice flat underside, but you'll have to fight to get the support off, and it can tear the surface when it goes. If it's too big, the support comes off easily, but the bottom of the part sags into the gap and comes out rough and droopy.

A good starting point is somewhere between half a layer and one full layer height. Most slicer profiles already land in that range, so start with what yours uses. If the supports are welded on, open the gap a little. If the underside is saggy, close it a little. Change it in small steps.

There's a side gap too, usually called something like the X Y distance. It keeps the support from touching the walls of the part, so you don't get scars up the sides.

Two more dials are worth knowing. The threshold angle decides how steep an overhang has to be before support appears at all. And density decides how tightly packed the support is. Denser support holds better, but it's harder to pull off.
**[VISUAL]** Close-up cross-section: part, gap, support top. Gap shrinks and the layers fuse (cross, "WELDED"); gap grows and the underside sags (cross, "SAGGY"); middle setting (check, "½–1 LAYER"). Slicer names on pills. Side gap highlighted. Threshold angle and density dials. *Pop-ins: cross, cross, check.*

## INTERFACE LAYERS: THE SMOOTH SIDE (5:45–7:05)
**[NARRATION]**
The top of the support matters as much as the gap. The main body of a support is a sparse pattern of lines, so a part sitting right on it would rest on a few ridges with gaps in between. Interface layers fix that. They're a few denser layers printed right at the top of the support, so your part sits on something closer to a flat sheet.

Most profiles already print a couple of these. In Bambu Studio, Orca Slicer and Prusa Slicer, the setting is called top interface layers. In Cura, it's Enable Support Interface. If yours is set to zero, turn it up.

If your printer can print two filaments, with a filament changer like an A-M-S or an M-M-U, or with a second nozzle or tool head, there's a bigger upgrade. P-L-A and P-E-T-G don't stick to each other very well. So you can print a P-L-A part with just the interface layers in P-E-T-G, and the support pops off much more cleanly. It works the other way round too, P-L-A under a P-E-T-G part. And when you do this, you can close the top gap all the way to zero, because the two filaments already don't want to stick. That gives you the flattest underside of all. Just keep regular filament for the rest of the support. On a single-nozzle filament changer, every swap also purges a little filament and adds time, so expect a slower print and some extra waste. Printers with a second nozzle or tool head swap with much less waste.

Bambu actually sells a whole family of filaments made for exactly this, and they're meant to go only in the interface layers, not the whole support. Support for P-L-A is made for P-L-A parts. Support for P-L-A slash P-E-T-G works under either of those two. Support for A-B-S is for A-B-S parts. And Support for P-A slash P-E-T is for the tougher engineering filaments, like nylon. They're all designed to sit right against the part with that zero gap, and then snap away cleanly. Other brands make them too, like Snapmaker's Breakaway Support for P-L-A and Polymaker's PolySupport. And for A-B-S, a classic option is HIPS, which dissolves in limonene instead of water.

The top option is dissolvable support. P-V-A dissolves in water. Soak the part in warm water, not hot, around a hundred and twenty-two Fahrenheit, that's fifty Celsius, at most for a P-L-A part, and give it a few hours. You need a printer that can switch filaments, and P-V-A soaks up moisture fast, so keep it sealed and dry it before you use it. B-V-O-H is a similar dissolvable option that many people find easier to work with.
**[VISUAL]** Sparse support top with ridges vs dense interface sheet under the part. Two-color support: green P-L-A part, blue P-E-T-G interface, gap shrinking to "0", popping off cleanly. Four Bambu support spools pop in: "SUPPORT FOR PLA", "SUPPORT FOR PLA/PETG", "SUPPORT FOR ABS", "SUPPORT FOR PA/PET", each tagged "INTERFACE ONLY". Then "SNAPMAKER BREAKAWAY", "POLYMAKER POLYSUPPORT" and "HIPS (LIMONENE) FOR ABS" pills. A part soaking in a bowl of warm water ("122°F / 50°C max") while white support melts away, clock spinning. *Pop-ins: check, star, drop, clock.*

## TRY THIS: THE SUPPORT TEST (7:05–8:05)
**[NARRATION]**
Here's an easy way to find your own best settings. Make a small test shape, like a short post with a flat shelf sticking out to one side, so the shelf needs support underneath.

Print it twice. Leave everything else the same, and change only one thing, the top gap. Use your profile's normal gap on one copy, and a slightly bigger gap on the other.

When they're done, let them cool all the way. Then pull the supports and look at two things. How hard was it to get the support off? And how does the underside of the shelf look and feel?

Whichever one hits the sweet spot is your new starting point for that filament. Write it down, because a different filament, or even a different brand of the same filament, can want a slightly different gap.

For reference, here's what I use most often in Bambu Studio. Top Zee distance at zero point three millimeters. On a standard zero point two millimeter layer, that's a bit more than one layer, so the supports come off easily, and the underside still comes out decent. Bottom Zee distance at zero point one six. That's the gap where a support lands on top of the model instead of the plate. Three top interface layers. And the interface pattern set to rectilinear, which is just straight, parallel lines, so the part sits on a nice even surface. Use that as a starting point, and let your own test prints tune it from there.
**[VISUAL]** Test model: a post with a shelf. Two copies on the plate labeled "NORMAL GAP" and "BIGGER GAP". Cooling clock. Supports being pulled; underside close-ups compared. Notebook with "PLA: gap = …". Then a slicer panel "MY SETTINGS": Top Z distance 0.3 mm, Bottom Z distance 0.16 mm, Top interface layers 3, Interface pattern Rectilinear. *Pop-ins: clock, check, bulb, star.*

## FEWER SUPPORTS, FEWER SCARS (8:05–9:15)
**[NARRATION]**
The cleanest underside is one that never needed support. Before you slice, turn the part on the plate and see if a different side down gets rid of most of the overhangs. Sometimes splitting a model into two pieces and gluing them is cleaner than supporting it whole. Just remember from the walls video that turning a part also changes how strong it is.

Next, look at where the supports start. Supports can grow off the plate or off the model itself, and supports that sit on top of the part leave marks there too. If you only want them coming from the plate, Bambu Studio, Orca Slicer and Prusa Slicer have a box called on build plate only. In Cura, set support placement to touching build plate.

You can also tell the slicer exactly where you do and don't want support. Bambu Studio, Orca Slicer and Prusa Slicer let you paint support on or off right on the model, and Cura lets you drop in support blockers. That's handy when the slicer wants to support a small detail that would print fine on its own.

Cooling helps too. Overhangs come out better with the part cooling fan running strong. P-L-A loves lots of fan, while P-E-T-G, A-B-S and A-S-A need less, so their overhangs and supports take a bit more care. P-E-T-G is the tricky one, because it loves to stick to itself. Give it a slightly bigger gap, or use P-L-A for the interface.
**[VISUAL]** A part rotating on the plate as red overhang areas shrink. A model split in two and glued. Supports on top of a part leaving marks; toggle "ON BUILD PLATE ONLY"; Cura pill "TOUCHING BUILDPLATE". A paint brush adding and blocking support areas. A fan blowing on an overhang; PETG spool with a "sticky" warning. *Pop-ins: check, cross, check, bulb, warning.*

## GETTING THEM OFF CLEAN (9:15–10:05)
**[NARRATION]**
When it's time to remove them, be patient. Let the print cool to room temperature first, because warm filament is softer and tends to tear instead of snap.

Start at an edge and work in. Use flush cutters to snip the big pieces and needle-nose pliers to grip and twist. With tree supports, you can often wiggle the trunk and pull the whole tree off at once. Pull the support away from the surface, not along it, so you don't drag a scrape across the part. Cut away from your fingers, and wear safety glasses, because little pieces can flick off.

Whatever's left can usually be cleaned up with a sharp deburring tool or a little sanding. Push the blade away from your hand.
**[VISUAL]** A cooling clock. Flush cutters snipping; pliers twisting. A tree support wiggled off in one piece. Arrow pulling away from the surface (check) vs dragging along it (cross). Safety glasses. A deburring tool shaving a stub, pushed away from the hand. *Pop-ins: clock, check, cross, warning.*

## PAYOFF (10:05–10:40)
**[NARRATION]**
So why do some supports peel off like a sticker while others weld on? It mostly comes down to what's happening in that tiny space between the support and the part. Get the gap right, give the part a smooth interface to sit on, and if you can, use a filament there that doesn't want to stick. Then pick tree or normal to match the shape, and turn the part so it needs less support in the first place.
**[VISUAL]** Zoom into the gap. The stack builds: GAP, INTERFACE, MATERIAL, STYLE, ORIENTATION. The sticker-peel callback from the setup. *Pop-in: check.*

## OUTRO (10:40–11:00)
**[NARRATION]**
Next time a print comes off rough underneath, start with the gap before you blame the printer. Are you team tree or team normal? Tell me in the comments. If this helped, give it a like and share it with a friend who prints. And subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** Slicer gap setting being nudged. A tree vs block split screen with "TEAM ?" labels. Comment bubble, then like, share and subscribe buttons. *Pop-in: heart.*
