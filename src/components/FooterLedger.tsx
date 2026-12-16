"use client";

import * as React from "react";
import Link from "next/link";
import { Command, Download, ExternalLink, ShieldCheck } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { CopyButton, StitchedButton } from "@/components/animate-ui";

export function FooterLedger() {
  const openCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "k",
        ctrlKey: true,
        bubbles: true,
      })
    );
  };

  return (
    <footer
      aria-label="Contact ledger and verification notice"
      className="mt-16 border-t-2 border-[#BDB2A0] bg-[#EAE4D7]/85 text-[#3E3328]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#CFC6B8] pb-10 lg:grid-cols-12">
          {/* Candidate Contact & Target Role */}
          <div className="space-y-4 lg:col-span-6">
            <h2 className="[font-family:var(--font-display)] text-2xl font-normal tracking-tight text-[#3E3328] sm:text-3xl">
              {profile.fullName}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#52463A]">
              {profile.roleTitle} targeting{" "}
              <strong className="font-semibold text-[#3E3328]">
                {profile.targetCompany}
              </strong>{" "}
              ({profile.availability} · {profile.location}). Every metric in
              this dossier is traceable to repository tests, local container
              logs, or explicitly disclosed pre-release simulation audits.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <StitchedButton
                href={profile.cvPdfPath}
                download="Abdul_Hamid_IT_QA_CV.pdf"
                variant="walnut"
                size="md"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CV PDF</span>
              </StitchedButton>

              <CopyButton
                value={profile.email}
                label="Copy Email"
                copiedLabel="Email Copied"
                variant="paper"
                size="md"
              />

              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#BDB2A0] bg-[#F1ECE2] px-3 font-mono text-xs uppercase tracking-[0.06em] text-[#3E3328] transition-colors hover:border-[#7A5A3E] hover:bg-[#E7E1D6]"
              >
                <Command className="h-3.5 w-3.5 text-[#7A5A3E]" aria-hidden="true" />
                <span>Cmd / Ctrl + K</span>
              </button>
            </div>
          </div>

          {/* Dossier Quick Index */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A5A3E]">
              Case Study Index
            </h3>
            <ul className="space-y-2 text-sm">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-baseline gap-2 text-[#4B4034] transition-colors hover:text-[#7A5A3E] hover:underline underline-offset-4"
                  >
                    <span className="font-mono text-[11px] text-[#84786A]">
                      {project.indexLabel}
                    </span>
                    <span>{project.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* External Profiles & Direct Contact */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A5A3E]">
              External Verification
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-xs text-[#3E3328] underline-offset-4 hover:text-[#7A5A3E] hover:underline"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#4B4034] underline-offset-4 hover:text-[#7A5A3E] hover:underline"
                >
                  <span>GitHub (@asistink)</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#4B4034] underline-offset-4 hover:text-[#7A5A3E] hover:underline"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.sepses.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#4B4034] underline-offset-4 hover:text-[#7A5A3E] hover:underline"
                >
                  <span>Live SEPSES Portal</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Truthful Static-Build QA Statement */}
        <div className="mt-6 flex flex-col gap-3 text-xs text-[#635749] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 sm:items-center">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E58] sm:mt-0"
              aria-hidden="true"
            />
            <p className="m-0 leading-relaxed">
              Static Next.js export verified at build time via Zod schema
              contracts, Vitest unit suites, and Playwright desktop/mobile E2E
              checks. No backend server, no hidden trackers, and no fabricated
              telemetry.
            </p>
          </div>
          <p className="m-0 shrink-0 font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A5A3E]">
            Press Ctrl+K / ⌘K to jump
          </p>
        </div>
      </div>
    </footer>
  );
}
