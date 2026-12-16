# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router, Static Export `output: 'export'`), TypeScript, Tailwind CSS v4, Animate UI (`animate-ui.com` / shadcn registry) + `motion/react`, Zod build-time validation, Vitest + React Testing Library, and Playwright E2E. Deployed to Vercel.

## Users

- **Primary:** Engineering Hiring Managers, Software Engineering & Quality Assurance Leads, and Tech Recruiters evaluating an internship candidate within 15–45 seconds on desktop or mobile.
- **Secondary:** Technical interviewers and peer engineers inspecting architecture decisions, automated testing discipline, stress-test benchmarks, and code/contract evidence on dedicated case study pages.

## Product Purpose

An English-language personal branding landing page and technical case study portfolio for **Ardi** (`github.com/asistink`), a 5th-semester Computer Science undergraduate at Universitas Gadjah Mada (CS '24), designed to earn interviews for Software Engineering & Quality Assurance Internship roles starting January 2027 (Jakarta / Hybrid). Success means a reviewer immediately grasps his QA & systems engineering rigor, verifies concrete project evidence, and reaches out directly via email (`Contact Me`, with full CV provided upon request), GitHub, or LinkedIn without friction.

## Positioning

A QA-first engineering portfolio that proves reliability discipline through verifiable artifacts—automated test suites (286 passing tests), live semantic validation pipelines, Grafana k6 stress benchmarks, container isolation/RTO logs, IEEE 829/730 SQA documentation, and RBAC security controls—rather than generic frontend demos.

## Operating Context

- Recruiters scan the landing page quickly on laptop or phone, open 1–2 flagship case studies (`/projects/[slug]`), verify GitHub/live URLs, and contact Ardi directly via the `Contact Me` email CTA (full CV is provided directly upon email request).
- Must remain fast, zero-backend (static export), and deploy cleanly on Vercel.
- Repository itself runs automated unit/component tests (Vitest + RTL) and E2E tests (Playwright) as living proof of QA standards.

## Capabilities and Constraints

- **Language:** English across all UI and case study copy.
- **Structure:** Landing page + dedicated Case Study detail pages (`/projects/[slug]`).
- **Locked Project Lineup (5 projects, NawaCakra explicitly excluded):**
  1. **SEPSES Validation & KG Pipeline** (`https://www.sepses.org` — live site public; source repository private, developed locally).
  2. **MultiTenantLabSandbox** (`https://github.com/asistink/MultiTenantLabSandbox` — README to be added by owner).
  3. **PanenMas** (`https://github.com/asistink/PanenMas` — README to be added by owner).
  4. **SIAKAD** (`https://github.com/asistink/SIAKAD`).
  5. **dysec-backend & IndeksKos** (`https://github.com/asistink/dysec-backend`, `https://github.com/asistink/Indekskos`).
- **No custom backend or contact form (Privacy-Safe Contact):** Direct frictionless contact via `Contact Me` (`mailto:hamidardiansyah14@gmail.com`), one-click copy email (`hamidardiansyah14@gmail.com`), GitHub, and LinkedIn. CV PDF is intentionally NOT hosted publicly for privacy and is provided directly via email upon request.
- **Motion & UI Layer:** Comprehensive reactive and animated UI components powered by Animate UI (`animate-ui.com` / `motion/react`) governed by Impeccable motion discipline (`prefers-reduced-motion` compliant, purposeful rather than decorative).

## Brand Commitments

- Authoritative, professional, engineering-grade presence suited for high-reliability software engineering and QA teams ("kesan profesional yang ada, bukan sekadar menarik untuk dilihat").
- No fabricated metrics, no placeholder "Coming Soon" pages, and honest visibility labeling (e.g., clearly marking SEPSES repo as private and PanenMas SQA metrics as pre-release simulation audit).

## Evidence on Hand

- **CV Privacy Policy:** CV PDF is intentionally NOT hosted publicly for privacy and is provided directly via email (`Contact Me` -> `mailto:hamidardiansyah14@gmail.com`).
- **Candidate Portrait:** Real cutout portrait served statically from `public/plates/portrait-cutout.png`.
- **SEPSES Dashboard / Converter (`https://www.sepses.org`, local `KGSC-Rewrite`):** Modular RDF/SHACL validation suite (`BaseValidator`, `shacl_engine.py`, DTO/Factory/Strategy/Facade patterns) across 7 sources (97.7M+ triples), LLM-to-KG pipeline achieving 100% validation conformance across 293 documents with 286 passing tests across 20 test modules, 4-stage pipeline health checks, daily checkpointing, differential sync, and SMTP TLS failure alerting on HTTP 401/403/404/429 for `/api/growth`.
- **MultiTenantLabSandbox (local `PPKD/evidence/` verified logs):**
  - `k6` Normal Load (20 VUs, 500 reqs): `14,845.47 req/s`, `p(95)=1.87 ms`, `0.00%` error, `1000/1000` checks passed.
  - `k6` Stress Load (50 VUs, 2000 reqs): `10,124.32 req/s`, `p(95)=5.68 ms`, `p(99)=47.05 ms`, `0.00%` error, `4000/4000` checks passed under `0.50 vCPU` / `256 MiB` cgroup v2 quota (peak `26.64 MiB`).
  - Security hardening & isolation: Cross-tenant TCP/DNS/HTTP blocked (`10.88.10.0/24` vs `10.88.20.0/24`), `CapDrop: [ALL]`, `ReadOnlyRootfs: true`, `no-new-privileges: true`, non-root UIDs.
  - Incident recovery RTO: Forced crash (`docker rm -f skj-jarkom-web`) recovered in `0.770s` actual RTO (`1.281s` total outage) vs `<= 300s` SLA with Tenant B intact.
- **PanenMas (`github.com/asistink/PanenMas`, local `panenmas/docs/`):** Containerized Node.js/Nginx app with Jest backend tests (`FarmLogService.test.js`, `PredictionService.test.js`) and full IEEE 829 Test Plan, IEEE 730 SQAP, Integration API Test, UAT Script Report, and Pre-Release SQA Metrics Simulation Audit (`86%` coverage, `95.45%` DRE, `2.58 bugs/KLOC`, `~2.5h` MTTR, `415/420` passing scenarios).
- **SIAKAD (`github.com/asistink/SIAKAD`):** Next.js, TypeScript, Prisma, PostgreSQL with 5-role RBAC (Admin, Kaprodi, Mutu, Lecturer, Student), stateless JWT auth with instant revocation, Bcrypt hashing, CPL/CPMK evaluation, bulk Excel import, and PDF reporting.
- **dysec-backend & IndeksKos (`github.com/asistink/dysec-backend`, `github.com/asistink/Indekskos`):** Contract-first `OpenAPI.yaml` REST API in Go 1.24 + PostgreSQL paired with Flutter mobile client.
- **Organization Experience:** Mobile Application Developer at OmahTI UGM (Dec 2024 – Present): Face Recognition Attendance System (ML), Crypto Tracker, Home Inspection Mobile App.
- **Absences not to fabricate:** No public repo link for SEPSES; no fabricated testimonials or third-party awards.

## Product Principles

1. **Proof Over Claims:** Every competency asserted in the hero or skills section maps directly to verifiable test suites, logs, contracts, or architectural artifacts.
2. **30-Second Executive Scan, Deep Technical Drill-Down:** Landing page answers "who, what role, why credible, how to contact / request CV" immediately; `/projects/[slug]` provides deep QA & architectural evidence.
3. **Engineering Authority Over Decoration:** Motion and interactive components explain real QA mechanisms (pipelines, load thresholds, RBAC boundaries, SQA metrics) rather than acting as visual gimmicks.
4. **Honest Scope & Labeling:** Private repos and simulated SQA benchmarks are explicitly labeled so technical interviewers trust every number on screen.

## Accessibility & Inclusion

WCAG 2.2 AA contrast, full keyboard navigation (including modal/command palette Escape and focus management), semantic HTML landmarks, and intentional `prefers-reduced-motion` handling across all Animate UI / Motion interactions.
