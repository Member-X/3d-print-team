---
thread: tqlcqcmp
agent: codex
title: Review the attached pricer.html, a single-file 3D print pricing tool. 
status: archived
updated: 2026-12-13T19:27:48.244Z
---

# Review the attached pricer.html, a single-file 3D print pricing tool. 

## You · 2026-10-09 20:50

Review the attached pricer.html, a single-file 3D print pricing tool. Do not edit it. Report findings only: (1) any calculation errors in the cost and price math, including quantity discounts and multi-plate handling; (2) edge cases that could break parsing of STL, 3MF and G-code files; (3) usability and accessibility problems; (4) features a small print business would want. For each finding give a short title, how serious it is, how to reproduce it, and a suggested fix. List the most serious first.

## codex · 2026-10-09 20:52

Reviewed **abh3uleg-pricer.html without editing it**. Findings below are ordered by severity. **VERIFIED** means reproduced by executing the extracted functions; other findings come from source inspection. Browser interaction was not tested.

1. **High — Incomplete slicer data produces an “exact” quote** — VERIFIED  
   **Where:** `fromGcode`, `parseSlice`, lines 446–483.  
   **Reproduce:** Import G-code containing only `; filament used [g] = 12`. It accepts 12 g and **zero printing time**. Time-only input likewise accepts zero material. A weight-only 3MF plate behaves similarly.  
   **Fix:** Track missing values separately from zero; require correction before quoting and identify incomplete slicer data.

2. **High — Partly filled plates are undercharged** — VERIFIED  
   **Where:** `costs`, line 528; quote snapshots, lines 919–925.  
   **Reproduce:** Set plate handling to 10 minutes, labor to $60/hour, pieces per plate to 10, and quantity to 1. Plate handling costs **$1 instead of $10**. At quantity 11, total handling is $11 instead of $20.  
   **Fix:** Calculate actual plate runs with `ceil(quantity / capacity)`. Preserve plate capacity in quote lines so quantity edits recalculate handling.

3. **High — Object count is treated as identical sellable items**  
   **Where:** `parseSlice`, line 451; `effective`, line 515.  
   **Reproduce:** Import a single plate containing a large body and a small lid. “One item” automatically divides total grams and time by two, although neither object necessarily costs half—and together they may form one product.  
   **Fix:** Ask for sellable units per plate; distinguish identical copies, mixed products, and assembly components.

4. **High — Multi-plate material merging loses distinct costs** — VERIFIED  
   **Where:** `filKey`, line 502; `effective`, line 514.  
   **Reproduce:** Combine a white PLA Basic plate with a white PLA-CF plate. Both become one filament slot because the key reduces both materials to `PLA` plus color. Only one library price can then apply.  
   **Fix:** Preserve full material identity and filament assignments when aggregating plates.

5. **High — G-code assigns material to the wrong filament slot** — VERIFIED  
   **Where:** `fromGcode`, lines 479–482.  
   **Reproduce:** Import `filament used [g] = 0, 10` with `filament_type = PLA;PETG`. The parser removes the zero before pairing materials, reporting **10 g PLA instead of PETG**.  
   **Fix:** Pair weights and types by their original indices, then remove unused entries.

6. **High — Invalid inputs can turn an invalid quote into $0.00** — VERIFIED for zero-flow calculation  
   **Where:** settings input handler, line 562; `estimate`, lines 488–496; `money`, line 296.  
   **Reproduce:** Set average flow to zero: calculated time becomes `Infinity`, which the currency formatter displays as $0.00. Negative rates and overrides are also accepted by handlers despite HTML minimums. Settings imports bypass validation.  
   **Fix:** Validate finite values and meaningful ranges on every input/import path. Block quoting on invalid calculations rather than formatting them as zero.

7. **High — Ordinary XML variations silently lose 3MF geometry** — VERIFIED for reordered triangle attributes  
   **Where:** `attrs`, `parseMesh`, `parseModel`, lines 347–405.  
   **Reproduce:** Change `<triangle v1="0" v2="1" v3="2"/>` to `<triangle v2="1" v1="0" v3="2"/>`. The triangle disappears. Single-quoted attributes and namespace-prefixed elements also fall outside these regexes. Mixed vertex attribute ordering can partially load vertices and invalidate indices.  
   **Fix:** Use namespace-aware XML parsing, read attributes by name, and validate every triangle index.

8. **High — Invalid STL geometry is accepted for pricing** — VERIFIED for nonfinite coordinates  
   **Where:** `stlGeom`, lines 360–373.  
   **Reproduce:** Supply a triangle containing `vertex NaN 0 0`; parsing succeeds with `NaN` volume. Open meshes and oppositely wound disconnected shells also lack checks; signed volumes can cancel.  
   **Fix:** Reject nonfinite coordinates, check mesh closure and winding, and flag unreliable volume instead of producing a normal quote.

9. **Medium — Nonprintable 3MF objects are included** — VERIFIED  
   **Where:** `geom3MF`, lines 432–435.  
   **Reproduce:** Set every build item to `printable="0"`. The empty filtered list triggers a fallback that loads resource objects anyway.  
   **Fix:** Distinguish an absent build list from one containing no printable items.

10. **Medium — 3MF assemblies can be silently incomplete**  
    **Where:** `geom3MF`, lines 420–435.  
    **Reproduce:** Use missing component references or nesting deeper than eight levels alongside valid geometry. Those components disappear without a warning. Root selection also guesses a `.model` filename instead of resolving package relationships.  
    **Fix:** Resolve package relationships and component paths explicitly; detect cycles and report unresolved or skipped components.

11. **Medium — File readers lack robust format and size checks**  
    **Where:** `readZip`, `stlGeom`, `fromGcode`.  
    **Reproduce:** Append trailing bytes to a binary STL: exact-length detection sends it to the ASCII parser. Supply G-code with only `;TIME:3600` and filament length: its estimates are unrecognized. Large compressed 3MF geometry has no decompressed-size limit.  
    **Fix:** Harden binary detection; add explicit supported G-code dialects and unit conversions; validate ZIP methods, offsets, integrity, and resource limits.

12. **Medium — Time override fields can drop an hour** — VERIFIED  
    **Where:** `update`, line 830.  
    **Reproduce:** Load 7,190 seconds—1 h 59 min 50 sec. The override fields display **1 h 0 min**, while the summary rounds to 2 h. Editing either field can commit the incorrect duration.  
    **Fix:** Round total minutes first, then derive hours and remaining minutes.

13. **Medium — Failed-print allowance omits repeat handling labor**  
    **Where:** `costs`, line 528; `lineCalc`, line 919.  
    **Reproduce:** Increase the failure allowance with significant plate handling labor. Only material and machine costs receive the retry allowance; labor for clearing and restarting failed plates does not.  
    **Fix:** Add expected retry handling labor, separately from finishing and packaging.

14. **Medium — “Copy this item’s quote” exposes internal costs**  
    **Where:** `lastQuote`, line 870.  
    **Reproduce:** Copy an item’s quote from the Pricer tab. It includes target margin and cost to make, unlike the customer-facing Quote-tab export.  
    **Fix:** Make customer-safe text the default and offer a clearly labeled internal breakdown separately.

15. **Medium — Keyboard and screen-reader access has gaps**  
    **Where:** lines 185–191, 265, 943.  
    **Reproduce:** Navigate using Tab: “Use detected values” and “Edit library” are anchors without `href` or keyboard behavior. The two time inputs share one wrapping label without individual hour/minute names. Quote totals change outside a live region.  
    **Fix:** Use buttons, individually label both time inputs, and announce recalculated quote totals.

16. **Medium — Discounts lack a loss warning**  
    **Where:** `calcQuote`, lines 935–943.  
    **Reproduce:** Apply an order discount greater than the quote’s profit margin. Negative profit is calculated, but no prominent warning identifies the below-cost sale; line profit remains before discount.  
    **Fix:** Show a clear below-cost warning and label line profits as before discount.

17. **Medium — Businesses cannot include all selling costs**  
    **Where:** cost settings and quote totals.  
    **Reproduce:** Prepare a marketplace order requiring a percentage fee, fixed transaction fee, shipping, and additional finishing supplies. These lack dedicated inputs.  
    **Fix:** Add configurable selling fees, shipping, tax, and miscellaneous cost lines; account for percentage fees when solving for the target margin.

18. **Low — Quote history and production planning are missing**  
    **Where:** quote basket and settings persistence.  
    **Reproduce:** Try to archive a sent quote, revise it while retaining the original, record a deposit, or schedule its plate runs. The app provides one mutable basket.  
    **Fix:** Add saved quote IDs/revisions, customer details, expiry and payment status, plus per-plate production counts and capacity.

**Summary:** Findings only; no files created or changed. The greatest risks are incomplete “exact” imports, fractional plate handling, and lost material identities. Physical dimensions are not applicable to this HTML review.
