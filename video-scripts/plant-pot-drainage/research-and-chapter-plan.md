# Plant pot that doesn't leak: research + chapter plan (2026-11-19)

Status: PLAN ONLY. The script waits for the user's water test (test-pot/TEST-INSTRUCTIONS.md).
Format: Layerling demo Long (8:10+, voice ryan-uk-hd like the last two demos, ~1,600-1,700 words) + 3 Shorts.
Footage: Layerling via layerling-recorder, the user's test clips, and NEW: the P2S camera recorded from this PC
(layerling-recorder/p2s-cam.sh, Bambu Studio "Go Live") for real printing B-roll and a timelapse of the pot.

## Research notes (to be fact-checked again when scripting)

Why pots need drainage
- Roots need air as well as water; standing water fills the air pockets in the soil and leads to root rot, which plants rarely recover from. [Gardening Know How](https://www.gardeningknowhow.com/special/containers/do-pots-need-drain-holes.htm), [House Digest](https://www.housedigest.com/957377/what-is-proper-drainage-and-why-is-it-so-important-for-houseplants)
- Water running out the bottom also flushes out salts that build up in the soil. (same sources)
- Saucers: tip out the water that collects after watering; a permanently full saucer brings the problem back. [Illinois Extension](https://extension.illinois.edu/container-gardens/container-drainage-options), [Well+Good](https://www.wellandgood.com/?p=800065)
- Gravel at the bottom is disputed: it can create a "perched water table" (wet layer sits higher). Say "debated", recommend holes instead. [Garden Ninja](https://www.gardenninja.co.uk/do-pots-need-drainage-holes-the-truth-about-plant-containers/), [Plant Addicts](https://plantaddicts.com/ultimate-guide-drainage-for-potted-plants/)
- No universal hole count; one hole can be enough for small pots. Don't invent a rule.

Why printed pots leak
- Round extruded lines stack like logs, leaving tiny gaps between layers. [Snapmaker](https://www.snapmaker.com/blog/3d-printing-watertight/), [All3DP](https://all3dp.com/2/watertight-3d-print-tutorial/)
- Fixes: more walls, hotter printing with thinner layers (better layer bonding), wider nozzle; the squished first layer is often the best water barrier. [Prusa blog](https://blog.prusa3d.com/watertight-3d-printing-pt1-vases-cups-and-other-open-models_48949/), [Creality](https://store.creality.com/blogs/basics/watertight-3d-printing)
- Sealing: epoxy or acrylic coats; acrylic fills gaps but not perfectly without several coats. [Prusa forum](https://forum.prusa3d.com/forum/english-forum-general-discussion-announcements-and-releases/recommended-sealant-for-3d-printed-plant-pots)
- Real-world caveat worth quoting carefully: a MakerWorld self-watering planter maker found matte PLA watertight but PETG-HF leaking after a few hours. Lesson: test YOUR print (our paper-towel test). Source to re-check (one maker's report, not a study): [MakerWorld model 999640](https://makerworld.com/models/999640)

Filament (must match which-filament-by-job; link it instead of re-explaining)
- That video said: outdoors in sun = ASA; PETG for shaded/covered spots; avoid PLA in sun (heat softens, sun wears it); planters need thicker walls, a sealed finish or a drain hole; freezing water in layer lines can crack parts. Keep every line consistent with this.
- PLA absorbs more water than PETG (vendor data sheet 0.6% vs 0.06%), but the "PLA rots in weeks/months" timelines come from one vendor blog that contradicts itself: don't use the numbers. [QIDI blog](https://qidi3d.com/blogs/print-lab/best-filaments-hydroponics)
- Growing herbs to eat: don't make food-safety claims; at most point to food-safe-filaments.

Self-watering (bonus chapter)
- Reservoir under the soil; water climbs into the soil by capillary action (wicking); soil stays moist, not soaked; needs a light mix and a first top-watering to start. [Root & Vessel](https://rootandvessel.com/blog/how-self-watering-planters-work), [Hunker](https://www.hunker.com/12572542/how-does-a-self-watering-planter-work/), [Wayfair guide](https://www.wayfair.com/sca/ideas-and-advice/guides/how-do-self-watering-planters-work-T20310)

Competition: a web search found plenty of printable planter MODELS (MakerWorld, Printables, Thangs) but no recent YouTube video showing the design decisions start to finish. That supports the user's hunch; a YouTube search by upload date before publishing would confirm it.

Layerling facts (checked on test files 2026-11-19)
- Vase shape: hollow body, wall + floor thickness, drainHoles + drainDiameter, floorSlope toward the holes, footHeight.
- Saucer (saucerMode schale): sized to the pot automatically, ribs hold the pot above the water, laid out ready to print.
- Hidden saucer (versteckt): needs a tall foot (15 mm worked; default said not possible).
- Self-watering insert (bewaesserung): can't be combined with the hidden saucer.
- Print check caught a real mistake: a 4 mm foot left the floor bridging ~70 mm over air (2,650 mm² of overhang). Removing the foot fixed it, since the saucer ribs already lift the pot. Good honest "the tool caught me" moment.

## Chapter plan (Long, target ~8:40)

| # | Chapter | What's on screen | Point |
|---|---|---|---|
| 0:00 | Hook | The user's real pour: water streams out of the holes into the saucer, then the dry paper towel | Open question: "Which part of a printed pot is the one that actually leaks?" (answer: usually the saucer, not the pot) |
| ~0:35 | Why pots need holes | Motion graphics: roots, air pockets, root rot, salt flush; "gravel? debated" card | Holes first, decoration second |
| ~1:35 | Why printed pots leak | Close-up of layer lines like stacked logs; P2S camera footage of the first layer going down | Layer gaps; walls, temperature, first layer |
| ~2:45 | Build the pot in Layerling | Vase shape, profile wider at the top, hollow, wall 2 mm, floor 2.4 mm | A shape the plant can slide out of later |
| ~3:50 | Drainage done right | 5 holes, floor slope; then the foot mistake and the print check's overhang warning | The tool caught it; the fix |
| ~4:45 | Mid-video re-hook | "The saucer turned out to be the part worth testing" | keeps viewers for the test |
| ~4:50 | The saucer | Auto-sized saucer, ribs, the gap | Saucer must be watertight; empty it after watering |
| ~5:50 | Which filament | Short recap + link to which-filament-by-job | PETG indoors/shade, ASA in sun, PLA's weak spots |
| ~6:40 | The real test | Print timelapse from the P2S camera, the leak test, the pour | The payoff, real results only |
| ~7:40 | Bonus: hidden saucer + self-watering | Hidden saucer in the foot; self-watering insert, wicking diagram | Options, and the one combination that doesn't work |
| ~8:20 | Payoff + outro | Answer the open question, recap checklist; like, share, subscribe | |

## Three Shorts (ideas)
1. "Where the water goes": the pour, holes, saucer, dry towel (best real footage).
2. "Layerling caught my mistake": the foot, the 70 mm bridge warning, the fix.
3. "Hidden saucer / self-watering in one click": the Layerling options, ending on the real pot.

## Footage to collect
- From the user: pour clip, paper-towel result, photos (TEST-INSTRUCTIONS.md).
- From the P2S camera: timelapse of the pot printing (p2s-cam.sh lapse, one frame every 10 s) plus a few real-time clips (first layer, drain holes forming). Needs Bambu Studio open with Go Live on while it prints.
- From Layerling: recorder session (like pip-long.mjs) once the script is final.
