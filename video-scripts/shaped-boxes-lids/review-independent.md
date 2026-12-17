# Independent review: shaped-boxes-lids.md (2026-12-17)

Narration is 1,610 words (above the 1,560 floor). Every fix below keeps the length the same or adds to it. The script was not edited.
Sources checked: Layerling guide `C:\Users\steve\layerling\docs\guide\en\06-edges-and-hollowing.md` (lid sections, lines 150-212), `recipes.md`, and the earlier scripts box-dividers-tutorial, layerling-new-lid-features, layerling-bin-with-lid (lids-long) and watertight-jar-long.

## MUST FIX

**1. The hook clasp description is wrong, and it contradicts the new lid features video (capsule, line 63).**
- This script says: "A hook on the lid catches a bar on the front of the box, like on a toolbox."
- The new-lid-features video says: "A flat hook is printed in place on a pin below the rim, and the lid gets a nose with a stud on it... like on an old jewellery box or a small chest." It used "like on a tool case" for the *draw latch*.
- The Layerling guide agrees with the earlier video: the hook sits on the box's wall, and the stud is on the lid.
- Replace with: "A flat hook on the front of the box swings up and catches a stud on the lid, like on an old jewelry box."

**2. The hexagon's size doesn't match its orientation (line 29).**
- On a regular hexagon, the distance across the flats is 0.866 times the distance across the points. 150 x 0.866 = 130.
- So a box 150 wide and 130 deep has its POINTS left and right and its FLATS front and back. That is the opposite of what the narration says, and it breaks the whole "hinge on the left" lesson.
- Check on screen. If the points really face front and back, the size must be 130 wide by 150 deep.
- Replace with: "I make it a hundred and thirty wide, a hundred and fifty deep, and fifty tall."
- If the screen instead shows the flats front and back, the lesson goes away: the hinge would simply go at the back.

**3. The click bumps on the star are described wrongly (line 73).**
- This script says the bumps "click under the edge of the box".
- The guide and the lid video say the bumps sit on the inside of the rim and snap into dimples that Layerling cuts into the wall.
- Replace with: "Small bumps on the inside of the rim click into dimples that Layerling cuts into the outside of the box, so the cap snaps on and stays on."

**4. The capsule's visual shows labels that can't exist (line 65 VISUAL).**
- The visual says "Labels on compartments: ERASERS · PENS · PENCILS · SHARPENER", but these dividers are 25 mm tall.
- The box dividers video said: "labels need dividers that reach the rim... low dividers look like one big opening."
- Remove the labels from the capsule visual, or show them only as on-screen captions, not as lid labels.

**5. The bed-size advice doesn't solve the problem (line 91).**
- "On a smaller printer, print them as two jobs" doesn't help a 220 mm capsule on a 180 mm bed, because the box alone is too big.
- Scaling the box down in the slicer would also shrink the lid gaps. The new-lid-features video already warned about that.
- Replace with: "Check that each box and its lid fit your bed. If one's too big, make it smaller in Layerling before you make the lid. Don't shrink it in the slicer, because the gaps for the lid shrink with it."

## SHOULD FIX (consistency with earlier videos)

**6. The hinge pin is never set (hexagon and capsule).**
- The default pin is 1.75 mm, which means a piece of filament. The box dividers video used a 3 mm printed pin, and the notes call that a user rule.
- Add to the hexagon section after "So I set Hinge side to Left.": "I set the pin to three millimeters and tick Print the pin too, like in the box dividers video."
- In the capsule section, change "Push in, with a Hinge at the back." to: "Push in, with a Hinge at the back, and the same three millimeter printed pin."

**7. The bayonet's "no supports" claim is stronger than the watertight jar video (line 43).**
- In the watertight jar video, Print check flagged an overhang in the lug slots. That video only said the lugs are "designed to print without supports". The guide also calls the detent a "rib".
- Replace with: "The lugs and slots slope underneath, so they're designed to print without supports. And a small rib behind each lug clicks past as it locks, so the cap doesn't turn back by itself."

**8. The reason given for the thicker round wall isn't supported (line 40).**
- "Because the lid locks onto the top of the wall": in fact the lugs stand out from the outside of the wall, and the guide asks for only 0.8 mm.
- Replace with: "Hollow again, with walls a bit thicker this time, two point four, so the top of the box stays stiff when you twist the cap."

**9. The flip-top wording is stronger than the earlier video (line 45).**
- The lid video said: "In PLA it can snap after a few uses." The Layerling guide uses the same absolute wording as this script, so the claim is fine on the facts. It's only a tone mismatch.
- Replace with: "In PLA, that strip can snap after a few bends."
- PP is new for the channel. Prusa and All3DP list very poor bed grip and strong warping as PP's main problems, and Prusa recommends PP tape or a PP sheet. Viewers will ask about this. Add after the PP line in BEFORE YOU PRINT: "Polypropylene is harder to print, because it barely sticks to a normal bed, so PETG is the easier choice."

**10. Magnet details from the lid video are missing (heart).**
- The lid video gave the size choice, the press-in fit and the warning that magnets can crack.
- Add after "...the lid snaps down into place.": "Pick the size of the magnets you have. Six by two millimeters is the default. The pockets are a tenth of a millimeter bigger for pressing them in, or two or three tenths if you'd rather glue them. Don't force them, because magnets can crack."
- This was not filed under safety: there is no child-safety line here, per the channel rules.

**11. The heart's label premise isn't set up on screen (line 54).**
- "These dividers reach the rim" is said, but the heart's divider height is never set, and recipes.md doesn't give one.
- In line 51, change "...add one Wall along, in the middle." to: "...add one Wall along, in the middle, and set the height to Flush."
- Also check on screen what "Magnets in the corners" does on a heart. The guide says "each corner of the rim", and a heart has no corners. If it adds corner posts at the box's bounding corners, say so, or don't use magnets on the heart.

**12. The latch count step is missing.**
- The new-lid-features video said the tiles appear only after you set Latches to one or more.
- In line 33, change "Then under Latches, Kind, I pick Clips" to: "Then I set Latches to one, and under Kind, I pick Clips"
- In line 63, change "And for the latch, Kind, Hook clasps." to: "Latches to one, and Kind, Hook clasps."

**13. The clip "hangs from the lid" line (line 34) needs one more clause.**
- That is only true after assembly, or with "Print the clips on the lid" ticked. The recipe doesn't say which.
- If it's not ticked, replace with: "The clip prints as its own small part. Once it's on, it snaps over a pin under the rim and one on the edge of the lid, like a camera battery door, and it stays on the lid when it's open."
- If it is ticked, say "I tick Print the clips on the lid" and show it.

**14. The triangle's split lid pieces need somewhere to rest (lines 82-84).**
- The divider height is never set. Each cut piece only stays level if the dividers come up under its cut edges.
- After "Now it's three equal sections, one in each corner.", add: "I set the dividers to Flush, so each lid piece rests on a divider along its cut edge."

**15. The screw lid omission (line 22).**
- The lid video listed Screw in as a round-only lid too.
- Replace with: "Bayonet and the two screw lids need a round body."

## FRAMING

- The title "Six Shapes, Six Lids" matches the content.
- The hook's promise, "which lid suits which shape, and why", is paid off for the hexagon (flat side), the round box (round body), the star (over the top is easier) and the triangle (straight rows only).
- It is weak for the heart and missing for the capsule. Two fixes:
  - Heart, line 52. Replace "For a heart, I don't want a hinge or a clip showing." with: "A heart has no flat wall for a clip, and a hinge would look odd on those curves."
  - Capsule, after "For the lid,": add before it, "The capsule's long front and back walls are flat, so a hinge and a latch both have room."
- Line 23, "Each box in this video runs into one of those", is not true of the heart or the star. Replace with: "Most of these boxes run into one of those, so let's start."

## SPOKEN ENGLISH / AI TELLS

- Line 20: "Here's what's different." is a staged opener. Replace with: "The difference is in the dividers. They stop at the wall, wherever the wall is."
- Line 72: "Even grid, one divider each way, at thirty millimeters" is unclear, because "at thirty" sounds like a position. Replace with: "Even grid, one divider each way, thirty millimeters tall, so four compartments."
- Line 85: "It takes a minute longer, but it works on any shape." is a one-line closer. Replace with: "It takes a minute longer, and the Split tool works the same way on any shape."
- Line 98: the outro recap is one sentence of about 55 words. Split it: "So that's six shaped boxes. A hexagon with its hinge on a flat side. A round box with a twist lock and a flip-top. A heart with magnets and names. A capsule for pencils, a chunky star with a click-on cap, and a triangle with three lids."
- Line 74 is 27 words. Optional: "On a shape with this many corners, a lid that goes over the outside is easier to put on. Nothing has to line up inside."
- The script has no em dashes and uses US spelling throughout. Keep "jewelry" (US) in fix 1.

## OTHER CHECKS

- **Temperatures:** none. Fine.
- **Outro:** asks for a like, a share and a subscribe. Fine.
- **Filament vs plastic:** "plastic" is never used. Fine.
- **Behind-the-scenes mentions:** none in the narration. The VERIFY and recipe notes are not spoken.
- **Safety:** no real safety issue. No child, selling or copyright lines were added, per the channel rules.
- **Bayonet direction:** "turn it clockwise, and it clicks" matches the guide.
- **Flip-top on a bayonet:** the guide supports it.
- **Labels:** "cut into the top of the lid, not raised" matches the box dividers video and the guide.

Sources: [Prusa PP guide](https://help.prusa3d.com/en/article/polypropylene-pp_167126), [All3DP PP guide](https://all3dp.com/2/3d-printing-polypropylene-how-to-3d-print-with-pp/), [MatterHackers PP](https://www.matterhackers.com/articles/how-to-succeed-when-3d-printing-with-polypropylene-filament).
