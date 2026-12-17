---
thread: la51jjtg
agent: 3d-director
title: Have the marketer and researcher look to see if there is anyone sellin
project: Cat planter
status: archived
updated: 2026-12-13T19:27:48.241Z
---

# Have the marketer and researcher look to see if there is anyone sellin

## You · 2026-10-07 15:01

Have the marketer and researcher look to see if there is anyone selling a product that looks like this. I've attached a picture and the URL https://www.creativefabrica.com/product/stacked-cat-planter-stl-3d-print/ from the original site

## Director · 2026-10-07 15:03

Both reports are in. The researcher and the marketer both found nobody selling this exact product, a three-cat stack that works as a planter.

**What the marketer found:**
- **Closest competitors:** single-cat planters on Etsy at about $25–55, plain stacking planters on Amazon and Walmart at $15–40, and custom pet-face planters at $119–199.
- **Ways to stand out:**
  - Be the only stacked-cat planter.
  - Sell it as a "cat family" set.
  - Pitch it as desk decor rather than a garden item.
  - Make Pinterest and TikTok styling videos, which the marketer found no competitors using.
- **Suggested price:** $45–65.
- **Photos:** warm desk and shelf scenes with succulents in each tier, from several angles.

**Where the two reports disagree:** the marketer says Creative Fabrica's license allows selling physical prints of their file, but not the file itself. The researcher couldn't open the page to check. I haven't verified it either. Before you sell anything printed from their file, read the license on the listing page, in particular whether "commercial use" covers physical sales. A new design in the same style avoids the question.

**Other caveats:**
- **Sales data:** neither report has sold counts or review counts, so we don't know how well this kind of item sells. "No competitor" can mean an open niche or too little demand. I can rerun the Etsy and eBay checks with live browsing to find out.
- **Files:** the marketer's report is saved as `stacked_cat_planter_marketing.md` in the outputs folder. The researcher's report couldn't be saved, because my Write tool is disabled this session. Its findings are in my previous message.

If you want to pursue it, I can take it to the concept designer for our own version, or check the license and sold numbers first.

## You · 2026-10-07 21:41

I have a license from CreativeFabrica to sell the prints commercially

## Director · 2026-10-07 21:41

Delegation check: nobody needed. This is only a note about your license, so I'm answering directly.

Thanks, that settles the license question. You hold a Creative Fabrica commercial license, and the marketer's reading (physical prints can be sold, the STL file can't be shared or resold) fits that. Two things to keep in mind:

- **Check the scope.** Look at whether your license covers this specific file and whether it sets limits, such as a cap on units or a required credit line. Your license is also personal to you, so it won't cover anyone else you give the file to.
- **Marketing.** I'd drop the "only stacked cat planter" angle from the listing. We couldn't confirm Creative Fabrica's own sales or other sellers of the same file, so "first" may not hold. "Cat family stack" or "desk decor" wording is safer.

The license also means you can start on your own listing without redesigning anything. Pick one of these:
1. **Sold counts first.** I rerun the Etsy and eBay checks with live browsing to see whether this sells before you print stock.
2. **Listing and photos.** The marketer drafts the title, tags, description and photo plan at about $45–65.
3. **Your own twist.** The concept designer makes a variation, such as different cat colors or a different pot.

## You · 2026-10-07 21:49

I'd pick #2. I'm not sure about that price point. Help me understand how that was reached.

## Director · 2026-10-07 21:50

You're right to question the $45–65. I read the marketer's report. The price is a judgment call from a few listings it found, and it isn't tied to your costs or to proof that anyone buys at that price.

**How the marketer got there:**
1. It collected prices of competing products it could find:
   - 3D-printed single-cat planters: $20–55 (examples: $24.93 on eBay, $27.99 and about $52 on Etsy).
   - Ceramic cat planters: $25–60.
   - Plain, unthemed 3-tier stacking planters: $15–40.
   - Custom pet-face planters: $119–199.
2. It reasoned that three cats in one piece should cost more than a single cat but far less than a custom piece.
3. That put it at $45–65, with $49.99–64.99 as the listing price.

**Why I wouldn't trust it yet:**
- **Asking prices, not sales.** These are what sellers ask. We have no sold counts, so we don't know what anyone actually pays.
- **It ignores your costs.** Nothing in the report counts filament, print time (a three-piece stack may take many hours), failed prints, packaging, shipping or Etsy fees. The price should start from those.
- **Weak comparisons.** The $15–40 stacking planters are plain garden tiers, and the $119–199 ones are custom portraits. Neither is a close match, so "between them" is a loose argument.
- **The most similar listings are cheaper.** Single printed cats mostly sit around $25–30. A $50+ price is a bet that three cats in one set justifies about double.

**How to firm it up:**
1. Work out your cost per stack from your print time and filament use. Do you have a rough print time and weight from the slicer? A common rule is to price at 2.5–3 times cost.
2. Rerun the Etsy and eBay checks with live browsing to get sold counts and reviews on the comparable cat planters.
3. List at a middle price, around $45, and adjust once you see how it sells.

I'd do the first two before the listing draft. If you'd rather go ahead now, the marketer can write the listing with the price left blank or marked provisional.

## You · 2026-10-07 22:01

Here is the STL for you to examine for the information. If need be I can open the 3mf and get information from the slicer

## Director · 2026-10-07 22:02

The tester's measurements are in. The main finding is that this file isn't a working planter yet.

**What the STL is:**
- **Size:** one solid body, 95 × 88 × 150 mm (about 15 cm tall), so it fits the P2S and A1.
- **Mesh:** it's watertight and prints as a valid solid. It's heavy, about 430,000 triangles, so slicing will be slow.
- **Planter problem:** it has no hollow for soil and no drainage hole. It's a solid stacked-cat figure that can't hold a plant, unlike the image on the listing, which shows a succulent in the top cat.
- **Check your files:** this may not be the same file as the one in the listing picture, or the planter hollow may be a separate piece. Do you have another file, or is this the only one?

**Print estimates (not slicer figures):**
- **Filament:** about 190–260 g of PLA, which at roughly $20/kg is about $4–5 of material.
- **Print time:** about 12–20 hours. That's the bigger cost.
- **Supports:** about 13% of the surface overhangs, so expect supports under the arms, ears and tail. Cleaning them off is extra labor, and they can mark the surface.
- **Not measured:** wall thickness. The ear tips and any whiskers may be too thin, so check the slicer preview.

**What it means for price:**
- Material is cheap, so print time and failed prints drive your cost. A 12–20 hour print ties up a printer for most of a day.
- Selling a decorative stacked cat figure is different from selling a planter, and it's priced differently. The $45–65 we discussed assumed a planter.
- To sell it as a planter, someone has to add a hollow cavity (walls of 2.5 mm or more) and a drainage hole. PETG, or a liner, is better for wet use, because PLA is porous and will seep water.

**Next steps:**
1. Confirm whether you have a planter version of the file or this is it.
2. If this is it, I can have the planner spec the cavity and drainage hole, then the modeler add them.
3. Send the real slicer grams and hours when you can, and I'll work out cost and a price properly.

Which do you want to do?

## You · 2026-10-07 22:13

This is a succulent plant holder.
Does a succulent planter need drainage hose? if so  the modeler can add them.
182.28 grams (160.24 g Model, 22.04 g support)
5h46m to print

## Director · 2026-10-07 22:16

The planner's spec is done. It couldn't check the model for an existing pocket, so the first step for the modeler is still to look for one.

**The plan:**
- **Planting well:** a pocket in the top cat's head, about 40 mm across at the top, tapering to 34 mm at the floor and about 25 mm deep. It has a flat floor and walls of at least 2.5 mm. It is wider at the top, so it adds no supports. The cat's outside shape doesn't change. These sizes are guesses until we know your plant.
- **Pocket check first:** the modeler will slice the top cat and look down into the head. If a pocket already exists, it won't cut a second one.
- **Drain hole:** a 4.5 mm channel from the floor would have to run roughly 110–130 mm down through the fused cats, or angle out the back. The planner recommends no hole as the standard and a drain version as an option. A drain tends to soak the table, or clog, and buyers usually keep the plant in a small nursery pot.
- **Printing:** upright, which matches your 5 h 46 min slice. PETG is better than PLA for wet soil, because PLA softens near 55 °C. Use 4 or more wall loops. The layer lines leak slowly, so it isn't waterproof unless sealed.
- **File location:** the spec is at `H:\ClaudeStuff\3d-print-team\dot_pipeline\specs_cat_planter.md`. The planner didn't overwrite `specs.md`, because that holds an unsaved Lip Ornament spec.

**Decisions I need from you:**
1. **Plant size:** how wide is the succulent or its nursery cup? A ruler photo is best, since it sets the well size.
2. **Drain:** no hole as the standard with an optional drain version, or only one?
3. **Material:** is PETG OK?
4. **Listing image:** is it the real printed product or a mockup?
5. **Sealing:** do you want the well sealed, or sold as "use a nursery pot inside"?
6. **Print settings:** is a 0.4 mm nozzle and 0.2 mm layers fine?

Answer what you can. Questions 1 and 2 decide whether the modeler can start.

## You · 2026-10-07 22:29

1. I don't have a size
2. research to see if succulents planters have holes
3. This is for indoor use, PLA is fine, but if it's strongly suggested, PETG will work
4. I have not printed the item yet
5. Well sealed
6. Yes

## Director · 2026-10-07 22:30

The research is done, and it answers your question about holes.

**Do succulent planters have holes?** Succulents prefer a hole, but small decorative animal planters often don't have one. Those are sold as cover pots for a plastic nursery pot that lifts out for watering. The comparison pot the researcher opened, a ceramic hedgehog, has no hole, and its reviews show no drainage complaints. The buyers who complained about a missing hole said so in reviews, and they were mostly people who hadn't expected a cover pot. The listing can head those off.

**Recommendation: no hole, with a sealed well.**
- A hole would leak onto furniture, and a printed saucer is awkward on this shape.
- A hole-and-saucer version could be an upsell later.
- Succulents in no-hole pots do fine if you use gritty cactus mix and water only when the soil is fully dry.
- The listing should say so plainly: "no drainage hole, use a nursery pot inside or water lightly."

**Material:** PLA is fine for a sealed indoor planter, since it won't see heat. PETG is optional.

**One conflict: well size.** The researcher suggested a well about 70 mm across, to hold a standard 2-inch (51 mm) nursery pot with room to spare. The planner's 40 mm guess was based on the cat's head. The whole stack is only 95 mm wide, so a head wide enough for a 70 mm well with 2.5 mm walls is unlikely. The modeler will measure the head and cut the largest well that keeps the walls at least 2.5 mm. If it comes out near 40 mm, it won't hold a standard nursery pot. It would suit one small succulent in a little soil, or a cup under about 1.5 inches. That changes the listing wording, so I'd settle it before writing the listing.

**Next step:** send the modeler off to check the head for an existing pocket and measure it, with the spec set to no hole and a sealed well. The modeler will report the actual size before cutting anything, and I'll bring it to you. Shall I go ahead?

## You · 2026-10-07 22:43

research and find out what size succulents are normal, are they in a nursery pot or just packed soil?

## Director · 2026-10-07 22:45

The researcher has the answer. The usual small succulent is sold in a **2-inch (51 mm) plastic pot, with soil in it**.

**What people buy**
- **2 in (51 mm):** this is the most common size, though that comes from retailer listings, not hard data. Home Depot sells Costa Farms 2-inch plants in 12- and 25-packs, and Etsy and Shop Succulents sell 2-inch plants too. The plant is only about 2 in (50 mm) tall and 40–70 mm across.
- **2.5 in (64 mm):** Trader Joe's sells them in small ceramic pots for about $3.
- **3.5–4 in (89–102 mm):** these are the bigger ones. They won't fit this cat.
- **Packaging:** store plants come in a plastic pot with soil. Mail-order ones come either potted or bare-root, meaning a cutting or rosette with no soil, wrapped in paper. Buyers repot by lifting the plant out with its root ball, setting it on fresh cactus mix, and topping up.
- **Soil depth:** succulent roots are shallow. About 25–40 mm of soil under the plant is enough, and too much soil holds water and causes rot. That figure is the researcher's estimate.

**What fits which well** (all estimates):
- **40 mm wide, 35 mm deep:** a cutting, an offset or a bare-root rosette. A 2-inch plant fits only after you trim its soil ball.
- **50 mm wide, 40 mm deep:** most bare-root rosettes. A 2-inch plant fits only if you trim its soil block.
- **55 mm wide, 40–45 mm deep:** a full 2-inch nursery plant with its soil, with a little clearance.

Our well may be around 40 mm, so don't write "fits a 2-inch succulent" unless the final well is 55 mm or wider. The safe wording for a 40 mm well is "holds one mini succulent or cutting, plant not included".

**What this changes:**
- The 55 mm well matters. It would make the planter fit the plant most people actually buy. Whether the head can hold 55 mm with walls of at least 2.5 mm is the first thing for the modeler to measure.
- The research didn't settle drainage. A sealed well with no hole is a rot risk if buyers over-water. We have two ways to deal with that: put a gravel layer at the bottom, or keep the plant in a small plastic liner. The listing should explain this.
- You haven't printed this yet, so a test print is worth doing. Buy a 2-inch plant and test-fit it. That settles the size questions.

Shall I send the modeler to measure the head, and tell it to cut the largest well, up to 55 mm, that keeps the walls at least 2.5 mm thick? It would report the size before cutting anything.

## You · 2026-10-08 21:12

Yes, please send the modeler to measure the head, and tell it to cut the largest well, up to 55 mm, that keeps the walls at least 2.5 mm thick.

## Director · 2026-10-08 21:17

The modeler cut nothing, because **your STL already has a planting well in the top cat's head**. That matches the listing photo, and the earlier check that called the model solid was wrong. The modeler left your file untouched and exported no new STL.

**The existing well (measured):**
- **Opening:** about 50 × 54 mm.
- **Depth:** 45 mm, holding about 130 ml of soil.
- **Shape:** it widens inside to roughly 65 × 70 mm, then narrows to a flat floor.
- **Walls:** the thinnest is 2.76 mm, on the front of the face. The typical wall is about 5 mm. Below the floor it's solid down to the base.
- **Sealed:** 7,213 test rays fired down into the well found no holes through the floor.
- **Printing:** the top 24 mm leans inward, but it stays under the 45° limit, so it should print without supports.

**What the listing can honestly say.** Don't claim it fits a 2-inch nursery pot:
- The opening is 50.4 mm front-to-back, and a standard 2-inch pot is about 51 mm across and 50 mm tall.
- The well is only 45 mm deep, so the pot would stick up about 5 mm even if it squeezed in.
- Instead: "Built-in planting well, about 50 × 54 mm opening and 45 mm deep. Holds one small succulent planted directly in soil, such as one from a 2-inch pot, or a cutting. No drainage hole, so water sparingly."

**Risks:**
- Because the well is wider inside than at the opening, an established root ball can't come out in one piece.
- Overwatering rots roots, and with no hole the water has nowhere to go. PLA also absorbs moisture slowly. PETG is safer if you sell it for regular use, though you chose PLA for indoor use.
- The thin front wall will print as solid wall lines with 4 walls, which helps it hold water.

**Side effect:** the modeler's Blender session had unsaved lip ornament work open. It saved a copy first, as `outputs\lip_ornament\lip_ornament_meshy_unsaved_snapshot_2026-10-08.blend`, and Blender now has the cat planter open. Open that snapshot if you want the lip ornament work back.

**Files:** the cat planter `.blend` and section pictures are in `H:\ClaudeStuff\3d-print-team\outputs\` (the `.blend` plus a `cat_planter_shots` folder).

Your STL is ready to print, with no changes needed. Next steps:
1. **Test print.** Print one, fit a real 2-inch succulent and check the well and walls.
2. **Listing.** Have the marketer draft the Etsy listing with the wording above.
3. **Price.** Settle it from real costs. At 182 g of filament (about $3.65) and 5 h 46 min of printing, the material is cheap, so decide how much your printer time is worth.

Which should I do first?
