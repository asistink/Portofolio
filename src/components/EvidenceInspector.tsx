"use client";

import * as React from "react";
import { FileCode2, ShieldCheck, AlertCircle } from "lucide-react";
import type { EvidenceArtifact } from "@/contracts/portfolio.schema";
import { cn } from "@/lib/utils";
import {
  CopyButton,
  FlatReveal,
  HighlightTabs,
  type HighlightTabItem,
} from "./animate-ui";

export interface EvidenceInspectorProps {
  artifacts: ReadonlyArray<EvidenceArtifact>;
  title?: string;
  verificationNote?: string;
  className?: string;
}

export function EvidenceInspector({
  artifacts,
  title = "Verifiable Engineering Evidence",
  verificationNote,
  className,
}: EvidenceInspectorProps) {
  const [activeId, setActiveId] = React.useState<string>(
    artifacts[0]?.id ?? ""
  );

  const activeArtifact =
    artifacts.find((artifact) => artifact.id === activeId) ?? artifacts[0];

  if (!activeArtifact) {
    return null;
  }

  const tabItems: HighlightTabItem<string>[] = artifacts.map((artifact, i) => ({
    id: artifact.id,
    label: artifact.title,
    badge: `0${i + 1}`,
  }));

  const isSimulation = activeArtifact.honestyBadge === "Simulation Audit";
  const snippetLines = activeArtifact.snippet.split("\n");

  return (
    <section
      aria-label={title}
      className={cn(
        "border border-[#BDB2A0] bg-[#EFEAE0] text-[#3E3328]",
        className
      )}
    >
      {/* Header & Artifact Selector */}
      <div className="border-b border-[#CFC6B8] bg-[#E7E1D6]/75 px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <FileCode2
              className="h-4 w-4 text-[#7A5A3E]"
              aria-hidden="true"
            />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#3E3328]">
              {title}
            </h2>
          </div>

          <span
            className={cn(
              "inline-flex w-fit items-center gap-1.5 rounded-[2px] border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em]",
              isSimulation
                ? "border-[#9A5B13]/60 bg-[#9A5B13]/12 text-[#9A5B13]"
                : "border-[#1F6E58]/45 bg-[#1F6E58]/10 text-[#1F6E58]"
            )}
          >
            {isSimulation ? (
              <AlertCircle className="h-3 w-3" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{activeArtifact.honestyBadge}</span>
          </span>
        </div>

        <div className="mt-3.5">
          <HighlightTabs
            items={tabItems}
            value={activeArtifact.id}
            onChange={setActiveId}
            layoutId={`evidence-tabs-${artifacts[0]?.id ?? "folio"}`}
            ariaLabel="Evidence Artifacts"
            idPrefix="evidence"
            variant="folio"
          />
        </div>
      </div>

      {/* Active Artifact Panel */}
      <FlatReveal
        key={activeArtifact.id}
        className="p-4 sm:p-5"
      >
        <div
          role="tabpanel"
          id={`evidence-panel-${activeArtifact.id}`}
          aria-labelledby={`evidence-tab-${activeArtifact.id}`}
          className="space-y-3.5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <code className="border border-[#CFC6B8] bg-[#F1ECE2] px-2 py-0.5 font-mono text-[11px] text-[#4E3B2B]">
                  {activeArtifact.sourceRef}
                </code>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#635749]">
                  {activeArtifact.artifactType} · {activeArtifact.language}
                </span>
              </div>
              <p className="mt-2 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm leading-relaxed text-[#635749]">
                {activeArtifact.summary}
              </p>
            </div>

            <CopyButton
              value={activeArtifact.snippet}
              label="Copy Snippet"
              copiedLabel="Copied"
              variant="paper"
              className="shrink-0 self-start"
            />
          </div>

          {/* Archival Ledger Code / Log Block */}
          <div className="overflow-x-auto border border-[#4E3B2B] bg-[#3E3328] text-[#F1ECE2]">
            <pre className="p-4 font-mono text-xs leading-relaxed">
              <code>
                {snippetLines.map((line, index) => (
                  <span key={index} className="block whitespace-pre">
                    <span
                      aria-hidden="true"
                      className="mr-4 inline-block w-6 select-none text-right text-[#B8936A]/65 tabular-nums"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{line}</span>
                  </span>
                ))}
              </code>
            </pre>
          </div>

          {verificationNote && (
            <p className="border-l-2 border-[#B8936A] pl-3 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs leading-relaxed text-[#635749]">
              <strong className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#4E3B2B]">
                Provenance Note:{" "}
              </strong>
              {verificationNote}
            </p>
          )}
        </div>
      </FlatReveal>
    </section>
  );
}
