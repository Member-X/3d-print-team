# Independent review v2: 0.4 vs 0.8 (two-stand rewrite)
Reviewed 2026-11-30. Scripts: nozzle-04-vs-08-long.md, short/nozzle-time-short.md, short2-filament/nozzle-filament-short.md, short3-detail/nozzle-detail-short.md. No script files edited.

## Length check (Long)
Narration without blanks: **1,686 words**. At 220 wpm that is 7:40, at 213 wpm 7:55. To reach 8:10 you need 1,797 words (220) or 1,739 (213). The blanks will add roughly 60 to 80 words, which only gets to about 8:00 at Ryan's 220 wpm. **Add about 50 to 60 words.** The MUST/SHOULD fixes below add about 90, so applying them solves this. Nothing below cuts words overall.

---

## MUST FIX

**1. Hook says only the nozzle changed, but the hot end type changed too (standard 0.4 vs High Flow 0.8).** A knowledgeable viewer will notice this first, because Bambu sells a 0.4 High Flow as well. The Visual labels it, but the narration claims a clean test.
- Now: "Same printer, same filament. Only the nozzle and its slicer profile changed."
- Replace: "Same printer, same filament. I swapped the standard 0.4 hot end for a 0.8 High Flow one, and used Bambu's profile for each."

**2. The hook states slicer estimates as savings.** The wave was never printed with the 0.8, so "saved about an hour" is a prediction.
- Now: "On the first stand, the big nozzle saved about an hour. On the second, it saved two and a half hours."
- Replace: "On the first stand, the slicer said the big nozzle would save about an hour. On the second, two and a half hours."

**3. "It feels sturdier in the hand" is written as a finished fact, but the 0.8 truss hasn't been printed yet.** Make it a blank. The attribution is also wrong: the strength tests in the Nozzle Sizes video were CNC Kitchen's, not the channel's (nozzle-sizes.md: "When CNC Kitchen tested this, the big-nozzle parts took a lot more force to break").
- Now: "And it feels sturdier in the hand. That isn't because the layers stick together better. In my nozzle sizes video, the tests showed big nozzle parts were stronger because there was more filament in the walls, and this one has about sixteen extra grams."
- Replace: "[FEEL: only if true, e.g. "And it feels sturdier in the hand."] In my nozzle sizes video, I covered CNC Kitchen's tests. Big nozzle parts were stronger, but the layers didn't stick together any better. There was just more filament in the walls, and this stand has about sixteen grams more."

**4. Short 2 closes with "How long it really took… is in the full video on the channel", but the header says it can post any time.** Before the Long is live (Wed Dec 2, 8 AM), that line points viewers to a video that isn't up yet. Either schedule Short 2 for after the Long goes up (simplest), or change the close to: "The full video, with both stands and the detail test, is on the channel. Like, share and subscribe for more." Its narration also says "saves two and a half hours" and "two and a half hours back" as if those were measured. See SHOULD 9.

---

## SHOULD FIX

**5. The theory section and the result pull against each other, and the past video said fast printers save less.** In the Long, the theory section says "the head has to slow down to stay under that limit". Then the truss result comes in at 3.6x, close to the full 4x. Nozzle Sizes said: "On older or slower printers the savings can come close to half. On fast printers they're smaller," and its own 0.6 test on this printer saved "only… about a fifth". A returning viewer will see 70% saved here and wonder which video is right. Bridge it in WHAT THE SLICER SAID, after "That's close to the four times the line size suggests":
- Add: "In my nozzle sizes video, a 0.6 only saved about a fifth on a big print. That was a standard hot end. This 0.8 is High Flow, and on the truss it mostly kept up."

**6. "With a standard 0.8, expect to save a bit less time than I did" understates the gap.** Bambu claims up to 62.5% more volumetric flow (40 mm³/s for the 0.8 HF) and up to 30% shorter prints compared with the standard version. The price difference is also missing, and viewers will want it: about $52 for the P2S 0.8 HF against about $21 for the standard 0.8 (Bambu US store).
- Replace: "With a standard 0.8, expect to save noticeably less time than I did. It's also cheaper. On Bambu's store, the High Flow 0.8 for this printer is about fifty dollars, and the standard one about twenty."

**7. "standard" means two things.** In WHY A BIGGER NOZZLE IS FASTER, "The standard 0.8 profile lays a line…" uses "standard" for the profile name. Two sentences later, "a standard 0.8" means the non-High-Flow hot end.
- Replace: "Bambu's 0.8 profile lays a line about twice as wide, with layers twice as thick."

**8. The wave explanation leaves out its own set-up.** The wave chapter tells viewers that the ribs mean "the nozzle keeps lifting, moving and starting again", and the why-chapter never uses it. Those moves take the same time with either nozzle, which is the second half of why the wave barely sped up. In WHY THE TWO STANDS ARE SO DIFFERENT, after "A bigger nozzle can't hurry that":
- Add: "And all those lifts and moves between ribs take just as long with a 0.8."
- Also: check the wave's 0.4 slice in Layer time view before recording. The cooling-slowdown claim only holds if the rib layers really come in under the PLA profile's 4-second target (the earlier OpenAI fact-check flagged this). If they don't, drop "Bambu Studio slows down…" and keep only the travel line.

**9. Shorts treat slicer savings as real.**
- Short 2 hook, now: "My 0.8 nozzle saves two and a half hours on this phone stand. The slicer says it also uses about a third more filament for the exact same part."
  Replace: "The slicer says my 0.8 nozzle saves two and a half hours on this phone stand. It also says it uses about a third more filament for the exact same part."
- Short 2, now: "For two and a half hours back, that's a good deal."
  Replace: "For about two and a half hours back, that's a good deal."
- Short 1 asks "Does a 0.8 nozzle really cut your print time in half?" and never gives a direct answer. After "That's two and a half hours saved," add: "So on one stand, a bit under half. On the other, about two thirds."

**10. The Long's "overstatement" lines.**
- Now: "A big nozzle saves the least on exactly the parts it prints worst." This is a neat closing line built from two parts, and it overreaches. The wave still saved 45%.
  Replace: "On parts like that, a big nozzle also saves the least time, so you lose detail and don't get much back."
- Now: "That's close to the four times the line size suggests." Keep it, but tie it to the estimate: "That's close to the four times the line size suggests, at least on the estimate." [ONE LINE] in the real-times chapter can then confirm it or not.
- Now: "That's where it can come close to the full speed-up." Fine once #5 and #6 are in.

**11. Wave defects the viewer never sees.** The user's rule allows no close-ups of the wave print, so "My 0.4 print strung between the ribs, even after I dried the filament, and the tall thin ribs moved as the nozzle went past" describes things that aren't on screen. Either show them on the P2S camera, timelapse or a wide shot (the ribs moving as the head passes counts as a wide shot), or soften the line:
- Replace: "My 0.4 print of it had stringing between the ribs, even after I dried the filament, and on the printer's camera you can see the tall ribs move as the nozzle goes past." (Only if that clip exists.) Otherwise: "My 0.4 print didn't come out clean, even after I dried the filament."
- Also make sure the recorder captures the "first version" with the plug gap 14 mm above the desk. The narration describes it, and the Visual calls for it.

**12. Safety.** The P2S manual says to disconnect power for maintenance, and the earlier fact-check suggested "unplug". Now: "…and switch the printer off before you touch it."
- Replace: "Unload the filament, let the hot end cool right down, then switch the printer off and unplug it before you touch it."

**13. AI tells: not-X-but-Y.**
- "That's a design lesson, not a nozzle lesson, and it's why I made a second stand." → "That's down to the design, so I made a second stand with no thin ribs at all."
- "That's a warning, not a guarantee of failure, but it shows you where to look." → "A flag doesn't mean the print will fail. It just shows you where to look."
- "Same nozzle swap, very different result, and the reason why is the most useful thing in this video." This is a mild hype line. → "Same swap, very different result, and the reason is worth knowing before you buy one."

**14. Sentences over about 25 words. Split these:**
- "By the end you'll know what the slicer predicted for both, how long the second stand really took, what the bigger nozzle cost in filament, and which details it couldn't keep up with." (33) → "By the end you'll know what the slicer predicted for both, and how long the second stand really took. You'll see what the bigger nozzle cost in filament, and which details it couldn't keep up with."
- "Then I cut twenty five thin slots into the top of it, using Pattern, so the top two thirds turns into a comb of ribs, each about one point four millimeters thick." (32) → "Then I cut twenty five thin slots into the top with Pattern. That turns the top two thirds into a comb of ribs, each about one point four millimeters thick."
- "On the wave stand, set to 0.8, almost the whole comb lights up, about fifteen thousand square millimeters, because every rib is thinner than two lines of a 0.8." (29) → "On the wave stand, set to 0.8, almost the whole comb lights up, about fifteen thousand square millimeters. Every rib is thinner than two lines of a 0.8."
- "In money it's small on one print, eighty one cents against a dollar eight at my filament price, but on parts with lots of walls, a 0.8 gets through spools faster." (31) → "In money it's small. At my filament price, it's eighty one cents against a dollar eight. But on parts with lots of walls, a 0.8 gets through spools faster."

---

## OPTIONAL

15. **An omission viewers may raise: "why not just use 0.28 layers on the 0.4?"** One line in WHEN TO USE EACH, which ties into Which Layer Height: "And if you don't want to buy anything, try thicker layers on your 0.4 first. My layer height video shows how much that saves."
16. **Truss filament:** the +32% is the slicer's figure. If the scale is handy after printing, one weighed number would back it up.
17. **Short 3 hook** is 39 words before any tension. Consider leading with the question: "Can a 0.8 nozzle keep the detail? I built a test into this phone stand to find out." Then the grooves and lettering line.
18. **Long outro:** "So the same nozzle swap saved one hour on one stand and two and a half on the other." → "So the same nozzle swap was worth an hour on one stand and two and a half on the other." This hedges a little without saying "estimate" again. Or update it to the real truss saving once [REAL-T08] is known.

---

## Checks that passed
- **Title and promise:** "How Much Time Do You Actually Save?" works, because the truss gets real times and the wave 0.4 real time is reported as within a minute of its estimate. Fixes #1, #2 and #9 keep the estimate vs measured line clear.
- **Numbers:** wave 2:13 / 1:13 (45% saved, "a bit under half" is OK). Truss 3:37 / 1:06, 2h31m saved, 210 / 58.8 min = 3.6x printing. +16.32 g (+32%), +18.07 g wave. 0.42×0.2 vs 0.82×0.4 = 3.9x. 125 mm / 0.2 = about 625 layers ("more than six hundred" OK). All consistent across the Long and Shorts.
- **Hardened steel:** both P2S 0.8 hot ends (standard FAH062, High Flow FAH065) are hardened steel. The line is correct and matches Nozzle Sizes ("The P2S already comes with hardened steel").
- **Temperatures:** none in any script. Uses "filament", not "plastic", throughout. Writes "hot end".
- **Outros:** the Long and all three Shorts ask for like, share AND subscribe. All Shorts close on "full video on the channel" (but see #4 on timing).
- **Em dashes / "Here's the thing":** none.
- **Consistency with past videos:**
  - Wall maths matches Nozzle Sizes ("two walls with a point four… about point nine").
  - Max volumetric speed matches Which Layer Height.
  - The cooling slowdown matches Which Layer Height and Adaptive Layer Height.
  - "If you only buy one extra, make it a 0.6" matches Nozzle Sizes.
  - "0.8 for planters, bins" matches Nozzle Sizes ("planters, storage boxes and vases").
  - Layer height 0.4 on a 0.8 is within the "three quarters of the nozzle" rule from Nozzle Sizes and Which Layer Height.
  - The only tension is the fast-printer saving (#5) and the CNC Kitchen attribution (#3).
- **Shorts vs Long:** no contradictions in numbers. Short 1 and Short 3 post after the Long, which is correct.

Sources: [Bambu High Flow Hotend H2/P2S](https://us.store.bambulab.com/products/bambu-high-flow-hotend-h2-p2s), [Bambu hotend bulk-sale prices](https://us.store.bambulab.com/pages/promotions/Hotends-Bulk-Sale), [MatterHackers P2S 0.8 High Flow](https://www.matterhackers.com/store/l/bambu-lab-hardened-steel-nozzle-for-h2p2s-series/sk/M37Y3Y5N), [Memory Express 0.8 HF FAH065](https://www.memoryexpress.com/Products/MX00136464)
