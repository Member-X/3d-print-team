# Fact check: Your First Week With a 3D Printer

Reviewed 19 December 2026. Scope: every [NARRATION] block and the proposed [VISUAL] content; setup metadata excluded. Sources below are web-checked primary documentation unless expressly identified otherwise. No slicer, printer, CAD workflow, or physical experiment was run.

## 1. Overall verdict

The script offers useful beginner advice, but it needs corrections to Thingiverse ownership, file compatibility, and the explanation for undersized holes. Several practical claims need narrower wording, particularly cross-site search, clearance, fit testing, cleaning, and strength. The basic CAD recommendations, first-layer illustrations, and dry-filament advice are substantially supported, with the qualifications below.

## 2. Findings, ordered by severity

### 1. Thingiverse ownership is out of date

**MUST FIX | OBSERVED FACT | Evidence: official company announcement.**

**Script, WHERE TO FIND MODELS:** “Thingiverse is the oldest of the big ones, and it's run by UltiMaker.” Visual: “THINGIVERSE · ULTIMAKER”.

**Why:** UltiMaker announced on 18 February 2026 that MyMiniFactory had acquired Thingiverse. Both narration and owner card are wrong for publication now. Its extensive catalog is supported; the assertion that older uploads “haven't aged well” is an editorial assessment, not a documented quality audit.

**Replacement:** “Thingiverse is now owned by MyMiniFactory. It has a huge back catalog, so check the photos, comments and printing instructions.”

**Visual:** Change the owner to MYMINIFACTORY.

**Sources:** [UltiMaker acquisition announcement](https://ultimaker.com/learn/myminifactory-acquires-thingiverse/); [MyMiniFactory's acquisition release](https://www.globenewswire.com/news-release/2026/02/12/3236986/0/en/myminifactory-acquires-thingiverse-world-s-largest-3d-printing-community.html).

### 2. Downloadable models and printer instructions aren't interchangeable

**MUST FIX | OBSERVED FACT | Evidence: manufacturer and slicer documentation.**

**Script, WHERE TO FIND MODELS:** “Its models download as normal files that work with any printer and slicer.” Also: profiles “you can send straight to a Bambu printer.”

**Why:** Printables serves multiple formats, including G-code. Geometry files still need a compatible slicer and preparation for the intended machine. G-code is printer-specific; 3MF projects can also import someone else's printer and material settings. MakerWorld's integrated printing claim is supported for compatible profiles, not every Bambu/profile combination. This distinction matters before a beginner starts a machine.

**Replacement:** “Printables is run by Prusa. Download a model and slice it for your printer. Ready-made G-code needs the right machine and settings.”

For MakerWorld: “It's built into Bambu Studio and Bambu Handy, with print profiles for compatible Bambu printers.”

**Visual:** Show model import and the selected printer, nozzle, material and plate. Don't imply that every downloaded file is ready to run.

**Sources:** [Printables introduction and file formats](https://blog.prusa3d.com/prusaprinters-org-is-now-printables-com-ultimate-database-of-3d-models-for-everyone_66880/); [Bambu's one-step printing explanation](https://blog.bambulab.com/makerworld-one-step-printing/); [PrusaSlicer import and project settings](https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761).

### 3. The hole explanation mistakes normal extrusion width for unaccounted overshoot

**MUST FIX | OBSERVED FACT | Evidence: slicer documentation and source code.**

**Script, WHY HOLES PRINT SMALL:** “There are two main reasons. The nozzle squishes each line of filament a little wider than the outline, so the plastic creeps into the hole.”

**Why:** Slicers model bead width and position perimeter paths accordingly. Normal bead flattening does not mean every path overruns the designed boundary. Shrinkage, flow error, curved-path deposition, faceting and mechanical errors can contribute; the cited documentation doesn't rank just two causes. STL faceting is real, but its effect depends on tessellation. For an inscribed polygon, the opening is smaller across flats, not uniformly smaller at every point.

**Replacement:** “Holes can print undersized for several reasons, including cooling shrinkage and extrusion errors. The slicer already allows for the width of each line. STL files also approximate circles with straight edges, which can narrow the opening. Finer exports reduce that error.”

**Visual:** Replace the universal squish diagram with separately labeled examples: EXTRUSION ERROR and COARSE STL. Show an inscribed polygon, with vertices touching the reference circle. Don't depict the nozzle center following the finished hole boundary.

**Sources:** [Slic3r dimensional errors](https://manual.slic3r.org/troubleshooting/dimension-errors); [Slic3r extrusion model](https://manual.slic3r.org/advanced/flow-math); [Perimeter generation source, external-width offset](https://github.com/slic3r/Slic3r/blob/master/xs/src/libslic3r/PerimeterGenerator.cpp).

### 4. Thangs' cross-site search claim needs updating

**SHOULD FIX | INTERPRETATION | Evidence: current official website; weaker, first-person forum report. Status: current cross-site capability UNVERIFIABLE from authoritative documentation found.**

**Script, WHERE TO FIND MODELS:** “Thangs is a search engine that looks across lots of sites at once.” Visual: “THANGS · SEARCHES MANY SITES”.

**Why:** The current site presents a model marketplace, memberships and its own catalog. A February 2026 user report says support confirmed removal of multi-platform search. That report is weaker evidence, not an independently authenticated company announcement. Older descriptions of external search do not verify present availability. The proposed replacement is directly supported by today's site without claiming an exact removal date.

**Replacement:** “Thangs has another catalog of models, including paid downloads and creator memberships. It's another place to look for something specific.”

**Visual:** THANGS · MODEL MARKETPLACE.

**Sources:** [Current Thangs website](https://thangs.com/); [user's report of contacting support, weaker forum evidence](https://www.reddit.com/r/3Dprinting/comments/1r36kx4/thangs_will_not_have_multiplatform_search_anymore/).

### 5. Free CAD plans have use restrictions as well as privacy restrictions

**SHOULD FIX | OBSERVED FACT | Evidence: official plan documentation and terms.**

**Script, PICK A FREE DESIGN TOOL:** “Fusion has a free license for personal use, and Onshape has a free plan, but anything you make on the free plan is public.”

**Why:** Onshape Free is for noncommercial projects, with public documents. Fusion personal use is a limited version for qualifying home-based, noncommercial work, with additional eligibility restrictions. “The free plan” also needs an explicit Onshape reference so viewers don't apply its public-document rule to Fusion.

**Replacement:** “Fusion's limited personal-use version is free for qualifying noncommercial work. Onshape Free is also noncommercial, and its documents are public.”

**Visual:** Add NONCOMMERCIAL to both; PUBLIC DOCUMENTS to Onshape. Keep detailed eligibility links in the description rather than reciting every license condition.

**Sources:** [Autodesk personal-use eligibility](https://www.autodesk.com/products/fusion-360/personal); [Onshape plans](https://www.onshape.com/en/pricing); [Onshape terms](https://www.onshape.com/en/legal/terms-of-use).

### 6. Define whether clearance means per side or across the diameter

**SHOULD FIX | CALCULATION | Evidence: Layerling documentation; independent arithmetic in section 4.**

**Script, WHY HOLES PRINT SMALL:** “make the hole a little bigger than the peg. A few tenths of a millimeter is a common place to start”. Visual: gap labeled GAP.

**Why:** This is a reasonable starting scale, but a diameter increase and a one-sided gap differ by a factor of two. Layerling's documented clearance enlarges the cavity on every side. Its lid presets likewise specify per-side clearance. The graphic must match the quantity viewers enter.

**Replacement:** “Leave a little clearance. In Layerling, start around two tenths of a millimeter per side, then test the fit.”

**Visual:** Label an arrow from peg surface to hole surface CLEARANCE PER SIDE. If showing diameter differences instead, label them explicitly and double the per-side value.

**Sources:** [Layerling Cut out clearance](https://layerling.com/guide/solids-and-holes.html); [Layerling lid clearance presets](https://layerling.com/guide/features.html).

### 7. A fit coupon measures a particular fit, not a printer-wide allowance

**SHOULD FIX | INTERPRETATION | Evidence: manufacturer design guidance and first-layer compensation documentation.**

**Script, YOUR FIRST DESIGN / WHY HOLES PRINT SMALL:** “Print just the part that has to fit, like a thin slice through the slot. It takes a few minutes and a few grams of filament.” / “A fit test print tells you how much yours needs”.

**Why:** A local coupon can assess clearance, but orientation, material, geometry and settings affect the result. A very thin slice can be dominated by first-layer expansion; shortening a long contact surface can also make insertion easier. It doesn't establish strength, full-depth fit or a universal machine correction. Time and mass are UNVERIFIABLE without the actual model and printing setup.

**Replacement:** “Print a small section first, using the final part's material, orientation and settings. It checks that local fit before you print everything.”

Later: “A fit test helps you choose clearance for this part and setup.”

**Visual:** Preserve the slot's printing orientation. Mark the tested dimensions and avoid presenting the coupon as proof that the whole part fits.

**Sources:** [Prusa design and tolerance factors](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135); [First-layer expansion and compensation](https://help.prusa3d.com/article/elephant-foot-compensation_114487).

### 8. “Thirty seconds” contradicts watching the whole first layer

**SHOULD FIX | INTERPRETATION | Evidence: manufacturer first-print guidance; no comparative failure dataset supplied or found.**

**Script, WHY HOLES PRINT SMALL:** “There's one more habit coming up that saves more failed prints than any setting, and it takes about thirty seconds.”

**Why:** The next habit is watching an entire first layer, whose duration varies with the job. Neither the fixed duration nor the superiority over every setting is established. First-layer monitoring itself is supported.

**Replacement:** “There's one more habit worth building from the start: stay and watch the first layer, however long that print takes.”

**Visual:** Don't add a 30-second countdown or leave before the layer finishes.

**Source:** [Prusa first-print guidance](https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761).

### 9. Automatic leveling doesn't establish that dirt caused the problem

**SHOULD FIX | INTERPRETATION | Evidence: manufacturer calibration and troubleshooting documentation.**

**Script, WATCH THE FIRST LAYER:** “Most newer printers level the bed for you, so a common cause is a dirty plate.”

**Why:** No defined market sample supports “most newer printers.” Mesh leveling compensates for measured bed variation; it doesn't rule out height, extrusion or other adhesion problems. The round-line and ridged-line examples are sound diagnostic clues, not exclusive diagnoses.

**Replacement:** “Automatic leveling helps with bed unevenness, but it doesn't rule out other problems. Check the plate, nozzle height and the recommended profile.”

**Visual:** Retain TOO HIGH / GOOD / TOO LOW for genuine examples known to have those conditions. Don't label arbitrary failures from appearance alone.

**Sources:** [Mesh leveling definition](https://help.prusa3d.com/glossary/mesh-bed-leveling_179832); [First-layer troubleshooting](https://help.prusa3d.com/article/first-layer-issues_1804); [First-layer calibration examples](https://help.prusa3d.com/article/first-layer-calibration-i3_112364).

### 10. Washing advice must identify the plate and include drying

**SHOULD FIX | OBSERVED FACT | Evidence: manufacturer maintenance documentation.**

**Script, WATCH THE FIRST LAYER:** “Wash the plate with dish soap and warm water now and then, and hold it by the edges.” Visual: plate at a sink.

**Why:** Soap and water are appropriate for various plates, but not a universal maintenance schedule. Prusa specifically treats washing its textured sheet as an occasional last resort and warns that the sheet isn't waterproof. Specify the removable sheet, let it cool and dry it before refitting. Finger oils compromising adhesion and edge handling are supported.

**Replacement:** “Follow your plate maker's cleaning instructions. If washing is recommended, remove the cooled sheet, wash it, dry it fully and handle the edges.”

**Visual:** Show only the removable sheet at the sink, then drying and refitting. No electrical bed assembly under water.

**Sources:** [Prusa textured-sheet care](https://help.prusa3d.com/article/textured-steel-sheet_196534); [Prusa first-layer cleaning guidance](https://help.prusa3d.com/article/first-layer-issues_1804).

### 11. The hook comparison needs a defined load and layer orientation

**SHOULD FIX | INTERPRETATION | Evidence: manufacturer mechanical-property documentation; demonstration absent.**

**Script, WHICH WAY UP:** “the joins between layers are the weakest direction” / “Lay it on its side ... so it's much stronger.” Visual: upright hook snapping, flat hook with layers along it.

**Why:** Direction-dependent strength is well supported for filament prints, but upright/sideways depends on the hook geometry and load. A drawing can't establish how much stronger this particular hook is. Layer planes remain parallel to the bed; individual perimeter paths may follow the hook's outline. Don't draw layer planes curving around a hook or change its use orientation between comparisons.

**Replacement:** “Filament prints tend to be weaker across layers. For this hook, lay its broad side flat so the load doesn't pull those layers apart.”

**Visual:** Show the build plate, layer planes, mounting points and load arrow. Label animation as an illustration; a measured strength claim needs matched physical tests.

**Source:** [Prusament PLA HS datasheet, Z-to-XY tensile-strength anisotropy](https://storage.googleapis.com/prusa3d-content-prod-14e8-wordpress-prusament-prod/2026/06/269cd3c8-prusament-pla-hs-technical-datasheet.pdf).

### 12. State the printer type and add a brief safety line

**SHOULD FIX | OBSERVED FACT | Evidence: NIOSH safety guidance and manufacturer documentation.**

**Script, SETUP / KEEP IT RUNNING:** General “3D printer” framing, with filament-specific advice throughout and no ventilation or hot/moving-parts caution.

**Why:** This is a filament-printer guide. Resin machines use different materials and workflows; even orientation advice differs. NIOSH identifies emitted particles and gases, hot surfaces and moving parts as relevant hazards. These are confirmed omissions worth a short line in a first-week guide, not grounds for adding a long safety lecture.

**Replacement:** Add near setup: “This guide is for filament printers. Use a well-ventilated space, and keep your hands clear of hot and moving parts.”

**Visual:** FILAMENT PRINTERS, with a suitable ventilated location. Keep hands away from the operating nozzle in first-layer footage.

**Sources:** [NIOSH safety guidance](https://www.cdc.gov/niosh/bulletin/2024/safe-3d-printing.html); [NIOSH exposure-reduction guidance](https://archive.cdc.gov/www_cdc_gov/niosh/newsroom/feature/2022print3D.html); [Different orientation considerations for resin](https://help.prusa3d.com/article/object-orientation_1658).

### 13. PLA's suitability is broader than its heat resistance alone

**SHOULD FIX | INTERPRETATION | Evidence: manufacturer material guidance.**

**Script, KEEP IT RUNNING:** “It's the easiest filament to print, and it's fine for most things around the house. Just keep PLA parts out of hot places”.

**Why:** PLA is well supported as a beginner material. “Most things around the house” has no defined basis and can imply suitability for food contact or heavily loaded functional parts. The car warning is sound, but heat isn't the only application constraint.

**Replacement:** “PLA is a good first filament for models and simple indoor organizers. Keep it out of hot places, and check suitability for food or loads.”

**Visual:** START WITH PLA is fine. Illustrate an organizer or decorative model, not a safety-critical bracket or food-contact item.

**Source:** [Prusa PLA uses and limitations](https://help.prusa3d.com/article/pla_2062).

### 14. Separate dry storage from drying a damp spool

**SHOULD FIX | OBSERVED FACT | Evidence: manufacturer storage and drying documentation.**

**Script, KEEP IT RUNNING:** “wet filament can string, pop and print weak ... A sealed box with a bag of desiccant works well.”

**Why:** The symptoms and storage recommendation are supported. The sequence can imply that a desiccant bag fixes an already damp spool. Manufacturer guidance distinguishes storage from active drying, with settings specific to the filament and spool.

**Replacement:** “Store dry filament sealed with fresh desiccant. If it's already damp, follow its maker's drying instructions before printing.”

**Visual:** KEEP IT DRY may stay. Add STORAGE beside the sealed box; don't animate it instantly removing moisture from a wet spool.

**Sources:** [UltiMaker drying versus storage](https://support.ultimaker.com/articles/Knowledge/1667412438817); [Prusa moisture guidance](https://help.prusa3d.com/article/drying-filament_332086).

### 15. Preview the toolpaths, and distinguish a floating island from a bridge

**SHOULD FIX | INTERPRETATION | Evidence: slicer documentation.**

**Script, PICK A GOOD DOWNLOAD:** “If part of the model is floating with nothing under it, or a wall looks paper thin, you'll see it here”. Visual: “a floating overhang highlighted in red”.

**Why:** The check is good, but the sliced preview can omit an unprintable thin wall entirely. Also, a supported-at-the-ends bridge can intentionally cross air; an isolated island cannot start there. Red may be an editor's highlight rather than an automatic failure classification in the selected slicer.

**Replacement:** “Slice it, then compare the preview with the model. Look for missing walls and isolated parts that would start printing in midair.”

**Visual:** Show an actual unsupported island, and compare a missing wall against the original model. Identify a manually added red highlight as an annotation.

**Sources:** [Prusa preview checks](https://help.prusa3d.com/article/first-print-with-prusaslicer-2-9_1753); [Thin walls and bridges](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135).

### 16. A model's intended printer doesn't determine whether it fits yours

**SHOULD FIX | INTERPRETATION | Evidence: slicer orientation and import documentation.**

**Script, WHERE TO FIND MODELS:** “A model made for a big printer won't fit on a small one without being split or scaled down.”

**Why:** A model made on a large machine may already fit a smaller one, or fit after rotation. Check the complete usable build volume, including height and added supports/brim. Scaling a functional model also scales its mating features.

**Replacement:** “Check the whole model in your slicer. Try rotating it if it doesn't fit. Splitting keeps its dimensions; scaling changes the fit too.”

**Visual:** Show the actual printer's build volume and orientation, not merely a top-down bed outline.

**Sources:** [Place on Face](https://help.prusa3d.com/article/place-on-face-tool_1781); [Slicer import, orientation and settings](https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761).

### 17. “Most models” free is an unsupported catalog statistic

**SHOULD FIX | INTERPRETATION | Evidence: official catalog and marketplace pages. Status: proportion UNVERIFIABLE.**

**Script, WHERE TO FIND MODELS:** “Most models on these sites are free to download.”

**Why:** Free files are plentiful, but no current, comparable denominator was found across all four services. Thangs prominently includes paid files and memberships. Say that free choices exist without asserting a majority on every site.

**Replacement:** “You'll find plenty of free downloads, alongside paid models and memberships.”

**Sources:** [Prusa's free Printables catalog description](https://www.prusa3d.com/p/prusaslicer/); [Thangs marketplace and memberships](https://thangs.com/).

### 18. Beginner predictions and failure rankings aren't established statistics

**OPTIONAL | INTERPRETATION | Evidence: troubleshooting documentation, but no population study or creator analytics. Status: frequency claims UNVERIFIABLE.**

**Script, SETUP:** “A new printer usually comes with a sample model or two ... they come out great” and “Most of what you print in the first month will be other people's designs”. **KEEP IT RUNNING:** “The first two cause more fails than you'd think.”

**Why:** These can work as conversational examples, but sample availability, successful results and first-month behavior aren't established across purchasers. The recommended troubleshooting order is advice, not a measured ranking of failure causes. A dirty plate, wet filament and wrong settings can also interact.

**Replacement:** “Maybe you've printed the supplied samples and now you're wondering what comes next. Downloaded designs are a useful place to start.”

For the closing troubleshooting line: “When a print fails, start with what went wrong. Check the first layer, the filament and the settings for that symptom.”

**Sources:** [Prusa symptom-based first-layer troubleshooting](https://help.prusa3d.com/article/first-layer-issues_1804); [UltiMaker moisture symptoms](https://support.ultimaker.com/articles/Knowledge/1667412438817). Neither establishes the script's frequency claims.

### 19. Photos of makes are useful evidence, not a verified best predictor

**OPTIONAL | INTERPRETATION | Evidence: platform documentation; no comparative predictive study.**

**Script, PICK A GOOD DOWNLOAD:** “The designer's own pictures are often renders, computer images that always look perfect” / “Lots of makes with real photos is the best sign you'll get.”

**Why:** Printables documents makes as photos of completed prints. That supports the advice, not the prevalence of designer renders or a ranking above all other evidence. Renders can show flaws too. A successful make doesn't prove matching dimensions, strength or compatibility with the viewer's setup.

**Replacement:** “Look for photos of actual prints, including the designer's. Renders show the design, but successful makes show that someone has printed it.”

**Visual:** Keep REAL PHOTOS and COMMENTS. Use genuine examples rather than graphics passed off as printed results.

**Source:** [Printables makes and model viewing](https://blog.prusa3d.com/prusaprinters-org-is-now-printables-com-ultimate-database-of-3d-models-for-everyone_66880/).

### 20. Name the STL tools rather than claiming a software majority

**OPTIONAL | INTERPRETATION | Evidence: official CAD documentation. Status: “most free CAD programs” UNVERIFIABLE as a market-wide proportion.**

**Script, YOUR FIRST DESIGN:** “Most free CAD programs can import an STL file ... You can add a hole, cut a slot, or put your name on it”.

**Why:** The named beginner tools support this practical workflow, but importing a triangle mesh isn't the same as recovering its original editable sketches. Capabilities and mesh limits vary. Onshape's documentation also distinguishes direct mesh editing from supported mixed mesh/solid operations, so a blanket claim that Onshape cannot modify an imported part would be wrong.

**Replacement:** “Tinkercad and Layerling can import STL models. Try adding a hole or your name. The mesh won't include the designer's original sketches.”

**Sources:** [Autodesk's Tinkercad STL-editing demonstration](https://www.autodesk.com/autodesk-university/class/Easy-and-Fun-Student-Projects-Using-Fusion-360-Tinkercad-and-More-2023); [Layerling mesh operations](https://layerling.com/guide/solids-and-holes.html); [Onshape mixed modeling](https://cad.onshape.com/help/Content/PartStudio/mixed_modeling.htm).

### 21. End-card wording differs from the supplied channel name

**OPTIONAL | INTERPRETATION | Evidence: supplied channel brief and public channel description.**

**Script, OUTRO visual:** “End card: The Layers Explained”.

**Why:** The brief calls the channel “Layers Explained,” as does its public description. Its handle/display-name styling includes “The,” so this isn't proof of mistaken identity; it is a branding consistency check.

**Replacement visual:** “Layers Explained”. No narration change needed.

**Source:** [Channel listing and description](https://www.youtube.com/channel/UCYe14pPKHVXUKBl13H_e3Lg).

## 3. Claims that check out

These are passes for the stated factual core, subject to the findings above. All rows are **OBSERVED FACT** unless marked otherwise.

| Claim or visual | Result and evidence type | Source URLs |
|---|---|---|
| MakerWorld belongs to Bambu and integrates with Bambu Studio and Handy | Supported. Manufacturer documentation; the compatible-profile qualification remains necessary. | [Bambu H2D manual, model resources](https://csm.bblcdn.com/hub/4668d0ca43994ff3bff4b37f1a65c2e7.pdf#page=35) |
| Printables is Prusa's platform; makes show printed models | Supported. Manufacturer/platform documentation. | [Printables introduction](https://blog.prusa3d.com/prusaprinters-org-is-now-printables-com-ultimate-database-of-3d-models-for-everyone_66880/) |
| Thingiverse is an old, extensive repository | Supported by its current owner's announcement. “Oldest” is also the owner's description, rather than an independently audited global ranking. | [MyMiniFactory announcement](https://www.youtube.com/watch?v=KXfxtiuZZ8s); [catalog in acquisition release](https://www.globenewswire.com/news-release/2026/02/12/3236986/0/en/myminifactory-acquires-thingiverse-world-s-largest-3d-printing-community.html) |
| A license can govern sharing an altered model | Supported. Creative Commons documentation explains attribution, noncommercial, share-alike and no-derivatives conditions. Free download doesn't mean unrestricted reuse. | [Creative Commons FAQ](https://creativecommons.org/faq/) |
| CAD means computer-aided design; Tinkercad is Autodesk's free browser tool using grouped solids and holes | Supported. Official documentation. | [CAD definition](https://www.autodesk.com/solutions/cad-software); [Tinkercad](https://www.tinkercad.com/); [Tinkercad glossary](https://ibles-content.tinkercad.com/FQ2/HOTN/J8AGQT3N/FQ2HOTNJ8AGQT3N.pdf) |
| Layerling is free, runs in a browser and offers shapes, cutting, lids, screw-hole features and splitting | Supported as documented capabilities, not independently executed workflows. | [Getting started](https://layerling.com/guide/getting-started.html); [features](https://layerling.com/guide/features.html); [free software FAQ](https://layerling.com/guide/faq.html) |
| Fusion/Onshape support dimensioned CAD workflows; Blender is free and useful for organic sculpture | Supported. Official documentation. The claimed steeper learning curve and recommended progression are INTERPRETATION, acceptable as advice. | [Fusion sketches](https://help.autodesk.com/cloudhelp/ENU/Fusion-Sketch/files/SKT-3D-SKETCH.htm); [Onshape CAD plans](https://www.onshape.com/en/pricing); [Blender sculpting](https://www.blender.org/features/sculpting/); [Blender licensing](https://www.blender.org/about/) |
| Calipers can resolve smaller dimensional differences than an ordinary ruler | Supported for appropriate instruments, not a guarantee about every cheap caliper. Manufacturer metrology documentation distinguishes resolution from accuracy. | [Mitutoyo accuracy guidance](https://www.mitutoyo.com/webfoo/wp-content/uploads/15003A.pdf) |
| Simple clips and hooks can be built by joining boxes and subtracting slots | Supported construction method, not proof that an unspecified design grips or bears a load. Official CAD documentation. | [Layerling solids and holes](https://layerling.com/guide/getting-started.html) |
| Good first layers have joined lines without gaps or ridges; high and low nozzle examples | Supported. Manufacturer documentation. Stopping a visibly failed print is reasonable INTERPRETATION. | [Prusa first-layer calibration](https://help.prusa3d.com/article/first-layer-calibration-i3_112364) |
| Poor adhesion can cause detachment and tangled filament; more contact area can help | Supported troubleshooting principles. The biggest face is a useful default, not a guarantee of best strength or no supports. | [Prusa first-layer issues](https://help.prusa3d.com/article/first-layer-issues_1804); [brim and preview guidance](https://help.prusa3d.com/article/first-print-with-prusaslicer-2-9_1753) |
| “Lay on face” exists; clicking a face can place it on the bed | Supported. Bambu source-code UI strings use “Lay on face”; Prusa documentation uses “Place on Face.” Match the label to the filmed slicer. | [Bambu UI source](https://github.com/bambulab/BambuStudio/blob/master/bbl/i18n/BambuStudio.pot); [Prusa tool](https://help.prusa3d.com/article/place-on-face-tool_1781) |
| PLA is beginner-friendly and can soften in hot conditions | Supported. Material documentation; no added numeric temperature is needed in narration. | [Prusament PLA beginner guidance](https://www.prusa3d.com/product/prusament-pla-prusa-galaxy-black-1kg/); [PLA limitations](https://help.prusa3d.com/article/pla_2062) |
| Moisture can cause stringing, popping and reduced mechanical properties; TPU and PETG can need drying | Supported. Manufacturer documentation. TPU's greater drying needs than PLA are explicit; susceptibility varies by formulation and conditions. | [UltiMaker symptoms](https://support.ultimaker.com/articles/Knowledge/1667412438817); [Prusa moisture guidance](https://help.prusa3d.com/article/drying-filament_332086); [Creality material-specific drying guidance](https://wiki.creality.com/en/filament-drying) |
| Use matching default profiles and change one setting at a time | Sensible INTERPRETATION. Controlled changes make attribution easier; documentation supports starting from a profile. “Defaults are good” applies to an appropriate profile, not arbitrary imported settings. | [Prusa first-print setup](https://help.prusa3d.com/article/first-print-with-prusaslicer-3-0-0_1079761) |
| Channel has Layerling coverage, a plate-cleaning video and a filament-by-job video | Their existence is supported by indexed primary channel listings. This doesn't verify the claimed demonstrations or final description links. | [Channel listing](https://www.youtube.com/channel/UCYe14pPKHVXUKBl13H_e3Lg); [recent Layerling video](https://www.youtube.com/watch?v=ghMNB2_hmtI) |

**Remaining editorial language, INTERPRETATION:** “good models,” “easiest free way,” “all worth bookmarking,” sticking with one tool, transferable learning, choosing a small useful first project, doing both downloading and designing, and learning from iteration are recommendations or judgments. They don't require scientific proof or a hedge on every line. The three tool columns are a suggested learning path, not mutually exclusive software categories: Layerling also has sketches and exact CAD features, and Blender isn't limited to organic work. Optional clearer column labels are START HERE / PARAMETRIC WORKFLOWS / SCULPTING.

**Remaining visuals, INTERPRETATION:** The opening CAD/search split, sample-print plate, download/design question cards, checklist, simple shape demonstration and final two-way card align with their narration. They contain no fixed dimensions, temperatures, percentages or angles to validate. Actual screenshots and footage weren't supplied; proposed graphics aren't evidence that a result occurred.

## 4. Calculations rechecked

**CALCULATION: clearance.** The script has no explicit peg diameter or clearance value beyond “a few tenths.” The following independent example illustrates finding 6, not an observed print:

- Let peg diameter be 10.00 mm and diameter difference be 0.20 mm. Hole diameter = 10.00 + 0.20 = **10.20 mm**. Centered clearance per side = (10.20 − 10.00) / 2 = **0.10 mm**.
- If the intended clearance is 0.20 mm **per side**, hole diameter = 10.00 + 2 × 0.20 = **10.40 mm**.
- Therefore the visual's one-sided GAP arrow must not be labeled with the diameter difference. Millimeters are appropriate here; no unit change is required.

**CALCULATION: polygonal hole.** For an ideal regular, inscribed, even-sided polygon with circle diameter D and n sides, across-flats opening = D × cos(π/n). For an illustrative 10.00 mm circle with 32 sides: 10 × cos(π/32) = **9.951847 mm**. Shortfall = 10 − 9.951847 = **0.048153 mm**. Across opposing vertices it remains 10.00 mm. This checks the geometric mechanism, not the actual STL or final hole; no segment count or export settings were supplied. [Slic3r documents the polygon approximation](https://manual.slic3r.org/troubleshooting/dimension-errors).

**CALCULATION: temperature format.** There are no numeric temperatures in the narration or visual directions, so there is no Fahrenheit-first violation. If adding the example from Prusa's PLA guidance, write **140°F (60°C)**: F = (60 × 9/5) + 32 = 108 + 32 = 140. This is an illustrative softening warning, not a universal safe-service limit. [PLA source](https://help.prusa3d.com/article/pla_2062).

**CALCULATION: chapter timing.** Heading starts convert to seconds as 0, 25, 55, 120, 185, 255, 315, 375, 435, 480, 530 and 555. Consecutive durations are 25, 30, 65, 65, 70, 60, 60, 60, 45, 50 and 25 seconds. Their sum is **555 seconds = 9 minutes 15 seconds**, the start of the outro, not the total runtime. Listed chapter timestamps agree with their headings; the setup heading is simply omitted from the chapter list. Runtime remains an estimate until narration and footage are timed.

**INTERPRETATION: other numbers and units.** “Forty spice racks” is a hypothetical example, not a demonstrated search count. “Dozens of choices” depends on the live query. “Four hours,” “a few minutes,” “a few grams,” and “thirty seconds” are unmeasured duration/material claims, not calculations with supplied inputs. The caliper overlay has no supplied value: use the recorded reading, show mm, and keep the CAD in the same units. No angles are specified; any hook graphic should use the bed as its fixed layer-plane reference.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS, UNVERIFIABLE:** The specific cable clip grips, the shelf bracket fits, or the hook is stronger in the illustrated orientation. Supply the actual geometry, material, settings and intended use. A strength comparison requires matched specimens, mounting and loading; a staged snap or animation establishes no strength ratio.
- **HYPOTHESIS, UNVERIFIABLE:** A particular coupon predicts the full part's fit. Test it in the same orientation and setup, then verify the complete mating depth and assembly. The coupon doesn't separately measure cooling shrinkage, extrusion error and mesh error.
- **HYPOTHESIS, UNVERIFIABLE:** The claimed test-piece time, filament mass, actual first-layer duration or amount of filament saved. A slicer estimate should be labeled as an estimate; elapsed-time and mass claims require actual measurements with the stated scope.
- **INTERPRETATION, UNVERIFIABLE:** The three proposed first-layer photographs really isolate nozzle height, or washing fixes the demonstrated failure. Known setup changes and before/after prints are needed to make those causal claims. Similar appearances can have multiple causes.
- **OBSERVED FACT about the supplied materials:** No CAD files, finished graphics, screen recordings, printer settings or print measurements were provided. Consequently the proposed Layerling operations, caliper number, preview highlight and menu click sequence were checked against documentation only.
- **INTERPRETATION, UNVERIFIABLE without creator records:** “The two questions I see most,” the exact fit-test video reference, the claimed outcomes of earlier videos, and whether every promised description/end-card link is present. Search confirms related channel videos, but the draft contains no destination URLs. A physical print cannot verify these publishing details; inspect the final links and creator records.
- **INTERPRETATION:** The calls to like, share and subscribe are requests, not testable technical assertions. “It really helps the channel” and “that second print teaches you more than any download will” are rhetorical judgments, not quantified performance claims.

**Finding totals: 3 MUST FIX, 14 SHOULD FIX, 4 OPTIONAL.**
