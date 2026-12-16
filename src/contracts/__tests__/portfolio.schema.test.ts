import { describe, expect, it } from "vitest";
import {
  LOCKED_PROJECT_SLUGS,
  PROJECT_CATEGORIES,
  PortfolioDatasetSchema,
  ProjectSchema,
  validatePortfolioDataset,
} from "@/contracts/portfolio.schema";
import {
  getProjectBySlug,
  getProjectsByCategory,
  portfolioData,
  projects,
  profile,
  qaWorkbench,
  skillGroups,
  experiences,
  education,
} from "@/data/portfolio";

describe("Portfolio data contracts and verified dataset", () => {
  it("validates the live portfolio dataset against PortfolioDatasetSchema", () => {
    const parsed = validatePortfolioDataset(portfolioData);
    expect(parsed.profile.fullName).toBe("Ardi");
    expect(JSON.stringify(parsed.profile)).not.toContain("BCA Digital");
    expect(parsed.profile.email).toBe("hamidardiansyah14@gmail.com");
    expect(parsed.profile.contactMailto).toMatch(
      /^mailto:hamidardiansyah14@gmail\.com/
    );
    expect("cvPdfPath" in parsed.profile).toBe(false);
    expect(JSON.stringify(parsed.profile).toLowerCase()).not.toContain(".pdf");
    expect(parsed.profile.portraitPath).toBe("/plates/portrait-cutout.png");
    expect(parsed.projects).toHaveLength(5);
  });

  it("contains all 5 locked project slugs in exact order and excludes NawaCakra", () => {
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toEqual([
      "sepses-cskg-validation",
      "multitenant-lab-sandbox",
      "panenmas-sqa-suite",
      "siakad-rbac-security",
      "dysec-indekskos",
    ]);
    expect(slugs).toEqual([...LOCKED_PROJECT_SLUGS]);

    const serialized = JSON.stringify(portfolioData).toLowerCase();
    expect(serialized).not.toContain("nawacakra");
    expect(serialized).not.toContain("nawa-cakra");
    expect(serialized).not.toContain("nawa cakra");
  });

  it("rejects datasets containing NawaCakra anywhere in project metadata", () => {
    const mutated = structuredClone(portfolioData);
    mutated.projects[0] = {
      ...mutated.projects[0],
      title: "NawaCakra Forbidden Entry",
    };

    const result = PortfolioDatasetSchema.safeParse(mutated);
    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map((i) => i.message).join(" | ");
      expect(messages.toLowerCase()).toContain("nawacakra");
    }
  });

  it("rejects duplicate project slugs", () => {
    const mutated = structuredClone(portfolioData);
    mutated.projects[1] = {
      ...mutated.projects[1],
      slug: mutated.projects[0].slug,
    };

    const result = PortfolioDatasetSchema.safeParse(mutated);
    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map((i) => i.message).join(" | ");
      expect(messages.toLowerCase()).toContain("duplicate");
    }
  });

  it("rejects invalid or non-HTTPS URLs in project links and profile links", () => {
    const badProject = structuredClone(projects[1]);
    badProject.repoUrl = "javascript:alert(1)";
    expect(ProjectSchema.safeParse(badProject).success).toBe(false);

    const httpProject = structuredClone(projects[1]);
    httpProject.repoUrl = "http://github.com/asistink/MultiTenantLabSandbox";
    expect(ProjectSchema.safeParse(httpProject).success).toBe(false);

    const badProfileDataset = structuredClone(portfolioData);
    badProfileDataset.profile.githubUrl = "not-a-url";
    expect(PortfolioDatasetSchema.safeParse(badProfileDataset).success).toBe(false);

    const badContactDataset = structuredClone(portfolioData);
    badContactDataset.profile.contactMailto = "https://example.com/cv.pdf";
    expect(PortfolioDatasetSchema.safeParse(badContactDataset).success).toBe(false);
  });

  it("requires at least one evidence artifact per project", () => {
    const noEvidenceProject = structuredClone(projects[0]);
    noEvidenceProject.evidenceArtifacts = [];

    const result = ProjectSchema.safeParse(noEvidenceProject);
    expect(result.success).toBe(false);

    for (const project of projects) {
      expect(project.evidenceArtifacts.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("enforces honest private-repo visibility note when repoUrl is null", () => {
    const sepses = getProjectBySlug("sepses-cskg-validation");
    expect(sepses).toBeDefined();
    expect(sepses?.repoUrl).toBeNull();
    expect(sepses?.repoVisibilityNote).toBe(
      "Private Capstone Repository (UGM) — Live portal public at sepses.org"
    );
    expect(sepses?.liveUrl).toBe("https://www.sepses.org");

    const invalidPrivate = structuredClone(sepses!);
    invalidPrivate.repoVisibilityNote = null;
    expect(ProjectSchema.safeParse(invalidPrivate).success).toBe(false);
  });

  it("preserves exact verified metrics from PRODUCT.md across all flagship projects", () => {
    expect(qaWorkbench.sepsesPipeline.summaryMetrics).toMatchObject({
      totalTests: 286,
      testModules: 20,
      shaclConformancePct: 100,
      validatedDocs: 293,
      sourceCount: 7,
      triplesLabel: "97.7M+",
    });
    expect(qaWorkbench.sepsesPipeline.stages).toHaveLength(4);
    expect(qaWorkbench.sepsesPipeline.alertHttpCodes).toEqual([401, 403, 404, 429]);

    const normal = qaWorkbench.k6Benchmark.scenarios.find((s) => s.id === "normal-20vu");
    const stress = qaWorkbench.k6Benchmark.scenarios.find((s) => s.id === "stress-50vu");
    expect(normal?.rps).toBe(14845.47);
    expect(normal?.p95Ms).toBe(1.87);
    expect(normal?.checksPassed).toBe(1000);
    expect(stress?.rps).toBe(10124.32);
    expect(stress?.p95Ms).toBe(5.68);
    expect(stress?.p99Ms).toBe(47.05);
    expect(stress?.checksPassed).toBe(4000);
    expect(qaWorkbench.k6Benchmark.rtoRecovery.actualRtoSeconds).toBe(0.77);
    expect(qaWorkbench.k6Benchmark.rtoRecovery.totalOutageSeconds).toBe(1.281);
    expect(qaWorkbench.k6Benchmark.rtoRecovery.slaTargetSeconds).toBe(300);

    expect(qaWorkbench.siakadRbac.roles.map((r) => r.role)).toEqual([
      "Admin",
      "Kaprodi",
      "Mutu",
      "Lecturer",
      "Student",
    ]);

    expect(qaWorkbench.panenmasSqa.isSimulation).toBe(true);
    expect(qaWorkbench.panenmasSqa.summaryMetrics).toMatchObject({
      coveragePct: 86,
      drePct: 95.45,
      defectDensityPerKloc: 2.58,
      mttrHours: 2.5,
      scenariosPassed: 415,
      scenariosTotal: 420,
    });

    const ledgerTotal = qaWorkbench.panenmasSqa.moduleLedger.reduce(
      (sum, row) => sum + row.testCases,
      0
    );
    const ledgerPassed = qaWorkbench.panenmasSqa.moduleLedger.reduce(
      (sum, row) => sum + row.passed,
      0
    );
    expect(ledgerTotal).toBe(420);
    expect(ledgerPassed).toBe(415);
  });

  it("supports lookup helpers and populates every project filter category", () => {
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();
    expect(getProjectsByCategory("All")).toHaveLength(5);

    for (const category of PROJECT_CATEGORIES) {
      const matched = getProjectsByCategory(category);
      expect(matched.length).toBeGreaterThanOrEqual(1);
      for (const project of matched) {
        expect(project.category).toBe(category);
      }
    }

    expect(skillGroups).toHaveLength(3);
    expect(experiences.length).toBeGreaterThanOrEqual(4);
    expect(education.institution).toContain("Universitas Gadjah Mada");
    expect(profile.heroMetrics).toHaveLength(4);
  });
});
