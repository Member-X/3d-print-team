# Fact-check: "Got a 3D Printer for Christmas? The First 5 Things Worth Buying"

Checked 2026-12-21 against web sources. Draft not edited. Only [NARRATION] lines are checked.
Length note: every fix below is a swap or a small addition, so nothing pulls the Long below 8:10.

Summary: 18 VERIFIED, 8 NEEDS FIX (items 3, 16, 17, 20, 21, 23, plus the framing fixes for US prices and the scraper/flex advice), 0 UNVERIFIABLE that matter.

---

## Claim by claim

### 1. Box contents: plate, small filament sample, a few tools; sample is only enough for a few test prints
**VERIFIED** (general). Printers ship with a plate, basic tool kit and usually a sample coil or small spool. Some ship none, and some bundles ship a full 1 kg roll, but "usually" and "often" cover that.
- https://wiki.bambulab.com/en/a1/maintenance/replace-hotend (A1 kit contents and tool-free parts)

### 2. PLA is easiest, no enclosure, fine for most household items
**VERIFIED.** Bambu says PLA should be printed with the door or lid open to avoid heat creep. UL Chemical Insights also lists PLA as a lower-emitting choice.
- https://wiki.bambulab.com/en/filament-acc/filament/heat-creep
- https://chemicalinsights.ul.org/?p=39525

### 3. Basic PLA 1 kg often under $20, less on sale
**NEEDS FIX (framing).** The price is about right for the US: Bambu refills about $19.99, spools about $22.99 (May 2025), Polar Basic PLA $18.99, US-made from $17.95, and Polymaker raised prices 10% because of tariffs. But a dollar figure said as if it applies everywhere is US-centric, and after tariffs "often under twenty" is borderline for name brands.
- https://forum.bambulab.com/t/new-us-price-table-on-printers-after-the-latest-tariff-increase/160526
- https://www.tomshardware.com/3d-printing/american-3d-printer-filament-companies-raise-the-flag-not-the-price
- https://us.polymaker.com/blogs/news/us-pricing-update

Replacement line:
> Basic PLA on a one kilo roll is usually somewhere around fifteen to twenty-five US dollars, and less when it's on sale. I'll give prices in US dollars in this video, so check your local store for yours.

### 4. Plain colors easier than silk or glitter
**VERIFIED (general consensus).** Silk blends need settings tuned for them, and glitter or sparkle blends hold particles that can catch in small nozzles. These are common forum and guide claims with no lab data behind them. No change needed.

### 5. Almost every printer uses 1.75 mm; a few use 2.85 mm
**VERIFIED.** Ultimaker and LulzBot are the main 2.85 mm holdouts.
- https://www.fabbaloo.com/?p=232443
- https://www.matterhackers.com/store/c/3d-printers/printers-by-filament-diameter

### 6. Some printers or color changers only take certain spool sizes
**VERIFIED.** The Bambu AMS takes spools about 50-68 mm wide and 197-202 mm across, and Bambu advises against bare cardboard spools in the AMS (use an adapter ring).
- https://www.3djake.com/info/guide/bambu-lab-ams-guide
- https://wiki.bambulab.com/en/knowledge-sharing/notes-ams
- https://proto-pasta.com/blogs/how-to/bambu-ams-spool-compatibility

### 7. Carbon fiber and other specialty filaments cost more; some wear out a standard nozzle
**VERIFIED**, with one wording issue: "standard nozzle" is fine here, but see item 21 on calling it "brass".

### 8. Small box or phone stand 50-100 g; 1 kg = ten or more; slicer shows weight
**VERIFIED (reasonable estimate).** Every major slicer (Bambu Studio, OrcaSlicer, PrusaSlicer, Cura) shows the filament weight it will use. 50-100 g is a sensible range for small boxes and stands. No change needed.

### 9. Calipers about $20-30, measure to a few hundredths of a mm
**VERIFIED.** Budget calipers like the Neiko 01407A read in 0.01 mm steps and are rated about ±0.02 mm, the same spec Mitutoyo states. Budget calipers in the US cost about $15-30. The price is US-centric, but the fix to item 3 covers that.
- https://www.machinistguides.com/neiko-01407a-0-6-digital-caliper-review/
- https://uk.rs-online.com/web/p/calipers/6646081

### 10. Caliper use: zero closed; outside jaws for width; small top jaws for inside a hole; rod for depth
**VERIFIED.** This is the standard layout of a vernier or digital caliper (Mitutoyo manual).
- https://www.mitutoyo.com/webfoo/wp-content/uploads/15003A.pdf

### 11. Flush cutters; deburring tool shaves the first-layer lip; tweezers for strings while warming up
**VERIFIED.** The "lip" is elephant's foot, and a deburring tool is the usual fix. Printers ooze while they heat up, so tweezers are the usual way to clear it.

### 12. Metal blade can scratch textured plates; plastic scraper safer; many printers include a scraper/tool kit and hex keys
**VERIFIED**, but an important point is missing (see the Missing facts list). On spring-steel plates the normal way to free a print is to let the plate cool, take it off and flex it. Scrapers are the backup. As written, the script makes the spatula sound like the main removal tool.

Suggested replacement for the spatula line (same length, adds the flex):
> And a thin, flexible spatula helps with stubborn prints, though on most spring steel plates you just let the plate cool, take it off and flex it, and the print pops off. Be gentle with a blade, especially on textured plates, because sharp metal can scratch the surface. A plastic scraper is safer for most plates.

### 13. Wet filament: strings, pops/crackles, weaker, rough/bubbly, layers split; PLA forgiving, PETG and TPU fussier
**VERIFIED.** Polymaker lists TPU and PETG (with nylon and PVA) as especially moisture-prone. PLA is described as the most forgiving.
- https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament
- https://www.matterhackers.com/about/wet-filament-heres-how-to-fix-it

Minor nuance (optional): stringing on its own doesn't prove the filament is wet, because temperature and retraction cause it too. Popping is the stronger sign. The script already says popping is "the classic sign", which is good.

### 14. Sealed box with desiccant; color-changing desiccant; cheap hygrometer; storage won't fix damp spool, dryer does
**VERIFIED.** Bambu's wiki recommends a sealed box or AMS with desiccant for dried filament. Indicating silica gel (orange to green) is common.
- https://wiki.bambulab.com/en/filament-acc/filament/dry-filament

### 15. Basic filament dryer about $40-80 (US)
**VERIFIED (US).** Sunlu S2 about $45, Creality Space Pi about $56-66, Space Pi Plus (two spools) about $80, Sunlu S1 Plus a bit less.
- https://all3dp.com/2/best-filament-dryer/
- https://slickdeals.net/f/18492508-creality-space-pi-filament-dryer-56-09

### 16. PLA dried at about 120°F / 50°C for "a few hours"
**NEEDS FIX (time).** The temperature is fine: 120°F is 49°C, and sources give 40-55°C for PLA in a dryer box. But most makers say longer than "a few hours". Bambu's PLA pages say 55°C for 8 h in a blast dryer, the drying wiki says 50°C for 8 h, the AMS 2 Pro profile is 45°C for 12 h, and Polymaker says about 6 h. PLA also softens around 55-60°C, so going hotter is a real risk worth mentioning.
- https://wiki.bambulab.com/en/filament-acc/filament/dry-filament
- https://forum.bambulab.com/t/pla-drying-profiles-inconsistent-ams-pro-2-ams-ht-show-40-for-12h/201949
- https://printpal.io/wiki/filament-drying-guide

Replacement line:
> PLA is usually dried at around a hundred and twenty Fahrenheit, that's about fifty Celsius, for six to eight hours. Don't go much hotter, because PLA starts to soften not far above that. Always check the label on your spool for its own number.

(Visual stays 120°F / 50°C (PLA). You could add "6-8 h".)

### 17. Fingerprint oil; dish soap and warm water; check plate maker; off when cool, dry right away, hold edges; alcohol "doesn't remove oil as well as soap"
**NEEDS FIX (brand disagreement stated as fact).** Bambu Lab (and many users) recommend warm water and dish soap as the main clean, and say alcohol mostly spreads oil around. Prusa says the opposite: its KB calls 90%+ isopropyl alcohol the *best* degreaser and makes soap and warm (not hot) water the backup. Prusa also says never leave a sheet wet and never use acetone on powder-coated sheets. The rest of the paragraph is correct for both brands.
- https://help.prusa3d.com/article/6Gtws6Yqjg-pei-print-surface-preparation
- https://help.prusa3d.com/article/satin-steel-sheet_196526
- https://forum.bambulab.com/t/ipa-or-soap-to-clean-bambu-build-plates/16300
- https://forum.bambulab.com/t/washing-your-plate-is-important/120618

Replacement line:
> Wiping it with alcohol is handy between washes. Some plate makers, like Bambu Lab, say soap and water gets oil off better, and others, like Prusa, start with alcohol, so that's another reason to check your plate's own advice. I have a whole video on that, linked in the description.

### 18. Glue stick; PETG can rip bits off smooth PEI; glue as a release layer
**VERIFIED.** Prusa: PETG sticks so well to clean smooth PEI that taking the print off "often leads to peeling off the PEI surface". Prusa recommends a textured or satin sheet, or a thin PVA glue layer as a separator.
- https://help.prusa3d.com/article/petg_2059

### 19. Spring steel PEI plates, smooth (glossy bottom) vs textured (matte, grippy, hides marks)
**VERIFIED.**
- https://help.prusa3d.com/article/textured-steel-sheet_196534

### 20. Spare nozzle/hot end; clog causes; swap "takes a minute or two"; usual 0.4 mm
**NEEDS FIX (swap time and cause list).** 0.4 mm as the usual size is correct. Bambu's own wiki says the tool-free A1 swap takes "just a few minutes", not one or two, and most printers have you wait for the hot end to cool first. For causes: heat creep (heat building up in a closed printer or a hot room with PLA, or a clogged heatsink fan) is Bambu's #1 named clog cause and is missing from the script. "Printing too hot" is a real cause, and so is printing too cold. Spares also have to be the part made for your printer model, since nozzles and hot ends aren't interchangeable across brands.
- https://wiki.bambulab.com/en/a1/maintenance/replace-hotend
- https://wiki.bambulab.com/en/filament-acc/filament/heat-creep
- https://wiki.polymaker.com/printing-tips/common-printing-issues/nozzle-clogs
- https://help.prusa3d.com/article/clogged-nozzle-core-one-core-one-l-xl-mk4-s-mk3-9-s_411823

Replacement line:
> Clogs happen to everyone sooner or later, usually from a bad spool, heat building up inside a closed printer when you're printing PLA, or the wrong temperature. On a lot of newer printers, swapping the hot end only takes a few minutes once it's cooled down, so a spare gets you printing again the same day while you clear the clogged one. Get one made for your printer model, in the same size it came with, which is usually point four millimeters.

### 21. Hardened steel only needed for abrasive filaments (carbon fiber, glow in the dark); "for PLA the standard brass nozzle is fine"
**NEEDS FIX (false category).** The abrasive part is verified: Prusa calls glow-in-the-dark (strontium aluminate) its hardest material and says a hardened nozzle is mandatory. But "standard brass nozzle" is wrong for many popular printers. The Bambu A1 and P1S ship with stainless steel. The X1C, and the H2D/P2S hot ends, use hardened steel (the P2S is sold as having a hardened steel nozzle, and it's the user's own printer). Viewers with those printers will hear the line as false.
- https://help.prusa3d.com/article/prusament-petg-ultraglow-troubleshooting_1043965
- https://wiki.bambulab.com/en/p1/manual/p1s-extruder-upgrade
- https://www.matterhackers.com/store/l/bambu-lab-hardened-steel-nozzle-for-h2p2s-series/sk/M8JLX3S3

Replacement line:
> A hardened steel nozzle. You only need one for abrasive filaments, like carbon fiber or glow in the dark blends. For PLA, the nozzle your printer came with is fine, and some newer printers already come with a hardened one.

### 22. Enclosure for ABS/ASA (warp in drafts); some find PLA better with door open or lid off
**VERIFIED.** Bambu says chamber heat is the most common clog cause on X1/P1 with PLA, and community advice is door open or lid off for PLA.
- https://wiki.bambulab.com/en/filament-acc/filament/heat-creep
- https://forum.bambulab.com/t/p1s-door-open-with-pla/67809

Optional: an enclosure also keeps ABS/ASA fumes in, which is the other reason people want one (ties in with item 25).

### 23. Color changers are a big extra cost; every color change wastes some filament
**NEEDS FIX (overstatement).** It's true for single-nozzle changers like the AMS, CFS and MMU, which purge at every change. Tool changers (Prusa XL, Snapmaker U1, Bambu H2D's second nozzle, and the user's own P3C) waste far less, often just a small prime tower. Since the audience is all brands, and tool changers are now a common gift, the line is too absolute.
- https://www.tomshardware.com/3d-printing/3d-printings-tool-changer-wars-heat-up-as-prusa-re-enters-the-ring
- https://hackaday.com/2025/08/27/a-tool-changing-3d-printer-for-the-masses
- https://all3dp.com/6/toolchanger-showdown-three-3d-printers-compete-on-speed-waste-and-performance/

Replacement line:
> A color changer. Multicolor printing is fun, but it's a big extra cost, and most color changers waste some filament every time they swap colors. Tool changer printers waste much less, but they cost more to start with. Learn the basics on one color first.

### 24. Wobbly table shows as ripples; keep out of drafts
**VERIFIED (general).** Ringing or ghosting gets worse on an unstable surface, and drafts cause warping and layer splits. Printer makers all say to use a stable, level surface.

### 25. Fumes and ultrafine particles, more with some filaments; airflow; don't sit next to it for hours
**VERIFIED.** UL Chemical Insights and peer-reviewed studies: desktop FDM printers give off ultrafine particles and VOCs, ABS and nylon more than PLA. UL suggests choosing PLA and using ventilation.
- https://chemicalinsights.ul.org/?p=39525
- https://pubmed.ncbi.nlm.nih.gov/26741485/
- https://ul.org/news/comprehensive-emissions-data-material-extrusion-3d-printing-now-available

### 26. Free slicers, thousands of free models, free design tools
**VERIFIED.** Bambu Studio, OrcaSlicer, PrusaSlicer and Cura are free. Printables, MakerWorld and Thingiverse hold millions of models, so "thousands" undersells it but is safe. Tinkercad, Onshape (free plan) and Fusion (personal use) are free design tools.

---

## Framing and wording review

1. **US prices stated as universal.** $20 (PLA), $20-30 (calipers), $40-80 (dryer) and "a couple of dollars" (glue stick) are all US prices. The fix in item 3 adds one sentence ("I'll give prices in US dollars...") that covers the whole video. The visuals should also say "US$" or "approx. US price".
2. **"Standard brass nozzle"** is a false category (item 21).
3. **"Every color change wastes filament"** is too absolute (item 23).
4. **Spatula as the main removal tool.** Flexing the plate is the normal method (item 12).
5. **Alcohol vs soap** is stated as fact when Bambu and Prusa disagree (item 17).
6. **"Swapping takes a minute or two"** is faster than Bambu's own "few minutes" claim (item 20).
7. **Calipers as "#1 most for the least".** This is an opinion and is framed as one ("For me"), which is fine.
8. **"Thousands of free models"** is accurate but undersells it. "Millions" is also true and stronger (optional).
9. **Scope.** The video assumes a filament (FDM) printer. Resin printers are also common gifts and need different first buys (nitrile gloves, IPA wash, a UV cure light, ventilation). One line at the start would stop resin owners from feeling misled. For example, after the hook: "This is for filament printers, the kind that melt a spool of filament. If you got a resin printer, the shopping list is different."

## Important missing facts (suggested to add, as swaps or short lines)

1. **Flex the plate to free prints** (see item 12). It's the most useful free tip for spring-steel plates.
2. **Resin vs filament scope line** (see framing point 9).
3. **Buy spare parts made for your exact printer model.** Nozzles, hot ends and plates are rarely cross-brand (folded into the item 20 fix).
4. **Hardened or stainless nozzles may already be fitted** (item 21 fix).
5. **Fire safety, a common "first buy" suggestion.** A printer is a heated appliance, so a working smoke alarm in the room is cheap peace of mind, and new owners should check on early prints rather than leave the house. Optional, one line in "Where to put it".
6. **Calipers take a small button battery** (LR44/SR44) and many auto-shut-off. The display jumping or drifting usually means a weak battery. Optional.
7. **Filament from a known brand** with a stated diameter tolerance (about ±0.02-0.03 mm) prints more reliably than no-name rolls. This ties in with "when something goes wrong, you know it's not the filament". Optional.
8. **Enclosures also contain ABS/ASA fumes** (item 22). Optional.
9. **Printer firmware and slicer profiles are free updates.** Install them before you buy anything. This fits the "most useful things cost nothing" section. Optional.
