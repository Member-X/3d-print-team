# Independent review: plant-pot-drainage.md (DRAFT 2026-11-19)

Reviewer did not edit the script. Word count checked: 1,935 narration words, 0 em dashes, 7 sentences over 25 words (all 26 to 29, listed in section 4). Word-count changes below are noted so the Long stays at or above 8:10 (about 1,790 words at 219 wpm). The suggested fixes add a net of roughly +60 words, so there is room to spare.

---

## 1. Omissions a knowledgeable viewer would expect

**a. The self-watering insert as described won't wick (factual, product behaviour).**
Script: "Water climbs up from the tank into the soil by capillary action, the same way a paper towel soaks up a spill."
I checked Layerling's `apps/web/src/lib/vase/vase-parts.mjs`. With self-watering on, the insert's floor sits `reservoirHeight` above the tank floor on columns. It has one centre hole (r = 5 mm, so 10 mm across) and no wicking cup or leg. Soil on a perforated floor above an air gap only gets water when the water level reaches that floor. Self-watering pots need either soil in contact with the water or a wick (cotton, nylon or acrylic cord) to make the bridge. Viewers who print this and expect wicking will get a dry plant. This is a MUST FIX.

**b. Soil washing out through 6 mm holes.**
Gardeners will ask about this straight away. Six millimetre holes will let some fine mix wash into the saucer for the first few waterings. The usual fix costs nothing: a square of mesh, a coffee filter or a scrap of paper towel over the holes. It's one sentence, and it fits in DRAINAGE DONE RIGHT.

**c. Translucent PETG lets light into the soil.**
The test pot is translucent. Light reaching moist potting mix can grow green algae on the inside wall. It's mostly harmless but looks bad, and it's the main complaint about clear pots. The common fix is an opaque filament or an outer cover pot (cachepot). Clear pots are a deliberate choice for orchids, so this isn't a "don't". It's a heads-up, and a translucent pot on camera will draw the comment. ([ourhouseplants](https://ourhouseplants.com/questions/can-you-use-clear-pots-for-plants), [biologyinsights](https://biologyinsights.com/are-clear-pots-bad-for-plants/), [Jane Perrone](https://www.janeperrone.com/on-the-ledge/transparent-plant-pots))

**d. A 2.5 mm lift is shallow.**
Script: "...two and a half millimeters above the saucer's floor, so the bottom of the pot isn't sitting in the water that drains out."
As soon as the saucer holds more than 2.5 mm of water, the pot floor is in it, and the phone clip shows a decent amount of water. The tip-out advice is already in the script. Tie the two together so the rests aren't oversold.

**e. Test duration.**
The script says leaks are "often slow, a damp spot after an hour or a drip after a day". Then the test is a pour lasting a few minutes. The script hedges this in THE REAL TEST, which is good, but the payoff then answers "no" flatly (see section 2). Best option: before voicing, leave the saucer full on a fresh paper towel overnight and film the towel in the morning. That would turn the answer into a real result and gives a strong extra shot. If that isn't possible, qualify the payoff.

**f. Vase-mode claim needs a check.**
Script: "...and it has no proper floor for drain holes."
Spiral vase mode still prints a few solid bottom layers, so "no proper floor" is arguable. What's really true is that the floor is thin and only one wall goes up from it. Softer wording is safer (see SHOULD FIX).

**g. Hidden saucer: "mine worked at fifteen".**
The header has no evidence that a hidden-saucer version was printed. If "worked" means Layerling accepted it, say so. Otherwise a viewer will think it was printed and tested.

Not needed, and kept out on purpose: PETG/PLA water absorption numbers (PETG takes up very little; nothing in this video depends on it). The freeze point is already covered and linked.

## 2. Framing

- **Title "A Printed Plant Pot That Doesn't Leak".** The pot is designed to leak. The saucer is the part that doesn't. The title also claims more than one pour test can show. Better choices:
  - "Does a 3D Printed Saucer Hold Water? (Pot, Drain Holes, Real Test)", which is already alternate #3 and matches the setup question and the thumbnail "DOES IT LEAK?"
  - "3D Printed Plant Pot With Drain Holes, Plus a Saucer That Holds Water"
  The H1 / working title should change to match.
- **Is the open question answered?** Yes. The PAYOFF answers it directly. But "In my test, no" leaves out *how long* the test was, so it overclaims a little from one short pour. Fix in MUST FIX #2.
- **Hook.** It's honest ("Watch where the water goes"). No overclaim.
- **Chapter list.** The estimates run to 9:25+ for 8:34 of narration. Recompute after the voiceover; this is a reminder, not a script issue.

## 3. Safety

- No real hazards. Two small ones are worth a line if space allows:
  - Epoxy: if a viewer seals a saucer for herbs they'll eat, the food-safe video's "fully cured" point applies. The script already links that video. Optional: add "and if you do use epoxy, my food-safe video covers curing."
  - Overwatering furniture is handled by "test it over the sink". Good.
- ASA fumes and ventilation aren't mentioned, but ASA is only recommended in passing and the filament video covers it. Fine.
- No temperatures are spoken, so there's nothing to check for F/C order (section 5).

## 4. Spoken English and AI tells

Overall the script is clean: no em dashes, no "Here's the thing", no "not X, it's Y" lines. Flagged lines:

| Line | Issue | Rewrite |
|---|---|---|
| "The next setting is the clever one." | Staged opener, oversells a slider | "The next setting is Slope to the hole." (then go straight to "It tilts the inside of the floor...") |
| "There isn't one magic number, so more holes just give the water more ways out." | The "so" doesn't follow; cliché | "There's no exact number. More holes just give the water more ways out." |
| "Here's something to watch for." | Staged opener | "One setting to watch for is Must hold water." |
| "You pick one." | One-line dramatic closer | Merge: "One thing Layerling won't let you do is combine the self-watering insert with the hidden saucer, so you'll have to pick one." |
| "Water finds them." | Short dramatic line | Fine spoken; optional: "Water will find them." |
| "We'll find out." | Closer | Fine as a tease; keep. |
| "It caught a mistake of mine that could've wasted a four-hour print." | OK | Keep. |
| SETUP: "At the end I'll answer the question I had going in. Does a printed saucer need sealing to hold water?" | Question set up, then answered at the end (this is the channel format) | Keep. |

Long sentences (26 to 29 words). They read fine aloud, but splitting these two helps the narrator:
- "I set Drain holes to five and the Hole diameter to six millimeters, so the holes are big enough that a bit of soil won't block them straight away." becomes "I set Drain holes to five and the Hole diameter to six millimeters. That's big enough that a bit of soil won't block them straight away."
- "I used the slicer's standard zero point two millimeter profile, which means two walls and fifteen percent infill, with no supports, and not in vase mode." becomes "I used the slicer's standard point two millimeter profile. That's two walls and fifteen percent infill, with no supports, and not in vase mode." (Also see consistency: the channel says "point two", not "zero point two".)

The others (root ball, rests, spout, PLA in sun, basket) are fine.

Small factual softening: "most of those pockets should drain and fill back up with air" overstates it, because potting mix holds water in its small pores. Use "the bigger pockets should drain and fill back up with air."

## 5. Temperatures

No temperatures in the narration. Nothing to flag.

## 6. Outro

"give it a like and share it with someone... And subscribe". All three are there. Pass.

## 7. Consistency with past videos

Grepped all video-scripts/*/*.md for planter, pot, water, watertight, leak, vase mode, walls, PETG, ASA, PLA, freeze, saucer, drain, epoxy, food.

| Topic | Earlier video | This script | Verdict |
|---|---|---|---|
| Outdoors | which-filament-by-job: "ASA is the pick here... PETG can work for shaded or covered spots... PLA outdoors in a sunny place is the one to avoid, because the heat can soften it, and long sun exposure can wear it down over time." | "PETG is a good pick... ASA... PLA outdoors in the sun is the one to avoid, because the heat can soften it, and long sun exposure can wear it down over time." | Consistent (nearly word for word). Good. |
| Freezing | which-filament-by-job: "Water can also soak into layer lines and hollow parts. If it freezes, it expands, and that may crack the part. So planters and anything that holds water need extra thought, like thicker walls, a sealed finish, or a drain hole." | "remember that water in the soil, or soaked into the print, can freeze and expand." | Consistent, but it stops before the advice. It sounds like an unfinished warning. Add the consequence and the fix (SHOULD FIX). |
| Default walls/infill | walls-vs-infill: "Most slicers start you at two walls and fifteen to twenty percent infill." | "standard ... profile, which means two walls and fifteen percent infill" | Consistent. |
| Better layer bonding | walls-vs-infill: "Printing a little hotter, with less cooling fan, also helps the layers fuse better. So does dry filament." | "A little more temperature or flow helps the lines melt together." | Consistent. Optional: add "and dry filament" to match, since wet PETG makes porous walls. |
| More walls | walls-vs-infill: Wall loops in Bambu/Orca, Perimeters in Prusa, Wall Line Count in Cura | "three wall lines or more" | Consistent. Optional pointer: "my walls video shows where that setting lives in each slicer." |
| Vase mode / 0.8 | nozzle-sizes: "In vase mode, a point eight lays a single wall about twice as thick as a point four, so the vase comes out a lot sturdier." | "Solid is for your slicer's vase mode... only one line of filament for water to get through" | No contradiction, but there's a missed link. One sentence can point to the nozzle video for viewers who prefer vase mode. |
| PETG and water | 7-filaments-one-printer: "doesn't mind water... Reach for it when you need brackets, planters, containers" | "It handles water well, and it's tougher than PLA" | Consistent. |
| Sealing / epoxy | food-safe-filaments: "you can seal it. Some epoxy coatings are made to be food safe once they're fully cured." | "you can coat the inside with a sealant like epoxy" | Consistent. The herbs line already links food-safe. |
| Number style | nozzle-sizes, walls-vs-infill say "point two" | "zero point two millimeter profile" | Small inconsistency. Use "point two". |
| Layerling description | print-in-place-hinges, layerling-lids: "a free CAD program that runs in your browser" | same | Consistent. |

No line contradicts an earlier video.

---

## MUST FIX

1. **Self-watering wicking (BONUS).** Replace
   "Water climbs up from the tank into the soil by capillary action, the same way a paper towel soaks up a spill. The soil stays moist without being soaked."
   with
   "To get the water up into the soil, thread a cotton or nylon cord through the hole in the middle of the basket, so one end sits in the tank. Water climbs the cord by capillary action, the same way a paper towel soaks up a spill, and the soil stays moist without being soaked." (+20 words)
   Add a cord to the VISUAL cutaway. Optional: ask the Layerling side whether the insert should get a wicking cup.

2. **Payoff overclaim.** Replace
   "So, does a printed saucer need sealing to hold water? In my test, no. A PETG saucer on standard settings held water, and the towel underneath stayed dry."
   with
   "So, does a printed saucer need sealing to hold water? In my quick test, no. A PETG saucer on standard settings held water for the few minutes it sat there, and the towel underneath stayed dry."
   (If you film an overnight sit, use: "I left it full overnight, and the towel underneath was still dry in the morning.")

3. **Title / H1.** Change "A Printed Plant Pot That Doesn't Leak (Layerling)" to "Does a 3D Printed Saucer Hold Water? (Pot, Drain Holes, Real Test)". Drop alternate #1 or reword it to "3D Printed Plant Pot With Drain Holes, Plus a Saucer That Holds Water".

## SHOULD FIX

4. **Soil loss through the holes (DRAINAGE).** After "...won't block them straight away." add:
   "Holes that size can let a little soil wash out at first, so lay a square of mesh or a coffee filter over them before you fill the pot." (+27 words)

5. **Translucent filament (WHICH FILAMENT).** After the ASA/PLA sentence add:
   "One more thing about my translucent pot. Light gets through to the soil, and that can grow green algae on the inside wall. It's mostly harmless, but if you don't like the look, use a solid color or slip the pot inside a cover pot." (+45 words)

6. **Freeze line completes the thought, matching which-filament-by-job.** Replace
   "And if your pot stays outside through the winter, remember that water in the soil, or soaked into the print, can freeze and expand."
   with
   "And if your pot stays outside through the winter, water in the soil, or soaked into the print, can freeze, expand and crack it. Thicker walls help, and so do those drain holes." (+8 words)

7. **Rests are shallow (SAUCER).** Replace
   "...so the bottom of the pot isn't sitting in the water that drains out."
   with
   "...so the pot isn't sitting in the last bit of water that drains out."
   The tip-out line already covers the rest.

8. **Vase-mode floor (BUILD).** Replace
   "That's quick, but there's only one line of filament for water to get through, and it has no proper floor for drain holes."
   with
   "That's quick, but there's only one line of filament for water to get through, and the floor is just a few thin layers." (If you'd rather keep vase-mode fans on board, add: "My nozzle video shows how a bigger nozzle makes that one wall thicker.")

9. **Hidden saucer claim (BONUS).** Replace "Layerling says five and a half millimeters at least, and mine worked at fifteen." with "Layerling says five and a half millimeters at least, and I gave mine fifteen." (Unless a hidden-saucer version really was printed and tested.)

10. **AI-tell lines.**
    - "The next setting is the clever one. Slope to the hole tilts..." becomes "The next setting is Slope to the hole. It tilts..."
    - "There isn't one magic number, so more holes just give the water more ways out." becomes "There's no exact number. More holes just give the water more ways out."
    - "Here's something to watch for. Layerling has a setting called Must hold water, and if you turn it on, it warns you..." becomes "One setting to watch for is Must hold water. If you turn it on, Layerling warns you..."
    - "...combine the self-watering insert with the hidden saucer. You pick one." becomes "...combine the self-watering insert with the hidden saucer, so you'll have to pick one."

11. **Number style.** "the slicer's standard zero point two millimeter profile, which means two walls..." becomes "the slicer's standard point two millimeter profile. That's two walls..."

## OPTIONAL

12. "most of those pockets should drain and fill back up with air" becomes "the bigger pockets should drain and fill back up with air."
13. Split: "I set Drain holes to five and the Hole diameter to six millimeters. That's big enough that a bit of soil won't block them straight away."
14. Leak fixes, matching walls-vs-infill: "A little more temperature or flow helps the lines melt together." becomes "A little more temperature or flow helps the lines melt together, and so does dry filament."
15. Pointer in THE REAL TEST: after "...a little more flow or temperature." add "My walls video shows where the wall setting lives in each slicer."
16. Epoxy pointer in PAYOFF: "...before you reach for the epoxy. If you do, my food-safe video covers letting it cure properly."
17. Before voicing, film an overnight sit test (saucer full on a fresh paper towel). This gives the strongest possible answer to the setup question and one more real-footage beat.
18. Recompute the CHAPTER LIST after voicing (the current estimates run past the 8:34 narration length).

Net word change if MUST + SHOULD are applied: roughly +100 words, about 9:00. Still above 8:10.

Sources: [ourhouseplants: clear pots](https://ourhouseplants.com/questions/can-you-use-clear-pots-for-plants), [Biology Insights: are clear pots bad](https://biologyinsights.com/are-clear-pots-bad-for-plants/), [Jane Perrone: clear pots pros and cons](https://www.janeperrone.com/on-the-ledge/transparent-plant-pots), [self-watering wick guide](https://lifetips.alibaba.com/plant-care/self-watering-planter-wick), [Mother Earth News: wick watering](https://www.motherearthnews.com/organic-gardening/gardening-techniques/wick-watering-zm0z22aszawar/). Layerling code: C:/Users/steve/layerling/apps/web/src/lib/vase/vase-parts.mjs (insert section, about lines 294 to 425).
