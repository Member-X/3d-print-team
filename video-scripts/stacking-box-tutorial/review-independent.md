# Independent review: stacking-box-tutorial.md

Reviewed 2026-12-08. Script not edited. Narration count is **1,562 words**, which only just clears the ~1,550 floor. The fixes below add about 120 words net, so none of them takes the Long under the floor.

Sources checked: Layerling `messages.en.ts` (shell.stack*, lid.*, latch.*), `docs/guide/en/06-edges-and-hollowing.md` (lines 85, 140, 142, 144, 174), `cadShellGrid.ts:252` (dividers stop `stackRoom` below the rim), and the past scripts `layerling-bin-with-lid/layerling-lids-long.md`, `layerling-new-lid-features/layerling-new-lid-features.md`, `joining-printed-parts/joining-printed-parts.md` and `holiday-snack-tray/holiday-snack-tray.md`.

## Facts that check out
- Stackable: the foot is "narrower by the wall and 0.25 mm per side", it widens at 45 degrees above the foot, and the walls have to be straight (guide 06:85). The script's "wall's thickness plus a bit of play" is correct.
- Dividers in a stackable box stop below the rim, at `top - stackRoom` (cadShellGrid.ts:252). Correct.
- Push in lid with dividers: "one lip for each compartment" (guide 06:140). Correct.
- Labels: Outside cuts them into the top, "cut in, never raised" (guide 06:142). Correct.
- Stacking top: "the lid prints upright" (guide 06:144, lid.stackTopHint). Clips work with a stacking top, sliders don't. Correct.
- Latch shape: "Pins and clip", seam between the pins, Separate Parts gives three pieces (latch.bothHint). Correct.
- Dividers start at 1.2 mm, Even grid and By hand, Dividers as a loose insert, Matching stacking lid, Hollow foot, and Grip recess with a 45° ceiling. All match the app.
- Outro asks for like, share AND subscribe. Pass.
- No "plastic" anywhere and no em dashes in the narration. Pass.
- No selling or ownership talk. Pass.

---

## 1. Omissions

**1a. MUST FIX: the assembly line tells the viewer to clip the latches the wrong way (CHECK AND PRINT, line 132).**
The guide (06:174) says the clip "stays on the lid's pin and turns there, clicks onto the body's pin". The lid video said the same: "a small clip that stays on the lid, turns, and snaps over a pin on the bin". "Push the clips onto the lid's pins and the box's pins" reads as if both ends go on at the same time. "Flip each transport clip over its two pins" leaves out which pin the clip lives on.
- Replace: "Once it's printed, push the clips onto the lid's pins and the box's pins until they click. (pause) Then flip each transport clip over its two pins, and the stack lifts as one."
- With: "Once it's printed, snap one end of each lid clip onto the lid's pin. It stays there and turns. Put the lid on, swing the clip down, and press it over the box's pin until it clicks. (pause) The transport clips go the same way. Snap each one onto the orange box's pin, then swing it down and click it over the blue box's pin. To open one, pull its tab."

**1b. MUST FIX: elephant's foot can stop the foot from fitting.**
The play around the foot is only 0.25 mm per side (guide 06:85), and the foot is the first thing that prints. The first layers squish out wider (elephant's foot), and that can easily take up all of that room. The lid video already warned about this for lids ("that's often elephant's foot, the first layers squishing out wider, and your slicer has a setting to fix it"). This video needs the same warning, because a viewer whose boxes won't stack will blame the design. Bambu Studio and OrcaSlicer both have an "Elephant foot compensation" setting.
- Add after "That gap is the play, so it slides in easily after printing." (line 90):
- "It's only about a quarter of a millimeter on each side. So if your boxes won't drop into each other, check the bottom edge of the foot. If the first layers squished out wider, that's called elephant's foot, and your slicer has a setting to fix it, usually called elephant foot compensation."
- VISUAL: label "0.25 mm PER SIDE" on the Section view, plus a slicer card "ELEPHANT FOOT COMPENSATION".

**1c. SHOULD FIX: the slicer's "two walls" gets mixed up with the box's 2 mm wall, and the walls may print weak.**
The viewer just heard "Wall thickness, two millimeters", and then "two walls" means two slicer wall loops (outlines). Two 0.4 mm-nozzle loops are about 0.9 mm, so 15 % infill fills the rest of a 2 mm wall. Most slicers then fill it as gap infill or sparse infill, which makes thin walls weaker. Four or five loops make a 2 mm wall solid.
- Replace: "In PLA, with two walls and fifteen percent infill, Layerling's estimate for the whole set is about a hundred and ninety grams. Your slicer will give you the real number."
- With: "In PLA, with two wall loops, the outlines your slicer draws, and fifteen percent infill, Layerling's estimate for the whole set is about a hundred and ninety grams. Your slicer will give you the real number. For stiffer walls, you can raise the wall loops until the two millimeter walls print solid."
- Numbers card: "~190 g PLA · 2 wall loops · 15 % infill (estimate)".
- Note: line 5 says the design was "checked 2026-12-09", which is tomorrow. Confirm that the 190 g figure really came from the finished design.

**1d. SHOULD FIX: the stacking-top lid prints standing on six separate lips. Show that it works.**
The guide confirms the lid prints upright. Standing on one lip per compartment means the lid's plate has to bridge between the lips and overhang past them out to the rim. The script says "no supports". Before that claim goes in, run Print check on the lid (or slice it) and show the result on screen. If it flags an overhang, change line 108. No replacement text is needed if it comes out clean. Just add to the [VISUAL]: "Print check on the lid: no overhangs."

**1e. SHOULD FIX: the transport clips are a strength claim.**
"So you can pick it up and carry it" (hook) and "the stack lifts as one" suggest that two clips hold a bottom box full of screws. The lid videos avoided strength claims on purpose (new-lid-features line 7: "No claims about how strong or durable they are"). The 1a replacement already drops "lifts as one". Also add to MAKE IT YOUR OWN or CHECK AND PRINT:
- "If the bottom box is full of heavy stuff, carry the stack from underneath. The clips are there to keep it together, not to hold all that weight."

**1f. OPTIONAL: printer play.**
The lid video taught that the gap starts at your fit-test number once Printer play is set. "Fit stays on Normal, that's a two-tenths of a millimeter gap" doesn't mention this. See 6b.

**1g. OPTIONAL: Check clearance needs a selection.**
The tool says "Select two objects, or one with separate parts" (clearance.tooFew). Use: "I select everything and run Check clearance, which shows any parts that overlap or sit too close."

## 2. Framing

**2a. Title: OPTIONAL.** The video builds two boxes, a lid and transport clips, so "Box" (singular) undersells it. Suggest: "Build Stackable Organizer Boxes With Compartments and Latches (Free Layerling Tutorial)".

**2b. Hook payoff: pass.** The finished stack, the compartments, the latched lid and the clips are all shown and named by about 0:20.

**2c. Re-hook: SHOULD FIX, because it is used three times.** Line 81 calls the clips "my favorite bit", line 104 says "One more thing in this panel that I really like", and line 114 says "Now the part I like most". Repeating it weakens the promise.
- Line 104: replace "One more thing in this panel that I really like. Under Labels for the compartments, I can name every one." with "There's one more handy setting in this panel. Under Labels for the compartments, I can name every one."
- Line 114: replace "Now the part I like most." with "Okay, the clips I promised."

**2d. Every step can be followed: SHOULD FIX in two places.**
- Line 88, elevation: viewers don't know where the elevation field is. Replace "I'll put the elevation at about forty-one millimeters." with "In the elevation field, which is the height above the workplane, I type forty-one millimeters."
- Line 103, Fit: it comes straight after the latches, so it sounds like a latch setting. It is actually the lip's gap. Replace "Fit stays on Normal, that's a two-tenths of a millimeter gap." with "Fit stays on Normal. That's a gap of two tenths of a millimeter around the lid's lips, so the lid goes in without jamming."

## 3. Spoken English and AI tells

**3a. SHOULD FIX: "Here's" openers are stacked up (lines 19, 42, 66, 129).** These are the staged opener the owner bans.
- Line 42: "Here's what that does. The bottom of the box becomes a foot." → "That turns the bottom of the box into a foot."
- Line 66: "And here's a nice detail. Because this box is stackable, Layerling stops..." → "Because this box is stackable, Layerling stops..."
- Line 129: "Here's how it all goes on the plate." → "Now let's lay it all out on the plate."
- Line 19 ("Okay, here's the plan.") can stay as the only one left.

**3b. SHOULD FIX: "X, never Y" contrast (line 106).**
- "They're cut in, never raised, so the lid still prints flat and the next box still stands on it." → "The letters are cut into the lid, so the top stays flat and the next box still stands on it."

**3c. OPTIONAL: short dramatic lines.**
- Line 45: "That angle matters. It means the box prints..." → "Because of that angle, the box prints standing on its foot, with no supports at all."
- Line 119: "The trick is where it goes. The seam..." → "Where you put it is important. The seam..."

**3d. SHOULD FIX: US wording.** Line 90 "all round" → "all around". The VISUAL on line 37 says "colour", which should be "color" if it shows on screen.

**3e. OPTIONAL: gloss jargon once.**
- "flare" (line 44): "the wall flares back out, it widens again, to full size at forty-five degrees."
- "play" (line 42) first appears without a gloss. Use "plus a bit of play, a little spare room," (the same gloss as the lid video).

**3f. OPTIONAL.** Line 35 "so it's a box and not a sealed block" is a mild not-X contrast. Use "so the top stays open."

## 4. Behind the scenes, selling and numbers on screen
- No behind-the-scenes mentions. No selling. Pass.
- **SHOULD FIX: numbers on screen.** Add a label for each of these: "1.2 mm DIVIDERS" (line 65, currently not shown), "0.25 mm PER SIDE" (line 90, see 1b), "0.2 mm LID GAP" (line 103), "FOOT 4 mm" (line 43, the VISUAL only says "Foot height 4"). The VISUAL on line 124 says "Latch spacing 24", but the app label is **Pin spacing** (prop.latchSpacing). Fix the on-screen text.

## 5. Outro
Like, share and subscribe are all there. Pass.

## 6. Consistency with past videos

**6a. OPTIONAL: camera comparison wording.**
- This script, line 102: "These work like the clip on a camera battery cover."
- Lid video: "like the battery door on a camera". New lid features: "a clip, like on a camera's battery door".
- Replace with: "These work like the clip on a camera's battery door." Also consider using the lid video's description of the mechanism: "A clip stays on the lid, turns, and snaps over a pin on the box."

**6b. SHOULD FIX: Fit and Printer play.**
- This script: "Fit stays on Normal, that's a two-tenths of a millimeter gap."
- Lid video: "If you've measured your printer, the gap already starts at your number, so nudge that instead of clicking Normal."
- A viewer who followed the lid video and set Printer play will see a different number. Add after the 2d replacement: "If you've set Printer play from the fit test in my lid video, it starts at your number instead."

**6c. Consistent.** Dividers 1.2 mm (snack tray "one point two millimeters thick"), Even grid and By hand, the Latch shape and Separate Parts into three pieces (new lid features 4:25), clips printing on their side (lid video), and the 0.2 Normal fit all match. No PLA gram estimates in the lid or joining videos conflict with this one.

**6d. OPTIONAL: Latch shape location.** New lid features says the Latch shape is "in the shape library, under the enclosure shapes". Line 117 says only "In the shape library, there's a shape called Latch." Use: "In the shape library, under the enclosure shapes, there's one called Latch." That matches the earlier video and tells the viewer where to look.

## 7. Safety
No hazards like magnets, heat or food in this build. The only concern is the strength claim in 1e: a full box falling when a clip lets go, spilling screws, possibly onto feet. The line in 1e covers it.

## Priority list
1. MUST FIX: 1a (clip assembly) and 1b (elephant's foot plus the 0.25 mm on screen).
2. SHOULD FIX: 1c, 1d, 1e, 2c, 2d, 3a, 3b, 3d, 4 (labels and "Pin spacing"), 6b.
3. OPTIONAL: everything else.

Sources (web): [Stackable bins - parametric (Printables)](https://printables.com/model/633008-stackable-bins-parametric), [Stackable bin Gridfinity compatible (MakerWorld)](https://makerworld.com/en/models/1307122-stackable-bin-gridfinity-compatible-2x4x8). Stacking-lip fit problems are common in these stackable-bin listings. The elephant's foot advice comes from general slicer practice and matches what the channel's lid video already says.
