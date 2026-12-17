# Fact-check: "Seven Molds From One Click" (Layerling Mold & die, v1.201.0)

Checked against the staged v1.201.0 source in the scratchpad: `moldTool.up.ts` (mt), `MoldPanel.up.tsx` (mp) and `messages.up.ts` (msg). Line numbers refer to those files. I also checked the real-world claims on the web. The draft was not edited.

**Overall:** Almost every Layerling claim matches the code. There are **3 NEEDS FIX items that count** (all in the hook, plus the candle section) and **3 small wording fixes**. Every suggested replacement is the same length or longer, so the Long stays over 8:10.

---

## Must fix

### 1. Hook: "This little chess pawn just became seven different molds" (NEEDS FIX)
- **The pawn can't make all seven.** The Core mold needs a hollow that is open at the top. With a solid pawn it fails with "No hollow open at the top was found… for a solid master take the two-part mold" (mt:1748, msg:7884). Two-cases from a pawn works, but it is pointless for slip.
- **The stamp of a pawn is just a circle.** The stamp is "the master's outline seen from above" (msg:7470). Pressing a pawn into leather gives a plain round disc. The script itself switches to a star or coin later.
- **Stamp & die is not a mold.** The script admits this at line 86 ("isn't a mold at all"), so the hook contradicts the script.
- **"A candle mold" is not one of the seven kinds.** It is a two-part mold set to Standing (mt:48-49 lists twoPart, box, skin, core, halves, tray, die).
- **"Each one took a single click" is not true.** Each kind needs you to pick the kind, change settings, then press Make, and the core mold fails on the pawn. The title "From One Click" has the same problem.
- **Replacement narration:**
  > One tool, seven kinds of mold and press. A two-part mold for this chess pawn, a candle mold, a silicone pour box, a mold for a concrete planter, even a stamp that presses a star into leather. They all come out of one tool, in a free CAD program that runs in your browser, and most take just a couple of clicks.
- **Visual:** use each section's own master (pawn, soap bar, mushroom, planter, cup, star). Change the title card from "7 MOLDS · 1 CLICK" to "7 MOLDS & PRESSES · 1 TOOL", and the video title to something like "7 Molds and a Press From One Free Tool". Also change the outro visual ("seven molds around the pawn") the same way.

### 2. Candle section, line 58 (NEEDS FIX: the demo will not do what the script says)
- **Standing doesn't work with up/down.** "Standing, through the seam" only works when the halves open left/right or front/back (mt:1975-1976, msg:7900). Otherwise Layerling falls back to pouring from the top and warns "Pouring through the seam takes halves that open left/right or front/back" (msg:7891). The pawn's suggested opening is up/down (script line 24), so the demo as written gets the fallback.
- **The panel says to turn candles upside down.** It reads "Stand the candle upside down, so that it is poured from its foot" (msg:7903).
- **Replacement:**
  > Making candles? First set the opening to Left/right, then set Poured to Standing, through the seam. Now the mold stands up, the sprue sits in the seam between the halves, and you can add a wick hole. Layerling tells you to stand the candle upside down, so you pour it from its foot. There's even a notch across the funnel for the rod the wick hangs on.

### 3. "What to mix", line 46 (NEEDS FIX)
- **Only 3 of 7 materials have a starting shrink value.** "Each material has a starting shrink value, so the cavity is made a touch bigger" is wrong. Only silicone (0.1 %), resin (0.5 %) and slip (10 %) have one. Plaster, wax, soap and concrete are 0 (mt:113-124).
- **Replacement:**
  > Resin, silicone and clay slip each get a starting shrink value, so the cavity is made a touch bigger. The others start at zero. Those are estimates from data sheets, so check them against what you buy.

---

## Small wording fixes
- **Line 24, "or switch to silicone":** the actual warning says "…turn the master, or use a silicone pour box" (msg:7524). Replace with "or use a silicone pour box instead."
- **Line 15, "so your panel should match mine":** this will go out of date. Replace with "so your panel should match mine. If it looks a little different, you're on a newer version."
- **Line 66, "before you flex it out":** a printed PETG tray is rigid and barely flexes. Replace with "Let the bar cool fully, then tip it out of the mold."
- **US wording, line 31:** change "flat screwdriver" to "flathead screwdriver".
  - "Closed round the master" is the UI label (msg:7823), so keep it word for word but show it on screen as a label.
  - The rest is already US wording: millimeters, Fahrenheit first.
- **Visual notes, not narration:**
  - "Make" and "Casting material" are rows of buttons, not dropdowns (mp:84-105, 155-171). Fix "Make dropdown open" (line 17) and "Casting material dropdown" (line 48).
  - "Grooves for rubber bands" only shows with Outside set to Block, or with Four parts (mp:282). Film it before switching to Contour shell.

---

## Layerling claims: all VERIFIED unless listed above

| Claim | Source |
|---|---|
| Seven kinds and their names | mt:48-49; msg:7463-7466, 7866-7868 |
| Master stays; parts laid out beside it as they print | msg:7460 |
| Auto parting at the widest level; reports where it parted | msg:7533-7534; mt:139 |
| 3 directions rated by undercut %, Suggestion, Free tilt | mt:61-67; msg:7796-7802, 7847-7850 |
| Undercut shown red, with options | msg:7839, 7524 |
| Keys are cones, the 4th smaller so it closes one way | mt:17-18; msg:7474 |
| Sprue + funnel at the highest point, vents at the other high points | mt:18-19; msg:7475, 7828 |
| Pry slots on the seam for a screwdriver | mt:2348-2349; msg:7477 |
| Each part can be switched off, resized or moved; click the master to set openings | msg:7826-7827, 7852-7853 |
| Air-trap warning when a vent is removed | mt:2078, 2189; msg:7786 |
| Halves print parting face up with no overhang; "Closed round the master" means turn them over before printing | mt:22-23; msg:7824-7825 |
| Wall 5 mm default; warning under 3 mm | mt:228, 249; msg:7525 |
| Clamp ears with bolt holes, bolt holes through both halves, rubber band grooves, sealing lip | msg:7478, 7818, 7820, 7904; mt:207 |
| Key play 0.2 mm per side | mt:228; msg:7499 |
| Materials: resin, plaster, wax, soap, concrete, silicone, slip (+ Other) | mt:69-70 |
| Shrink presets are estimates from data sheets | msg:7810; mt:101-104 |
| Mix: volume, weight, A/B grams, 10 % extra, price per kg gives the cost | mt:234, 409-417; msg:7943-7945 |
| Hot-cast warning (resin/wax/soap) → PETG or ASA, PLA ~55 °C | mt:114-119, 1872-1873; msg:7885, 7494 |
| Seal with resin or wax + release agent | msg:7494 |
| Wick hole + notch for the rod | mt:204; msg:7901-7903 |
| Four parts come off sideways, held with rubber bands | msg:7894-7895 |
| Contour shell follows the master with an even wall | msg:7815-7817 |
| Open mold: flat side becomes the open top, no sprue; floor 3 mm default | msg:7469; mt:229 |
| Pour box: base with shallow seat, frame stands in a groove; 10 mm is a good start, thinner tears | mt:24-25, 258-263; msg:7480 |
| Silicone needed estimate; contour frame uses less; skin mold uses "a fraction" | msg:7522, 7908, 7946, 7869 |
| Pouring hint: thin stream into a corner | msg:7495 |
| Core mold: base + core + sleeve, upside down, rim on the plate, drain hole | mt:36-37; msg:7870, 7912 |
| Core warnings: wider inside, rim cut level, flat foot / small opening | msg:7886, 7887, 7889 |
| Two cases: plaster halves, natches, no clay bedding; slip makes the mold 10 % bigger | msg:7871, 7918; mt:122-123 |
| Die, form: gap = sheet thickness | mt:369; msg:7489 |
| Die, cut: 7 % gap, open below so the piece drops (1 mm sheet gives 0.07 mm) | mt:369; msg:7490 |
| Narrower than twice the sheet → warning | msg:7787 |
| Emboss relief, guide pins, rounded edge, turn the die over | msg:7789-7790, 7493, 7504, 7531 |
| Ribbon group "Split & shape" | given (checked on live layerling.com) |

---

## Real-world claims

| Claim | Verdict | Source |
|---|---|---|
| PLA softens around 55 °C / ~130 °F (55 °C = 131 °F) | **VERIFIED**. Tg is about 55-65 °C; HDT is about 49-61 °C for standard PLA. | https://en.wikipedia.org/wiki/Polylactic_acid ; https://3dp.seas.harvard.edu/files/2023/01/PLAMDS.pdf |
| Hot wax is too hot for PLA | **VERIFIED**. Pillar wax pours at about 150-190 °F. | https://lonestarcandlesupply.com/wax-general-guidelines |
| Melt-and-pour soap goes in hot | **VERIFIED**. It pours at about 140-150 °F (60-66 °C), which is right at PLA's softening point. | https://www.candlescience.com/learning/melt-and-pour-soap-making-for-beginners/ |
| Exothermic resin can soften PLA | **VERIFIED**. A 100 g epoxy mass can reach 200 °C. | https://www.westsystem.com/uncontrolled-cure/ |
| Silicone handles undercuts | **VERIFIED** | Smooth-On basics: https://www.smooth-on.com/howto/basics-mold-making/ |
| Seal printed molds + use release agent | **VERIFIED** (common practice) | https://smooth-on.com/support/faq/210 |
| Slip shrinks about 10 % and needs plaster | **VERIFIED**. Typical total shrinkage is about 8-10 %, depending on the body. Plaster draws the water out of the slip. | https://digitalfire.com/glossary/slip+casting ; https://en.wikipedia.org/wiki/Slip_casting |
| Thin stream into one corner / lowest point | **VERIFIED**. This is Smooth-On's method. (Edinburgh's guide prefers moving the pour around, but the corner method is mainstream.) | https://www.smooth-on.com/products/mold-star-15-slow/ ; https://www.smooth-on.com/tutorials/making-piece-cut-block-mold/pouring-the-rubber |
| Addition-cure silicone ~0.1 % shrink | **VERIFIED**. Smooth-On lists < .001 in/in (ASTM D-2566). | https://www.smooth-on.com/tb/files/MOLD_STAR_15_16_30_TB.pdf |
| Fahrenheit first | **VERIFIED**. The narration (line 52) and the card (line 54) both give °F first. | |

---

## Missing facts worth adding (these also help the run time)
1. **Safety: gloves and air.** None is in the script. Add after line 53:
   > And wear gloves. Resin and wet concrete are hard on your skin, so work somewhere with good airflow, and hot wax can burn you.
   - Sources: epoxy safety data sheets (https://www.westsystem.com/uncontrolled-cure/). Wet concrete is alkaline.
   - This is not a warning about selling, so the channel rule is fine.
2. **Platinum silicone can fail to cure on some prints** (cure inhibition). This applies to the pour box and skin mold sections. Add after line 73:
   > If you're using platinum silicone, test a small dab on your print first. Some prints, paints and sealers stop it from curing, and it stays sticky.
   - Source: https://smooth-on.com/support/faq/210
3. **Plaster halves need about 25 mm of plaster around the master**, not the 10 mm default (msg:7918). Add to line 81:
   > For plaster, set about twenty-five millimeters around the master, the panel suggests it, so the plaster draws the water out evenly.
4. **Food contact:** the script never mentions chocolate or food, and the Layerling hint lists chocolate (msg:7467). No change is needed as long as the footage doesn't show food. If chocolate does come up, link the food-safe filaments video and say printed layer lines aren't food safe.
5. **Optional, adds a few words:** the outro tools exist in this version (`stencil_bridges` and `support_rib` are in the Layerling MCP tool list). No issue there.

**Length:** the fixes and additions above come to about +90 words, which puts the Long near 1,870 words, about 8:49 at 212 words per minute. It stays over 8:10.
