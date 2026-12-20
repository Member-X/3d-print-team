# Fact-check: new lines in first-week-3d-printer.md (2026-12-19)

Scope: only the 7 newly added items. The script itself was not edited.

## 1. Sample model / Benchy (SETUP, line 14)
> "A new printer usually comes with a sample model or two, often a Benchy, the little test boat everyone prints first."

**VERIFIED.** Printers commonly ship with sample files on the SD card or in the app. Prusa ships sample objects on its card, and Bambu preloads a sliced Benchy (users on MakerWorld complain about it, and A1 guides say the sample filament covers "the included Benchy"). 3DBenchy is a small tugboat designed as a printer test and benchmark, so "little test boat" is fair. "Everyone prints first" is loose but fine as spoken color.
Sources: https://en.wikipedia.org/wiki/3DBenchy , https://forum.prusa3d.com/forum/original-prusa-i3-mk3s-mk3-assembly-and-first-prints-troubleshooting/first-print-of-sample-files , https://makerworld.com/models/1429763

## 2. Thangs origin (line 25)
> "It started as a search engine that finds models by their shape"

**VERIFIED.** Physna launched Thangs in August 2020 as a "geometric search engine" that indexes models by geometry, not text, and lets you search with an uploaded or partial model. The line says "started as", which avoids the earlier problem (cross-site search may since have been cut back). It does not contradict the earlier fact-checks.
Sources: https://3dprintingindustry.com/news/physna-launches-thangs-a-deep-learning-based-3d-model-search-engine-174672/ , https://www.tctmagazine.com/additive-manufacturing-3d-printing-news/physna-launches-thangs-geometric-search-engine-3d-model-crea/

## 3. STL / 3MF and cross-brand sites (line 26)
> "Any slicer can open an STL, the most common model format, and most can open 3MF files too. So a Bambu owner can print from Printables, and a Prusa owner can print from MakerWorld."

**VERIFIED, with an OPTIONAL add.**
- Bambu Studio, OrcaSlicer, PrusaSlicer and UltiMaker Cura all open STL and 3MF. "Most can open 3MF" is safe, and arguably understated.
- MakerWorld's FAQ says you can download the .3mf print profile to your PC and adjust it for your printer, and many models also offer STL downloads. Non-Bambu owners can print them.
- Caveat 1: a Bambu 3MF opened in another slicer brings in the shapes, but not always the settings or plates. Viewers will reslice for their own printer anyway, so this is fine for a beginner video.
- Caveat 2: MakerWorld usually asks you to log in (free account) before downloading. Reports vary by model and over time. Printables also asks for login on some downloads.

OPTIONAL replacement for the last sentence:
> So a Bambu owner can print from Printables, and a Prusa owner can print from MakerWorld. Some sites just ask you to make a free account before you download.

Sources: https://support.ultimaker.com/articles/Knowledge/1667411286871 , https://wiki.bambulab.com/en/software/bambu-studio/3mf-compatibility , https://makerworld.com/zh-tw/faq , https://www.meshy.ai/blog/makerworld-alternatives , https://forum.bambulab.com/t/cant-download-files/96364

## 4. License line (line 37)
> "whether you can share a changed version, or use it for anything commercial."

**VERIFIED.** These are the two main things Creative Commons licenses control (NoDerivatives / ShareAlike, and NonCommercial), and MakerWorld's own Standard Digital File License sets the same terms. It's said neutrally and doesn't assume the viewer sells prints. Fine as written.
Sources: https://creativecommons.org/licenses/ , https://help.prusa3d.com/article/where-to-get-3d-models_2179

## 5. Nomad Sculpt (line 50)
> "It runs on tablets like the iPad, and on Android, but it's a paid app."

**SHOULD FIX.** This is out of date. Nomad Sculpt now also runs on Windows and macOS, and in a web browser. The desktop version is "free to download and try", and there's a free web demo at nomadsculpt.com/demo. The full version costs money (about $35 for a desktop license, and about $20 one-time on the iPad App Store, varying by region). "It's a paid app" is true for the full version, but it would make viewers think they can't try it free, and it leaves out computers.

Replacement:
> Nomad Sculpt is another good one. It started on tablets like the iPad, and now it runs on Android and on computers too. You can try it for free, but the full version costs money.

Visual note: if a card shows platforms, use IPAD · ANDROID · PC · MAC.
Sources: https://nomadsculpt.com/ , https://apps.apple.com/ca/app/nomad-sculpt/id1519508653

## 6. Printed calipers
> "There are free ones on MakerWorld, and all they cost is a bit of filament, with no batteries. Just know they're only as accurate as your printer, so they're great for rough sizes, and a digital pair is better when a part has to fit."

**VERIFIED.** Both credited models are free printed vernier calipers on MakerWorld (see 7). They're mechanical, so they need no batteries. Their accuracy depends on how well the tick marks and the slide printed. Play in the slide matters too, so "only as accurate as your printer" is a fair, simple way to say it. The "0.05 mm" in one model's title is how finely the scale can be read, not a promise of accuracy, so the script is right not to quote it. This agrees with the earlier fact-check item 11, which says digital calipers are cheap and more precise.

OPTIONAL wording tweak (adds the slide wobble):
> Just know they're only as accurate as your printer, and the slide can wobble a little, so they're great for rough sizes, and a digital pair is better when a part has to fit.

## 7. Credits for the two MakerWorld models
MakerWorld blocked direct fetches (Cloudflare 403 in WebFetch and Playwright). I took the names from search-engine copies of the pages and from bookmark/aggregator sites.

| URL | Model title | Designer | License |
|---|---|---|---|
| https://makerworld.com/en/models/2898245 | Bambu Lab Vernier Caliper - 0.05 mm (the page title uses an en dash; write a plain hyphen on screen) | **Runix** (from search snippet of the model page; one source, should be eyeballed on the page) | UNVERIFIED |
| https://makerworld.com/en/models/198362 | Vernier Caliper Ruler - Two Lengths | **3D Print Masters Hub** (search index title "by 3D Print Masters Hub - MakerWorld" and 3dgo.app mirror agree) | UNVERIFIED (a different model by the same designer uses MakerWorld's Standard Digital File License, so this one probably does too) |

Model 198362 comes in 150 mm and 220 mm lengths, with an optional depth gauge added in February 2024.
Model 2898245 has single-color and two-color versions and snaps together with no glue.

The user should open both pages in a normal browser to confirm the designer spelling and the License box before the credits are burned in. Neither license matters for showing the model on screen with credit.

Sources: https://www.precogstech.fr/links/shaare/wbsI6Q , https://3dgo.app/models/makerworld/198362 , https://makerworld.com/en/models/799995-holder-for-printed-caliper-ruler-for-skadis-board

## Consistency with earlier channel scripts
I searched video-scripts/*/*.md for Benchy, 3MF, calipers, Thangs and Nomad and found no contradictions.
- Benchy appears only in print-speed-myths/test-prints.md, as a test print, which is consistent.
- 3MF: other videos say "export as STL or 3MF and open in your slicer", which is consistent. Line 59 of this script already covers Tinkercad's lack of 3MF import.
- Thangs: the earlier fact-checks questioned the cross-site search claim. The new "started as" wording avoids that.
- Calipers: earlier fact-check item 11 (digital calipers are more precise) agrees with the new line.
- Nomad: not used before.

## Summary
- VERIFIED: 1 (Benchy), 2 (Thangs), 4 (license), 6 (printed calipers).
- SHOULD FIX: 5 (Nomad Sculpt now also on Windows, Mac and web, with a free trial or demo; replacement above).
- OPTIONAL: 3 (add "some sites ask for a free account"), 6 (mention slide wobble).
- Credits: "Bambu Lab Vernier Caliper - 0.05 mm" by Runix (2898245). "Vernier Caliper Ruler - Two Lengths" by 3D Print Masters Hub (198362). Licenses UNVERIFIED because MakerWorld blocked direct access.
