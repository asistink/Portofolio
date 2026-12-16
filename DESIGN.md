---
name: "Abdul Hamid — IT QA Dossier (Coptic Exposed Binding)"
description: "Unbleached archival rag paper, exposed oak chain-stitch spines, walnut clasps, and blind-tooled hairlines built for transparent QA verification."
world: "craft-making-coptic-exposed-binding"
colors:
  walnut-clasp: "#7a5a3e"
  walnut-deep: "#4b392b"
  oak-spine: "#b8936a"
  oak-tint: "#dcc9ac"
  verdict-pass: "#1f6e58"
  verdict-sim: "#9a5b13"
  rag-paper: "#f1ece2"
  folio-sheet: "#efeae0"
  rag-mat: "#eae3d5"
  rag-linen: "#e7e1d6"
  ink-primary: "#3e3328"
  ink-muted: "#635749"
  hairline: "#bdb2a0"
  hairline-soft: "#cfc6b8"
typography:
  display:
    fontFamily: "\"IM Fell French Canon\", Georgia, \"Times New Roman\", serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.01
    letterSpacing: "0.015em"
  headline:
    fontFamily: "\"IM Fell French Canon\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "\"IM Fell French Canon\", Georgia, \"Times New Roman\", serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "\"Source Serif 4\", Georgia, Cambria, serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "\"JetBrains Mono\", ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
    fontFeature: "\"tnum\""
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
components:
  button-walnut:
    backgroundColor: "{colors.walnut-deep}"
    textColor: "{colors.rag-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 16px"
    height: "40px"
  button-walnut-hover:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.rag-paper}"
  button-paper:
    backgroundColor: "{colors.rag-paper}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 16px"
    height: "40px"
  button-paper-hover:
    backgroundColor: "{colors.rag-linen}"
    textColor: "{colors.ink-primary}"
  button-oak:
    backgroundColor: "{colors.oak-tint}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "0 16px"
    height: "40px"
  tab-folio-active:
    backgroundColor: "{colors.walnut-deep}"
    textColor: "{colors.rag-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "8px 12px"
  card-folio:
    backgroundColor: "{colors.folio-sheet}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "20px"
  badge-verified:
    backgroundColor: "{colors.rag-paper}"
    textColor: "{colors.verdict-pass}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  badge-simulation:
    backgroundColor: "{colors.rag-paper}"
    textColor: "{colors.verdict-sim}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  input-palette:
    backgroundColor: "{colors.rag-linen}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  nav-rail-active:
    backgroundColor: "{colors.rag-mat}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 14px"
---

# Design System: Abdul Hamid — IT QA Dossier (Coptic Exposed Binding)

## Overview

**Creative North Star: "The Flat-Open Coptic Proof Ledger"**

Coptic Exposed Binding refuses opaque glossy shells and dark-neon developer templates in favor of structural honesty: every stitch, oak spine board, hairline register rule, and verification ledger lies flat open in daylight. Unbleached archival rag paper carries crisp espresso editorial ink, while warm exposed oak and burnished walnut hardware organize navigation, actions, and identity plates without obscuring the underlying engineering proof.

Density is calibrated for rapid executive scanning followed by deep technical inspection. Above the fold on desktop, a proportional 16:9 folio canvas locks navigation, candidate portrait, primary CTAs, and four verified QA proof metrics into a single unclipped spread; below the fold and across `/projects/[slug]` dossiers, flat paper sheets divided by blind-tooled hairlines hold interactive QA workbenches, benchmark tables, and RBAC matrices. Motion follows the physical resistance of sewn linen signatures opening flat—damped tactile springs and exponential ease-out curves via Animate UI (`motion/react`), collapsing instantaneously under `prefers-reduced-motion`.

**Key Characteristics:**
- Daylight archival rag paper canvas tiled seamlessly from a real photographic grain plate, paired with deep espresso ink for WCAG 2.2 AA legibility.
- Exposed oak board spines and stitched walnut hardware acting as structural landmarks rather than decorative gradients.
- Blind-tooled single and double hairlines separating proof strips, skill columns, and ledger tables instead of floating drop-shadow cards.
- Strictly scoped verification accents: archival forest green reserved for verified production or local lab PASS states, and burnished ochre amber reserved for pre-release simulations, HTTP failure probes, and revoked sessions.
- Self-hosted editorial typography pairing antique display serifs (`IM Fell French Canon`), scholarly body serifs (`Source Serif 4`), and tabular monospace telemetry (`JetBrains Mono`) with zero external font host calls.
- Damped tactile spring motion (`stiffness: 420–460`, `damping: 32–36`) governed globally by `<MotionConfig reducedMotion="user">`.

## Colors

A warm archival daylight palette anchored in unbleached rag paper and espresso ink, punctuated by structural timber browns and two strictly semantic QA verdict tones.

### Primary
- **Walnut Clasp** (`#7a5a3e`): Primary interactive accent used for keyboard focus outlines (`2px solid`), text selection highlights, hover border shifts on folio cards and buttons, active links, and subtle icon accents.
- **Deep Walnut** (`#4b392b`): High-contrast dark timber surface for primary stitched CTAs, active folio tab latches, HTTP method pills, selected command-palette rows, and dark nameplate hardware paired with light rag-paper ink (`#f1ece2`).

### Secondary
- **Exposed Oak Spine** (`#b8936a`): Structural binding timber reserved for the vertical Coptic spine boards on desktop, the horizontal chain-stitch top rule on mobile and case-study headers, and private-repository honesty disclosures.
- **Light Oak Tint** (`#dcc9ac`): Warm parchment-oak accent used for oak button variants, project index chips (`01`–`05`), active filter tab latches, and dashed stitch seams over deep walnut buttons.

### Tertiary
- **Archival Verdict Pass** (`#1f6e58`): Strictly semantic green reserved exclusively for verified production/local-lab PASS badges, passing regression metrics, healthy `200 OK` probe states, and verified proof links.
- **Simulation Ochre** (`#9a5b13`): Strictly semantic amber reserved exclusively for pre-release simulation disclosures (`PanenMas` SQA audit), triggered SMTP TLS HTTP alerts (`401/403/404/429`), and revoked JWT (`401 REVOKED`) states.

### Neutral
- **Archival Rag Paper** (`#f1ece2`): Root document background, inset metric tiles, paper-variant buttons, and inverted text over deep walnut surfaces.
- **Folio Sheet** (`#efeae0`): Primary resting surface for multi-section containers (Interactive QA Workbench, Case Study cards, Skill Matrix, Case Study title sheets).
- **Warm Rag Mat** (`#eae3d5`): Recessed paper mat behind the background-removed candidate portrait cutout, left navigation rail, and footer ledger ground.
- **Warm Linen** (`#e7e1d6`): Secondary recessed surface for tab tracks, workbench headers, table header rows, tag chips, hover fills, and custom scrollbar tracks.
- **Espresso Ink** (`#3e3328`): Primary editorial ink for display headlines, body copy, code identifiers, and high-emphasis borders.
- **Muted Umber Ink** (`#635749`): Secondary ink for supporting descriptions, metric sublabels, inactive tabs, table metadata, and footer notices.
- **Primary Blind Hairline** (`#bdb2a0`): Structural `1px` outer borders for folio sheets, buttons, tab tracks, inputs, and section headers.
- **Soft Inner Hairline** (`#cfc6b8`): Subtle `1px` internal rules for double-bordered hero frames, metric grid dividers, table row separators, and horizontal folio dividers.

### Named Rules
**The Honest Verdict Rule.** Archival Verdict Pass (`#1f6e58`) and Simulation Ochre (`#9a5b13`) are never decorative. Pass green marks only verified production or local lab evidence; Simulation ochre marks only pre-release simulations, alert triggers, or revoked security states so a hiring manager can distinguish proven vs. simulated metrics at a glance.

**The Paper-First Daylight Rule.** At least 80% of every viewport remains unbleached rag paper and warm linen neutrals (`#f1ece2`, `#efeae0`, `#e7e1d6`). Deep walnut (`#4b392b`) and espresso ink (`#3e3328`) occupy structural controls, typography, and contact hardware only—never full-bleed dark sections.

## Typography

**Display Font:** `IM Fell French Canon` (with `Georgia, "Times New Roman", serif` fallback), self-hosted at `/fonts/im-fell-french-canon-400-latin.woff2` (`font-weight: 400`).
**Body Font:** `Source Serif 4` (with `Georgia, Cambria, serif` fallback), self-hosted variable WOFF2 (`200–900`) at `/fonts/source-serif-4-latin.woff2` and `/fonts/source-serif-4-latin-ext.woff2`.
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, SFMono-Regular, Menlo, monospace` fallback), self-hosted variable WOFF2 (`100–800`) at `/fonts/jetbrains-mono-latin.woff2` and `/fonts/jetbrains-mono-latin-ext.woff2`.

**Character:** Scholarly letterpress authority meets laboratory precision. `IM Fell French Canon` brings chiseled, ink-pressed gravitas to headlines and hero numerals, `Source Serif 4` sustains effortless editorial prose, and `JetBrains Mono` enforces strict tabular alignment across benchmarks, endpoints, and verification controls.

### Hierarchy
- **Display** (`400`, `36px` mobile / `48px` `sm` / `5.208cqw` desktop hero, line-height `1.0–1.01`, tracking `+0.015em`, uppercase): Hero monumental statement (`QUALITY BOUND IN PROOF`) and hero proof figures (`20px–24px` mobile, `2.05cqw` desktop, tabular numerals).
- **Headline** (`400`, `24px` mobile / `30px` `sm+`, line-height `1.15`, tight tracking `-0.015em`): Primary section headings (`Interactive QA Workbench`, `Engineering & QA Dossiers`, `QA & Systems Skill Matrix`, footer name).
- **Title** (`400`, `20px` mobile / `24px` `sm+`, line-height `1.3`): Case study card titles, skill column headers, and case study detail subheadings.
- **Body** (`400`, `14px` standard / `1.24cqw` hero summary, line-height `1.45–1.6`, max measure `65ch` / `max-w-2xl`): Case study narratives, verification explanations, RBAC policy descriptions, and recruiter summaries.
- **Label** (`500–600`, `10px–12px`, line-height `1.4`, tracking `+0.06em–+0.12em`, uppercase for controls/badges, `font-variant-numeric: tabular-nums`): Stitched buttons, tab controls, stage badges, metric captions, endpoint paths, and ledger table headers.

### Named Rules
**The Tabular Telemetry Rule.** Every numerical proof—test counts (`286 / 286`), throughput (`14,845 req/s`), latencies (`p95 1.87 ms`), RTO (`0.770s`), and DRE percentages (`95.45%`)—must carry `font-variant-numeric: tabular-nums` so interactive tab switches and metric updates never jitter horizontally.

**The Zero External Font Host Rule.** All three typefaces load exclusively from local `/fonts/*.woff2` declarations with `font-display: swap` so the static export remains self-contained, fast, and immune to third-party CDN latency or tracking.

## Layout

The system pairs a measured first-viewport architectural spread with a disciplined below-the-fold editorial folio column.

- **First-Viewport Desktop Spread (`>= 1024px`):** A proportional `1344 / 756` (`16:9`) container-query canvas (`container-type: inline-size`) divided into three architectural zones by two full-height vertical oak spine plates (`0%–2.98%` outer edge spine, `18.23%–23.36%` inner dividing spine). The left rail (`2.98%–18.23%`) anchors the rosette brand mark, `01`–`05` case study navigation, section links, and stitched target note slip. The main folio (`23.36%–100%`) splits into the center display/CTA column (`23.36%–65.92%`), right portrait & walnut nameplate column (`66.52%–100%`), and a 4-column blind-tooled verified proof strip anchored along the bottom (`84.66%–95.24%`). All 28 comp regions bind to `--r-*` percentage custom properties measured from `.impeccable/mocks/coptic-comp-2.png`.
- **Below-the-Fold & Case Study Folios:** Landing sections sit in a centered `max-w-6xl` (`1152px`) container with horizontal padding (`16px` mobile, `24px` `sm`, `32px` `lg`) and generous vertical rhythm (`64px` mobile / `80px` desktop between major folios, separated by `1px` `#cfc6b8` blind-tooled dividers). Dedicated `/projects/[slug]` case study pages narrow to `max-w-5xl` (`1024px`) with `40px` vertical section spacing for optimal long-form reading.
- **Responsive Breakpoints:**
  - **Mobile (`< 640px`):** Proportional hero dissolves into a clean stacked vertical flow crowned by an `8px` horizontal oak chain-stitch strip (`repeating-linear-gradient`), wrapped nav pills, centered `300px` max-width portrait + walnut nameplate, full-width `44px` stacked CTAs, and a 2×2 metric grid. Below-the-fold grids collapse to single-column cards (`2`-column metric tiles).
  - **Small Tablet (`sm: 640px`):** CTAs align horizontally (`210px` / `235px` widths), display headline scales to `48px`, and metric sub-grids expand to 3–4 columns.
  - **Medium Tablet (`md: 768px`):** The 3-column blind-tooled QA Skill Matrix activates horizontal column dividers (`divide-x`).
  - **Desktop (`lg: 1024px`, reference `1344×756`):** Proportional `1344/756` Coptic hero canvas, vertical oak spines, blind-tooled double rules, 2-column case study grid (with lead `01 SEPSES` card spanning 2 columns), and 12-column workbench & footer layouts activate.

## Elevation & Depth

Surfaces are flat by default, relying on archival tonal stepping (`#f1ece2` → `#efeae0` → `#eae3d5` → `#e7e1d6`) and `1px` blind-tooled hairlines (`#bdb2a0`, `#cfc6b8`) rather than floating elevation stacks. Physical depth appears only where real bound materials meet: recessed spine troughs, stitched paper slips, walnut hardware plates, and the modal command palette.

### Shadow Vocabulary
- **Spine Trough Recess** (`inset 8px 0 12px -8px rgba(62, 51, 40, 0.22), inset -8px 0 12px -8px rgba(62, 51, 40, 0.22)`): Subtle gutter shadow framing the recessed left navigation rail between the outer and inner oak spines.
- **Portrait Mat Inset** (`inset 0 1px 3px rgba(62, 51, 40, 0.08)`): Gentle bevel seating the background-removed portrait cutout onto its warm rag mat.
- **Active Rail Double-Rule** (`inset 0 0 0 3px #ece6da, inset 0 0 0 4px #cbc1b3`): Blind-tooled inner frame marking the active case study link in the desktop spine rail.
- **Stitched Slip Rest** (`0 3px 8px rgba(62, 51, 40, 0.14), 0 1px 2px rgba(62, 51, 40, 0.08)`): Grounded paper elevation for the stitched target-role slip card anchored at the base of the rail.
- **Rag CTA Rest / Hover** (`0 2px 6px rgba(62, 51, 40, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.55)` → `0 4px 10px rgba(62, 51, 40, 0.16)`): Subtle tactile lift on hover for stitched rag-paper CTAs.
- **Walnut Plate Rest / Hover** (`0 3px 8px rgba(42, 29, 18, 0.28), 0 1px 2px rgba(42, 29, 18, 0.18)` → `0 5px 12px rgba(42, 29, 18, 0.32)`): Dense timber shadow beneath walnut CTA and identity contact plates.
- **Modal Overlay Dialog** (`0 24px 48px rgba(62, 51, 40, 0.28)` with `rgba(62, 51, 40, 0.55)` backdrop + `backdrop-filter: blur(2px)`): Reserved strictly for the `Cmd/Ctrl + K` Quick Folio Navigator modal.

### Material Plates & Provenance

Seven production raster plates deliver the physical materiality of the Coptic world, all derived from the approved comp (`.impeccable/mocks/coptic-comp-2.png`, SHA-256 `ec0213be…`) or verified candidate photography and mirrored from `assets/plates/` into `public/plates/`:

| Plate ID | Runtime Path | Source / Provenance Path | Native Size | Architectural Role |
| :--- | :--- | :--- | :--- | :--- |
| `rag-paper-texture` | `/plates/rag-paper-texture.png` | `assets/plates/rag-paper-texture.png` (crop: `.impeccable/build/crops/rag-paper-texture.png`) | `270×280` | Seamless repeating unbleached rag paper grain tiled across `body` (`270×280px`) and hero (`20.089cqw × 20.833cqw`). |
| `left-edge-oak-spine` | `/plates/left-edge-oak-spine.png` | `assets/plates/left-edge-oak-spine.png` (prompt: `.impeccable/build/prompts/left-edge-oak-spine.txt`) | `120×2268` | Far-left vertical exposed oak spine edge with white-linen chain-stitch binding (`0%–2.98%`). |
| `inner-oak-spine` | `/plates/inner-oak-spine.png` | `assets/plates/inner-oak-spine.png` (prompt: `.impeccable/build/prompts/inner-oak-spine.txt`) | `207×2268` | Full-height vertical oak spine board dividing left rail from main folio (`18.23%–23.36%`). |
| `portrait-cutout` | `/plates/portrait-cutout.png` | `assets/plates/portrait-cutout.png` (photo: `.impeccable/reference/abdul-hamid-portrait-raw.png`) | `818×930` | Real background-removed portrait of Abdul Hamid seated cleanly on warm rag mat (`#eae3d5`). |
| `walnut-contact-plate` | `/plates/walnut-contact-plate.png` | `assets/plates/walnut-contact-plate.png` (prompt: `.impeccable/build/prompts/walnut-contact-plate.txt`) | `1344×244` | Dark walnut woodgrain nameplate anchoring identity and one-click contact links beneath portrait. |
| `brand-mark` | `/plates/brand-mark.png` | `assets/plates/brand-mark.png` (prompt: `.impeccable/build/prompts/brand-mark.txt`) | `200×192` | Eight-point geometric rosette emblem crowning the left rail and case study headers. |
| `cta-download-cv` | `/plates/cta-download-cv.png` | `assets/plates/cta-download-cv.png` (prompt: `.impeccable/build/prompts/cta-download-cv.txt`) | `744×184` | Stitched walnut plate backing the primary `DOWNLOAD CV PDF` hero call to action. |

### Named Rules
**The Flat-By-Default Rule.** Folio cards, workbench panels, metric cells, and skill columns sit completely flat at rest (`box-shadow: none`) separated strictly by `1px` hairlines (`#bdb2a0`, `#cfc6b8`). Depth shadows appear only on physical binding hardware (spines, slips, walnut plates) and modal overlays.

## Shapes

Form language mirrors cut paper sheets and hand-bound book plates: crisp orthogonal corners, double blind-tooled borders, and subtle stitched left seams.

- **Folio Sheets & Containers (`0px` sharp square corners):** All case study cards, interactive workbench panels, metric cells, skill columns, and ledger tables use crisp right angles (`rounded-none`) to read as stacked archival paper leaves.
- **Interactive Controls, Badges & Tabs (`2px` micro-chamfer):** `StitchedButton`, `CopyButton`, `HighlightTabs`, verification pills, HTTP method chips, and mobile nav chips soften corners by exactly `2px` (`rounded-[2px]`)—tactile enough to read as clickable hardware without ever becoming bubbly SaaS pills.
- **Hero Stitched CTA Plates (`4px` wood/card chamfer):** Primary hero walnut and rag-paper CTA plates use `4px` corner radius (`rounded-[4px]`) paired with a left-edge vertical stitch seam (raster cord on walnut plate; crisp 3-knot SVG linen cord on the rag-paper CTA).
- **Toggle Switch & Scrollbar Thumb (`9999px` full pill):** Reserved exclusively for the SIAKAD Instant JWT Revocation ARIA switch (`h-6 w-11`) and custom warm-oak scrollbar thumb.
- **Blind-Tooled Ornamental Divider:** Below the hero display headline, a `1px` `#cfc5b6` hairline breaks around a minimal center geometric diamond-and-chevron bookbinding fleuron (`36×12` SVG).

## Components

Every interactive control balances tactile letterpress craftsmanship with WCAG 2.2 AA keyboard accessibility (`2px solid #7a5a3e` focus ring with `2px` offset) and damped Animate UI motion.

### Buttons
Tactile, crisp-edged, uppercase monospace controls anchored by a vertical dashed left-edge stitch seam (`border-l border-dashed`).
- **Shape:** Micro-chamfered rectangular plates (`2px` radius for `StitchedButton` & `CopyButton`; `4px` radius for hero CTA plates).
- **Primary (`walnut`):** Deep walnut fill (`#4b392b` canonical; built components use `#4e3b2b`) with archival rag paper ink (`#f1ece2`), `1px` `#3e3328` border, `#dcc9ac/60` left dashed stitch seam, sizes `sm` (`h-8 px-3`), `md` (`h-10 px-4`), `lg` (`h-12 px-5`).
- **Secondary (`paper`):** Rag paper fill (`#f1ece2`) with espresso ink (`#3e3328`), `1px` `#bdb2a0` border, `#7a5a3e/55` left stitch seam; hover shifts to `#e7e1d6` fill and `#7a5a3e` border.
- **Tertiary (`oak` & `ghost`):** Oak variant uses `#dcc9ac` fill with `#b8936a` border; ghost uses transparent fill shifting to `#e7e1d6/80` on hover.
- **Hover / Tap Motion:** `StitchedButton` applies damped tactile spring (`TACTILE_SPRING`: `stiffness: 420, damping: 32, mass: 0.85`) with `whileHover: { y: -1 }` and `whileTap: { scale: 0.985, y: 1 }`; hero CSS CTAs use `180ms cubic-bezier(0.16, 1, 0.3, 1)` lift.
- **CopyButton:** Paper/walnut/subtle button swapping `Copy` → `Check` icon via `AnimatePresence` + `TACTILE_SPRING`, shifting border/text to `#1f6e58` on paper or `#dcc9ac` on walnut for 2000ms with an `aria-live="polite"` status announcement.

### Tabs & Filter Controls
Spring-latched tablists (`HighlightTabs`) supporting full roving keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Folio Variant (`variant="folio"`):** Warm linen track (`#e7e1d6`, `1px` `#bdb2a0` border, `2px` radius, `4px` padding) with an animated `layoutId` deep walnut latch (`LATCH_SPRING`: `stiffness: 460, damping: 36, mass: 0.8`) and light rag paper active ink.
- **Filter Variant (`variant="filter"`):** Bottom-ruled track (`border-b border-[#cfc6b8]`) with `#dcc9ac` light oak latch (`1px` `#b8936a` border) and tabular count badges (`bg-[#4e3b2b] text-[#f1ece2]` when active).
- **Walnut Variant (`variant="walnut"`):** Dark espresso track (`#3e3328`) with `#7a5a3e` walnut clasp latch for dark-plate contexts.

### Cards / Containers
Flat-bound paper sheets without rounded corners or drop shadows.
- **Corner Style:** Sharp orthogonal edges (`0px` radius).
- **Background:** Folio sheet (`#efeae0`) for primary containers (QA Workbench, Case Study cards, Skill Matrix); inner inset blocks step brighter to rag paper (`#f1ece2`) or recessed to warm linen (`#e7e1d6`).
- **Border:** `1px solid #bdb2a0` outer border, transitioning to `#7a5a3e` on hover for interactive dossier cards; internal rules use `1px solid #cfc6b8`.
- **Internal Padding:** `16px–20px` (`p-4` / `p-5`) for cards and inspectors; `24px–32px` (`p-6` / `sm:p-8`) for case study title sheets.

### Badges & Verification Labels
Crisp `2px`-radius uppercase monospace tags enforcing honest scope labeling.
- **Verified Production / Verified Local Lab:** `10%–12%` `#1f6e58` tinted ground, `#1f6e58/45` border, `#1f6e58` ink, paired with a `12px` shield-check icon.
- **Pre-Release Simulation / HTTP Alert / Revoked JWT:** `12%–14%` `#9a5b13` tinted ground, `#9a5b13/60` border, `#9a5b13` ink, paired with an alert icon.
- **Private Repo Honesty Pill & Tech Stack Chips:** Warm linen fill (`#e7e1d6`), `#b8936a` border (private repo disclosure with lock icon) or `#cfc6b8` border (tech stack tags), `#4e3b2b` ink.

### Inputs / Fields
Used in the Quick Folio Navigator (`CommandPalette`, `Cmd/Ctrl + K`) and RBAC revocation switch.
- **Search Combobox:** Full-width transparent monospace input (`12px–14px`, `#3e3328` ink, `#635749` placeholder) seated inside a `#e7e1d6` header bar separated by `1px solid #bdb2a0`, with `role="combobox"`, `aria-activedescendant`, Escape dismissal, and focus restoration.
- **ARIA Switch (`role="switch"`):** `44×24px` pill track transitioning between `#cfc6b8` (active JWT) and `#9a5b13` (revoked JWT) with a `16px` `#f1ece2` thumb.

### Navigation
- **Desktop Hero Spine Rail:** Fixed-proportion left rail (`2.98%–18.23%`) carrying the rosette mark, `AH · QA DOSSIER` tracked mono wordmark, `01`–`05` indexed case study links (active item framed by double-bordered `.coptic-active-rail`), `QA Workbench` and `Experience` anchor links, and the bottom stitched target-role slip card.
- **Mobile & Case Study Top Bar:** `8px` horizontal oak chain-stitch bar over `#eae4d7/95` rag mat with compact `2px`-radius navigation chips or a `Return to QA Dossier` link and `Download CV PDF` walnut button.
- **Footer Ledger:** Three-column blind-tooled ledger (`#eae4d7/85` over `2px` `#bdb2a0` top rule) with direct recruiter actions (CV PDF, Copy Email, `Cmd/Ctrl + K` trigger), indexed case study links, external profile links, and a truthful static-build verification notice.

### Signature Components: Animate UI Motion Grammar & Reduced Motion
All motion primitives live in `src/components/animate-ui/` and derive from `motion-tokens.ts`:
- **`COPTIC_EASE` (`[0.16, 1, 0.3, 1]`):** Exponential ease-out mirroring a sewn Coptic signature opening flat. Used in `FLAT_OPEN_TRANSITION` (`0.32s`), `SlidingMetric` (`0.22s`), `CommandPalette` (`0.16s` backdrop / `0.20s` dialog), and hero CSS button transitions (`180ms`).
- **`TACTILE_SPRING` (`stiffness: 420, damping: 32, mass: 0.85`):** Damped press/release spring for `StitchedButton` and `CopyButton`.
- **`LATCH_SPRING` (`stiffness: 460, damping: 36, mass: 0.8`):** Tight sliding clasp spring for `HighlightTabs` shared `layoutId` indicators.
- **`FlatReveal`:** Always-visible folio surface by default (`initial={false}`, never trapped at `opacity: 0` if JS lags or reduced motion is active); when passed a boolean `isOpen`, expands/collapses cleanly via `AnimatePresence` + `FLAT_OPEN_TRANSITION`.
- **Reduced-Motion Contract:** Root `<MotionConfig reducedMotion="user">` wraps the entire app (`MotionRoot.tsx`), every motion component checks `useReducedMotion()` and swaps to `REDUCED_TRANSITION` (`duration: 0.01`) without translational travel, and `globals.css` disables smooth scrolling and CSS button transforms inside `@media (prefers-reduced-motion: reduce)`.

## Do's and Don'ts

### Do:
- **Do** keep rag paper and warm linen neutrals (`#f1ece2`, `#efeae0`, `#e7e1d6`) as the dominant ground on every screen, reserving deep walnut (`#4b392b`) for tactile hardware, CTAs, and active tab latches.
- **Do** separate folio sections, proof strips, skill columns, and ledger tables with `1px` blind-tooled hairlines (`#bdb2a0`, `#cfc6b8`) and sharp `0px` container corners.
- **Do** reserve Archival Verdict Pass (`#1f6e58`) strictly for verified production/local-lab PASS evidence and Simulation Ochre (`#9a5b13`) strictly for pre-release simulations, alert probes, or revoked security states.
- **Do** apply `tabular-nums` (`font-variant-numeric: tabular-nums`) to every numerical benchmark, test count, latency, RTO figure, and index badge.
- **Do** use the shared `motion-tokens.ts` primitives (`TACTILE_SPRING`, `LATCH_SPRING`, `COPTIC_EASE`, `REDUCED_TRANSITION`) and honor `useReducedMotion()` on every interactive transition.
- **Do** keep all typography self-hosted under `/fonts/*.woff2` and preserve provenance paths when adding or updating raster plates in `public/plates/`.

### Don't:
- **Don't** introduce dark-neon SaaS cards, glassmorphic gradients, glow effects, or rounded-xl floating card shadows (`>= 8px` radius) that break the flat-bound archival rag paper world.
- **Don't** use Archival Verdict Pass (`#1f6e58`) on simulated metrics (such as `PanenMas` pre-release SQA numbers) or hide private repository constraints.
- **Don't** trap content behind `opacity: 0` scroll-reveal gates; always keep folio content readable without waiting for scroll intersection.
- **Don't** load Google Fonts or external icon/font CDNs at runtime, or replace the editorial serif + monospace pairing with generic sans-serif UI stacks.
- **Don't** omit keyboard focus outlines (`2px solid #7a5a3e`, `2px` offset) or `prefers-reduced-motion` fallbacks on custom buttons, tabs, or dialogs.
