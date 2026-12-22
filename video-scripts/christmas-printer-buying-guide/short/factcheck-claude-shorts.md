# Fact-check: Christmas buying guide Shorts (Claude)

Date: 2026-12-21. Narration word counts: Short 1 = 160, Short 2 = 153, Short 3 = 145. All three are inside 140-185. Short 3 is near the bottom, so cut nothing more from it.

None of the three has an em dash or an obvious AI tell. Temperatures are F first. Nothing in the Shorts contradicts the Long.

## Short 1: One thing to buy first (calipers)

| Claim | Verdict | Source |
|---|---|---|
| About $20-$30 | VERIFIED. Basic stainless digital calipers sell in this range at Home Depot, Lowe's and Amazon. | https://www.homedepot.com/c/ah/how-to-read-calipers/9ba683603be9fa5395fab90109e52391 |
| Measure to a few hundredths of a mm | VERIFIED. Resolution is 0.01 mm and typical accuracy is about ±0.02 mm, so "a few hundredths" is a fair spoken version. | https://www.designreview.byu.edu/collections/getting-the-most-out-of-digital-calipers |
| Close the jaws and press zero | VERIFIED | https://www.ifixit.com/Guide/How+to+Use+Digital+Calipers/158542 |
| Big bottom jaws = outside, small top jaws = inside, rod out the end = depth | VERIFIED | https://www.digikey.com/es/maker/tutorials/2024/how-to-use-a-caliper |
| Measure in two spots, gentle pressure | VERIFIED. This is standard practice. | https://makezine.com/article/digital-fabrication/3d-printing-workshop/how-to-use-your-digital-calipers-7-tips/ |
| "Other five things... plus four to skip" | VERIFIED against the Long: 6 items to buy, and 4 to skip (hardened nozzle, enclosure, multicolor unit, upgrade parts). | Long script |

Framing:
- "Calipers are the tool that takes you from downloading models to designing your own" is the Long's own line and is fine as opinion.
- "You'll buy filament anyway." is a bit abrupt without the Long's reason after it. This change is optional: "You'll buy filament anyway, because you can't print without it."
- No fixes needed.

## Short 2: Which PLA to buy

| Claim | Verdict | Source |
|---|---|---|
| Printer came with a sample of filament | NEEDS FIX (small). The Long says the box "often" includes sample filament. Not every printer comes with one. | Long script |
| Plain PLA is cheap, lots of colors, prints at full speed | VERIFIED for mainstream PLA Basic profiles, and it matches the Long. Some cheap no-name PLA isn't rated for high speed, but that caveat is fine to leave out of a Short. | https://wiki.bambulab.com/en/general/filament-guide-material-table |
| PLA+/Tough less brittle, bends before it snaps | VERIFIED. What's in it varies by brand, and the Long already says so. | https://all3dp.com/2/pla-vs-pla-3d-printer-filament-compared/ |
| Silk PLA usually slower, often weaker | VERIFIED. Bambu's wiki says to stay under 100 mm/s for good layer adhesion, and that the silk additive weakens layer bonding. | https://wiki.bambulab.com/en/x1/manual/printing-with-silk-filaments |
| CF PLA stiff, matte, needs hardened nozzle | VERIFIED. Polymaker says it "does require a hardened nozzle due to being abrasive." | https://wiki.polymaker.com/polymaker-products/polymaker-filaments/prime-materials/functional-pla/pla-cf |
| "One of six things worth buying" | VERIFIED against the Long (item 1). | Long script |

Replacement line (line 7):
> Your new 3D printer probably came with a little sample of filament, and it runs out fast. So which PLA should you buy?

(Adds 1 word, for 154 in total.)

## Short 3: Keep filament dry

| Claim | Verdict | Source |
|---|---|---|
| Wet filament strings, pops, crackles, weaker parts | VERIFIED. Water turns to steam in the nozzle. | https://help.prusa3d.com/article/drying-filaments_332086 |
| PLA forgiving, PETG and TPU much fussier | VERIFIED in substance. PETG and TPU are more moisture-sensitive and are dried hotter or longer in vendor tables. | https://help.prusa3d.com/article/drying-filaments_332086 |
| Airtight cereal container holds one spool (check width) | VERIFIED. This is a common maker dry box, and fit depends on the brand, which the "check it's wide enough" line covers. | https://makerworld.com/models/731231 |
| Desiccant + humidity gauge = dry box for a few dollars | VERIFIED, and it matches the Long. A container plus gauge is more like $10-$15, but "a few dollars" next to a dryer is fair. | https://makerworld.com/en/models/99533 |
| Storage won't fix damp filament, a dryer can | VERIFIED | https://wiki.bambulab.com/en/filament-acc/filament/dry-filament |
| Dryer about $40-$80 | VERIFIED. All3DP lists the Sunlu S2 at about $45, and the Polymaker PolyDryer is $79.99. | https://all3dp.com/2/best-filament-dryer/ |
| PLA about 120°F / 50°C for 6-8 h | VERIFIED as a middle value. Prusa gives 45°C for 6 h, and Bambu's dryer table gives 55°C for 8 h. The script already says to check the maker's numbers. | https://help.prusa3d.com/article/drying-filaments_332086 , https://wiki.bambulab.com/en/filament-acc/filament/dry-filament |

Two NEEDS FIX items (wording only):
1. Line 8: the word "fussier" is left hanging. Replacement:
   > PLA is fairly forgiving, but PETG and TPU are much fussier about it.
2. Line 11: 120°F is 48.9°C, and the Long says "about fifty". Replacement:
   > For PLA, try around a hundred and twenty Fahrenheit, that's about fifty Celsius, for six to eight hours. Check your filament maker's numbers.

(Adds 3 words, for 148 in total.)

Optional: the hook "Your filament is soaking up water from the air" is a slight overstatement for a sealed spool. It's fine as a hook. The softer version, "Your filament soaks up water from the air," matches the Long.

## Long: two changed lines

| Line | Verdict | Source |
|---|---|---|
| "Some printers, and add-on multicolor units like Bambu's AMS, only take certain spool sizes" | VERIFIED. The AMS takes spools 50-68 mm wide and 197-202 mm across, the AMS lite takes 40-68 mm wide with a 53-58 mm core, and cardboard spools need an adapter. | https://www.matterhackers.com/store/l/bambu-lab-ams-automatic-material-system , https://wiki.bambulab.com/en/ams-lite/manual/faq |
| "Bambu's AMS, Creality's CFS, Anycubic's ACE or Prusa's MMU" | VERIFIED. All four names are correct: AMS (Automatic Material System), CFS (Creality Filament System), ACE (sold as "ACE Pro" and "ACE 2 Pro") and MMU (current MMU3). "ACE" is acceptable spoken shorthand. If you want the exact retail name, use "Anycubic's ACE Pro". | https://www.tomshardware.com/3d-printing/best-multicolor-3d-printers , https://igorslab.de/en/anycubic-kobra-3-ace-pro-3d-printer-review/2 |
