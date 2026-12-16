"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";
import type {
  Education,
  ExperienceItem,
  SkillGroup,
} from "@/contracts/portfolio.schema";
import {
  education as defaultEducation,
  experiences as defaultExperiences,
  skillGroups as defaultSkillGroups,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { FlatReveal } from "./animate-ui";

export interface SkillsAndExperienceProps {
  skills?: ReadonlyArray<SkillGroup>;
  experienceItems?: ReadonlyArray<ExperienceItem>;
  educationInfo?: Education;
  id?: string;
  className?: string;
}

export function SkillsAndExperience({
  skills = defaultSkillGroups,
  experienceItems = defaultExperiences,
  educationInfo = defaultEducation,
  id = "experience",
  className,
}: SkillsAndExperienceProps) {
  // First experience entry opens flat by default; others toggle smoothly.
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (experienceItems[0]) {
      initial[experienceItems[0].id] = true;
    }
    return initial;
  });

  const toggleItem = (itemId: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  return (
    <div className={cn("space-y-10", className)}>
      {/* 3-Column Blind-Tooled QA Skill Matrix */}
      <section id="skills" aria-labelledby="skills-matrix-heading">
        <div className="border-b border-[#BDB2A0] pb-4">
          <h2
            id="skills-matrix-heading"
            className="[font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-2xl tracking-tight text-[#3E3328] sm:text-3xl"
          >
            QA &amp; Systems Skill Matrix
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 border border-[#BDB2A0] bg-[#EFEAE0] md:grid-cols-3 md:divide-x md:divide-[#BDB2A0]">
          {skills.map((group, idx) => (
            <div
              key={group.id}
              className={cn(
                "flex flex-col p-5",
                idx > 0 && "border-t border-[#BDB2A0] md:border-t-0"
              )}
            >
              <div className="border-b border-[#CFC6B8] pb-3">
                <h3 className="[font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-xl text-[#3E3328]">
                  {group.title}
                </h3>
                <p className="font-mono text-[11px] text-[#635749]">
                  {group.subtitle}
                </p>
              </div>

              <ul className="mt-3.5 space-y-3">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="border-l-2 border-[#CFC6B8] pl-3 transition-colors hover:border-[#7A5A3E]"
                  >
                    <div className="font-mono text-xs font-semibold text-[#3E3328]">
                      {skill.name}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs text-[#635749]">
                      <span>{skill.proofRef}</span>
                      {skill.projectSlug && (
                        <Link
                          href={`/projects/${skill.projectSlug}`}
                          className="inline-flex items-center gap-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#1F6E58] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]"
                        >
                          <span>Proof</span>
                          <ArrowUpRight
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Education Flat-Opening Folio */}
      <section id={id} aria-labelledby={`${id}-heading`}>
        <div className="border-b border-[#BDB2A0] pb-4">
          <h2
            id={`${id}-heading`}
            className="[font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-2xl tracking-tight text-[#3E3328] sm:text-3xl"
          >
            Experience &amp; Education
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Experience Accordion Folio */}
          <div className="space-y-3 lg:col-span-8">
            {experienceItems.map((item, idx) => {
              const isOpen = Boolean(openIds[item.id]);
              const panelId = `exp-panel-${item.id}`;

              return (
                <article
                  key={item.id}
                  className="border border-[#BDB2A0] bg-[#EFEAE0]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className={cn(
                      "flex w-full items-start justify-between gap-4 p-4 text-left transition-colors cursor-pointer sm:p-5",
                      "hover:bg-[#E7E1D6]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]"
                    )}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#7A5A3E] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#635749]">
                          {item.period} · {item.location}
                        </span>
                      </div>
                      <h3 className="[font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-lg text-[#3E3328] sm:text-xl">
                        {item.organization}
                      </h3>
                      <p className="font-mono text-xs text-[#4E3B2B]">
                        {item.role}
                      </p>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "mt-1 h-4 w-4 shrink-0 text-[#7A5A3E] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <FlatReveal isOpen={isOpen} id={panelId}>
                    <div className="border-t border-[#CFC6B8] bg-[#F1ECE2] px-4 py-4 sm:px-5">
                      <p className="[font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm leading-relaxed text-[#635749]">
                        {item.summary}
                      </p>

                      <ul className="mt-3 space-y-2">
                        {item.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm leading-relaxed text-[#3E3328]"
                          >
                            <CheckCircle2
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-[#1F6E58]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {item.relatedProjectSlug && (
                        <div className="mt-3.5 border-t border-[#CFC6B8] pt-3">
                          <Link
                            href={`/projects/${item.relatedProjectSlug}`}
                            className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.06em] text-[#4E3B2B] underline-offset-4 hover:text-[#1F6E58] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]"
                          >
                            <span>Inspect Related Case Study Dossier</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      )}
                    </div>
                  </FlatReveal>
                </article>
              );
            })}
          </div>

          {/* Education Plate */}
          <aside className="lg:col-span-4">
            <div className="sticky top-6 border border-[#4E3B2B] bg-[#4E3B2B] p-5 text-[#F1ECE2]">
              <div className="flex items-center gap-2 border-b border-[#7A5A3E]/60 pb-3">
                <GraduationCap
                  className="h-4 w-4 text-[#DCC9AC]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#DCC9AC]">
                  Academic Credential
                </span>
              </div>

              <h3 className="mt-3.5 [font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-xl leading-snug text-[#F1ECE2]">
                {educationInfo.institution}
              </h3>
              <p className="mt-1 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm text-[#E7E1D6]">
                {educationInfo.degree}
              </p>

              <div className="mt-3 space-y-1 border-y border-[#7A5A3E]/50 py-3 font-mono text-xs text-[#DCC9AC]">
                <div>{educationInfo.period}</div>
                <div className="text-[#F1ECE2]">{educationInfo.status}</div>
                <div className="text-[#E7E1D6]/80">
                  {educationInfo.location}
                </div>
              </div>

              <div className="mt-3.5">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#DCC9AC]">
                  Primary QA &amp; CS Focus
                </div>
                <ul className="mt-2 space-y-1.5 font-mono text-xs text-[#F1ECE2]/95">
                  {educationInfo.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#DCC9AC]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
