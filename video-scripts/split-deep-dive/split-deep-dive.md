# One Tool, Four Jobs: The Layerling Split Tool, Start to Finish (Free CAD Tutorial)

Narration: one · Voice: ryan-uk-hd · Length: long+short · Style: Layerling screen recording (Playwright recorder + Remotion), NO music
Split & Shape series #3 (after Mold & die H6EKNQhp7VM and Stencil bridges + Support rib rlblzAL7np8).
Layerling labels from apps/web/src/lib/messages.en.ts and docs/guide/en/05-solids-and-holes.md + 03-shapes.md (origin/main a1f458818, 2026-12-19). Run update-layerling.ps1 before recording and name the version shown in the description.
Companions (link in description): joining parts SdRmMU7Nkbg, every lid (fit test) CsmECflPWLI, name ornaments (filament change at a height) LGZwMZ7uvyc. MakerWorld credits on screen + description: "Box with compartments" by Wiciu121 (782239, Standard Digital File License), "Storage jar" by WebLabor Tecnologia e Passione (2163353, CC BY-NC). Show the edits only, don't share changed files.
v2 2026-12-19 after Codex + Claude + independent checks (v1 backup split-deep-dive.v1.md).
Demo parts (build with the MCP first, then record; VERIFY every number and message on screen, use the REAL wording):
- Pen holder: Cylinder 80 x 80 x 120, Hollow 2.4 (open top). Split in two, Z, rotate 30° about Y (label "30° FROM LEVEL"), keep the lower part, bottom stays on the plate.
- Box + lid: Box 120 x 80 x 60, Hollow 3 (closed, all sides; 3 mm so a Lip fits). Pick face on the top, From face -15, Connectors Lip. VERIFY the lip is made and the panel message.
- WELCOME sign: Box 600 x 120 x 12 + raised text WELCOME 2 mm, joined. Plane orientation X, rotations 0, Pieces 3 (TWO planes at 200 and 400), Connectors Teeth, Triangle, Tooth depth 8.
- Birthday "2": text "2", bold font, about 280 wide x 400 long x 30 thick, lying flat. Design printer = P2S 256 x 256 x 256, Fit printer, Margin default 5, Connectors Dowels 5 mm (Filament as dowels OFF). Expect "2 × 2 × 1 = 4 pieces, each at most 140 × 200 × 30 mm before connectors". Read the REAL line.
- Stretch (models/ + CREDITS.md): MakerWorld box (Wiciu121, 3 x 4 grid), plane through one column, Longer by 40. Storage jar (WebLabor, 80 x 60, Barattolo.stl + Tappo.stl cap): Z, plane at mid height, Longer by 40 -> 100 tall, VERIFY the cap still fits on screen. Grip built in Layerling (lattice container dropped 2026-12-19: its STL is not closed): Pattern +30, then Replace over 30 from the smooth ring (both tested OK).
- Die: Box 50 x 50 x 50 with Outer fillet ~4 (solid), pips painted white with Paint > Circle (about 9 mm) on all six faces. By colour, Depth 0. Show the white output (one object, many inlays), Separate parts if needed for the layout. VERIFY the depth with a section view.
Owner rules: no filament-as-pins, no child-safety lines, °F first, labels below, footage ≤ 1.1x.

## HOOK @0:00
[NARRATION]
A split tool sounds like it does one thing: it cuts a model in half. (pause)
In Layerling, a free CAD program that runs in your browser, the Split button has four jobs. (pause)
It cuts a part in two, at any angle, with connectors that line the pieces up. It chops a model that's too big for your printer into pieces that fit. (pause)
It makes a part longer, without stretching the bits that should stay the same. And it splits a painted model into one part per color, so a printer with one spool can print it. (pause)
I'll show you all four, with real projects, and the settings that make each one work.
[VISUAL] Fast montage of the four results: angled pen holder, giant "2" in four pieces on a 256 plate, round jar stretched taller with a dashed outline, die splitting into body + white dots. Labels below each: SPLIT IN TWO · FIT PRINTER · STRETCH · BY COLOUR.

## WHERE IT LIVES @0:30
[NARRATION]
Split is in the toolbar, under Split and shape. Select one or more parts, click it, and a see-through plane shows where the cut will go. A white line marks where that plane meets the part. (pause)
Nothing changes until you apply it, so you can move the plane around as much as you like. (pause)
At the top of the panel, under Mode, you'll find the four jobs: Split in two, Stretch, Fit printer, and By colour. (pause)
Your slicer can cut too, usually one cut at a time. Layerling adds many cuts at once, cutting to fit your plate, stretching, and splitting by color. (pause)
One thing to know first. The parts that come out are plain meshes, so their size and text settings are gone. Finish those before you split. If you forget, Undo brings it back. (pause)
I covered dowels, dovetails, lips and magnets in my joining parts video, linked in the description. Today you'll see a lip and the new teeth.
[VISUAL] Toolbar: Split & shape group, Split highlighted. Panel opens, translucent plane + white cut line on the part. Mode row highlighted, each button lit in turn: Split in two · Stretch · Fit printer · By colour. Card: "SPLIT PARTS = MESHES · FINISH SIZES + TEXT FIRST". Small end card of the joining parts video.

## SPLIT IN TWO: THE ANGLED PEN HOLDER @1:30
[NARRATION]
Let's start simple. This is a cylinder, eighty across and a hundred and twenty tall, hollowed with an open top. I want a pen holder with a slanted rim. (pause)
Plane orientation has three choices. X cuts between left and right, Y between front and back, and Z makes a level cut, top from bottom. I pick Z. (pause)
The plane starts in the middle. You can drag the slider, type a number, or grab the arrow on the plane and pull it. The arrow keys nudge it too. (pause)
Under the position there are two rotation sliders. I turn the plane thirty degrees, and the cut runs at a slant. (pause)
If the part hides the cut line, press T for See-through. It only changes the view, not the model. (pause)
Then Split model, or press Enter. Each part the plane crosses becomes two closed parts, named with a plus and a minus for their side. I delete the top, and there's my pen holder. (pause)
Its flat bottom is already on the plate, so it prints as it is. For a piece that's cut loose, Lay flat on face turns it onto any flat face you click.
[VISUAL] Cylinder 80 x 120, hollow, open top. Split panel: Plane orientation X / Y / Z, Z picked, labels below: LEFT-RIGHT · FRONT-BACK · LEVEL. Position: slider, typed value, arrow dragged (distance label beside the pointer), arrow key cap pressed and the plane steps. Rotation slider to 30°, plane tilts, label "30° FROM LEVEL". Press T: See-through on (key cap "T"). Enter key cap, cut made. Names in the list: "(Z+)" and "(Z-)". Top deleted, finished pen holder turns. Lay flat on face button shown.

## PICK FACE: A LID FROM ANY BOX @2:50
[NARRATION]
That's the first job done. If this is useful so far, give the video a like. It really helps the channel grow, and it means a lot to us. (pause)
[VISUAL] Finished pen holder, slow turn. Small pill: "👍 LIKE IF THIS HELPS".

[NARRATION]
Next, a trick I use a lot. This box is hollow and closed on every side, with three millimeter walls. I want to cut a lid off the top, fifteen millimeters tall. (pause)
Click Pick face, then click the top of the box. A blue plane under the pointer shows which face it will take, and the cut plane jumps onto it, turned to match. (pause)
Now a new field shows up, called From face. It's how far the plane sits from the face you picked. I type minus fifteen. The plane drops fifteen millimeters below the top. No math needed. (pause)
A lid that just sits there would slide off, so under Connectors I pick Lip. It's made for hollow parts. A ring stands up from the wall of one half and fits into a recess in the other, so the lid presses on. (pause)
Split model, and the box has a lid that pushes into place. (pause)
Pick face works on a sloped face too, so you can cut parallel to a slant without working out any angles.
[VISUAL] Closed hollow box 120 x 80 x 60, 3 mm walls. Pick face clicked, blue plane under the pointer, click the top face, plane snaps to it. From face field appears at 0, type -15, plane moves down (card: "-15 = 15 mm BELOW THE FACE"). Connectors: Lip, white lip outline on the plane. Split model, lid lifts up, section view of the lip and recess, lid lowered back on. Quick cut: Pick face on a sloped face of a Roof shape, plane lies on the slope.

## PIECES AND TEETH: THE LONG SIGN @4:15
[NARRATION]
This sign is six hundred millimeters long. It won't fit this printer, so it needs more than one cut. (pause)
I choose X, with both rotations at zero, then set Pieces to three. Two planes appear, two hundred millimeters apart, so the sign is cut into thirds along its length. (pause)
The cuts are evenly spaced by length. On a part that's thicker at one end, the pieces won't weigh the same. (pause)
You can go up to ten pieces at once, and one Undo puts the whole thing back. The pieces are numbered along the cut, one of three, two of three, and three of three, so you know the order. (pause)
For the seams, I'll use the new connector, Teeth. It turns each seam into a row of interlocking teeth that runs straight through the thickness of the sign. The pieces mesh together and print flat, with no supports. (pause)
Tooth shape gives you Triangle, a sawtooth, or Square, for finger joints. I pick Triangle. Tooth depth sets how far the teeth reach across the seam, half into each side. A white wave on the plane shows where they'll be. (pause)
Teeth don't lock on their own, so you still glue the seams. But they line the pieces up along the whole seam, and the zigzag gives the glue more surface than a straight cut. The teeth add a few millimeters to each piece, too. (pause)
With plugs and lips, the part that sticks out goes on the half behind the plane's arrow. Swap sides turns the plane around, so the halves trade jobs without moving the cut. A dovetail can swap by itself when that gives it more room, so check the preview. (pause)
And with dowels, plugs, magnets or a dovetail, Place by hand lets you click on the plane to put each one exactly where you want, like on the thick part of a model.
[VISUAL] WELCOME sign 600 x 120 x 12 on the workplane, both ends past the 256 plate outline (red). Plane orientation X, rotations 0, Pieces = 3, TWO planes, card: "CUTS 200 mm APART". Card: "UP TO 10 · ONE UNDO". List shows "(1/3)", "(2/3)", "(3/3)"; Ctrl+Z key cap, sign whole again, then redo. Connectors: Teeth. Tooth shape: Triangle (sawtooth) / Square (finger joint). Tooth depth field. White wave ribbon on the planes. Split model, the three pieces pulled apart and slid back together, top view of the zigzag seam, glue bottle icon along the seam. Quick cut: Connectors Plugs, Swap sides clicked, pegs jump to the other half. Connectors Dowels, Place by hand, orange crosses clicked onto a plane.

## FIT PRINTER: THE GIANT BIRTHDAY NUMBER @6:00
[NARRATION]
Even pieces are fine for a long, flat part. A part that's too big in two directions needs a grid. (pause)
This is a birthday number two, about two hundred and eighty wide and four hundred long. It's way too big for a two hundred and fifty-six millimeter plate. (pause)
Switch the mode to Fit printer. It takes the plate size from the printer chosen in the design's settings. Then it works out an even grid of cuts, in X, Y and Z at once, with as few pieces as it can. (pause)
Each piece keeps a margin from the edge of the plate, five millimeters to start. With no printer in the settings, it uses the workplane, with no height limit, and you can type your own plate size for this one cut. (pause)
Before you cut, the panel shows the plan. Here, that's two by two, so four pieces, each at most a hundred and forty by two hundred, before connectors. (pause)
On a plate that's longer one way than the other, it also tries the part turned ninety degrees, and tells you if that needs fewer pieces. This plate is square, so turning wouldn't help. (pause)
I add dowels to line the pieces up. A peg or tongue that sticks out of a piece counts toward its size, and the connectors stay clear of the other cuts, so none gets cut in half. (pause)
Split model, and every piece gets measured again. The status bar tells you if they all fit. (pause)
One limit to know. A dovetail, a lip or teeth only work when the part is cut in one direction. For a grid like this, use dowels, plugs or magnets.
[VISUAL] Big "2" lying flat, 256 plate outline under it, much smaller. Mode: Fit printer. Plate width / Plate depth / Build height fields filled from the printer, Margin to the edge 5. Plan line highlighted, the REAL text incl. "before connectors". Grid of planes on the "2". Connectors: Dowels (Filament as dowels unchecked). Split model. Status bar message zoomed. Four pieces each dropped onto its own 256 plate, loose dowels beside them. Card: "GRID CUTS: DOWELS · PLUGS · MAGNETS".

## STRETCH: MAKE A DOWNLOAD BIGGER @7:45
[NARRATION]
Next is Stretch, and it's one of my favorites. It's for models you downloaded as an STL, with no CAD file to change. I've got two from MakerWorld, both credited on screen and in the description. (pause)
First, Box with compartments by Wiciu121. Say one column is too short for your screwdrivers. Switch to Stretch, put the plane through that column, and type the extra length in Longer by. I type forty. (pause)
A dashed outline shows where the far end will land, and a moment later the stretched box appears see-through over the old one. (pause)
Click Stretch. The walls and floor along that column get longer, and the other compartments keep their size. Flip direction turns the arrow around, so the box grows the other way. (pause)
A minus number takes a slice out instead, on the arrow's side, so keep that slice clear of dividers and corners. (pause)
Now a round one. This storage jar by WebLabor is eighty across and sixty tall, with grooves down the side and a screw thread at the top. I want it taller. (pause)
I pick Z, so the plane lies level, and put it halfway up, where the wall runs straight. Longer by forty, and Stretch. (pause)
The jar is now a hundred tall. The grooves just got longer, and the thread at the top didn't change, so the same cap still screws on. (pause)
That's the rule for round parts. The wall has to run straight in the direction you stretch. A cylinder standing up is fine. Put the plane through a curve, like the rounded bottom of a bowl, and the cut gets drawn out straight, so the shape changes. (pause)
Stretch needs a closed mesh, too. If Layerling finds openings it can't close, repair the STL first. (pause)
The last one is a grip I made in Layerling, with a smooth ring at the bottom and a diamond knurl above it. Stretched with the normal fill, the diamonds would turn into long stripes. (pause)
So under Fill with, I pick Pattern. Put the plane inside the pattern, with at least one full row of diamonds behind it. Layerling finds how far apart they repeat and lays in whole rows. Each copy gets drawn out a little so the length comes out exactly. (pause)
And Replace does something else. It wipes a texture off and keeps the length. Put the plane on the smooth ring, with the arrow toward the knurl, set Replace over, and click Replace. The smooth ring now runs further up the grip, and the length stays the same.
[VISUAL] MakerWorld credit cards for both downloads, labels below each model. Box: "BOX WITH COMPARTMENTS BY WICIU121 · MAKERWORLD", label "STL, NO CAD FILE". Mode: Stretch. Plane through one column. Longer by 40, dashed outline, then see-through preview. Stretch clicked; before/after with dimension labels: that column +40, the others unchanged. Flip direction clicked, preview grows the other way. Minus value: the removed slice shown in red. Jar + cap: "STORAGE JAR BY WEBLABOR · MAKERWORLD". Plane orientation Z, plane at mid height on the straight wall. Longer by 40, Stretch; height labels 60 → 100 mm. Cap screwed onto the taller jar. Bowl/sphere: plane on the curve (red X); jar: on the straight wall (green check). Card: "CLOSED MESH NEEDED". Grip (Cylinder 40 x 15 smooth ring + Knurl 40 x 80 diamond, depth 1.2, count 20, chamfer 0, grouped): Fill with: Cut preview (stripes, red X), Pattern preview (diamonds repeat, green check), Longer by 30, Stretch (spacing found 10.9 mm, 3 rows). Undo, plane moved onto the smooth ring (8 mm), arrow up, Replace over 30, Replace: smooth ring runs higher, label "SAME LENGTH".
## BY COLOUR: A DIE WITH PAINTED DOTS @9:20
[NARRATION]
The last job is for anyone without a color changer on their printer. (pause)
If the color is only on top, like a name, a filament change at a set height is easier. I showed that in my name ornament video. But this die has dots on all six sides, and a height change can't do that. (pause)
The die is one body. I used Paint, from the Surface group, with Circle, and clicked each dot to paint it white. (pause)
Now Split, mode By colour. The panel lists the colors it found. The color with the most area stays as the main part, and every other color gets cut out of it. (pause)
Each color goes in as deep as its size suggests. Thin lines go a millimeter or two, and bigger spots go deeper. Leave Depth at zero for that, or set your own limit. (pause)
Click Split by colour, and all the white comes out as one new part, made of separate dots, sitting in matching pockets in the die. (pause)
Print the die in one color and the dots in the other. This is great if you don't have an AMS or another color changer. Each color prints on its own, so there are no filament swaps and no purge waste. The pockets are cut to the exact size, with no extra room, so test one dot first. If it's tight, sand it a little, then glue them in. (pause)
And if a piece is still too big for your plate, check the box underneath, and it goes on through Fit printer, too.
[VISUAL] Die 50 mm, one body. Paint panel, Paint with: Circle, click each dot, white, die turns to show all six faces. Split > By colour: list "Colours found: 2" with swatches, "Colour 1 (what is left of the body)" row highlighted. Depth (0 = automatic). Split by colour button highlighted. White part lifts out, section view of a dot in its pocket. Print layout: die and dots. One dot dry-fitted. Checkbox "Then cut pieces too large for the printer to fit" highlighted.

## BEFORE YOU PRINT @10:30
[NARRATION]
A few quick things before you print. (pause)
Pick a print side for each piece. A broad, flat face usually goes down, and flat parts like the sign just stay flat. Keep pegs and tongues off the bed, and check for overhangs in your slicer. (pause)
For dowels, plugs and teeth, the clearance starts at point two millimeters on each side. If you've done the fit test from my every-lid video and saved your result under Printer play, it starts from your printer's own number. (pause)
And print one seam first, in the same filament and the same way up, before the whole model. It's a small print, and it tells you if the fit is right.
[VISUAL] Pieces placed on the plate with Lay flat on face, the sign flat, pegs pointing up. Clearance per side field: 0.2. End card of the every-lid video (fit test); Printer play setting. One small test seam printed. Card: "TEST ONE SEAM FIRST".

## OUTRO @11:05
[NARRATION]
So that's the Split tool, with all four jobs. Split in two, at any angle, from a face, or into pieces with teeth. Fit printer, for models that are too big. (pause)
Stretch, to make a part longer without stretching the rest. And By colour, for multi-color prints with one spool. (pause)
Which one will you try first? Tell me in the comments. (pause)
If this helped, give it a like, share it with someone who prints big projects, and subscribe for more free CAD tutorials. (pause)
See you in the next one.
[VISUAL] Four mode results side by side, one per mode: pen holder, "2" in four pieces, taller jar, die with white dots. Labels below each. End screen.

## Titles
- One Tool, Four Jobs: The Layerling Split Tool, Start to Finish (Free CAD Tutorial)
- Split, Stretch, Fit and Color: The Layerling Split Tool Explained
- The Split Tool Does Way More Than Cut in Half

Thumbnail text: SPLIT IT 4 WAYS
Tags: layerling, split tool, cut model to fit printer, stretch stl, free cad tutorial
