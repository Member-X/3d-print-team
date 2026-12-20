# Fact check: Your First Week With a 3D Printer (Claude)

Script checked: scratchpad first-week/first-week-3d-printer.md (NARRATION lines only). Date of check: 2026-12-19.
Grades: MUST FIX = wrong or out of date, fix before voicing. SHOULD FIX = misleading or arguable. OPTIONAL = polish or extra value.

## Claim by claim

### 1. MakerWorld run by Bambu Lab, built into Bambu Studio and Bambu Handy, print profiles sent straight to a Bambu printer
**VERIFIED.** Bambu's wiki says a print profile is a Bambu Studio 3MF with geometry plus settings, and once uploaded "users can print it directly on Bambu Handy". MakerWorld models also open in Bambu Studio.
Sources: https://blog.bambulab.com/makerworld-one-step-printing , https://wiki.bambulab.com/en/makerworld/faq , https://forum.bambulab.com/t/what-exactly-is-a-print-profile-and-how-do-you-upload-one/29080
No change needed.

### 2. Printables run by Prusa, normal files that work with any printer and slicer
**VERIFIED.** Prusa says Printables is open "for people using any brand of 3D printer". Files are STL/OBJ/3MF, and some uploads also include pre-sliced G-code.
Source: https://help.prusa3d.com/article/where-to-get-3d-models_2179
OPTIONAL: some Printables uploads include G-code, which only suits the printer it was sliced for. You could add: "Skip any G-code files unless they were made for your exact printer, and grab the model file instead."

### 3. Thingiverse is the oldest of the big ones and run by UltiMaker
**NEEDS FIX: MUST FIX (out of date).** "Oldest" is VERIFIED: it launched in October 2008, and press coverage calls it the oldest and largest repository. But **MyMiniFactory bought 100% of Thingiverse from UltiMaker in February 2026**, so "run by UltiMaker" is wrong as of today.
Sources: https://en.wikipedia.org/wiki/Thingiverse , https://www.techradar.com/pro/3d-printing-saved-from-ai-as-myminifactory-acquires-thingiverse-over-8-million-users-and-an-archive-of-over-2-5-million-things-set-to-be-protected (16 Feb 2026) , https://www.tomshardware.com/3d-printing/myminifactory-acquires-thingiverse-to-save-3d-printing-file-sharing-from-ai-thingverse-has-eight-million-users-and-2-5-million-things
Replacement line:
> Thingiverse is the oldest of the big ones. It started back in 2008, and it's now run by MyMiniFactory. It has a huge back catalog, though some of the older uploads haven't aged well.

**Also fix the VISUAL card:** THINGIVERSE · ULTIMAKER becomes THINGIVERSE · MYMINIFACTORY.

### 4. Thangs is a search engine that looks across lots of sites
**VERIFIED, with one framing note.** Thangs (from Physna) indexes Thingiverse, Printables, MyMiniFactory, Cults and others, and also hosts its own uploads. The app lets you switch external results off.
Sources: https://3dprintingindustry.com/news/physna-launches-thangs-a-deep-learning-based-3d-model-search-engine-174672/ , https://apps.apple.com/za/app/thangs/id1636718933
SHOULD FIX (framing): it's also a model site in its own right, and the card calls it only a search engine. Replacement:
> And Thangs is a model site with a search that looks across lots of other sites at once, which helps when you're hunting for something specific.

Optional visual card: THANGS · SEARCHES MANY SITES can stay.

### 5. "Most models on these sites are free to download."
**VERIFIED in spirit.** All four are built around free downloads. Printables has a Store, MakerWorld has some paid and exclusive models, and Thangs has paid memberships and paid models, so "most" is the right word. Source (Printables free plus CC licences): https://help.prusa3d.com/article/where-to-get-3d-models_2179
OPTIONAL: add "and a few designers sell their models, which the site will clearly mark." Suggested line:
> Most models on these sites are free to download, and the ones that cost money are clearly marked.

### 6. Designer pictures often renders; user photos often called "makes"
**VERIFIED.** Thingiverse and Printables both use "Makes" for user prints. MakerWorld shows user photos in ratings and comments rather than a "Makes" tab, so "often called makes" is correctly hedged. (No single page to cite; it's visible on each site's model pages.)
No change needed.

### 7. Tinkercad from Autodesk, browser-based, simple shapes you stack, join and cut
**VERIFIED.** Source: https://en.wikipedia.org/wiki/Tinkercad
No change needed.

### 8. Layerling free browser CAD made for 3D printing, with lids, screw holes, splitting big parts
**VERIFIED** (layerling.com, fetched today). The page says "CAD for 3D printing, right in your browser", "Free, no account, no installation", "lids that snap or latch", "threads (metric, UNC/UNF, G and NPT), screws, nuts and tapped holes", and "split or stretch it at a plane".
Source: https://layerling.com
OPTIONAL: the script says "Layerling works the same way". Layerling also has sketching and other non-primitive tools, so "works a lot like that" is safer:
> Layerling works a lot like that, but it's made for 3D printing, with tools for things like lids, screw holes and splitting big parts.

### 9. Fusion free personal license; Onshape free plan is public; Blender free and suited to organic shapes
**VERIFIED.**
- Fusion for personal use is still free (Autodesk, Feb 2025). It's limited to home, non-commercial use under USD 1,000 a year in revenue, with reduced features. https://autodesk.com/support/technical/article/Fusion-360-Free-License-Changes , https://www.autodesk.com/products/fusion-360/personal.html
- Onshape Free: "All Onshape Documents are accessible to the public", and it's for non-commercial use. https://onshape.com/en/pricing , https://cad.onshape.com/help/Content/plansfaqs.htm
- Blender is free and open source and widely used for sculpting.

SHOULD FIX (missing qualifier): both free plans are non-commercial. That matters to viewers who might later sell prints. The channel rule says don't add selling warnings unless the video is about selling, so a short neutral qualifier keeps it accurate without a warning:
> Fusion has a free license for personal, non-commercial use, and Onshape has a free plan, but anything you make on the free plan is public.

### 10. Most free CAD programs can import an STL; STL is the usual download format
**SHOULD FIX (partly out of date).** Tinkercad imports STL, OBJ and SVG but **not 3MF**. MakerWorld's main downloads are 3MF, and 3MF is now common on Printables too. STL import is near universal, but in Fusion and Onshape an STL comes in as a mesh that is awkward to edit.
Sources: https://en.wikipedia.org/wiki/Tinkercad , https://www.digikey.com/en/maker/tutorials/2024/how-to-import-a-3mf-file-into-tinkercad , https://wiki.bambulab.com/en/makerworld/faq
Replacement (about the same length):
> Most free CAD programs can import an STL file, one of the two common download formats. The other is 3MF, and if your CAD tool won't open one, your slicer can export it as an STL.

### 11. Digital calipers cheap and more precise than a ruler
**VERIFIED.** A typical digital caliper reads to 0.01 mm with about 0.02 mm accuracy, against about 0.5 to 1 mm on a ruler.
Sources: https://all3dp.com/2/best-digital-caliper-micrometer/ , https://makezine.com/article/digital-fabrication/3d-printing-workshop/how-to-use-your-digital-calipers-7-tips/
No change needed.

### 12. Holes print smaller: nozzle squish makes lines wider than the outline; STL polygons; a few tenths of a mm of clearance
- **Polygon reason: VERIFIED.** The corners of an STL polygon sit on the circle and the flat sides sit inside it. https://forum.bambulab.com/t/did-you-know-printed-holes-can-come-out-smaller-than-designed/261780
- **Clearance: VERIFIED.** 0.1 to 0.2 mm per side, depending on the printer, is the usual starting point. A total of 0.2 to 0.4 mm fits "a few tenths". https://wiki.cci.arts.ac.uk/books/digital-fabrication-lab/page/design-the-clearance-and-tolerance
- **Squish reason: NEEDS FIX: MUST FIX (inaccurate mechanism).** Slicers already offset each outline by half the line width, so the line is not simply "wider than the outline". The causes that are actually documented are: filament shrinking as it cools pulls inward around a hole (the "rubber band" effect, worse with PETG), slight over-extrusion, and the squished line bulging a bit past where the slicer planned it. Bambu has a dedicated X-Y hole compensation setting for this reason. https://forum.bambulab.com/t/did-you-know-printed-holes-can-come-out-smaller-than-designed/261780 , https://wiki.bambulab.com/en/software/bambu-studio/xy-hole-contour-compensation , https://wiki.bambulab.com/en/knowledge-sharing/3d-prints-shrinkage

Replacement for the "two main reasons" line:
> There are two main reasons. As each line of filament cools, it shrinks a little and pulls inward, and around a hole the only place it can go is into the hole. And a round hole in an STL file is really made of lots of short straight edges, so it's a touch smaller than the circle you drew.

OPTIONAL extra line (adds length and is useful):
> Some slicers can also fix this for you. In Bambu Studio and OrcaSlicer, look for a setting called X-Y hole compensation.

Visual note: the cross-section showing "the squished line shown wider" should instead show the line pulling inward into the hole.

### 13. First layer: round separate strands = too high; rough ridged lines or scraping = too low; auto-level; skin oil; dish soap and warm water; hold by edges
**VERIFIED.** Prusa: too high gives round lines with gaps, too low gives lines squished flat with ridges between them. Bambu wiki: oils from your hands hurt adhesion, and warm water with dish soap is the recommended default cleaning.
Sources: https://help.prusa3d.com/en/article/first-layer-calibration_112364 , https://wiki.bambulab.com/en/filament-acc/acc/pei-plate-clean-guide , https://wiki.bambulab.com/en/general/textured-PEI-plate-not-working-as-expected
OPTIONAL: "Most newer printers level the bed for you" is true, but a wrong nozzle height (Z offset) can still happen. The existing line is fine as written.

### 14. Layers weakest; hook on its side; biggest flat face down; "Lay on face" tool
- **Weakest direction: VERIFIED.** Z strength can be around half of XY strength in FDM parts. https://formlabs.com/blog/isotropy-in-3d-printing-comparing-fdm-sla-sls/ , https://wiki.polymaker.com/the-basics/fun-3d-printing-facts/print-orientation-affects-strength
- **"Lay on face": VERIFIED for Bambu Studio and OrcaSlicer (shortcut F). PrusaSlicer calls it "Place on face".** https://wiki.bambulab.com/en/bambu-studio/skills , https://help.prusa3d.com/en/article/place-on-face-tool_1781 , https://all3dp.com/2/orca-slicer-tutorial/
- **"Lay it on its side": SHOULD FIX (ambiguous).** Guides use "on its side" for opposite things. Sovol, for example, says a hook printed "flat on its side" delaminates and that it's stronger "stood on edge". The script's idea (the hook's outline lies flat on the plate, so the layers follow the curve) is correct, but the words can be misread. https://www.sovol3d.com/blogs/news/why-do-3d-printed-parts-break-5-design-mistakes-that-affect-strength-and-durability
  Replacement:
  > Lay it down flat, so you'd see the whole hook shape looking down from above. Now the layers run along the hook instead of across it, so it's much stronger.
- **"Biggest flat face down": SHOULD FIX (framing).** This advice can clash with the strength advice just before it. Say which one wins:
  > Put the biggest flat face on the plate when you can. It sticks better, and it often means you don't need supports. But if the part has to hold weight, strength comes first.
- Slicer line: OPTIONAL, mention both names:
  > Your slicer can turn the model for you. Look for a tool called Lay on face, or Place on face in PrusaSlicer, then click the face you want on the plate.

### 15. PLA easiest, softens in a hot car
**VERIFIED.** PLA's glass transition is about 55 to 65 C, which is 130 to 150 F. Parked-car dashboards reach about 69 C (156 F) in tests, and higher in hot climates.
Sources: https://jlc3dp.com/blog/pla-temperature-resistance , https://qidi3d.com/blogs/print-lab/best-filament-car-interiors-abs-asa
OPTIONAL number on screen (F first per house style): "PLA starts to soften around 140 F (60 C)."

### 16. Filament absorbs moisture; wet = stringing, popping, weak; PETG and TPU fussier than PLA; sealed box with desiccant
**VERIFIED.** Sources agree on the symptoms and that PETG and TPU are more sensitive than PLA. Prusa lists TPU among materials that need drying more often.
Sources: https://wiki.polymaker.com/printing-tips/common-printing-issues/wet-filament , https://help.prusa3d.com/article/drying-filament_332092 , https://www.matterhackers.com/about/wet-filament-heres-how-to-fix-it
OPTIONAL (missing fact): a box keeps filament dry, but it won't dry filament that's already wet. Suggested add:
> If a spool is already wet, a box won't fix it. You'll need to dry it first, in a filament dryer or some printers' heated beds.
(Simpler alternative if you want to avoid the bed method: "...dry it first in a filament dryer.")

### 17. Failure triage: first layer, then filament, then settings
**UNVERIFIABLE as a ranking (it's the narrator's opinion), but it's reasonable advice.** Prusa itself says that if the first layer is right and adhesion still fails, look at a dirty sheet, then settings, then extrusion, which is in line with this order. https://help.prusa3d.com/en/article/first-layer-calibration_112364
OPTIONAL: present it as advice, which the script already does ("check things in this order"). "The first two cause more fails than you'd think" is fine as opinion.

## Other wording and framing

- Line 22 (MakerWorld "send straight to a Bambu printer"): fine.
- Line 27 ("A model made for a big printer won't fit on a small one without being split or scaled down"): fine.
- Line 35 (license): fine. Neutral, no selling warning. Good.
- Line 36 (slicer preview, floating part): fine. Optional: say "supports" so beginners connect the floating red bit to the fix: "...you'll see it here, and you can turn on supports, instead of finding out four hours into the print."
- Line 45 ("Fusion and Onshape are full CAD programs... sketch with exact dimensions"): fine.
- Line 55 ("Most free CAD programs can import an STL"): see claim 10.
- Line 62: see claim 12 (MUST FIX).
- Line 89 ("The default profiles are good"): fine as opinion.
- No em dashes found in narration. No "plastic" problem except line 62 ("so the plastic creeps into the hole"). House rule is to say filament; the replacement for claim 12 removes it. **SHOULD FIX (house style).**

## Important missing facts for a beginner video (pick what fits; each adds length)

1. **OPTIONAL: slicer hole compensation** (see claim 12). Practical and a natural lead-in to the fit test video.
2. **OPTIONAL: a box doesn't dry wet filament** (see claim 16).
3. **OPTIONAL: supports.** The preview section shows a floating overhang but never names the fix.
4. **OPTIONAL: stay nearby for first prints.** "Watch the first layer" covers most of it. One line about checking in during your first few long prints (spaghetti, blobs) would round it out, without turning into a fire-safety warning.
5. **OPTIONAL: Bambu Studio and OrcaSlicer have built-in calibration tests** (flow, pressure advance). Probably out of scope for week one. Skip unless you need length.

## Length note
All replacements are the same length or longer than the lines they replace, so the 8:10 floor is not at risk. The optional adds (hole compensation, wet-spool line, supports) put back about 10 to 15 seconds if needed.

## Summary

Counts: **MUST FIX 2**, **SHOULD FIX 6**, **OPTIONAL 10**. Verified with no change needed: 1, 2, 6, 7, 11, 13, 15, 16.

MUST FIX:
1. **Thingiverse owner (line 24 + visual card):** MyMiniFactory bought Thingiverse from UltiMaker in February 2026. Replace "run by UltiMaker" with "now run by MyMiniFactory", and change the card to THINGIVERSE · MYMINIFACTORY.
2. **Why holes print small (line 62 + visual):** "squishes each line a little wider than the outline" isn't accurate, because slicers already allow for line width. Use the cooling-shrink explanation (filament pulls inward into the hole). This also removes "plastic".

SHOULD FIX: Thangs is also a model site (4); add "non-commercial" for Fusion and Onshape free plans (9); STL plus 3MF, and Tinkercad can't open 3MF (10); "lay it on its side" is ambiguous (14); flat face down vs strength conflict (14); "plastic" becomes "filament" (62).
