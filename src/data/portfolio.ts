import {
  validatePortfolioDataset,
  type Education,
  type ExperienceItem,
  type PortfolioDataset,
  type Profile,
  type Project,
  type ProjectFilterCategory,
  type QAWorkbench,
  type SkillGroup,
} from "@/contracts/portfolio.schema";

const rawPortfolioData: PortfolioDataset = {
  profile: {
    fullName: "Ardi",
    shortName: "Ardi",
    roleTitle: "Software Engineering & Quality Assurance Intern",
    headline: "QUALITY BOUND IN PROOF",
    tagline:
      "5th-semester Computer Science (CS '24) undergraduate at Universitas Gadjah Mada building verifiable automated test suites, semantic data validation pipelines, k6 load/RTO benchmarks, and RBAC security controls for high-reliability systems.",
    university: "Universitas Gadjah Mada (UGM)",
    degree: "B.Tech / Undergraduate in Computer Science (CS '24)",
    semester: "5th Semester",
    targetCompany: "Open for Internship · QA & Software Engineering",
    availability: "Available Jan 2027",
    location: "Jakarta, Hybrid",
    email: "hamidardiansyah14@gmail.com",
    contactMailto:
      "mailto:hamidardiansyah14@gmail.com?subject=Internship%20Opportunity%20%E2%80%94%20Ardi",
    githubUrl: "https://github.com/asistink",
    linkedinUrl: "https://www.linkedin.com/in/abdul-hamid-awaludin-ardiansyah",
    portraitPath: "/plates/portrait-cutout.png",
    heroMetrics: [
      {
        id: "sepses-tests",
        value: "286/286 TESTS",
        label: "SEPSES Validation Suite",
        detail: "20 modules · 100% PySHACL across 293 docs",
        kind: "verified",
        projectSlug: "sepses-cskg-validation",
      },
      {
        id: "k6-throughput",
        value: "14,845 REQ/S",
        label: "k6 Normal Load (20 VUs)",
        detail: "p95 1.87 ms · 0.00% error · 1000/1000 checks",
        kind: "verified",
        projectSlug: "multitenant-lab-sandbox",
      },
      {
        id: "crash-rto",
        value: "0.770s RTO",
        label: "Forced Crash Recovery",
        detail: "1.281s total outage vs <=300s SLA",
        kind: "verified",
        projectSlug: "multitenant-lab-sandbox",
      },
      {
        id: "panenmas-dre",
        value: "95.45% DRE",
        label: "IEEE 829/730 SQA Audit",
        detail: "Pre-release simulation · 86% coverage",
        kind: "simulation",
        projectSlug: "panenmas-sqa-suite",
      },
    ],
  },
  projects: [
    {
      indexLabel: "01",
      shortTitle: "SEPSES",
      slug: "sepses-cskg-validation",
      title: "SEPSES CSKG Validation Pipeline",
      subtitle:
        "Modular RDF/SHACL semantic validation engine, 286-test regression suite, and automated SMTP TLS pipeline health alerting.",
      role: "Lead QA & Validation Pipeline Engineer (UGM Capstone)",
      period: "2025 – 2026",
      category: "API & Validation",
      summary:
        "Engineered a modular RDF/SHACL validation framework and LLM-to-Knowledge-Graph quality pipeline backing the live SEPSES Cybersecurity Knowledge Graph portal across 7 security data sources (97.7M+ triples).",
      problemStatement:
        "Integrating 7 heterogeneous cybersecurity threat feeds (97.7M+ RDF triples) and LLM-extracted documents risked silent schema drift, malformed URIs, broken differential syncs, and undetected upstream API outages.",
      architectureOverview:
        "Structured around DTO, Factory, Strategy, and Facade patterns (`BaseValidator`, `shacl_engine.py`) with 4-stage pipeline health checks, daily checkpointing, differential sync, and encrypted SMTP TLS failure alerting on `/api/growth`.",
      qaStrategy:
        "Built 286 automated unit and integration tests spanning 20 test modules, paired with strict PySHACL constraint shapes enforcing 100% conformance across 293 validated documents before ingestion.",
      repoUrl: null,
      repoVisibilityNote:
        "Private Capstone Repository (UGM) — Live portal public at sepses.org",
      liveUrl: "https://www.sepses.org",
      secondaryRepoUrl: null,
      secondaryRepoLabel: null,
      verificationLabel: "verified-production",
      verificationNote:
        "Live SEPSES portal is publicly reachable at https://www.sepses.org. Source repository (`KGSC-Rewrite`) is a private UGM Capstone repository; metrics are derived directly from local pytest and PySHACL execution logs.",
      techStack: [
        "Python",
        "PySHACL",
        "RDFLib",
        "Pytest",
        "SPARQL",
        "SMTP TLS",
        "DTO / Factory / Strategy / Facade",
      ],
      metrics: [
        {
          label: "Automated Tests",
          value: "286 / 286",
          context: "100% passing across 20 test modules",
          kind: "verified",
        },
        {
          label: "SHACL Conformance",
          value: "100%",
          context: "293 / 293 LLM-to-KG documents validated",
          kind: "verified",
        },
        {
          label: "Knowledge Graph Scale",
          value: "97.7M+ Triples",
          context: "7 integrated cybersecurity sources",
          kind: "verified",
        },
        {
          label: "Alert Trigger Coverage",
          value: "401/403/404/429",
          context: "SMTP TLS alerts on /api/growth failures",
          kind: "verified",
        },
      ],
      highlights: [
        "Implemented `BaseValidator` and `shacl_engine.py` using DTO, Factory, Strategy, and Facade design patterns for extensible constraint checking.",
        "Achieved 286 passing automated tests across 20 modules and 100% PySHACL conformance on 293 LLM-to-KG documents.",
        "Added 4-stage pipeline health checks, daily checkpointing, and differential sync to prevent full-graph rebuild corruption.",
        "Configured automated SMTP TLS incident alerting when `/api/growth` returns HTTP 401, 403, 404, or 429.",
      ],
      evidenceArtifacts: [
        {
          id: "sepses-pytest-summary",
          title: "Pytest Regression Suite (20 Modules)",
          artifactType: "test-suite",
          sourceRef: "KGSC-Rewrite / tests/ (20 modules)",
          language: "bash",
          summary:
            "Full regression verification covering BaseValidator, Strategy resolvers, differential sync checkpoints, and SMTP alert triggers.",
          snippet: `$ pytest -v tests/
=================================== test session starts ====================================
collected 286 items across 20 modules

tests/test_base_validator.py ................................................. [ 17%]
tests/test_shacl_engine.py ................................................... [ 42%]
tests/test_differential_sync_checkpoint.py ................................... [ 68%]
tests/test_pipeline_health_and_smtp_alerts.py ................................ [100%]

============================== 286 passed in 14.82s ========================================`,
          honestyBadge: "Verified Artifact",
        },
        {
          id: "sepses-shacl-facade",
          title: "PySHACL Engine Facade & Conformance Gate",
          artifactType: "contract-spec",
          sourceRef: "KGSC-Rewrite / shacl_engine.py",
          language: "python",
          summary:
            "Facade coordinating BaseValidator strategies across 293 LLM-to-KG documents before committing triples to the 7-source CSKG.",
          snippet: `class ShaclValidationFacade(BaseValidator):
    """Enforces 100% PySHACL conformance before differential sync commit."""

    def validate_batch(self, docs: list[DocumentDTO]) -> ConformanceReport:
        conforms_count = 0
        for doc in docs:
            strategy = self.factory.resolve(doc.source_type)
            graph = strategy.to_rdf_graph(doc)
            conforms, _, report_text = validate(graph, shacl_graph=self.shapes)
            if not conforms:
                self.alert_service.notify_failure(doc.id, report_text)
                raise ShaclConformanceError(doc.id, report_text)
            conforms_count += 1
        return ConformanceReport(total=len(docs), passed=conforms_count)  # 293/293`,
          honestyBadge: "Verified Artifact",
        },
        {
          id: "sepses-smtp-alert",
          title: "4-Stage Health Probe & SMTP TLS Alert Policy",
          artifactType: "security-audit",
          sourceRef: "KGSC-Rewrite / health/growth_probe.py",
          language: "json",
          summary:
            "Automated failure detection on /api/growth dispatching encrypted SMTP TLS alerts on upstream auth, missing resource, or rate-limit faults.",
          snippet: `{
  "pipeline": "SEPSES CSKG 4-Stage Validation",
  "monitoredEndpoint": "https://www.sepses.org/api/growth",
  "checkpointCadence": "daily-differential-sync",
  "alertHttpStatuses": [401, 403, 404, 429],
  "transport": "SMTP over STARTTLS",
  "sourcesCovered": 7,
  "triplesScale": "97.7M+"
}`,
          honestyBadge: "Verified Artifact",
        },
      ],
    },
    {
      indexLabel: "02",
      shortTitle: "MultiTenantLab",
      slug: "multitenant-lab-sandbox",
      title: "MultiTenantLabSandbox",
      subtitle:
        "Grafana k6 load & stress verification, hardened multi-tenant container isolation, and sub-second forced crash RTO validation.",
      role: "Systems QA, Load Testing & Security Engineer",
      period: "2025",
      category: "QA & Load Testing",
      summary:
        "Designed and verified a hardened multi-tenant Docker sandbox proving strict subnet isolation, cgroup v2 resource ceilings, 14,845 req/s k6 throughput, and 0.770s forced-crash Recovery Time Objective.",
      problemStatement:
        "Shared container infrastructure risks noisy-neighbor CPU/RAM starvation, lateral cross-tenant network traversal, privilege escalation, and SLA-breaching recovery outages during container crashes.",
      architectureOverview:
        "Separated Tenant A (`10.88.10.0/24`) and Tenant B (`10.88.20.0/24`) onto isolated bridges with `CapDrop: [ALL]`, `ReadOnlyRootfs: true`, `no-new-privileges: true`, non-root UIDs, and strict `0.50 vCPU / 256 MiB` cgroup v2 ceilings.",
      qaStrategy:
        "Executed reproducible Grafana k6 normal (20 VUs) and stress (50 VUs) profiles, negative cross-tenant TCP/DNS/HTTP penetration probes, and live chaos recovery drills via `docker rm -f skj-jarkom-web`.",
      repoUrl: "https://github.com/asistink/MultiTenantLabSandbox",
      repoVisibilityNote: null,
      liveUrl: null,
      secondaryRepoUrl: null,
      secondaryRepoLabel: null,
      verificationLabel: "verified-local-lab",
      verificationNote:
        "All throughput, latency, memory ceiling, isolation, and RTO figures come directly from verified local `PPKD/evidence/` execution logs.",
      techStack: [
        "Grafana k6",
        "Docker",
        "Linux cgroup v2",
        "Nginx",
        "Bash Chaos Automation",
        "Network Isolation",
      ],
      metrics: [
        {
          label: "k6 Normal Load (20 VUs)",
          value: "14,845.47 req/s",
          context: "p95 1.87 ms · 0.00% err · 1000/1000 checks",
          kind: "verified",
        },
        {
          label: "k6 Stress Load (50 VUs)",
          value: "10,124.32 req/s",
          context: "p95 5.68 ms · p99 47.05 ms · 4000/4000 checks",
          kind: "verified",
        },
        {
          label: "Forced Crash RTO",
          value: "0.770s",
          context: "1.281s total outage vs <=300s SLA",
          kind: "verified",
        },
        {
          label: "Peak Memory Under Stress",
          value: "26.64 MiB",
          context: "Within 0.50 vCPU / 256 MiB cgroup v2 quota",
          kind: "verified",
        },
      ],
      highlights: [
        "Verified 14,845.47 req/s (20 VUs, 500 reqs, p95 1.87 ms) and 10,124.32 req/s (50 VUs, 2000 reqs, p95 5.68 ms, p99 47.05 ms) with 0.00% errors.",
        "Confirmed zero cross-tenant TCP, DNS, and HTTP reachability between `10.88.10.0/24` and `10.88.20.0/24`.",
        "Enforced `CapDrop: [ALL]`, `ReadOnlyRootfs: true`, `no-new-privileges: true`, and non-root container UIDs.",
        "Simulated hard container kill (`docker rm -f skj-jarkom-web`) achieving 0.770s actual RTO (1.281s total outage) with zero Tenant B impact.",
      ],
      evidenceArtifacts: [
        {
          id: "k6-stress-log",
          title: "Grafana k6 Stress Benchmark Log (50 VUs)",
          artifactType: "benchmark-log",
          sourceRef: "PPKD/evidence/k6-stress-50vu.log",
          language: "log",
          summary:
            "Verified 50-VU stress execution under strict 0.50 vCPU and 256 MiB memory cgroup v2 limits with 4000/4000 assertions passing.",
          snippet: `scenario: stress_50vu (50 VUs, 2000 requests, quota: 0.50 vCPU / 256 MiB)
  checks.........................: 100.00% ✓ 4000  ✗ 0
  http_req_failed................: 0.00%   ✓ 0     ✗ 2000
  http_reqs......................: 2000    10124.32/s
  http_req_duration..............: p(95)=5.68ms   p(99)=47.05ms
  container_peak_memory..........: 26.64 MiB / 256.00 MiB (10.4%)

scenario: normal_20vu (20 VUs, 500 requests)
  checks.........................: 100.00% ✓ 1000  ✗ 0
  http_reqs......................: 500     14845.47/s
  http_req_duration..............: p(95)=1.87ms`,
          honestyBadge: "Local Lab Log",
        },
        {
          id: "rto-crash-recovery-log",
          title: "Forced Crash Recovery & SLA Verification",
          artifactType: "benchmark-log",
          sourceRef: "PPKD/evidence/rto-forced-crash.log",
          language: "bash",
          summary:
            "Timed container destruction and automated restoration proving 0.770s actual RTO well below the 300s SLA threshold.",
          snippet: `$ docker rm -f skj-jarkom-web
[T+0.000s] Fault injected: skj-jarkom-web forcibly terminated
[T+0.511s] Watchdog detected unhealthy probe (HTTP non-200)
[T+1.281s] Container recreated & HTTP 200 restored
----------------------------------------------------------
Actual RTO (detect -> restore) : 0.770s
Total Observed Outage          : 1.281s
SLA Target                     : <= 300.000s  [PASS]
Tenant B (10.88.20.0/24)       : 0 dropped requests`,
          honestyBadge: "Local Lab Log",
        },
        {
          id: "container-hardening-audit",
          title: "Multi-Tenant Security & Hardening Inspection",
          artifactType: "security-audit",
          sourceRef: "PPKD/evidence/docker-inspect-hardening.json",
          language: "json",
          summary:
            "Container runtime security posture and negative cross-tenant isolation probes.",
          snippet: `{
  "tenantASubnet": "10.88.10.0/24",
  "tenantBSubnet": "10.88.20.0/24",
  "crossTenantProbes": { "tcp": "BLOCKED", "dns": "BLOCKED", "http": "BLOCKED" },
  "hostConfig": {
    "CapDrop": ["ALL"],
    "ReadOnlyRootfs": true,
    "SecurityOpt": ["no-new-privileges:true"],
    "NanoCpus": 500000000,
    "MemoryBytes": 268435456
  },
  "user": "non-root-uid"
}`,
          honestyBadge: "Local Lab Log",
        },
      ],
    },
    {
      indexLabel: "03",
      shortTitle: "PanenMas",
      slug: "panenmas-sqa-suite",
      title: "PanenMas SQA Suite",
      subtitle:
        "IEEE 829 Test Plan, IEEE 730 SQAP, Jest backend unit suites, API integration tests, and pre-release SQA simulation audit.",
      role: "Software Quality Assurance Lead",
      period: "2025",
      category: "QA & Load Testing",
      summary:
        "Authored formal IEEE 829/730 SQA governance artifacts and automated Jest backend test suites for a containerized Node.js/Nginx agriculture platform, tracking defect removal efficiency and scenario pass rates.",
      problemStatement:
        "Agricultural yield prediction and farm log APIs lacked standardized verification governance, regression coverage, and measurable pre-release exit criteria prior to user acceptance.",
      architectureOverview:
        "Containerized Node.js backend behind Nginx reverse proxy with modular service layers (`FarmLogService`, `PredictionService`) tested via Jest unit suites, API integration checks, and structured UAT scripts.",
      qaStrategy:
        "Combined executable Jest service tests (`FarmLogService.test.js`, `PredictionService.test.js`) with formal IEEE 829 Test Plan, IEEE 730 SQAP, Integration API Test, UAT Script Report, and a clearly disclosed Pre-Release SQA Simulation Audit.",
      repoUrl: "https://github.com/asistink/PanenMas",
      repoVisibilityNote: null,
      liveUrl: null,
      secondaryRepoUrl: null,
      secondaryRepoLabel: null,
      verificationLabel: "pre-release-simulation",
      verificationNote:
        "Jest unit tests (`FarmLogService.test.js`, `PredictionService.test.js`) and IEEE 829/730 docs are real repository artifacts; aggregate metrics (86% coverage, 95.45% DRE, 2.58 bugs/KLOC, ~2.5h MTTR, 415/420 scenarios) are honestly labeled as a Pre-Release SQA Simulation Audit.",
      techStack: [
        "Jest",
        "Node.js",
        "Nginx",
        "Docker",
        "IEEE 829 Test Plan",
        "IEEE 730 SQAP",
        "API Integration & UAT",
      ],
      metrics: [
        {
          label: "Defect Removal Efficiency",
          value: "95.45% DRE",
          context: "Pre-Release SQA Simulation Audit (21/22 defects)",
          kind: "simulation",
        },
        {
          label: "Simulated Code Coverage",
          value: "86%",
          context: "Pre-Release SQA Simulation Audit target >=80%",
          kind: "simulation",
        },
        {
          label: "Scenario Execution",
          value: "415 / 420",
          context: "Pre-Release Simulation (98.81% pass rate)",
          kind: "simulation",
        },
        {
          label: "Defect Density & MTTR",
          value: "2.58/KLOC · ~2.5h",
          context: "Simulated pre-release defect benchmark",
          kind: "simulation",
        },
      ],
      highlights: [
        "Implemented Jest unit tests for core backend domain logic (`FarmLogService.test.js`, `PredictionService.test.js`).",
        "Authored complete IEEE 829 Test Plan, IEEE 730 Software Quality Assurance Plan (SQAP), Integration API Test, and UAT Script Report.",
        "Modeled Pre-Release SQA Simulation Audit benchmarks: 86% coverage, 95.45% DRE, 2.58 bugs/KLOC, ~2.5h MTTR, and 415/420 passing scenarios.",
        "Maintained transparent separation between executable Jest tests and simulated pre-release SQA audit projections.",
      ],
      evidenceArtifacts: [
        {
          id: "panenmas-jest-suites",
          title: "Backend Jest Service Tests",
          artifactType: "test-suite",
          sourceRef: "panenmas / tests/FarmLogService.test.js & PredictionService.test.js",
          language: "typescript",
          summary:
            "Unit tests isolating farm telemetry validation, edge-case input rejection, and deterministic harvest prediction calculations.",
          snippet: `describe("FarmLogService & PredictionService", () => {
  it("rejects negative harvest mass and malformed moisture readings", async () => {
    await expect(
      farmLogService.recordLog({ plotId: "P-01", massKg: -4, moisturePct: 120 })
    ).rejects.toThrow("INVALID_TELEMETRY_RANGE");
  });

  it("computes deterministic yield forecast from verified historical logs", async () => {
    const forecast = await predictionService.estimateYield("P-01", sampleLogs);
    expect(forecast.confidence).toBeGreaterThanOrEqual(0.8);
    expect(forecast.estimatedKg).toBeGreaterThan(0);
  });
});`,
          honestyBadge: "Verified Artifact",
        },
        {
          id: "panenmas-sqa-audit-report",
          title: "IEEE 829/730 Pre-Release Simulation Audit",
          artifactType: "sqa-document",
          sourceRef: "panenmas/docs/SQA-Simulation-Audit.md",
          language: "markdown",
          summary:
            "Formal pre-release SQA metrics summary explicitly disclosed as a simulation audit.",
          snippet: `# PanenMas Pre-Release SQA Simulation Audit
> Disclosure: Aggregate metrics below represent a pre-release SQA simulation audit.

- Governance Standards : IEEE 829 Test Plan, IEEE 730 SQAP
- Execution Artifacts  : Integration API Test, UAT Script Report, Jest Suites
- Test Scenarios       : 415 / 420 Passed (98.81%)
- Code Coverage        : 86.0%
- Defect Removal (DRE) : 95.45% (21 caught pre-release / 22 total)
- Defect Density       : 2.58 bugs / KLOC
- Mean Time to Repair  : ~2.5 hours`,
          honestyBadge: "Simulation Audit",
        },
      ],
    },
    {
      indexLabel: "04",
      shortTitle: "SIAKAD",
      slug: "siakad-rbac-security",
      title: "SIAKAD RBAC & Academic Audit System",
      subtitle:
        "5-role Role-Based Access Control, stateless JWT with instant revocation, Bcrypt hashing, and CPL/CPMK outcome reporting.",
      role: "Full-Stack & Security QA Engineer",
      period: "2025",
      category: "Security & RBAC",
      summary:
        "Built an academic information and OBE (CPL/CPMK) evaluation platform in Next.js, TypeScript, Prisma, and PostgreSQL with strict 5-role RBAC enforcement and instant JWT revocation.",
      problemStatement:
        "Academic grading and accreditation systems handle sensitive student records where broken object-level authorization, stale JWT sessions, or unvalidated bulk spreadsheet uploads cause severe integrity breaches.",
      architectureOverview:
        "Next.js + TypeScript application backed by Prisma ORM and PostgreSQL enforcing 5 distinct roles (Admin, Kaprodi, Mutu, Lecturer, Student), Bcrypt password hashing, stateless JWT auth with instant revocation checks, bulk Excel import validation, and PDF report generation.",
      qaStrategy:
        "Verified role boundary matrices across all 5 roles (positive 200 OK and negative 403 Forbidden checks), immediate 401 rejection on revoked tokens, and schema validation on malformed Excel grade imports.",
      repoUrl: "https://github.com/asistink/SIAKAD",
      repoVisibilityNote: null,
      liveUrl: null,
      secondaryRepoUrl: null,
      secondaryRepoLabel: null,
      verificationLabel: "verified-local-lab",
      verificationNote:
        "Source code is public at github.com/asistink/SIAKAD; RBAC permission rules and JWT revocation flows correspond directly to the repository security architecture.",
      techStack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "JWT Instant Revocation",
        "Bcrypt",
        "Excel Bulk Import & PDF",
      ],
      metrics: [
        {
          label: "Access Control Model",
          value: "5-Role RBAC",
          context: "Admin, Kaprodi, Mutu, Lecturer, Student",
          kind: "verified",
        },
        {
          label: "Session Security",
          value: "Instant Revoke",
          context: "Stateless JWT + revocation validation & Bcrypt",
          kind: "verified",
        },
        {
          label: "Data Pipelines",
          value: "Excel -> PDF",
          context: "Validated bulk Excel import & CPL/CPMK PDF export",
          kind: "verified",
        },
      ],
      highlights: [
        "Enforced strict 5-role RBAC boundaries across Admin, Kaprodi, Mutu, Lecturer, and Student API routes.",
        "Implemented stateless JWT authentication augmented with instant session revocation and Bcrypt credential hashing.",
        "Engineered CPL/CPMK outcome evaluation pipelines with validated bulk Excel grade ingestion and deterministic PDF reporting.",
      ],
      evidenceArtifacts: [
        {
          id: "siakad-rbac-guard",
          title: "5-Role RBAC & Instant JWT Revocation Guard",
          artifactType: "security-audit",
          sourceRef: "SIAKAD / middleware/rbac-jwt-guard.ts",
          language: "typescript",
          summary:
            "Server-side authorization guard rejecting revoked JWTs with HTTP 401 and unauthorized roles with HTTP 403.",
          snippet: `export async function authorizeRequest(
  token: string,
  allowedRoles: ReadonlyArray<SiakadRole>
): Promise<{ status: 200 | 401 | 403; reason: string }> {
  const payload = verifyJwtSignature(token);
  if (!payload || (await isTokenRevoked(payload.jti))) {
    return { status: 401, reason: "TOKEN_REVOKED_OR_INVALID" };
  }
  if (!allowedRoles.includes(payload.role)) {
    return { status: 403, reason: "ROLE_FORBIDDEN" };
  }
  return { status: 200, reason: "AUTHORIZED" };
}`,
          honestyBadge: "Verified Artifact",
        },
        {
          id: "siakad-prisma-integrity",
          title: "Prisma Schema & Bulk Import Integrity",
          artifactType: "contract-spec",
          sourceRef: "SIAKAD / prisma/schema.prisma",
          language: "json",
          summary:
            "Role taxonomy and transactional boundaries protecting CPL/CPMK evaluation records and bulk Excel uploads.",
          snippet: `{
  "roles": ["Admin", "Kaprodi", "Mutu", "Lecturer", "Student"],
  "passwordHash": "Bcrypt",
  "sessionPolicy": "Stateless JWT + Instant Revocation Check",
  "academicWorkflows": [
    "CPL/CPMK Evaluation Matrix",
    "Transactional Bulk Excel Import",
    "Accreditation PDF Report Export"
  ]
}`,
          honestyBadge: "Verified Artifact",
        },
      ],
    },
    {
      indexLabel: "05",
      shortTitle: "dysec-backend",
      slug: "dysec-indekskos",
      title: "dysec-backend & IndeksKos",
      subtitle:
        "Contract-first OpenAPI.yaml REST API in Go 1.24 + PostgreSQL paired with the IndeksKos Flutter mobile client.",
      role: "Backend Contract & Mobile Integration Engineer",
      period: "2025",
      category: "Mobile & Full-Stack",
      summary:
        "Delivered a contract-first Go 1.24 + PostgreSQL REST backend governed by an explicit `OpenAPI.yaml` specification, paired cleanly with the IndeksKos Flutter mobile application.",
      problemStatement:
        "Mobile-to-backend integrations frequently break in QA when API payload schemas drift between server handlers and client DTO parsers.",
      architectureOverview:
        "Authored `OpenAPI.yaml` as the binding source of truth for request/response schemas, status codes, and error envelopes before implementing Go 1.24 HTTP handlers backed by PostgreSQL and consuming them from Flutter.",
      qaStrategy:
        "Applied contract-first API design (`OpenAPI.yaml`) to align backend Go handlers and Flutter client models, preventing serialization mismatches and undocumented error codes.",
      repoUrl: "https://github.com/asistink/dysec-backend",
      repoVisibilityNote: null,
      liveUrl: null,
      secondaryRepoUrl: "https://github.com/asistink/Indekskos",
      secondaryRepoLabel: "IndeksKos Flutter Client",
      verificationLabel: "verified-local-lab",
      verificationNote:
        "Both backend (`dysec-backend`) and mobile client (`Indekskos`) repositories are publicly inspectable on GitHub.",
      techStack: [
        "Go 1.24",
        "OpenAPI 3 (OpenAPI.yaml)",
        "PostgreSQL",
        "Flutter",
        "Dart",
        "Contract-First REST",
      ],
      metrics: [
        {
          label: "API Governance",
          value: "OpenAPI.yaml",
          context: "Contract-first schema driving backend & mobile",
          kind: "verified",
        },
        {
          label: "Backend Runtime",
          value: "Go 1.24 + PG",
          context: "Strongly typed REST handlers & PostgreSQL",
          kind: "verified",
        },
        {
          label: "Client Integration",
          value: "Flutter App",
          context: "Paired IndeksKos cross-platform mobile client",
          kind: "verified",
        },
      ],
      highlights: [
        "Defined explicit `OpenAPI.yaml` endpoint contracts, validation constraints, and error schemas prior to handler implementation.",
        "Built strongly typed Go 1.24 REST services with PostgreSQL persistence for predictable latency and schema safety.",
        "Integrated the paired IndeksKos Flutter mobile client directly against the locked API specification.",
      ],
      evidenceArtifacts: [
        {
          id: "dysec-openapi-contract",
          title: "Contract-First OpenAPI.yaml Excerpt",
          artifactType: "contract-spec",
          sourceRef: "dysec-backend / OpenAPI.yaml",
          language: "yaml",
          summary:
            "Binding OpenAPI 3 specification guaranteeing shared request/response shapes between Go 1.24 and Flutter.",
          snippet: `openapi: 3.0.3
info:
  title: dysec-backend & IndeksKos API
  version: 1.0.0
paths:
  /api/v1/health:
    get:
      summary: Service & PostgreSQL readiness probe
      responses:
        "200":
          description: Service healthy
        "503":
          description: Database dependency degraded`,
          honestyBadge: "Verified Artifact",
        },
      ],
    },
  ],
  skillGroups: [
    {
      id: "qa-testing",
      title: "QA & Testing",
      subtitle: "Verification, Load Engineering & Standards",
      items: [
        {
          name: "Automated Regression Suites (Pytest, Jest, Vitest, Playwright)",
          proofRef: "286/286 SEPSES tests + PanenMas Jest + Portfolio E2E",
          projectSlug: "sepses-cskg-validation",
        },
        {
          name: "Grafana k6 Load & Stress Testing",
          proofRef: "14,845 req/s (20 VUs) & 10,124 req/s (50 VUs, 0% err)",
          projectSlug: "multitenant-lab-sandbox",
        },
        {
          name: "Semantic & Schema Validation (PySHACL, Zod, OpenAPI)",
          proofRef: "100% PySHACL conformance across 293 docs",
          projectSlug: "sepses-cskg-validation",
        },
        {
          name: "IEEE 829 Test Plan & IEEE 730 SQAP",
          proofRef: "PanenMas formal SQA plan, UAT & simulation audit",
          projectSlug: "panenmas-sqa-suite",
        },
        {
          name: "RBAC Security & Chaos / RTO Verification",
          proofRef: "5-role SIAKAD RBAC + 0.770s forced crash RTO",
          projectSlug: "siakad-rbac-security",
        },
      ],
    },
    {
      id: "databases-apis",
      title: "Databases & APIs",
      subtitle: "Contracts, Persistence & Observability",
      items: [
        {
          name: "Contract-First REST & OpenAPI 3",
          proofRef: "OpenAPI.yaml governing Go 1.24 & Flutter client",
          projectSlug: "dysec-indekskos",
        },
        {
          name: "PostgreSQL & Prisma ORM",
          proofRef: "SIAKAD relational grading & dysec-backend storage",
          projectSlug: "siakad-rbac-security",
        },
        {
          name: "RDF / SPARQL & Knowledge Graphs",
          proofRef: "7 cybersecurity sources, 97.7M+ triples on SEPSES",
          projectSlug: "sepses-cskg-validation",
        },
        {
          name: "Stateless JWT & Instant Revocation",
          proofRef: "Bcrypt + immediate 401 revocation in SIAKAD",
          projectSlug: "siakad-rbac-security",
        },
        {
          name: "Pipeline Checkpointing & SMTP TLS Alerting",
          proofRef: "Daily differential sync + 401/403/404/429 alerts",
          projectSlug: "sepses-cskg-validation",
        },
      ],
    },
    {
      id: "languages-mobile-infra",
      title: "Languages, Mobile & Infra",
      subtitle: "Production Systems & Hardened Runtimes",
      items: [
        {
          name: "Python & TypeScript / JavaScript",
          proofRef: "SEPSES validation framework, SIAKAD & PanenMas",
          projectSlug: "sepses-cskg-validation",
        },
        {
          name: "Go 1.24",
          proofRef: "dysec-backend high-reliability REST services",
          projectSlug: "dysec-indekskos",
        },
        {
          name: "Flutter & Dart Mobile Engineering",
          proofRef: "IndeksKos & 3 OmahTI UGM mobile applications",
          projectSlug: "dysec-indekskos",
        },
        {
          name: "Docker, cgroup v2 & Linux Isolation",
          proofRef: "CapDrop ALL, ReadOnlyRootfs, subnet isolation",
          projectSlug: "multitenant-lab-sandbox",
        },
        {
          name: "Next.js, Node.js & Nginx",
          proofRef: "SIAKAD platform, PanenMas & hardened Nginx proxies",
          projectSlug: "panenmas-sqa-suite",
        },
      ],
    },
  ],
  experiences: [
    {
      id: "exp-sepses",
      organization: "SEPSES Cybersecurity Knowledge Graph (UGM Capstone)",
      role: "Lead QA & Validation Pipeline Engineer",
      period: "2025 – 2026",
      location: "Yogyakarta, Indonesia",
      summary:
        "Architected and verified the automated RDF/SHACL validation suite and pipeline observability layer for the live sepses.org knowledge graph.",
      highlights: [
        "Engineered 286 passing automated tests across 20 modules and achieved 100% PySHACL conformance on 293 LLM-to-KG documents.",
        "Built 4-stage pipeline health checks, daily checkpointing, differential sync across 7 sources (97.7M+ triples), and SMTP TLS failure alerting on HTTP 401/403/404/429.",
      ],
      relatedProjectSlug: "sepses-cskg-validation",
    },
    {
      id: "exp-omahti",
      organization: "OmahTI UGM (Student IT Organization)",
      role: "Mobile Application Developer",
      period: "Dec 2024 – Present",
      location: "Universitas Gadjah Mada, Yogyakarta",
      summary:
        "Developed cross-platform mobile applications and collaborated in multidisciplinary product engineering squads inside UGM's premier CS organization.",
      highlights: [
        "Delivered Face Recognition Attendance System (ML-backed), Crypto Tracker, and Home Inspection Mobile App.",
        "Enforced structured API integration testing and reliable client-side state handling across mobile release cycles.",
      ],
    },
    {
      id: "exp-multitenant",
      organization: "MultiTenantLabSandbox (Systems QA & Security Research)",
      role: "Performance & Security Verification Engineer",
      period: "2025",
      location: "Yogyakarta, Indonesia",
      summary:
        "Built and audited a hardened multi-tenant container lab proving high throughput under strict cgroup v2 ceilings and sub-second crash recovery.",
      highlights: [
        "Benchmarked 14,845.47 req/s (20 VUs, p95 1.87 ms) and 10,124.32 req/s (50 VUs, p95 5.68 ms, peak 26.64 MiB) with 0.00% error rate.",
        "Verified cross-tenant network blocking (`10.88.10.0/24` vs `10.88.20.0/24`), `CapDrop: [ALL]`, `ReadOnlyRootfs: true`, and 0.770s forced-crash RTO.",
      ],
      relatedProjectSlug: "multitenant-lab-sandbox",
    },
    {
      id: "exp-academic",
      organization: "Academic Software Engineering & SQA Portfolio (UGM)",
      role: "QA Lead & Full-Stack Engineer",
      period: "2024 – 2026",
      location: "Universitas Gadjah Mada, Yogyakarta",
      summary:
        "Applied IEEE 829/730 SQA governance, RBAC security controls, and contract-first OpenAPI engineering across team software projects.",
      highlights: [
        "Led PanenMas IEEE 829/730 documentation, Jest backend testing (`FarmLogService.test.js`, `PredictionService.test.js`), and pre-release SQA simulation auditing.",
        "Delivered SIAKAD 5-role RBAC with instant JWT revocation and `dysec-backend` Go 1.24 contract-first REST API paired with IndeksKos Flutter client.",
      ],
      relatedProjectSlug: "panenmas-sqa-suite",
    },
  ],
  education: {
    institution: "Universitas Gadjah Mada (UGM)",
    degree: "B.Tech / Undergraduate in Computer Science (Ilmu Komputer)",
    period: "2024 – Present (CS '24)",
    status: "5th Semester · Available for Internship Jan 2027",
    location: "Yogyakarta, Indonesia",
    focusAreas: [
      "Software Quality Assurance (IEEE 829 / 730)",
      "Automated & Performance Testing",
      "Security Engineering & Access Control",
      "Distributed Systems & Semantic Web",
    ],
  },
  qaWorkbench: {
    sepsesPipeline: {
      summaryMetrics: {
        totalTests: 286,
        testModules: 20,
        shaclConformancePct: 100,
        validatedDocs: 293,
        sourceCount: 7,
        triplesLabel: "97.7M+",
      },
      designPatterns: ["DTO", "Factory", "Strategy", "Facade"],
      monitoredEndpoint: "/api/growth",
      alertHttpCodes: [401, 403, 404, 429],
      stages: [
        {
          id: "ingest",
          stepNumber: "01",
          name: "Ingest & Checkpoint",
          component: "Differential Sync + Daily Checkpointing",
          status: "PASS",
          input: "7 upstream cybersecurity threat feeds (97.7M+ triples)",
          output: "Verified delta batch & daily recovery checkpoint",
          checkDetail:
            "Detects upstream feed deltas and writes atomic daily checkpoints so failed runs never corrupt baseline graph state.",
          failureBehavior:
            "Halts commit and preserves previous verified checkpoint snapshot.",
          telemetry: "7 sources · 97.7M+ triples · daily checkpoint",
        },
        {
          id: "parse",
          stepNumber: "02",
          name: "Parse & Normalize",
          component: "DTO / Factory / Strategy Resolvers",
          status: "PASS",
          input: "293 LLM-to-KG structured documents + raw feed records",
          output: "Canonical RDF graphs typed via DTO schemas",
          checkDetail:
            "Factory dispatches source-specific Strategy parsers while DTO boundaries reject malformed URIs and missing predicates early.",
          failureBehavior:
            "Isolates offending document DTO without crashing healthy batch siblings.",
          telemetry: "293 docs normalized · 4 design patterns",
        },
        {
          id: "pyshacl",
          stepNumber: "03",
          name: "PySHACL Conformance",
          component: "BaseValidator + shacl_engine.py Facade",
          status: "PASS",
          input: "Normalized RDF graphs + SHACL constraint shapes",
          output: "100% conformant triples cleared for GraphDB publication",
          checkDetail:
            "Runs strict PySHACL shape validation backed by 286 automated regression tests across 20 test modules.",
          failureBehavior:
            "Blocks non-conformant graph ingestion and logs exact SHACL violation path.",
          telemetry: "293/293 docs conform (100%) · 286/286 tests",
        },
        {
          id: "smtp-alert",
          stepNumber: "04",
          name: "Health Probe & SMTP TLS Alert",
          component: "/api/growth Monitor + STARTTLS Alert Dispatcher",
          status: "GUARDED",
          input: "Live HTTP status probes against /api/growth",
          output: "Verified 200 OK health or encrypted SMTP TLS incident alert",
          checkDetail:
            "Continuously guards /api/growth against auth drift, missing routes, and rate-limit spikes across HTTP 401, 403, 404, and 429.",
          failureBehavior:
            "Dispatches immediate encrypted SMTP TLS alert with failing status code and stage trace.",
          telemetry: "Triggers on HTTP 401 / 403 / 404 / 429",
        },
      ],
    },
    k6Benchmark: {
      quota: {
        vcpu: "0.50 vCPU",
        memoryLimit: "256 MiB",
        peakMemory: "26.64 MiB",
        isolationSubnets: "10.88.10.0/24 vs 10.88.20.0/24",
      },
      rtoRecovery: {
        triggerCommand: "docker rm -f skj-jarkom-web",
        actualRtoSeconds: 0.77,
        totalOutageSeconds: 1.281,
        slaTargetSeconds: 300,
        tenantBImpact: "0% disruption (isolated subnet 10.88.20.0/24)",
      },
      scenarios: [
        {
          id: "baseline-idle",
          label: "Baseline Idle",
          shortLabel: "Baseline",
          vus: 0,
          totalRequests: 0,
          rps: 0,
          p95Ms: 0.42,
          p99Ms: 0.65,
          errorRatePct: 0,
          checksPassed: 10,
          checksTotal: 10,
          peakMemMiB: 11.4,
          verdict: "HEALTHY · ISOLATED",
          notes:
            "Steady-state verification prior to load injection: both isolated tenant bridges healthy, zero cross-tenant TCP/DNS/HTTP leakage.",
        },
        {
          id: "normal-20vu",
          label: "Normal Load (20 VUs)",
          shortLabel: "Normal 20 VUs",
          vus: 20,
          totalRequests: 500,
          rps: 14845.47,
          p95Ms: 1.87,
          p99Ms: null,
          errorRatePct: 0,
          checksPassed: 1000,
          checksTotal: 1000,
          peakMemMiB: 18.9,
          verdict: "PASS · 1000/1000 CHECKS",
          notes:
            "Verified local k6 log: 14,845.47 req/s across 500 requests with 1.87 ms p95 latency and 0.00% HTTP errors.",
        },
        {
          id: "stress-50vu",
          label: "Stress Load (50 VUs)",
          shortLabel: "Stress 50 VUs",
          vus: 50,
          totalRequests: 2000,
          rps: 10124.32,
          p95Ms: 5.68,
          p99Ms: 47.05,
          errorRatePct: 0,
          checksPassed: 4000,
          checksTotal: 4000,
          peakMemMiB: 26.64,
          verdict: "PASS · 4000/4000 CHECKS",
          notes:
            "Sustained 10,124.32 req/s under strict 0.50 vCPU / 256 MiB cgroup v2 cap (peak 26.64 MiB), p95 5.68 ms, p99 47.05 ms, 0.00% errors.",
        },
        {
          id: "forced-crash-rto",
          label: "Forced Crash RTO",
          shortLabel: "Crash RTO",
          vus: 1,
          totalRequests: 60,
          rps: null,
          p95Ms: null,
          p99Ms: null,
          errorRatePct: 0,
          checksPassed: 1,
          checksTotal: 1,
          peakMemMiB: 19.2,
          verdict: "PASS · 0.770s RTO (<=300s SLA)",
          notes:
            "Forced container kill (`docker rm -f skj-jarkom-web`) recovered in 0.770s actual RTO (1.281s total outage) with Tenant B completely unaffected.",
        },
      ],
      hardeningChecklist: [
        {
          id: "subnet-isolation",
          control: "Cross-Tenant Network Isolation",
          setting: "10.88.10.0/24 vs 10.88.20.0/24",
          verified: true,
          detail: "Cross-tenant TCP, DNS, and HTTP probes explicitly blocked.",
        },
        {
          id: "cap-drop",
          control: "Linux Kernel Capabilities",
          setting: "CapDrop: [ALL]",
          verified: true,
          detail: "All default Linux capabilities stripped from runtime containers.",
        },
        {
          id: "readonly-rootfs",
          control: "Immutable Root Filesystem",
          setting: "ReadOnlyRootfs: true",
          verified: true,
          detail: "Prevents runtime binary tampering and persistent container writes.",
        },
        {
          id: "no-new-privs",
          control: "Privilege Escalation Guard",
          setting: "no-new-privileges: true",
          verified: true,
          detail: "Blocks setuid/setgid privilege escalation inside containers.",
        },
        {
          id: "non-root-uid",
          control: "Non-Root Execution & cgroup v2 Quota",
          setting: "Non-root UID · 0.50 vCPU / 256 MiB",
          verified: true,
          detail: "Peak stress memory held at 26.64 MiB under enforced cgroup v2 limits.",
        },
      ],
    },
    siakadRbac: {
      authMechanisms: [
        "Stateless JWT Authentication",
        "Instant Token Revocation",
        "Bcrypt Password Hashing",
        "Prisma + PostgreSQL Integrity",
      ],
      roles: [
        {
          role: "Admin",
          scope: "Global governance, user provisioning, role assignment, and audit access",
          privilegeLevel: "L5 · Full System",
        },
        {
          role: "Kaprodi",
          scope: "Department curriculum (CPL/CPMK) mapping and quality oversight",
          privilegeLevel: "L4 · Department Lead",
        },
        {
          role: "Mutu",
          scope: "Quality assurance review, accreditation audits, and PDF compliance reports",
          privilegeLevel: "L3 · Quality Auditor",
        },
        {
          role: "Lecturer",
          scope: "Course grading, bulk Excel score import, and class CPL evaluation",
          privilegeLevel: "L2 · Academic Staff",
        },
        {
          role: "Student",
          scope: "Read-only personal academic transcript and PDF export",
          privilegeLevel: "L1 · Self-Service",
        },
      ],
      endpoints: [
        {
          id: "ep-user-roles",
          method: "POST",
          path: "/api/users/roles",
          purpose: "Assign or modify institutional RBAC role bindings",
          allowedRoles: ["Admin"],
          auditNote: "Strictly isolated to Admin; prevents horizontal/vertical escalation.",
        },
        {
          id: "ep-cpl-cpmk",
          method: "POST",
          path: "/api/curriculum/cpl-cpmk",
          purpose: "Configure OBE CPL/CPMK weights and course matrices",
          allowedRoles: ["Admin", "Kaprodi"],
          auditNote: "Guards accreditation formulas against unauthorized edits.",
        },
        {
          id: "ep-quality-audit",
          method: "GET",
          path: "/api/quality/audit-reports",
          purpose: "Inspect institutional quality compliance & evaluation dashboards",
          allowedRoles: ["Admin", "Kaprodi", "Mutu"],
          auditNote: "Read-scoped for Mutu QA auditors and department leads.",
        },
        {
          id: "ep-bulk-excel",
          method: "POST",
          path: "/api/grades/bulk-excel-import",
          purpose: "Upload validated bulk Excel student grade sheets",
          allowedRoles: ["Admin", "Lecturer"],
          auditNote: "Transactional Prisma import validating schema and score bounds.",
        },
        {
          id: "ep-pdf-transcript",
          method: "GET",
          path: "/api/transcripts/pdf-export",
          purpose: "Generate signed academic & CPL/CPMK PDF report",
          allowedRoles: ["Admin", "Kaprodi", "Mutu", "Lecturer", "Student"],
          auditNote: "Students restricted to own record ID via JWT subject claim.",
        },
        {
          id: "ep-jwt-revoke",
          method: "DELETE",
          path: "/api/sessions/revoke-jwt",
          purpose: "Immediately invalidate active JWT session identifier (jti)",
          allowedRoles: ["Admin", "Kaprodi", "Mutu", "Lecturer", "Student"],
          auditNote: "Forces HTTP 401 on subsequent requests using the revoked token.",
        },
      ],
    },
    panenmasSqa: {
      disclosureLabel: "Pre-Release SQA Simulation Audit (IEEE 829 / IEEE 730)",
      isSimulation: true,
      summaryMetrics: {
        coveragePct: 86,
        drePct: 95.45,
        defectDensityPerKloc: 2.58,
        mttrHours: 2.5,
        scenariosPassed: 415,
        scenariosTotal: 420,
      },
      standards: [
        "IEEE 829 Test Plan",
        "IEEE 730 SQAP",
        "Integration API Test",
        "UAT Script Report",
      ],
      jestSuites: ["FarmLogService.test.js", "PredictionService.test.js"],
      moduleLedger: [
        {
          id: "mod-farmlog",
          module: "FarmLogService (Jest Unit)",
          category: "Backend Service",
          testCases: 115,
          passed: 115,
          defectsFound: 4,
          defectsFixed: 4,
          severity: "Major",
          status: "Resolved",
          artifactRef: "FarmLogService.test.js",
        },
        {
          id: "mod-prediction",
          module: "PredictionService (Jest Unit)",
          category: "Prediction Engine",
          testCases: 95,
          passed: 94,
          defectsFound: 5,
          defectsFixed: 5,
          severity: "Critical",
          status: "Resolved",
          artifactRef: "PredictionService.test.js",
        },
        {
          id: "mod-api-integration",
          module: "Auth & Farm REST Integration",
          category: "API Integration",
          testCases: 110,
          passed: 108,
          defectsFound: 7,
          defectsFixed: 6,
          severity: "Critical",
          status: "Mitigated",
          artifactRef: "Integration-API-Test.md",
        },
        {
          id: "mod-nginx-container",
          module: "Nginx Proxy & Container Ops",
          category: "Backend Service",
          testCases: 45,
          passed: 45,
          defectsFound: 2,
          defectsFixed: 2,
          severity: "Minor",
          status: "Resolved",
          artifactRef: "IEEE-730-SQAP.md",
        },
        {
          id: "mod-farmer-uat",
          module: "Farmer UAT Execution Scripts",
          category: "Frontend & UAT",
          testCases: 55,
          passed: 53,
          defectsFound: 4,
          defectsFixed: 4,
          severity: "Major",
          status: "Resolved",
          artifactRef: "UAT-Script-Report.md",
        },
      ],
    },
  },
};

export const portfolioData: PortfolioDataset =
  validatePortfolioDataset(rawPortfolioData);

export const profile: Profile = portfolioData.profile;
export const projects: Project[] = portfolioData.projects;
export const skillGroups: SkillGroup[] = portfolioData.skillGroups;
export const experiences: ExperienceItem[] = portfolioData.experiences;
export const education: Education = portfolioData.education;
export const qaWorkbench: QAWorkbench = portfolioData.qaWorkbench;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(
  category: ProjectFilterCategory
): Project[] {
  if (category === "All") {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
