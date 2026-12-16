"use client";

/* eslint-disable @next/next/no-img-element */

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Check, ClipboardList } from "lucide-react";
import { profile } from "@/data/portfolio";

const RAIL_PROJECT_LINKS: ReadonlyArray<{
  index: string;
  label: string;
  slug: string;
  regionId: string;
  active?: boolean;
}> = [
  {
    index: "01",
    label: "SEPSES",
    slug: "sepses-cskg-validation",
    regionId: "nav-sepses",
    active: true,
  },
  {
    index: "02",
    label: "MultiTenant",
    slug: "multitenant-lab-sandbox",
    regionId: "nav-multitenant",
  },
  {
    index: "03",
    label: "PanenMas",
    slug: "panenmas-sqa-suite",
    regionId: "nav-panenmas",
  },
  {
    index: "04",
    label: "SIAKAD",
    slug: "siakad-rbac-security",
    regionId: "nav-siakad",
  },
  {
    index: "05",
    label: "dysec-backend",
    slug: "dysec-indekskos",
    regionId: "nav-dysec",
  },
];

const HERO_PROOF_STRIP = [
  {
    id: "metric-sepses",
    figure: "286 / 286",
    unit: "TESTS",
    captionLine1: "SEPSES CSKG · 100% SHACL",
    captionLine2: "across 293 docs (97.7M+ triples)",
    href: "/projects/sepses-cskg-validation",
  },
  {
    id: "metric-k6",
    figure: "14,845",
    unit: "REQ/S",
    captionLine1: "MultiTenantLabSandbox · k6 20",
    captionLine2: "VUs · p95 1.87ms · 0.00% err",
    href: "/projects/multitenant-lab-sandbox",
  },
  {
    id: "metric-rto",
    figure: "0.770s",
    unit: "RTO",
    captionLine1: "Forced Crash Recovery vs 300s",
    captionLine2: "SLA · CapDrop ALL",
    href: "/projects/multitenant-lab-sandbox",
  },
  {
    id: "metric-dre",
    figure: "95.45%",
    unit: "DRE",
    captionLine1: "PanenMas IEEE 829/730 · 86%",
    captionLine2: "Coverage (Pre-Release Simulation)",
    href: "/projects/panenmas-sqa-suite",
  },
] as const;

export function CopticHero() {
  const [copiedEmail, setCopiedEmail] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = profile.email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopiedEmail(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked in restricted context.
    }
  };

  return (
    <section
      aria-label="Ardi Engineering Portfolio Hero"
      className="relative w-full border-b border-[#BDB2A0] bg-[#EEE8DF] lg:border-b-0"
    >
      {/* Unified responsive container: stacked flow on <1024px, proportional 1344/756 frame on >=1024px */}
      <div className="coptic-rag-ground relative w-full overflow-x-clip lg:overflow-hidden">
        {/* Desktop-only structural oak spines & blind-tooled framing lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block"
        >
          {/* Left rail recessed archival ground between outer and inner oak spines */}
          <div
            className="absolute bottom-0 top-0 bg-[#EAE4D7]/70"
            style={{
              left: "var(--r-left-edge-oak-spine-w)",
              width:
                "calc(var(--r-inner-oak-spine-x) - var(--r-left-edge-oak-spine-w))",
              boxShadow:
                "inset 8px 0 12px -8px rgba(62,51,40,0.22), inset -8px 0 12px -8px rgba(62,51,40,0.22)",
            }}
          />

          {/* Outer left oak spine plate */}
          <figure
            data-region="left-edge-oak-spine"
            className="absolute m-0"
            style={{
              left: "var(--r-left-edge-oak-spine-x)",
              top: "var(--r-left-edge-oak-spine-y)",
              width: "var(--r-left-edge-oak-spine-w)",
              height: "var(--r-left-edge-oak-spine-h)",
            }}
          >
            <img
              src="/plates/left-edge-oak-spine.png"
              alt=""
              className="h-full w-full object-cover object-left"
            />
          </figure>

          {/* Inner oak spine plate dividing rail from main folio */}
          <figure
            data-region="inner-oak-spine"
            className="absolute z-10 m-0 p-0"
            style={{
              left: "var(--r-inner-oak-spine-x)",
              top: "var(--r-inner-oak-spine-y)",
              width: "var(--r-inner-oak-spine-w)",
              height: "var(--r-inner-oak-spine-h)",
            }}
          >
            <img
              src="/plates/inner-oak-spine.png"
              alt=""
              className="block h-full w-full object-cover"
            />
          </figure>

          {/* Blind-tooled double-rule frames matching comp geometry */}
          <div
            className="absolute border-b border-r border-[#CFC6B8]"
            style={{
              left: "23.36%",
              top: "0%",
              width: "42.56%",
              height: "78.4%",
            }}
          />
          <div
            className="absolute border-b border-r border-[#DCD3C5]"
            style={{
              left: "23.36%",
              top: "0%",
              width: "42.25%",
              height: "77.7%",
            }}
          />

          <div
            className="absolute border-b border-l border-[#CFC6B8]"
            style={{
              left: "66.52%",
              top: "0%",
              width: "33.48%",
              height: "78.4%",
            }}
          />
          <div
            className="absolute border-b border-l border-[#DCD3C5]"
            style={{
              left: "66.84%",
              top: "0%",
              width: "33.16%",
              height: "77.7%",
            }}
          />

          <div
            className="absolute border-t border-[#CFC6B8]"
            style={{
              left: "23.36%",
              top: "79.9%",
              width: "76.64%",
              height: "1px",
            }}
          />

          <div
            className="absolute w-px bg-[#CFC6B8]"
            style={{ left: "43.0%", top: "84.4%", height: "11.5%" }}
          />
          <div
            className="absolute w-px bg-[#CFC6B8]"
            style={{ left: "61.2%", top: "84.4%", height: "11.5%" }}
          />
          <div
            className="absolute w-px bg-[#CFC6B8]"
            style={{ left: "79.5%", top: "84.4%", height: "11.5%" }}
          />

          <div
            className="absolute h-px bg-[#CFC6B8]"
            style={{ left: "4.85%", top: "50.1%", width: "10.95%" }}
          />
        </div>

        {/* Mobile real exposed oak-stitch edge spine plate */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-3 overflow-hidden sm:w-4 lg:hidden"
        >
          <img
            src="/plates/left-edge-oak-spine.png"
            alt=""
            className="block h-full w-full object-cover object-left"
          />
        </div>

        {/* Mobile compact Coptic top bar */}
        <div className="border-b border-[#BDB2A0] bg-[#EAE4D7]/95 pl-3 sm:pl-4 lg:contents">
          <div className="flex flex-col gap-2 px-4 py-2.5 lg:contents">
            <div className="flex items-center justify-between gap-3 lg:contents">
              <div className="flex items-center gap-2 lg:contents">
                <figure
                  data-region="brand-mark"
                  className="coptic-hero-region m-0 h-7 w-7 shrink-0 lg:absolute lg:z-20"
                >
                  <img
                    src="/plates/brand-mark.png"
                    alt="Ardi Engineering Portfolio emblem"
                    className="h-full w-full object-contain"
                  />
                </figure>

                <div
                  data-region="brand-wordmark"
                  className="coptic-hero-region font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#453B2E] lg:absolute lg:z-20 lg:flex lg:items-center lg:justify-center lg:whitespace-nowrap lg:text-[0.88cqw] lg:tracking-[0.06em]"
                >
                  ARDI · PORTFOLIO
                </div>
              </div>

              <span className="rounded-[2px] border border-[#BDB2A0] bg-[#F1ECE2] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#635749] lg:hidden">
                Open for Internship · Jan 2027
              </span>
            </div>

            <nav
              aria-label="Primary portfolio navigation"
              className="flex flex-wrap items-center gap-1 lg:contents"
            >
              {RAIL_PROJECT_LINKS.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  data-region={item.regionId}
                  className={
                    item.active
                      ? "coptic-hero-region coptic-active-rail inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium text-[#342B20] transition-colors hover:bg-[#E4DDD0] lg:absolute lg:z-20 lg:flex lg:items-center lg:gap-[0.55cqw] lg:px-[1.05cqw] lg:py-0 lg:text-[1.02cqw]"
                      : item.regionId === "nav-panenmas"
                        ? "coptic-hero-region inline-flex items-center gap-1.5 rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/85 px-2 py-0.5 text-[11px] text-[#43392C] transition-colors hover:border-[#7A5A3E] hover:text-[#2A2218] lg:absolute lg:z-20 lg:flex lg:items-center lg:gap-[0.55cqw] lg:rounded-none lg:border-0 lg:bg-transparent lg:px-[0.45cqw] lg:py-0 lg:text-[1.02cqw] lg:tracking-[0.02em] lg:hover:bg-[#E5DEC9]/65"
                        : "coptic-hero-region inline-flex items-center gap-1.5 rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/85 px-2 py-0.5 text-[11px] text-[#43392C] transition-colors hover:border-[#7A5A3E] hover:text-[#2A2218] lg:absolute lg:z-20 lg:flex lg:items-center lg:gap-[0.55cqw] lg:rounded-none lg:border-0 lg:bg-transparent lg:px-[0.45cqw] lg:py-0 lg:text-[1.02cqw] lg:hover:bg-[#E5DEC9]/65"
                  }
                >
                  <span className="font-mono text-[10px] text-[#84786A] lg:text-[0.88cqw]">
                    {item.index}
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                </Link>
              ))}

              <a
                href="#workbench"
                data-region="nav-workbench"
                className="coptic-hero-region inline-flex items-center gap-1.5 rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/85 px-2 py-0.5 text-[11px] text-[#43392C] transition-colors hover:border-[#7A5A3E] hover:text-[#2A2218] lg:absolute lg:z-20 lg:flex lg:items-center lg:gap-[0.55cqw] lg:rounded-none lg:border-0 lg:bg-transparent lg:px-[0.45cqw] lg:py-0 lg:text-[1.12cqw] lg:leading-none lg:hover:bg-[#E5DEC9]/65"
              >
                <ClipboardList
                  className="h-3 w-3 shrink-0 text-[#685D4F] lg:h-[1.15cqw] lg:w-[1.15cqw]"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">QA Workbench</span>
              </a>

              <a
                href="#experience"
                data-region="nav-experience"
                className="coptic-hero-region inline-flex items-center gap-1.5 rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/85 px-2 py-0.5 text-[11px] text-[#43392C] transition-colors hover:border-[#7A5A3E] hover:text-[#2A2218] lg:absolute lg:z-20 lg:flex lg:items-center lg:gap-[0.55cqw] lg:rounded-none lg:border-0 lg:bg-transparent lg:px-[0.45cqw] lg:py-0 lg:text-[1.1cqw] lg:leading-none lg:hover:bg-[#E5DEC9]/65"
              >
                <Briefcase
                  className="h-3 w-3 shrink-0 text-[#685D4F] lg:h-[1.12cqw] lg:w-[1.12cqw]"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">Experience</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Desktop-only stitched target slip card anchored bottom of left rail */}
        <aside
          data-region="target-note-card"
          aria-label="Internship availability note"
          className="coptic-hero-region relative hidden overflow-hidden rounded-[2px] shadow-[0_3px_8px_rgba(62,51,40,0.14)] lg:absolute lg:z-20 lg:flex lg:items-center"
        >
          <img
            src="/plates/target-note-card.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 block h-full w-full object-cover"
          />

          <p
            data-region="target-note-text"
            className="relative z-10 m-0 pl-[13%] pr-[6%] font-mono text-[0.73cqw] font-medium uppercase leading-[1.6] tracking-[0.02em] text-[#4B4236]"
          >
            OPEN FOR INTERNSHIP ·
            <br />
            AVAILABLE JAN 2027,
            <br />
            JAKARTA / HYBRID
          </p>
        </aside>

        {/* Main mobile body wrapper (dissolves on lg:) */}
        <div className="flex flex-col gap-3.5 py-3.5 pl-7 pr-4 sm:pl-8 lg:contents">
          {/* Portrait + Walnut Identity Plate */}
          <div className="mx-auto w-full max-w-[300px] lg:contents">
            <figure
              data-region="portrait-cutout"
              className="coptic-hero-region relative m-0 h-[180px] w-full overflow-hidden bg-[#EAE3D5] lg:absolute lg:z-10 lg:h-auto"
              style={{
                boxShadow: "inset 0 1px 3px rgba(62, 51, 40, 0.08)",
              }}
            >
              <img
                src="/plates/portrait-cutout.png"
                alt="Ardi — Software Engineering & Quality Assurance Intern"
                className="h-full w-full object-contain object-bottom lg:object-cover lg:object-top"
              />
            </figure>

            <div
              data-region="walnut-contact-plate"
              className="coptic-hero-region relative mt-1.5 h-[56px] w-full overflow-hidden rounded-[2px] shadow-[0_3px_8px_rgba(42,29,18,0.28)] lg:absolute lg:z-20 lg:mt-0"
            >
              <img
                src="/plates/walnut-contact-plate.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 block h-full w-full object-cover object-left"
              />
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-0.5 px-3 text-center lg:block lg:p-0">
                <p
                  data-region="contact-name"
                  className="m-0 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#D6C8B7] lg:absolute lg:inset-x-0 lg:top-[21.6%] lg:flex lg:h-[24.3%] lg:items-center lg:justify-center lg:text-[0.95cqw] lg:leading-none lg:tracking-[0.07em]"
                >
                  ARDI · UGM CS &apos;24
                </p>
                <div
                  data-region="contact-links"
                  className="flex items-center justify-center gap-1.5 font-sans text-[11px] tracking-normal text-[#D8CAB7] lg:absolute lg:inset-x-0 lg:top-[56.8%] lg:flex lg:h-[24.3%] lg:w-full lg:items-center lg:justify-center lg:gap-1.5 lg:text-[0.82cqw] lg:leading-none lg:tracking-[0em]"
                >
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-full cursor-pointer items-center gap-1 text-[#D8CAB7] underline-offset-4 transition-colors hover:text-[#F5EFE6] hover:underline"
                    aria-label={
                      copiedEmail
                        ? "Email copied to clipboard"
                        : `Copy email address ${profile.email}`
                    }
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="h-3 w-3 lg:h-[0.82cqw] lg:w-[0.82cqw]"
                          aria-hidden="true"
                        />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <span>Copy Email</span>
                    )}
                  </button>
                  <span aria-hidden="true" className="text-[#D8CAB7]/80">
                    ·
                  </span>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-full items-center text-[#D8CAB7] underline-offset-4 transition-colors hover:text-[#F5EFE6] hover:underline"
                  >
                    GitHub
                  </a>
                  <span aria-hidden="true" className="text-[#D8CAB7]/80">
                    ·
                  </span>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-full items-center text-[#D8CAB7] underline-offset-4 transition-colors hover:text-[#F5EFE6] hover:underline"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
              <span role="status" aria-live="polite" className="sr-only">
                {copiedEmail ? `${profile.email} copied to clipboard` : ""}
              </span>
            </div>
          </div>

          {/* Center Hero Statement & Stitched CTAs */}
          <div className="space-y-2.5 lg:contents">
            <h1
              data-region="hero-headline"
              className="coptic-hero-region m-0 [font-family:var(--font-display)] text-[36px] font-normal uppercase leading-[1.0] tracking-[0.015em] text-[#3D3326] sm:text-[48px] lg:absolute lg:z-20 lg:text-[5.208cqw] lg:leading-[1.01]"
            >
              QUALITY
              <br />
              BOUND
              <br />
              IN PROOF
            </h1>

            <div
              data-region="hero-divider"
              aria-hidden="true"
              className="coptic-hero-region flex items-center gap-3 lg:absolute lg:z-20 lg:gap-[0.75cqw]"
            >
              <span className="h-px flex-1 bg-[#CFC5B6]" />
              <svg
                viewBox="0 0 36 12"
                className="h-2.5 w-7 shrink-0 text-[#B4A796] lg:h-[0.95cqw] lg:w-[2.2cqw]"
                fill="none"
              >
                <path
                  d="M2 6h8M26 6h8M14 6l4-3.5L22 6l-4 3.5L14 6Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M9.5 3.5 13 6l-3.5 2.5M26.5 3.5 23 6l3.5 2.5"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              <span className="h-px flex-1 bg-[#CFC5B6]" />
            </div>

            <p
              data-region="hero-summary"
              className="coptic-hero-region m-0 text-[14px] leading-[1.45] text-[#3E3328] lg:absolute lg:z-20 lg:text-[1.16cqw] lg:leading-[1.52] lg:tracking-[-0.005em]"
            >
              Ardi — UGM Computer Science undergraduate validating semantic
              knowledge graphs, Grafana k6 load thresholds, RBAC security, and
              IEEE 829/730 test suites.
            </p>

            <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row lg:contents">
              <a
                href={profile.cvPdfPath}
                download="Abdul_Hamid_IT_QA_CV.pdf"
                data-primary-cv="true"
                data-region="cta-download-cv"
                className="coptic-hero-region coptic-walnut-cta relative inline-flex h-[44px] w-full items-center justify-center overflow-hidden rounded-[4px] border border-[#43301f] shadow-[0_2px_6px_rgba(46,35,24,0.28)] sm:w-[210px] lg:absolute lg:z-20"
              >
                <img
                  src="/plates/cta-download-cv.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 block h-full w-full object-cover object-left"
                />
                <span className="relative z-10 inline-flex h-full w-full items-center justify-center gap-2 pl-[14%] pr-[5%] font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[#F3EDE2] lg:gap-[0.45cqw] lg:text-[0.88cqw] lg:tracking-[0.03em]">
                  <span className="whitespace-nowrap">DOWNLOAD CV PDF</span>
                  <ArrowRight
                    className="h-[1em] w-[1em] shrink-0"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <a
                href="#workbench"
                data-region="cta-workbench"
                className="coptic-hero-region coptic-rag-cta relative inline-flex h-[44px] w-full items-center justify-center overflow-hidden rounded-[4px] sm:w-[235px] lg:absolute lg:z-20"
              >
                <img
                  src="/plates/cta-workbench.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 block h-full w-full object-cover"
                />
                <span className="relative z-10 inline-flex h-full w-full items-center justify-center gap-2 pl-[13%] pr-[4%] font-mono text-[12px] font-medium uppercase tracking-[0.03em] text-[#3E3328] lg:gap-[0.45cqw] lg:text-[0.91cqw] lg:tracking-[0.02em]">
                  <span className="whitespace-nowrap">INSPECT QA WORKBENCH</span>
                  <ArrowRight
                    className="h-[1em] w-[1em] shrink-0 text-[#3E3328]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>

          {/* Bottom 4-Column Verified Proof Strip */}
          <div
            aria-label="Key verified QA metrics"
            className="grid grid-cols-2 gap-3 border-t border-[#CFC6B8] pt-5 lg:contents"
          >
            {HERO_PROOF_STRIP.map((metric) => (
              <Link
                key={metric.id}
                href={metric.href}
                data-region={metric.id}
                className="coptic-hero-region group block rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/80 p-3 transition-colors hover:border-[#7A5A3E] lg:absolute lg:z-20 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
              >
                <div className="flex items-baseline gap-1.5 lg:gap-[0.45cqw]">
                  <span className="[font-family:var(--font-display)] text-xl font-normal leading-none tracking-tight text-[#362C22] tabular-nums transition-colors group-hover:text-[#7A5A3E] sm:text-2xl lg:text-[2.05cqw]">
                    {metric.figure}
                  </span>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#4E4337] lg:text-[0.95cqw]">
                    {metric.unit}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-[1.38] text-[#4B4236] lg:mt-[0.55cqw] lg:text-[0.86cqw] lg:leading-[1.42]">
                  {metric.captionLine1}
                  <br className="hidden lg:inline" /> {metric.captionLine2}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
