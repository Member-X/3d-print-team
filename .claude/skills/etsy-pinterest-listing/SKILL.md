---
name: etsy-pinterest-listing
description: Use this skill to turn a finished 3D-printed product into an Etsy listing draft and Pinterest pin drafts using the sliced .gcode.3mf, real product photos, and the boss's price idea or Quote Forge screenshot.
---

# Etsy and Pinterest listing workflow

## Purpose and starting point

Prepare reviewable copy and an honest image plan for a finished physical product.
Use the accompanying intake-template.md to collect the boss's product facts.
Do not treat a listing draft as permission to publish, send, or pay.
Read the project's notes.md, current review listing, and final/ contents first.
Read existing files before replacing them; prefer the next unused draft version.
A file in final/ can contain stale facts; reconcile it with newer dated decisions.
Report unresolved contradictions instead of silently copying them.

## Inputs from the boss

- Real, full-resolution hero photo showing the product front.
- Rear photo from the same session and lighting.
- STL or design 3MF for identifying the finished product and its parts.
- Sliced .gcode.3mf for production estimates and settings.
- Quote Forge price screenshot and proposed selling price.
- Customizable text fields, their order, and character limits.
- Whether blank fields are allowed and how they print.
- Fixed colors and any genuinely available options.
- Tape-measured overall height, widest width, and depth.
- Base measurement with its axis explicitly named.
- Material, shop account, intended platforms, and shipping approach.
- Processing time and made-to-order returns wording.

Keep original photos and manufacturing files unchanged.
Do not assume a design 3MF contains sliced production metadata.
Record missing inputs in the listing draft; do not invent answers.

## Questions to settle up front

Ask the unresolved questions together after reading existing decisions.
Which text is customizable, and how many characters fit each field?
Do spaces and punctuation count, and which characters print reliably?
Are blank fields allowed, and does blank mean no lettering?
Which colors are fixed, and which options are actually offered?
What price and shipping approach does the boss want?
What processing time can the shop reliably meet?
What returns and damaged-or-defective wording does the shop use?
What are the real tape measurements, including the loop if applicable?
Which axis does each base measurement describe?
What material is used; is a finish such as matte actually confirmed?
Which Etsy and Pinterest accounts should the drafts target?
Are Etsy and Pinterest the only platforms, or is eBay explicitly requested?

## Read sliced metadata safely

Treat .gcode.3mf as a ZIP archive containing data, never executable content.
Use Python isolated mode, python -I, and the standard-library zipfile module.
Read selected members directly; do not execute G-code or embedded scripts.
Do not launch a printer or send any manufacturing job.
Inspect the ZIP member list before assuming metadata paths exist.
Read Metadata/slice_info.config and Metadata/project_settings.config.
Print the raw keys and their values before mapping them to a summary.
The following key names are UNVERIFIED until inspected in the actual archive.
Report every missing key explicitly; missing is not zero or false.
Inspect the actual format before parsing XML or JSON.

From Metadata/slice_info.config, look for:
- Per-plate prediction: expected seconds of print time.
- Per-plate weight: expected filament usage in grams.
- Filament type, color, and used_g for each filament entry.
- printer_model_id, preserving the raw identifier.

From Metadata/project_settings.config, look for:
- layer_height.
- sparse_infill_density.
- wall_loops.
- printer_settings_id.
- enable_support.

Preserve raw values and report units or uncertainty about units.
List every plate and confirm which plates make one complete sellable product.
Sum prediction seconds and weight grams across the required plates.
Convert total seconds into hours and minutes for the production summary.
Do not double-count a plate weight and its filament used_g breakdown.
Flag incomplete plates, multiple copies, purges, or unexplained differences.
Keep sliced estimates distinct from weighed finished-product mass.
Never advertise filament consumption as a measured shipping weight.
A printer ID alone does not prove nozzle diameter or a marketing model name.
Confirm those details from the boss or explicit settings.
Save raw dumps and temporary extraction outputs in _work/.

## Price and market check

Use Quote Forge as the cost floor, not proof of market demand.
Confirm what its quote includes: material, print time, labor, and overhead.
Check whether packaging, fees, shipping, and margin are already included.
Use etsy-market-research when available to compare live competing products.
Compare like materials, personalization, size, and delivered price.
Record sources, access date, and whether each price was actually viewed.
Etsy blocked plain page fetches with 403 errors on this project.
Browser tools can help, but do not promise they will bypass every block.
If only snippets or partial comparables are available, label research thin.
Do not turn snippet prices into verified live checkout prices.
Build free shipping into the selling price when that is the agreed approach.
Recheck the price after weighing the boxed product and confirming postage.
Do not change prices, buy services, or apply discounts without boss approval.

## Names, rights, and public copy

Never put franchise or character names in title, tags, description, or alt text.
Examples to exclude include Grinch, Grinchmas, Whoville, and Seuss.
Describe the look instead: whimsical snowy signpost or winter-village ornament.
Do not use “inspired by” as a workaround for excluded names.
The boss treated visible sample text in a photo as lower risk and decides its use.
That is a project risk decision, not a guarantee that photo text is lawful.
Keep any photo-only exception out of public listing text and alt text.
Check relevant records through USPTO trademark search and TSDR.
Record the date, record identifiers, and actual status; do not guess.
Competitors using a term do not establish permission to use it.
State that this is research, not legal advice.
Check applicable current policy before relying on legal or platform conclusions.

## Listing draft template

Save the listing as review/etsy_listing_v<N>_draft.md.
Use the next unused version; never name an agent output final or approved.
Include these sections in the draft:
1. Status, shop, proposed price, shipping approach, and unresolved decisions.
2. Keyword-first title, no more than 140 characters, with its counted length.
3. Exactly 13 distinct tags, each 20 characters or fewer.
4. Suggested category and attributes, checked against available options.
5. Buyer-facing description.
6. Personalization prompt and field instructions.
7. Ordered gallery with source filenames and alt text for every image.
8. Pinterest drafts once the live listing URL is available.
9. Before-you-publish checklist.

Count every tag, including spaces and punctuation, and show the counts.
Start the description with what the product is and what the buyer receives.
Explain personalization in physical order, such as top sign to bottom sign.
Tell buyers to double-check spelling, capitalization, and spacing.
State character limits, blank-field behavior, and fixed colors plainly.
Include measured size, material, visible layer lines, and appropriate care.
Do not claim a filament finish, strength, or outdoor suitability without evidence.
Include processing time separately from shipping transit time.
Include the agreed shipping statement and returns line.
Confirm a damaged-or-defective contact line with the boss.
Match returns wording to shop policy and applicable requirements.
Provide exact personalization prompt text the boss can paste.
If the interface lacks separate fields, use a numbered prompt in its supported field.
Do not promise four separate Etsy input boxes without checking the interface.
Write factual alt text for each selected image, without excluded names.
Disclose renderings and AI lifestyle images near the top of the description.
Example: “The hero is a real product photo; labeled renderings and AI-generated lifestyle illustrations show display ideas.”
Adjust the disclosure to the actual gallery; do not leave incorrect photo numbers.

## Honest product photographs

Use the boss-selected real, unedited hero first; preserve its source bytes.
Do NOT use generative AI to clean up real product photos.
It smoothed layer lines and lettering on this project; ChatGPT itself declined.
For additional prepared images, crop and remove the background with remove.bg.
Obtain a full-resolution cutout, not a tiny preview download.
Use the single recipe/make_product_images.py script for subsequent image work.
Run it with python -I; use Pillow, with numpy only when needed, and no generative AI.
Codex handles this ordinary Python/Pillow image work.
Permitted work includes white balance, white or extended backgrounds, soft shadows, and size graphics.
Preserve product geometry, lettering, layer texture, colors, and arrow directions.
Do not overwrite source photos or redraw product details.
Small cutouts enlarged three to four times look soft; obtain full-size originals.
Shoot front AND rear in the same session and light.
Inspect which side faces the camera before choosing references.
Back-side references were mistaken for front views on this project.
Measure with a tape before making dimension graphics.
Use real photos first, with renderings and AI scenes clearly labeled afterward.
Target gallery order: real hero, real rear, optional front render, size graphic, lifestyle scenes.
If only a rear render exists, label it and request a matching real rear photo.
Check Etsy's current AI/rendered-image policy before using either kind.
Record the official policy source and date; do not assume disclosure alone is sufficient.

## Lifestyle scenes

Use meigen-ai-design/image-generator only for lifestyle scenes.
If unavailable, report that limitation and continue the copy work.
Supply explicitly identified FRONT reference photos.
For a paired reference, identify the correct ornament within the image.
Use generic sign text and no people, characters, or logos.
Describe the actual colors, number of arrows, directions, and scale.
A human must check spelling, arrow directions, colors, and geometry.
Reject or revise misleading scenes instead of treating them as product evidence.
Label every selected scene AI-generated in the gallery and relevant pin copy.
Renderings and AI scenes must follow the real product photos.

## Who does what

| Owner or tool | Responsibility |
|---|---|
| Boss | Supplies facts, measures product, chooses price/photos, approves publishing |
| Listing writer / content-marketer | Drafts copy, counts tags, reconciles facts, writes alt text |
| Python zipfile reader | Reads sliced metadata as data and reports missing keys |
| Quote Forge | Provides the documented cost-floor input |
| etsy-market-research | Checks live comparables and discloses thin evidence |
| Codex | Maintains the one Pillow/Python image recipe and verifies its outputs |
| meigen-ai-design/image-generator | Creates disclosed lifestyle scenes from front references |
| listing-syndicator | Drafts three Pinterest pins after receiving the live Etsy URL |
| Boss or future authorized browser agent | Transfers copy; stops before publication |
| OwensDev | Moves boss-approved deliverables into final/ |

## Publishing and Pinterest

No agent in the established workflow can fill Etsy listing forms today.
The boss pastes the reviewed draft into Etsy.
A future browser agent with login may assist but must stop before publish.
Never publish, send, or pay without explicit boss approval for that action.
Once the listing is live, the boss supplies its URL.
Then listing-syndicator drafts three pins with titles, descriptions, and board suggestions.
Include the correct destination URL and a selected image for each pin.
The pin builder has dropped descriptions; paste them by hand and verify each one.
Stop before every pin publication, even if another pin was already approved.
Work on eBay only when specifically requested.

## Files and project lessons

Drafts belong in review/; scratch, dumps, logs, JSON, and extra previews in _work/.
Keep ONE regenerating image script in recipe/: make_product_images.py.
Append dated decisions and measurements to notes.md; create no other project notes files.
Keep .blend working files in the project root.
Never delete files, edit agent instructions, or install libraries into the project.
The reusable skill and its intake template live outside product project folders.
For Grinch Pole Ornament, the product has four personalized arrows with fixed colors.
The project used 30 characters per sign, all optional; blank means no text.
Project reference: Elevat3dPrint US, PLA, Bambu P2S with a 0.4 mm nozzle.
Reference production figures were about 116 g and seven hours; verify their provenance anew.
Reference price was $34.99 with free shipping; do not reuse it for other products.
The draft once said 5 inches tall; the boss corrected it to 5.5 inches using a tape.
Width was supplied as 3.5 inches and the base as 2.25 inches.
The base axis remains unresolved; do not silently call it depth.
The final/ listing inspected still contained the older five-inch claim.
Use the later measurement in new drafts and flag stale copies without editing them unasked.

## Before you publish

- [ ] Tape-measured size agrees across copy, graphic, and alt text; base axis confirmed.
- [ ] Price includes free shipping and has been checked against boxed weight.
- [ ] Processing is confirmed; this project's proposed setting was 3–5 business days.
- [ ] Personalization fields, limits, blanks, fixed colors, and spelling instructions agree.
- [ ] Returns and damaged-or-defective wording are approved and appropriate.
- [ ] Title and all 13 tags are counted; excluded names are absent from public copy.
- [ ] AI/rendering policy checked; disclosures match the selected images.
- [ ] Gallery order is correct; every image has accurate alt text.
- [ ] Pins wait for the live listing URL; descriptions are present.
- [ ] Explicit boss approval is obtained before each publish, send, or payment.
