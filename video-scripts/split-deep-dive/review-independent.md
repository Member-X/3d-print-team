# Independent review: split-deep-dive.md (2026-12-19)

Checked against Layerling origin/main: docs/guide/en/05-solids-and-holes.md "## Splitting", apps/web/src/lib/messages.en.ts, and apps/web/src/lib/colorSplit.ts. Also checked against the channel's earlier scripts (joining-printed-parts, layerling-lids-long + fit-test Shorts, layerling-fit-test-where, name-ornament, printer-cost-per-year, slicer-time-estimate, shaped-boxes-lids).

Most of the script is accurate. Two lines are wrong against the app and need fixing (A1, A2). Two gaps a viewer will notice (B1, B2) are worth more than any of the style fixes.

---

## A. Factual errors (fix before voicing)

**A1. The By colour button is not "Split model".** Line 98 says "Split model, and the white letters come out as their own pieces". In By colour mode the button is **"Split by colour"** (`split.colorsApply`). The same goes for the [VISUAL] on line 100.
- Replace: "Click Split by colour, and the white letters come out as their own pieces, sitting in pockets in the tag."

**A2. The "turned ninety degrees" check is for rectangular plates, not square ones.** Line 75 says "On a square plate, it also tries the part turned ninety degrees." The guide says: "On a **rectangular** plate the part is also tried turned by 90°". On a square plate, turning the part changes nothing. The demo uses the P2S (256 x 256), so this can't appear on screen either.
- Replace: "If your plate isn't square, it also tries the part turned ninety degrees. If that needs fewer pieces, the panel tells you to lay them on the plate turned."
- [VISUAL]: either type a rectangular plate size for this one shot (for example 256 x 180, so the "Lay the pieces on the plate turned by 90°" line appears), or show it as a card only.

**A3. Minor wording against the docs:**
- Line 77 says "the status bar checks every piece again". Every piece is measured again, and the status bar reports the result. Replace: "Split model. Every piece gets measured again, and the status bar tells you if they all fit."
- Line 62 says "a row of interlocking teeth that runs straight through the plate". "Plate" sounds like the build plate. The docs say "straight through the thickness". Replace: "…a row of interlocking teeth that runs straight through the part, top to bottom."
- Line 86 says "…and the holes keep their size". The demo box has no holes. Either add a screw hole or slot to the demo box, or say "the other compartments and the rounded corners keep their size."

---

## B. Important omissions

**B1. The By colour letters have zero clearance (verify on a print, and tell viewers).** colorSplit.ts cuts each colour solid out of the body exactly ("every piece is the body's own surface (it is cut out of the body)"). Nothing in the code adds a gap. The color pieces "get no connectors" (docs) and no clearance. White letters printed to the exact size of their pockets usually won't press in, because of elephant's foot and over-extrusion. Line 98 promises "Each letter fits its own pocket". A viewer who tries it will find tight letters. Add one line. The suggested wording below keeps the length the same:
- "The pockets are the exact size of the letters, with no gap. So turn on elephant foot compensation in your slicer, and if they're still tight, sand the edges a little or print the letters slightly smaller."

This also points to the seven-settings video, which covered elephant foot compensation.

**B2. The channel already taught a simpler way to do this exact name tag.** name-ornament-long.md line 81 says: "Because the name is all on top, you don't need a multi-colour unit for this one. Add a filament change at the height where the letters start, and any printer can do it." The By colour demo is a flat tag with raised letters on top, which is the one case where a filament change at a set height is easier and needs no gluing. Regular viewers will notice. Fix the narration, and ideally the demo:
- Best option: demo a part where a height-based filament change can't work. For example, letters or a stripe on a *side* face, a two-color figure (painted head), or a logo with color on several sides. Paint > Fill on the side of a box works.
- Or keep the tag and add (after line 94): "If your second color is only on top, like raised letters, you don't need this. Add a filament change at the height where the letters start, like I did in my name ornament video. By colour is for when the colors sit side by side, or on the sides of a part."

**B3. Halves become plain meshes, so text and settings are lost.** The docs say: "The halves are plain meshes: settings such as a cylinder's sides or a text's lettering are gone, so set those first. Ctrl+Z brings the original back in one step." Three of the demos are text (WELCOME, the "2", the name tag) or a cylinder. Viewers will want to know this before they cut. Add in WHERE IT LIVES after line 28: "One thing to know before you cut: the parts become plain meshes, so you can't change their text or size settings afterwards. Finish those first. Control Z undoes the whole split."

**B4. The box lid has nothing holding it on.** The Pick face chapter cuts a 15 mm lid off a closed box. The two parts just sit on each other. A knowledgeable viewer will ask why you wouldn't use Lip, which the docs describe as "for hollow parts… a ring round the opening", or the Lid tool. Add: "Set Connectors to Lip before you split, and the lid gets a ring that pushes into the box. For a real lid with a hinge or latches, use the Lid tool from my every-lid video." Show Lip on the same box in a quick shot.

**B5. When to cut in Layerling rather than in the slicer.** Bambu Studio, OrcaSlicer and PrusaSlicer all have a Cut tool with Plug, Dowel and Snap connectors, and Bambu/Orca add a Dovetail cut mode. All of them make one plane per cut. The Bambu cut tool has also been reported to fail to add connectors on models larger than the build volume. Viewers will ask "why not just cut it in my slicer?" One line, for example at the start of FIT PRINTER or in WHERE IT LIVES: "Your slicer can make a single cut with pins too. Layerling adds a few things it can't: several pieces at once, a full grid that fits your plate, teeth, stretching, and splitting by color." This also strengthens the title's promise.

**B6. What teeth are for.** Triangle and square teeth don't hook, so the pieces still pull straight apart. Teeth add glue area and stop the pieces sliding along the seam. The script implies this ("Add a little glue") but never says why you would pick teeth over dowels. Replace line 64 with: "Teeth don't lock on their own. They give the glue more surface and keep the pieces from sliding, so run a little glue along each seam."

**B7. Smaller gaps (optional, if time allows):**
- Where to put a cut: on a flat area or along an edge or design line, so the seam hides, and away from thin details. Nothing in the script covers this, and it's the first tip most split tutorials give.
- An imported STL with openings gets capped automatically (docs). This could fit the Stretch STL section.
- Paint from a slicer that comes in with a 3MF isn't read yet. The docs say to paint in Layerling first. This matters for viewers who bring painted 3MFs to By colour.

---

## C. Framing

- **The title matches the content.** "One Tool, Four Jobs" maps to the Mode row (Split in two, Stretch, Fit printer, By colour). Pick face and Pieces sit under Split in two, which is fine.
- **The hook pays off**, including "the settings that make each one work".
- **The "second job" label is confusing.** The hook lists the jobs as cut, longer, too big, color, and the Mode row is Split in two, Stretch, Fit printer, By colour. But the chapters run Split in two, Pick face, Pieces, Fit printer, Stretch, By colour. Line 83 calls Stretch "the second job" right after the viewer has watched Fit printer. Keep the chapter order: it builds well from one cut to many cuts to a grid. Change the label:
  - Line 83: "Now the second job, and it's one of my favorites." becomes "Now a job that doesn't cut anything at all, and it's one of my favorites."
  - Hook line 20/21: reorder to match the chapters. "It cuts a part in two, at any angle. It chops a model that's too big for your printer into pieces that fit. It makes a part longer, without stretching the parts that should stay the same. And it splits a painted model into one piece per color…" Reorder the montage labels too: SPLIT IN TWO · FIT PRINTER · STRETCH · BY COLOUR (already in this order).
  - Outro lines 112 and 113 already list Split, Stretch, Fit, By colour. Reorder to match.
- **Title 2 doesn't fit the content.** "Too Big for Your Printer? Split, Stretch and Fit It" puts Stretch, which makes things bigger, under "too big". Suggest: "Too Big for Your Printer? Split It to Fit in Free CAD (and 3 More Tricks)".
- **The early like-ask** at 2:40 is inside the 2 to 3 minute window. Good.

---

## D. Spoken English and AI tells (with replacements, similar length)

| Line | Quote | Issue | Replacement |
|---|---|---|---|
| 18-19 | "Most people use the Split tool for one thing: cutting a model in half. But in Layerling… the same button has four jobs." | Setup-then-reveal contrast, and a colon in speech | "The Split tool in Layerling, a free CAD program that runs in your browser, does a lot more than cut a model in half. The same button has four jobs." |
| 38 | "Now the fun part." | Staged opener | "Next, the angle." |
| 39 | "It only changes the view, not the model." | "X, not Y" (mild) | "It only changes what you see. Your model stays the same." |
| 52 | "No sums needed." | British ("sums") and a one-line closer | "So you don't have to do any math." |
| 60 | "That's length, not weight, so a part that's thicker at one end won't give you equal amounts of filament." | "X, not Y" | "They match in length. If one end of the part is thicker, that piece still uses more filament." |
| 65 | "With plugs, a lip or a dovetail, the part that sticks out always goes on the half behind the plane's arrow, and the hole or groove goes in the other half." | 31 words | "With plugs, a lip or a dovetail, the part that sticks out goes on the half behind the plane's arrow. The hole or groove goes in the other half." |
| 65, 86 | "turns the plane round", "turns the arrow round" | British "round" | "turns the plane around", "turns the arrow around" |
| 71 | "Cutting into even pieces is fine for a long, flat part. But what about something that's too big in two directions?" | Rhetorical question, then answer | "Even pieces work well on a long, flat part. A part that's too big in two directions needs a different mode." |
| 73 | "It takes the plate size from the printer chosen in the design's settings, and works out the fewest pieces that fit, in X, Y and Z at the same time." | 30 words | "It takes the plate size from the printer in the design's settings. Then it works out the fewest pieces that fit, in X, Y and Z at once." |
| 74 | "If there's no printer in the settings, it uses the workplane instead, with no height limit, and you can type your own plate size for this one cut." | 28 words | "No printer in the settings? Then it uses the workplane, with no height limit. You can also type your own plate size for this one cut." Or, to avoid the question: "With no printer in the settings, it uses the workplane, with no height limit. …" |
| 61 | "The pieces are numbered along the cut, one of three, two of three, and three of three, so you know the order when you put them together." | 27 words, and a forced three | "The pieces are numbered along the cut, one of three up to three of three, so you know the order when you put them together." |
| 88 | "Cut just draws the plane's cut out, which would turn the pattern into long stripes. Pattern repeats it instead, so the ribs stay ribs." | Hard to follow spoken; cute closer | "Cut stretches the slice at the plane, so the ribs would turn into long stripes. Pattern copies the ribs instead, as many times as fit." |
| 89 | "And Replace does the opposite. It wipes a texture off over the length you set, so a plain ring comes back, without moving anything." | Not really "the opposite"; unclear | "Replace is for removing a texture. Put the plane on a smooth part, point the arrow at the texture, and set the length. That stretch comes back smooth, and nothing moves." |
| 99 | "tick the box underneath" | British "tick" (fixed to "check" in the fit-test Short review too) | "check the box underneath" |
| 107 | "It's a small print, and it can save you a big one." | Dramatic one-line closer | "It only takes a few minutes and a little filament, and it tells you if the fit is right before the big print." |
| 46 | "it means a lot to us" | One narrator on screen | "it means a lot to me" |

No em dashes, sales language, "Here's the thing" or inflated words found in the narration.

---

## E. Channel rules

- US wording: three fixes in D ("sums", "round" x2, "tick"). "By colour" is the app's label, so leave it on cards, and the voice reads it the same way.
- °F first: no temperatures in the script. OK.
- Outro has like, share and subscribe (line 115). OK. The early like-ask is at about 2:40. OK.
- Behind-the-scenes: nothing found. The stand-in STL is framed as "Say you downloaded…". OK.
- No child-safety lines. OK. No selling claims. OK. Narration says "filament", never "plastic". OK.
- Filament as pins: not narrated. In the Fit printer and Place by hand shots, make sure the "Filament as dowels (1.75 mm)" checkbox stays unchecked and isn't highlighted.
- Channel name: not spoken anywhere, which is fine. If you add one to the end screen, use "The Layers Explained".
- **"One nozzle" is the wrong way to describe who By colour is for.** Hook line 21 says "a printer with one nozzle and one spool". Outro line 113 says "By colour, for multi-color prints on a single nozzle". The earlier videos (printer-cost-per-year line 41: "the AMS, or any single-nozzle color changer"; slicer-time-estimate line 36: "more than one color on a single nozzle, with an AMS") already taught that AMS printers *are* single-nozzle multicolor printers. The app's own wording is "for a printer without a filament changer".
  - Line 21: "…so you can print it in several colors on a printer with no color changer."
  - Line 113: "And By colour, for multi-color prints without a color changer."

---

## F. Consistency with past videos

| This script | Earlier video | Verdict |
|---|---|---|
| L106 "For pegs, dowels and teeth, the clearance starts at point two millimeters." | Lids Long L42/79: "zero point two millimeters on each side"; fit-test Shorts: "per side"; field label "Clearance per side" | Add "on each side": "…the clearance starts at point two millimeters on each side." |
| L106 "If you've printed the fit test from my every-lid video, the panel starts from your printer's own number." | Joining L26: "split joints… start from your printer's own number"; fit-test-where: the fit test is under the gear > Workplane > Printer play | Consistent. Since a Short exists on where to find it, the [VISUAL] could show the gear > Workplane > Printer play path for one second. |
| L21/L113 "one nozzle", "single nozzle" | printer-cost L41, slicer-time L36 (AMS = single nozzle) | Conflicts. See E. |
| By colour name tag (letters on top) | name-ornament L81: filament change at height, any printer | Conflicts in practice. See B2. |
| L30 "The connectors, like dowels, dovetails and magnets, I covered in my joining parts video" | Joining covered dowels, plugs, dovetail, lip and magnets in depth | Good pointer. L65/66 re-explain plug/lip/dovetail sides and Place by hand. Neither was in the joining video, so it isn't a contradiction. Keep it short. |
| L76 "A peg or a tongue that sticks out of a piece counts toward its size" | Joining L43: plugs = "pegs stand right on one half" | Consistent. |
| L64 "Add a little glue along each seam" | Joining L41-42: superglue for PLA, epoxy for big joints | Could point to it: "…add a little glue along each seam. My joining video covers which glue to use." |
| L41 / L105 "lay it on its cut face" | Joining threads: "Split lengthwise and lay flat" | No conflict. Optional: mention that threads have their own one-click Split lengthwise and lay flat (joining video). |
| Shaped-boxes L98 used Split to cut a lid along each wall, then Group | No conflict. |

---

## G. Does each [VISUAL] show what's said?

- L37 "The arrow keys nudge it too": no key cap in the visual. Add arrow key caps.
- L40 "or press Enter": add an Enter key cap.
- L61 "numbered… one of three…": show the object list with "WELCOME (1/3)" to "(3/3)". "one Undo puts the whole thing back" is only a card. Show Ctrl+Z restoring the sign.
- L64 glue: no visual. Add card "GLUE ALONG THE SEAM".
- L65 Swap sides: **no visual at all**. Add a quick cut. For example, switch to Plugs, click Swap sides, and the pegs jump to the other half.
- L74 "no printer: uses the workplane": no visual. Add a card, or show the "No printer chosen…" line.
- L75 turned 90°: cannot appear on a P2S. See A2.
- L76 "connectors stay clear of the other cuts": add a close-up of the dowel rings sitting clear of the crossing plane.
- L86 "the holes keep their size": no holes in the demo. See A3. "Flip direction… grows the other way": no visual. Add the Flip direction click with the outline jumping to the other side.
- L96 "the color with the most area stays as the main part": show the list row "Colour 1 (what is left of the body)".
- L98: change "Split model" to "Split by colour" in the visual too.
- L99 checkbox: matches the label "Then cut pieces too large for the printer to fit". OK.
- Everything else matches.

---

## H. Length

Most of the replacements above are the same length or longer. B1, B2/B5 and B3 together add about 110 to 130 words (roughly +35 s), so the Long stays well above 8:10. If you add all of B, you could trim L66 (Place by hand) to one sentence to keep under about 9:30.

Sources: [Bambu Lab wiki: cut tool](https://wiki.bambulab.com/en/software/bambu-studio/cut-tool), [Prusa help: cut tool](https://help.prusa3d.com/article/narzedzie-przetnij_1779), [Bambu forum: connectors fail on oversized models](https://forum.bambulab.com/t/bug-cut-tool-fails-to-generate-connectors-on-oversized-models/263637), [Printago: cut in OrcaSlicer](https://printago.io/guides/orca-slicer-cut)
