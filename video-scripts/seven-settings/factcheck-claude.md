# Fact-check: "The 7 Bambu Studio Settings Worth Changing" (Long)

Checked 2026-12-03 against:
- Bambu Studio installed profiles (`C:/Program Files/Bambu Studio/resources/profiles/BBL/process/`: fdm_process_common.json, fdm_process_single_common.json, fdm_process_single_0.20.json, "0.20mm Standard @BBL P2S.json"; filament `fdm_filament_common.json`, `Bambu PLA Tough @base.json`)
- Bambu Studio source (master): `src/libslic3r/PrintConfig.cpp` (labels, options, defaults, Simple/Advanced mode) and `src/slic3r/GUI/Tab.cpp` (which tab/section each setting sits in) — https://github.com/bambulab/BambuStudio
- UI strings in the installed `resources/i18n/*/BambuStudio.mo`
- Bambu Lab wiki, OrcaSlicer wiki, Prusa help/forum (URLs per item)

Script file was NOT edited.

---

## Summary of fixes

| # | Grade | Section | Problem |
|---|---|---|---|
| A | **MUST FIX** | Seam | The scarf setting is not called "Seam slope type" in the app. The label is **Scarf seam type**, and by default it is controlled **per filament**: in the process settings you have to tick **Override filament scarf seam setting** first. |
| B | **SHOULD FIX** | Setup (missing fact) | Ironing, scarf seam, wall generator, X-Y hole/contour compensation and elephant foot compensation are all **Advanced-mode** settings. Viewers in the default Simple view won't see them. |
| C | **SHOULD FIX** | Hole comp | The value is applied **per side**, so the hole diameter grows by **twice** the number. "0.1" means +0.2 mm on the diameter. |
| D | **SHOULD FIX** | Seam | "Nearest puts it wherever the nozzle is closest" is only half right. Nearest first looks for corners and only falls back to closest-to-nozzle. |
| E | **SHOULD FIX** | Ironing | "Curved and sloped surfaces don't get ironed" is wrong. They do get ironed; it just doesn't smooth them and only adds time (Bambu wiki). |
| F | OPTIONAL | Seam | "Random… so there's no line at all" is a bit strong. Say "no single line". |
| G | OPTIONAL | Wall gen | You can back up "Some people find Classic…" with Bambu's own reason: Classic has one seam per layer, while Arachne can break walls into pieces. |
| H | OPTIONAL | Hole comp | "squish" is not the cause Bambu gives. Bambu cites shrinkage as the filament cools. |
| I | OPTIONAL | Fuzzy skin | Point distance sets how far apart the random bumps are, not "how often it changes direction" (close, but looser). Fuzzy skin painting also exists; worth one line. |
| J | OPTIONAL | Print seq | The height limit only applies to parts printed *before* others. The last part can be full height. |
| K | OPTIONAL | Setup | PrusaSlicer has no separate hole compensation (only XY size compensation), and some names differ. |

None of these fixes shortens the script. A, B and C each add words.

---

## Claim-by-claim

### SETUP
**"These settings are in OrcaSlicer too, often under the same names, and PrusaSlicer has most of them."** — **VERIFIED (with nuance)**
- OrcaSlicer uses the same names: Seam position, Ironing type, Wall generator, X-Y hole compensation, X-Y contour compensation, Elephant foot compensation, Fuzzy skin, Print sequence. https://www.orcaslicer.com/wiki/print_settings/quality/quality_settings_seam , https://www.orcaslicer.com/wiki/print_settings/quality/quality_settings_precision
- PrusaSlicer has seam position (the option is called "Rear", not Back), scarf seams, ironing, Arachne ("Perimeter generator"), fuzzy skin, sequential printing ("Complete individual objects") and elephant foot. It has **no separate hole compensation**, only XY size compensation, which changes holes and outside together. https://forum.prusa3d.com/forum/prusaslicer/hole-size-compensation-parameter-in-prusaslicer-when/
- OPTIONAL (K) replacement: "These settings are in OrcaSlicer too, mostly under the same names, and PrusaSlicer has most of them, though a few go by different names there."

**"There's a setting in the same panel as number five that's already switched on"** — **VERIFIED.** Tab.cpp puts `elefant_foot_compensation` in Quality > Precision, the same section as `xy_hole_compensation`. fdm_process_single_0.20.json sets it to 0.15.

**MISSING FACT, SHOULD FIX (B): Advanced mode.** In PrintConfig.cpp, these settings are all marked `mode = comAdvanced`: `ironing_type`, `ironing_flow`, `seam_slope_type`, `override_filament_scarf_seam_setting`, `wall_generator`, `xy_hole_compensation`, `xy_contour_compensation` and `elefant_foot_compensation`. Bambu Studio hides them until the Advanced switch is on. Seam position, fuzzy skin and print sequence are Simple-mode settings. Viewers in Simple mode will not find five of the settings.
- Add after "…before you print anything." in SETUP:
  > "Quick tip before we start. Several of these settings only show up in Advanced mode, so flip the Advanced switch at the top of the print settings panel first. Otherwise you'll go looking for them and they won't be there."

### 1. SEAM POSITION
| Claim | Status | Source |
|---|---|---|
| Under Quality > Seam | VERIFIED | Tab.cpp: page "Quality", group "Seam", `seam_position` |
| Options Aligned (default), Back, Nearest, Random | VERIFIED | PrintConfig.cpp labels: Nearest, Aligned, Back, Random. Default `spAligned`. fdm_process_common.json `"seam_position": "aligned"` |
| Aligned stacks the seam in one line, often in a corner | VERIFIED | Bambu wiki: picks candidates (concave/convex corners first) "nearest to the start point of the previous layer. This will ensure the seam is mostly aligned" — https://wiki.bambulab.com/en/software/bambu-studio/Seam |
| Back puts it on the back; good for figures/signs | VERIFIED | Wiki: "The seam will be set behind the model… such as an Iron Man mask" |
| Nearest = "wherever the nozzle is closest" | **NEEDS FIX (D, SHOULD)** | Wiki: Nearest first tries concave, then convex non-overhang corners, and only falls back to the point "closest to the end of the previous print path" |
| Random scatters it, "no line at all", small bumps | Mostly VERIFIED; wording (F, OPTIONAL) | Wiki: "less uniform and less obvious… But it will cause some 'zits'" |
| Scarf seam called "Seam slope type" | **NEEDS FIX (A, MUST)** | PrintConfig.cpp: `seam_slope_type` label = **"Scarf seam type"** (options None / Contour / Contour and hole). "Seam slope" does not appear anywhere in the UI strings. |
| Scarf off by default | VERIFIED | `seam_slope_type: none`. Filament `filament_scarf_seam_type: none` in fdm_filament_common.json and Bambu PLA Tough |
| Where it lives | **NEEDS FIX (A)** | Wiki: "Starting from version 1.10, you can set whether to enable scarf seams for each filament in the filament settings… To enable the scarf seam, go to Quality then enable Override filament scarf seam setting. This will display additional settings including the Scarf seam type." Tab.cpp also has a "Filament scarf seam settings" group on the filament page. |
| Ramps the start and overlaps the end | VERIFIED | Wiki: reduces seams by overlapping start/end. Orca wiki: "smooth overlap between the start and end of each loop". "Scarf start height" setting = the ramp. |
| Best on smooth curved walls | VERIFIED | "Smart scarf seam application" (on by default): "Apply scarf joints only to smooth perimeters where traditional seams do not conceal the seams at sharp corners effectively." Orca: "Less effective on sharp corners" |
| Seam painting tool | VERIFIED | Wiki: "you can customize the seam position by manually painting". UI string "Seam painting" |

**Replacement lines**

(A, MUST FIX) Replace "Newer versions of Bambu Studio also have a scarf seam. It's called Seam slope type, and it's off by default." with:
> "Newer versions of Bambu Studio also have a scarf seam, and it's off by default. Normally it's set for each filament, in the filament settings. To switch it on for a print, go to the same Seam section, tick Override filament scarf seam setting, then set Scarf seam type to Contour."

Optionally add after "…a bit like a scarf joint in woodwork.":
> "Bambu Studio is also smart about it. By default it only uses the scarf on smooth walls, and leaves the seam in a sharp corner where a corner can hide it."

(D, SHOULD FIX) Replace "Nearest puts it wherever the nozzle is closest." with:
> "Nearest still looks for a corner to hide the seam in, but if there isn't one, it puts the seam wherever the nozzle is closest, which saves travel."

(F, OPTIONAL) Replace "And Random scatters it all over, so there's no line at all." with:
> "And Random scatters it all over, so there's no single line to spot."

### 2. IRONING
| Claim | Status | Source |
|---|---|---|
| Quality > Ironing | VERIFIED | Tab.cpp group "Ironing" on the Quality page |
| Off by default | VERIFIED | `ironing_type: no ironing` (profile + code default) |
| Default flow 10% | VERIFIED | `ironing_flow: 10%` (fdm_process_common.json, PrintConfig.cpp) |
| Option names "Topmost surface", "Top surfaces" | VERIFIED (exact) | PrintConfig.cpp labels: No ironing / Top surfaces / Topmost surface / All solid layer |
| What each does | VERIFIED | Wiki: "Top Surfaces: Iron all top surfaces… Topmost Surface: Iron only the highest top layer" — https://wiki.bambulab.com/en/software/bambu-studio/parameter/ironing |
| Adds time | VERIFIED | Wiki: "requires additional printing time… may add quite a bit" |
| Fills valleys, slow pass, small flow | VERIFIED | Tooltip: "using small flow to print on same height of surface again to make flat surface more smooth" |
| "Curved and sloped surfaces don't get ironed" | **NEEDS FIX (E, SHOULD)** | Wiki: "Ironing is only effective when the top surface is flat. On the curved top surface, ironing will not be able to smooth out the lines… but rather increase printing time." Each step of a curve or slope is a top surface, so with "Top surfaces" those steps do get ironed. |
| Does nothing for sides | VERIFIED | Wiki: "cannot iron the side of the model" |

(E) Replace "And it only works on flat tops. Curved and sloped surfaces don't get ironed, and it does nothing for the sides of the print." with:
> "And it only really works on flat tops. On a curved or sloped top it can't smooth out the steps between layers, so it just adds time, and it does nothing for the sides of the print."

Missing fact (OPTIONAL): the Bambu wiki warns that the slow, low-flow pass can cause heat creep clogs with PLA/PETG/TPU, and that the nozzle rubbing can knock loosely stuck parts off the plate.

### 3. TOP SHELL LAYERS
| Claim | Status | Source |
|---|---|---|
| Pillowing explanation (top layers bridge infill gaps, first ones sag) | VERIFIED | Prusa: "The top solid infill is essentially bridging over the infill pattern. This can be counteracted by simply increasing the number of solid layers" — https://help.prusa3d.com/en/article/layers-and-perimeters_1748 |
| Strength > Top/bottom shells | VERIFIED | Tab.cpp: page "Strength", group "Top/bottom shells" |
| 0.20 Standard = 5 top layers or 1.0 mm, whichever is thicker | VERIFIED | fdm_process_single_0.20.json: `top_shell_layers 5`, `top_shell_thickness 1.0`. Tooltip: "The number of top solid layers is increased when slicing if the thickness calculated by top shell layers is thinner than this value". So "whichever is thicker" is the right rule (at 0.2 mm both give 1.0 mm). |
| Try 6–7 | VERIFIED (reasonable advice) | Prusa: increase solid layers |
| More infill helps | VERIFIED | Prusa help suggests denser infill under the top (modifier). Forum: adaptive cubic / higher %. |

No changes needed. Missing fact (OPTIONAL): poor cooling also causes pillowing (a hot top layer sags more), so check the part fan isn't turned down.

### 4. WALL GENERATOR
| Claim | Status | Source |
|---|---|---|
| Under Quality | VERIFIED | Tab.cpp group "Wall generator" on Quality |
| Default Classic in Bambu Studio | VERIFIED | fdm_process_common.json `"wall_generator": "classic"`. (The code's own fallback default is Arachne, but every BBL profile inherits Classic.) |
| Classic = constant width, gaps/filler on thin features | VERIFIED | Tooltip: "Classic… constant extrusion width and for very thin areas is used gap-fill. Arachne engine produces walls with variable extrusion width". Wiki: small parts "too small to generate a closed wall loop, resulting in missing parts" — https://wiki.bambulab.com/en/software/bambu-studio/wall-generator |
| Arachne varies width, good for text/thin detail | VERIFIED | Same sources |
| Preview line-width view shows colors | VERIFIED | Bambu Studio preview has a "Line Width" view type (UI strings "Line Width", "Line Width (mm)") |
| "Some people find Classic gives more even outer walls on simple boxy parts" | VERIFIED in substance (G, OPTIONAL upgrade) | Bambu wiki: "the classic wall path is of uniform width, so the surface quality will be better because it has only one seam per layer… In some cases, Arachne will generate discontinuous wall paths… [which] can affect the print surface quality" |

(G, OPTIONAL) Replace "Some people find Classic gives more even outer walls on simple boxy parts." with:
> "Bambu's own guide says Classic can give a cleaner surface on simple parts, because each wall is one unbroken loop with one seam per layer, while Arachne sometimes splits walls into pieces."

### 5. X-Y HOLE COMPENSATION
| Claim | Status | Source |
|---|---|---|
| Quality > Precision, default 0 | VERIFIED | Tab.cpp; `xy_hole_compensation: 0` |
| Positive enlarges holes | VERIFIED | Tooltip: "Positive value makes holes bigger" |
| STL facets sit inside the true circle | VERIFIED (geometry) | Tessellated vertices sit on the circle, so the flat facets cut inside it and shrink the hole (chordal error). See e.g. https://re3d.zendesk.com/hc/en-us/articles/360037709111-Dimensional-Accuracy |
| "Add a little squish" | Loose (H, OPTIONAL) | Bambu wiki gives "Material shrinkage, filament contracts as it cools. This can make holes smaller." — https://wiki.bambulab.com/en/software/bambu-studio/xy-hole-contour-compensation |
| 0.05–0.1 mm start | Reasonable, but **missing per-side fact (C, SHOULD)** | Wiki: "The hole diameter will increase by twice the compensation value" |
| Contour compensation does the outside | VERIFIED | Wiki: "Adjusts the outer contour… while keeping hole sizes unchanged" |

(C, SHOULD FIX) Replace "Start small. Something like zero point zero five or zero point one millimeters is a sensible first try." with:
> "Start small. Something like zero point zero five or zero point one millimeters is a sensible first try. The number is added all the way round the hole, so the hole gets twice that much wider. Zero point one makes a hole about zero point two millimeters bigger across."

(H, OPTIONAL) Replace "Add a little squish from the printing, and…" with:
> "Add a little shrinking as the filament cools, and…"

Missing facts (OPTIONAL):
- It only works on holes that are closed loops in each layer, so vertical holes. A sideways hole through a wall is not compensated (wiki).
- The same Precision section has **Auto circle holes-contour compensation**, which sizes round holes and pegs automatically, but only for some Bambu filaments — https://wiki.bambulab.com/en/software/bambu-studio/manual/auto-circle-contour-compensation

### 6. FUZZY SKIN
| Claim | Status | Source |
|---|---|---|
| Under Others | VERIFIED | Tab.cpp: Others page, "Special mode" group. Wiki: "Global > Others > Fuzzy Skin" — https://wiki.bambulab.com/en/software/bambu-studio/parameter/fuzzy-skin |
| Off by default | VERIFIED (nuance) | Default option is **"None(allow paint)"**: no fuzzy skin unless you paint it on. There's also a separate "Disabled" option. |
| Contour / Contour and hole / All walls | VERIFIED (exact labels) | PrintConfig.cpp enum labels |
| Thickness default 0.3 mm, how far it moves in/out | VERIFIED | `fuzzy_skin_thickness 0.3`; tooltip "The width within which to jitter" |
| Point distance "how often it changes direction" | Loose (I, OPTIONAL) | Tooltip: "The average distance between the random points introduced on each line segment" (default 0.8 mm) |
| Only walls; tops/bottoms stay smooth | VERIFIED | Wiki: "top and bottom surfaces do not show the fuzzy skin effect" |
| Hides layer lines, grippy | VERIFIED (common knowledge, consistent with wiki "rough look") | |

(I, OPTIONAL) Replace "Point distance sets how often it changes direction." with:
> "Point distance sets how far apart the little bumps are. A smaller number gives a finer, denser texture."

Optional addition (fits with the wrap-up's per-part tip): "And Bambu Studio has a fuzzy skin painting tool too, so you can brush the texture onto just a handle or a grip."

### 7. PRINT SEQUENCE
| Claim | Status | Source |
|---|---|---|
| Default By layer | VERIFIED | `print_sequence: by layer`; wiki "by layer, the default print sequence" — https://wiki.bambulab.com/en/software/bambu-studio/sequent-print |
| Under Others | VERIFIED | Tab.cpp: Others > Special mode (it's also in the plate's Plate Settings) |
| Option name "By object" | VERIFIED | Enum labels "By layer" / "By object" |
| Less travel / stringing | VERIFIED | Wiki: "Print-by-object can reduce stringing and oozing caused by traveling between models" |
| Spacing and height limits; Bambu warns | VERIFIED | Wiki: spacing must exceed `extruder_clearance_max_radius`; "An error message will be popped up…" and a height circle is drawn |
| "can't be very tall" | Slightly incomplete (J, OPTIONAL) | Wiki: the last object printed only needs to be under the printable height |

(J, OPTIONAL) Replace "so the parts need space between them and can't be very tall." with:
> "so the parts need space between them, and the ones printed first can't be very tall. Only the last part can go to full height."

### THE ONE ALREADY ON
| Claim | Status | Source |
|---|---|---|
| Elephant foot compensation in Precision | VERIFIED | Tab.cpp. Wiki: "Process → Quality → Precision → Elephant foot compensation" — https://wiki.bambulab.com/en/software/bambu-studio/parameter/elephant-foot |
| 0.15 mm in 0.20 Standard | VERIFIED | fdm_process_single_0.20.json `"elefant_foot_compensation": "0.15"`. The common default is 0, so it is the 0.20 profile that switches it on. |
| Shrinks the first layer | VERIFIED | Tooltip: "Shrink the initial layer on build plate to compensate for elephant foot effect" |
| First layer squished wider | VERIFIED | Wiki definition |

Missing fact (OPTIONAL): Bambu's wiki says the right value changes with the build plate, and that a brim may look like it isn't touching the part in the preview because of this setting. That's normal.

### WRAP-UP
**Per-object settings via right-click in the object list** — **VERIFIED.** Bambu Studio's object list right-click menu has "Add settings" (UI string present). Per-object/modifier control is also confirmed by the fuzzy skin wiki ("you can use the modifier feature to apply the fuzzy skin effect to specific areas"). No change needed.

---

## Framing / wording notes
- Hook: "fix things the defaults can't" is fine. Thumbnail "STOP USING DEFAULTS" clashes a little with the narration's "the defaults are good", but it's acceptable clickbait framing.
- "Picture four small figures… with a string between every one of them" overstates it a little; stringing depends on retraction and filament. OPTIONAL: "with strings running between them".
- "one failure doesn't have to ruin the whole plate" is suitably hedged.
- Elephant foot reveal: accurate, and a nice payoff.

## Word count
The MUST/SHOULD fixes (A, B, C, D, E) add roughly 90–110 narration words in total and remove none, so the Long stays above the ~1,770-word floor.
