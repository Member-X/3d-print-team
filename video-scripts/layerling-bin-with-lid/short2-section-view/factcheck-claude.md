# Fact-check (Claude): See Inside Your Model Before You Print (Short)

Script: `layerling-section-view-short.md`. Checked against the Layerling source at `C:\Users\steve\layerling` (UI strings in `apps/web/src/lib/messages.en.ts`, the section panel in `apps/web/src/components/WorkplaneViewport.tsx`, defaults in `apps/web/src/lib/sectionView.ts`) and the MCP tool text for `layerling_set_section_view` / `layerling_make_lid` in `scripts/layerling-mcp-tools.mjs`.

**Verdict:** The UI walkthrough is accurate. The problems are two overstatements: the hook says you don't need to print, which contradicts the fit-test Short in the same series, and the closing graphic says "IT FITS". **0 MUST FIX, 2 SHOULD FIX, 4 OPTIONAL.** It ends with like, share and subscribe. Length is fine.

## Exact UI wording in the app

| Script says | What the app shows | Source |
|---|---|---|
| "turn on Section view" | A button in the view bar with a slice/cut icon, tooltip **"Section view"**. Clicking it opens the "Section view" panel and turns the cut on, centred on the design. The panel header has a toggle that reads **"Section active"** / **"Section inactive"**. | `camera.sectionView`, `camera.sectionActive`, `toggleSectionView()` sets `enabled: true` |
| "Pick which way to cut" | **"Axis"** buttons: **"X (width)"**, **"Y (depth)"**, **"Z (height)"**, plus a **"Flip cut direction"** button. There is also an **"Axes from"** row: **Design / Workplane / View**. | `camera.sectionAxis*`, `camera.sectionFlip`, `camera.sectionOrientation*` |
| "slide the cut" | **"Position"**: a typed number field plus two sliders labelled **"Coarse"** and **"Fine"** (the fine one covers ± a small span around the coarse position). There is also a **"Center"** button ("Center cut on model"). | `camera.sectionOffset`, `camera.sectionCoarse`, `camera.sectionFine`, `camera.sectionReset` |
| "Hide the cutting plane" | A checkbox, **"Show cutting plane"**, ticked by default (`showPlane: true`). Untick it to hide the blue plane. The cut stays. | `camera.sectionShowPlane` |
| "The cut faces are striped" | **"Cut face"** option: **"Hatched"** (the default), **"Filled"**, **"Open"**. Hatched = "filled and hatched like a drawing... A body inside another is hatched the other way." | `camera.sectionCutFace*` |
| (not mentioned) | Also in the panel: **"Measure"** (wall thickness and gaps right on the cut), **"Section as SVG"**, **"Sketch from cut"**, **"Workplane here"**. | `camera.sectionMeasure`, etc. |

So "slide" is correct: the cut really does move with sliders. Note that the hatching does not come from hiding the plane. It is the default cut-face style and shows with the plane on or off. The script doesn't claim otherwise, but the wording leans that way (see OPTIONAL 3).

## Claim-by-claim

| Section | Claim | Status |
|---|---|---|
| HOOK | "Don't print it to find out. Slice it open first." | Overstated (SHOULD FIX 1) |
| SECTION ON | Layerling is "a free CAD program in your browser" | Supported. Runs in the browser with no account (README), AGPL-3.0 licence. |
| SECTION ON | "turn on Section view" | Correct. Clicking the Section view button turns it on. |
| PICK THE CUT | choose a direction, slide the cut | Correct (Axis buttons, Position sliders) |
| HIDE THE PLANE | hide the cutting plane; cut faces striped | Correct ("Show cutting plane" checkbox; "Hatched" is the default cut face) |
| ZOOM | orange step = lid's lip, inside the wall, 0.2 mm gap | Matches the main video (push-in "plug" lid, 0.2 mm **per side**, which is the lid tool's default). See OPTIONAL 2. Check: if a Printer play value was saved in the browser used for filming, the lid tool uses that instead of 0.2, so confirm the filmed lid really is 0.2. |
| OTHER USES | "It works on anything." | Mild universal (OPTIONAL 4). Threads, hinge pins and nesting parts are all things the tool text names ("threads in their nuts, parts fitting into each other"). |
| CLOSE | "Find the problem on screen, not on the print bed." Visual "IT FITS BEFORE YOU PRINT." | Narration is OK. The graphic is overstated (SHOULD FIX 2). |
| CLOSE | like, share and subscribe | Present. Pass. |

## Findings

### SHOULD FIX 1: The hook tells viewers not to print to check fit
**Now:** "Will this lid actually fit? Don't print it to find out. Slice it open first."
**Why:** A section view checks the design's gap. It can't show how your printer will actually print it, and the companion Short (fit test) tells viewers to print a test for exactly that reason. Back to back, the two Shorts contradict each other.
**Replace with (similar length):** "Will this lid actually fit? Check the design before you print. Cut it open on screen."

### SHOULD FIX 2: The closing graphic promises the lid fits
**Now (visual):** "IT FITS BEFORE YOU PRINT."
**Why:** Same issue. On screen you confirm the gap is there. You don't confirm the printed fit.
**Replace with:** "CHECK IT BEFORE YOU PRINT." (The narration "Find the problem on screen, not on the print bed." can stay. If you want it tighter: "Catch design problems on screen, not on the print bed.")

### OPTIONAL 1: "Slice" may make people think of the slicer
In 3D printing, "slice" usually means the slicer program. "Cut it open" avoids that, and SHOULD FIX 1 already uses it.

### OPTIONAL 2: Say the gap is per side
**Now:** "...sitting inside the wall with a two tenths of a millimeter gap."
**Replace with:** "...sitting just inside the wall, two tenths of a millimeter from it on each side."
This matches the main video ("on each side") and the fit-test Short, where the number is also per side. "Just inside the wall" also avoids it sounding like the lip sits inside the wall's thickness.

### OPTIONAL 3: Don't make the stripes sound like they come from hiding the plane
**Now:** "Hide the cutting plane. The cut faces are striped, so you can see what's solid."
**Replace with:** "Hide the cutting plane. Now the striped cut faces show you what's solid."

### OPTIONAL 4: "It works on anything."
**Replace with:** "It works on any design." (Same length, and it doesn't sound like a universal claim.)

## Length
- 111 narration words. At the nominal 2.6 words/s that is about 43 s, plus 6 × 0.35 s section gaps ≈ **45 s**. That is right at the top of the window.
- Calibrated against the first Short (same voice, ryan-uk-hd +10%: 110 words → 35.4 s), it comes out about **36 s**.
- Either way it is within 30-45 s. The suggested replacements keep the word count about the same (±3 words).
