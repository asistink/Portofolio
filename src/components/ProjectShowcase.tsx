"use client";

import * as React from "react";
import {
  ArrowRight,
  ExternalLink,
  GitBranch,
  Lock,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  type Project,
  type ProjectFilterCategory,
} from "@/contracts/portfolio.schema";
import { projects as defaultProjects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import {
  FlatReveal,
  HighlightTabs,
  StitchedButton,
  type HighlightTabItem,
} from "./animate-ui";

export interface ProjectShowcaseProps {
  items?: ReadonlyArray<Project>;
  id?: string;
  className?: string;
}

const VERIFICATION_BADGES: Record<
  Project["verificationLabel"],
  { label: string; isSimulation: boolean }
> = {
  "verified-production": {
    label: "Verified Production",
    isSimulation: false,
  },
  "verified-local-lab": {
    label: "Verified Local Lab",
    isSimulation: false,
  },
  "pre-release-simulation": {
    label: "Pre-Release Simulation",
    isSimulation: true,
  },
};

export function ProjectShowcase({
  items = defaultProjects,
  id = "projects",
  className,
}: ProjectShowcaseProps) {
  const [selectedCategory, setSelectedCategory] =
    React.useState<ProjectFilterCategory>("All");

  const filterTabs: HighlightTabItem<ProjectFilterCategory>[] = [
    {
      id: "All",
      label: "All",
      badge: items.length,
    },
    ...PROJECT_CATEGORIES.map((category) => ({
      id: category,
      label: category,
      badge: items.filter((p) => p.category === category).length,
    })),
  ];

  const visibleProjects =
    selectedCategory === "All"
      ? items
      : items.filter((project) => project.category === selectedCategory);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("space-y-5", className)}
    >
      {/* Section Header & Filter Bar */}
      <div className="flex flex-col gap-4 border-b border-[#BDB2A0] pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            id={`${id}-heading`}
            className="[font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-2xl tracking-tight text-[#3E3328] sm:text-3xl"
          >
            Engineering Case Studies
          </h2>
          <p className="mt-1.5 max-w-2xl [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm leading-relaxed text-[#635749]">
            Every case study pairs architecture decisions with verifiable test
            suites, benchmark logs, RBAC controls, or explicit simulation scope
            disclosures.
          </p>
        </div>

        <HighlightTabs
          items={filterTabs}
          value={selectedCategory}
          onChange={setSelectedCategory}
          layoutId="project-showcase-category-filter"
          ariaLabel="Filter Case Studies by Domain"
          idPrefix="project-filter"
          variant="filter"
          className="border-b-0 pb-0"
        />
      </div>

      {/* Case Study Folio Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {visibleProjects.map((project, idx) => {
          const badge = VERIFICATION_BADGES[project.verificationLabel];
          const isLeadCard = selectedCategory === "All" && idx === 0;

          return (
            <FlatReveal
              key={project.slug}
              className={cn(
                "flex flex-col justify-between border border-[#BDB2A0] bg-[#EFEAE0] transition-colors hover:border-[#7A5A3E]",
                isLeadCard && "lg:col-span-2"
              )}
            >
              <article className="flex h-full flex-col justify-between p-5">
                <div>
                  {/* Card Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CFC6B8] pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 items-center border border-[#7A5A3E]/50 bg-[#DCC9AC]/60 px-2 font-mono text-xs font-semibold text-[#4E3B2B] tabular-nums">
                        {project.indexLabel}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#635749]">
                        {project.category} · {project.period}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.07em]",
                        badge.isSimulation
                          ? "border-[#9A5B13]/60 bg-[#9A5B13]/12 text-[#9A5B13]"
                          : "border-[#1F6E58]/45 bg-[#1F6E58]/10 text-[#1F6E58]"
                      )}
                    >
                      {badge.isSimulation ? (
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{badge.label}</span>
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <div className="mt-3.5">
                    <h3 className="[font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-xl leading-snug text-[#3E3328] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#7A5A3E]">
                      {project.role}
                    </p>
                    <p className="mt-2.5 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm leading-relaxed text-[#635749]">
                      {project.summary}
                    </p>
                  </div>

                  {/* Private Repo Honesty Pill */}
                  {project.repoUrl === null && project.repoVisibilityNote && (
                    <div className="mt-3 inline-flex max-w-full items-center gap-1.5 border border-[#B8936A] bg-[#E7E1D6] px-2.5 py-1 font-mono text-[11px] text-[#4E3B2B]">
                      <Lock className="h-3 w-3 shrink-0 text-[#7A5A3E]" aria-hidden="true" />
                      <span className="truncate sm:whitespace-normal">
                        {project.repoVisibilityNote}
                      </span>
                    </div>
                  )}

                  {/* Verified Metrics Strip */}
                  <div
                    className={cn(
                      "mt-4 grid gap-2",
                      isLeadCard
                        ? "grid-cols-2 sm:grid-cols-4"
                        : "grid-cols-1 sm:grid-cols-3"
                    )}
                  >
                    {project.metrics.slice(0, isLeadCard ? 4 : 3).map((m) => (
                      <div
                        key={m.label}
                        className="border border-[#CFC6B8] bg-[#F1ECE2] px-3 py-2"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-[0.07em] text-[#635749]">
                          {m.label}
                        </div>
                        <div
                          className={cn(
                            "mt-0.5 font-mono text-sm font-semibold tabular-nums",
                            m.kind === "simulation"
                              ? "text-[#9A5B13]"
                              : "text-[#1F6E58]"
                          )}
                        >
                          {m.value}
                        </div>
                        <div className="mt-0.5 font-mono text-[10px] leading-tight text-[#635749]">
                          {m.context}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#CFC6B8] bg-[#E7E1D6]/75 px-2 py-0.5 font-mono text-[10px] text-[#4E3B2B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#CFC6B8] pt-4">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1F6E58] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Portal</span>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#4E3B2B] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]"
                      >
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repository</span>
                      </a>
                    )}
                    {project.secondaryRepoUrl && project.secondaryRepoLabel && (
                      <a
                        href={project.secondaryRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#635749] underline-offset-4 hover:text-[#3E3328] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]"
                      >
                        <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{project.secondaryRepoLabel}</span>
                      </a>
                    )}
                  </div>

                  <StitchedButton
                    href={`/projects/${project.slug}`}
                    variant={isLeadCard ? "walnut" : "paper"}
                    size="sm"
                    aria-label={`Inspect case study for ${project.title}`}
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </StitchedButton>
                </div>
              </article>
            </FlatReveal>
          );
        })}
      </div>
    </section>
  );
}
