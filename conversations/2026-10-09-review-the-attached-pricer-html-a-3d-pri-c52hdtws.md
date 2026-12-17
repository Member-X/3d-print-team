---
thread: c52hdtws
agent: etsy-market-research
title: Review the attached pricer.html, a 3D print pricing tool I use for ret
status: archived
updated: 2026-12-13T19:27:48.245Z
---

# Review the attached pricer.html, a 3D print pricing tool I use for ret

## You · 2026-10-09 20:58

Review the attached pricer.html, a 3D print pricing tool I use for retail and wholesale. Do not edit it. Report findings only. Focus on: whether the default margins and rates are sensible for a small print business selling retail and wholesale; what a missing feature would cost me in wrong prices; what an Etsy or craft-fair seller would want that this lacks; and anything confusing in the wording for a customer or for me. For each point give a short title, how much it matters, and a suggested change. List the most important first.

## Etsy-research · 2026-10-09 21:03

### 2026-10-09 — Review of pricer.html (read only, nothing edited)

**Basis:** I read the full file (999 lines) and worked the numbers by hand from the starting values. I did not run it in a browser. Example used below: the built-in cable clip, 18.4 g, 1 h 52 min, Bambu PLA Basic at $19.99/kg.

At the default 65% retail margin it prices at **$13.86**, with a cost to make of about $4.85. Wholesale at 35% margin and 1 piece is **$7.46**, falling to **about $5.00 at 25 pieces**.

Etsy fee percentages below are from my memory, not checked this session. Confirm them before building anything.

---

### 1. Marketplace and card fees are not in the price. Matters: high
The footer says "Prices exclude marketplace and payment fees", so the "profit" shown is before Etsy takes its cut.

- On the $13.86 example, Etsy takes roughly 6.5% transaction + 3% + $0.25 payment + $0.20 listing, about $1.77. Profit drops from $9.00 to about $7.20, which is a real margin of 52%, not 65%.
- If Etsy's offsite ads fire (12–15%), another $1.70–$2.10 comes off.
- A craft-fair card reader costs about 2.6% + a few cents.

**Change:** Add a "Sales channel" setting (Etsy / craft fair cash / craft fair card / direct / wholesale invoice). Each carries a percent fee and a fixed fee per sale. Price should be `(cost + fixed fee) / (1 − margin − fee%)`. The "profit" figure should then be net of fees.

### 2. Margin on cost under-prices long prints. Matters: high
Profit scales with cost, not with how long the printer is tied up. Your printer is the bottleneck.

- The 1.9 h clip earns $9.00 profit, or about **$4.80 per printer hour**.
- A 10 h, 30 g print costs about $7.40 and sells at about $21. That is $13.80 profit, or about **$1.40 per printer hour**.
- Wholesale is worse: the 25-piece clip earns $1.75 profit per 1.87 h, about **$0.94 per printer hour**.

The machine rate is only $0.27/h and nothing charges for the printer being occupied. "Profit per printer hour" is displayed but never enforced.

**Change:** Add a setting "Minimum profit per printer hour" (suggest $3–5 retail, $2 wholesale). Price becomes the larger of the margin price and `cost + floor × hours`. Show a warning chip when the floor is what set the price.

### 3. Shipping is excluded, and Etsy buyers expect it priced in. Matters: high
Nothing helps you decide between "free shipping, baked in" and "charge shipping".

**Change:** Add per-item shipping cost (or weight plus a small rate table) and a toggle "Free shipping: add to price". Include it in the fee base, because Etsy takes its percentage on shipping too.

### 4. "Copy this item's quote" leaks your cost and margin. Matters: high
The Quote tab promises "Your costs and margins stay private". The Pricer tab's copy button does not. It outputs `Type: Retail, 65% margin` and `Cost to make: $4.85 per piece`, plus grams and print time. If you paste that to a customer, you have just shown them your markup.

**Change:** Make the single-item copy match the Quote tab (item, quantity, price, total only). Or rename the button "Copy my notes (private)" and add a separate customer copy.

### 5. Several defaults are on the low or odd side. Matters: medium
- **Packaging $0.60.** A poly mailer, label, insert card and tape usually run $0.75–$1.50 on Etsy. $0.60 only fits a bag at a craft fair.
- **Failed-print allowance 5%.** This is fine for tuned single-color work. Multi-color and new designs are more like 10–15%. The allowance also ignores labor lost on a failure. Suggest 8% as a default and a hint for multi-color.
- **Minimum price $3 never triggers.** With 10 minutes of handling at $20/h plus $0.60 packaging, the cost alone is above $3.90. It gives false comfort. Suggest $6 (retail), or tie it to the fee floor from item 1.
- **Finishing 3 min per piece** is tight once you count removing it from the plate, support cleanup, a quality check and packing. Suggest 4–5 min.
- **No overhead line.** There is nothing for photos, listing time, Etsy ads, software, build plates, bookkeeping or a dryer. The profit margin is silently doing that job. Say so in the UI, or add a flat "overhead per piece" or "overhead per printer hour".
- **Filament price is list price.** No shipping, tax, or spool-end waste. This is small, but worth a 3–5% "filament waste" field.

The electricity ($0.17/kWh, 130 W), printer price/life and $0.05/h upkeep defaults look reasonable. They barely move the price either way.

### 6. Wholesale defaults are sensible, but the check is misleading at 1 piece. Matters: medium
The 35% default with the "shop can double it" test is a good idea and roughly right. Details:

- At qty 1 the example wholesale price is 54% of retail, so the red "Above half" box shows. By qty 5 it passes. That is correct but may look like a bug. Add one line: "Wholesale is normally quoted at 10+ pieces."
- Wholesale reuses retail finishing and packaging time. Bulk packing is usually cheaper, and there are no marketplace fees. The tool does not model either, so wholesale is slightly overpriced against your true cost and then still thin on profit per hour (item 2).
- There is no minimum order quantity, case-pack size or payment terms. A wholesale buyer asks for those first.

**Change:** Add "Wholesale minimum order" and "Pieces per case". Let wholesale have its own packaging and finishing values.

### 7. Rounding and craft-fair price tags. Matters: medium
The default is "Nearest cent", so you get $13.86. A tag at a fair should read $14 or $15, and cash change makes odd prices annoying. Also:

- The option list only rounds up, so $13.01 becomes $14.
- There is no "round to nearest $1 or $5".
- Sales tax is excluded. Many fairs price tax-inclusive.

**Change:** Default retail rounding to "Up to next $1" or "$x.99". Add "Round to nearest $1 / $5" and a "tax-inclusive price" toggle (fair rate, shown separately).

### 8. Features an Etsy or craft-fair seller will reach for. Matters: medium
- **Sale headroom.** A "list price so that 20% off still hits margin" helper. Etsy sales and coupons are routine.
- **Size or color variants** from one file. Today you re-drop the file or use Scale each time.
- **A saved product list (price book).** Today each file must be re-dropped, and only the quote basket persists.
- **Bundle and multi-buy pricing** ("3 for $X") and a **customization surcharge**.
- **Batch vs order.** Stock made in batches of 10–20 but sold one at a time. "Quantity" currently serves both purposes.
- **Fair costs.** Booth fee and gear spread across expected sales (break-even sales count).
- **CSV or print export** of prices for shelf signs and Etsy listing entry.
- **A model license % per sale** (the current license field is a flat $ per piece, default $0).

### 9. Quote tab gaps. Matters: medium
- **Discount can go below cost with no warning.** The total margin is shown, but nothing turns red. Add a warning below, say, 15–20%.
- **Item names default to the file name** (`Final_v3_fixed` style). The customer sees them. Prompt for a customer-facing name.
- **Missing from the customer text:** business name, date, quote validity, lead time, shipping line, deposit terms, and filament color (it is known but not output).
- **Quote lines are frozen when added.** If you change rates afterward, old lines keep old costs. That is probably right, but nothing says so.

### 10. Wording that confuses. Matters: low–medium
- **"Prices exclude marketplace and payment fees, shipping and tax"** reads like a customer disclaimer. For you it should say: "Etsy and card fees are NOT in this price. They come out of your profit."
- **"Barely pays for your time" and "Hobby money" on the Thin band.** Your time is already in "Cost to make", so this is wrong or contradictory. Reword to "Thin: little left for fees, overhead and mistakes."
- **"Where most makers selling direct land"** is an unsupported claim. Replace it with a neutral description.
- **"Cost to make"** includes your own wages at $20/h, so it is not out-of-pocket. Rename to "Cost incl. your time", or split "Cash cost" from "Your time".
- **"Quantity" vs "Pieces per plate"** is unclear. Add hints: "How many the customer is buying" and "How many fit on one plate (shares plate-change time)". "Plate" is slicer jargon.
- **"Profit" column in Price by quantity** is the total for that row, not per piece. Label it "Total profit".
- **"Profit per printer hour"** needs a one-line note that your handling pay is not included.
- **The wholesale check** says "about 41% margin at this quantity" without saying it is the margin that keeps price at half of retail.
- **"Markup on cost"** shows `%` and `×` together. Pick one.
- **The Thin wholesale preset (25%)** sits on the boundary, so the hint under the slider says "Typical". Make the Thin preset 20%.

### 11. Estimated (STL) prices are shown as confidently as exact ones. Matters: low–medium
STL estimates are ±25%, flagged only by a small badge. The big price looks the same either way. The estimator also assumes sparse default infill and layers, so under-estimates are the dangerous side.

**Change:** When the source is an estimate, show the price as a range, or add a "+15% estimate buffer" toggle that defaults on.

### 12. One-click destructive buttons. Matters: low
"Restore starting values" wipes every rate on one click, with no confirmation. The Filament and Quote screens already use "click again to confirm". Do the same here, and for Import settings.

---

### Could not verify
- I did not run the file in a browser, so layout and behavior are read from code only.
- Current Etsy fees and offsite-ad rates are from memory and not checked.
- I did not check the filament prices in the library against the Bambu or Hobby Lobby sites. The file says they were read on 2026-10-09.
- "Typical" retail margin bands and the 2× shop-markup rule are the tool's assumptions, not data I confirmed.
- The `/api/pricer-settings` sync was not exercised.

**Suggested order if you act on this:** items 4, 1 and 2 are the ones that change money or leak data. Do 3 and 5 next. Everything else is polish.
