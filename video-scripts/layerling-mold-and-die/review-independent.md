# Independent review: Seven Molds From One Click (Layerling Mold & die, v1.201)

Reviewed: scratchpad mold-draft.md (not edited). I checked it against moldTool.up.ts, MoldPanel.up.tsx and messages.up.ts (v1.201.0) and against past scripts in video-scripts/.
Overall, the tool facts check out: the defaults, four keys with one smaller, 0.07 x sheet for cutting, slip at 10 %, the floor of 3 mm, the thin-wall warning, the undercut remedies, "Closed round the master", the natches and the "Contour shell" label. The main problems are the PLA temperature that contradicts earlier videos, missing safety and print-quality lines, and a "seven molds" claim that the script contradicts itself.

---

## MUST FIX

### M1. PLA softening temperature contradicts five earlier videos
- This draft (HEAT section): "PLA starts to soften at about a hundred and thirty Fahrenheit, that's fifty-five Celsius."
- 7-filaments-one-printer.md:17: "PLA starts to soften around a hundred and forty Fahrenheit, about sixty degrees Celsius"
- food-safe-filaments short: "PLA softens around a hundred and forty Fahrenheit, about sixty Celsius"
- cookie-cutter-tree.md:72 and holiday-snack-tray.md:165: "PLA starts to soften around a hundred and forty Fahrenheit, that's about sixty Celsius"
- Fact-checks for the snack tray verified 60-65 °C (Tg, Netzsch).

The 55 °C comes from Layerling's own warning ("PLA softens from about 55 °C"), which will be on screen. So keep the channel's number and explain the app's lower one:
- Replace: `PLA starts to soften at about a hundred and thirty Fahrenheit, that's fifty-five Celsius.`
- With: `PLA starts to soften around a hundred and forty Fahrenheit, that's about sixty Celsius, and Layerling warns you a little before that.`
- Card: `PLA SOFTENS ~140°F / 60°C → PETG OR ASA` (not 130°F / 55°C).
- Word cost: +6. Covered by the cut in S6.

### M2. No resin safety line in a video that opens on "a two-part mold for resin"
NIOSH says to use chemical-resistant gloves (thick nitrile, not latex or cotton) and as much ventilation as you can, because smell is no guide to safety. Viewers will mix resin straight after this video. Add it to WHAT TO MIX, after the mix sentence:
- Add: `When you mix resin, wear nitrile gloves and work somewhere with good airflow.` (13 words, about 4 s)
- Visual: card `NITRILE GLOVES · GOOD AIRFLOW`.

### M3. "Seven molds" contradicts "The last one isn't a mold at all"
The hook says "seven different molds" and lists "a stamp that presses it into leather". Then the STAMP AND DIE section says "The last one isn't a mold at all." Commenters will catch that. There is a second problem: the hook says the pawn became all seven. A Core mold for a vessel on a solid pawn will fire the "inside is wider further in than at the opening" warning, or at least look nonsensical, and later sections use other masters (soap bar, mushroom, planter, cup, star). Check in the app that the pawn gives a sensible result for the core mold and the die before filming this hook. If it doesn't, use the line below.
- Replace: `This little chess pawn just became seven different molds. A two-part mold for resin, a candle mold, a silicone pour box, even a stamp that presses it into leather. Each one took a single click in a free CAD program that runs in your browser.`
- With (if the pawn really makes all seven): `This little chess pawn just became six different molds and a stamp. A two-part mold for resin, a candle mold, a silicone pour box, even a stamp that presses it into leather. Each one took a single click in a free CAD program that runs in your browser.` (+2 words)
- Or, if it doesn't: `One panel, seven ways to copy a shape. A two-part mold for resin, a candle mold, a silicone pour box, even a stamp that presses into leather. Each one takes a single click in a free CAD program that runs in your browser.`
- Title and visual tag: `6 MOLDS + A STAMP · 1 CLICK`, or keep "7" with `7 MOLDS & DIES`. Video title, for example: "One Click, Seven Molds and Dies: Layerling's Free Mold Maker".

---

## SHOULD FIX

### S1. Layer lines show on the cast (missing)
The script says "Layer lines grip" but never says that every layer line copies onto the cast, which is the first thing new mold printers complain about. Composite suppliers (Easy Composites, Dynamism) recommend fine layers, a sealing coat and a PVA release. The existing closer is also an AI-style aphorism, so replace it:
- Replace: `Layer lines grip, and a little prep saves the cast.`
- With: `Every layer line shows up on the cast, so print the inside at a fine layer height, and sand or coat it smooth.` (+12 words)

### S2. Platinum silicone may not cure against a printed master (missing)
The pour box section has you print the master and pour silicone around it. Smooth-On warns that platinum-cure silicone can stay tacky against some printed surfaces, resin prints most of all, even under a sealer. Its advice is to let the sealer dry and test a small patch first.
- In SILICONE, replace: `When you pour, seal the master and the box first, set the frame in its groove, and pour in a thin stream into one corner.`
- With: `Seal the master and the box first, and test a dab of silicone on it, because some prints stop it from curing. Then set the frame in its groove, and pour in a thin stream into one corner.` (+15 words)

### S3. The mold has to be watertight (missing print setting)
Thin resin wicks between perimeters and into the infill. One line in PRINTING AND CLAMPING, after the wall sentence:
- Add: `In your slicer, give it at least three walls, so thin liquid can't seep into the infill.` (16 words)
- Visual: card `3+ WALLS · WATERTIGHT`. Use a card only; no slicer footage is needed.

### S4. The setup promise is answered, but the wording drifts
The setup says "the one setting that decides whether your cast comes out". The two-part section names it ("That one setting I mentioned is where the halves split, the parting line"). The ending then turns it into "the parting line and the undercut warnings". It also isn't really a setting: Layerling picks it for you. Tighten both ends:
- Setup, replace: `and the one setting that decides whether your cast comes out at all.`
- With: `and the one thing that decides whether your cast comes out at all.`
- Two-part, replace: `That one setting I mentioned is where the halves split, the parting line.`
- With: `That one thing I mentioned is where the halves split, the parting line.`
- End, replace: `And whichever you pick, watch the parting line and the undercut warnings. They decide whether your cast comes out.`
- With: `And whichever you pick, check the parting line and any red undercut before you print. That's what decides whether your cast comes out.`

### S5. Natches line is wrong and too long (26 words)
Natches don't remove the need to bed the master in clay. Printing the two cases does that (Layerling: "without bedding the master in clay").
- Replace: `Natches are the little bumps and matching dips that lock the two plaster halves together, so you don't need to bed the master in clay first.`
- With: `Natches are little bumps and matching dips that lock the plaster halves together. And because the cases are printed, you never bed the master in clay.`
- TTS: listen to "natches" (should sound like "matches" with an N). If Ryan gets it wrong, add it to pronunciations.json.

### S6. AI tells and closers (these cuts also pay for the additions)
- `Here's the nice part.` is a staged opener. Cut it (-4) and start with `Your master stays exactly where it is.`
- `so the sheet gets pressed, not squeezed` is a not-X-but-Y contrast. Replace with `so the sheet is shaped without being crushed.` (same length)
- `Cut is different. The gap shrinks to a few percent of the sheet,` gives "a few percent" when the real figure is 7 %, and the card says ~7 %. Replace with `For Cut, the gap drops to about seven percent of the sheet,` (-2)
- `I'm using Layerling version one point two zero one here, the one on the website right now, so your panel should match mine.` Cut "the one on the website right now," (-7). It dates the video. For TTS, say `one point two oh one`, which is how people read a version number.
- `Just be careful there.` is filler. Cut it (-4) and start `If you take away a vent at a high point...`.
- No em dashes, no "plastic", "filament" used, US spelling, no selling assumption, no behind-the-scenes references. Good.

---

## OPTIONAL

### O1. Degassing
The script handles air with vents and the slow corner pour, which is enough for screen footage. If time allows, add to WHAT TO MIX: `Stir slowly, so you don't whip air into it.` (9 words)

### O2. Candles: say the material where it matters
Hot wax is covered in the heat section, but candle makers jump to chapters. In CANDLES, add after the notch sentence: `Wax goes in hot, so print this one in PETG too.` (11 words)

### O3. Key play does not come from the fit test automatically
For lids, Printer play feeds in automatically. In the mold panel, "Key play per side" is a separate field (I found no link in MoldPanel), so "gives you the right number" could mislead.
- Replace: `The fit test from the lids video gives you the right number.`
- With: `The fit test from the lids video tells you what to type in here.`

### O4. "kilo"
`Add the price per kilo` is fine spoken US English. `per kilogram` is clearer if the panel label says kg.

### O5. Food
No food or chocolate is implied (soap, candles, concrete, slip), so no food-contact line is needed. If a Short ever shows chocolate, link the food-safe video and add the caveat there.

---

## Item checks requested

| # | Check | Result |
|---|---|---|
| 1 | Omissions | Resin PPE (M2), layer lines on the cast (S1), platinum silicone inhibition (S2), watertight walls (S3), degassing (O1). Mold release and sealing are already present. Food: not needed. |
| 2 | Framing | "Seven molds" vs "isn't a mold at all" (M3). The promise is answered but the wording drifts (S4). |
| 3 | Spoken English | Sentences are mostly under 25 words. The natches pair runs 26 and 26 (S5). Tells fixed in S6. TTS: "one point two oh one", "natches". Temperatures are Fahrenheit first, but the number is wrong (M1). |
| 4 | Outro | Asks for like, share and subscribe. Pass. "share it with someone who makes candles or soap" is good. |
| 5 | Consistency | PLA 130°F/55°C vs 140°F/60°C (M1). PETG/ASA advice matches the app text. The fit test wording matches the lids long (layerling-lids-long.md:84-94), apart from O3. "Split and shape" appears in no earlier script, so there is no conflict. |
| 6 | Hard visuals | See below. |

### Visuals that are hard or impossible (screen footage only)
- **Red undercut patch on a test shape**: possible in the app (preview: "undercuts red on the master"). You need a second master with an undercut, such as the mushroom from the silicone section. Reuse it here and say nothing new.
- **"Let the silicone creep up around the master", "pour in a thin stream into one corner"**: there is no pour footage. Use a Remotion overlay on the section view (a blue fill rising from one corner) or a simple diagram card. Don't show a fake real pour.
- **Pry slots "for a flat screwdriver"**: show the slot close-up plus a screwdriver icon overlay. That's fine.
- **"Turn the die over onto the stamp, and the pins find their holes"**: needs a Remotion animation of the die flipping. The app won't show it, because the results are laid out to print.
- **Hook: all seven results around the pawn**: confirm the core mold and the die give sensible output from the pawn (M3). If not, show a montage of each kind on its own master.
- **Cost line "with a price entered"**: the price fields sit under "Mixing ratio and price" (mold.mixDetails), which may be collapsed. Open it on camera.
- No real casts are needed anywhere. Every "cast" mention is phrased as advice, which works.

### Runtime
Net change if all MUST and SHOULD items are taken: about +55 words (M1 +6, M2 +13, M3 +2, S1 +12, S2 +15, S3 +16, S5 +1, S6 -17). That's about +15 s at 212 wpm, which only adds margin above 8:10. No cuts are needed to stay legal.

Sources: Smooth-On cure inhibition FAQ (https://www.smooth-on.com/support/faq/104/) and SLA guide (https://www.smooth-on.com/tutorials/making-platinum-silicone-mold-sla-printed-uv-cure-model/); NIOSH epoxies and resins (https://www.cdc.gov/niosh/topics/repro/epoxiesresins.html); Easy Composites on printed molds (https://www.easycomposites.co.uk/making-a-composites-mould-from-a-3d-print); Dynamism on layer lines and PVA release (https://www.dynamism.com/learn/3d-printing/how-to-3d-print-carbon-fiber-molds.html).
