"use client";

import * as React from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Gauge,
  KeyRound,
  Layers,
  MailWarning,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  PANENMAS_LEDGER_CATEGORIES,
  type K6Scenario,
  type PanenmasLedgerCategory,
  type QAWorkbench,
  type SiakadRole,
} from "@/contracts/portfolio.schema";
import { qaWorkbench as defaultQaWorkbench } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import {
  FlatReveal,
  HighlightTabs,
  SlidingMetric,
  type HighlightTabItem,
} from "./animate-ui";

export interface InteractiveQALabProps {
  data?: QAWorkbench;
  id?: string;
  className?: string;
}

type WorkbenchTabId = "sepses" | "k6" | "rbac" | "sqa";
type PanenmasFilter = "All" | PanenmasLedgerCategory;

const WORKBENCH_TABS: ReadonlyArray<HighlightTabItem<WorkbenchTabId>> = [
  {
    id: "sepses",
    label: "SEPSES Pipeline",
    badge: "4 Stages",
    icon: <Layers className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "k6",
    label: "k6 Load & RTO",
    badge: "14.8k/s",
    icon: <Gauge className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "rbac",
    label: "SIAKAD RBAC",
    badge: "5 Roles",
    icon: <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: "sqa",
    label: "IEEE 829/730 Audit",
    badge: "Sim Audit",
    icon: <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />,
  },
];

export function InteractiveQALab({
  data = defaultQaWorkbench,
  id = "qa-workbench",
  className,
}: InteractiveQALabProps) {
  const [activeTab, setActiveTab] = React.useState<WorkbenchTabId>("sepses");

  // Tab 1: SEPSES Pipeline state
  const [activeStageId, setActiveStageId] = React.useState<string>(
    data.sepsesPipeline.stages[0]?.id ?? "ingest"
  );
  const [simulatedHttpCode, setSimulatedHttpCode] = React.useState<number>(200);

  // Tab 2: k6 Load & RTO state
  const [activeK6Id, setActiveK6Id] =
    React.useState<K6Scenario["id"]>("normal-20vu");

  // Tab 3: SIAKAD RBAC state
  const [activeRole, setActiveRole] = React.useState<SiakadRole>("Admin");
  const [jwtRevoked, setJwtRevoked] = React.useState<boolean>(false);

  // Tab 4: PanenMas IEEE 829/730 state
  const [ledgerFilter, setLedgerFilter] = React.useState<PanenmasFilter>("All");

  const activeStage =
    data.sepsesPipeline.stages.find((s) => s.id === activeStageId) ??
    data.sepsesPipeline.stages[0];

  const activeK6Scenario =
    data.k6Benchmark.scenarios.find((s) => s.id === activeK6Id) ??
    data.k6Benchmark.scenarios[1];

  const activeRoleInfo =
    data.siakadRbac.roles.find((r) => r.role === activeRole) ??
    data.siakadRbac.roles[0];

  const filteredLedgerRows =
    ledgerFilter === "All"
      ? data.panenmasSqa.moduleLedger
      : data.panenmasSqa.moduleLedger.filter(
          (row) => row.category === ledgerFilter
        );

  const k6Tabs: HighlightTabItem<K6Scenario["id"]>[] =
    data.k6Benchmark.scenarios.map((scenario) => ({
      id: scenario.id,
      label: scenario.shortLabel,
      badge: scenario.vus > 0 ? `${scenario.vus} VUs` : "Idle",
    }));

  const rbacRoleTabs: HighlightTabItem<SiakadRole>[] =
    data.siakadRbac.roles.map((r) => ({
      id: r.role,
      label: r.role,
    }));

  const ledgerFilterTabs: HighlightTabItem<PanenmasFilter>[] = [
    {
      id: "All",
      label: "All Modules",
      badge: data.panenmasSqa.moduleLedger.length,
    },
    ...PANENMAS_LEDGER_CATEGORIES.map((category) => ({
      id: category,
      label: category,
      badge: data.panenmasSqa.moduleLedger.filter(
        (r) => r.category === category
      ).length,
    })),
  ];

  const isAlertTriggered =
    data.sepsesPipeline.alertHttpCodes.includes(simulatedHttpCode);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        "border border-[#BDB2A0] bg-[#EFEAE0] text-[#3E3328]",
        className
      )}
    >
      {/* Folio Header */}
      <div className="border-b border-[#CFC6B8] bg-[#E7E1D6]/70 px-4 py-5 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id={`${id}-heading`}
              className="[font-family:var(--font-display,'IM_Fell_French_Canon',Georgia,serif)] text-2xl tracking-tight text-[#3E3328] sm:text-3xl"
            >
              Interactive QA Workbench
            </h2>
            <p className="mt-1.5 max-w-2xl [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm leading-relaxed text-[#635749]">
              Inspect real validation stages, Grafana k6 throughput &amp; crash
              recovery logs, 5-role RBAC + JWT revocation guards, and IEEE
              829/730 audit ledgers directly inside the browser.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1F6E58]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Zero fabricated claims · Scope-labeled</span>
          </div>
        </div>

        <div className="mt-5">
          <HighlightTabs
            items={WORKBENCH_TABS}
            value={activeTab}
            onChange={setActiveTab}
            layoutId="qa-workbench-main-tabs"
            ariaLabel="QA Verification Workbenches"
            idPrefix="qa-lab"
            variant="folio"
            className="w-full sm:w-auto"
          />
        </div>
      </div>

      {/* Active Workbench Panel */}
      <div className="p-4 sm:p-6">
        {/* TAB 1: SEPSES 4-STAGE VALIDATION PIPELINE */}
        {activeTab === "sepses" && (
          <div
            role="tabpanel"
            id="qa-lab-panel-sepses"
            aria-labelledby="qa-lab-tab-sepses"
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <SlidingMetric
                label="Regression Suite"
                value={`${data.sepsesPipeline.summaryMetrics.totalTests} / ${data.sepsesPipeline.summaryMetrics.totalTests}`}
                sublabel={`Passing across ${data.sepsesPipeline.summaryMetrics.testModules} modules`}
                tone="verified"
              />
              <SlidingMetric
                label="PySHACL Conformance"
                value={`${data.sepsesPipeline.summaryMetrics.shaclConformancePct}%`}
                sublabel={`${data.sepsesPipeline.summaryMetrics.validatedDocs} / ${data.sepsesPipeline.summaryMetrics.validatedDocs} LLM-to-KG docs`}
                tone="verified"
              />
              <SlidingMetric
                label="Graph Scale"
                value={data.sepsesPipeline.summaryMetrics.triplesLabel}
                sublabel={`${data.sepsesPipeline.summaryMetrics.sourceCount} cybersecurity sources`}
                tone="walnut"
              />
              <SlidingMetric
                label="Alert Guards"
                value={data.sepsesPipeline.alertHttpCodes.join(" / ")}
                sublabel={`SMTP TLS on ${data.sepsesPipeline.monitoredEndpoint}`}
                tone="amber"
              />
            </div>

            {/* 4-Stage Stepper */}
            <div>
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#635749]">
                  Select Pipeline Stage to Inspect Verification Contract
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {data.sepsesPipeline.designPatterns.map((pattern) => (
                    <span
                      key={pattern}
                      className="border border-[#CFC6B8] bg-[#E7E1D6] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#4E3B2B]"
                    >
                      {pattern}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {data.sepsesPipeline.stages.map((stage) => {
                  const isSelected = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveStageId(stage.id)}
                      className={cn(
                        "flex flex-col items-start border p-3.5 text-left transition-colors cursor-pointer",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]",
                        isSelected
                          ? "border-[#4E3B2B] bg-[#4E3B2B] text-[#F1ECE2]"
                          : "border-[#CFC6B8] bg-[#F1ECE2] text-[#3E3328] hover:border-[#7A5A3E] hover:bg-[#E7E1D6]/70"
                      )}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={cn(
                            "font-mono text-xs font-semibold tabular-nums",
                            isSelected ? "text-[#DCC9AC]" : "text-[#7A5A3E]"
                          )}
                        >
                          STAGE {stage.stepNumber}
                        </span>
                        <span
                          className={cn(
                            "rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]",
                            stage.status === "PASS"
                              ? isSelected
                                ? "bg-[#1F6E58] text-[#F1ECE2]"
                                : "bg-[#1F6E58]/12 text-[#1F6E58]"
                              : isSelected
                                ? "bg-[#9A5B13] text-[#F1ECE2]"
                                : "bg-[#9A5B13]/14 text-[#9A5B13]"
                          )}
                        >
                          {stage.status}
                        </span>
                      </div>
                      <span className="mt-2 font-mono text-xs font-semibold">
                        {stage.name}
                      </span>
                      <span
                        className={cn(
                          "mt-1 font-mono text-[11px] leading-snug",
                          isSelected ? "text-[#E7E1D6]/90" : "text-[#635749]"
                        )}
                      >
                        {stage.telemetry}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Inspector + SMTP TLS Alert Simulator */}
            <FlatReveal className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="border border-[#CFC6B8] bg-[#F1ECE2] p-4 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CFC6B8] pb-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A5A3E]">
                      Stage {activeStage.stepNumber} Specification
                    </span>
                    <h3 className="font-mono text-sm font-semibold text-[#3E3328]">
                      {activeStage.name}
                    </h3>
                  </div>
                  <span className="border border-[#BDB2A0] bg-[#E7E1D6] px-2.5 py-1 font-mono text-[11px] text-[#4E3B2B]">
                    {activeStage.component}
                  </span>
                </div>

                <dl className="mt-3.5 space-y-3 text-sm">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#635749]">
                      Input
                    </dt>
                    <dd className="sm:col-span-3 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-[#3E3328]">
                      {activeStage.input}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#635749]">
                      Output
                    </dt>
                    <dd className="sm:col-span-3 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-[#3E3328]">
                      {activeStage.output}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#635749]">
                      Check Detail
                    </dt>
                    <dd className="sm:col-span-3 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-[#3E3328]">
                      {activeStage.checkDetail}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 border-t border-[#CFC6B8] pt-2.5 sm:grid-cols-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9A5B13]">
                      On Failure
                    </dt>
                    <dd className="sm:col-span-3 font-mono text-xs leading-relaxed text-[#4E3B2B]">
                      {activeStage.failureBehavior}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* /api/growth SMTP TLS Alert Probe Simulator */}
              <div className="flex flex-col justify-between border border-[#CFC6B8] bg-[#F1ECE2] p-4 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 border-b border-[#CFC6B8] pb-3">
                    <MailWarning
                      className="h-4 w-4 text-[#7A5A3E]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#3E3328]">
                      {data.sepsesPipeline.monitoredEndpoint} Alert Probe
                    </span>
                  </div>
                  <p className="mt-3 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs leading-relaxed text-[#635749]">
                    Simulate an upstream HTTP response code to inspect the
                    encrypted STARTTLS alert policy:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[200, ...data.sepsesPipeline.alertHttpCodes].map(
                      (code) => {
                        const isActive = simulatedHttpCode === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setSimulatedHttpCode(code)}
                            className={cn(
                              "rounded-[2px] border px-2.5 py-1.5 font-mono text-xs tabular-nums transition-colors cursor-pointer",
                              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]",
                              isActive
                                ? code === 200
                                  ? "border-[#1F6E58] bg-[#1F6E58] text-[#F1ECE2]"
                                  : "border-[#9A5B13] bg-[#9A5B13] text-[#F1ECE2]"
                                : "border-[#BDB2A0] bg-[#E7E1D6] text-[#3E3328] hover:border-[#7A5A3E]"
                            )}
                          >
                            HTTP {code}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "mt-4 border p-3 font-mono text-xs leading-relaxed",
                    isAlertTriggered
                      ? "border-[#9A5B13] bg-[#9A5B13]/10 text-[#4E3B2B]"
                      : "border-[#1F6E58]/50 bg-[#1F6E58]/10 text-[#1F6E58]"
                  )}
                >
                  {isAlertTriggered ? (
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-[#9A5B13]">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          SMTP TLS Alert Triggered · HTTP {simulatedHttpCode}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#3E3328]">
                        Probe failed on {data.sepsesPipeline.monitoredEndpoint}.
                        Daily checkpoint preserved; encrypted STARTTLS incident
                        dispatched to pipeline maintainers.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-[#1F6E58]">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>200 OK · Pipeline Healthy</span>
                      </div>
                      <p className="text-[11px] text-[#3E3328]">
                        Endpoint {data.sepsesPipeline.monitoredEndpoint}{" "}
                        responding cleanly. Differential sync &amp; daily
                        checkpoint verified.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </FlatReveal>
          </div>
        )}

        {/* TAB 2: K6 LOAD & CRASH RTO */}
        {activeTab === "k6" && (
          <div
            role="tabpanel"
            id="qa-lab-panel-k6"
            aria-labelledby="qa-lab-tab-k6"
            className="space-y-6"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <HighlightTabs
                items={k6Tabs}
                value={activeK6Id}
                onChange={setActiveK6Id}
                layoutId="qa-lab-k6-scenarios"
                ariaLabel="Grafana k6 Benchmark Scenarios"
                idPrefix="k6-scenario"
                variant="filter"
              />
              <span className="border border-[#1F6E58]/40 bg-[#1F6E58]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#1F6E58]">
                {activeK6Scenario.verdict}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <SlidingMetric
                label={
                  activeK6Scenario.id === "forced-crash-rto"
                    ? "Actual Crash RTO"
                    : "Throughput (RPS)"
                }
                value={
                  activeK6Scenario.id === "forced-crash-rto"
                    ? `${data.k6Benchmark.rtoRecovery.actualRtoSeconds.toFixed(3)}s`
                    : activeK6Scenario.rps !== null
                      ? `${activeK6Scenario.rps.toLocaleString("en-US")} req/s`
                      : "N/A"
                }
                sublabel={
                  activeK6Scenario.id === "forced-crash-rto"
                    ? `Total outage ${data.k6Benchmark.rtoRecovery.totalOutageSeconds}s vs <=${data.k6Benchmark.rtoRecovery.slaTargetSeconds}s SLA`
                    : `${activeK6Scenario.totalRequests.toLocaleString("en-US")} requests · ${activeK6Scenario.vus} VUs`
                }
                tone="verified"
              />
              <SlidingMetric
                label={
                  activeK6Scenario.id === "forced-crash-rto"
                    ? "SLA Headroom"
                    : "p95 Latency"
                }
                value={
                  activeK6Scenario.id === "forced-crash-rto"
                    ? `${((1 - data.k6Benchmark.rtoRecovery.actualRtoSeconds / data.k6Benchmark.rtoRecovery.slaTargetSeconds) * 100).toFixed(2)}%`
                    : activeK6Scenario.p95Ms !== null
                      ? `${activeK6Scenario.p95Ms.toFixed(2)} ms`
                      : "N/A"
                }
                sublabel={
                  activeK6Scenario.p99Ms !== null
                    ? `p99 ${activeK6Scenario.p99Ms.toFixed(2)} ms`
                    : "Sub-2ms tail latency under normal load"
                }
                tone="walnut"
              />
              <SlidingMetric
                label="Checks & Error Rate"
                value={`${activeK6Scenario.checksPassed}/${activeK6Scenario.checksTotal}`}
                sublabel={`${activeK6Scenario.errorRatePct.toFixed(2)}% HTTP failure rate`}
                tone="verified"
              />
              <SlidingMetric
                label="Peak Memory (cgroup v2)"
                value={`${activeK6Scenario.peakMemMiB.toFixed(2)} MiB`}
                sublabel={`Cap: ${data.k6Benchmark.quota.vcpu} / ${data.k6Benchmark.quota.memoryLimit}`}
                tone="default"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Scenario Observation + Crash RTO Box */}
              <div className="space-y-4 border border-[#CFC6B8] bg-[#F1ECE2] p-4 lg:col-span-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A5A3E]">
                    Verified Local Lab Log (`PPKD/evidence/`)
                  </span>
                  <h3 className="mt-1 font-mono text-sm font-semibold text-[#3E3328]">
                    {activeK6Scenario.label}
                  </h3>
                  <p className="mt-2 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-sm leading-relaxed text-[#635749]">
                    {activeK6Scenario.notes}
                  </p>
                </div>

                <div className="border border-[#BDB2A0] bg-[#E7E1D6]/75 p-3">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#4E3B2B]">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Forced Crash Chaos Drill</span>
                  </div>
                  <code className="mt-1.5 block overflow-x-auto bg-[#3E3328] px-2.5 py-2 font-mono text-xs text-[#F1ECE2]">
                    $ {data.k6Benchmark.rtoRecovery.triggerCommand}
                  </code>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 font-mono text-[11px]">
                    <div>
                      <span className="text-[#635749]">Actual RTO: </span>
                      <strong className="text-[#1F6E58] tabular-nums">
                        {data.k6Benchmark.rtoRecovery.actualRtoSeconds.toFixed(3)}s
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#635749]">SLA Target: </span>
                      <strong className="text-[#3E3328] tabular-nums">
                        &lt;={data.k6Benchmark.rtoRecovery.slaTargetSeconds}s
                      </strong>
                    </div>
                    <div className="col-span-2 text-[#635749]">
                      Tenant B Impact:{" "}
                      <span className="text-[#3E3328]">
                        {data.k6Benchmark.rtoRecovery.tenantBImpact}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Container Hardening Checklist */}
              <div className="border border-[#CFC6B8] bg-[#F1ECE2] p-4 lg:col-span-7">
                <div className="flex items-center justify-between gap-2 border-b border-[#CFC6B8] pb-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4 text-[#1F6E58]"
                      aria-hidden="true"
                    />
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#3E3328]">
                      Multi-Tenant Hardening &amp; Isolation Checklist
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#1F6E58] tabular-nums">
                    {data.k6Benchmark.hardeningChecklist.length}/
                    {data.k6Benchmark.hardeningChecklist.length} Verified
                  </span>
                </div>

                <ul className="mt-3 divide-y divide-[#CFC6B8]">
                  {data.k6Benchmark.hardeningChecklist.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6E58]"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="font-mono text-xs font-semibold text-[#3E3328]">
                            {item.control}
                          </div>
                          <div className="[font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs text-[#635749]">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                      <code className="shrink-0 self-start rounded-[2px] border border-[#BDB2A0] bg-[#E7E1D6] px-2 py-0.5 font-mono text-[11px] text-[#4E3B2B] sm:self-center">
                        {item.setting}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SIAKAD 5-ROLE RBAC MATRIX */}
        {activeTab === "rbac" && (
          <div
            role="tabpanel"
            id="qa-lab-panel-rbac"
            aria-labelledby="qa-lab-tab-rbac"
            className="space-y-5"
          >
            <div className="flex flex-col gap-4 border border-[#CFC6B8] bg-[#F1ECE2] p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A5A3E]">
                  Active Authenticated Principal (5-Role RBAC)
                </span>
                <HighlightTabs
                  items={rbacRoleTabs}
                  value={activeRole}
                  onChange={setActiveRole}
                  layoutId="qa-lab-rbac-roles"
                  ariaLabel="SIAKAD RBAC Roles"
                  idPrefix="siakad-role"
                  variant="filter"
                />
              </div>

              {/* Instant JWT Revocation Switch */}
              <div className="flex items-center justify-between gap-3 border border-[#BDB2A0] bg-[#E7E1D6]/70 px-3.5 py-2.5 lg:justify-end">
                <div>
                  <div className="font-mono text-xs font-semibold text-[#3E3328]">
                    Instant JWT Revocation
                  </div>
                  <div className="font-mono text-[11px] text-[#635749]">
                    {jwtRevoked
                      ? "jti revoked -> HTTP 401 enforced"
                      : "Active signed JWT session"}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={jwtRevoked}
                  aria-label="Simulate Instant JWT Revocation"
                  onClick={() => setJwtRevoked((prev) => !prev)}
                  className={cn(
                    "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]",
                    jwtRevoked
                      ? "border-[#9A5B13] bg-[#9A5B13]"
                      : "border-[#BDB2A0] bg-[#CFC6B8]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 rounded-full bg-[#F1ECE2] shadow-xs transition-transform",
                      jwtRevoked ? "translate-x-5.5" : "translate-x-1"
                    )}
                  />
                </button>
              </div>
            </div>

            {/* Active Role Scope & Auth Controls */}
            <div className="flex flex-col gap-3 border border-[#CFC6B8] bg-[#E7E1D6]/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono text-xs font-semibold text-[#4E3B2B]">
                  {activeRoleInfo.role} · {activeRoleInfo.privilegeLevel}
                </span>
                <p className="mt-0.5 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs text-[#635749]">
                  {activeRoleInfo.scope}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {data.siakadRbac.authMechanisms.map((mech) => (
                  <span
                    key={mech}
                    className="border border-[#BDB2A0] bg-[#F1ECE2] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-[#4E3B2B]"
                  >
                    {mech}
                  </span>
                ))}
              </div>
            </div>

            {/* Live Endpoint Policy Matrix */}
            <div className="overflow-x-auto border border-[#CFC6B8] bg-[#F1ECE2]">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#BDB2A0] bg-[#E7E1D6] font-mono text-[11px] uppercase tracking-[0.08em] text-[#635749]">
                    <th className="px-3.5 py-2.5">Endpoint</th>
                    <th className="px-3.5 py-2.5">Purpose &amp; Audit Guard</th>
                    <th className="px-3.5 py-2.5 text-right">
                      Simulated Outcome ({activeRole})
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CFC6B8]">
                  {data.siakadRbac.endpoints.map((endpoint) => {
                    const isAllowed = endpoint.allowedRoles.includes(activeRole);
                    const statusBadge = jwtRevoked
                      ? {
                          label: "401 REVOKED",
                          className:
                            "border-[#9A5B13] bg-[#9A5B13]/14 text-[#9A5B13]",
                          icon: (
                            <ShieldAlert
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ),
                        }
                      : isAllowed
                        ? {
                            label: "200 OK",
                            className:
                              "border-[#1F6E58]/50 bg-[#1F6E58]/12 text-[#1F6E58]",
                            icon: (
                              <CheckCircle2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ),
                          }
                        : {
                            label: "403 FORBIDDEN",
                            className:
                              "border-[#7A5A3E]/50 bg-[#7A5A3E]/12 text-[#7A5A3E]",
                            icon: (
                              <AlertTriangle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            ),
                          };

                    return (
                      <tr
                        key={endpoint.id}
                        className="transition-colors hover:bg-[#E7E1D6]/40"
                      >
                        <td className="px-3.5 py-3 align-top">
                          <div className="flex items-center gap-2 font-mono text-xs">
                            <span className="rounded-[2px] bg-[#4E3B2B] px-1.5 py-0.5 text-[10px] font-semibold text-[#F1ECE2]">
                              {endpoint.method}
                            </span>
                            <code className="font-medium text-[#3E3328]">
                              {endpoint.path}
                            </code>
                          </div>
                        </td>
                        <td className="px-3.5 py-3 align-top">
                          <div className="[font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs font-medium text-[#3E3328]">
                            {endpoint.purpose}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-[#635749]">
                            {endpoint.auditNote}
                          </div>
                        </td>
                        <td className="px-3.5 py-3 text-right align-top">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums",
                              statusBadge.className
                            )}
                          >
                            {statusBadge.icon}
                            <span>{statusBadge.label}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: PANENMAS IEEE 829/730 AUDIT */}
        {activeTab === "sqa" && (
          <div
            role="tabpanel"
            id="qa-lab-panel-sqa"
            aria-labelledby="qa-lab-tab-sqa"
            className="space-y-5"
          >
            {/* Honest Simulation Disclosure Banner */}
            <div className="flex flex-col gap-2 border border-[#9A5B13]/60 bg-[#9A5B13]/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <FileCheck2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9A5B13]"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#9A5B13]">
                    {data.panenmasSqa.disclosureLabel}
                  </div>
                  <p className="mt-0.5 [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs text-[#4E3B2B]">
                    Honest Scope Notice: Executable Jest backend suites (
                    {data.panenmasSqa.jestSuites.join(", ")}) and IEEE 829/730
                    plans are real repo artifacts; aggregate SQA KPIs below
                    represent a pre-release simulation audit.
                  </p>
                </div>
              </div>
              <span className="shrink-0 self-start rounded-[2px] border border-[#9A5B13] bg-[#F1ECE2] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9A5B13] sm:self-center">
                Simulation Audit
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <SlidingMetric
                label="Code Coverage"
                value={`${data.panenmasSqa.summaryMetrics.coveragePct}%`}
                sublabel={`${data.panenmasSqa.summaryMetrics.scenariosPassed}/${data.panenmasSqa.summaryMetrics.scenariosTotal} scenarios passed`}
                tone="amber"
              />
              <SlidingMetric
                label="Defect Removal (DRE)"
                value={`${data.panenmasSqa.summaryMetrics.drePct}%`}
                sublabel="Pre-release simulation benchmark"
                tone="amber"
              />
              <SlidingMetric
                label="Defect Density"
                value={`${data.panenmasSqa.summaryMetrics.defectDensityPerKloc}/KLOC`}
                sublabel="Across audited backend & UAT modules"
                tone="walnut"
              />
              <SlidingMetric
                label="Mean Time to Repair"
                value={`~${data.panenmasSqa.summaryMetrics.mttrHours}h`}
                sublabel="Simulated triage-to-fix MTTR"
                tone="default"
              />
            </div>

            {/* Filterable Module Defect Distribution Ledger */}
            <div className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <HighlightTabs
                  items={ledgerFilterTabs}
                  value={ledgerFilter}
                  onChange={setLedgerFilter}
                  layoutId="qa-lab-panenmas-ledger"
                  ariaLabel="Filter PanenMas SQA Module Ledger"
                  idPrefix="panenmas-ledger"
                  variant="filter"
                />
                <div className="flex flex-wrap gap-1.5">
                  {data.panenmasSqa.standards.map((std) => (
                    <span
                      key={std}
                      className="border border-[#CFC6B8] bg-[#E7E1D6] px-2 py-0.5 font-mono text-[10px] uppercase text-[#4E3B2B]"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto border border-[#CFC6B8] bg-[#F1ECE2]">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#BDB2A0] bg-[#E7E1D6] font-mono text-[11px] uppercase tracking-[0.08em] text-[#635749]">
                      <th className="px-3.5 py-2.5">Module &amp; Artifact</th>
                      <th className="px-3.5 py-2.5">Category</th>
                      <th className="px-3.5 py-2.5 text-right">Pass Rate</th>
                      <th className="px-3.5 py-2.5 text-right">
                        Defects Fixed
                      </th>
                      <th className="px-3.5 py-2.5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CFC6B8]">
                    {filteredLedgerRows.map((row) => (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-[#E7E1D6]/40"
                      >
                        <td className="px-3.5 py-3">
                          <div className="font-mono text-xs font-semibold text-[#3E3328]">
                            {row.module}
                          </div>
                          <div className="font-mono text-[11px] text-[#635749]">
                            {row.artifactRef}
                          </div>
                        </td>
                        <td className="px-3.5 py-3 font-mono text-xs text-[#4E3B2B]">
                          {row.category}
                        </td>
                        <td className="px-3.5 py-3 text-right font-mono text-xs tabular-nums text-[#3E3328]">
                          {row.passed}/{row.testCases}
                        </td>
                        <td className="px-3.5 py-3 text-right font-mono text-xs tabular-nums text-[#3E3328]">
                          {row.defectsFixed}/{row.defectsFound}{" "}
                          <span className="text-[10px] text-[#635749]">
                            ({row.severity})
                          </span>
                        </td>
                        <td className="px-3.5 py-3 text-right">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]",
                              row.status === "Resolved"
                                ? "border-[#1F6E58]/40 bg-[#1F6E58]/10 text-[#1F6E58]"
                                : "border-[#9A5B13]/50 bg-[#9A5B13]/12 text-[#9A5B13]"
                            )}
                          >
                            <Activity className="h-3 w-3" aria-hidden="true" />
                            <span>{row.status}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
