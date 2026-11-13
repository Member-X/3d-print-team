---
thread: p207bmkr
agent: sub:code-documentation/code-reviewer
title: Review the attached pricer.html, a single-file 3D print pricing tool. 
status: archived
updated: 2026-11-07T21:18:09.891Z
---

# Review the attached pricer.html, a single-file 3D print pricing tool. 

## You · 2026-10-09 20:57

Review the attached pricer.html, a single-file 3D print pricing tool. Do not edit it. Report findings only: (1) any calculation errors in the cost and price math, including quantity discounts and multi-plate handling; (2) edge cases that could break parsing of STL, 3MF and G-code files; (3) usability and accessibility problems; (4) features a small print business would want. For each finding give a short title, how serious it is, how to reproduce it, and a suggested fix. List the most serious first.

## Code Reviewer · 2026-10-09 21:03

I reviewed `pricer.html` without editing it and wrote the findings to `outputs/pricer-review-2026-10-09.md`. I found the problems by reading the code and working through example numbers by hand; I did not run the page or load real files into it.

The basic cost math is right: filament, machine time, reprints from failed prints, your time, packaging, then the margin. The rounding options work too. Most of the problems come from how the tool decides what counts as one piece.

**Most serious findings:**
1. **High: "Pieces per plate" doesn't split the cost.** It only spreads the plate-change time. For a G-code with 10 copies on the plate, the "per piece" price is really the price of all 10.
2. **High: kits are underpriced.** If one plate holds 3 different parts of one product, the tool assumes 3 separate items by default and shows about a third of the right price.
3. **High: the item copy button shows customers your costs.** "Copy this item's quote" includes your cost to make and your margin, even though the Quote tab says those stay private.
4. **High: the hour and minute boxes can be off by an hour.** A 2 h 59 m 40 s print shows as "2 h 0 min", and editing either box saves the hour-short time.
5. **High: painted 3MF files report far too many colors.** Each paint code counts as a color, so the purge and time estimate balloons.
6. **Medium: multi-color G-code can price a filament as the wrong material.** If an unused AMS slot comes first, PETG can be priced as PLA.
7. **Medium: other gaps.**
   - STL estimates charge heat-up time once per piece instead of once per plate.
   - Some time formats in G-code are read as 0 minutes with no warning.
   - Some valid binary STLs are rejected.
   - Modifier and cut-out parts in a 3MF are counted as solid plastic.
   - Pasted settings text isn't checked, so a malicious one could run code in the page.
   - "Restore starting values" wipes all your rates in one click.
   - Two links can't be reached with the keyboard.
   - Screen readers announce every step of the margin slider.

The report gives a severity, steps to reproduce and a suggested fix for every finding, with line numbers.

**Top feature suggestions:**
- Build Etsy and eBay fees into the price, so the margin you pick is what you actually keep.
- Add costs for extra parts like magnets, inserts and LEDs.
- Add shipping.
- Offer real quantity discounts and a wholesale price sheet you can export.
- Save products so you can reprice them all when filament or rates change.
- Warn when a model is too big for the bed, or the material doesn't suit the printer (like ABS on the A1).
