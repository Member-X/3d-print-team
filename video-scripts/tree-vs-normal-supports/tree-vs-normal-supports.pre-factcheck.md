# Tree vs Normal Supports: How to Get Clean Undersides (Long, ~9 min)

Voice: Kokoro "Kory" af_heart+af_kore, speed 1.3 (narrate.py). Style: sketch scenes + Lottie icon pop-ins.
STATUS: draft, awaiting fact-check. Letter names written "P-L-A", "P-E-T-G", "P-V-A" so the voice spells them.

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

A little lean is fine. The usual rule of thumb is that most printers handle overhangs up to about forty-five degrees from straight up without help. Each new line still rests about halfway on the line underneath it. Past that, the lines start to droop and curl, and the underside gets ugly fast.

Bridges are the exception. A short, flat span between two posts can often print in mid-air, because the filament gets stretched tight between the two ends. A long bridge, or an overhang with nothing on the other side, needs something underneath it. That's what supports are for.
**[VISUAL]** Side view of layers stepping out at 20°, 45° and 70°; the 70° one drooping. A short bridge between two pillars with taut lines. *Pop-ins: check at 45°, warning at 70°.*

## NORMAL VS TREE: HOW THEY'RE BUILT (2:10–3:15)
**[NARRATION]**
Normal supports are the classic kind. The slicer looks at every overhang and fills the space straight down to the plate with a pattern of thin walls or lines. It's simple and very even, like a block of scaffolding under a balcony.

Tree supports work differently. They start from a few spots on the plate and grow upward like branches, splitting and leaning so the tips only touch the part where it really needs holding up. Less of the part touches support, and the whole thing usually uses less filament.

Different slicers name these a little differently. In Bambu Studio and Orca, you'll find normal and tree under the Support settings, each with an auto or manual option. PrusaSlicer calls its version organic supports, and Cura just calls it tree support. They're all doing roughly the same job.
**[VISUAL]** Side-by-side: a balcony shape with a solid block of support vs a branching tree reaching up to touch a few points. Slicer menu pills: "normal / tree", "organic", "tree support". *Pop-in: bulb.*

## WHEN TO PICK WHICH (3:15–4:20)
**[NARRATION]**
You'll hear people say tree supports are always better. That's not quite true. Each one has a job.

Tree supports shine on rounded, organic shapes. Figures, animals, arms sticking out, chins and noses. They reach in from the side, touch only small spots, and they usually leave fewer marks. They also tend to come off in one big piece, which is a nice feeling.

Normal supports are better for big, flat overhangs. Think the underside of a shelf, a lid, or a wide flat roof on a box. A flat surface wants even support across the whole area, and that's exactly what a block of normal support gives it. Tree tips spread across a big flat area can leave it a little wavy between the touch points.

Tree supports can also take longer to slice, which matters on a big model. So a decent rule is trees for shapes, normal for flats.

And the next setting matters more than which style you pick.
**[VISUAL]** A dragon figure on tree supports (check). A flat lid on normal supports (check). Tree tips under a flat roof with a slight wave between them (warning). Card: "TREES FOR SHAPES · NORMAL FOR FLATS". *Pop-ins: check, check, warning, star for the re-hook.*

## THE GAP THAT DECIDES EVERYTHING (4:20–5:25)
**[NARRATION]**
Between the top of the support and the bottom of your part, the slicer leaves a tiny gap on purpose. In Bambu Studio and Orca it's called Top Z distance. PrusaSlicer calls it Top contact Z distance, and in Cura it's Support Top Distance.

That gap is a tradeoff. If it's too small, the part sits right on the support and the two fuse together. You'll get a nice flat underside, but you'll have to fight to get the support off, and it can tear the surface when it goes. If it's too big, the support comes off easily, but the bottom of the part sags into the gap and comes out rough and droopy.

A good starting point is a gap of about one layer height, which is close to what most profiles already use. If the supports are welded on, open the gap a little. If the underside is saggy, close it a little. Change it in small steps, because a few hundredths of a millimeter makes a real difference here.

There's a side gap too, called the XY distance. It keeps the support from touching the walls of the part, so you don't get scars up the sides.
**[VISUAL]** Close-up cross-section: part, gap, support top. Gap shrinks and the layers fuse (cross, "WELDED"); gap grows and the underside sags (cross, "SAGGY"); middle setting (check). Slicer names on pills. Side gap highlighted. *Pop-ins: cross, cross, check.*

## INTERFACE LAYERS: THE SMOOTH SIDE (5:25–6:30)
**[NARRATION]**
The top of the support matters as much as the gap. Normally, the support is a sparse pattern of lines, so the part ends up sitting on a few ridges with gaps in between. Interface layers fix that. They're a few denser layers printed right at the top of the support, so your part sits on something closer to a flat sheet.

Turn them on, and the underside comes out much smoother. In Bambu Studio, Orca and PrusaSlicer, look for top interface layers. In Cura, it's Enable Support Interface.

If you have more than one filament loaded, there's a bigger upgrade. P-L-A and P-E-T-G don't stick to each other very well. So you can print a P-L-A part with just the interface layers in P-E-T-G, and the support pops off much more cleanly. Bambu even sells a support filament made for this kind of trick. Using it only for the interface saves a lot of it.

The top option is dissolvable support. P-V-A dissolves in water, so you print the support in P-V-A, drop the part in a bucket, and come back to a clean part. It needs a printer that can switch filaments, and P-V-A soaks up moisture fast, so keep it sealed and dry.
**[VISUAL]** Sparse support top with ridges vs dense interface sheet under the part. Two-color support: green P-L-A part, blue P-E-T-G interface, popping off cleanly. A part soaking in a bucket while white support melts away. *Pop-ins: check, star, drop.*

## TRY THIS: THE SUPPORT TEST (6:30–7:30)
**[NARRATION]**
Here's an easy way to find your own best settings. Make a small test shape, like a short post with a flat shelf sticking out to one side, so the shelf needs support underneath.

Print it twice. Leave everything else the same, and change only one thing, the top gap. Use your profile's normal gap on one copy, and a slightly bigger gap on the other.

When they're done, let them cool all the way. Then pull the supports and look at two things. How hard was it to get the support off? And how does the underside of the shelf look and feel?

Whichever one hits the sweet spot is your new starting point for that filament. Write it down, because a different filament, or even a different brand of the same filament, can want a slightly different gap.
**[VISUAL]** Test model: a post with a shelf. Two copies on the plate labeled "NORMAL GAP" and "BIGGER GAP". Cooling clock. Supports being pulled; underside close-ups compared. Notebook with "PLA: gap = …". *Pop-ins: clock, check, bulb.*

## FEWER SUPPORTS, FEWER SCARS (7:30–8:30)
**[NARRATION]**
The cleanest underside is one that never needed support. Before you slice, turn the part on the plate and see if a different side down gets rid of most of the overhangs. Sometimes splitting a model into two pieces and gluing them is cleaner than supporting it whole. Just remember from the walls video that turning a part also changes how strong it is.

Next, look at where the supports start. By default, supports can grow off the plate or off the model itself. Supports that sit on top of the part leave marks there too. If you only want them coming from the plate, turn on the option called on build plate only.

You can also tell the slicer exactly where you do and don't want support. Bambu Studio and Orca let you paint supports on or block them right on the model, and PrusaSlicer and Cura have support blockers too. That's handy when the slicer wants to support a small detail that would print fine on its own.

Cooling helps too. Overhangs come out better with the part cooling fan running strong, which is why P-L-A is so much easier to support than slower-cooled filaments.
**[VISUAL]** A part rotating on the plate as red overhang areas shrink. A model split in two and glued. Supports on top of a part leaving marks; toggle "ON BUILD PLATE ONLY". A paint brush adding and blocking support areas. A fan blowing on an overhang. *Pop-ins: check, cross, check, bulb.*

## GETTING THEM OFF CLEAN (8:30–9:15)
**[NARRATION]**
When it's time to remove them, be patient. Let the print cool to room temperature first, because warm filament is softer and tends to tear instead of snap.

Start at an edge and work in. Use flush cutters to snip the big pieces and needle-nose pliers to grip and twist. With tree supports, you can often wiggle the trunk and pull the whole tree off at once. Pull the support away from the surface, not along it, so you don't drag a scrape across the part. And wear safety glasses, because little pieces can flick off.

Whatever's left can usually be cleaned up with a sharp deburring tool or a little sanding.
**[VISUAL]** A cooling clock. Flush cutters snipping; pliers twisting. A tree support wiggled off in one piece. Arrow pulling away from the surface (check) vs dragging along it (cross). Safety glasses. A deburring tool shaving a stub. *Pop-ins: clock, check, cross, warning.*

## PAYOFF (9:15–9:50)
**[NARRATION]**
So why do some supports peel off like a sticker while others weld on? It mostly comes down to what's happening in that tiny space between the support and the part. Get the gap right, give the part a smooth interface to sit on, and if you can, use a filament that doesn't want to stick there. Then pick tree or normal to match the shape, and turn the part so it needs less support in the first place.
**[VISUAL]** Zoom into the gap. The stack builds: GAP, INTERFACE, MATERIAL, STYLE, ORIENTATION. The sticker-peel callback from the setup. *Pop-in: check.*

## OUTRO (9:50–10:10)
**[NARRATION]**
Next time a print comes off rough underneath, start with the gap before you blame the printer. Are you team tree or team normal? Tell me in the comments. And subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** Slicer gap setting being nudged. A tree vs block split screen with "TEAM ?" labels. Comment bubble, then a subscribe button. *Pop-in: heart.*
