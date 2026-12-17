# Independent review: "Where's the Fit Test in Layerling?" (Short)

Reviewed 2026-12-13 against Layerling source (C:\Users\steve\layerling\apps\web\src) and earlier channel scripts. Script not edited.

## Verdict

The facts in the script are right, but two missing clicks would leave a viewer stuck. Those are the same gaps that probably caused the comment. Fix the two MUST items and it's ready. Length is fine with room to spare.

## What the code confirms (script is right on these)

- The gear button "Workspace settings" sits right after the theme and language buttons in the title row (SecondaryToolbar.tsx:2255-2260).
- The section label is "Printer play", the checkbox is "Test pin on a breakaway base" (the hint says "For a printer whose bed moves back and forth"), and the button is "Make fit test" (messages.en.ts:6222-6228).
- There are 7 holes at 0.05, 0.1, 0.15, 0.2, 0.25, 0.3 and 0.4 mm per side (printerPlay.ts:23), plus "Test pin 5 mm".
- Clicking Make fit test closes the window and leaves the test selected on the plate (WorkplaneViewport.tsx:11655-11658).
- The value buttons under the field set the number in one click (PrinterPlaySetting.tsx:55-73).
- The number is kept per printer (`printerPlayOwn` / `printerPlayGeneral`).
- New lids, dovetails, snap-fits and nuts start from it (`printerPlaySetHint`).

## (a) Omissions

### MUST FIX 1: the Workplane section is never mentioned
The settings window has a left-hand list of sections: Appearance, Ribbon, Controls, Saving and export, Measurement, Workplane, Shape defaults, History. It always opens on **Appearance** (`useState("appearance")`, WorkspaceSettingsModal.tsx:616), and only the chosen section is shown. Printer play only shows under **Workplane** (line 1629). So "Scroll down to Printer play" doesn't work: a viewer can scroll Appearance all day and never find it. The app's own message after the test says "Enter it in the settings under Workplane", and the lids Long and the watertight jar Long both say "under Workplane". The window also opens on Appearance again when it's reopened for the SET step.

Replace (MAKE IT):
> Scroll down to Printer play.

with:
> On the left, click Workplane.

Replace (SET IT):
> Back in Printer play, click that number.

with:
> Open the gear again, click Workplane, and under Printer play, click that number.

VISUAL: Card 2 becomes `2 · WORKPLANE · MAKE FIT TEST`. The SET visual must show the Workplane click. The close card becomes `GEAR › WORKPLANE › MAKE FIT TEST`.

### MUST FIX 2: a design has to be open
The start page has its own settings window ("Settings for new designs", StartPageSettings.tsx). It shows Printer play but passes no `onMakeFitTest`, so the **Make fit test button isn't there** (PrinterPlaySetting.tsx:74). Someone who clicks a gear on the start page won't find the button. This is likely the trap the commenter fell into.

Replace (OPEN SETTINGS):
> Look in the top right corner, next to the language button. Click the little gear. That opens Workspace settings.

with:
> Open any design first. Then look in the top right corner, next to the language button, and click the little gear.

(This drops "That opens Workspace settings" to make room. The window title on screen already says it.) VISUAL: Card 1 becomes `1 · IN A DESIGN · THE GEAR, TOP RIGHT`.

### SHOULD FIX 3: choose the printer before clicking the number
The number is saved for whichever printer is chosen when you click it. The script only says "Choose your printer first" after "click that number", so a viewer following along has already clicked. The lids Long puts it before Make fit test ("Pick your printer first, because Layerling keeps a separate number for each one"). The Printer dropdown sits directly above Printer play in the Workplane section.

Move it into MAKE IT, after "click Workplane":
> Pick your printer in the Printer box, because each printer keeps its own number.

and delete from SET IT:
> Choose your printer first, and each printer keeps its own number.

### SHOULD FIX 4: start with the tightest hole
The app says "push the pin into the holes, the tightest first", and the lids Long says "starting with the smallest".

Replace:
> Push the pin into each hole.

with:
> Push the pin into each hole, starting with the tightest.

### SHOULD FIX 5: "your number" vs "starting gap" (consistency)
The lids Short was fact-checked into "gives you a starting gap", because the test result isn't a guarantee. The Long and the star lamp video also say "starting gap".

Replace:
> The snuggest hole it still turns in is your number.

with:
> The snuggest hole it still turns in is your starting number.

### OPTIONAL 6
- The Long and the watertight jar video both add "Lids you've already made keep their old gap, so make the lid again." Here, "New lids..." already implies it. Add it only if there's room (it would push the count past 165).
- The Settings window has a "Search settings" box. Typing "fit" finds Printer play straight away, from any section. You could show it in the visual as a shortcut, but don't narrate it (one path is clearer).
- For the READ IT visual, the clearance Short labeled its example "EXAMPLE ONLY". A small "EXAMPLE" tag on the 0.15 highlight would keep that habit.

## (b) Framing

- **Hook:** It lands within 2 s. The question is the first sentence, and the comment card gives it a reason. Fine. (Optional: put the payoff into the hook, "Where's the fit test in Layerling? It's behind the gear, top right," but "here's every click" works for a how-to reply.)
- **Ends on the hook's item:** Yes, the close points back to where the fit test is. After MUST FIX 1, the close must include Workplane, or it repeats the incomplete path.

  Replace:
  > Change filament? Print the fit test again. It's the gear, top right.

  with:
  > Change filament? Print the fit test again. It's the gear, top right, under Workplane.

- **No like/share/subscribe:** Correct, there is none.

## (c) Spoken English and AI tells

- There are no em dashes, no "not X, it's Y", contractions are used, and the words are plain.
- **SHOULD FIX (US wording):** "tick" is British. In US English you check a box.
  Replace "tick Test pin on a breakaway base first" with "check Test pin on a breakaway base". ("first" goes away because the sentence now comes before "Then click Make fit test".)
- "Change filament? Print the fit test again." is a mild question-then-answer, but it's practical, not a dramatic one-line closer. Keep it.

## (d) TTS-tricky words

Nothing risky. "Layerling" is already in use on the channel. "five millimeter" is spelled out, and every number (0.05 to 0.4, 0.15) is on screen only, never spoken. "snuggest" and "dovetails" read cleanly. If you narrate a hole value later, write it out ("zero point one five").

## (e) Length

- **The current [NARRATION] is 143 words** (hook 15, open 19, make 24, print 29, read 16, set 28, close 12). That's under the 150-165 target, about 52-53 s.
- **With all MUST and SHOULD fixes it's 161 words:** hook 15, open 21, make 38, print 29, read 21, set 23, close 14. That's inside the target and should stay under 60 s at ryan-uk-hd +10%. Time the voiceover and cut "in the Printer box" (4 words) if it runs over.

### Full narration with fixes applied (for convenience)
1. Where's the fit test in Layerling? Someone asked in the comments, so here's every click.
2. Open any design first. Then look in the top right corner, next to the language button, and click the little gear.
3. On the left, click Workplane. Pick your printer in the Printer box, because each printer keeps its own number. If your bed slides back and forth, check Test pin on a breakaway base. Then click Make fit test.
4. The window closes and the test sits on your plate. Seven holes, each a little bigger, and a five millimeter pin. Print it with the filament you normally use.
5. Push the pin into each hole, starting with the tightest. The snuggest hole it still turns in is your starting number.
6. Open the gear again, click Workplane, and under Printer play, click that number. New lids, snap fits, dovetails and nuts now start from it.
7. Change filament? Print the fit test again. It's the gear, top right, under Workplane.

## Consistency with past videos

| Earlier video | Earlier line | This script | Verdict |
|---|---|---|---|
| Lids Long (layerling-lids-long.md:84) | "Open the settings, and under Workplane, find Printer play. Pick your printer first..." | "Scroll down to Printer play." / "Choose your printer first" comes after the click | **Conflict:** path and order differ. Fixed by MUST 1 + SHOULD 3. |
| Lids Short (short3-fit-test:18) | "open the settings and click Make fit test" | gear, then Printer play | Not a conflict. This Short fills in what that one skipped, which is the point of the reply. |
| Lids Short (:23) / Long (:94) / star lamp (:37) | "gives you a starting gap" / "Use that number as your starting gap" / "Treat it as a starting gap" | "is your number" | Softer claim was a fact-check fix. SHOULD 5. |
| Lids Long (:94) | "try the pin in each hole, starting with the smallest" | "Push the pin into each hole." | Missing detail. SHOULD 4. |
| Lids Short (:28) / Long (:94) | "Type it into Printer play" | "click that number" | Not a conflict. Both work (field + value buttons). |
| Lids Short (:28) / Long (:94) | "new lids, hinge pins, and snap fits start from your number" | "New lids, snap fits, dovetails and nuts" | Not a conflict. Matches the app's current hint. Don't add "hinges" here. |
| Clearance Short (:14), cone-hinge Short (:25), hinges Long (:24) | "Flexi joints ... don't use the fit test number from the lids video, because these parts print together." | lists no print-in-place joints | Consistent. Keep it that way. |
| Lids Long (:94) / watertight jar (:42) | "Lids you've already made keep their old gap, so make the lid again" | "New lids ... now start from it" | Implied, not a conflict. OPTIONAL 6. |
| Lids Long (:99) / Short (:33) | "when you change filament, print the test again" | "Change filament? Print the fit test again." | Consistent. |
| Joining parts Long (:26), stacking box (:104) | "split joints, the snap-fit and printed nuts start from your printer's own number" | same family | Consistent. |

## "Full video linked in the description" pointer

The lids Long is **CsmECflPWLI** (https://youtu.be/CsmECflPWLI, "Every Kind of Lid for 3D Printed Boxes: Fit, Hinges, Magnets, Screw Caps (Free CAD)"). Its FIT TEST and READ IT sections are the long version of this Short. The star lamp, hinges and jar videos all point there for the fit test.

Recommendation: **don't add a spoken pointer at the end.** It would push the ending off the hook's item and spend about 10 words. Instead:
- set the Short's **Related video** to CsmECflPWLI (check_related.py), which is the link Shorts viewers actually see;
- put "Full fit test walkthrough (lids video): https://youtu.be/CsmECflPWLI" in youtube-description.md;
- if you want it on screen, add a small "FULL VIDEO: EVERY KIND OF LID" tag on the PRINT IT or READ IT card, without narration.

If a spoken pointer is wanted anyway, keep it mid-script and short. After READ IT: "The lids video, linked below, shows this on a real lid." (+11 words, about 172 total, so cut "in the Printer box" and time it carefully against the 60 s cap.)
