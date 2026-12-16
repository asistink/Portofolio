import { z } from "zod";

export const LOCKED_PROJECT_SLUGS = [
  "sepses-cskg-validation",
  "multitenant-lab-sandbox",
  "panenmas-sqa-suite",
  "siakad-rbac-security",
  "dysec-indekskos",
] as const;

export const PROJECT_CATEGORIES = [
  "QA & Load Testing",
  "API & Validation",
  "Security & RBAC",
  "Mobile & Full-Stack",
] as const;

export const SIAKAD_ROLES = [
  "Admin",
  "Kaprodi",
  "Mutu",
  "Lecturer",
  "Student",
] as const;

export const PANENMAS_LEDGER_CATEGORIES = [
  "Backend Service",
  "API Integration",
  "Prediction Engine",
  "Frontend & UAT",
] as const;

const FORBIDDEN_PROJECT_PATTERN = /\bnawa[\s-]?cakra\b/i;

const HttpsUrlSchema = z
  .string()
  .url("Must be a valid URL")
  .refine(
    (value) => {
      try {
        return new URL(value).protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "External URLs must use https://" }
  );

const PublicAssetPathSchema = z
  .string()
  .min(2)
  .refine((value) => value.startsWith("/"), {
    message: "Public asset path must start with '/'",
  });

const SlugSchema = z
  .string()
  .min(3)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case");

export const ProjectCategorySchema = z.enum(PROJECT_CATEGORIES);
export type ProjectCategory = z.infer<typeof ProjectCategorySchema>;
export type ProjectFilterCategory = "All" | ProjectCategory;

export const MetricKindSchema = z.enum(["verified", "simulation"]);
export type MetricKind = z.infer<typeof MetricKindSchema>;

export const HeroMetricSchema = z.object({
  id: z.string().min(1),
  value: z.string().min(1),
  label: z.string().min(1),
  detail: z.string().min(1),
  kind: MetricKindSchema,
  projectSlug: SlugSchema,
});
export type HeroMetric = z.infer<typeof HeroMetricSchema>;

export const ProfileSchema = z.object({
  fullName: z.string().min(1),
  shortName: z.string().min(1),
  roleTitle: z.string().min(1),
  headline: z.string().min(1),
  tagline: z.string().min(1),
  university: z.string().min(1),
  degree: z.string().min(1),
  semester: z.string().min(1),
  targetCompany: z.string().min(1),
  availability: z.string().min(1),
  location: z.string().min(1),
  email: z.string().email(),
  contactMailto: z
    .string()
    .regex(/^mailto:/, "Contact action must use a mailto: URI"),
  githubUrl: HttpsUrlSchema,
  linkedinUrl: HttpsUrlSchema,
  portraitPath: PublicAssetPathSchema,
  heroMetrics: z.array(HeroMetricSchema).length(4),
});
export type Profile = z.infer<typeof ProfileSchema>;

export const ProjectMetricSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  context: z.string().min(1),
  kind: MetricKindSchema,
});
export type ProjectMetric = z.infer<typeof ProjectMetricSchema>;

export const EvidenceArtifactSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  artifactType: z.enum([
    "test-suite",
    "benchmark-log",
    "security-audit",
    "contract-spec",
    "sqa-document",
  ]),
  sourceRef: z.string().min(1),
  language: z.enum([
    "bash",
    "python",
    "typescript",
    "json",
    "yaml",
    "log",
    "markdown",
  ]),
  summary: z.string().min(1),
  snippet: z.string().min(10),
  honestyBadge: z.enum([
    "Verified Artifact",
    "Local Lab Log",
    "Simulation Audit",
  ]),
});
export type EvidenceArtifact = z.infer<typeof EvidenceArtifactSchema>;

export const ProjectSchema = z
  .object({
    indexLabel: z.string().regex(/^\d{2}$/),
    shortTitle: z.string().min(1),
    slug: SlugSchema,
    title: z.string().min(1),
    subtitle: z.string().min(1),
    role: z.string().min(1),
    period: z.string().min(1),
    category: ProjectCategorySchema,
    summary: z.string().min(20),
    problemStatement: z.string().min(20),
    architectureOverview: z.string().min(20),
    qaStrategy: z.string().min(20),
    repoUrl: HttpsUrlSchema.nullable(),
    repoVisibilityNote: z.string().min(1).nullable(),
    liveUrl: HttpsUrlSchema.nullable(),
    secondaryRepoUrl: HttpsUrlSchema.nullable(),
    secondaryRepoLabel: z.string().min(1).nullable(),
    verificationLabel: z.enum([
      "verified-production",
      "verified-local-lab",
      "pre-release-simulation",
    ]),
    verificationNote: z.string().min(10),
    techStack: z.array(z.string().min(1)).min(2),
    metrics: z.array(ProjectMetricSchema).min(2),
    highlights: z.array(z.string().min(5)).min(3),
    evidenceArtifacts: z
      .array(EvidenceArtifactSchema)
      .min(1, "Each project must include at least one verifiable evidence artifact"),
  })
  .superRefine((project, ctx) => {
    // Enforce explicit visibility disclosure whenever source repository is private.
    if (project.repoUrl === null && !project.repoVisibilityNote) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["repoVisibilityNote"],
        message: "repoVisibilityNote is required when repoUrl is null",
      });
    }

    if (project.secondaryRepoUrl !== null && !project.secondaryRepoLabel) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["secondaryRepoLabel"],
        message: "secondaryRepoLabel is required when secondaryRepoUrl is set",
      });
    }

    const artifactIds = new Set<string>();
    for (const artifact of project.evidenceArtifacts) {
      if (artifactIds.has(artifact.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["evidenceArtifacts"],
          message: `Duplicate evidence artifact id: ${artifact.id}`,
        });
      }
      artifactIds.add(artifact.id);
    }
  });
export type Project = z.infer<typeof ProjectSchema>;

export const SkillItemSchema = z.object({
  name: z.string().min(1),
  proofRef: z.string().min(1),
  projectSlug: SlugSchema.optional(),
});
export type SkillItem = z.infer<typeof SkillItemSchema>;

export const SkillGroupSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  items: z.array(SkillItemSchema).min(3),
});
export type SkillGroup = z.infer<typeof SkillGroupSchema>;

export const ExperienceItemSchema = z.object({
  id: z.string().min(1),
  organization: z.string().min(1),
  role: z.string().min(1),
  period: z.string().min(1),
  location: z.string().min(1),
  summary: z.string().min(10),
  highlights: z.array(z.string().min(5)).min(2),
  relatedProjectSlug: SlugSchema.optional(),
});
export type ExperienceItem = z.infer<typeof ExperienceItemSchema>;

export const EducationSchema = z.object({
  institution: z.string().min(1),
  degree: z.string().min(1),
  period: z.string().min(1),
  status: z.string().min(1),
  location: z.string().min(1),
  focusAreas: z.array(z.string().min(1)).min(3),
});
export type Education = z.infer<typeof EducationSchema>;

export const SepsesStageSchema = z.object({
  id: z.string().min(1),
  stepNumber: z.string().regex(/^\d{2}$/),
  name: z.string().min(1),
  component: z.string().min(1),
  status: z.enum(["PASS", "GUARDED"]),
  input: z.string().min(1),
  output: z.string().min(1),
  checkDetail: z.string().min(1),
  failureBehavior: z.string().min(1),
  telemetry: z.string().min(1),
});
export type SepsesStage = z.infer<typeof SepsesStageSchema>;

export const SepsesPipelineWorkbenchSchema = z.object({
  summaryMetrics: z.object({
    totalTests: z.number().int().positive(),
    testModules: z.number().int().positive(),
    shaclConformancePct: z.number().min(0).max(100),
    validatedDocs: z.number().int().positive(),
    sourceCount: z.number().int().positive(),
    triplesLabel: z.string().min(1),
  }),
  designPatterns: z.array(z.string().min(1)).min(4),
  monitoredEndpoint: z.string().min(1),
  alertHttpCodes: z.array(z.number().int()).min(4),
  stages: z.array(SepsesStageSchema).length(4),
});
export type SepsesPipelineWorkbench = z.infer<typeof SepsesPipelineWorkbenchSchema>;

export const K6ScenarioSchema = z.object({
  id: z.enum(["baseline-idle", "normal-20vu", "stress-50vu", "forced-crash-rto"]),
  label: z.string().min(1),
  shortLabel: z.string().min(1),
  vus: z.number().int().nonnegative(),
  totalRequests: z.number().int().nonnegative(),
  rps: z.number().nonnegative().nullable(),
  p95Ms: z.number().nonnegative().nullable(),
  p99Ms: z.number().nonnegative().nullable(),
  errorRatePct: z.number().min(0).max(100),
  checksPassed: z.number().int().nonnegative(),
  checksTotal: z.number().int().nonnegative(),
  peakMemMiB: z.number().nonnegative(),
  verdict: z.string().min(1),
  notes: z.string().min(1),
});
export type K6Scenario = z.infer<typeof K6ScenarioSchema>;

export const HardeningControlSchema = z.object({
  id: z.string().min(1),
  control: z.string().min(1),
  setting: z.string().min(1),
  verified: z.boolean(),
  detail: z.string().min(1),
});
export type HardeningControl = z.infer<typeof HardeningControlSchema>;

export const K6BenchmarkWorkbenchSchema = z.object({
  quota: z.object({
    vcpu: z.string().min(1),
    memoryLimit: z.string().min(1),
    peakMemory: z.string().min(1),
    isolationSubnets: z.string().min(1),
  }),
  rtoRecovery: z.object({
    triggerCommand: z.string().min(1),
    actualRtoSeconds: z.number().positive(),
    totalOutageSeconds: z.number().positive(),
    slaTargetSeconds: z.number().positive(),
    tenantBImpact: z.string().min(1),
  }),
  scenarios: z.array(K6ScenarioSchema).length(4),
  hardeningChecklist: z.array(HardeningControlSchema).min(5),
});
export type K6BenchmarkWorkbench = z.infer<typeof K6BenchmarkWorkbenchSchema>;

export const SiakadRoleSchema = z.enum(SIAKAD_ROLES);
export type SiakadRole = z.infer<typeof SiakadRoleSchema>;

export const SiakadRoleInfoSchema = z.object({
  role: SiakadRoleSchema,
  scope: z.string().min(1),
  privilegeLevel: z.string().min(1),
});
export type SiakadRoleInfo = z.infer<typeof SiakadRoleInfoSchema>;

export const SiakadEndpointRuleSchema = z.object({
  id: z.string().min(1),
  method: z.enum(["GET", "POST", "PUT", "DELETE"]),
  path: z.string().min(1),
  purpose: z.string().min(1),
  allowedRoles: z.array(SiakadRoleSchema).min(1),
  auditNote: z.string().min(1),
});
export type SiakadEndpointRule = z.infer<typeof SiakadEndpointRuleSchema>;

export const SiakadRbacWorkbenchSchema = z.object({
  authMechanisms: z.array(z.string().min(1)).min(3),
  roles: z.array(SiakadRoleInfoSchema).length(5),
  endpoints: z.array(SiakadEndpointRuleSchema).min(5),
});
export type SiakadRbacWorkbench = z.infer<typeof SiakadRbacWorkbenchSchema>;

export const PanenmasLedgerCategorySchema = z.enum(PANENMAS_LEDGER_CATEGORIES);
export type PanenmasLedgerCategory = z.infer<typeof PanenmasLedgerCategorySchema>;

export const PanenmasModuleDefectRowSchema = z.object({
  id: z.string().min(1),
  module: z.string().min(1),
  category: PanenmasLedgerCategorySchema,
  testCases: z.number().int().positive(),
  passed: z.number().int().nonnegative(),
  defectsFound: z.number().int().nonnegative(),
  defectsFixed: z.number().int().nonnegative(),
  severity: z.enum(["Critical", "Major", "Minor"]),
  status: z.enum(["Resolved", "Mitigated"]),
  artifactRef: z.string().min(1),
});
export type PanenmasModuleDefectRow = z.infer<typeof PanenmasModuleDefectRowSchema>;

export const PanenmasSqaWorkbenchSchema = z.object({
  disclosureLabel: z.string().min(1),
  isSimulation: z.literal(true),
  summaryMetrics: z.object({
    coveragePct: z.number().min(0).max(100),
    drePct: z.number().min(0).max(100),
    defectDensityPerKloc: z.number().nonnegative(),
    mttrHours: z.number().positive(),
    scenariosPassed: z.number().int().nonnegative(),
    scenariosTotal: z.number().int().positive(),
  }),
  standards: z.array(z.string().min(1)).min(4),
  jestSuites: z.array(z.string().min(1)).min(2),
  moduleLedger: z.array(PanenmasModuleDefectRowSchema).min(4),
});
export type PanenmasSqaWorkbench = z.infer<typeof PanenmasSqaWorkbenchSchema>;

export const QAWorkbenchSchema = z.object({
  sepsesPipeline: SepsesPipelineWorkbenchSchema,
  k6Benchmark: K6BenchmarkWorkbenchSchema,
  siakadRbac: SiakadRbacWorkbenchSchema,
  panenmasSqa: PanenmasSqaWorkbenchSchema,
});
export type QAWorkbench = z.infer<typeof QAWorkbenchSchema>;

export const PortfolioDatasetSchema = z
  .object({
    profile: ProfileSchema,
    projects: z.array(ProjectSchema).length(5),
    skillGroups: z.array(SkillGroupSchema).length(3),
    experiences: z.array(ExperienceItemSchema).min(4),
    education: EducationSchema,
    qaWorkbench: QAWorkbenchSchema,
  })
  .superRefine((dataset, ctx) => {
    const seenSlugs = new Set<string>();
    for (let i = 0; i < dataset.projects.length; i++) {
      const slug = dataset.projects[i].slug;
      if (seenSlugs.has(slug)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["projects", i, "slug"],
          message: `Duplicate project slug detected: "${slug}"`,
        });
      }
      seenSlugs.add(slug);
    }

    // Guard against accidentally re-introducing excluded projects.
    const serialized = JSON.stringify(dataset);
    if (FORBIDDEN_PROJECT_PATTERN.test(serialized)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["projects"],
        message: "Excluded project reference (NawaCakra) is prohibited in portfolio data",
      });
    }
  });

export type PortfolioDataset = z.infer<typeof PortfolioDatasetSchema>;

export function validatePortfolioDataset(input: unknown): PortfolioDataset {
  return PortfolioDatasetSchema.parse(input);
}
