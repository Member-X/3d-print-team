# Fact-check: P3C color-change Short

## 1. Overall verdict

The Short's core explanation and attributed numbers are supported, with no MUST FIX errors identified. Two SHOULD FIX findings tighten the waste comparison and bring the opening graphic into line with the qualified timing claim; one OPTIONAL finding clarifies the priming graphic. The loading teaser is fulfilled by companion.md, and the Short does not contradict its relevant numbers or explanation.

Reviewed November 25, 2026. Scope: every factual assertion in the Short's narration and every proposed visual; companion.md was checked only for coverage and consistency, without searching for the published video or fact-checking its unrelated claims. Manufacturer documentation establishes specifications and advertised behavior, not independently reproduced performance. CNC Kitchen is firsthand review/blog evidence, not a controlled study. Relevant passages came from web-search extraction; direct opening failed. No slicer, printer, or physical experiment was run.

## 2. Findings, ordered by severity

### 1. Scope the waste comparison to comparable multicolor printing

**Script:** HOOK: “it wastes far less filament doing it than a single-nozzle printer.”

**Grade: SHOULD FIX. Label: INTERPRETATION.**

The mechanism supports reduced color-change waste, but this wording makes a broad comparison without specifying a job, settings, or comparator. A single-nozzle printer producing a single-color job is not the relevant comparison. Even during multicolor printing, purged material need not all become discarded waste: Prusa documents routing it into infill or another useful object. That does not invalidate the later statement about pushing the previous color out; it limits the inference about how much filament gets wasted. No matched test in the Short establishes “far less” across the entire category.

**Replacement narration:** “This printer changes colors in about six seconds. Separate nozzles can cut waste compared with changing colors through one nozzle.”

**Sources:** [Bambu's explanation of dedicated filament paths](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/) (manufacturer documentation, promotional); [Prusa's wipe tower, infill, and wipe-object guidance](https://help.prusa3d.com/article/wipe-tower_125010) (manufacturer documentation). Neither is a controlled P3C-versus-single-nozzle comparison.

### 2. Preserve the timing qualification in the opening title

**Script:** HOOK visual: “6 SECOND COLOR CHANGES”. Narration: “about six seconds”; THE NUMBERS: “as little as six seconds”.

**Grade: SHOULD FIX. Label: INTERPRETATION.**

The title drops the approximation used in the narration. Bambu's release notes describe six seconds as an achievable minimum, not a fixed duration for every change. This is a graphics-versus-narration qualification issue, not a reason to reject the spoken timing. Keep the measured interval defined as resuming printing, rather than timing only the mechanical pickup.

**Replacement on-screen wording:** “COLOR CHANGES IN AS LITTLE AS 6 SECONDS”.

**Narration:** Keep the existing timing sentences.

**Source:** [Bambu Studio 2.9.2, “Added Support for Bambu Lab P3C”](https://github.com/bambulab/BambuStudio/releases/tag/v02.09.02.62) (official release-note documentation hosted in the source repository, not a source-code measurement or an issue report).

### 3. Identify what the 50-gram graphic measures

**Script:** THE NUMBERS visual: “≈ 50 g per 1,000 changes (CNC Kitchen)”.

**Grade: OPTIONAL. Label: INTERPRETATION.**

The narration correctly calls this an estimate of priming. Adding that noun to the graphic prevents it being read independently as total job waste. The companion's corresponding graphic explicitly makes this distinction. This is useful clarification, not a numerical correction.

**Replacement on-screen wording:** “≈ 50 g priming per 1,000 changes (CNC Kitchen estimate)”.

**Narration:** Keep the existing estimate.

**Sources:** [CNC Kitchen's original P3C review, “Multicolor printing and the prime tower”](https://www.cnckitchen.com/blog/bambu-lab-p3c-review) (firsthand review/blog and arithmetic estimate, not a controlled study); companion.md, “6. FAR LESS WASTE, BUT NOT ZERO” (supplied local script, consistency evidence only).

## 3. Claims that check out

| Claim or visual | Label and result | Evidence type and source |
|---|---|---|
| P3C is a tool changer; seven slots; five tools included. | **OBSERVED FACT:** Correct for the standard Combo. Other bundles can add tools. | Manufacturer documentation: [Bambu launch article](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/). |
| Each printing tool has its own hot end and filament; the next color stays loaded. | **OBSERVED FACT:** Dedicated filament paths and heaters support this explanation once the user has loaded the tools. It does not mean filament comes supplied. | Manufacturer documentation: [Bambu, “Inside Swaptek”](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/). |
| One toolhead parks a tool and picks up another; rack and swap animation. | **OBSERVED FACT:** Correct mechanism. | Firsthand review/blog: [CNC Kitchen, “How the toolchanger works”](https://www.cnckitchen.com/blog/bambu-lab-p3c-review). |
| Next tool heats while the current one prints; matching timeline. | **OBSERVED FACT:** This is Bambu's documented active preheating sequence. | Manufacturer documentation: [Bambu, “Inside Swaptek”](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/). |
| Bambu quotes as little as six seconds before printing resumes; matching attributed graphic. | **OBSERVED FACT:** Correct as an attributed performance claim. | Official release-note documentation: [Bambu Studio 2.9.2](https://github.com/bambulab/BambuStudio/releases/tag/v02.09.02.62). |
| CNC Kitchen: six to seven seconds. | **OBSERVED FACT:** The review reports this interval from print to print, including priming. Attribution checks out; not reproduced here. | Firsthand review/blog: [CNC Kitchen, “Print speed and power consumption”](https://www.cnckitchen.com/blog/bambu-lab-p3c-review). |
| Single-nozzle color changes push the previous color out. | **OBSERVED FACT:** Correct for switching distinct filaments through a shared hot end to obtain a clean color transition. This does not require throwing away every bit extruded during that transition. | Manufacturer documentation: [Prusa wipe tower guidance](https://help.prusa3d.com/article/wipe-tower_125010). |
| P3C uses a prime tower; approximately 50 g of priming for 1,000 changes. | **OBSERVED FACT / CALCULATION:** Supported as the review's estimate. “Small” is qualitative, not a specified tower size. The tower can be disabled, so this describes the reviewed workflow. | Firsthand review/blog: [CNC Kitchen, prime-tower section](https://www.cnckitchen.com/blog/bambu-lab-p3c-review). |
| Loading catch, hand-feeding visual, and promise that the full video explains it. | **OBSERVED FACT:** Manual loading is documented in a firsthand review. Companion.md's “3. YOU LOAD THE FILAMENT BY HAND” explicitly covers it, including the need to push filament toward the tool. | Original review: [Tom's Hardware, “Loading Filament on the Bambu Lab P3C”](https://www.tomshardware.com/3d-printing/bambu-lab-p3c-review); supplied companion.md (local textual evidence, not external verification). |

**INTERPRETATION, internal consistency:** The shared seven-slot/five-tool counts, advance heating, six-to-seven-second timing, and priming estimate agree with companion.md. No angles, temperature values, menu names, or safety instructions appear in the Short. Fahrenheit-first ordering is therefore not applicable. “Like, share and subscribe” is a call to action, not a factual assertion. No additional factual omission warrants expanding this Short beyond the corrections above.

## 4. Calculations rechecked

**CALCULATION:** Using the review's approximate 50 mg per change:

`50 mg/change × 1,000 changes = 50,000 mg`

`50,000 mg ÷ 1,000 mg/g = 50 g`

The arithmetic is correct; the answer remains approximate because the input is approximate. This checks multiplication, not an independent measurement of mass. Source: [CNC Kitchen's priming estimate](https://www.cnckitchen.com/blog/bambu-lab-p3c-review) (firsthand review/blog).

**CALCULATION:** `7 available slots − 5 included tools = 2 unfilled slots` in the standard configuration. Source: [Bambu's standard Combo specification](https://blog.bambulab.com/bambu-lab-p3c-brings-home-its-h3c-technology-at-half-the-price/) (manufacturer documentation).

**INTERPRETATION:** Six seconds and six-to-seven seconds are reported timings, not quantities derived from the slot count. The Short supplies no single-nozzle waste baseline, so a percentage saving or waste ratio cannot be calculated.

## 5. What cannot be verified without a real demonstration

- **UNVERIFIABLE here; INTERPRETATION:** Actual print-to-print timing on the production setup. Record an uninterrupted interval from the last model extrusion with one tool to the first with the next. A clip showing only docking cannot establish that full interval.
- **UNVERIFIABLE here; INTERPRETATION:** Waste savings on the intended example. A matched comparison needs the same model, colors, materials, quality target, and reported settings. Separately weigh priming structures and other discarded filament; a stylized pile or animation cannot measure savings.
- **UNVERIFIABLE here; INTERPRETATION:** The exact tower size, priming mass, and total discarded material for a particular job. The calculation above cannot establish all three.
- **UNVERIFIABLE here; INTERPRETATION:** Whether finished visuals faithfully show the described mechanism and loading action. Only visual directions were supplied, not footage. The proposed hand-feeding shot contains no explicit unsafe instruction; its actual staging cannot be assessed from this text.

These limitations do not make the documented specifications or accurately attributed review findings unverifiable. They distinguish checking sources from independently reproducing performance.
