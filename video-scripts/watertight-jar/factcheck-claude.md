# Fact-check: watertight-jar-long.md (Claude)

Checked 2026-12-01. Only the [NARRATION] blocks were treated as claims; design values come from the script header. Blanks like [TEST-A] were ignored.

## Summary

- VERIFIED: 1, 2, 4 (68D confirmed on Bambu's own datasheet), 5 (with one caveat), 6, 7, 9 (walls part), 10, 12, 13, 14, and the squeeze arithmetic, which is right for the geometry as drawn.
- NEEDS FIX (3): the claim that a 3 mm pitch is typical of shop jars, the claim that Bambu's TPU profile prints slowly, and the flip-top wording.
- Wording, not wrong: calling PETG "a good place to start" can be read as PETG sealing better than PLA, and "the ridge presses 0.3 mm into the gasket" overstates what a 68D gasket will actually do.

---

## Claim-by-claim

### 1. Thread clearance is a spiral leak path, and threads alone don't seal (HOOK, THE LEAK PATH, THE GASKET): VERIFIED
Packaging references say a screw cap seals by squeezing a liner or gasket, or a "land seal", against the top of the rim. The thread only provides the clamping force. A straight thread with no sealing face is not leak-tight and needs a gasket or O-ring.
- https://racklify.com/encyclopedia/closure-compatibility-navigating-neck-finishes-and-thread-profiles/
- https://oberk.com/packaging-crash-course/dispensing-closures-sealing-systems
- https://tameson.com/pages/thread-design
- https://www.sks-bottle.com/Cap_Glossary.html (land seal / liner)

### 2. A tighter thread doesn't really fix it, because a turning cap needs room: VERIFIED (fair framing)
A thread that turns needs clearance, and printed threads with zero gap usually bind. Tapered pipe threads seal by interference plus sealant, which isn't a jar thread, so the line holds as written.

### 3. A 3 mm pitch is "about what you'd find on a jar from the shop": NEEDS FIX
Standard plastic jar and bottle finishes are coarser than 3 mm. The SPI 400 finish is 6 threads per inch (about 4.2 mm pitch) at 38 mm and 53 mm, and the Comet 38-400 closure drawing gives a pitch of .167 in (6 TPI). Wide-mouth Mason jar threads are about 6.5 mm. I couldn't find a published 70-400 pitch, but nothing points to anything as fine as 3 mm. Shop jars also usually have only about one to one and a half turns of thread. 3 mm is a reasonable printable default. It just isn't "what shop jars use".
- https://www.panocap.com/product-category/speciality-closures/ (400 finish, 38–70 mm, 5–6 TPI options)
- https://www.comet-tool.com/wp-content/uploads/2021/08/38-400-0004.pdf (38-400: .167 pitch, 6 TPI)
- https://www.printables.com/model/1378769-mason-jar-threads-for-inclusion-in-designs (wide-mouth Mason pitch about 6.5 mm)

**Replacement (SCREW ON):**
> "Three millimeters is the default. Shop jars are often a bit coarser, but three works well for printing."

### 4. Bambu TPU for AMS is flexible, feeds through the AMS, and is fairly hard for a TPU: VERIFIED
Bambu's technical data sheet V1.0 says: "With a Shore hardness of 68D… seamless AMS integration." For comparison, 100 Shore A is only about 58 to 60 Shore D, so 68D is harder than anything on the Shore A scale. "Fairly hard for a TPU" understates it if anything. Bambu forum users describe it as printing like PETG and say a fingernail barely dents a solid surface.
- https://cdn.shopify.com/s/files/1/1339/4265/files/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf
- https://www.ellsworth.com/resources/conversion-tables/ (100A is about 58D)
- https://forum.bambulab.com/t/bambu-tpu-for-ams-use-with-ams-lite-questions/146179

Optional stronger line, same length (HARD TPU):
> "For a TPU, though, it's very hard, about as stiff as TPU gets."

### 5. A narrow ridge concentrates the force and presses into the gasket more easily than a wide flat face: VERIFIED, framing is fair
Contact pressure is force divided by area. Gasket design uses narrow, raised beads for exactly this reason: they give high surface pressure for the same clamping load. One caveat: the ridge needs the same force per millimeter of depth no matter what. It just reaches sealing pressure with far less total force and doesn't depend on the whole flat rim being perfectly even. The script's wording ("far more easily than the whole flat rim would") is fine.
- https://patents.google.com/patent/US5735529 (beads for gaskets)
- https://iris.polito.it/bitstream/11583/2853944/1/Modelling%20Strategy%20and%20Parametric%20Study%20of%20Metal%20Gaskets%20for%20Automotive%20Applications%202020-11-26%2020_18_16.pdf (contact width and stress set by bead geometry)

### 6. Overtightening can crush the gasket or strip the thread: VERIFIED
Packaging guidance says over-torquing can deform threads and crush liners, which opens leak paths. Stripping a printed thread is common knowledge.
- https://racklify.com/encyclopedia/closure-compatibility-navigating-neck-finishes-and-thread-profiles/
- https://www.oberk.com/packaging-crash-course/quick-question-monday-how-to-make-sure-your-cap-is-tight-enough

### 7. Bayonet: push and twist, stops in the same place every time, a detent rib stops it turning back: VERIFIED (general framing)
That matches the standard description of a bayonet mount: push in, rotate to a fixed stop, held by a spring or detent. "The squeeze on the gasket is built into the design" is true of the geometry, but see the squeeze note below.
- https://en.wikipedia.org/wiki/Bayonet_mount

### 8. A flip-top is a second opening that clicks shut instead of sealing with a gasket, so leave it off a jar meant to hold water upside down: NEEDS FIX (wording)
The advice is right for a printed flap. As worded, though, it suggests flip-tops can't seal. Commercial flip-tops use a molded plug seal and are sold as "leak-proof" and for upside-down storage, like ketchup and soap bottles. Viewers who own those will object. The problem is that a printed snap flap has no plug seal and no gasket.
- https://www.jabil.com:443/dam/jcr:eab9d44e-8f64-42aa-afea-55a458e66cda/Jabil-Flip-Top-Fact-Sheet.pdf (leak-proof, linerless plug seal)
- https://aptar.com/?p=27689 (snap tops for inverted packaging)

**Replacement (NO FLIP-TOP):**
> "One thing to leave off. Layerling can add a flip-top to a screw cap, but that's a second opening, and a printed flap that clicks shut won't seal like the gasket. For a jar that has to hold water upside down, keep the top solid."

### 9. Wall leaks: gaps between lines, at the seam and the floor-to-wall corner; more walls is the biggest fix; more bottom layers; PETG is a good start: MOSTLY VERIFIED, one wording issue
- Prusa's watertight tests found leaks come mainly "from seams and the transitions between solid infill and perimeters", which is where the floor meets the wall. Perimeter count was the main factor. Bottom layers mattered less, and Prusa suggests 5 or more to be safe. Four walls and five bottom layers match Prusa's numbers exactly.
- Prusa's minimum perimeters for watertightness: **PETG, PLA and nylon need 4. ABS, ASA, CPE, PC and PP need only 2.** So PETG doesn't seal better than PLA. It needs the same 4 walls. "It held water there on standard settings" is your own result and fine to keep. "A good place to start" is fair only as a material choice, because PETG is tougher and handles warm water better than PLA. It shouldn't come across as "PETG seals better".
- https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/
- https://help.prusa3d.com/article/watertight-prints_112324

Optional clearer line, same length:
> "It's a good place to start for something that has to stay wet, as long as it gets those extra walls."

### 10. Damp filament can leave bubbles and gaps in the lines: VERIFIED
Moisture turns to steam in the hot end, which leaves bubbles, voids and gaps in the extrusion. Wet PETG specifically gives micro-bubbles that become pores in walls.
- https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament
- https://www.matterhackers.com/about/wet-filament-heres-how-to-fix-it
- Bambu's TPU for AMS datasheet also says to dry it before printing (70 °C / 158 °F for 8 h in an oven) and to store it below 20% RH.

### 11. "Bambu's TPU profile prints them slowly, which is what TPU needs": NEEDS FIX
That's true for TPU in general and for TPU 95A, but not for this filament. TPU for AMS is sold as the fast, easy TPU. Bambu says it prints "up to 60% faster than TPU 95A HF", and the datasheet gives a print speed of "< 250 mm/s" (test specimens were printed at 130 mm/s). Its profile is fast for a TPU. Saying it prints slowly contradicts Bambu's own marketing, and viewers with this spool will notice.
- https://cdn.shopify.com/s/files/1/1339/4265/files/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf
- https://eu.store.bambulab.com/de/collections/pc-tpu/products/tpu-for-ams

**Replacement (PRINTING):**
> "Print the gaskets on their own plate, with Bambu's TPU for AMS profile, and keep them flat on the bed."

Or, to keep the "how fast" point:
> "Print the gaskets on their own plate. This TPU prints faster than most, so Bambu's own profile is fine."

### 12. A flat silicone gasket or O-ring is softer than printed TPU and seals with less squeeze: VERIFIED
Silicone O-rings and gaskets are typically 40 to 70 Shore A. TPU for AMS is 68D, which is harder than 100A. Softer elastomers seal at lower contact pressure.
- https://www.zoro.com/static/cms/enhanced_pdf/WDRD%20Global%20O%20Ring%20and%20Seal_S70CxxSpecxxSheetxx625c4b.pdf (example 70A silicone)
- https://www.ellsworth.com/resources/conversion-tables/

### 13. A hair or crumb on the gasket can let water past: VERIFIED
Standard seal practice: contamination on a sealing face is a classic leak cause. Parker's O-ring handbook stresses clean, undamaged sealing surfaces.
- https://wp.optics.arizona.edu/optomech/wp-content/uploads/sites/53/2016/08/Parker-O-ring-handbook.pdf

### 14. Food colouring makes small leaks easier to see on a paper towel: VERIFIED (common practice, low risk)
Dye-penetrant and coloured-water tests are the standard way to make small leaks visible. Nothing to fix.

---

## The squeeze arithmetic (THE SQUEEZE @5:40)

Header values:
- The ridge runs from 74.8 to 75.6 on a 75 mm jar, so it stands 0.6 mm proud of the rim.
- The cap top is 3 mm. The pocket is cut from 1.5 to 3.2, so it's 1.5 mm deep into the 3 mm top and leaves 1.5 mm of top.
- The 1.5 mm gasket fills the pocket flush with the cap's inside face.

If the cap's inside face could touch the rim, the ridge would push 0.6 mm into the gasket. When locked, Layerling leaves a 0.3 mm gap in height, so 0.6 − 0.3 = **0.3 mm** of overlap. Pushing down to lock closes that gap and gives up to **0.6 mm**. "About 0.3 locked, about twice that while pushing down" is **arithmetically right**.

Framing caveat (worth one word of change): these are *overlap* numbers, the depth the ridge would reach if nothing else gave way. 0.3 mm is 20% of a 1.5 mm gasket, and 0.6 mm is 40%. In a 68D material, that takes a lot of force. In reality the 1.5 mm cap top, the lugs and the jar rim will flex and absorb some of it, so the real squeeze will be less, and you may never reach the full 0.6 by hand. Print tolerances of ±0.1 to 0.2 mm are about the same size as the 0.3 mm squeeze, which is why the "print it thicker" tip matters.

**Suggested tweak (same length):**
> "With that, the ridge overlaps the gasket by about three tenths of a millimeter. While you're pushing down to lock it, it's up to twice that."

Also, "a couple of tenths thicker" raises the push-down overlap to about 0.8 mm (53% of a 1.5 mm hard gasket), which may stop the cap locking at all. Safer:
> "Just print the gasket a tenth or two thicker."

---

## Other wording notes

- **HOOK:** "Even with the cap on tight, water can find its way out, right along the thread." This is fine as a "can". If the [NO-GASKET] test does *not* leak, the hook still stands but loses its payoff, so revisit it after the test.
- **NO TPU? (3:45):** "a large O-ring that fits it". A round O-ring lying loose in a flat cap can roll or shift. A flat silicone gasket is the better suggestion here, so maybe put it first and keep it that way.
- **WHICH ONE:** "can't go on crooked". Fair for a bayonet with a 10 mm collar.

## Important missing facts

1. **68D is very hard for a gasket.** It's harder than 100 Shore A, and household jar seals and silicone gaskets are usually around 40 to 70A. A softer TPU, such as Bambu TPU 95A HF from an external spool, would seal with much less force. One line in HARD TPU or NO TPU? would head off "why not use a softer TPU?" comments.
2. **PETG and PLA both need about 4 walls** (Prusa tests). PETG was picked for toughness and warm water, not because it seals better.
3. **TPU for AMS datasheet:** dry 70 °C / 158 °F for 8 h, store below 20% RH, glue on the bed, bed 30–35 °C (86–95 °F). The glue point is worth a mention in PRINTING, because TPU can bond very hard to smooth PEI.
4. **Leaks start at the seam and where solid layers meet the walls** (Prusa). "Seam" is already covered. Raising the infill/wall overlap is Prusa's own fix for bottom leaks and could be added as an optional tip.
5. **Watertight is not food safe.** Prusa says this explicitly. The script already sends food questions to the food-safe video, so it's covered.
6. **Hot contents.** Hot or warm contents build pressure and can soften PETG walls or push past a gasket. If anyone fills these with hot liquid, the test result won't carry over. An optional one-liner for TIPS.

## Sources
- Bambu TPU for AMS Technical Data Sheet V1.0: https://cdn.shopify.com/s/files/1/1339/4265/files/Bambu_TPU_for_AMS_Technical_Data_Sheet.pdf
- Bambu EU store, TPU for AMS: https://eu.store.bambulab.com/de/collections/pc-tpu/products/tpu-for-ams
- Bambu forum, TPU for AMS hardness discussion: https://forum.bambulab.com/t/bambu-tpu-for-ams-use-with-ams-lite-questions/146179
- Prusa watertight pt 1: https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/
- Prusa watertight pt 2: https://blog.prusa3d.com/watertight-3d-printing-part-2_53638/
- Prusa help, watertight prints: https://help.prusa3d.com/article/watertight-prints_112324
- Racklify closure compatibility: https://racklify.com/encyclopedia/closure-compatibility-navigating-neck-finishes-and-thread-profiles/
- O.Berk sealing systems: https://oberk.com/packaging-crash-course/dispensing-closures-sealing-systems
- Tameson thread design: https://tameson.com/pages/thread-design
- Pano Cap closures: https://www.panocap.com/product-category/speciality-closures/
- Comet 38-400 drawing: https://www.comet-tool.com/wp-content/uploads/2021/08/38-400-0004.pdf
- Mason jar threads (Printables): https://www.printables.com/model/1378769-mason-jar-threads-for-inclusion-in-designs
- Gasket bead patent: https://patents.google.com/patent/US5735529
- Jabil flip-top fact sheet: https://www.jabil.com:443/dam/jcr:eab9d44e-8f64-42aa-afea-55a458e66cda/Jabil-Flip-Top-Fact-Sheet.pdf
- Aptar flip and snap tops: https://aptar.com/?p=27689
- Polymaker wet filament: https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament
- Ellsworth hardness conversion: https://www.ellsworth.com/resources/conversion-tables/
- Bayonet mount: https://en.wikipedia.org/wiki/Bayonet_mount
