# Independent review: Stencil Bridges + Support Rib (Split & Shape #2)

Reviewer: independent agent, 2026-12-14. Script not edited.
Checked against: Layerling source v1.202 (supportRib.ts, messages.en.ts, pattiesGeometry.ts, textFonts.ts), past channel scripts (tree-vs-normal-supports, 7-print-fails, walls-vs-infill, food-safe-filaments, 7-filaments-one-printer, adaptive-layer-height, layerling-mold-and-die), plus web search.

Length note: most fixes below add words. The script is about 1,990 words, which is about 9:18 at 214 wpm, so there's room. None of the fixes shrink it by much.

## Summary table

| # | Finding | Grade |
|---|---|---|
| 1 | The open question says the rib "never actually touches your part", but by default the bridges reach into the part, so the payoff answer contradicts its own question | MUST FIX |
| 2 | "Leaning the other way" (L90) has no first way: the script never says the slope catches the part when it leans toward the rib | MUST FIX |
| 3 | Stencil: the script never says which side goes against the work, so "raised bridge" can't be acted on | MUST FIX |
| 4 | "a stiff filament like PETG" (L118) contradicts L69 "PLA is stiff… PETG bends a little more" | MUST FIX |
| 5 | Rib bridges sit on exact layers, but adaptive/variable layer height, scaling, or slicer Arrange/Auto-orient will break that. Not mentioned | SHOULD FIX |
| 6 | Bridge gap: the panel says to widen "Gap to the part" along with it. Script omits this, so viewers will hit the error | SHOULD FIX |
| 7 | Spray paint ventilation is missing (the mold video set the precedent with "good airflow") | SHOULD FIX |
| 8 | Brim line pushes against 7-print-fails ("A brim helps those a lot") | SHOULD FIX |
| 9 | "the nozzle bumps it on every layer" is overstated | SHOULD FIX |
| 10 | Hook example: a knowledgeable viewer will say "just print the hook on its side" | SHOULD FIX |
| 11 | Overhang scope: the rib accepts faces 15 to 75 degrees from the bed, but a face well past 45 degrees still has to print. Say what the rib does and doesn't fix | SHOULD FIX |
| 12 | Stencil thickness of 1 to 2 mm is on the thick side of common advice and fights the "thin = sharper" line | SHOULD FIX |
| 13 | Removal safety (cut away from fingers, glasses) differs from the tree-supports video | SHOULD FIX |
| 14 | Thin single-line bridges may be dropped by the slicer's wall settings. Only layer height is given as the fix | SHOULD FIX |
| 15 | British wording: "get round", "spreads them round", "Right, that's stencils", "cleverer" | SHOULD FIX |
| 16 | Staged opener "Here's what's going on." | SHOULD FIX |
| 17 | Outro "past the connectors" is unclear | SHOULD FIX |
| 18 | Untested physical claims (fingers snap it, rib comes off in one piece, grams). Need a real test print and footage | SHOULD FIX |
| 19 | Demo gaps (lift-stencil islands, one-bridge flap, brim, mold button, Stencil font trap, CLI "slider") | SHOULD FIX / OPTIONAL |
| 20 | Link past videos instead of re-explaining (supports gap, walls-vs-infill, adaptive layers, food-safe, mold) | SHOULD FIX |
| 21 | Say the version in narration, as the mold video did | OPTIONAL |
| 22 | Small style items: "that's the default for a reason", closer triple | OPTIONAL |
| 23 | Credit the idea sources (Clough42 breakaway bridges, Ingo's hand-built rib) | OPTIONAL |

---

## 1. Framing

**Title vs content.** The title matches: half stencils, half rib, both named. Title option 3 ("Two Smallest Layerling Tools That Save the Most Failed Prints") echoes the mold video's outro promise ("two small tools that save a lot of failed prints"). Option 1 is still the clearest.

**Payoff by 0:30.** Yes. The hook is about 62 words (about 17 s). It shows the BOOK islands dropping, bridges fixing them, and the rib under a tipping hook. Both tools are shown early. Good.

**Open question answered? Not cleanly (MUST FIX #1).** The setup asks "how a rib that never actually touches your part can still hold it up". The payoff then says "All the holding is done by those little one-layer bridges", and by default those bridges go *into* the part. The Layerling hint even says "the bridges join them in the print" (messages.en.ts:2182). A viewer hears "it never touches… except where it does". The code comment gives the real answer: the *rib* stays clear of the face, the slope is there to catch the part, and the bridges stop it tipping the other way (supportRib.ts:13-15).

Replacement, setup (L22 last sentence):
> And stick around for the end, where I'll show how a rib that stays a hair away from your part can still hold it up.

Replacement, payoff (L126):
> So how does a rib that stays a hair away from your part still hold it up? It works two ways. If the part leans toward the rib, it only moves that tiny gap before the slope catches it. It's the same idea as the small gap your slicer leaves on top of normal supports, which I covered in the supports video. If it starts to tip away, those one-layer bridges hold it back. They're the only thing joining the two, and they're thin enough to snap with your fingers. So the face doesn't get scarred like it would with full supports, the part prints tilted without wobbling, and the rib peels away leaving only tiny marks.

**#2 MUST FIX, L90.** "That's what stops the part from leaning the other way." The script never names the first way. Replacement:
> Then come the bridges. Every three millimeters, a single line of filament, one layer high, reaches from the rib across that gap and into the part. If the part leans toward the rib, the slope catches it. If it starts to tip away, the bridges hold it back.

## 2. Omissions: stencils

**#3 MUST FIX: which side faces the work.** "A lower bridge raised off the surface you're painting" (L51) only works if the viewer knows which side goes down. The bed side is the flattest, so it normally goes against the work. That means Top is the setting that lifts the bridge off the surface, and Bottom puts it right against the work. Add after L51:
> Put the side that was on the print bed against your work, because it's the flattest. Then Top is the setting that keeps the bridges up off the surface, and Bottom puts them right against it.

**#12 SHOULD FIX: thickness.** L69 says "A thin plate makes a sharper stencil… Around one to two millimeters is a good range." Common guidance is thinner. All3DP suggests about 0.4 to 1.2 mm. Prusa's airbrush article notes a stencil a layer or two thick bends around curves. Two millimeters also makes small islands and bridges stiffer than they need to be. Replacement:
> A thin plate makes a sharper stencil, because the brush can get right into the corners. Around one millimeter is a good start, a little more for a big stencil you'll use again and again. PLA is stiff, which keeps letters straight. A thinner plate, or PETG, which bends a little more, follows a curved surface like a mug or a flowerpot better.

**#7 SHOULD FIX: spray safety.** L70 gives spray technique but no ventilation. The mold video said "work somewhere with good airflow" for resin. Add:
> Spray outside or somewhere with plenty of fresh air, and follow the safety notes on the can.

**OPTIONAL (adds useful words):**
- Hold-down: a light mist of repositionable spray adhesive on the back of the stencil cuts bleed more than tape alone (Suncatcher Studio, Stencil Stop). Line: "A light mist of repositionable spray adhesive on the back holds it even flatter than tape."
- Lift straight up, and wash the stencil before the paint dries.
- Small text: letter strokes narrower than about two nozzle lines print poorly. Keep letters big enough for your nozzle.
- **Layerling's "Stencil" font is not a stencil font.** textFonts.ts:27-28 shows it is Helvetiker Bold drawn with straight segments, with no gaps. Viewers who pick it will still get islands. Worth one line after L31: "Layerling even has a font called Stencil, but it's a blocky font with no gaps, so it still needs bridges." (Check on screen first.) Also see #19: don't build the "stencil font example" in L33 with it.

**Verified OK:** the island letter lists, BOOK = 4 islands / 8 bridges, the panel wording (stencilBridges.ready / unheld / replaced / reason.nothing), the DXF/SVG bridges export ("Bridges for parts that would fall out"), and the Pattern plate stencil mode. On fills: the motif hint says "Holes inside it are filled in, so nothing falls out of a stencil" (messages.en.ts:8115). That is stated for the picture/drawing motif, and the built-in figures have no inner holes. The library menu shows "Patties / Pattern plate / Stencil", so the spoken "Pattern plate" is fine.

**Food (cake stencils):** pointing to the food-safe video is fine and consistent. food-safe-filaments.md:62 lists "Cookie cutters, cake stencils, scoops for dry food" as where printing shines. Put v0EuWurVl1U in the description.

## 3. Omissions: tilted part + support rib

**#5 SHOULD FIX: things that break "bridges on exact layers".** The script says to match nozzle, layer height and first layer (L91, L117). It misses:
- Adaptive / variable layer height. The channel has a whole video on it, and it moves layers off the grid.
- Scaling the part in the slicer.
- Slicer Arrange or Auto-orient. Bundle sends two objects side by side (bundleHint), so Arrange can pull them apart.

Add to L116:
> Export the part and the rib together and slice them as they are. Don't scale them, don't let the slicer arrange or auto-orient them, and turn off variable or adaptive layer height for this print, so every bridge stays on its layer. Leave your slicer's automatic supports off too, because the rib is already doing that job.

**#6 SHOULD FIX: bridge gap needs a wider part gap.** The panel hint says "Make the gap to the part wider with it" (messages.en.ts:2175). Otherwise you get reason.bridgeGapTooWide ("The bridges would end inside the rib"). Add to L100:
> If you use it, open up the gap to the part a little too, or the panel will tell you the bridges would end inside the rib.

**#14 SHOULD FIX: preview troubleshooting.** A one-line-wide, one-layer feature can be thinned out or dropped depending on wall generator / thin-wall settings. Check this in the real CLI slice. If it happens, extend L117:
> If you can't find them, check the layer height in the slicer matches the one you set in Layerling, and that thin walls are turned on, or the slicer may skip a line that narrow.

**#11 SHOULD FIX: what the rib does and doesn't fix.** L79 says that tilted, "nothing hangs out at more than about forty-five degrees". But the rib accepts faces from 15 degrees off the bed, which is a 75-degree overhang. The rib's slope only reaches halfway up the face by default, and the print check offers the rib for "Support needed" (L109). A viewer could think the rib rescues any steep face. Add to L108:
> One more thing. The rib keeps the part from tipping, and it helps the face below its top. Above the rib, the face is on its own, so tilt the part so that face stays around forty-five degrees or steeper.

**#13 SHOULD FIX: removal safety.** tree-vs-normal-supports.md:103 says "Cut away from your fingers, and wear safety glasses, because little pieces can flick off." L118 uses flush cutters and a craft knife with no safety note. Replacement end of L118:
> Any tiny nubs left on the face clean up with a quick pass of a craft knife. Cut away from your fingers, and wear safety glasses when you snip, because little pieces can flick off.

**#9 SHOULD FIX, L80.** "the nozzle bumps it on every layer" is overstated. The nozzle doesn't hit a part every layer. Small pushes come from nozzle drag and, on bed slingers, the moving bed. Replacement:
> The catch is that it's now balancing on one thin edge. As it gets taller, every little push, from the nozzle dragging past or from a bed that slides back and forth, starts it wobbling. Sometimes it tips right over.

**#10 SHOULD FIX: the hook example.** A typical wall hook (a J profile) prints flat on its side with no supports, with layers running along the whole hook. That is the textbook orientation (walls-vs-infill: "Print the same bracket on its side, so every layer is a complete L"). L79's "Lying flat, the curve hangs out in the air" will draw "just lay it on its side" comments. Either:
- (a) pick a master where both flat and upright really fail, such as a hook with a rounded back or a countersunk screw plate on one face, a bracket with a gusset on both sides, or a rounded handle. Then say why: "This hook has a rounded back and a screw plate, so it has no flat side to lie on." Or
- (b) hedge: "Some parts have no good flat side. This hook's rounded back means lying down, the curve hangs out in the air…"

Also, tilted 45 degrees puts layers diagonal to the hook, not fully along it. Replacement end of L79:
> …so it prints without supports, and the layers run mostly along the hook instead of straight across it.

**#18 SHOULD FIX: test print before voicing.** L118 ("Fingers usually do it… The rib comes away in one piece, and the oval foot peels off the bed with it") and L83 (grams on screen) are physical claims. Print the hook + rib on the P2S (p2s-cam.sh clip). Film the break-off for the removal section and the payoff instead of animation. The removal and payoff sections are where real footage matters most.

## 4. Safety

- Spray paint ventilation: missing (#7).
- Removal: cutters and knife without safety note (#13).
- Food: the pointer to the food-safe video is fine. No other food claim is made.
- Nothing else unsafe.

## 5. Spoken English, AI tells, wording

- **#16 SHOULD FIX, L29** "Here's what's going on." is a staged opener of the "Here's the thing" kind. Cut it. Start with "When you cut a letter right through a plate…"
- **#15 SHOULD FIX, US wording:**
  - L31 "Stencil fonts get round this" → "Stencil fonts get around this"
  - L40 "It spreads them round each piece" → "It spreads them around each piece"
  - L72 "Right, that's stencils. The support rib solves a completely different problem, and it's the cleverer of the two." → "Okay, that's stencils. The support rib fixes a different problem, and I think it's the smarter of the two."
  - L69 "paint brush" → "brush" (or "paintbrush")
- **#22 OPTIONAL:**
  - L49 "that's the default for a reason" is a stock phrase. Alternative: "Two holds it from both sides, which is why Layerling starts there."
  - L127 "any font, any word, and every letter keeps its middle" is a forced-three closer. Alternative: "And for the stencil, you can use any font you like, and the middles stay put."
  - L119 "The Support rib is the opposite." The contrast is fine here, because it is a real distinction.
- "squash of that line" (L100) is a little jargon-y. Gloss: "the slight squash of that line as it's printed".
- No em dashes, no "plastic", no "hot end" issues in the narration. Good.

## 6. Outro

Asks like, share AND subscribe. Good.

**#17 SHOULD FIX:** "the Split tool itself, past the connectors" doesn't parse when spoken. Replacement:
> Next in the Split and Shape series is the Split tool itself, going further than the connectors from the joining-parts video.

(Link SdRmMU7Nkbg.)

## 7. Consistency with past videos

| Topic | Earlier video | This script | Verdict |
|---|---|---|---|
| Brim on tall parts | 7-print-fails.md:79 "Tall, skinny parts are at extra risk… A brim helps those a lot." | L80 "A brim helps it stick to the bed, but a brim doesn't stop a tall part rocking." | Tension (#8 SHOULD FIX). Replace: "A brim helps it grip the bed, and it's still worth adding. But it can't stop a tall part rocking on one thin edge." |
| PETG stiffness | 7-filaments-one-printer.md:21 "tougher than PLA, bends a little before it breaks" and this script's own L69 | L118 "a stiff filament like PETG" | Contradiction (#4 MUST FIX). Replace: "Flush cutters help on a tougher filament like PETG." |
| 45-degree rule | tree-vs-normal-supports.md:22 "about forty-five degrees from straight up", 7-print-fails.md:80 | L79 "nothing hangs out at more than about forty-five degrees" | Consistent. #11 adds the rib-angle caveat. |
| Support gap | tree-vs-normal-supports.md:51-55: gap of half to one layer so supports peel cleanly | Rib gap 0.2 mm (half a line) | Consistent. Use it to answer the open question (#1) and link the video. |
| Layer orientation strength | walls-vs-infill.md:83-85 "Turn it so the load runs along the layers, not across them" | L79 upright = "layers run the weak way across the bend" | Consistent. Link walls-vs-infill instead of explaining further. See #10 about "lying flat". |
| Removal safety | tree-vs-normal-supports.md:103 cut away from fingers, safety glasses | L118 cutters + craft knife, no safety | #13 |
| Food | food-safe-filaments.md:62 cake stencils = good short-contact use | L71 points to food-safe video | Consistent |
| Group name | Mold video: "under Split and shape" | "Split and Shape group" | Fine spoken. The on-screen label is "Split & shape" (lowercase s, messages.en.ts:6181), so VISUAL cards saying "Split & Shape" won't match the UI. Match the UI or keep series branding consistent. |
| Version spoken | Mold video narrated "I'm using Layerling version one point two oh one" | Version only on screen | #21 OPTIONAL: add "I'm on Layerling version one point two oh two" to the setup. |

**#20 SHOULD FIX: links for the description (and short spoken pointers where natural):**
- Tree vs normal supports, https://youtu.be/vaIQ2YV8C_M (supports and the top gap; use it in the payoff, #1)
- Walls vs infill (layer-line strength), https://youtu.be/1Y3BxZFpgPU (at L79)
- Food-safe filaments, https://youtu.be/v0EuWurVl1U (L71, already pointed to)
- Mold & die, H6EKNQhp7VM (L22 card)
- Joining printed parts / Split, SdRmMU7Nkbg (outro)
- Adaptive layer height video, if #5 mentions it ("turn off adaptive layers, which I covered before")
- 7 print fails (brim / warping) is optional.

## 8. Demo plan vs narration ("demo shows what is said")

| Line | Gap | Grade |
|---|---|---|
| L22 "the same one we used for molds last time" | Ring the Mold & die button too, not only the two new buttons | OPTIONAL |
| L22 "a problem slicers usually solve with a lot of extra filament" | Flash a support-heavy slice for 1 s | OPTIONAL |
| L29 "the moment you lift the stencil, they stay behind" | VISUAL only flashes islands. Add an animation of the plate lifting with the islands staying on the surface | SHOULD FIX |
| L31 / L33 stencil font example | Don't build it with Layerling's "Stencil" font (no gaps). Use a real stencil font render or a crate photo | SHOULD FIX |
| L40 "looks at the plate from above, the same way a cutter or a laser would" | Add a camera move to straight top view | OPTIONAL |
| L48 "too thin and they snap when you peel the stencil off" | Not shown. Add a short animation or card "TOO THIN = SNAPS" | OPTIONAL |
| L49 "One bridge leaves the island hanging off one side, so it can flap" | Count 1→2→4 doesn't show a flap. Animate the island flexing on one bridge | SHOULD FIX |
| L59 "If you change the text, run Stencil bridges on the group again" | Check that the text inside the group can be edited without ungrouping. Show the exact steps used | SHOULD FIX (verify) |
| L69 "PETG… curved surface like a mug or a flowerpot" | Show a stencil curved around a pot (real or Pexels) | OPTIONAL |
| New #3 line (bed side down) | Show stencil flipped, bed side down, Top bridges raised | MUST (with #3) |
| L80 brim | Add a brim ring in the rocking animation | OPTIONAL |
| L81 "a fraction of the filament" | Grams from both CLI slices are planned. Good, keep them real | OK |
| L117 "scroll through the layers… layer slider stepping through" | The Bambu CLI gives rendered images, not a GUI slider. Show stepped CLI layer renders, or record the Studio GUI. Don't caption it as a live slider if it isn't | SHOULD FIX |
| L118 / L126 removal | Animated snap. Replace with real P2S print + removal footage (#18) | SHOULD FIX |
| L91 "If those numbers don't match, the bridges land between layers" | Optional: one mismatched slice showing a missing bridge | OPTIONAL |

Nothing in the plan is impossible to show, provided the test print is done.

## 9. Optional credit (#23)

The code credits the bridge-gap idea to Clough42's breakaway-support videos (supportRib.ts:16, Hackaday coverage Jan 2026) and the rib shape to a Layerling user's hand-built version. A small on-screen credit and a description line ("bridge-gap idea: Clough42") fits the channel's credit-designers rule and pre-empts "Clough42 did this" comments.

## Sources
- [All3DP: 3D printed stencil DIY](https://all3dp.com/2/3d-printed-stencil-diy/)
- [Prusa blog: airbrushing tricks with 3D printed stencils](https://blog.prusa3d.com/airbrushing-tricks-with-3d-printed-stencils_136901/index.md)
- [Suncatcher Studio: how to make and paint stencils](https://suncatcherstudio.com/?p=8953)
- [Stencil Stop help: adhesive and bleed](https://stencilstop.zendesk.com/hc/en-us/articles/40394329809044)
- [Jeremy Cook: 3D-printed spray paint stencil with raised connectors](https://medium.com/@JeremySCook/3d-printed-spray-paint-stencil-with-raised-connectors-a216e1032da1)
- [Hackaday: touchless support leaves no mark (Clough42)](https://hackaday.com/2026/01/22/touchless-support-leaves-no-mark)
- [Prusa forum: designed supports, gaps and contact points](https://forum.prusa3d.com/forum/prusa-core-one-how-do-i-print-this-printing-help/designed-supports-recommendations-for-gaps-and-contact-points)
