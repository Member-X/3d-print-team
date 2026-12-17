# Fact-check: layerling-lids-long.md (Claude)

Checked on 2026-11-14 against:
- `C:\Users\steve\layerling\scripts\layerling-mcp-tools.mjs` (layerling_make_lid, layerling_printer_play, layerling_check_print, layerling_set_section_view, layerling_export_mesh)
- UI strings in `C:\Users\steve\layerling\apps\web\src\lib\messages.en.ts`
- Lid presets and sizes in `apps\web\src\lib\lidTool.ts` and `components\workplane\LidPanel.tsx`
- Fit test in `apps\web\src\lib\fitTest.ts`

**Totals: 2 MUST FIX, 7 SHOULD FIX, 12 OPTIONAL.**

---

## Exact UI wording (what's on screen in the English UI)

| Script says | UI actually says | Match? |
|---|---|---|
| Lid | **Lid** (tool), panel heading "Lid", choices under **Kind** | yes |
| Push in / push-in | **Push in** | yes |
| Cap / cap lid | **Over the top** | NO |
| Both | **Both sides** | close |
| Screw | **Screw on** | close |
| Screw in | **Screw in** | yes |
| Bayonet | **Bayonet** | yes |
| Slide | **Slide-in** | close |
| (not mentioned) | **Flat** | (kind not covered) |
| Tight / Normal / Loose | **Tight 0.1 / Normal 0.2 / Loose 0.3** under **Fit**, plus a **Gap per side** slider | yes |
| Click bumps | **Click bumps**, with **Bump height** | yes |
| Magnets | **Magnets in the corners**, size picker **Magnet** (6 × 2, 8 × 3, 10 × 3), **Play round the magnet** | close |
| Hinge | **Hinge**, styles under **Hinge type** | yes |
| Outside / Flush / Pivot | **Outside / Flush / Pivot pins** | close |
| Latches | **Latches** | yes |
| Print check | **Print check** | yes |
| Transparent | **Transparent** | yes |
| Section view | **Section view**; axis **Y (depth)**; **Flip cut direction**; **Show cutting plane** | yes |
| Printer play | **Printer play** (in Workspace settings, under Workplane), unit "mm per side" | yes |
| Fit test / Make fit test | button **Make fit test**; the object is named **Fit test** | yes |
| Hollow it (Part 2 visual note) | button is **Hollow** | visual note only |

**Gap presets:** confirmed. `LID_FITS = [0.1, 0.2, 0.3]` in lidTool.ts. These three buttons stay fixed. Only the gap's starting value follows Printer play once it's set. The Gap per side slider moves in 0.05 steps up to 1 mm, so "bump it to 0.25" works.

---

## MUST FIX

### 1. Wrong count of round-jar lid types (ROUND JARS)
> "Round things get two more choices."

The script then names three round-only kinds: Screw on, Screw in, and Bayonet. Listeners will hear the count is off.
**Replace:** "Round things get three more choices."

### 2. The lid may still be sitting on the bin when it gets exported (PRINT CHECK / PRINTING TIPS)
> "Then export your bin and its lid together, and send them to your slicer."
> "Layerling already turns the lid over, so its flat top sits on the plate."

In Part 2 the lid is flipped over and dropped onto the bin to check the fit. Anyone following along who exports at that point gets the lid upside down on top of the bin. STL export merges overlapping bodies into one, so the lid won't be flat on the plate. "Layerling already turns the lid over" is only true while the lid is still where Layerling put it.
**Replace (PRINT CHECK, last sentence):** "If you moved the lid onto the bin to check it, undo that first. Then export them both for your slicer."
**Replace (PRINTING TIPS, first sentence):** "Layerling makes the lid upside down, so its flat top sits on the plate. Just leave it where it lands."

---

## SHOULD FIX

### 3. "Cap" button doesn't exist under that name (CAP LID, and the other label mismatches)
> "Next, the cap lid." (visual: "Lid panel: Cap")

The button says **Over the top**, so a viewer looking for "Cap" won't find it. The smaller mismatches are Both / **Both sides**, Screw / **Screw on**, Slide / **Slide-in**, and Pivot / **Pivot pins**.
**Replace:** "Next, the cap lid. In the menu it's called Over the top."
Optional follow-ups: "pick Both sides", "Screw on makes a cap...", "choose Slide-in", "Pivot pins sets the lid inside the opening".

### 4. Magnets on this bin get corner posts, and the lid gets thicker (MAGNETS)
> "Tick Magnets, and Layerling cuts a pocket for a round magnet in each corner of the rim, and a matching pocket in the lid."

The bin from Part 2 has 2 mm walls. That's too thin for a 6 mm pocket, so Layerling adds a post in each corner and the lip goes around it. The tool description says "A wall too thin for a pocket gets a post in that corner". The lid's plate also has to be at least the magnet height plus 0.8 mm, so 2.8 mm for 6 × 2, and the panel raises the thickness on its own ("Lid thickness raised to … so the magnets fit"). The footage will show posts, and the narration should explain them.
**Replace:** "Tick Magnets in the corners, and Layerling cuts a magnet pocket into each corner, adding a little post where the wall's too thin, and a matching pocket in the lid."

### 5. The polarity tip doesn't say how to use the marks (MAGNET TIPS)
> "And before you glue anything, stack each pair together and mark the faces that touch. Put one in upside down, and the lid will push away instead of pulling shut."

Marking the faces that touch is good advice, but the script never says which way the marked faces go. It also says the whole lid pushes away when one magnet is flipped. With four magnets, only that corner pushes, so the lid sits crooked or springs up on one side.
**Replace:** "Before you glue anything, stack each pair and mark the faces that touch. Then marks face up in the bin and down in the lid. Flip just one, and that corner pushes the lid away."

### 6. No magnet safety note (MAGNET TIPS)
Small neodymium magnets are a real swallowing hazard for kids and pets, because two swallowed magnets can pinch through the gut. This channel is for a general audience, and a press-fit magnet can work loose.
**Add (short):** "These little magnets are dangerous if swallowed, so glue them in on anything kids or pets can get at."

### 7. "Every kind of lid" is overstated (PROMISE)
> "...and then go through every kind of lid it can make for you."

The video skips the **Flat** lid kind, plus the **Tether** and **Flip-top** options for screw and bayonet caps, and the **Handle** choices (Pull tab, Finger notch). Viewers who explore the panel will find more than the video promised.
**Replace:** "...and then go through all the main kinds of lid it can make for you."
Or keep "every" and add one line in ROUND JARS or WHICH LID: "Screw and bayonet caps can even get a tether, or a flip top like a ketchup bottle."

### 8. Hinge and latches only work with some lid kinds (HINGE / LATCHES)
The two sections before these cover the cap and Both lids, so viewers may try a hinge on a cap lid. The hinge only goes on **Push in** or **Flat** lids ("A hinge goes only with a lid that pushes in or a flat one"). Latches need a Push in or Flat lid sitting on the rim, and they can't go on a cap, Both sides, or a pivot lid.
**Replace (HINGE, first sentence):** "Now a hinge. It works with a push-in or flat lid. Tick Hinge, and knuckles appear along the back."

### 9. The first-layer squish reason points at the wrong part (WHY GAPS VARY)
> "The nozzle, the filament, and how much the first layers squish all change how big a printed hole comes out."

The bin's opening is at the top of the print, far from the first layers, and the lid's lip is built up away from the plate. First-layer squish mostly hits the very bottom of a part. Line width and flow (how much filament comes out) are what really change a lid's fit. Fit test holes do get a little tighter at the bottom from squish, which is why the pin's chamfered end goes in first.
**Replace:** "The nozzle, the filament, and how wide each line comes out all change how big a printed hole ends up."

---

## OPTIONAL

10. **Printer play is saved in the browser, per printer** (READ THE TEST). It isn't saved in the design. It's kept for the printer picked in settings. Someone who switches computers or browsers loses it. Suggested addition: "It's saved in this browser, for the printer you've picked."

11. **Push the chamfered end of the pin in first** (READ THE TEST). The other end may have spread on the first layer (fitTest.ts). Suggested: "Push the pointed end of the pin into each hole."

12. **Breakaway base for bed-slinger printers** (FIT TEST). There's a "Test pin on a breakaway base" option for printers whose bed moves back and forth, like the A1. A thin 15 mm pin can get knocked over. Suggested: "On a printer with a moving bed, tick the breakaway base so the pin stays put."

13. **Where Printer play lives** (FIT TEST). > "Open the settings, find Printer play"
    It's in Workspace settings, under Workplane. Suggested: "Open the settings, and under Workplane, find Printer play."

14. **"Cut front to back" is ambiguous** (CUT SETTINGS). The Y (depth) cut slices the box into a front half and a back half, but "front to back" can sound like a cut running front to back. Suggested: "Slice it into a front and a back half, keep the back, and hide the cutting plane." Part 2 is already voiced, so only change this if re-voicing.

15. **Standard threads are a Screw on option only** (ROUND JARS). > "You can even match the threads of a standard bottle or jar."
    Placed after the Screw in sentence, this sounds like it covers both kinds. Also, the mason jar sizes are measured, not from a published drawing. Suggested: "With Screw on, you can even match a standard soda bottle or mason jar thread."

16. **"Makes a perfect pin"** (HINGE). Filament really is close to 1.75 mm, and the bin's holes are made 0.05 mm bigger per side so it presses in snugly. "Perfect" is a bit strong. Suggested: "so a short piece of filament makes a handy pin."

17. **Cap lid "good when the walls are thin"** (CAP LID). Neither the source nor the UI says this. It's plausible, since a rim around the outside holds thin walls in shape, but it's an unsupported claim. Suggested: "That leaves the whole opening free, and the rim helps hold thin walls in shape."

18. **"Nothing to snap or break"** (SLIDE LID). The lid runs on thin tongues, roughly 1 mm, in grooves, and there's an optional click bump. It's close enough, but a little absolute. Suggested: "and there are no clips or hinges to wear out."

19. **Latch clips "don't need supports"** (LATCHES). The UI only says the clips are "printed on their side". Not needing supports follows from that shape, but no source says it. Also, all the clips come out as one body together, not one part each. Suggested: "The clips lie on their side next to the lid, so they print easily."

20. **Print check list is incomplete** (PRINT CHECK). It checks five things: thin walls, floating parts, small contact with the plate, overhangs, and open meshes. The script names three, which is fine for pacing. Suggested: "It looks for walls too thin for your nozzle, parts floating in the air, parts barely touching the plate, and overhangs."

21. **"Don't sand it"** (PRINTING TIPS). Sanding a lip is a normal fix. The better point is to fix the design so the next print is right. Suggested: "If the first lid's a little tight, sand it if you like, but bump the gap up by five hundredths for the next one."

---

## Verified correct (no change needed)

- Fit test: a 60 × 20 × 4 mm plate with **7 holes** for a **5 mm pin**, clearances per side of 0.05, 0.10, 0.15, 0.20, 0.25, 0.30 and 0.40. The value is raised beside each hole. You read it as "the snuggest hole the pin still turns in". Button is **Make fit test**.
- Once Printer play is set, new lids, hinge pin play, snap-fits, dovetails and nuts start from it. Existing shapes don't change.
- Default gap is 0.2 per side, Tight is 0.1, Loose is 0.3, max 1.
- The lid comes out beside the body, "turned over with its plate down, ready to print".
- Cap: a rim over the outside. Both: lip and rim, with the wall in a groove between them ("like on a food container"). The dust and no-sliding reasoning is fair.
- Click bumps are half-round bumps with matching dimples. Bump height 0.2 to 0.8 mm (default 0.4). Not for Flat lids or pivot lids.
- Magnets default to 6 × 2, with 8 × 3 and 10 × 3 offered. Play 0.1 to press in, more to glue, up to 0.5.
- Hinge pin defaults to 1.75 mm ("a piece of filament"). Knuckles alternate between body and lid. Outside opens all the way, Flush about 140°, Pivot pins about 95°. **Teardrop** holes are on by default "so they do not droop".
- Latches are "like those on a camera battery box". The clip stays on the lid's pin, snaps onto the body's pin, and has a pull tab. The clips print on their side as a separate body.
- Slide: grooves in three walls, the fourth wall cut down, "like a wooden pencil box".
- Screw on: thread on the outside of the body, cap screws on. Screw in: a threaded plug into the opening. Standard bottle and jar threads (PCO 1881, PCO 1810, GL45, Mason 70/86) are available.
- Bayonet: lugs on the body, L-shaped slots in the cap, push and turn clockwise (about 40° with 3 lugs) until it clicks. "Can't cross-thread" is true, since there's no spiral thread to start crooked.
- Print check changes nothing ("The design stays as it is").
- Section view only cuts the view. Exports stay whole.
- Reprinting the fit test after a filament change, and printing the lid and bin in the same filament on the same printer, are both sound advice.
