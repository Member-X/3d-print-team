# Bambu Lab P3C: 10 facts before you buy (research notes)

Researched 2026-11-25, the day after launch (Nov 24, 2026). Bambu's product page blocks automated fetches (403), so its specs come through Bambu's forum announcement and the reviews below. Re-check prices on the day the script is voiced, because the bundle prices change on Dec 3.

## Draft top 10

1. **It's a tool changer, not a single-nozzle printer with an AMS.** It has 7 tool slots, with 5 PrintTools in the box. Each tool has its own hot end, heater and filament path. One toolhead picks the tools up. [forum, CNC Kitchen, Fauxhammer]
2. **Price.** The P3C Combo (5 tools plus AMS 3P) costs $1,149 in the US and £999 in the UK. Bundles go up to $1,699 (Complete Experience). The Multi-Colorist Combo with 7 tools is $1,269 until Dec 3, then $1,299. Extra tools are about $99 each. CNC Kitchen saw them discounted to $60. The H3C is $2,499. [3DBite, How-To Geek, CNC Kitchen]
3. **The AMS 3P does NOT feed itself (the user's fact, CONFIRMED).** It has no feed motor. You push each filament down its tube by hand until the tool's gears grab it. Bambu's footnote says automatic feeding isn't available, and there's no official add-on for it. The AMS 2 Pro, the original AMS, the AMS Lite and the AMS 3H all load automatically. Reviewers said changing all 7 spools takes "a good 5 minutes", and that you have to stay beside the printer while it loads. [CNC Kitchen, Fauxhammer, 3DBite, How-To Geek]
4. **No drying as standard.** The optional Dryer Module dries only 2 slots (slots 2 and 4), up to 167°F / 75°C, and needs its own 24 V adapter. It costs $159.90 and wasn't out yet at review time. For comparison, the AMS 2 Pro dries 4 spools. The AMS 3P has 7 sealed slots (4 front, 3 back) with desiccant. [3DBite, CNC Kitchen, Fauxhammer]
5. **Tool swaps take about 6 seconds, and the next tool pre-heats.** Bambu says a tool change takes 3.4 s and printing resumes "within 6 seconds". CNC Kitchen measured 6–7 s. [forum, CNC Kitchen]
6. **Far less purge waste, but not zero.** There's no colour-clearing purge through one shared nozzle, but a prime tower is still used. CNC Kitchen measured about 15 mm, roughly 50 mg, per change, which works out to about 50 g per 1,000 changes. The prime tower can get knocked over, and turning it off left holes. Compare a P2S test from Fabbaloo: an 11 g model made 116 g of waste. [CNC Kitchen, How-To Geek, Fabbaloo]
7. **Same footprint class as the P2S, slightly taller.** Build volume is 256 × 256 × 260 mm, 4 mm taller than the other 256 machines. The H3C's is 330 × 320 × 325 mm. The printer measures 413 × 538 × 540 mm. With the AMS 3P on top it's 935 mm tall and weighs 26.5 kg (58.4 lb). Bambu recommends about 51 × 96 × 121 cm of space, because the AMS lid and spools need room above. [3DBite, How-To Geek]
8. **Not for the hottest engineering filaments.** The nozzle reaches 572°F / 300°C and the bed 230°F / 110°C. There's no actively heated chamber (CNC Kitchen saw 113–122°F / 45–50°C passively after an hour of ASA). The H3C goes to 350°C, has a 120°C bed and heats its chamber to 65°C. ABS, ASA, nylon and PC are OK. Bambu's spec sheet lists PPA and PPS as supported, but CNC Kitchen says it's unsuitable for them (see spec sheet section). All nozzles are hardened steel, so carbon- and glass-filled filaments are fine. [CNC Kitchen, 3DBite]
9. **TPU is a strong point.** The FlexFeed extruder takes 1.75 mm and 2.85 mm TPU (2.85 mm needs the optional TPU tool or bypass). Bambu claims prints as soft as 75A. CNC Kitchen printed 60A "with very little effort". The AMS 3P has bypass ports for TPU, but not on slots 2 and 6. [forum, CNC Kitchen, 3DBite]
10. **Your old AMS only feeds one tool.** Through PrintTool No.1 you can connect existing AMS units, up to 22 spools total. All of them feed that one tool, so switching between those spools goes back to old-style purging. [forum, Fauxhammer]

## Official Bambu spec sheet (video-scripts/_files/P3C_Spec.pdf, from the user 2026-11-25): what it confirms or changes
- CONFIRMED: build 256x256x260; printer 413x538x540 mm; 26.5 kg incl. AMS 3P; recommended space 513x960x1212 mm; 300°C nozzle; 110°C bed; 1,400 mm/s; 25,000 mm/s²; 40 mm³/s (ABS, 280°C); hardened steel nozzles and gears; 0.2/0.4/0.6/0.8 mm nozzles; 2.85 mm "bypass feed only"; Wi-Fi 6, no Ethernet, no kill switch, no removable network module; 1080p live camera; BirdsEye optional (3264x2448); 5 tools standard, up to 7.
- FIX fact 8: Bambu officially lists PPA and PPS (and CF/GF versions) as SUPPORTED filaments. "Not for PPA/PPS" is CNC Kitchen's opinion (no heated chamber, 300°C limit). Say: "Bambu lists them as supported, but with no heated chamber reviewers don't recommend it for the toughest engineering filaments." Also: the AMS 3P feeding funnel list doesn't include PPA or PPS; PPA is listed for the external spool, PPS for neither.
- FIX filtration: built in H11 HEPA-grade filter + granulated coconut-shell activated carbon (Bambu rates VOC filtration "Excellent"). Plus the optional separate E1 purifier.
- Power (Bambu): 210 W steady PLA, standby about 12 W, max 1,200 W @220 V / 1,000 W @110 V; Low Power Mode. CNC Kitchen measured lower (about 140 W PLA). AMS 3P: 52 W steady, 65 W max.
- AMS 3P (Bambu): 7 spools, 6.6 kg, 405x505x425 mm, RFID, sealed storage, humidity/temp shown in app, drying capacity 2, max 75°C. Spools must be 50–68 mm wide and 197–202 mm across (standard 1 kg spools; bigger spools go external). NEW FACT candidate.
- RFID note: Bambu filament weight reads automatically; third-party filament weight entered manually. Filament odometry supported.
- Third-party slicers (PrusaSlicer, Cura, SuperSlicer) supported with standard G-code, some advanced features may not work.
- Sensors: door, run-out, nozzle clumping, filament odometry, power-loss recovery.
- The spec sheet doesn't mention manual feeding; that comes from the product-page footnote quoted by 3DBite and every review.

## Bambu product-page images from the user (video-scripts/_files, 2026-11-25)
- Auxiliary_AMS_PC-compressed.jpg: diagram. "Up to 4*AMS" → Filament Buffer → Tube coupler → T1 only. The AMS 3P's tubes go to T2–T7, and one of them joins the coupler to T1. CONFIRMS fact 10 (old AMS units feed tool 1 only). Good on-screen visual.
- Toolheads.png: "5 Standard PrintTools", five 0.4 mm hardened-steel tools, "one PrintTool dedicated to each CMYKW color, full-spectrum color mixing is ready right out of the box". "2 Open Slots": optional 2.85 mm TPU PrintTool, and the CraftTool Kit (cutting, drawing, debossing), all switched automatically by Swaptek. Candidate fact: it's set up for CMYKW colour mixing (layering colours to fake more shades; not blending in the nozzle, per Fauxhammer).
- Filtration png: the E1 purifier, a separate box joined to the printer by a hose, with a PM2.5 readout on the front.
- p3c.mp4: 6 s, 2400x960 promo clip (toolhead over the bed, the tool rack lighting up 1–7). Usable B-roll.
- These are Bambu marketing images. Show them briefly in a review/commentary context with "Image: Bambu Lab" on screen; don't use one as the thumbnail background.

## Product-page filament list (pasted by the user 2026-11-25): USE THIS over the PDF
PLA, PETG, PCTG, TPU, EVA, PE, PP, PHA; PVA, BVOH, support filament; CF/GF PLA, PETG; ABS, ASA, HIPS, PA, PAHT, PC, PET, PPA; CF/GF ABS, ASA, HIPS, PA, PAHT, PC, PET, PPA: all "Supported". NO PPS on the product page (the PDF lists PPS; treat PPS as not claimed). Default nozzles are hardened steel.

## Bambu store screenshots (user, 2026-11-25, video-scripts/_files/Screenshot 2026-11-25 0954-0956*.png)
- P3C Combo $1,149. Store note: "P3C Printer and AMS 3P will be shipped in separate packages and may arrive at different times."
- Multi-Colorist Combo $1,269 ("Total Value" $1,299 is the parts value, not a confirmed later price). "Bundle Early Bird Price: From Nov 24 9:00 AM to Dec 3 9:00 PM EST." Includes the P3C Combo + 2 x 0.4 mm Standard PrintTool.
- Multi-Colorist with filaments $1,289 (value $1,319): + 2 PLA Basic (Red + Bambu Green).
- Multi-Material Combo (with 2.85 mm TPU PrintTool) $1,299 (value $1,319).
- Complete Experience Combo $1,699: P3C Combo + 1 x 0.4 mm Standard PrintTool + 1 x 0.4 mm PrintTool for 2.85 mm filament + PLA Palette CMYKW + TPU 75A + E1 Air Purifier + Bambu Station (stand with storage and locking castors). Bambu: the 2.85 mm tool prints 75A TPU "at up to 3x the flow rate"; the E1 filters VOCs, PM2.5 and microplastics (Bambu's claim).

## Bench facts (spares / Shorts)
- Speed: 1,400 mm/s and 25,000 mm/s². Max flow is 40 mm³/s (Bambu's ABS test). CNC Kitchen found single-colour prints about 10% faster than on an H2D or P2S.
- Networking: Wi-Fi 6 only. No Ethernet, network kill switch or removable network module. LAN mode and offline USB printing work.
- Camera: 1080p live view. No toolhead camera, so motion calibration uses calibration prints. An optional BirdsEye overhead camera is available, with its AI monitoring planned for H1 2027.
- Filtration: H11 particle filter (95%, so not true HEPA) plus activated carbon. With the E1 purifier ($199), CNC Kitchen couldn't smell ASA. CONFLICT: How-To Geek says "no heated chamber or filtration". Go with CNC Kitchen and 3DBite (filter fitted). Don't claim it filters fumes completely. The user confirms (2026-11-25) a SEPARATE filtration unit can be connected: the E1 purifier, $199, starts automatically with the printer; its hose shroud currently has to be 3D printed (CNC Kitchen); included in the $1,699 Complete Experience Combo.
- Power: CNC Kitchen measured 16 W idle and about 140 W for PLA. 3DBite lists about 210 W for PLA and 12 W standby (Bambu's figures). If used, say "about 140 to 210 watts depending on the source".
- Setup: under 20 min unboxing, plus about 45 min of auto calibration. No filament in the box (base combo).
- The door opens 180°. The waste chute moved to the other side. Plates are compatible with the P2S and X2D.
- Noise: no review measured it yet. Don't claim a number.
- Competitors (per CNC Kitchen): Snapmaker U1 (4 tools, about $699), Prusa CORE One INDX (8 tools, more expensive), Bambu X2D (dual nozzle, under $600).

## Who it's for (reviewers agree)
Good for people who regularly print 3–7 colours or mix TPU with rigid filaments. If you mostly print one or two colours in PLA or PETG, a P2S or X2D is cheaper (How-To Geek, CNC Kitchen).

## Sources
- Bambu Lab forum announcement (Nov 24, 2026): https://forum.bambulab.com/t/bambu-lab-p3c-is-here-tool-changer-now-standard/263276
- CNC Kitchen review: https://www.cnckitchen.com/blog/bambu-lab-p3c-review
- Fauxhammer review: https://www.fauxhammer.com/reviews/3d-printers/bambu-lab-p3c-review-brilliant-colour-printing-infuriating-missing-convenience/
- 3DBite specs + UK/US prices: https://3dbite.com/bambu-lab-p3c-launched-full-specs-uk-price/
- How-To Geek review: https://www.howtogeek.com/bambu-lab-p3c-review/
- 3D Printing Industry specs: https://3dprintingindustry.com/news/bambu-lab-p3c-technical-specifications-and-pricing-257229/
- Fabbaloo P2S waste test: https://www.fabbaloo.com/?p=235079
- Bambu wiki (P3C): https://wiki.bambulab.com/en/p3c

## X2D (added to the verdict at the user's request, 2026-11-25)
- Bambu X2D: two nozzles (auxiliary one switched mechanically, can take over supports), launched at $649, $899 with AMS 2 Pro (US). Sources: https://3dprinting.com/news/bambu-lab-launches-x2d-with-dual-nozzle-system-priced-from-649/ , https://blog.bambulab.com/xcellence-made-simple-bambu-lab-presents-the-x2d/ . CNC Kitchen also names it as a cheaper alternative for 1-2 colors.
