# Independent review: "Your First Week With a 3D Printer"

Script reviewed: `scratchpad/first-week/first-week-3d-printer.md` (not edited).
Narration word count: **1,612 words, about 8:16 at 195 wpm.** That is only about 20 words over the 8:10 floor, so the additions below matter for length as well as content.

Grades: **MUST FIX** (breaks a channel rule or is wrong), **SHOULD FIX** (a real gap or a clash with an earlier video), **OPTIONAL** (polish).

---

## 1. Omissions (checked against beginner guides from Creality, Tom's Hardware, MatterHackers and All3DP, plus MakerWorld's own tools)

**SHOULD FIX: the script never says what a slicer is.** "Your slicer" first comes up at 2:00 (PICK A GOOD DOWNLOAD) and is used five times. A week-one viewer may not know the word, and the channel rule is to explain jargon once.
Add before "Then, before you press print...":
> Your slicer is the program that turns a model into instructions for your printer, like Bambu Studio, PrusaSlicer or OrcaSlicer.

**SHOULD FIX: customizable models are missing.** They sit between downloading and designing, so they fit the video's open question. MakerWorld runs OpenSCAD models in the browser. A model uploaded that way gets a Customize button, and you can change its size or text and download your own version (sources: All3DP "Parametric Model Maker brings OpenSCAD to MakerWorld", MakerWorld forum).
Add at the end of WHERE TO FIND MODELS, after "Most models on these sites are free to download.":
> Some models on MakerWorld also have a Customize button. You type in your own size or text, and it builds a version just for you. It's a nice halfway step between downloading and designing.

**SHOULD FIX: supports and overhangs are only mentioned in passing.** "It often means you don't need supports" assumes the viewer knows what supports are. 7-print-fails already gives the rule (`video-scripts/7-print-fails/7-print-fails.md:80`: "anything leaning out more than about forty-five degrees needs support").
Add after "Put the biggest flat face on the plate when you can...":
> Supports are throwaway bits the slicer adds under parts that stick out into the air. A good rule of thumb is that anything leaning out more than about forty-five degrees needs them.

**SHOULD FIX: filament that is already damp.** "A sealed box with a bag of desiccant works well" only keeps dry filament dry. It doesn't dry a spool that is already wet. The P3C fact check flagged the same mix-up (`video-scripts/p3c-facts/factcheck-openai.md:99`, "Desiccant and active drying are not interchangeable"). 7-print-fails gives the fix (`7-print-fails.md:39`: "For PLA, that's around a hundred and twenty Fahrenheit, about fifty Celsius, for a few hours in a filament dryer").
Replace the last sentence of the filament paragraph with:
> A sealed box with a bag of desiccant keeps a dry spool dry. If one is already damp, dry it first. For PLA, that's around a hundred and twenty Fahrenheit, about fifty Celsius, for a few hours in a filament dryer.

**OPTIONAL: saving your own design.** The design chapters never say how a design reaches the printer. One line closes that gap (add to YOUR FIRST DESIGN, before the test-piece paragraph):
> When it's done, export it as an STL or 3MF file and open it in your slicer, just like a download.

**OPTIONAL: getting the print off the plate.** This is a common week-one question. One line in KEEP IT RUNNING would cover it:
> Let the plate cool before you take the print off. A flexible plate lets you bend it a little, and the print pops right off.

**OPTIONAL: remixes.** Most sites have a remix or derivative link, which ties in with "changing someone else's model". You could add "Check the license first, since some don't allow changed versions." This is not about selling, so it stays inside the channel rule.

## 2. Framing

**SHOULD FIX: the title promises something the script doesn't give.** "What I Wish I Knew" promises personal stories, and the narration has none. Inventing them is not an option. Pick one:
- Retitle: **"Your First Week With a 3D Printer: Where to Find Models and How to Make Your Own"** (matches the hook and the two questions), or
- Add one or two true, first-person "I wish I'd known" lines, only if the user gives real examples.

**OPTIONAL: give the answer a concrete trigger.** The open question is answered at 8:50 ("do both"), which is fine but soft. Add a rule viewers can use, after "...the ones that have to fit something in your home.":
> A simple rule: if ten minutes of searching hasn't found a part that fits, that's your sign to design it.

**OPTIONAL: chapter order.** The order (find → pick → design tools → first design → holes → first layer → orientation → upkeep → answer) works. The hole chapter's teaser carries viewers into the habit chapters. In real life a viewer prints downloads before designing, so WATCH THE FIRST LAYER could come right after PICK A GOOD DOWNLOAD. But the current order keeps the two big questions together and the payoff tidy. I would leave it.

## 3. Safety

- No child-safety lines and no selling assumptions. Good.

**SHOULD FIX: say "let it cool" for washing the plate.** Both earlier plate videos say to let the plate cool first and to dry it right away (`alcohol-plate-cleaning.md:35`: "Take the plate off the printer and let it cool... Dry it right away... most plates are steel underneath and can rust").
Replace "Wash the plate with dish soap and warm water now and then, and hold it by the edges." with:
> Once it's cooled, wash the plate with dish soap and warm water now and then, dry it right away, and hold it by the edges.

**OPTIONAL:** one line on staying nearby for the first few prints, matching 7-print-fails (`7-print-fails.md:81`, camera spaghetti detection). Add after "If the first layer looks wrong, stop the print...":
> And if your printer has a camera that spots failed prints, turn it on.

## 4. Spoken English and AI tells

**MUST FIX: the channel rule says "filament", not "plastic".** WHY HOLES PRINT SMALL: "so the plastic creeps into the hole."
> The nozzle squishes each line of filament a little wider than the outline, so the edge creeps into the hole.

**SHOULD FIX: "thirty seconds" clashes with an earlier video, and the claim is overblown.** "There's one more habit coming up that saves more failed prints than any setting, and it takes about thirty seconds." 7-print-fails says watching the first layer "only takes a minute" (`7-print-fails.md:81`).
> There's one more habit coming up that saves a lot of failed prints, and it only takes a minute.

**SHOULD FIX: sentences over about 25 words**
- Hook: "By the end, you'll know where the good models are, how to spot a bad one before you waste filament on it, and the easiest free way to design your first part." (32 words)
  > By the end, you'll know where the good models are and how to spot a bad one. You'll also know the easiest free way to design your first part.
- PICK A GOOD DOWNLOAD: "If part of the model is floating with nothing under it, or a wall looks paper thin, you'll see it here instead of four hours into the print." (29 words)
  > If part of the model is floating with nothing under it, or a wall looks paper thin, you'll spot it here. That beats finding out four hours into the print.
- OPTIONAL, SETUP: "Then one day you'll need a part that doesn't exist, like a bracket that fits your exact shelf, and that's when designing your own starts to make sense." (28 words)
  > Then one day you'll need a part that doesn't exist, like a bracket for your exact shelf. That's when designing your own starts to make sense.

**OPTIONAL: closer.** "That's normal, and that second print teaches you more than any download will." is a mild dramatic closer. A plainer version:
> That's normal. You'll learn a lot from fixing it.

Checked and clean: no em dashes in the narration, no "Here's the thing", no "not X, it's Y" lines, US spelling. The three-item lists (First / Second / Third, the three CAD columns) match real content, so they are fine.

**SHOULD FIX (voice): `STL` is not in `channel-playbook/tools/voice/pronunciations.json`.** It is spoken twice (and three times if the export line is added). Add `"STL": "S T L"` before voicing, and listen for "CAD" (it should come out as "cad"). PLA, PETG and TPU are already in the file.

## 5. Like-asks

- Early ask: "If this is already saving you some wasted filament, give the video a like..." sits at the end of PICK A GOOD DOWNLOAD, about 2:55. **Pass.** It lands after a payoff, as the rule asks.
- Outro: "give it a like, share it with someone who just got a printer, and subscribe". **Pass.** All three are there.

## 6. Consistency with past videos

| Topic | This script | Earlier video | Verdict |
|---|---|---|---|
| Plate cleaning | "Wash the plate with dish soap and warm water now and then, and hold it by the edges." | `alcohol-plate-cleaning.md:35` (cool plate, warm not hot water, dish soap not hand soap, dry right away); `bed-surfaces/youtube-description.md:33` ("warm water and dish soap... hold the plate by the edges"); `7-print-fails.md:71` (same) | Agrees. Add "once it's cooled" and "dry it right away" (section 3). Optional: "a quick alcohol wipe between washes", matching the alcohol video's "ladder". |
| Fingerprints / skin oil | "Fingerprints leave skin oil, and oil stops filament from sticking." | `alcohol-plate-cleaning.md:20`, `7-print-fails.md:71` | Agrees. |
| Fit gap | "make the hole a little bigger than the peg. A few tenths of a millimeter is a common place to start" | Layerling videos always give the gap **per side**. `layerling-lids-long.md:84`: "from five hundredths of a millimeter on each side, up to four tenths". `stacking-box-tutorial.md:90`: "a quarter of a millimeter on each side". Lid default 0.2 (`layerling-lids-long.md:80`). Print-in-place uses 0.4 (`print-in-place-hinges.md:76`) | **SHOULD FIX.** Without "on each side", viewers could read it as diameter, which is half the gap the earlier videos used. Replace with: "About two tenths of a millimeter on each side is a common place to start, but every printer is a bit different." |
| Holes print small | two reasons (squish, polygon edges) | `joining-printed-parts` fact check: holes "usually come out smaller than in CAD" (verified) | Agrees. **OPTIONAL addition (adds length):** the slicer fix from 7 Settings (`seven-settings.md:54`, X-Y hole compensation): "Your slicer can help too. Bambu Studio has a setting called X-Y hole compensation that makes every hole a little bigger. I covered it in my seven settings video." |
| Watching the first layer | "takes about thirty seconds" | `7-print-fails.md:81` "It only takes a minute" | **SHOULD FIX** (section 4). |
| First layer too high or too low | round strands = too high, ridged or scraping = too low | 7-print-fails (elephant's foot = too close) | Agrees. |
| PLA heat / car | "keep PLA parts out of hot places, like a car in summer, because it softens" | `which-filament-by-job` Short: "It softens around a hundred and forty Fahrenheit, about sixty Celsius"; the Long's visual: 140°F / 60°C; the Long's hook is the car mount | Agrees. **OPTIONAL (adds length):** "...because it starts to soften around a hundred and forty Fahrenheit, about sixty Celsius." (Fahrenheit first) |
| Moisture / PETG / TPU | "PETG and TPU are fussier about it than PLA. A sealed box with a bag of desiccant works well." | `bed-surfaces.md:55` (wet PETG strings, dry the spool); `7-print-fails.md:39, 89` (dryer 120°F / 50°C; "a sealed box with a bag of desiccant, or in a dryer") | Partly agrees. Add the dryer (section 1). |
| Layer strength / orientation | layers weakest, lay the hook on its side | `adaptive-layer-height.md:106` (layer bonding depends on temperature, cooling and filament); `joining-printed-parts.md:131` ("LAYERS ACROSS ✗ · LAYERS ALONG ✓") | Agrees. |
| Supports | not explained | `7-print-fails.md:80` (45°) | Add (section 1). |
| MakerWorld / Printables | as described | `alcohol-plate-cleaning.md:55` mentions Printables for free test models | Agrees. |
| Layerling | "made for 3D printing, with tools for lids, screw holes and splitting big parts" | lids, joining and split videos | Agrees. |
| Calipers | "digital calipers" | no clash found | Agrees. |

Fact checks from the web: MakerWorld is Bambu Lab's and is built into Bambu Studio and Handy. Printables is Prusa's. Thingiverse is UltiMaker's. Fusion is free for personal use, limited and non-commercial. Onshape's free plan makes documents public. All correct.
**SHOULD FIX:** Thangs is not only a search engine. It hosts uploaded models too, and its search also reaches other sites. Replace with:
> And Thangs hosts its own models, but its search also looks across lots of other sites at once, which helps when you're hunting for something specific.

### "Linked in the description": which video fits each link

| Script line | Best link (folder / video ID) | Notes |
|---|---|---|
| "I've made a whole series on it [Layerling]" | No Layerling playlist URL found in any description. The best beginner entry is `layerling-sketch-extrude-revolve` (4qt-lYVw6P4, "Draw Your Own Parts in Layerling"). Others: `layerling-bin-with-lid` (CsmECflPWLI), `layerling-star-lamp` (buwWRIzrt0c), `stacking-box-tutorial` (mjdVCZi1whg), `box-dividers-tutorial`, `shaped-boxes-lids`, `layerling-mold-and-die`, `layerling-stencil-bridges-support-rib`, `split-deep-dive` | Make or link a Layerling playlist if there is one. Otherwise link sketch-extrude-revolve. |
| "A fit test print... I showed one in Layerling" | `layerling-bin-with-lid` (CsmECflPWLI, "Every Kind of Lid...", FIT TEST chapter) plus the step-by-step Short `layerling-fit-test-where` (mPVuS5Y26lg) | Both are public according to uploaded.json. |
| "My plate cleaning video" | `alcohol-plate-cleaning` (mzi9-scMCAI, "Why Alcohol Alone Isn't Cleaning Your Build Plate"). Second choice: `bed-surfaces` (O5Py6rgCOsA) | Both uploaded.json files still say `"privacy": "private", publishAt: null`. **Check that they are public before linking.** |
| "My filament video" | `which-filament-by-job` (ZHXa13-CfIo, public) | |
| (if the hole-compensation line is added) | `seven-settings` (ZeKe61y7ERw, public) | |
| (optional) first-layer / drying reference | `7-print-fails`: no uploaded.json found in that folder, so there is no ID on file | |

The visual end card lists four links (Layerling series, plate cleaning, filament by job, fit test), which matches the narration.

## 7. Length

Currently 1,612 words, about 8:16 at 195 wpm. **SHOULD FIX: add, don't cut.** The additions above come to roughly 190 words:

| Addition | about +words |
|---|---|
| Slicer explained | 22 |
| Customize button | 40 |
| Supports, 45° | 30 |
| Damp filament → dryer | 30 |
| X-Y hole compensation | 35 |
| PLA 140°F / 60°C | 12 |
| Ten-minute rule | 20 |
| Export as STL/3MF (optional) | 18 |

That brings it to about 1,800 words, around 9:15, which matches the chapter list's estimated 9:15 outro and leaves room over 8:10. Do not shorten any chapter to make room. The sentence splits in section 4 keep the word count about the same.

---

## Summary

- **MUST FIX (1):** "plastic creeps into the hole" should say filament (channel rule).
- **SHOULD FIX:**
  - Explain what a slicer is.
  - Add MakerWorld's Customize button.
  - Explain supports and the 45° rule.
  - Damp filament needs a dryer (desiccant only keeps it dry).
  - "Let it cool, dry it right away" for plate washing.
  - Give the fit gap "on each side" (matches every Layerling video).
  - "Thirty seconds" becomes "a minute" (matches 7-print-fails).
  - Thangs also hosts its own models.
  - Title doesn't match ("What I Wish I Knew" has no personal stories); retitle.
  - Split two long sentences.
  - Add STL to pronunciations.json.
  - Make sure the plate-cleaning video is public before linking it.
  - Use the additions to get safely past 8:10.
- **Passes:** early like-ask at about 2:55; outro has like, share and subscribe; no child-safety or selling lines; no em dashes; the platform facts are correct.
