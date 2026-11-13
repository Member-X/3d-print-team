# Fact-check: Will Your 3D Print Crack in Winter? (Short)

## 1. Overall verdict

The Short needs revisions before publication: its freezer check cannot establish winter durability, its impact demonstration needs eye protection, and its water-protection advice treats different measures as interchangeable. The temperature conversion, ordinary PLA's brittleness, and the basic freezing-water mechanism are supported, but the broad cold-performance rankings and claims about “most” manufacturers need narrower wording. The companion contains the promised cheat sheet and matching cold-weather discussion, although the Short strengthens some advice and omits relevant limitations.

Scope: All narration and visual directions were reviewed; setup headers were excluded. The companion was read only for coverage and consistency, without searching for the published video or independently fact-checking its other claims. Web sources were checked on November 12, 2026. Evidence below is documentation or original research; no forum or issue report is used as authoritative support. No printer, slicer, or physical experiment was run.

## 2. Findings ordered by severity

### 1. The freezer check is a screening exercise, not an answer about winter survival

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: standards documentation and an original study.**

**Script:** 0:00, “Will your 3D print crack in winter? Here's a simple test.” At 0:28, “Print a small part, leave it in the freezer overnight…” and “Better yet, leave one outside for a winter.”

**Why:** A single unspecified knock has no controlled force, support arrangement, comparison sample, or measured specimen temperature. A small sample also may not represent the finished part's shape, layer direction, or loading. An unsoaked freezer sample does not test the trapped-water mechanism described earlier. One outdoor winter adds exposure evidence, but simply leaving a part outside does not test its intended load or establish service life.

ASTM D746 limits even standardized brittleness-test predictions to similar deformation conditions. A study of printed ABS, HIPS, PLA, and ASA combined soaking, freezing, and hot drying; it cannot isolate cold alone or validate this household test. The companion's 8:55 screening section explicitly says its checks do not prove a part will last; retain that distinction here.

**Replacement hook:** “Will your 3D print crack in winter? Here's a quick screening check.”

**Replacement for the test instructions, after the opening sentence addressed in finding 6:** “Print matching samples. Keep one at room temperature; freeze the other overnight near zero Fahrenheit, minus eighteen Celsius. Wearing safety glasses, give both a similar light knock while the cold one's still cold. This can reveal problems, but it won't prove winter durability. An outdoor sample adds evidence.”

**Visual:** Label samples ROOM TEMPERATURE and COLD. Show a thermometer and the label SCREENING ONLY. Show comparable support and impact, without a certified-pass symbol. These changes incorporate finding 2; don't add its sentence again.

**Sources:** [ASTM D746-24, public Scope and Significance and Use](https://store.astm.org/standards/d746); [Głowacki et al., environmental cycling study, sections 2.2 and 4](https://www.mdpi.com/2073-4360/16/1/1); local [companion.md](companion.md), 8:55. Only ASTM's public summary was inspected, not the paid full standard.

### 2. Protect eyes during the deliberate impact demonstration

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer and safety documentation.**

**Script:** 0:28, “then give it a knock.” Visual: “a hand gives it a knock.”

**Why:** This demonstration deliberately probes brittle failure. Prusa documents that PLA can fragment on impact, and OSHA recommends safety glasses with side shields for flying-fragment hazards. The companion includes safety glasses for its bend-to-failure demonstration at 8:55; the Short should carry equivalent protection for this impact test.

**Replacement:** “Wear safety glasses, then give it a light knock.” This precaution is already included in finding 1's combined replacement.

**Visual:** Show impact-rated safety glasses with side protection, or a clearly visible safety-glasses inset. Keep the sample supported away from the face.

**Sources:** [Prusa, PLA, Description](https://help.prusa3d.com/article/pla_2062); [OSHA, impact hazards from flying objects](https://www.osha.gov/etools/hurricane/recommendations); local [companion.md](companion.md), 8:55. OSHA is used for the protective principle, not to imply a workplace rule governs viewers at home.

### 3. Thicker walls, sealant, and drainage aren't interchangeable freeze protection

**Grade: MUST FIX. Label: INTERPRETATION. Evidence: manufacturer, horticultural, and government documentation.**

**Script:** 0:20, “So planters and anything that holds water need thicker walls, a sealed finish, or a drain hole.” Visual: THICKER WALLS, SEALED FINISH, DRAIN HOLE.

**Why:** “Need … or” presents any one option as the solution. More perimeters can reduce leakage, but simply increasing wall thickness can create infill cavities that collect water, as Prusa warns. A coating can reduce water entry through walls without removing water held inside a container. Neither establishes resistance to freezing pressure. RHS recommends drainage holes for planted containers and keeping them clear; drainage is not interchangeable with sealing. The companion only says these objects “need extra thought, like” those measures, so the Short makes the advice materially stronger.

**Replacement:** “Give planters clear drain holes. Thicker walls or sealant can reduce leaks, but they don't guarantee protection from freezing.”

**Visual:** Replace the equal-choice tags with CLEAR DRAIN HOLES and LESS LEAKING ≠ FREEZE-PROOF. Show drainage leaving the pot, rather than trapped water disappearing after sealing.

**Sources:** [Prusa, Watertight prints, Geometry and Perimeters](https://help.prusa3d.com/article/watertight-prints_112324); [RHS, Growing plants in containers](https://www.rhs.org.uk/container-gardening/growing-plants-in-containers); [National Weather Service, Extreme Cold, frozen-water pressure explanation](https://www.weather.gov/media/aly/WinterPreparednessNY_presentations/Extreme%20Cold.pdf); local [companion.md](companion.md), 2:55.

### 4. Narrow “most filaments” and avoid illustrating spontaneous cold cracking

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: government and manufacturer documentation.**

**Script:** 0:05, “Most filaments get more brittle as it gets colder, and PLA is the one I'd watch, because it has little give.” Visual: “A thermometer drops; a PLA hook cracks (illustration only).”

**Why:** Cold-related loss of toughness is a supported mechanism, but the proportion “most filaments” across unspecified blends and temperatures is **UNVERIFIABLE** from the evidence found. The Canadian Conservation Institute describes material-dependent changes and distinguishes brittleness from spontaneous fracture: an unrestrained plastic object does not simply shatter from cooling. Ordinary PLA's limited flexibility is supported. The animation should show an impact, load, restraint, or trapped-water cause, rather than imply cooling alone inevitably breaks PLA. An illustration disclaimer does not correct an incorrect mechanism.

**Replacement:** “Cold can make printed plastics more brittle. Standard PLA has little give, so I'd watch it when the part takes a knock.”

**Visual:** Show the cold hook receiving a bump before cracking. Put ILLUSTRATION on screen if the parenthetical is currently only a production note.

**Sources:** [Canadian Conservation Institute, The effect of decreased temperature](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/caring-plastics-rubbers.html); [Prusa, PLA](https://help.prusa3d.com/article/pla_2062).

### 5. Distinguish useful candidate materials from a verified cold-performance ranking

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer documentation and technical data.**

**Script:** 0:44, “PETG and ASA are generally a safer bet than PLA in the cold, though blends differ, and TPU usually stays flexible.”

**Why:** Prusa supports PETG's toughness relative to ordinary PLA; Stratasys supports ASA's outdoor UV durability. Those properties do not establish a general ranking under subfreezing impact conditions. A comparable cold-impact dataset establishing the quoted ranking across these filament families was not found, so that ranking remains **UNVERIFIABLE**, not disproved. “Blends differ” is useful and should stay.

TPU can perform well in cold conditions, but BASF documents grade-dependent transitions and increasing stiffness with cooling. Its Ultrafuse TPU 95A sheet provides cold-impact results at −22°F (−30°C), which are not a guarantee of flexibility at every winter temperature. The companion explicitly acknowledges TPU stiffening; restore that qualification without adding a numerical limit for all TPU.

**Replacement:** “PETG and ASA are worth testing for outdoor parts. Blends differ, and TPU can stiffen in deep cold.”

**Visual:** Keep BLENDS DIFFER. The four labeled spools match the narration; don't add a universal cold-survival ranking.

**Sources:** [Prusament PETG, material description](https://www.prusa3d.com/en/product/prusament-petg-filament/); [Stratasys, ASA](https://www.stratasys.com/uk/materials/materials-catalog/fdm-materials/asa/); [BASF, Elastollan material properties, glass transition and torsion modulus](https://download.basf.com/p1/8a8082587fd4b608017ff4e900830157/en/Elastollan%25253Csup%25253E%2525C2%2525AE%25253Csup%25253E_%2525E2%252580%252593_Material_Properties); [Ultrafuse TPU 95A technical data sheet, mechanical properties](https://move.forward-am.com/hubfs/AES%20Documentation/Flexible%20Filaments/TPU%2095A/TDS/Ultrafuse_TPU-95A_TDS_EN_v1.0.pdf?hsLang=en).

### 6. The claim about what “most filament makers” publish lacks a survey

**Grade: SHOULD FIX. Label: INTERPRETATION. Evidence: manufacturer technical data and standards documentation.**

**Script:** 0:28, “Most filament makers don't publish a cold rating, so test it.”

**Why:** **UNVERIFIABLE.** No representative manufacturer survey supports “most,” and “cold rating” could mean impact data, brittleness temperature, or a service-temperature limit. These are different quantities. Ultrafuse's sheet is a concrete example of published low-temperature impact data, but one example neither proves nor disproves a majority claim. ASTM also cautions that brittleness temperature need not equal the lowest suitable operating temperature.

**Replacement:** “Check your spool's cold-test data, then try matching samples.” Use this as the opening sentence of the revised test section.

**Visual:** A data-sheet icon can accompany this sentence; no additional claim about how many makers publish data is needed.

**Sources:** [Ultrafuse TPU 95A technical data sheet](https://move.forward-am.com/hubfs/AES%20Documentation/Flexible%20Filaments/TPU%2095A/TDS/Ultrafuse_TPU-95A_TDS_EN_v1.0.pdf?hsLang=en); [ASTM D746-24](https://store.astm.org/standards/d746).

### 7. The full video's cheat sheet covers common jobs, not every job

**Grade: SHOULD FIX. Label: OBSERVED FACT. Evidence: supplied companion documentation.**

**Script:** 0:52, “The full video has a cheat sheet that picks a filament for every job.”

**Why:** The promised cheat sheet really exists at 9:30 and covers nine broad job categories, including an outdoor recommendation with testing. It does not claim exhaustive coverage of every possible job. The companion also adds printer, load, and food-contact qualifications. The Short's material names and freezer numbers otherwise match the companion; shared claims are not independent confirmation of their truth.

**Replacement:** “The full video has a cheat sheet to help you pick a filament for common jobs.” Keep the existing like/share/subscribe sentence.

**Visual:** FULL VIDEO ON MY CHANNEL is consistent with the stated referral. The actual uploaded link/card cannot be verified from the scripts.

**Source:** Local [companion.md](companion.md), 8:15 and 9:30. No public URL was supplied, and none was searched for.

### 8. Clarify that liquid enters gaps and cavities

**Grade: OPTIONAL. Label: INTERPRETATION. Evidence: manufacturer documentation and established freezing-water physics.**

**Script:** 0:05, “Water can also soak into layer lines and hollow parts. If it freezes, it expands, and that may crack the part.” Visual: water drops enter stacked layers and expand.

**Why:** The qualified cracking mechanism is reasonable. “Seep into gaps” is more precise than “soak into layer lines,” however, and helps distinguish liquid trapped in voids from molecular moisture absorption by the polymer. Prusa documents leakage into wall cavities. No supplied test establishes freeze cracking in this particular print.

**Replacement:** “Water can also seep into gaps and hollow parts. If it's trapped and freezes, it expands and may crack the print.”

**Visual:** Show a connected gap leading to a partly enclosed cavity, with ice pressing on its walls. Don't show every bonded layer as an open channel.

**Sources:** [Prusa, Watertight prints](https://help.prusa3d.com/article/watertight-prints_112324); [National Weather Service, Extreme Cold](https://www.weather.gov/media/aly/WinterPreparednessNY_presentations/Extreme%20Cold.pdf).

## 3. Claims that check out

| Claim or visual | Label and evidence type | Supported scope and source |
|---|---|---|
| PLA “has little give” | OBSERVED FACT; manufacturer documentation | Supported for ordinary PLA, described as brittle and inflexible. [Prusa](https://help.prusa3d.com/article/pla_2062). |
| Liquid water can enter a printed wall's voids | OBSERVED FACT; manufacturer documentation | Leakage into cavities is documented; not every print leaks. [Prusa](https://help.prusa3d.com/article/watertight-prints_112324). |
| Water expands when it freezes | OBSERVED FACT; government documentation | Supported for ordinary water-to-ice freezing. Cracking of the depicted part remains conditional. [National Weather Service](https://www.weather.gov/media/aly/WinterPreparednessNY_presentations/Extreme%20Cold.pdf). |
| About 0°F (−18°C) is a reasonable freezer target | OBSERVED FACT; manufacturer documentation | Frigidaire recommends that setting or lower. It does not establish the actual temperature of a viewer's sample. [Frigidaire](https://owner.frigidaire.com/support-articles/article/freezer-too-cold). |
| “Blends differ” | OBSERVED FACT; government technical documentation | Formulation and additives can change properties within a polymer family. [Canadian Conservation Institute](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/caring-plastics-rubbers.html). |
| Full video has a filament cheat sheet | OBSERVED FACT; supplied companion documentation | Explicit 9:30 chapter. The cold passage also contains the same 0°F (−18°C) freezer approximation. [companion.md](companion.md). |
| Spool labels and closing card agree with the spoken names and referral | OBSERVED FACT; supplied script documentation | PLA, PETG, ASA, and TPU match. The snow scene and WILL IT CRACK? title pose a scenario/question rather than assert measured results. [script.md](script.md). |

No slicer settings, product model names, dates, places, people, measured angles, or quantitative graphs appear in the reviewed narration or visual directions. Calls to like, share, and subscribe contain no factual claim requiring verification.

## 4. Calculations rechecked

- **CALCULATION:** For the stated 0°F freezer temperature, Celsius = (0 − 32) × 5/9 = −160/9 = −17.777…°C, rounded to −18°C. The narration's approximation is correct.
- **CALCULATION:** Reverse check: Fahrenheit = (−18 × 9/5) + 32 = −32.4 + 32 = −0.4°F. Thus 0°F (−18°C) is a rounded pairing, not an exact equality.
- **CALCULATION:** The additional source temperature used in this report is −22°F (−30°C): (−30 × 9/5) + 32 = −54 + 32 = −22°F.
- **OBSERVED FACT; supplied script documentation:** The narration already gives Fahrenheit before Celsius. No visual temperature number contradicts it; any added thermometer label should read 0°F (−18°C).
- **INTERPRETATION:** “Overnight” and “a winter” supply no fixed duration, and there are no other numerical calculations in the narration or visual directions. No arithmetic can establish sample equilibration or a useful life from those phrases. Timestamp headings are editorial timing, not experimental measurements.

## 5. What cannot be verified without a real demonstration

- **HYPOTHESIS — UNVERIFIABLE for the depicted part:** Whether the hook cracks, whether failure follows layers, and whether cold caused it. Compare repeated matching specimens under documented temperature, loading, and printing conditions.
- **HYPOTHESIS — UNVERIFIABLE:** Whether an overnight freezer stay brings the whole sample to the intended temperature, and whether it remains there during impact. Measure temperature and transfer time.
- **HYPOTHESIS — UNVERIFIABLE:** Whether water enters the particular model, becomes confined, and causes damage on freezing. A dry impact check cannot establish that mechanism; a separate wet freeze/thaw comparison is needed.
- **HYPOTHESIS — UNVERIFIABLE:** Whether thicker walls, a particular coating, or drainage improves this design's freeze resistance, and which exact PLA, PETG, ASA, or TPU print performs best.
- **INTERPRETATION:** One successful sample or winter only documents that sample's exposure. It does not establish a safe load, minimum service temperature, general material ranking, or lifetime. These limits follow the application-specific caution in [ASTM D746-24](https://store.astm.org/standards/d746).
- **OBSERVED FACT; supplied-material limit:** No rendered Short, voice track, physical specimens, weather log, or test results were supplied. Animation timing, actual on-screen safety labels, the uploaded full-video link, and real-world outcomes remain unverified.

Finding totals: **3 MUST FIX, 4 SHOULD FIX, 1 OPTIONAL.**
