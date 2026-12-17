# Fact-check (Claude): Lid Too Tight or Too Loose? (Short)

Script: `layerling-fit-test-short.md`. Checked against the Layerling source at `C:\Users\steve\layerling`: UI strings in `apps/web/src/lib/messages.en.ts`, the settings window in `apps/web/src/components/workplane/WorkspaceSettingsModal.tsx`, the fit test geometry in `apps/web/src/lib/fitTest.ts`, and the MCP tool text for `layerling_printer_play` / `layerling_make_lid` in `scripts/layerling-mcp-tools.mjs`.

**Verdict:** The fit test itself is described exactly right: seven holes, a 5 mm pin, and the snuggest hole the pin still turns in gives your number. There are three problems. The UI path is worded loosely ("open Printer play"). "Hinge" overstates which features use the number. And the gap is never called "per side", even though the number you read off the test is per side. **0 MUST FIX, 4 SHOULD FIX, 2 OPTIONAL.** It ends with like, share and subscribe.

## Exact UI wording in the app

| Script says | What the app shows | Source |
|---|---|---|
| "open Printer play" | **Printer play** is a setting, not a window or a tool. It sits in **"Workspace settings"** (the toolbar's settings button), in the **"Workplane"** section, under the **Printer** picker. Its unit reads **"mm per side"** and its empty state reads **"not measured"**. | `workspace.printerPlay`, `workspace.printerPlayUnit`, `workspace.printerPlayNone`, `editor.workspaceSettings`, `workspace.workplane` |
| "make the fit test" | The button is **"Make fit test"**. Under it is a checkbox, **"Test pin on a breakaway base"** (for printers whose bed moves back and forth). The piece it adds is called **"Fit test"** (parts: "Hole plate", "Test pin 5 mm"). | `workspace.fitTestMake`, `workspace.fitTestBase`, `fitTest.*` |
| After the test is added | The status message says: "Fit test added. Print it and push the pin into the holes, the tightest first: the number beside the snuggest hole the pin still turns in is your printer's play. Enter it in the settings under Workplane." | `status.fitTestAdded` |
| "Type it in" | The Printer play field. The hint says "Type it in or pick it above". The tested values appear as choices ("Values on the fit test", "From your fit test"). | `workspace.printerPlayHint`, `workspace.printerPlayTested`, `printerPlay.fromFitTest` |

Fit test geometry (from `fitTest.ts` and the tool text): a 60 × 20 × 4 mm plate with **seven** holes for a **5 mm** pin. Each hole is 5 mm plus twice **0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.40** mm, with the value raised beside it, and the 5 mm pin (chamfered top) is printed alongside. So the script's "seven holes, each a little bigger, and a five millimeter pin" and the visual's "0.05 to 0.4" are both correct.

What uses the play once it is set (tool text and `workspace.printerPlaySetHint`): the lid tool's gap per side and its hinge-pin play, new dovetails, snap-fits, nuts and tapped holes (twice the play), Check clearance, and the connectors of Split. What does **not** use it: "Print-in-place hinges and flexi joints, press fits (magnets, Gridfinity keys) and room for bought parts keep their own starts." Existing shapes never change. The play is saved per printer, in that browser.

## Claim-by-claim

| Section | Claim | Status |
|---|---|---|
| HOOK | "The fix is one number." | Fine for a hook (OPTIONAL 1) |
| THE GAP | gap between lid and box; 0.2 mm is a good start; printers differ | 0.2 is the lid tool's default **per side** (SHOULD FIX 2) |
| FIT TEST | Layerling is a free CAD program in your browser | Supported (AGPL-3.0 licence, runs in the browser with no account) |
| FIT TEST | "open Printer play and make the fit test" | Loose UI path (SHOULD FIX 1) |
| FIT TEST | seven holes, each bigger, 5 mm pin | Correct |
| READ IT | the snuggest hole the pin still turns in is your number | Correct, word for word with the app |
| USE IT | "every new lid, hinge, and snap fit starts from your printer's number" | "Hinge" is overstated (SHOULD FIX 3) |
| USE IT visual | "EVERY LID FITS." | Overstated (SHOULD FIX 3) |
| CLOSE | like, share and subscribe | Present. Pass. |

## Findings

### SHOULD FIX 1: Say where Printer play is
**Now:** "...open Printer play and make the fit test."
**Why:** Printer play isn't something you open. It is a field in Workspace settings, under Workplane, and the button is "Make fit test". Viewers searching the toolbar for "Printer play" won't find it.
**Replace with (same length):** "So measure yours. In Layerling, a free CAD program in your browser, open the settings and click Make fit test, under Printer play. Seven holes, each a little bigger, and a five millimeter pin." (34 words, same as now)

### SHOULD FIX 2: The gap is per side
**Now:** "That number is the gap between the lid and the box. Two tenths of a millimeter is a good start, but every printer is a little different."
**Why:** The fit test's numbers and the Printer play field are "mm per side". If viewers think of it as the total gap, they may halve or double it when typing it in. The main video already says "on each side".
**Replace with:** "That number is the gap on each side of the lid. Two tenths of a millimeter is a good start, but every printer is different." (25 words, 2 fewer)

### SHOULD FIX 3: "Hinge" and "EVERY LID FITS" overstate it
**Now:** "Type it in, and every new lid, hinge, and snap fit starts from your printer's number." Visual: "EVERY LID FITS."
**Why:** Print-in-place hinges keep their own starting value. Only the pin play of the lid tool's hinge follows the number. And the number is a starting point, not a guarantee.
**Replace with:** "Type it into Printer play, and every new lid, dovetail, and snap fit starts from your printer's number." Visual: "EVERY NEW LID STARTS HERE." (or "LIDS THAT FIT YOUR PRINTER")

### SHOULD FIX 4 (only if the voiced take runs long): Length
- 122 narration words. At the nominal 2.6 words/s that is about 47 s, plus 5 × 0.35 s section gaps ≈ **49 s**, which is over the 45 s target.
- Calibrated against the first Short (same voice, ryan-uk-hd +10%: 110 words → 35.4 s), it comes out about **39 s**, which is inside the window.
- Check the voiced length. If it runs over 45 s, the easiest cut is CLOSE: "One test print, no more guessing. Like, share and subscribe for more." (2 fewer words, and it still has like, share and subscribe). Fixes 1 to 3 together come to the same total as now (122).

### OPTIONAL 1: "The fix is one number."
It's fine as a hook. Warping and elephant's foot can also stop a lid fitting, but the Short is about clearance, so it holds up. If you want it softer: "Usually the fix is one number."

### OPTIONAL 2: Mention the breakaway base
For bed-slinger printers like the A1, the "Test pin on a breakaway base" checkbox helps the pin stay put on the bed. You could show it in the visual without adding narration.
