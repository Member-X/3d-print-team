---
thread: xy40tim6
agent: sub:incident-response/code-reviewer
title: Review the attached pricer.html, a single-file 3D print pricing tool. 
status: archived
updated: 2026-11-07T21:18:09.891Z
---

# Review the attached pricer.html, a single-file 3D print pricing tool. 

## You · 2026-10-09 20:57

Review the attached pricer.html, a single-file 3D print pricing tool. Do not edit it. Report findings only: (1) any calculation errors in the cost and price math, including quantity discounts and multi-plate handling; (2) edge cases that could break parsing of STL, 3MF and G-code files; (3) usability and accessibility problems; (4) features a small print business would want. For each finding give a short title, how serious it is, how to reproduce it, and a suggested fix. List the most serious first.

## Code Reviewer · 2026-10-09 21:02

I reviewed `pricer.html` without changing it and found 3 high-severity calculation errors, plus several medium ones. These came from reading the code; I didn't run the tool on real files. The full report is at `H:\ClaudeStuff\3d-print-team\outputs\pricer-review-2026-10-09.md`, ranked most serious first, with how serious each one is, how to reproduce it, and a suggested fix.

**Most serious problems:**
1. **Painted 3MF files show far too many colors (High).** The paint data stores a code for each painted triangle, not a color number, and the tool counts each distinct code as a color. A 2-color painted model can come out as dozens or hundreds of "colors", which pushes the purge amount and time way up.
2. **A plate of different parts is priced per part by default (High).** If one sliced plate holds a 4-part kit, the "per piece" price is about a quarter of the real cost, and the badge still says "Exact: from slicer".
3. **Small orders are underpriced (Medium-High).** On a plate of 8 copies, each piece is charged 1/8 of the plate's print time even when the customer orders 1.
4. **Some G-code files price filament at $0 with no warning (Medium-High).** This happens when the file only gives filament length, not weight.
5. **Hours can show one too few (Medium).** A 1 h 59 m 40 s print shows "1 h 0 min" in the edit boxes, and changing only the hours then drops about an hour.

**Other calculation problems (Medium and lower):**
- "Pieces per plate" only changes labor cost, never filament or time.
- Heat-up time is charged on every piece.
- Calibration can come out wrong on multi-plate projects.
- Modifier and negative parts in a 3MF are counted as solid plastic.
- In G-code, an unused filament slot shifts the material types onto the wrong weights.

The failed-print allowance, margin formula, price rounding, the wholesale check and the quote math are all correct.

**File reading:**
- Some binary STLs are rejected when their header has the wrong triangle count.
- Very large or unusually compressed 3MFs aren't handled.
- G-code from Cura, Simplify3D and Prusa's binary format isn't read.
- Dropping a file just outside the drop zone makes the browser open it and leave the page.

**Data safety:** pasted settings text and the settings sync are stored without checks. A crafted settings text could run code in the page. With several tabs or browsers open, the last one to save overwrites the others.

**Accessibility:**
- Two links can't be reached with the keyboard.
- The margin preset buttons lose keyboard focus after you press one.
- The minutes field has no label for screen readers.
- The price area is read aloud on every change while you drag the slider.

**Features worth adding**, most valuable first: Etsy and eBay fee-aware pricing, shipping, a per-piece cost for extra parts like magnets and screws, a saved product list, batch and plate planning, quantity discounts you set yourself, and PDF quotes with your business details.
