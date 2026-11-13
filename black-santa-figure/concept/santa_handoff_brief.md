# Black Santa – FDM Print Project Brief

## Goal
One-foot (~300 mm) realistic Black Santa figure, printed in parts, press-fit assembly, no glue required (glue optional).
Reference image: the user's uploaded Santa (1000003513.png) – keep the face, beard, hat, red leather-look coat, white fur trim, black belt with gold buckle.
Style reference video: Titan3D Freddy/Jason figures (stacked horizontal sections, pressed together).

## Changes from reference
- Arms DOWN (not raised). Full-body figure, standing.
- Pose: left arm cradles/hugs a large gift sack at his hip; right hand rests on top of the sack (or holds the drawstring).
- Add: black boots with white fur cuffs, black gloves, sack with 3-4 visible wrapped gifts/toys poking out, subtle fur texture, coat wrinkles, optional holly sprig on hat.
- Realistic proportions (not chibi), slightly stout.

## Printers
- Bambu Lab P2S + 2 AMS (256 x 256 x 256 mm class)
- Bambu Lab A1 + 1 AMS (256 x 256 x 256 mm class)
- Confirm exact build volumes in Bambu Studio.

## Part split (target, all parts < 250 mm in every axis)
1. Base + boots + legs (~80 mm)
2. Torso with belt and coat skirt (~90 mm)
3. Head + beard (~70 mm)
4. Hat (~50 mm, removable)
5. Left arm + hand
6. Right arm + glove
7. Gift sack (with gifts) – printed separately, attaches at hip

Joints: keyed round/hex pegs + sockets, 0.2-0.3 mm clearance per side, chamfered lead-ins, tall enough to self-align. Print all joint faces flat on the bed where possible. Minimize supports (split along natural seams like belt, collar, fur trim).

## Color plan (AMS)
Red coat, white fur/beard/hat trim, black belt/boots/gloves, gold buckle/buttons, brown skin tone. Use filament changes per layer for buckle and buttons, or separate small parts.

## Workflow for the agents
1. Generate full-body reference images first (front, side, back) from the prompt below. User approves before any modeling.
2. Generate model (Meshy image-to-3D from approved reference), import to Blender.
3. Split, add joints, check manifold, export 3MF per part.
4. Slice in Bambu Studio, test-print one joint first.

## Reference image prompt
Full-body studio product photograph of a realistic collectible resin Santa Claus figurine, Black Santa with warm deep brown skin, joyful laughing expression, big curly white beard and mustache, bushy white eyebrows, red Santa hat with fluffy white trim and pom-pom, red leather-textured coat with wrinkle detail, thick white fluffy fur trim on cuffs, collar and hem, wide black belt with large gold buckle, gold buttons, black gloves, black boots with white fur cuffs. Arms down: left arm hugging a large red-and-burlap gift sack at his hip with wrapped presents and toys peeking out, right hand resting on the sack. Standing on a small round base, neutral light gray background, soft studio lighting, front view, full body head to toe, sharp detail.

Generate variants: front, 3/4 view, side, back.

## Negative prompt
raised arms, cropped feet, extra fingers, cartoon, chibi, blurry, text, watermark
