# Independent review: layerling-lids-long.md

Reviewer: independent (not a fact-check). Script reviewed as it stands on 2026-11-14 (1,272 narration words: Part 1 82, Part 2 217, Part 3 973). The script was not edited.

I checked button labels and numbers against the Layerling source at `C:\Users\steve\layerling\apps\web\src\lib\messages.en.ts` and `lidTool.ts`, because the footage is a screen recording and the narration has to match what is on screen. Fit test holes (0.05 to 0.40, seven holes, 5 mm pin), click bump range (0.2 to 0.8), magnet sizes (6x2, 8x3, 10x3), magnet play 0.1, hinge pin 1.75, flush about 140 degrees, pivot about 95 degrees, teardrop holes and Print check behavior all match the app.

Overall: the build is clear, it has no ad lines to speak of, it uses no "plastic", needs no temperatures, has no em dashes, and the outro has like, share and subscribe. The three big problems are runtime, button names that don't match the screen, and a promise of "every kind of lid" that leaves several out. Fixing the third one also fixes most of the first.

---

## MUST FIX

### M1. It will run about 7:00, not 8:10+
On this channel, ryan-uk-hd at +10% runs about 3.4 to 3.6 words a second, pauses included. Adaptive Layer Height was 1,982 words in 9:09, and Which Filament by Job was 2,246 words in 11:08.
- Part 1: 82 words, about 0:24
- Part 2: fixed footage, about 1:50
- Part 3: 973 words plus 22 gaps of 0.35 s, about 4:40 to 4:55

Total: **about 6:55 to 7:10.** Hitting 8:10 needs **about 250 to 320 more words** in Parts 1 and 3. M3, S1, S2, S4 and S6 below add about 300 words, and every one of them is practical info a viewer would want, not padding. Re-time the voiceover after the edits before recording any Part 3 footage.

### M2. Narration names buttons that don't exist on screen
The fake cursor will click the real labels, and a beginner will look for the word they hear. These are the app's actual labels:

| Script says | Button reads |
|---|---|
| Cap / "the cap lid" | **Over the top** |
| Both | **Both sides** |
| Screw | **Screw on** |
| Screw in | **Screw in** (fine) |
| Slide | **Slide-in** |
| Pivot | **Pivot pins** |
| Tick Magnets | **Magnets in the corners** |
| hinge styles | the field is **Hinge type** |
| Tight / Normal / Loose | **Fit: Tight 0.1 / Normal 0.2 / Loose 0.3** (fine) |
| "Open the settings, find Printer play" | Printer play sits in the settings **under Workplane** |

Replacements:
- CAP LID, first line: "Next, the cap lid. In the Kind list it's called Over the top. Instead of a lip that goes inside, it has a rim that goes over the outside of the bin, like a shoebox lid."
- BOTH: "Or pick Both sides, and you get the lip and the rim together."
- MAGNETS: "Tick Magnets in the corners, and Layerling cuts a pocket for a round magnet in each corner of the rim..."
- HINGE STYLES: "There are three hinge types. Outside sits behind the bin... Pivot pins sets the lid inside the opening..."
- SLIDE LID: "For a pencil box, choose Slide-in."
- ROUND JARS: "Screw on makes a cap that screws on like a jar's..."
- FIT TEST: "Open the settings, and under Workplane, find Printer play. Click Make fit test."

### M3. "Every kind of lid it can make" isn't paid off
The promise says "every kind of lid", but the app also has a **Flat** lid type, a **Handle** option (Pull tab or Finger notch), **Flip-top** for caps, and **Tether** for screw and bayonet caps. Viewers who open the Lid panel will see them right away, and a push-in lid with no way to grab it is the first thing a beginner runs into. Either soften the promise ("every main kind of lid") or, better, add these. The extra words are needed anyway (M1).

Add after CLICK BUMPS (about 55 words):
> **HANDLE** "A tight push-in lid can be hard to get off. So the Lid tool can add a handle. Pull tab puts a small tab on the front edge to grab. Finger notch cuts a little scoop into the bin's front wall, just under the lid, so a fingertip can lift it. Latches use that same spot, so pick one or the other."

Add after SLIDE LID (about 25 words):
> **FLAT** "And if you just want a plain top to set on or glue down, pick Flat. It's only the plate, with no lip at all."

Add after BAYONET (about 100 words, two sections):
> **FLIP-TOP** "Screw caps can also get a Flip-top. A round flap is cut into the top, held by a thin strip at the back that bends like a hinge. Lift it with a fingernail and press it shut until it clicks. That strip bends a lot, so print it in PETG. In PLA it can snap after a few uses."
>
> **TETHER** "And Tether keeps a cap from getting lost, like the cap on a drinks bottle. Two rings joined by a strap print flat beside the cap. One snaps onto the cap and one onto the jar, and the cap still turns on and off. PETG or TPU works best here too."

(Source: the app's own hints say flip-top wants PETG or PP and tether wants PETG or TPU, with PLA lasting only a few bends.)

---

## SHOULD FIX

### S1. Entering Printer play doesn't update lids you've already made
The app says: "What is already in a design stays as it is." The script says "every new lid", which is right, but a viewer who measures after building will expect the bin on screen to change. READ THE TEST, add at the end (about 20 words): "Lids you've already made keep their old gap, so delete the lid and make it again to pick up your number."

### S2. The Fit buttons override your measured number
Tight, Normal and Loose are fixed at 0.1, 0.2 and 0.3, whatever your play is. Once Printer play is set, the gap field already starts at your number, and clicking Normal puts it back to 0.2. As written, TIGHT OR LOOSE right after the fit test invites exactly that mistake. Replacement (similar length, plus about 15 words):
> "You can still adjust each lid by hand. The Fit buttons are set values. Tight is about a tenth of a millimeter, for a lid that should stay put. Normal is two tenths. Loose is three tenths, for a lid you'll take off all day. If you've measured your printer, the gap already starts at your number, so nudge that instead of clicking Normal. And if you change filament, it's worth printing the test again."

### S3. Part 3 reads as a feature list, so give it signposts and a re-hook
Seventeen sections in a row open with "Tick X, and Layerling...". The order also mixes lid types and add-ons (Cap, Both, then bumps, magnets, hinge, latches, then back to a type with Slide). The channel's other Longs (7 Print Fails, Food Safe) put a re-hook around the middle. Suggested fixes, which don't require reordering the footage:
- Before CAP LID, add a grouping line (about 20 words): "So far that's one lid. There are really two questions. How does the lid sit on the box, and what keeps it shut?"
- Before CLICK BUMPS: "Now, what keeps it shut."
- Before HINGE, add a re-hook (about 30 words): "Still coming up, a hinge whose pin is a scrap of filament, and screw caps that fit a real soda bottle or mason jar. But first, the hinge."
- Swap some "Tick X, and Layerling..." openers for what the viewer gets. For example, MAGNETS: "For a lid that pulls itself shut, use magnets."

### S4. Hinges only work with a push-in or flat lid
The app allows a hinge only on Push in and Flat (a rim would hit the back wall as it swings). Since HINGE comes right after Cap and Both sides, a viewer could easily try it on a cap and hit an error. Add to HINGE (about 20 words): "A hinge goes with a push-in or flat lid. A rim around the outside would hit the back wall as it opens." While you're there, mention "Print the pin too" (about 15 words): "No filament handy? Tick Print the pin too, but make the pin about three millimeters so it's strong enough."

### S5. Gloss "play" and "overhangs" once
- "Play" is jargon and isn't explained before READ THE TEST. In FIT TEST, change "Each hole is a little bigger than the last" to: "Each hole leaves a little more play, meaning spare room around the pin, from five hundredths of a millimeter on each side, up to four tenths."
- PRINT CHECK: change "and overhangs" to "and overhangs, the parts that hang out over nothing and may need supports."

### S6. Practical fit-test details that are missing (about 45 words)
Add to FIT TEST or READ THE TEST:
- "If your bed slides back and forth, tick the breakaway base. The pin prints on a small plate that holds it steady, and you snap it off after." (The app's label is "Test pin on a breakaway base", meant for bed-slinger printers. Phrase it for everyone, not for any one printer.)
- "Pick your printer in the settings first, and Layerling keeps a separate number for each printer you own."

### S7. The hook copies the third Short almost word for word
- The Short 3 hook is "Printed a lid that won't go on? Or one that just falls off?" The Long hook is "Too tight and it won't go on. Too loose and it falls off."
- WHY GAPS VARY has "every printer is a little different", same as Short 3.
- "A lid that actually fits" is already in the original Long's title, the first Short's hook and the section-view Short's hook.

Viewers who come from the Shorts will notice. Use a scene hook like the channel's other Longs:
> "You print a box, wait two hours for the lid, and it won't go on. Print it a little looser, and now it slides right off. Getting the lid right is the hard part, and it comes down to one number."

For WHY GAPS VARY: "Zero point two millimeters is a good starting gap, but no two printers come out quite the same."

### S8. The promise chips don't match the video
"Snap-on" isn't a lid in the app (it's Click bumps on a push-in lid), and Bayonet shows in the montage but isn't named. Replacement (similar length):
> "...and then go through every kind of lid it can make for you. Push-in, over the top, click-in bumps, magnets, hinges, latches, sliding lids, and screw and twist-lock caps for jars. Plus the one test print that tells you what gap your printer needs."

(This also drops "exactly". The test goes in steps of five hundredths, so "exactly" overstates it.)

### S9. Visuals that a screen recording can't show as written
- HINGE: "a filament pin slides through the hole." The CAD app has no real filament. Use a 1.75 mm cylinder dragged in with the fake cursor, or a real-photo cutaway.
- HINGE STYLES: "the lid swinging open to its angle." Unless Layerling has a hinge open preview (I found none in the UI strings), this needs a manual rotate of the lid around the pin for each type. That's doable, but plan for three separate takes, or use an overlay arc with the angle.
- BAYONET: "cap lowers and twists to lock." A manual move plus rotate will pass through the lugs. Do it in Section view, or keep it short and add an arrow overlay.
- MAGNET TIPS and READ THE TEST: the magnets graphic and the moving highlight are Remotion overlays, not screen capture. That's fine, but flag them for the editor.
- TIGHT OR LOOSE: "gap growing" in a cutaway means remaking the lid at each fit and re-cutting. That's achievable, but three quick cuts beat one continuous shot.

---

## OPTIONAL

### O1. TTS-tricky spots
- "Screw in does the opposite": the voice may read "screw in" as a verb. Use "Screw in, the second choice, does the opposite."
- "it can't cross thread": change to "and it can't go on crooked and jam, the way a screw cap sometimes does."
- "five hundredths of a millimeter" twice, close together, is a mouthful. In PRINTING TIPS, use "Bump the gap up a little, to zero point two five, and print again." That matches the on-screen 0.25.
- "Somewhere between two tenths and eight tenths of a millimeter." is a sentence fragment that TTS reads flat. Use "You can set it anywhere from two tenths to eight tenths of a millimeter."

### O2. Small overclaims and ad-ish words
- "a short piece of filament makes a perfect pin": change to "a short piece of filament works as the pin."
- SLIDE LID, "there's nothing to snap or break": the slide-in lid can take a click bump and still breaks if forced. Use "and it has no thin clips to wear out."
- "It only reports problems and doesn't change anything, so it's always safe to run." Fine, but shorter is better: "It only reports problems and never changes your design."
- "Layerling" appears 8 times in the script. Drop one or two in Part 3 ("Layerling adds" can become "you get"). It keeps the tool from sounding like the sponsor.

### O3. Mason jar caveat
ROUND JARS: after "You can even match the threads of a standard bottle or jar." add "like a soda bottle or a mason jar. The mason sizes are measured, not official, so test one cap first." (The app's own hint says this.)

### O4. Outro matches the Shorts, not the Longs
"Like, share and subscribe for more" is the Shorts' tag line word for word. The Longs use a fuller line with someone to share it with. Suggested (similar length):
> "Measure your gap once, pick the lid that fits the job, and check it on screen before you print. What would you put a lid on first? Tell me in the comments. If this helped, give it a like, share it with a friend whose lids never fit, and subscribe for more of the simple science behind the stuff we print."

(It also drops "before you spend any filament", which the original Long and its description already used.)

### O5. Repeated Part 2 footage
If the original 1:50 "A Lid That Fits" Long is already public, returning viewers will recognize Part 2. Part 2 can't change, so consider one line in PROMISE such as "If you've seen the quick build, the new part starts at two minutes," and add a chapter marker at the start of Part 3 in the description.

### O6. Hook visual
The narration describes a failure (won't go on, falls off), but the visual is a montage of lids that work. A two-second CAD shot of a lid sitting proud on the rim, then one dropping through, before the montage would match the words.

---

## Hook payoff check
| Promise | Paid off? |
|---|---|
| Build a storage bin | Yes, Part 2 |
| Push-in | Yes |
| Snap-on | Only as Click bumps. Rename it (S8) |
| Magnets, hinges, latches, slide, screw-on jars | Yes |
| Bayonet | Shown, never promised (S8) |
| "Every kind of lid" | No. Flat, Handle, Flip-top and Tether are missing (M3) |
| One test print for your gap | Yes, and well explained. Add S1, S2 and S6 so it works in practice |
