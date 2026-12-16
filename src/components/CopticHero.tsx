"use client";

/* eslint-disable @next/next/no-img-element */

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Check, ClipboardCheck } from "lucide-react";
import { profile } from "@/data/portfolio";

const CONTACT_MAILTO =
  "mailto:hamidardiansyah14@gmail.com?subject=Internship%20Opportunity%20%E2%80%94%20Ardi";

const MOBILE_PROJECT_LINKS: ReadonlyArray<{
  index: string;
  label: string;
  slug: string;
  active?: boolean;
}> = [
  { index: "01", label: "SEPSES", slug: "sepses-cskg-validation", active: true },
  { index: "02", label: "MultiTenant", slug: "multitenant-lab-sandbox" },
  { index: "03", label: "PanenMas", slug: "panenmas-sqa-suite" },
  { index: "04", label: "SIAKAD", slug: "siakad-rbac-security" },
  { index: "05", label: "dysec-backend", slug: "dysec-indekskos" },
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
      id="hero-folio"
      aria-label="Ardi Engineering Portfolio Hero"
      className="coptic-rag-ground relative w-full border-b border-[#BDB2A0]"
    >
      {/* Mobile-only real exposed oak-stitch left edge spine */}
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

      {/* Mobile-only compact Coptic top bar (<1024px; desktop uses persistent CopticSidebar) */}
      <div className="border-b border-[#BDB2A0] bg-[#EAE4D7]/95 pl-3 sm:pl-4 lg:hidden">
        <div className="flex flex-col gap-2 px-4 py-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <figure className="m-0 h-7 w-7 shrink-0">
                <img
                  src="/plates/brand-mark.png"
                  alt="Ardi Engineering Portfolio emblem"
                  className="h-full w-full object-contain"
                />
              </figure>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#453B2E]">
                ARDI · PORTFOLIO
              </span>
            </div>

            <span className="rounded-[2px] border border-[#BDB2A0] bg-[#F1ECE2] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#635749]">
              Open for Internship · Jan 2027
            </span>
          </div>

          <nav
            aria-label="Mobile portfolio navigation"
            className="flex flex-wrap items-center gap-1"
          >
            {MOBILE_PROJECT_LINKS.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className={
                  item.active
                    ? "coptic-active-rail inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium text-[#342B20] transition-colors hover:bg-[#E4DDD0]"
                    : "inline-flex items-center gap-1.5 rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/85 px-2 py-0.5 text-[11px] text-[#43392C] transition-colors hover:border-[#7A5A3E] hover:text-[#2A2218]"
                }
              >
                <span className="font-mono text-[10px] text-[#84786A]">
                  {item.index}
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </Link>
            ))}

            <a
              href="#workbench"
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/85 px-2 py-0.5 text-[11px] text-[#43392C] transition-colors hover:border-[#7A5A3E] hover:text-[#2A2218]"
            >
              <ClipboardCheck
                className="h-3 w-3 shrink-0 text-[#685D4F]"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">QA Workbench</span>
            </a>

            <a
              href="#experience"
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/85 px-2 py-0.5 text-[11px] text-[#43392C] transition-colors hover:border-[#7A5A3E] hover:text-[#2A2218]"
            >
              <Briefcase
                className="h-3 w-3 shrink-0 text-[#685D4F]"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">Experience</span>
            </a>
          </nav>
        </div>
      </div>

      {/* Right-side hero folio sheet (shared single-DOM responsive layout) */}
      <div className="flex flex-col gap-3.5 py-3.5 pl-7 pr-4 sm:pl-8 lg:min-h-[min(100vh,760px)] lg:justify-between lg:gap-0 lg:p-0">
        {/* Upper 2-column blind-tooled folio sheet */}
        <div className="flex flex-col gap-3.5 lg:grid lg:flex-1 lg:grid-cols-12 lg:gap-0">
          {/* Portrait + Walnut Contact Plate (top on mobile, right 5 cols on desktop) */}
          <div className="order-1 mx-auto w-full max-w-[300px] lg:order-2 lg:col-span-5 lg:mx-0 lg:flex lg:max-w-none lg:flex-col lg:justify-between lg:border-l lg:border-[#CFC6B8] lg:p-6 lg:shadow-[inset_4px_0_0_0_#EEE8DF,inset_5px_0_0_0_#DCD3C5] xl:p-8">
            <figure
              className="relative m-0 h-[180px] w-full overflow-hidden border border-[#DCD3C5]/80 bg-[#EAE3D5] lg:min-h-[340px] lg:max-h-[470px] lg:flex-1 xl:min-h-[400px]"
              style={{
                boxShadow: "inset 0 1px 4px rgba(62, 51, 40, 0.08)",
              }}
            >
              <img
                src="/plates/portrait-cutout.png"
                alt="Ardi — Software Engineering & Quality Assurance Intern"
                className="h-full w-full object-contain object-bottom"
              />
            </figure>

            <div className="relative mt-1.5 h-[56px] w-full overflow-hidden rounded-[2px] shadow-[0_3px_10px_rgba(42,29,18,0.28)] lg:mt-3 lg:h-[68px]">
              <img
                src="/plates/walnut-contact-plate.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 block h-full w-full object-cover object-left"
              />
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-1 px-4 text-center">
                <p className="m-0 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.09em] text-[#DDD0BF] lg:text-[12.5px]">
                  ARDI · UGM CS &apos;24
                </p>
                <div className="flex items-center justify-center gap-2 [font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] text-[11.5px] font-medium leading-none tracking-[0.01em] text-[#E5D9C8] lg:text-[12px]">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1 text-[#E5D9C8] underline-offset-4 transition-colors hover:text-[#FAF6F0] hover:underline"
                    aria-label={
                      copiedEmail
                        ? "Email copied to clipboard"
                        : `Copy email address ${profile.email}`
                    }
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <span>Copy Email</span>
                    )}
                  </button>
                  <span aria-hidden="true" className="text-[#D8CAB7]/75">
                    ·
                  </span>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#E5D9C8] underline-offset-4 transition-colors hover:text-[#FAF6F0] hover:underline"
                  >
                    GitHub
                  </a>
                  <span aria-hidden="true" className="text-[#D8CAB7]/75">
                    ·
                  </span>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#E5D9C8] underline-offset-4 transition-colors hover:text-[#FAF6F0] hover:underline"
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

          {/* Editorial Headline, Divider, Summary & Stitched CTAs (bottom on mobile, left 7 cols on desktop) */}
          <div className="order-2 space-y-2.5 lg:order-1 lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:space-y-0 lg:px-8 lg:py-9 lg:shadow-[inset_-4px_0_0_0_#EEE8DF,inset_-5px_0_0_0_#DCD3C5] xl:px-11 xl:py-10">
            <h1 className="m-0 [font-family:var(--font-display)] text-[36px] font-normal uppercase leading-[1.0] tracking-[0.015em] text-[#3D3326] sm:text-[48px] lg:text-[56px] xl:text-[68px] 2xl:text-[74px]">
              QUALITY
              <br />
              BOUND
              <br />
              IN PROOF
            </h1>

            <div
              aria-hidden="true"
              className="flex items-center gap-3 lg:my-5 lg:max-w-[460px]"
            >
              <span className="h-px flex-1 bg-[#CFC5B6]" />
              <svg
                viewBox="0 0 36 12"
                className="h-2.5 w-7 shrink-0 text-[#B4A796] lg:h-3 lg:w-8"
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

            <p className="m-0 text-[14px] leading-[1.45] text-[#3E3328] lg:max-w-[44ch] lg:text-[15.5px] lg:leading-[1.55] xl:text-[16.5px]">
              Ardi — UGM Computer Science undergraduate validating semantic
              knowledge graphs, Grafana k6 load thresholds, RBAC security, and
              IEEE 829/730 test suites.
            </p>

            <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row lg:mt-7 lg:flex-wrap lg:items-center lg:gap-3.5 lg:pt-0">
              <a
                href={CONTACT_MAILTO}
                data-primary-cta="true"
                className="coptic-walnut-cta relative inline-flex h-[44px] w-full items-center justify-center overflow-hidden rounded-[4px] border border-[#43301f] sm:w-auto sm:min-w-[192px] lg:h-[46px]"
              >
                <img
                  src="/plates/cta-download-cv.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 block h-full w-full object-cover object-left"
                />
                <span className="relative z-10 inline-flex h-full w-full items-center justify-center gap-2 pl-7 pr-5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#F3EDE2] lg:text-[12.5px]">
                  <span className="whitespace-nowrap">CONTACT ME</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <a
                href="#workbench"
                className="coptic-rag-cta relative inline-flex h-[44px] w-full items-center justify-center overflow-hidden rounded-[4px] sm:w-auto sm:min-w-[232px] lg:h-[46px] lg:min-w-[236px]"
              >
                <img
                  src="/plates/cta-workbench.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 block h-full w-full object-cover"
                />
                <span className="relative z-10 inline-flex h-full w-full items-center justify-center gap-2 pl-7 pr-4 font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-[#3E3328] lg:text-[12.5px]">
                  <span className="whitespace-nowrap">
                    INSPECT QA WORKBENCH
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-[#3E3328]"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Paired blind-tooled double-rule divider above proof strip on desktop */}
        <div
          aria-hidden="true"
          className="hidden h-[5px] border-y border-[#CFC6B8] lg:block"
        />

        {/* Lower 4-Column Verified Proof Strip */}
        <div
          aria-label="Key verified QA metrics"
          className="grid grid-cols-2 gap-3 border-t border-[#CFC6B8] pt-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#CFC6B8] lg:border-t-0 lg:pt-0"
        >
          {HERO_PROOF_STRIP.map((metric) => (
            <Link
              key={metric.id}
              href={metric.href}
              className="group block rounded-[2px] border border-[#CFC6B8] bg-[#F1ECE2]/80 p-3 transition-colors hover:border-[#7A5A3E] lg:rounded-none lg:border-0 lg:bg-transparent lg:px-6 lg:py-6 lg:hover:bg-[#E7E0D3]/55 xl:px-7 xl:py-7"
            >
              <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                <span className="[font-family:var(--font-display)] text-xl font-normal leading-none tracking-tight text-[#362C22] tabular-nums transition-colors group-hover:text-[#7A5A3E] sm:text-2xl xl:text-[28px]">
                  {metric.figure}
                </span>
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#4E4337] lg:text-[11px]">
                  {metric.unit}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-[1.38] text-[#4B4236] lg:mt-2 lg:text-[12.5px] lg:leading-[1.42]">
                {metric.captionLine1}
                <br className="hidden lg:inline" /> {metric.captionLine2}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
