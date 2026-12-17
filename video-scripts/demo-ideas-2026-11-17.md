# Demo video ideas (2026-11-17)

Why: the Layerling lid demo Long converted about 1.5 subscribers per 100 views, roughly six times the best Short ("Which Filament", 0.24). The print-in-place Layerling Long (live 2026-11-17) is the second test; read it in the 2026-11-24 report before committing.

Pattern for every demo Long: one real problem, solved start to finish on screen (design → check → slice/estimate → result), 8:10+ (mid-roll rule), with three Shorts that each show one satisfying "it works" moment and link the Long as Related video. Layerling tools named are from its MCP tool list; confirm each feature on a test file before scripting.

Not repeated: box lids (layerling-bin-with-lid), print-in-place hinges (print-in-place-hinges). Past scripts to link instead of re-explaining: walls-vs-infill, food-safe-filaments, which-filament-by-job, tree-vs-normal-supports.

## Ranked picks (best bets first)

2. **Snap-Fit Clips That Don't Snap Off**
   - Problem: printed clips break the first time you use them.
   - On screen: build a cantilever snap, show why the layer direction decides whether it breaks, set the gap and the hook angle, check overhangs (show_overhangs), print it lying the right way.
   - Why: a "Why did it fail?" topic and a demo in one; links to walls-vs-infill.
   - Shorts: "Same clip, two orientations" · "The 0.3 mm that matters" · "Click."

3. **A Desk Cable Organizer That Clamps On (No Screws)**
   - Problem: cable mess, no drilling allowed.
   - On screen: a desk-edge clamp sized to your desk, cable channels (make_cable_channel), strength ribs (support_rib), estimate print time and filament (estimate_print).
   - Why: broad, non-hobbyist audience; strong "after" shot.
   - Shorts: "Measure once, print once" · "Channels for every cable" · "Before / after desk".

4. **Make a Cookie Cutter From Any Drawing**
   - Problem: custom shapes for a birthday or holiday.
   - On screen: trace a drawing (reference_image), cookie_cutter, wall thickness and a handle; food-safety note that points to food-safe-filaments (don't contradict it: food-contact filament and a stainless nozzle are fine for cutters).
   - Why: seasonal (Christmas), family audience, very shareable.
   - Shorts: "Kid's drawing to cutter" · "Why the edge is thin" · "First cookie".

5. **A Wall Hook That Holds More Than You Think**
   - Problem: hooks that snap or peel off the wall.
   - On screen: design the hook, add ribs and fillets (apply_edge_treatment), print orientation for strength, estimate the load; optional real hanging test if the user prints one.
   - Why: strength demos do well; links to walls-vs-infill.
   - Shorts: "Rib vs no rib" · "Turn it 90 degrees and it doubles" · "Hang test".

6. **A Name Keychain That Opens Your Website (QR Code)**
   - Problem: personalised gifts, small business cards.
   - On screen: raised name (layer_text), QR code (create_qr_code), multi-colour print plan (paint), scan test.
   - Why: gift season; quick wow moment; good for Shorts.
   - Shorts: "It actually scans" · "Two colours, no AMS needed?" (check accuracy) · "Gift in 20 minutes".

7. **Drawer Dividers That Fit Any Drawer**
   - Problem: messy drawers, odd sizes.
   - On screen: measure, build one bin, repeat it in a grid (array_objects), split it into parts that fit the build plate (split_objects), join them.
   - Why: practical, broad audience; satisfying grid reveal.
   - Shorts: "Too big for the plate? Split it" · "Grid in one click" · "Before / after drawer".

8. **Replace a Broken Part: Measure, Redesign, Print**
   - Problem: a broken knob, clip or bracket with no spare available.
   - On screen: measure with calipers, rebuild the part, check the fit (section view), print. Needs a real broken part from the user.
   - Why: the most authentic demo (real object, real fix); helps with YouTube's original-content rules.
   - Shorts: "Calipers to CAD" · "The fit check" · "Good as new".

9. **A Plant Pot That Doesn't Leak (Hidden Drainage + Saucer)**
   - Problem: printed pots leak or drown plants.
   - On screen: hollow pot (hollow_object), drainage holes, a matching saucer, a surface texture (texture_surface), and which filament survives water and sun (link which-filament-by-job).
   - Why: broad, home and garden audience; pretty result.
   - Shorts: "Texture in one click" · "Where the water goes" · "PLA in the sun?".

10. **A Flexible Print-in-Place Bracelet**
    - Problem: wearable, flexible, no assembly.
    - On screen: links with flexi_joints, sizing to a wrist, TPU vs PLA choice (link tpu-plate-safety).
    - Why: very visual; but overlaps the hinge video, so best as a lighter follow-up.
    - Shorts: "It bends straight off the plate" · "Size it to your wrist" · "TPU or PLA?".

11. **Design a Raspberry Pi Case That Actually Fits** (parked 2026-11-17: the user has no Pi, so there's no real "it fits" shot; only worth doing if a board is bought)
   - Problem: downloaded cases never match your board, ports or fan.
   - On screen: drop in the board model (create_sbc_board), cut the port openings, add a vent grille (perforate_face), a snap or screw lid (make_lid), check clearance around the connectors (check_clearance), section view to prove it fits.
   - Why it should work: huge, steady search topic; obvious payoff; reuses the lid know-how without repeating it.
   - Shorts: "Every port lines up" (section-view reveal) · "Vents in one click" · "The fan fits".

## Suggested order
- If the 2026-11-24 report confirms the print-in-place Long converts like the lid Long: make #4 (cookie cutter) first, published in early December for the holidays; then #3 (desk cable organizer) and #2 (snap-fits). All three use things the user already has (a drawing, a desk, cables), so each gets a real "it works" shot.
- If it doesn't: keep the "Which One Should You Use?" Shorts as the main engine and run one demo Long every two weeks to keep testing.
