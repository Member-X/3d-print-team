# Fact-check + review: Joining Parts Shorts 1-3 (Claude, 2026-12-08)

Scripts checked (narration only, not edited):
- short/jp-dovetail-short.md (145 words)
- short2-threads/jp-threads-short.md (150 words)
- short3-lip/jp-lip-short.md (151 words)

I checked the Layerling UI claims against the Long (joining-printed-parts.md) only, and they all match it: Split, Connectors, Dovetail, Lip, Automatic direction, Split lengthwise and lay flat, 6 / 4 / 15°, nut 0.4 / 0, guide 0.2–0.3 + 0.2, 1.8 mm wall, and centering pins on by default.

Summary: **1 MUST FIX** (Short 3 hook, the "thin floor" line doesn't fit a cup cut across the middle). **3 SHOULD FIX**: Short 3 never says why the cup must be split, Short 2's title and cover say "Won't Snap", and Short 1's "holds tighter" is ambiguous. The rest is OPTIONAL. None of these lines contradict the channel's earlier scripts.

---

## General claims, all three Shorts

| Claim | Verdict | Source |
|---|---|---|
| A screw printed standing up can snap along its layers; layers bond weaker across Z | VERIFIED | [Polymaker wiki: orientation affects strength](https://wiki.polymaker.com/the-basics/fun-3d-printing-facts/print-orientation-affects-strength); [U of Idaho part-orientation notes](https://www.webpages.uidaho.edu/Mindworks/Machine_Shop/Rapid_Prototype_Printer/3D%20Printer%20Advanced%20Topics%20-%20Part%20Orientations.pdf); [Grassroots Motorsports: strongest printed bolt](https://grassrootsmotorsports.com/video/video-how-3d-print-strongest-bolt) |
| Split lengthwise and lay flat, so layers run along it and it "holds up much better" | VERIFIED as a principle (load along the layers is stronger). The bolt-specific evidence is anecdotal ("much stronger", not measured), so the soft wording "holds up much better" is right. Don't harden it. | [Thingiverse-style "A Stronger Bolt" (two glued halves printed flat)](https://3dsearch.net/model/a-stronger-bolt-tv1102994); [Mountain Project orientation tests](https://www.mountainproject.com/forum/message/200681217) |
| A dovetail can't be pulled straight apart but slides out the way it went in | VERIFIED (that's how the joint works). The Short already says to glue it if that matters. | [Make: digital joinery](https://makezine.com/article/digital-fabrication/cad/how-to-digitally-design-joinery-for-better-assembly/); [Formlabs interlocking joints](https://formlabs.com/global/blog/how-to-3d-print-interlocking-joints/) |
| Bigger flank angle = wider top = holds tighter | VERIFIED in substance: a bigger angle means more undercut, so it resists pulling apart harder. The Layerling guide says the same ("the firmer it holds", per factcheck-claude.md). No web source compares angles, though, and "tighter" can be heard as "tighter fit", which is set by clearance, not angle. See S1-2. | [fb-library dovetail docs](https://fb-library.readthedocs.io/en/latest/dovetail/) (taper sets fit/assembly); Layerling guide 05:140 |
| A lip (rabbet) aligns but doesn't lock | VERIFIED. A plain rabbet gets its strength from glue, and the shoulder only aligns. | [Wikipedia: Rabbet](https://en.wikipedia.org/wiki/Rabbet); [The Wood Whisperer: is a rabbet strong enough](https://www.thewoodwhisperer.com/articles/rabbet-joint-strong-enough/); [Woodsmith: locking rabbet](https://www.woodsmith.com/article/locking-rabbet-joint/) |
| Dovetail would only fit in the thin floor of a hollow part | NEEDS FIX in Short 3. The cup is cut across the middle, so the cut face is just a thin ring of wall and there's no floor in it. The earlier fact-check found the ring too narrow for the tongue. See S3-1. | geometry; factcheck-claude.md line 85 |
| 256 mm bed vs 300 mm part | VERIFIED. The P2S (and P1S/X1) is 256 × 256 × 256 mm. The 300 × 90 organizer doesn't fit even diagonally ((300+90)/√2 = 276 mm), and the 300 mm cup is taller than 256. | [Bambu Lab P2S FAQ](https://wiki.bambulab.com/en/p2s/manual/p2s-faq); [Bambu P2S launch blog](https://blog.bambulab.com/the-icon-redefined-meet-the-p2s-a-completely-reengineered-version-of-the-ultra-productive-p1-series) |

## Consistency with earlier channel scripts (Grep: layer adhesion / lying flat / dovetail / snap)

No contradictions. The Shorts agree with:
- walls-vs-infill.md:81: "A print is strongest along its layers. It's weakest when the force tries to pull one layer off the next." The Short says: "The layers run along the screw instead of across it, and it holds up much better."
- walls-vs-infill.md:85: "Turn it so the load runs along the layers, not across them." and which-layer-height.md:102: "the biggest win is turning the part on the plate, so the load doesn't pull the layers apart." Both say the same thing as the split-screw trick.
- The Long, line 143 (snap-fit arm "lies flat on the bed ... bends across its layers"), is consistent too.
- walls-vs-infill.md:83 warns "go easy tightening screws ... the screw holes run along the layers". That's about screw holes in a bracket, not a printed screw, so it doesn't conflict.
- "dovetail" turns up elsewhere only in layerling-updates-dec/review-independent.md (a frame-splitting feature that was deferred), so there's no conflict.

---

## Short 1: Dovetail (145 words)

Hook paid off: yes, the 300 mm part gets split and joined. Ends on the hook's item: yes, the organizer in two pieces.

**S1-1 SHOULD FIX: make "holds tighter" clearer.** It's heard as a tighter fit, but the angle controls how hard the joint resists pulling apart.
- Current: "A bigger angle makes a wider top, and it holds tighter."
- Replace: "A bigger angle makes a wider top, so it's harder to pull apart."
- Word count +2, total 147. (If you change it here, change the Long's line 56 to match, or keep both as they are. Don't let them differ.)

**S1-2 OPTIONAL: "Two clicks" undersells the steps on screen** (select, Split, Connectors dropdown, Dovetail, apply). The Long says "A couple of clicks".
- Current: "Two clicks fix that."
- Replace: "A couple of clicks fix that."

**S1-3 OPTIONAL: "no supports".** The joint itself needs none: with Automatic direction, the flanks lean 15° from vertical. For this solid organizer the whole part needs none either, so the line is true as shown. If the Short is ever reused on another part, "no supports for the joint" is the safer wording. No change needed now.

**S1-4 OPTIONAL: the close says "two pieces that lock"** right after saying they can slide back out. That's defensible, since they lock against pulling apart, but you could soften it.
- Current: "And here's the organizer, in two pieces that lock."
- Replace: "And here's the organizer, two pieces slid together into one."

Writing: fine. The hook's three short sentences work for a Short, and there's no not-X-but-Y. US wording (organizer) is fine.

---

## Short 2: Threads (150 words)

Hook paid off: yes. The hook is honestly hedged ("won't do that as easily"). Ends on the hook's item: yes, the screw.

**S2-1 SHOULD FIX: the title and cover say "Won't Snap".** The narration carefully says "won't do that as easily" and "holds up much better". The title and cover overstate it, and the bolt evidence is only anecdotal.
- Current title: "Print a Screw That Won't Snap: Split It Lengthwise #Shorts"
- Replace: "Print a Stronger Screw: Split It Lengthwise #Shorts"
- Current cover: "SCREW THAT WON'T SNAP"
- Replace: "STRONGER PRINTED SCREW"
- The H1 "Print Screws That Don't Snap" is internal only, but it's worth matching.

**S2-2 OPTIONAL: the glue isn't named.** Viewers will ask what to glue it with. The Long's dowel callout says superglue for PLA.
- Current: "Centering pins are already on, so the halves line up when you glue them."
- Replace: "Centering pins are already on, so the halves line up when you superglue them." (+1 word)

**S2-3 OPTIONAL: "Then print a short test pair first."** "Then ... first" reads awkwardly when spoken.
- Replace: "Print a short test pair before the real one." (+1 word)

**S2-4 OPTIONAL omission, info only (no line change needed at 150 words):** printed flat, the threads on top of each half come out a bit stair-stepped, and the glue seam runs down the middle. Both are normal tradeoffs for this method. Mention them in the pinned comment if viewers ask.

Writing: the close "split, flat and ready to glue" is a light three-item list, but it's fine spoken. Units ("point four", no "millimeters") match the Long, and the on-screen card shows the numbers.

---

## Short 3: Lip (151 words)

Hook paid off: yes ("how do you ... line up?" is answered by the lip). Ends on the hook's item: yes, the lip ring on the cup.

**S3-1 MUST FIX: "It would only fit in the thin floor" doesn't match what's shown.** The cup is cut across the middle, so the cut face is a thin ring of wall with no floor in it. The earlier fact-check found that ring too narrow for the tongue (factcheck-claude.md:85). In the Long the line is general, so it's fine there. In this Short it describes the wrong face.
- Current: "A dovetail won't work here. It would only fit in the thin floor."
- Replace: "A dovetail won't work here. The cut is just a thin ring of wall, too narrow for one."
- Word count +5. (Optional: before recording, check in Layerling that Dovetail on this cut gives no tongue or a warning.)

**S3-2 SHOULD FIX: the hook never says why the cup has to be split.** "Three hundred millimeters tall" means nothing without the 256 mm build height, and Short 1 states its bed size.
- Current: "This cup is three hundred millimeters tall, and it's hollow."
- Replace: "This cup is three hundred millimeters tall, too tall for my printer, and it's hollow."
- Word count +4. With S3-1 the total is about 160 words, still inside 140–165.

**S3-3 OPTIONAL omission:** a glued lip seam on a cup isn't automatically watertight. If the cup is meant to hold liquid, a knowledgeable viewer will ask. Don't add a line, though: it would push the word count over 165. Put it in the description or pinned comment instead ("Holds water? Seal the seam too.").

Writing: "The inside stays smooth, and the outside keeps its shape." is a neat parallel pair, but it's natural speech and matches the Long. No dramatic one-line closer. The "A lip lines things up, but it doesn't really lock" line is accurate (see the rabbet sources above).

---

## Word counts after the suggested fixes
- Short 1: 145, or 147 with S1-1
- Short 2: 150, or 152 with S2-2 and S2-3
- Short 3: 151, or about 160 with S3-1 and S3-2

All stay within 140–165 (about 50–56 s at 176 wpm).
