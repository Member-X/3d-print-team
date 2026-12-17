# Independent review: Stencil bridges + Support rib Shorts (2026-12-15)

Scripts reviewed (not edited):
- S1 `short/sr-bridges-short.md` (160 narration words)
- S2 `short2-rib/sr-rib-short.md` (162 words)
- S3 `short3-using/sr-use-short.md` (143 words)
- Checked against the companion Long and earlier channel scripts (7-print-fails, 7-filaments-one-printer, food-safe-filaments + its Short, cookie-cutter-tree, sketch-extrude-revolve vase Short, other Layerling Shorts).

All three pass the basics. Each mentions the full video and none asks viewers to like, share or subscribe. There are no em dashes in the narration, "plastic" never appears in it, no temperatures are given, nothing refers to behind-the-scenes work, and no sentence runs over about 25 words. There's one MUST FIX, in S3 (food stencils).

---

## MUST FIX

### M1 (S3, USE): A stencil used for paint must never go on a cake
S3 puts paint, spray paint and powdered sugar in one breath and shows them in the same montage. Then it says only "check your filament and printer first". A viewer could paint with the stencil and then dust a cake with it. The earlier food-safe video also gives specific advice (food-contact filament, stainless nozzle). "Check your printer" is too vague to be useful.

Current:
> The sugar touches the stencil too, so check your filament and printer first.

Replace with:
> For sugar on a cake, use food-contact filament and a stainless nozzle, and keep that stencil for food only.

(+6 words, S3 stays about 149.) Change the label `CHECK FOOD SAFETY` to `FOOD STENCIL: FOOD ONLY`.

Consistency check: this matches food-safe-filaments (brass "isn't considered food safe", "Pick a ... filament with food-contact paperwork, print it with a stainless nozzle") and its Short ("For food prints, switch to stainless steel"). The cookie-cutter companion note says the same.

---

## SHOULD FIX

### S1 (S1 + S2): Say what Layerling is, as every earlier Layerling Short does
Every earlier Layerling Short introduces it in a few words. Examples: moon-lamp-short "in Layerling, a free CAD program that runs in your browser"; cone-hinge-short "It's the Hinge shape in Layerling, a free CAD program that runs in your browser"; section-view-short "In Layerling, a free CAD program in your browser". S1 and S2 just say "In Layerling", so a cold Shorts viewer doesn't know what it is or that it's free.

S1 HOW, current start:
> In Layerling, select the plate, open Split and Shape, and pick Stencil bridges.

Replace:
> In Layerling, a free CAD program in your browser, select the plate, open Split and Shape, and pick Stencil bridges.

S2 HOW, current start:
> In Layerling, select the part, pick Support rib from Split and Shape, and click the lower face.

Replace (also makes "lower face" clear, see S6):
> In Layerling, a free CAD program in your browser, select the part and pick Support rib from Split and Shape. Click the face that leans out over the bed.

### S2 (S2, WHY): Give the 45° a reference and hedge it as the Long does
Current:
> Tilting the hook drops its overhangs under about forty-five degrees, so it can print without supports.

Without "from upright", a listener can't tell which way the angle is measured. The vase Short (sketch-revolve-vase-short:18) was fixed for exactly this: "steeper than about forty-five degrees from upright". The Long hedges ("a common starting point ... check it in your slicer"), but the Short states it as a sure thing. There's no contradiction with 7-print-fails:80 ("anything leaning out more than about forty-five degrees needs support"). The wording should match it, though.

Replace:
> Tilted, the hook's overhangs stay under about forty-five degrees from upright, so it can often print without supports.

### S3 (S2): Mention a brim. Viewers will ask "why not just a brim?"
This is the obvious objection, and the channel's own advice is a brim. From 7-print-fails:79: "Tall, skinny parts are at extra risk ... A brim helps those a lot". The Long covers it ("A brim helps a lot ... The rib adds bracing higher up, where a brim can't reach."). The Short leaves it out, so it can read as if the rib replaces a brim.

Current:
> But now it stands on one edge, and as it gets taller, it can wobble or tip.

Replace:
> But now it stands on one edge. A brim helps it stick, but as it gets taller, it can still wobble or tip.

### S4 (S2, PRINT): Tell viewers to leave automatic supports off
This is the step a first-time user is most likely to get wrong. With auto supports on, the slicer fills the 0.2 mm gap, and the rib no longer works the way the Short describes. The Long says it ("leave automatic supports off, so they don't fill the gap you wanted to keep").

Current:
> Match the nozzle and layer height to your slicer, and use a fixed layer height. Once it cools, snap or clip the rib off.

Replace:
> Match the nozzle and layer height to your slicer, use a fixed layer height, and leave automatic supports off. Once it cools, snap or clip the rib off.

With S1 to S4, S2 is about 188 words, a little over the limit. Trim the CLOSE:
> The full video covers stencil bridges too. Here's the hook, standing steady on its rib.

(that's -6 words, about 182 in total.)

### S5 (S2): The title and H1 use British wording ("stops ... tipping over")
"Stops Tilted Prints Tipping Over" is UK English. In the US you'd write "stops ... from tipping over".

Title replace:
> A Thin Rib That Keeps Tilted Prints From Tipping Over #Shorts

### S6 (S2, HOW): "Lean toward the rib" sounds like an instruction to the viewer
Heard aloud, "Lean toward the rib, and the slope catches it. Tip away, and the bridges hold it back." sounds as if the viewer is being told to lean. The subject is missing.

Replace:
> If the part leans toward the rib, the slope catches it. If it tips away, the bridges hold it back.

### S7 (S3, HOOK): "works ... works"
Current:
> A 3D printed stencil works for paint, spray paint, even powdered sugar on a cake. Here's how to print one that works.

Replace:
> A 3D printed stencil works for paint, spray paint, even powdered sugar on a cake. Here's how to print one with clean edges.

(The PRINT and USE sections are about clean edges: hugging the surface, paint creeping under, dabbing. So this hook pays off better than "one that works".)

---

## OPTIONAL

### O1 (S1, HOOK): Where the middles actually end up
"print it, and the middles ... fall straight out" isn't quite how it happens. On the bed they stay where they are, and they get left behind when you lift the stencil. The Long puts it accurately ("the moment you lift the stencil, they stay behind").
> Cut the word BOOK through a plate, print it, and lift it off. The middles of the O's and the B stay behind. Here's the fix.

### O2 (S1, HOW): "So you can keep any font" doesn't follow from the sentence before it
The "So" follows a sentence about bridge placement. Make it stand alone:
> That means you can keep any font you like, not just a stencil font.

"turned to keep them short" is hard to picture when heard. Optional: "angled so they stay as short as possible".

### O3 (S1, SETTINGS): Mention what happens when a gap is too narrow
A knowledgeable viewer might wonder what happens with a thin letter. If there's room, after "too thin can snap when you peel the stencil off":
> If a gap is too tight, the panel tells you, so go narrower.

(+11 words, S1 still under 185 with S1-fix.)

### O4 (S3, PRINT): Wording, and TPU for curved surfaces
"PLA stays stiff for straight letters" reads awkwardly. Replace:
> PLA is stiff, so the letters stay straight.

Knowledgeable viewers often use TPU for stencils on curved surfaces. Leaving it out isn't wrong, since PETG is presented as "try", so this is only a note. The PETG wording matches 7-filaments-one-printer:21 ("bends a little before it breaks").

### O5 (S3, USE): "bed side down" may not be clear
Not every viewer will know what "bed side" means. Optional:
> Lay it with the side that was on the print bed facing down, and tape it flat.

(+7 words.)

### O6 (S3, CLOSE): End on the stencil in use
The hook is about using a stencil for paint or sugar. The close shows the BOOK stencil "ready to print". That's close enough to pass, but the house rule is to end on the hook's item. Optional:
> Here's the BOOK stencil, ready for paint or sugar.

Only do this if the closing shot really shows BOOK. Don't put stock footage under it and imply it's BOOK.

### O7 (S3, VISUAL): Stock clips under "A 3D printed stencil works..."
The Pexels stencils are probably not 3D printed. A small `STOCK CLIP` tag next to the credit avoids implying they are.

### O8 (S3, title): "Paint, Spray" overlap
Spray is paint. Optional title:
> 3D Print a Stencil for Spray Paint, Sponge Paint or Cake #Shorts

### O9 (S2, cover): "IT WON'T TIP OVER" is an absolute promise
Optional, softer cover: "NO MORE TIPPING".

### O10 (S2, PRINT): Don't scale after
The Long warns that scaling the part afterwards moves the bridges off their layers. It's a useful extra if a word budget frees up, but S2 is already near the limit.

---

## Consistency with past videos (summary)
| Term | Earlier line | These Shorts | Result |
|---|---|---|---|
| 45° overhang | 7-print-fails:80 "anything leaning out more than about forty-five degrees needs support"; vase Short "from upright" | S2 "drops its overhangs under about forty-five degrees" | No contradiction. Add "from upright" (S2 fix above) |
| Brim | 7-print-fails:79 "Tall, skinny parts ... A brim helps those a lot" | S2 never mentions a brim | Omission (S3 fix above) |
| PETG flex | 7-filaments:21 "bends a little before it breaks" | S3 "PETG bends a little more" | Consistent |
| Food contact | food-safe Short "For food prints, switch to stainless steel"; food-safe Long "food-contact paperwork ... stainless nozzle"; "cake stencils" listed as a good use | S3 "check your filament and printer first" | Consistent in spirit but vague. M1 makes it match |
| Ventilation | filament-printer-check Short "Good ventilation is worth having whatever you print" | S3 "outside or somewhere well ventilated" | Consistent |
| Layerling intro | Every earlier Layerling Short: "a free CAD program (that runs) in your browser" | S1, S2 have no intro | S1 fix above |

## Safety
- Spray: ventilation is covered in S3. OK.
- Food: see M1.
- Blades: S2 says "snap or clip the rib off". Nothing is trimmed with a knife in the Short, so no warning is needed. The Long covers trimming nubs.
