# Independent review: watertight-jar-long.md

Reviewed 2026-12-01. Script reviewed: scratchpad `watertight-jar/watertight-jar-long.md`, not edited. Compared with `layerling-bin-with-lid/layerling-lids-long.md` (the flow model), and checked against plant-pot-drainage (Long and the leaks Short), which-filament-by-job, food-safe-filaments and tpu-plate-safety.

Overall: the flow copies the lid video well. The main risks are (1) the hook and the "which one stays dry" framing depend on test results that may not back them up, (2) the TPU-for-AMS hardness is played down compared with the TPU video, and (3) two safety lines are missing: pressure, and food contact for the gasket.

---

## 1. Flow vs the lid video

| Lid video beat | Jar script | Verdict |
|---|---|---|
| Hook on a pain (lid won't fit / falls off) ending on "one number" | Flip the jar, water creeps out along the thread, "one more part, and a little trick on the rim" | Match |
| Promise: build in Layerling, list of what's coming, plus the test | Two jars, screw-top + bayonet, TPU gasket, water test | Match |
| Short click-by-click steps with exact button names | Cylinder, Sides 128, Hollow, Lid > Screw on, Thread pitch, Turns, Normal, Top edge | Match |
| Transparent check, then Section view check | PUT IT ON (Transparent), THE LEAK PATH (Section view, front to back) | Match, and well used |
| Fit test / printer gap | YOUR PRINTER'S GAP, 10 s pointer to the lid video | Match, good compression |
| Re-hook "Still coming up, X and Y. But first, Z." | Same template @6:10 | Match |
| Print check (with a one-line gloss of what it flags) | PRINT CHECK, no gloss | Small drift |
| Printing tips (export, filament, adjust and reprint) | PRINTING, SEAT THE GASKET, TIPS | Match, but no Export click |
| "So, which lid?" cheat sheet | WHICH ONE | Match |
| Outro: recap, comment question, like/share/subscribe | Same | Match |

**Where it drifts:**

1. **The click-by-click run breaks after the re-hook.** In the lid video everything after the re-hook stays in Layerling until Print check, and the slicer advice comes after it. Here the re-hook leads into THE WALLS (slicer settings), then back to Layerling for NO FLIP-TOP and PRINT CHECK, then back to the slicer.
   **Fix:** move NO FLIP-TOP up to the end of SCREW ON or SCREW-TOP SQUEEZE, since the Flip-top box sits in the same Lid panel. Then use this order: RE-HOOK → PRINT CHECK → THE WALLS → PRINTING. The re-hook's "But first, the jar itself has to hold water" still works if you change it to: "Still coming up, the water test, and what happened without a gasket. But first, a quick check, and the settings that keep the walls from leaking."
2. **Print check has no gloss.** The lid video's line "It flags walls too thin for your nozzle, parts floating in the air, and overhangs" helped new viewers. Add one short sentence (see SHOULD FIX).
3. **No Export step.** The lid video said "Export the bin and the lid, and send them to your slicer." Add a short version at the top of PRINTING.
4. **The build section is longer on theory than the lid video** (LEAK PATH, HARD TPU, SEALING RIDGE, SQUEEZE). It's justified, because the leak path is the hook payoff, but it's where pace can sag. HARD TPU and SAME SQUEEZE EVERY TIME have filler you can swap out (see below).
5. The estimated timestamps are off in places: NO TPU? @3:45 and SCREW-TOP SQUEEZE @3:50 have about 45 words between them. They're placeholders, so just recompute them after voicing.

---

## 2. Framing: title, hook, and the test

- **The hook makes a claim that the [NO-GASKET] result has to support:** "Even with the cap on tight, water can find its way out, right along the thread." If the gasket-free jar stays dry, the hook isn't true.
- **Which jar gets the no-gasket test matters.** Without a gasket, the bayonet's ridge faces an empty 1.5 mm pocket, so it will almost certainly leak, and that proves little. The screw-top without a gasket is the fair test. Its PETG ridge presses straight onto the cap, and forum designers describe a narrow rib against the cap as a known way to seal a thread (Autodesk forum, below). It might hold. Run [NO-GASKET] on the **screw-top** and say so in the narration.
- **"See which one stays dry" (PROMISE) may get the answer "both."** Then the honest headline is gasket vs no gasket, and WHICH ONE is decided on feel and convenience. That's fine, but set it up so it isn't a let-down. Suggested promise line: "Then I fill them with water, flip them over, and leave them on a paper towel, to see if they stay dry, and what happens without the gasket."
- **Title 1 ("Screw-Top vs Twist-Lock") only works if the test separates them.** If both pass, lead with Title 2 ("Why Printed Jar Lids Leak (and the Fix)"). It matches the hook and the leak-path section better whatever the result.
- **Test length:** the plant pot Long says "Some leaks show up right away, and some take hours," and the leaks Short says "leave it over the sink for a few hours." [TEST-TIME] should be a few hours at least, ideally overnight, or the script contradicts the channel's own advice.
- **The plant pot video labelled its result "QUICK CHECK, NOT A LONG-TERM TEST."** Do the same for one jar test (a VISUAL card is enough, no extra words).

---

## 3. Omissions a knowledgeable viewer would expect

(Web check: hobby designs for watertight printed jars nearly all use a captured or grooved TPU face seal at about **90–95A**, and tune gasket thickness or compression. Forum experts point out that a thread always leaves a spiral leak path. Sources below.)

1. **TPU for AMS is 68D, far harder than the 90–95A usually used for printed gaskets.** The script calls it "fairly hard." Viewers who know TPU will expect either a softer gasket or a reason for this one. Swap in one clause and offer 95A as the fallback (see MUST FIX 2 and SHOULD FIX 4).
2. **The seam on the sealing ridge.** The ridge is about 4 layers tall, and the slicer's seam (the spot where each layer starts) can leave a small bump or gap on the exact sealing line. One sentence fixes it (see SHOULD FIX 5).
3. **Pressure.** A sealed printed jar isn't a pressure vessel. Fizzy drinks or anything fermenting can build up pressure. See Safety.
4. **Does the gasket clear the cap's thread?** The gasket is 69.8 across and "drops in flat," but a screw cap's thread sticks inward. If the thread crests are narrower than 69.8, the ring has to be forced past them. That fits with "caught on the thread" in SEAT THE GASKET. Check it in Section view before filming. If it's a squeeze, say "press it past the thread" rather than "drops in flat."
5. **The first-layer edge.** "Rounding the top edge... because that edge sits on the bed": a round on the bed edge is a small overhang in the first layers. A chamfer is the usual choice for an edge on the bed, because it also hides elephant's foot. If Layerling offers Chamfer for Top edge, use it. If not, keep the round and don't give a reason that invites the objection: "And I'm rounding the top edge by a millimeter, so the cap's edge is comfortable to grip."
6. **"Three millimeters... about what you'd find on a jar from the shop."** This isn't verified. Regular-mouth canning jars use the 70-450 finish, and I couldn't find a published pitch for it. Large glass-jar finishes are often coarser than 3 mm. Cut the claim (see SHOULD FIX 1).

No big additions are needed. Each item above is a swap of about the same length.

---

## 4. Safety

- **Pressure (missing):** add one line in TIPS: "Don't seal fizzy drinks or anything fermenting in it, because the gas can build up more pressure than a printed jar is made for."
- **Food contact (partly covered):** "if it's going to hold food, that's a different question" is fine, but the gasket also touches the contents. I found no food-contact statement for Bambu TPU for AMS. The food-safe video says that for TPU "it comes down to the exact product," and that PLA Pure is not for liquids. Replacement in SHOULD FIX 6.
- No temperatures appear in the script, so the Fahrenheit-first rule isn't triggered. If you add drying numbers, use the TPU video's "a hundred and fifty-eight Fahrenheit, that's seventy Celsius, for eight hours."

---

## 5. Consistency with earlier videos

| Topic | Earlier video | This script | Status |
|---|---|---|---|
| Leak paths | plant-pot Long: "Tiny gaps can stay between the lines, at the seam where each layer starts, or where the floor meets the wall." | "tiny gaps can stay between them, at the seam where each layer starts, or where the floor meets the wall." | Same idea. "between them" blurs the first of the three paths. Use the Long's wording (SHOULD FIX 2) |
| Fixes | leaks Short: "The biggest fix is more walls, because water then has to get through several lines instead of one or two. Add a few more bottom layers too." | Same sentence | Match |
| Layerling's watertight advice | plant-pot Long: "at least three wall lines and five bottom layers" | four walls, five bottom layers | Consistent (meets or beats it) |
| PETG saucer result | plant-pot Long: "A PETG saucer on standard settings held the water" | "PETG... held water there on standard settings" | Match |
| Test duration | plant-pot / leaks Short: "Some leaks... take hours", "over the sink for a few hours" | [TEST-TIME] blank | Must be hours (see Framing) |
| TPU for AMS hardness | tpu-plate-safety: "rated sixty-eight on the Shore D scale... a lot stiffer than anything else here" | "For a TPU, though, it's fairly hard." | Understated. Align (MUST FIX 2) |
| Bayonet | lid video: "It's quick, and it can't go on crooked and jam, the way a screw cap sometimes does." | "quicker to open and close, it can't go on crooked" | Match |
| Flip-top | lid video: "Lift it with a fingernail, and press it shut." | "a flap that closes by clicking shut, not a sealed gasket" | "clicking shut" isn't how the lid video described it, and "not a sealed gasket" is a not-X tell (SHOULD FIX 3) |
| Gap default | lid video: Normal 0.2, Printer play, "make the lid again to pick up your number" | Same | Match |
| Food | food-safe: TPU "comes down to the exact product"; PLA Pure "not to use them to hold liquids"; seal with food-safe epoxy for liquids | "that's a different question, and I covered it in my food safe video" | Consistent but thin. Mention the gasket (SHOULD FIX 6) |
| Dry filament | leaks Short: "a damp spool can print bubbly lines" | "damp filament can leave tiny bubbles and gaps in the lines" | Match |
| TPU plate | tpu-plate-safety: thin glue swipe on textured PEI, cool plate, peel low and slow | Not mentioned | OPTIONAL. The gaskets are tiny, so it's fine to skip |

---

## 6. Spoken English and AI tells

- Not-X contrasts: NO FLIP-TOP "...not a sealed gasket." Fix it.
- Filler and dramatic lines: "That's great when you get it right." (SAME SQUEEZE). "That gap is the problem." is fine, since it's short and functional.
- Forced three: the OUTRO opener "A thread to hold the cap, a gasket to seal it, and a thin ridge so..." copies the lid video's three-part recap, so it's acceptable. WHICH ONE: "quicker to open and close, it can't go on crooked, and it squeezes..." is a three-part list in a 33-word sentence. Split it.
- Sentences over about 25 words:
  - BAYONET: "I'm setting the rim depth to ten millimeters, for a longer collar that keeps the cap straight, and the lid thickness to three, for a reason you'll see in a moment." (31)
  - THE WALLS: "A printer builds a part from flattened lines of filament, and tiny gaps can stay between them, at the seam..." (31)
  - WHICH ONE: "A twist-lock is quicker... right thickness." (33)
  - GASKET POCKET: "That cuts a pocket..." (27, borderline)
  - YOUR PRINTER'S GAP: "If threads usually come out tight or sloppy..." (26, borderline)
- "filament" rule: no "plastic" in the narration. OK.
- Outro has like, share AND subscribe. OK.
- No em dashes in the narration. OK.

---

## 7. Prioritized fixes with replacement lines

### MUST FIX

1. **Hook depends on the result.** Run [NO-GASKET] on the screw-top. If it leaked, keep the hook. If it stayed dry, replace the HOOK's second sentence with:
   "Even with the cap on tight, there's a gap running round the thread, and over a few hours, water can follow it."
   Either way, change PROMISE's last sentence to:
   "Then I fill them with water, flip them over, and leave them on a paper towel, to see if they stay dry, and what happens without the gasket."
2. **TPU hardness, to match the TPU video.** HARD TPU, replace "For a TPU, though, it's fairly hard." with:
   "It's rated sixty-eight on the Shore D scale, which is much harder than the ninety-five A most people use for gaskets."
   (Keep "fairly hard" out of the OUTRO too: "...and a thin ridge so a hard TPU can still seal.")
3. **[TEST-TIME] must be a few hours or more** (overnight is best), to match the plant pot Long and the leaks Short. Add a VISUAL card: "QUICK CHECK, NOT A LONG-TERM TEST."
4. **Pressure safety.** Add to TIPS, in place of "They're tiny, and if the first one doesn't seal, the next one is ready to swap in.":
   "Don't seal fizzy drinks or anything fermenting in it, because the gas can build up more pressure than a printed jar is made for."
   (Keep the spare-gasket idea short: "Print a couple of spare gaskets while you're at it, one at one and a half millimeters and one a bit thicker.")

### SHOULD FIX

1. SCREW ON, replace "Three millimeters is the default, about what you'd find on a jar from the shop." with:
   "Three millimeters is the default, and it's a good size for printing."
2. THE WALLS, replace the 31-word sentence with:
   "A printer builds a part from flattened lines of filament. Tiny gaps can stay between the lines, at the seam where each layer starts, or where the floor meets the wall."
3. NO FLIP-TOP, replace the second sentence with:
   "Layerling can add a flip-top to a screw cap, but that's a second opening, and its flap just presses shut. There's no gasket on it."
4. NO TPU?, replace "If you can't print TPU, you can still use the same jar." with:
   "If you can't print TPU for AMS, a softer ninety-five A, fed from the outside spool holder, should seal with less squeeze. No TPU at all? You can still use the same jar."
   To pay for the extra words, cut "That's great when you get it right." from SAME SQUEEZE EVERY TIME.
5. PRINTING, add after the dry filament sentence:
   "Check the top of the sealing ridge too. If the seam leaves a little bump there, trim it flat."
   And open PRINTING with: "Export the jars, caps and gaskets, and send them to your slicer."
6. TIPS, replace the food sentence with:
   "And if it's going to hold food or drink, the gasket touches it too, so check both filaments. My food safe video covers that."
7. PRINT CHECK, after "run Print check.", add the lid video's gloss:
   "It looks for thin walls, floating parts, and overhangs."
8. Reorder per section 1: NO FLIP-TOP moves up to the Lid panel steps; then RE-HOOK → PRINT CHECK → THE WALLS → PRINTING. New re-hook:
   "Still coming up, the water test, and what happened without a gasket. But first, a quick check, and the settings that keep the walls from leaking."
9. WHICH ONE, split the long sentence:
   "A twist-lock is quicker to open and close, and it can't go on crooked. It also squeezes the gasket the same way every time, as long as the gasket is the right thickness."
10. BAYONET, split the long sentence:
    "I'm setting the rim depth to ten millimeters, for a longer collar that keeps the cap straight. And the lid thickness goes to three, for a reason you'll see in a moment."
11. Check in Section view that the 69.8 gasket clears the screw cap's thread crests. If it doesn't, THE GASKET says "press it in past the thread" rather than "drops in flat."

### OPTIONAL

- TOP EDGE: use Chamfer if Layerling has it, or reword the reason ("so the edge is comfortable to grip") so it doesn't invite the "round on the bed = overhang" comment.
- Lead with title 2 if both jars pass the test.
- A glue-stick swipe for the TPU gaskets, matching tpu-plate-safety (a VISUAL card only, no narration).
- Recompute the @ timestamps after voicing (NO TPU? / SCREW-TOP SQUEEZE overlap).
- Word budget: the swaps above roughly cancel out (+~45 / −~35 words). Once the blanks are filled, check the voiceover runs at least 8:10.

---

Sources:
- [Autodesk forum: water tight threads](https://forums.autodesk.com/t5/fusion-design-validate-document/water-tight-threads-not-working-correctly/m-p/11662111)
- [Printables: sealable screwable container](https://printables.com/model/1233019-container-sealable-screwable-scaleable-strong-3-ve)
- [Printables: jar lid](https://www.printables.com/model/914868-jar-lid)
- [Bambu TPU for AMS (68D)](https://bambulab.com/fr/filament/tpu-for-ams)
- [Bambu TPU for AMS datasheet](https://cdn.shopify.com/s/files/1/1339/4265/files/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf)
- [Paramount Global: jar neck thread finish](https://www.paramountglobal.com/knowledge/jar-neck-thread-finish/)
