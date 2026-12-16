"use client";

/* eslint-disable @next/next/no-img-element */

import * as React from "react";
import Link from "next/link";
import { Briefcase, ClipboardCheck, FolderOpen, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SectionId = "workbench" | "case-studies" | "experience";

const PROJECT_NAV_LINKS: ReadonlyArray<{
  index: string;
  label: string;
  slug: string;
}> = [
  { index: "01", label: "SEPSES", slug: "sepses-cskg-validation" },
  { index: "02", label: "MultiTenant", slug: "multitenant-lab-sandbox" },
  { index: "03", label: "PanenMas", slug: "panenmas-sqa-suite" },
  { index: "04", label: "SIAKAD", slug: "siakad-rbac-security" },
  { index: "05", label: "dysec-backend", slug: "dysec-indekskos" },
];

const SECTION_NAV_LINKS: ReadonlyArray<{
  id: SectionId;
  label: string;
  href: string;
  Icon: LucideIcon;
}> = [
  {
    id: "workbench",
    label: "QA Workbench",
    href: "#workbench",
    Icon: ClipboardCheck,
  },
  {
    id: "case-studies",
    label: "Case Studies",
    href: "#case-studies",
    Icon: FolderOpen,
  },
  {
    id: "experience",
    label: "Experience",
    href: "#experience",
    Icon: Briefcase,
  },
];

const ACTIVE_ITEM_CLASS =
  "border border-[#BDB2A0] ring-1 ring-inset ring-[#CFC6B8]/70 bg-[#EAE3D5]/75 font-medium text-[#2F261C]";

const IDLE_ITEM_CLASS =
  "border border-transparent text-[#43392C] hover:border-[#BDB2A0]/80 hover:bg-[#EAE3D5]/60 hover:text-[#2A2218]";

export function CopticSidebar() {
  const [activeSection, setActiveSection] = React.useState<SectionId | null>(
    null
  );

  React.useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const sectionIds: ReadonlyArray<SectionId> = [
      "workbench",
      "case-studies",
      "experience",
    ];
    const heroEl = document.getElementById("hero-folio");
    const observedElements = [
      ...(heroEl ? [heroEl] : []),
      ...sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null),
    ];

    if (observedElements.length === 0) {
      return;
    }

    const intersectingMap = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          intersectingMap.set(entry.target.id, entry.isIntersecting);
        }

        // Prefer the topmost currently visible below-the-fold section.
        const visibleSection = sectionIds.find((id) =>
          intersectingMap.get(id)
        );
        if (visibleSection) {
          setActiveSection(visibleSection);
          return;
        }

        if (intersectingMap.get("hero-folio")) {
          setActiveSection(null);
        }
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const el of observedElements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <aside
      aria-label="Portfolio spine navigation"
      className="hidden lg:sticky lg:top-0 lg:z-30 lg:flex lg:h-screen lg:w-[276px] lg:shrink-0 xl:w-[300px] 2xl:w-[318px]"
    >
      {/* Far-left exposed oak + chain-stitch spine */}
      <div
        aria-hidden="true"
        className="h-full w-[34px] shrink-0 overflow-hidden xl:w-[38px]"
      >
        <img
          src="/plates/left-edge-oak-spine.png"
          alt=""
          className="block h-full w-full object-cover object-left"
        />
      </div>

      {/* Center archival rag-paper column */}
      <div
        className="coptic-rag-ground flex min-h-0 min-w-0 flex-1 flex-col justify-between overflow-y-auto border-y-0 px-3 py-6 xl:px-3.5"
        style={{
          boxShadow:
            "inset 8px 0 12px -8px rgba(62,51,40,0.22), inset -8px 0 12px -8px rgba(62,51,40,0.22)",
        }}
      >
        <div>
          {/* Top brand header */}
          <a
            href="#top"
            onClick={() => setActiveSection(null)}
            className="group block text-center transition-opacity hover:opacity-90"
          >
            <img
              src="/plates/brand-mark.png"
              alt="Ardi Engineering Portfolio emblem"
              className="mx-auto h-11 w-11 object-contain"
            />
            <span className="mt-2 block whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#4B4236] group-hover:text-[#2A2218]">
              ARDI · PORTFOLIO
            </span>
          </a>

          {/* Middle folio & section navigation */}
          <nav
            aria-label="Primary folio navigation"
            className="mt-6 flex flex-col gap-1"
          >
            {PROJECT_NAV_LINKS.map((item, idx) => {
              const isHeroDefault = activeSection === null && idx === 0;
              return (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className={cn(
                    "flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-[13.5px] leading-none transition-colors",
                    isHeroDefault ? ACTIVE_ITEM_CLASS : IDLE_ITEM_CLASS
                  )}
                >
                  <span className="w-5 shrink-0 font-mono text-[11px] text-[#84786A] tabular-nums">
                    {item.index}
                  </span>
                  <span className="truncate whitespace-nowrap">
                    {item.label}
                  </span>
                </Link>
              );
            })}

            <div
              aria-hidden="true"
              className="my-3 border-t border-[#CFC6B8]"
            />

            {SECTION_NAV_LINKS.map(({ id, label, href, Icon }) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSection(id)}
                  className={cn(
                    "flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-[13.5px] leading-none transition-colors",
                    isActive ? ACTIVE_ITEM_CLASS : IDLE_ITEM_CLASS
                  )}
                >
                  <Icon
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      isActive ? "text-[#7A5A3E]" : "text-[#685D4F]"
                    )}
                    aria-hidden={true}
                  />
                  <span className="truncate whitespace-nowrap">{label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom anchored archival stitched slip card */}
        <div className="mt-auto pt-5">
          <div
            role="note"
            aria-label="Internship availability note"
            className="relative overflow-hidden rounded-[2px] border border-[#CBC1B2]/75 px-3 py-3 pl-5 shadow-[0_3px_10px_rgba(46,35,24,0.12)] xl:pl-6"
          >
            <img
              src="/plates/target-note-card.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 block h-full w-full object-cover"
            />
            <p className="relative z-10 m-0 font-mono text-[9.5px] font-semibold uppercase leading-[1.48] tracking-[0.04em] text-[#4B4236] xl:text-[10px] xl:tracking-[0.05em] 2xl:text-[10.5px] 2xl:tracking-[0.06em]">
              OPEN FOR INTERNSHIP
              <br />
              AVAILABLE JAN 2027
              <br />
              JAKARTA / HYBRID
            </p>
          </div>
        </div>
      </div>

      {/* Right exposed oak + chain-stitch inner spine */}
      <div
        aria-hidden="true"
        className="h-full w-[54px] shrink-0 overflow-hidden xl:w-[62px]"
      >
        <img
          src="/plates/inner-oak-spine.png"
          alt=""
          className="block h-full w-full object-cover"
        />
      </div>
    </aside>
  );
}
