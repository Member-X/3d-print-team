---
thread: spy46vos
agent: codex
title: Write two Markdown files for a reusable Claude Code skill (this is a d
project: Grinch Pole Ornament
status: archived
updated: 2026-11-07T21:18:09.896Z
---

# Write two Markdown files for a reusable Claude Code skill (this is a d

## You · 2026-10-28 09:40

Write two Markdown files for a reusable Claude Code skill (this is a documentation task, no code to run beyond saving files). Create the folder H:\ClaudeStuff\3d-print-team\.claude\skills\etsy-pinterest-listing\ and save (1) SKILL.md with YAML frontmatter (name: etsy-pinterest-listing; description: one paragraph saying use it to turn a finished 3D-printed product into an Etsy listing draft and Pinterest pins, using the sliced .gcode.3mf, photos and price idea) and about 150-250 lines of plain-language body, and (2) intake-template.md, a one-page fill-in checklist with blanks the boss copies per product. Do not delete or edit anything else, never overwrite existing files without reading them first, and read H:\ClaudeStuff\3d-print-team\outputs\Grinch_Pole_Ornament\notes.md and review\etsy_listing_v1_draft.md (also check final\ if present) first so the skill matches what really happened on the Grinch Pole Ornament project (4-arrow personalized signpost ornament, 5.5 in tall measured by tape, 3.5 in wide, base 2.25 in, 116 g PLA, about 7 h print, $34.99 free shipping, shop Elevat3dPrint US, Bambu P2S 0.4 mm). Sections to include: (1) inputs the boss provides: hero photo, STL/3MF, sliced .gcode.3mf, Quote Forge price screenshot, which text is customizable and limits, fixed colors, tape-measured size; (2) automatic extraction from the .gcode.3mf, which is a zip read with python -I zipfile and never executed: Metadata/slice_info.config (per-plate prediction seconds, weight g, filament type/color/used_g, printer_model_id) and Metadata/project_settings.config (layer_height, sparse_infill_density, wall_loops, printer_settings_id, enable_support), sum plates, and print raw keys first and report missing ones because key names are unverified; (3) questions to ask up front: custom fields and character limits, blank fields allowed, fixed colors, price and shipping approach, processing time, returns for made-to-order, real measured size, material, accounts, platforms; (4) pricing: Quote Forge as cost floor, etsy-market-research validates against live comps, Etsy blocks plain page fetches (403) so research may be thin and must be flagged, free shipping built into price, recheck after boxed weight; (5) IP rules: never put franchise or character names such as Grinch, Whoville, Seuss in title, tags, description or alt text, describe the look instead, sample text visible in a product photo is lower risk and the boss decides, check USPTO TSDR, research not legal advice; (6) listing copy template: title up to 140 characters keyword-first, 13 tags each 20 characters or fewer (count them), description sections (what it is, how to personalize with spelling double-check, size/material/care, processing and shipping, returns line), personalization prompt text, alt text per photo, disclosure line for renderings and AI images; drafts go in the project review/ folder as etsy_listing_v<N>_draft.md and decisions are appended as a dated section to notes.md, never other .md files in the project, never name files final or approved; (7) photo policy: real unedited hero first, do NOT use generative AI to clean up real product photos (it smooths layer lines and text; ChatGPT itself declined), instead crop, cut out the background with remove.bg at full resolution, then use the single Pillow script recipe/make_product_images.py (python -I, no AI) for white balance, white or extended background, soft shadow, size graphic; small cutouts enlarged 3-4x look soft so get full-size originals; shoot front AND rear in the same session and light; check which side faces the camera before generating lifestyle scenes (back-side references were used by mistake once); renderings and AI lifestyle scenes are labeled and placed after the real photos; check Etsy's current AI/rendered image policy; verify measurements with a tape (first estimate was off); gallery order: real hero, rear, front render if any, size graphic, lifestyle scenes; lifestyle scenes come from meigen-ai-design/image-generator using FRONT reference photos with generic sign text and no people, characters or logos, then a human check for misspelled text, arrow directions and colors; (8) publishing: no agent can fill in Etsy listing forms today so the boss pastes the draft into Etsy (or a future browser agent with login that stops before publish); once live the boss sends the URL and listing-syndicator drafts 3 Pinterest pins (titles, descriptions, board suggestions), pin builder has dropped descriptions so paste them by hand, stops before every publish; eBay only if requested; never publish, send or pay without explicit boss approval; (9) tooling notes: browser tools help because Etsy blocks fetches; agent file rules (drafts review/, scratch _work/, ONE regenerating script recipe/, notes.md, .blend files stay in the project root, never delete); Codex for Pillow/Python image scripts; image generator only for lifestyle scenes; (10) a who-does-what table and a short before-you-publish checklist (size, free shipping, processing 3-5 business days, personalization fields, returns line, AI disclosure, photo order, alt text, pins after live). Also add a short note in the skill that the Grinch draft once said 5 in tall and was corrected to 5.5 in after a tape measurement. In your reply, list the two files created and say if you could not write them.

## codex · 2026-10-28 09:45

Created and verified two review drafts:

- [Skill document](review/etsy_pinterest_skill_v1_draft.md) — YAML frontmatter and 247-line body.
- [Intake checklist](review/etsy_pinterest_intake_v1_draft.md).

I could not write to the requested `.claude/skills/etsy-pinterest-listing/` folder because it is outside this session’s writable workspace. These copies are ready to become `SKILL.md` and `intake-template.md`. No existing files were changed.

## You · 2026-10-28 10:19

do I just need to rename and move the files to the correct location?

## codex · 2026-10-28 10:19

Yes. Move and rename the two drafts into:

`H:\ClaudeStuff\3d-print-team\.claude\skills\etsy-pinterest-listing\`

- `review\etsy_pinterest_skill_v1_draft.md` → `SKILL.md`
- `review\etsy_pinterest_intake_v1_draft.md` → `intake-template.md`

Create the destination folder if needed. If either destination file already exists, read it before replacing it. No content changes are needed.

## You · 2026-10-28 10:23

done

## codex · 2026-10-28 10:23

Great—the skill is now in place as `etsy-pinterest-listing`, with its intake template alongside it. No further renaming is needed.

## You · 2026-10-28 10:23

how is this skill used

## codex · 2026-10-28 10:24

Use it in **Claude Code with `H:\ClaudeStuff\3d-print-team` open as the project**.

1. Copy `intake-template.md` into the product’s working folder and fill in the blanks. Keep the original as your reusable template.
2. Supply the photos, STL/3MF, sliced `.gcode.3mf`, Quote Forge price screenshot, customization limits, fixed colors, and tape-measured dimensions.
3. Ask Claude:

> Use the etsy-pinterest-listing skill for Grinch Pole Ornament. Read the completed intake and product files in outputs/Grinch_Pole_Ornament. Create Etsy listing and Pinterest pin drafts for my review. Ask for any missing information. Do not publish anything.

You can also invoke it with **`/etsy-pinterest-listing`** if Claude Code shows it in the slash-command menu.

The skill gives Claude the reusable instructions; the intake supplies the facts for each product. You review the resulting drafts before posting them.

I couldn’t reread the installed file because the file-reading tool failed, so this guidance is based on the setup described above.
