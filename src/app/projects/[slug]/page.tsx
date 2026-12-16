/* eslint-disable @next/next/no-img-element */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  GitBranch,
  Lock,
  ShieldCheck,
} from "lucide-react";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  profile,
  projects,
} from "@/data/portfolio";
import { EvidenceInspector } from "@/components/EvidenceInspector";
import { FooterLedger } from "@/components/FooterLedger";
import { StitchedButton } from "@/components/animate-ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: `Case Study Not Found — ${profile.shortName}`,
    };
  }
  return {
    title: `${project.indexLabel} · ${project.title} — ${profile.shortName} Portfolio`,
    description: project.subtitle,
  };
}

const VERIFICATION_META = {
  "verified-production": {
    label: "Verified Production System",
    isSimulation: false,
  },
  "verified-local-lab": {
    label: "Verified Local Lab Evidence",
    isSimulation: false,
  },
  "pre-release-simulation": {
    label: "Pre-Release SQA Simulation Audit",
    isSimulation: true,
  },
} as const;

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((item) => item.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? projects[currentIdx - 1] : projects[projects.length - 1];
  const nextProject =
    currentIdx < projects.length - 1 ? projects[currentIdx + 1] : projects[0];
  const verificationMeta = VERIFICATION_META[project.verificationLabel];

  return (
    <>
      {/* Top Coptic Portfolio Navigation Bar */}
      <header className="border-b border-[#BDB2A0] bg-[#EAE4D7]/95">
        <div
          aria-hidden="true"
          className="relative h-2 w-full overflow-hidden border-b border-[#5A432E]"
        >
          <img
            src="/plates/walnut-contact-plate.png"
            alt=""
            className="block h-full w-full object-cover"
          />
        </div>
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#BDB2A0] bg-[#F1ECE2] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#3E3328] transition-colors hover:border-[#7A5A3E] hover:bg-[#E7E1D6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Portfolio</span>
            </Link>
            <div className="hidden items-center gap-2 sm:flex">
              <img
                src="/plates/brand-mark.png"
                alt=""
                aria-hidden="true"
                className="h-5 w-5 object-contain"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#635749]">
                FOLIO {project.indexLabel} / 0{projects.length}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <StitchedButton
              href={profile.cvPdfPath}
              download="Abdul_Hamid_IT_QA_CV.pdf"
              variant="walnut"
              size="sm"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV PDF</span>
            </StitchedButton>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
      >
        {/* Case Study Title Sheet */}
        <section className="border border-[#BDB2A0] bg-[#EFEAE0] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CFC6B8] pb-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#7A5A3E]">
              <span>CASE STUDY {project.indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
            </div>

            <span
              className={
                verificationMeta.isSimulation
                  ? "inline-flex items-center gap-1.5 rounded-[2px] border border-[#9A5B13]/60 bg-[#9A5B13]/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9A5B13]"
                  : "inline-flex items-center gap-1.5 rounded-[2px] border border-[#1F6E58]/45 bg-[#1F6E58]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#1F6E58]"
              }
            >
              {verificationMeta.isSimulation ? (
                <AlertCircle className="h-3 w-3" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              )}
              {verificationMeta.label}
            </span>
          </div>

          <div className="mt-5 space-y-4">
            <h1 className="[font-family:var(--font-display)] text-3xl font-normal leading-[1.08] tracking-tight text-[#3E3328] sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-[#52463A] sm:text-lg">
              {project.subtitle}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#635749]">
              Role: <span className="text-[#3E3328]">{project.role}</span>
            </p>
          </div>

          {/* Repository & Live Link Row */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#CFC6B8] pt-5">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#7A5A3E] bg-[#F1ECE2] px-3 py-1.5 font-mono text-xs text-[#3E3328] transition-colors hover:bg-[#E7E1D6]"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#7A5A3E]" aria-hidden="true" />
                <span>Inspect Source Repository</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#BDB2A0] bg-[#E7E1D6] px-3 py-1.5 font-mono text-xs text-[#52463A]">
                <Lock className="h-3.5 w-3.5 text-[#7A5A3E]" aria-hidden="true" />
                <span>{project.repoVisibilityNote}</span>
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#1F6E58]/50 bg-[#1F6E58]/10 px-3 py-1.5 font-mono text-xs text-[#1F6E58] transition-colors hover:bg-[#1F6E58]/15"
              >
                <span>Open Live Portal ({project.liveUrl.replace(/^https?:\/\//, "")})</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}

            {project.secondaryRepoUrl && project.secondaryRepoLabel && (
              <a
                href={project.secondaryRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#BDB2A0] bg-[#F1ECE2] px-3 py-1.5 font-mono text-xs text-[#3E3328] transition-colors hover:border-[#7A5A3E] hover:bg-[#E7E1D6]"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#7A5A3E]" aria-hidden="true" />
                <span>{project.secondaryRepoLabel}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Metrics Ledger */}
          <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#CFC6B8] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border border-[#CFC6B8] bg-[#F5F1E8] p-3.5"
              >
                <dt className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#7A5A3E]">
                  <span>{metric.label}</span>
                  {metric.kind === "simulation" && (
                    <span className="rounded-[2px] border border-[#9A5B13]/40 bg-[#9A5B13]/10 px-1.5 py-0.5 text-[9px] text-[#9A5B13]">
                      SIM
                    </span>
                  )}
                </dt>
                <dd className="mt-1.5 [font-family:var(--font-display)] text-2xl font-normal text-[#3E3328] tabular-nums">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs leading-snug text-[#635749]">
                  {metric.context}
                </p>
              </div>
            ))}
          </dl>
        </section>

        {/* Problem -> QA Strategy -> Architecture */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="border border-[#BDB2A0] bg-[#EFEAE0] p-6">
            <h2 className="[font-family:var(--font-display)] text-xl font-normal text-[#3E3328]">
              01 · Problem &amp; Failure Surface
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B4034]">
              {project.problemStatement}
            </p>
          </section>

          <section className="border border-[#BDB2A0] bg-[#EFEAE0] p-6">
            <h2 className="[font-family:var(--font-display)] text-xl font-normal text-[#3E3328]">
              02 · QA Verification Strategy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B4034]">
              {project.qaStrategy}
            </p>
          </section>
        </div>

        {/* Architecture Overview & Verified Highlights */}
        <section className="border border-[#BDB2A0] bg-[#EFEAE0] p-6 sm:p-7">
          <h2 className="[font-family:var(--font-display)] text-2xl font-normal text-[#3E3328]">
            03 · System Design &amp; Proof Points
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B4034]">
            {project.architectureOverview}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-[#CFC6B8] pt-5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3E3328]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E58]"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-[#CFC6B8] pt-5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-[2px] border border-[#BDB2A0] bg-[#F5F1E8] px-2.5 py-1 font-mono text-[11px] text-[#4B4034]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Interactive Evidence Inspector */}
        <div>
          <EvidenceInspector
            artifacts={project.evidenceArtifacts}
            title={`04 · Evidence Artifacts — ${project.shortTitle}`}
            verificationNote={project.verificationNote}
          />
        </div>

        {/* Trade-offs & Honest Disclosures */}
        <section
          aria-label="Trade-offs and honest verification disclosures"
          className="border border-[#BDB2A0] bg-[#EAE4D7] p-6"
        >
          <div className="flex items-start gap-3">
            {verificationMeta.isSimulation ? (
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#9A5B13]"
                aria-hidden="true"
              />
            ) : (
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6E58]"
                aria-hidden="true"
              />
            )}
            <div className="space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#3E3328]">
                05 · Trade-offs &amp; Verification Scope Disclosure
              </p>
              <p className="text-sm leading-relaxed text-[#4B4034]">
                {project.verificationNote}
              </p>
              {project.repoVisibilityNote && (
                <p className="font-mono text-xs text-[#635749]">
                  Repository Visibility: {project.repoVisibilityNote}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Prev / Next Case Study Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="grid grid-cols-1 gap-4 border-t border-[#BDB2A0] pt-6 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col justify-between border border-[#BDB2A0] bg-[#EFEAE0] p-4 transition-colors hover:border-[#7A5A3E] hover:bg-[#E7E1D6]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A5A3E]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Case Study · {prevProject.indexLabel}</span>
            </span>
            <span className="mt-2 [font-family:var(--font-display)] text-lg text-[#3E3328] group-hover:text-[#7A5A3E]">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end justify-between border border-[#BDB2A0] bg-[#EFEAE0] p-4 text-right transition-colors hover:border-[#7A5A3E] hover:bg-[#E7E1D6]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A5A3E]">
              <span>Next Case Study · {nextProject.indexLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 [font-family:var(--font-display)] text-lg text-[#3E3328] group-hover:text-[#7A5A3E]">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </main>

      <FooterLedger />
    </>
  );
}
