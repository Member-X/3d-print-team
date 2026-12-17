# Independent review: 0.4 vs 0.8 Shorts (time, filament, detail)

Reviewed 2026-11-29. Scripts not edited. Checked against the fact-checked Long (`nozzle-04-vs-08-long.md`), the Nozzle Sizes Long and Short (`nozzle-sizes/`), earlier Layerling scripts that use Print check, and the Layerling source (`layerCheck.ts`: thin-wall limit is `2 * nozzle` unless set by hand, so "thinner than two lines of your nozzle" is right).

## Verdict

All three are close. Each has one clear point, and each is different from the other two: time and why (1), filament and walls (2), Print check and detail (3). All three close by pointing to the full video and asking to like, share and subscribe. No em dashes, no "plastic", "hot end" is two words, and nothing refers to behind-the-scenes work.

The main problems:
1. **Short 2's hook says the 0.8 "saved me an hour"**, but that hour is the slicer estimate. If the real print comes out different, the hook will contradict Short 1 and the Long. (MUST FIX)
2. **Short 2 uses the "It's not X. It's Y" pattern.** (MUST FIX)
3. **Short 1 never says the 0.8 was High Flow** in a way that matters. It gives the hour as a general result. The Long warns that a standard 0.8 saves less, and the Nozzle Sizes video said fast printers save less (about a fifth with a 0.6). Viewers who saw that video may see a contradiction. (SHOULD FIX)
4. **"Lost detail" appears in the close of all three, and in Short 3's title.** It's a guess until the prints are done. If the 0.8 holds up, those lines become false. (SHOULD FIX, depends on the prints)

## Length

Ryan reads "0.4" as "zero point four" (3 words), so each numeral adds 2 words. Blanks are estimated at the length they will probably be once filled.

| Short | Words in file | Spoken words (est.) | At 220 wpm | After the fixes below |
|---|---|---|---|---|
| 1 Time | 161 (11 are placeholder text) | ~187 | ~51 s | ~200 words, ~55 s |
| 2 Filament | 176 | ~186 | ~51 s | ~190 words, ~52 s |
| 3 Detail | 160 (22 are placeholder text) | ~180 | ~49 s | ~185 words, ~50 s |

All three are a little under the 190-210 target, which leaves room for the additions below and for the blanks to run long. Keep each Short's filled blanks under about 45 spoken words so it stays under 60 s.

## Consistency with the Long and past videos

| Topic | Shorts | Long / past video | Result |
|---|---|---|---|
| Slicer times | S1: 2:16 vs 1:15, "about an hour" | Long: 2h16 vs 1h15 total | Matches |
| Prep | S1: "the seven minutes of heating and calibrating" | Long: "the same seven minutes of heating and calibrating" | Matches (S1 needs "about", see 1-C) |
| Line size | S1 visual 0.42 x 0.2 vs 0.82 x 0.4, "about 4x" | Long same; Nozzle Sizes: "around point four to point four five wide" | Matches (3.9x) |
| Grams | S2: 67.8 vs 87.3, "about thirty percent" | Long: same, "about thirty percent"; visual +29% | Matches (28.8%) |
| Wall thickness | S2: 0.4 two walls "under a millimeter", 0.8 "about one point six" | Nozzle Sizes: 0.4 two walls "about point nine" | Matches |
| Floors/roofs | S2: "floors and roofs twice as thick" | Long: "thicker floors and roofs, because each of those layers is twice as tall" | **S2 goes further than the Long.** Twice as thick only holds if both profiles use the same number of top and bottom layers, and that wasn't checked. Use the Long's wording (2-D). |
| Saving filament | S2: "keep two walls and lower the infill" | Long and Nozzle Sizes: same, plus "one wall on its own is weak" | Matches (optional add, 2-G) |
| Cost | S2: $1.08 vs $1.40 | Long: same, "at my filament price" | Matches, but S2 doesn't say which number goes with which nozzle (2-F) |
| Time saving in general | S1 implies about 45% | Nozzle Sizes: "On fast printers they're smaller"; its 0.6 example saved about a fifth. Long: "With a standard 0.8, expect to save a bit less time than I did." | **Possible confusion.** S1 needs the High Flow caveat (1-B) |
| Print check rule | S3: "flags walls thinner than two lines of your nozzle" | Long same; Layerling `layerCheckMinimumWall` = 2 x nozzle; Lids video: "flags walls too thin for your nozzle" | Matches |
| Rib count / size | S3: "twenty four thin ribs", 1.4 mm | Long: 25 slots, 3 mm apart, ribs about 1.4 mm | Matches: 25 slots leave 24 ribs between them plus two wider edge strips |
| Print check results | S3: 0.4 flags only letters, 0.8 flags every rib | Long same (about 20 vs about 15,000 mm²) | Matches |
| Strength | Not in the Shorts | Long: sturdier because there's more filament in the walls (CNC Kitchen, per Nozzle Sizes) | No conflict |

No contradictions in the facts themselves. The two flagged rows are about wording and missing context.

## Spoilers and overlap

- S1 gives the Long's headline answer (real times), and S3 gives its detail results. That's fine as long as the Shorts go out after the Long (the 2026-11-16 rule: Shorts auto-post after the Long). **Don't schedule S1 or S3 before the Long goes up on Wed Dec 2.** S2 only uses slicer numbers, so it's safe at any time.
- S1 leaves out the layer-cooling slowdown, the swapping steps and the 0.6 advice, which keeps those for the Long. Good.
- S1 and S2 open their middle sections with the same setup line ("Same file, same printer, same filament..."). That's acceptable, since each Short has to work on its own. 2-C gives an optional variation.
- All three closes are worded the same. That's allowed. Varying the middle sentence (which part of the full video it points to) is already done well.

---

## Short 1: Time saved (`short/nozzle-time-short.md`)

**Hook:** Good. A yes/no question plus "I printed it twice" stops the scroll in about 3 s. **One point:** yes. **Standalone:** mostly, but the jump from "half?" to "why not four times" needs a bridge. **Payoff:** the [VERDICT] at about 0:44, before the close. **Close:** OK.

**1-A SHOULD FIX: add a bridge from "half" to "four times".** The viewer was asked about half. Nobody mentioned four times until the next section explains why it isn't four times.
- Current: "That's about an hour saved."
- Replace: "That's about an hour saved, nearly half. So why isn't it four times faster?"

**1-B SHOULD FIX: the High Flow caveat.** Without it, the Short presents a High Flow result as the result for any 0.8, and it reads against the Nozzle Sizes video.
- Current: "The print head has to move slower to keep up, and the seven minutes of heating and calibrating don't speed up at all."
- Replace: "The print head has to slow down to keep up. My 0.8 was a High Flow, which melts faster, so a standard 0.8 will save a bit less. And about seven minutes of heating and calibrating doesn't speed up at all."

**1-C SHOULD FIX (if 1-B isn't used):** "the seven minutes" assumes the viewer has already heard about them.
- Replace: "...and about seven minutes of heating and calibrating doesn't speed up at all."

**1-D OPTIONAL: sentence length.** "A 0.8 line is about twice as wide, at twice the layer height, so it lays down about four times the filament per millimeter." That's 26 words spoken.
- Replace: "A 0.8 line is about twice as wide and twice as tall. So every millimeter of line holds about four times the filament."

**1-E SHOULD FIX: what the [VERDICT] line has to do.** It must answer the hook ("in half?") in plain words and state the real saving. Templates:
- Close to the estimate: "So the real saving was [X minutes], [just under / about] half. The slicer was close."
- Well off: "So the real saving was [X minutes], [less / more] than the slicer said, and [not quite / more than] half."
Keep it to one or two sentences, under 20 words.

**1-F SHOULD FIX (depends on the prints): close.** If the 0.8 detail mostly survived, "lost detail" is wrong.
- If it did: "The extra filament and what it did to the detail are in the full video on the channel. Like, share and subscribe for more."

---

## Short 2: Extra filament (`short2-filament/nozzle-filament-short.md`)

**Hook:** Strong. "Saved an hour... also used twenty grams more" is a clear tension in about 6 s, and the on-screen "+19.5 g" carries the first 2 s. **One point:** yes. **Standalone:** yes. **Payoff:** where the grams go and whether it matters, before the close. **Close:** OK.

**2-A MUST FIX: hook says the saving was measured.** "Saved me an hour" is the slicer estimate. The Short says it has no blanks, but the hour depends on the real print.
- Current: "My 0.8 nozzle saved me an hour on this phone stand. It also used almost twenty grams more filament for the exact same part."
- Replace: "The slicer says my 0.8 nozzle saves an hour on this phone stand. It also uses almost twenty grams more filament for the exact same part."
- (Or, once [REAL-08] is known: "My 0.8 nozzle saved me [REAL-SAVED] on this phone stand. It also used almost twenty grams more filament for the exact same part.")

**2-B MUST FIX: "It's not X. It's Y."**
- Current: "It's not the thin ribs on the back, because those come out solid with either nozzle. It's the walls."
- Replace: "The thin ribs on the back come out solid with either nozzle, so the extra goes into the walls."

**2-C OPTIONAL: vary the setup line so it doesn't repeat Short 1 word for word.**
- Current: "Same file, same printer, same filament, only the nozzle and its standard profile changed."
- Replace: "I only changed the nozzle and its standard profile, nothing else."

**2-D SHOULD FIX: floors and roofs, plus sentence length.** "Both profiles use two of them, but two walls with a 0.4 are under a millimeter thick, and with a 0.8 they're about one point six." That's about 28 words spoken. Also, "twice as thick" goes further than the Long (see the table).
- Current: "Both profiles use two of them, but two walls with a 0.4 are under a millimeter thick, and with a 0.8 they're about one point six. The base gets those fat walls all the way round, plus floors and roofs twice as thick."
- Replace: "Both profiles use two walls. With a 0.4, that's under a millimeter thick. With a 0.8, it's about one point six. The base gets those fat walls all the way round, and thicker floors and roofs, because every layer is twice as tall."

**2-E SHOULD FIX: say what the percentage is of.** OK as written. If a word is spare, use "That's about thirty percent more filament on this stand," which matches the Long.

**2-F SHOULD FIX: costs don't say which nozzle is which.**
- Current: "In money it's small, about a dollar and eight cents against a dollar forty here."
- Replace: "In money it's small. The slicer put it at about a dollar and eight cents with the 0.4, and a dollar forty with the 0.8."

**2-G OPTIONAL: keep the one-wall warning from the Long and the Nozzle Sizes video.**
- Current: "If you want some back, keep two walls and lower the infill."
- Replace: "If you want some back, lower the infill and keep two walls. One wall on its own is weak."

**2-H SHOULD FIX (depends on the prints): close.** Same as 1-F if the detail held up: "The real print times and what it did to the detail are in the full video on the channel. Like, share and subscribe for more."

---

## Short 3: Print check + lost detail (`short3-detail/nozzle-detail-short.md`)

**Hook:** Good, with clear stakes ("designed to catch out a big nozzle"), but it never names the nozzle. A scroller doesn't know what "big" means. **One point:** "the software warned me, here's what really happened." **Standalone:** yes once 3-A is in. **Payoff:** the print close-ups at about 0:28-0:45, before the close. **Close:** good. The "how much time it saved" teaser is a strong reason to watch the Long.

**3-A SHOULD FIX: name the nozzle in the hook.**
- Current: "I designed this phone stand to catch out a big nozzle. The back is twenty four thin ribs, and there's tiny lettering on the front."
- Replace: "I designed this phone stand to catch out a 0.8 nozzle. The back is twenty four thin ribs, and there's tiny lettering on the front."
- Also add on-screen text "0.4 vs 0.8" to the hook VISUAL, the way Short 1 does.

**3-B OPTIONAL: say what Layerling is.** "Print check in Layerling, which is free" can sound like Print check is the free part.
- Current: "Before printing, I ran Print check in Layerling, which is free and runs in your browser."
- Replace: "Before printing, I ran Print check in Layerling, a free design program that runs in your browser."

**3-C OPTIONAL: show the math in one clause** so the viewer sees why 1.4 fails at 0.8.
- Current: "Switch it to 0.8, and every rib lights up, because each one is only one point four millimeters thick."
- Replace: "Switch the nozzle to 0.8, and every rib lights up. Each one is one point four millimeters, and two 0.8 lines need about one point six."

**3-D SHOULD FIX: "a warning, not a promise".** This is the not-X pattern again, and the Long already uses it ("a warning, not a guarantee of failure").
- Current: "That's a warning, not a promise it'll fail, so I printed both to see."
- Replace: "A warning doesn't mean it will fail, so I printed both to see."

**3-E SHOULD FIX: how to fill the blanks.** The structure works. Three short result lines, then the layer-line observation. Rules for filling:
- Lead with [RIBS-08], the most visible result, and fold the gaps into it. This Short has no [SLOTS-08], so if the gaps closed up, say it here. Example: "With the 0.8, [the rib tops came out rounded and a few gaps closed up]."
- [TEXT-08]: one sentence, e.g. "The lettering [is still readable / turned into blobs]."
- [0.4]: one sentence of contrast, e.g. "The 0.4 kept every rib and gap sharp."
- If the 0.8 actually did well, the structure still works because of the "a warning doesn't mean it will fail" line. Say so directly ("The ribs came out fine. The warning was a bit cautious this time."), and use the close in 3-F.
- Keep all three blanks under about 40 spoken words in total.

**3-F SHOULD FIX (depends on the prints): title and close.** If the detail survived, the title "Where a 0.8 Nozzle Loses Detail" is wrong. A neutral title is "Can a 0.8 Nozzle Print Fine Detail?" The close line "So check thin walls before you swap nozzles." works either way.

**3-G OPTIONAL: closer.** "So check thin walls before you swap nozzles." reads as a one-line moral. It's practical, so it's fine to keep. A version that names the tool: "So run a thin-wall check before you swap nozzles."

---

## Summary of grades

| ID | Short | Grade | Issue |
|---|---|---|---|
| 2-A | Filament | MUST FIX | Hook presents the estimated hour as measured |
| 2-B | Filament | MUST FIX | "It's not the ribs... It's the walls" |
| 1-A | Time | SHOULD FIX | No bridge from "half" to "four times" |
| 1-B | Time | SHOULD FIX | High Flow caveat missing (Nozzle Sizes said fast printers save less) |
| 1-C | Time | SHOULD FIX | "the seven minutes" assumes viewer knows |
| 1-E | Time | SHOULD FIX | [VERDICT] must answer "half?" in words |
| 1-F / 2-H / 3-F | All | SHOULD FIX (after prints) | "Lost detail" claim depends on the real prints |
| 2-D | Filament | SHOULD FIX | 28-word sentence; "twice as thick" goes further than the Long |
| 2-F | Filament | SHOULD FIX | Costs not matched to nozzles |
| 3-A | Detail | SHOULD FIX | Hook says "big nozzle", not 0.8 |
| 3-D | Detail | SHOULD FIX | "a warning, not a promise" |
| 3-E | Detail | SHOULD FIX | Blank-filling rules, fold gaps into ribs |
| 1-D, 2-C, 2-E, 2-G, 3-B, 3-C, 3-G | Various | OPTIONAL | Sentence length, variety, clarity |

Scheduling note: S1 and S3 give away the Long's results, so post them only after the Long is live (Wed Dec 2, 8 AM).
