# Smooth Curves With Adaptive Layer Height

Narration: one · Voice: ryan-uk-hd (speed 1.1) · Length: long+short · Style: motion (2D motion graphics in Remotion, animation-studio; sample style-samples/Motion_Graphics_Sample.mp4)
Fact-checked 2026-11-10 (2 checkers + independent reviewer, consistency with past videos checked).

## 0:00 HOOK
**[NARRATION]**
Print a dome, a helmet or a figure's head, and look closely at the top. The sides come out smooth, but the top looks like a contour map, with rings stacked on rings. (pause) That's stair-stepping, and there's a slicer setting that shrinks those steps without doubling your print time.
**[VISUAL]** A printed dome turns slowly; a magnifier slides over the top and shows clear rings.

## 0:14 SETUP
**[NARRATION]**
In this video we'll look at why curves step in the first place, what adaptive layer height actually changes, and how to turn it on in PrusaSlicer, Bambu Studio, OrcaSlicer and Cura. You'll also see where it's worth using and where it does nothing at all. And I'm keeping one question for the end. If thin layers look better, why not just print everything with thin layers?
**[VISUAL]** Four slicer cards; a question mark pinned next to a thin-layer icon.

## 0:33 WHY CURVES GET STAIR STEPS
**[NARRATION]**
Your printer builds everything out of flat slices. Each layer is a flat sheet, so a curved surface turns into a stack of flat sheets, each one a little smaller than the one below.
**[VISUAL]** A smooth dome outline turns into a stack of flat slices, like a stack of coins.

**[NARRATION]**
On a straight vertical wall, that doesn't matter. Every layer sits right on top of the last one, so the edge lines up and the wall looks flat. On a gentle slope, though, each layer has to step inward a little. The shallower the slope, the wider each step gets, until you can see every single one.
**[VISUAL]** Side-by-side cross sections: vertical wall with neat layers; a shallow slope where each layer's edge sticks out as a wide step.

**[NARRATION]**
You can put a rough number on it. On a slope of forty-five degrees, each step sticks out about as far as the layer is tall, so a zero point two millimeter layer leaves a ledge about point two wide. Lay that slope down until it's only ten degrees off flat, and the same layer leaves a ledge over a millimeter wide. That's more than five times the step, from the exact same layer.
**[VISUAL]** Two slopes drawn with the same layers: at 45° the ledge is labeled "0.2 mm", at 10° off flat the ledge is labeled "1.1 mm".

**[NARRATION]**
That's why the top of a dome looks worse than its sides. Near the top, the surface is almost flat, so a point two layer leaves a wide, flat ledge every time the shape narrows. The steps are always there. On steep surfaces they're just too small to notice.
**[VISUAL]** Dome cross section with a highlight: tiny steps on the steep sides, wide ledges near the top. Label "0.2 mm".

## 1:31 THE SLOW FIX
**[NARRATION]**
The obvious fix is thinner layers. Drop from point two millimeters to point zero eight, and each step gets much smaller, so the curve looks far smoother.
**[VISUAL]** The same dome cross section redrawn with fine layers; the steps shrink.

**[NARRATION]**
The problem is time. A point zero eight layer is two and a half times thinner than a point two, so the printer needs about two and a half times as many layers to reach the same height. Each layer takes about as long as a thick one, so a print at point zero eight can take two to two and a half times as long. And most of those extra layers go into parts of the model that didn't need them, like straight walls that already looked fine.
**[VISUAL]** Two timers side by side: "0.2 mm" and "0.08 mm", the second one running much longer. A vertical wall section gets a "didn't need it" tag.

**[NARRATION]**
So you're stuck choosing. Fast with steps, or smooth and slow. Adaptive layer height gives you a middle option.
**[VISUAL]** A balance scale tips between a clock and a smooth dome; a third option slides in between.

## 2:07 WHAT ADAPTIVE LAYER HEIGHT DOES
**[NARRATION]**
Some slicers call this adaptive layer height and some call it variable layer height. It's the same idea. The slicer stops using one layer height for the whole print. It looks at the shape of your model at every height and asks a simple question. How steep is the surface here?
**[VISUAL]** A scanning line moves up the model; at each height a small gauge shows the slope. Both names appear on a card.

**[NARRATION]**
Where the walls are vertical or steep, it uses thick layers, because steps there are tiny anyway. Where the surface curves over and gets shallow, it switches to thin layers to keep the steps small. You get fine layers where your eye would notice them, and fast layers everywhere else.
**[VISUAL]** A vase-like shape with layers color-coded: thick teal bands on the straight body, thin orange bands where it curves into the rim and the dome on top.

**[NARRATION]**
It's the same idea as a painter who uses a big brush for the background and a tiny brush for the eyes. Most of the model gets printed quickly, and only the tricky parts get the slow treatment.

How much time you save depends on the shape. A tall vase with a rounded top can save a lot, because most of it is straight. A ball saves less, because it curves almost everywhere, so most of it needs thin layers anyway.
**[VISUAL]** A big brush sweeping a wall, then a tiny brush on a face; then a vase and a ball with their thin bands highlighted.

## 2:55 TURNING IT ON
**[NARRATION]**
In PrusaSlicer, select your model and click the variable layer height tool in the top toolbar. A panel opens with an Adaptive button, a quality and speed slider, and a Smooth button. Press Adaptive and the slicer picks layer heights for you. You can also click along the layer height bar beside the model to make layers thinner or thicker by hand.
**[VISUAL]** A simplified slicer window: object selected, side panel with "Adaptive", a slider and "Smooth". A layer height bar beside the model gets clicked.

**[NARRATION]**
Bambu Studio and OrcaSlicer have the same tool, because they're built on PrusaSlicer's code. Look for the variable layer height tool in the top toolbar, and you'll find the same Adaptive and Smooth controls.
**[VISUAL]** Same layout with a different color scheme; "Adaptive" and "Smooth" buttons pop in.

**[NARRATION]**
Cura does it a little differently. Search the settings for Use Adaptive Layers, tick the box, and Cura handles it during slicing. It gives you a maximum variation, which is how far the layers can move from your base layer height, and a step size for how quickly they can change. So with a base of point two millimeters and a maximum variation of point one, Cura can go anywhere from point one up to point three. There's also a setting called Topography Size that decides how sensitive it is to slopes. If nothing seems to change, that's the one to look at.
**[VISUAL]** A settings list with a search box: "adaptive" typed in, a checkbox ticks, values appear: "Maximum Variation", "Variation Step Size", "Topography Size".

**[NARRATION]**
Whichever slicer you use, open the preview afterward and switch the color view to layer height. You'll see the thin bands sitting right where the curves are. If you don't, the setting didn't take. And if you rescale the model later, run Adaptive again, because the old profile won't fit anymore.
**[VISUAL]** Preview mode with a legend from thin to thick; thin bands glow on the curved parts.

**[NARRATION]**
Turning it on is easy. There are three settings behind it that are worth checking, and we'll go through them next.
**[VISUAL]** Three numbered cards slide in.

## 4:11 THE SETTINGS THAT MATTER
**[NARRATION]**
First, the quality and speed slider. In PrusaSlicer and the slicers built on it, sliding toward quality makes the slicer more eager to use thin layers. Sliding toward speed makes it fussier, so it only uses thin layers where the surface is flattest, like the very top of a dome. The middle setting is a good place to start.
**[VISUAL]** A slider from "Quality" on the left to "Speed" on the right; as it moves, the thin orange bands on the model grow and shrink.

**[NARRATION]**
Second, the limits. The slicer won't go thinner or thicker than your printer profile allows. A common rule of thumb is about a quarter to three quarters of your nozzle size. For a point four nozzle, that's roughly point one to point three millimeters, and most printer profiles land close to that. Your profile usually sets these for you, so check them before you go hunting for other settings.
**[VISUAL]** A 0.4 mm nozzle with a ruler; a band marked "about 0.1 to 0.3 mm" between a "too thin" and a "too thick" zone.

**[NARRATION]**
Third, smoothing. Adaptive can jump from a thick layer straight to a thin one. Those sudden jumps can leave a faint line on the wall where the layer height changes. The Smooth button spreads each change across several layers, so the switch is gradual and harder to spot.
**[VISUAL]** A layer height graph with sharp jumps; pressing "Smooth" turns it into gentle slopes. A wall shows a faint line that fades away.

## 5:01 DOING IT BY HAND
**[NARRATION]**
Sometimes you know exactly which part needs the detail, and you don't want the slicer guessing. Say you're printing a tall planter with a rounded rim at the top. The straight body can print at point two or even point two eight, and only the last couple of centimeters need fine layers.
**[VISUAL]** A tall planter; the rim section highlights while the body stays plain.

**[NARRATION]**
PrusaSlicer, Bambu Studio and OrcaSlicer all let you add a height range modifier for that. You pick a start and an end height, and give that section its own layer height. Everything below keeps your normal setting. It's more work than one click, but you're in full control. In PrusaSlicer, you can then open the variable layer height tool and press Smooth, so the change between the two sections is gradual.
**[VISUAL]** A height range bar beside the model: "0 to 80 mm: 0.2 mm" and "80 to 100 mm: 0.1 mm", with a smooth ramp between them.

## 5:36 DOES IT CHANGE STRENGTH?
**[NARRATION]**
A fair question is whether mixing layer heights makes a part weaker. For most prints, not in any way you'd notice. Thin layers mean more layer lines in that section. But how well layers stick depends mostly on temperature, cooling and filament, and much less on the layer height itself. If a part has to be strong, how you turn it on the plate matters most. After that come the walls and infill we covered in an earlier video. Both matter far more than this setting.
**[VISUAL]** A cross section with thick and thin layers bonded together; tags for "temperature", "cooling", "filament"; then a part rotating on the plate, then walls and infill highlighted.

## 6:00 WHERE IT SHINES, AND WHERE IT DOESN'T
**[NARRATION]**
Adaptive layer height is best on models that are mostly steep with a few gentle curves. Figurines, helmets, busts, domes, and bottles or vases with rounded shoulders get the biggest win. The slicer saves time on the straight parts and spends it on the curves.
**[VISUAL]** A shelf of models: figurine head, helmet, dome, vase. Each gets a check pop-in.

**[NARRATION]**
One catch with vases. If you print them in vase mode, the height climbs in one smooth spiral, so this tool usually won't apply. Check the preview to be sure.
**[VISUAL]** A vase printing as one continuous spiral; a small "vase mode" tag.

**[NARRATION]**
On a box, a bracket or anything with straight walls and flat tops, it barely does anything. There are no gentle curves to fix, so you'll get about the same print as before. It won't hurt, but there's no reason to bother.
**[VISUAL]** A plain box and a bracket; the color preview shows one even color. A shrug icon.

**[NARRATION]**
It also can't fix a surface that's completely flat. A flat top sits at one height, so there's no slope to step. If a flat top looks rough, that's a job for ironing or better top layer settings. And it won't rescue a steep overhang. Thin layers can help a borderline one a little, but anything past about forty-five degrees still needs supports.
**[VISUAL]** A flat top with a "not this" tag and an iron icon; an overhang drooping with a "supports" tag and a 45° marker.

**[NARRATION]**
One heads-up if you use tree supports. The organic style doesn't work with variable layers in PrusaSlicer, Bambu Studio or Orca. Pick another tree style, or let the slicer swap it for you, and don't be surprised if your supports look a little different.
**[VISUAL]** An organic tree support with a cross; a hybrid tree support with a check.

## 7:05 SIDE EFFECTS TO WATCH
**[NARRATION]**
A few things can catch you out. Thin layers and thick layers can look slightly different, because the light catches them in different ways. On a shiny or silk filament, you might see a band where the layer height changes. Smoothing helps, and a matte filament hides it better.
**[VISUAL]** A silk-colored vase with a soft band across its middle; a matte vase next to it with no band.

**[NARRATION]**
Thin layers also print quickly when the model is small, so the printer can come back around to the same spot very fast. If your cooling is weak, the top of a small dome can sag or look blobby. Most slicers have a minimum layer time setting that slows things down when that happens, so make sure it's on. Another easy trick is printing two or three copies at once. The nozzle has to travel between them, and that gives each one a little more time to cool.
**[VISUAL]** A tiny dome with the nozzle circling fast; a fan icon and a "minimum layer time" label; then three domes on the plate.

**[NARRATION]**
And if you're printing in several colors with a prime tower, every object on the plate needs the same layer heights. So for multicolor prints, adaptive works best on one model at a time.
**[VISUAL]** A plate with a prime tower and two colored models; a warning tag "same layer heights".

**[NARRATION]**
None of this is a reason to avoid adaptive layers. It's just worth checking your first print up close before you print a whole batch.
**[VISUAL]** A magnifier passes over a finished print; a thumbs-up pops in.

## 7:57 TRY THIS TEST
**[NARRATION]**
Here's a quick way to see it for yourself. Grab a simple dome or half sphere, about four or five centimeters across. Slice it once at a fixed point two millimeter layer height, and once with adaptive turned on. Write down the print time for each, and keep it to one color so the prime tower doesn't get in the way.
**[VISUAL]** Two identical domes on a build plate in the slicer, each with a time label.

**[NARRATION]**
Print both, then hold them side by side under a lamp, so the light comes in from the side. The fixed layer one will show its rings near the top. The adaptive one should look noticeably smoother there. It'll take a bit longer than the point two print, but far less than printing the whole thing at point zero eight.
**[VISUAL]** A desk lamp lights two printed domes from the side; the rings show on one and fade on the other. Timers show the difference.

## 8:29 PAYOFF
**[NARRATION]**
So, back to the question from the start. Why not just print everything with thin layers? Because most of your model doesn't need them. Straight walls already look smooth, and thin layers there just add hours. Adaptive layer height spends the extra time only where it changes how the print looks.

There are still times when fine layers everywhere make sense, like a small miniature with detail on every surface. But for the usual model with a few curves, adaptive gets you most of the smooth look in much less time.
**[VISUAL]** The dome from the hook, now smooth on top; thick teal layers on the sides, thin orange near the top.

## 8:55 OUTRO
**[NARRATION]**
Have you tried adaptive layers yet, and did you see a difference? Tell me in the comments. If this helped, give it a like, share it with someone whose domes look like contour maps, and subscribe for more of the simple science behind the stuff we print.
**[VISUAL]** Like, share and subscribe buttons pop in beside a smooth printed dome.
