# Fact-check: layerling-fit-test-where (Short)
Checked 2026-12-13 against Layerling source in `C:\Users\steve\layerling\apps\web\src` and the public guide at https://layerling.com/guide/printing.html. Script not edited.

## Verdict
One real error: the settings window does **not** open on Printer play, and scrolling won't get you there. It is a tabbed window that always opens on **Appearance**. Printer play sits in the **Workplane** tab, which you pick from the list on the left. Without that click a viewer gets stuck. Everything else checks out. Two smaller wording fixes are listed below.

## Claim by claim

| # | Claim | Status | Evidence |
|---|---|---|---|
| 1 | Gear in the top-right corner next to the language button, called "Workspace settings" | VERIFIED | `components/workplane/SecondaryToolbar.tsx:2255-2260`: ThemeSwitch, then LanguageSwitch, then the gear button (`toolbar-title-settings`, last item in the title-row actions), aria-label/title `editor.workspaceSettings`. `lib/messages.en.ts:1577` "Workspace settings". The window header is the same: `messages.en.ts:6037`, `WorkspaceSettingsModal.tsx:887`. Guide: "cogwheel in the title row, labelled Workspace settings". The gear is outside the `simpleMode` check, so it also shows in simple mode. |
| 2 | "Scroll down to Printer play" | **NEEDS FIX** | `WorkspaceSettingsModal.tsx:137-147` lists 9 tabs (Appearance, Controls, Output, Ribbon, Measurement, **Workplane**, Shapes, History, Backups). `:616` sets `activeSection` to `"appearance"` each time the window opens. `:622` shows only the active tab (unless the settings search is in use). `PrinterPlaySetting` is drawn inside the **Workplane** section (`:1629-1659`), just under the Printer drop-down. Label `messages.en.ts:6054` "Workplane". The app's own status message says "Enter it in the settings under Workplane" (`messages.en.ts:6221`), and so does the guide ("In the settings under Workplane, Make fit test..."). "Printer play" is the correct field name (`messages.en.ts:6222`), but it is a field inside a tab, not a section of its own. |
| 3 | Tick "Test pin on a breakaway base" if your bed slides back and forth, before making the test | VERIFIED | Label `messages.en.ts:6227`. Hint `:6228`: "For a printer whose bed moves back and forth..." Code comment `PrinterPlaySetting.tsx:75`: "set before making it". The choice is read when the test is built (`LayerlingEditor.tsx:17197`, `fitTestPinBaseChosen()`), and it is remembered in the browser, off at first (`lib/breakawayBase.ts:69-86`). |
| 4 | Button "Make fit test" | VERIFIED | `messages.en.ts:6226`; `PrinterPlaySetting.tsx:88-90`. |
| 5 | Window closes and the test lands on the plate | VERIFIED | `WorkplaneViewport.tsx:11655-11659` (`setSettingsOpen(false)` then `onMakeFitTest()`). `LayerlingEditor.tsx:17194-17204` always places it on the flat plate, selected. If the middle of the plate is taken, it goes in front of what's there (`fitTest.ts:198-204`). Small detail: it takes a moment to build ("Making the fit test...", `messages.en.ts:6219`). |
| 6 | Seven holes, each a little bigger, and a five millimeter pin | VERIFIED | `lib/printerPlay.ts:23` `FIT_TEST_CLEARANCES = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4]` (7 values, per side, rising). `fitTest.ts:29` pin 5 mm, `:38` 15 mm long. Plate 60 x 20 x 4 mm (`fitTest.ts:31`). The labels read 0.05 to 0.40 with two decimals (`fitTest.ts:64-66`), so the visual "0.05 to 0.4" is fine. |
| 7 | The snuggest hole the pin still turns in gives your number | VERIFIED | `messages.en.ts:6221`, `:6229`; `fitTest.ts:15-16`. The app and the guide also say to go from the tightest hole first, chamfered end first (guide). That is optional detail. |
| 8 | Back in Printer play, click that number | VERIFIED | `PrinterPlaySetting.tsx:55-73`: one button per fit-test value under the field. Clicking calls `setPrinterPlayFor(printer, clearance)`. The button text matches the hole labels (`fitTestLabel`). You can also type it into the field. Because of claim 2, "back in Printer play" means gear, Workplane tab, again. |
| 9 | New lids, snap fits, dovetails and nuts start from it | VERIFIED | `messages.en.ts:6229-6230`: "New lids, dovetails, snap-fits, nuts and tapped holes..., Check clearance and the connectors of Split start from it." |
| 10 | Choose your printer first and each printer keeps its own number | VERIFIED, but the order is confusing | `printerPlay.ts:14-17`; `messages.en.ts:6231` "Choose a printer above to keep a play of its own for each printer." The Printer drop-down is right above Printer play in the same tab (`WorkspaceSettingsModal.tsx:1635-1659`). The script says "Choose your printer first" *after* "click that number". If the viewer has already clicked with no printer chosen, the value goes to the no-printer default (`messages.en.ts:6233`). Put the printer step before the click. |
| 11 | Reprint after changing filament | UNVERIFIABLE in code (sensible advice) | Layerling keeps one value per printer, not per filament (`printerPlay.ts:9-17`). Nothing in the code or the guide mentions filament. Still, shrinkage and flow do differ between materials, so it is fair general advice. Keep it. |

## Framing / missing info
- **Must fix:** the Workplane tab (claim 2). The visual "Settings window opens... Scroll to Printer play" also needs a shot that clicks **Workplane** in the left list.
- **Existing designs don't change.** `messages.en.ts:6230` "What is already in a design stays as it is." `printerPlay.ts:10-12`. Worth 4-5 words, because viewers may expect old lids to update.
- **Breakaway base:** after printing you snap the pin off its little base (`breakawayBase.ts:6`; guide "bend the pin back and forth until it snaps off"). This is optional. Skip it if time is tight.
- **Export/print:** the script says "Print it" but not how. The test is an ordinary selected body on the plate, so it exports like any design. Optional: "export it like any design". It prints without supports, as it lies (`fitTest.ts:23`; guide).
- The hook says "every click", so the missing Workplane click matters even more.
- Nothing is overstated. "Each a little bigger" is accurate (steps of 0.05 mm, then 0.1 mm at the end).

## Exact replacement lines
**MAKE IT** (replaces the whole block):
> Click Workplane on the left, then scroll to Printer play. If your bed slides back and forth, tick Test pin on a breakaway base first. Then click Make fit test.

**SET IT** (replaces the whole block, printer step moved first, plus the old-designs note):
> Back in Workplane, pick your printer, then click that number. Each printer keeps its own. New lids, snap fits, dovetails and nuts start from it. Old designs stay as they are.

**CLOSE** (optional, to match):
> Change filament? Print the fit test again. Gear, Workplane, Printer play.

Word count with these fixes: about 160 spoken words (original was about 146). That is still under 60 s at Azure +10%. Check the voiced length. If it runs long, drop "Old designs stay as they are." first.

## Sources
- Code paths as listed above (all under `C:\Users\steve\layerling\apps\web\src`)
- https://layerling.com/guide/printing.html (fit test, Printer play, breakaway base, "In the settings under Workplane")
