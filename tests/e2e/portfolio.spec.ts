import { expect, test, type Page } from "@playwright/test";

const LOCKED_PROJECT_SLUGS = [
  "sepses-cskg-validation",
  "multitenant-lab-sandbox",
  "panenmas-sqa-suite",
  "siakad-rbac-security",
  "dysec-indekskos",
] as const;

const REMOVED_CV_PDF_PATH = "/cv/Abdul_Hamid_IT_QA_CV.pdf";
const CONTACT_EMAIL = "hamidardiansyah14@gmail.com";
const PORTRAIT_PATH_FRAGMENT = "/plates/portrait-cutout.png";

interface ErrorMonitor {
  consoleErrors: string[];
  pageErrors: string[];
  failedResponses: string[];
  assertClean: () => void;
}

function attachErrorMonitor(page: Page): ErrorMonitor {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedResponses: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  page.on("response", (response) => {
    const url = response.url();
    if (url.startsWith("http://127.0.0.1") && response.status() >= 400) {
      failedResponses.push(`${response.status()} ${url}`);
    }
  });

  return {
    consoleErrors,
    pageErrors,
    failedResponses,
    assertClean: () => {
      expect(
        pageErrors,
        `Unexpected uncaught page errors: ${pageErrors.join(" | ")}`
      ).toEqual([]);
      expect(
        consoleErrors,
        `Unexpected console.error logs: ${consoleErrors.join(" | ")}`
      ).toEqual([]);
      expect(
        failedResponses,
        `Unexpected HTTP >= 400 static responses: ${failedResponses.join(" | ")}`
      ).toEqual([]);
    },
  };
}

async function assertNoHorizontalOverflow(page: Page, routeLabel: string) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  expect(
    metrics.scrollWidth,
    `Horizontal overflow detected on ${routeLabel}: scrollWidth (${metrics.scrollWidth}) > clientWidth (${metrics.clientWidth})`
  ).toBeLessThanOrEqual(metrics.clientWidth);
}

test.describe("Ardi Engineering & QA Portfolio E2E", () => {
  test("landing page renders cleanly, exposes privacy-safe Contact Me mailto CTA, blocks public CV PDF, loads portrait cutout, and excludes NawaCakra", async ({
    page,
    request,
  }) => {
    const monitor = attachErrorMonitor(page);

    const response = await page.goto("/", { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);

    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // Ensure excluded project and removed target branding never appear on the landing page
    const bodyText = await page.evaluate(() => document.body.innerText);
    expect(bodyText.toLowerCase()).not.toContain("nawacakra");
    expect(bodyText.toLowerCase()).not.toContain("bca digital");

    // Verify public CV PDF is intentionally NOT hosted (HTTP 404)
    const cvResponse = await request.get(REMOVED_CV_PDF_PATH);
    expect(cvResponse.status()).toBe(404);

    // Verify primary Contact Me CTA links to mailto:hamidardiansyah14@gmail.com without download attribute
    const contactCta = page
      .getByRole("main")
      .getByRole("link", { name: /contact me/i })
      .first();
    await expect(contactCta).toBeVisible();
    const contactHref = await contactCta.getAttribute("href");
    expect(contactHref).toMatch(
      new RegExp(`^mailto:${CONTACT_EMAIL.replace(/\./g, "\\.")}`)
    );
    expect(await contactCta.getAttribute("download")).toBeNull();

    // Verify zero .pdf links are publicly exposed on the landing page
    const exposedPdfLinks = await page.evaluate(() =>
      Array.from(document.querySelectorAll("a[href]"))
        .map((anchor) => anchor.getAttribute("href") ?? "")
        .filter((href) => /\.pdf(?:$|[?#])/i.test(href))
    );
    expect(
      exposedPdfLinks,
      `Public .pdf links must not be exposed: ${exposedPdfLinks.join(", ")}`
    ).toEqual([]);

    // Verify cutout portrait image loads cleanly with naturalWidth > 0
    const portrait = page
      .locator(`img[src*="${PORTRAIT_PATH_FRAGMENT}"]`)
      .first();
    await expect(portrait).toBeAttached();
    await expect
      .poll(async () =>
        portrait.evaluate((img: HTMLImageElement) => ({
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        }))
      )
      .toEqual({
        complete: true,
        naturalWidth: expect.any(Number),
      });

    const portraitDimensions = await portrait.evaluate(
      (img: HTMLImageElement) => ({
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      })
    );
    expect(portraitDimensions.complete).toBe(true);
    expect(portraitDimensions.naturalWidth).toBeGreaterThan(0);
    expect(portraitDimensions.naturalHeight).toBeGreaterThan(0);

    // Verify every visible <img> on the landing page loaded cleanly
    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("img"))
        .filter((img) => {
          const style = window.getComputedStyle(img);
          return style.display !== "none" && style.visibility !== "hidden";
        })
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src") ?? "(no-src)");
    });
    expect(
      brokenImages,
      `Broken images detected: ${brokenImages.join(", ")}`
    ).toEqual([]);

    await assertNoHorizontalOverflow(page, "/");
    monitor.assertClean();
  });

  test("Interactive QA Workbench switches cleanly across SEPSES, k6, RBAC, and IEEE 829/730 tabs", async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.goto("/", { waitUntil: "networkidle" });

    const workbenchTablist = page.getByRole("tablist", {
      name: /qa verification workbenches/i,
    });
    await workbenchTablist.scrollIntoViewIfNeeded();
    await expect(workbenchTablist).toBeVisible();

    // Tab 1: SEPSES 4-Stage Validation Pipeline (default active)
    const sepsesTab = workbenchTablist.getByRole("tab", { name: /sepses/i });
    await expect(sepsesTab).toHaveAttribute("aria-selected", "true");
    const sepsesPanel = page.locator("#qa-lab-panel-sepses");
    await expect(sepsesPanel).toBeVisible();
    await expect(sepsesPanel).toContainText(/286/);
    await expect(sepsesPanel).toContainText(/293/);
    await expect(sepsesPanel).toContainText(/97\.7M\+/i);

    // Tab 2: k6 Load & Crash RTO
    const k6Tab = workbenchTablist.getByRole("tab", { name: /k6/i });
    await k6Tab.click();
    await expect(k6Tab).toHaveAttribute("aria-selected", "true");
    const k6Panel = page.locator("#qa-lab-panel-k6");
    await expect(k6Panel).toBeVisible();
    await expect(k6Panel).toContainText(/14,845/);
    await expect(k6Panel).toContainText(/0\.770s/);

    // Switch k6 scenario sub-tab to Stress 50 VUs if available
    const stressSubTab = k6Panel.getByRole("tab", { name: /stress/i });
    if ((await stressSubTab.count()) > 0) {
      await stressSubTab.first().click();
      await expect(stressSubTab.first()).toHaveAttribute(
        "aria-selected",
        "true"
      );
      await expect(k6Panel).toContainText(/10,124/);
    }

    // Tab 3: SIAKAD 5-Role RBAC Matrix
    const rbacTab = workbenchTablist.getByRole("tab", { name: /rbac/i });
    await rbacTab.click();
    await expect(rbacTab).toHaveAttribute("aria-selected", "true");
    const rbacPanel = page.locator("#qa-lab-panel-rbac");
    await expect(rbacPanel).toBeVisible();
    for (const roleName of [
      "Admin",
      "Kaprodi",
      "Mutu",
      "Lecturer",
      "Student",
    ]) {
      await expect(
        rbacPanel.getByRole("tab", { name: new RegExp(roleName, "i") })
      ).toBeVisible();
    }
    await rbacPanel.getByRole("tab", { name: /student/i }).click();
    await expect(rbacPanel).toContainText(/403/);
    const jwtRevokeSwitch = rbacPanel.getByRole("switch").first();
    if ((await jwtRevokeSwitch.count()) > 0) {
      await jwtRevokeSwitch.click();
      await expect(rbacPanel).toContainText(/401/);
    }

    // Tab 4: PanenMas IEEE 829/730 Audit (Pre-Release Simulation)
    const sqaTab = workbenchTablist.getByRole("tab", {
      name: /ieee\s*829\/730/i,
    });
    await sqaTab.click();
    await expect(sqaTab).toHaveAttribute("aria-selected", "true");
    const sqaPanel = page.locator("#qa-lab-panel-sqa");
    await expect(sqaPanel).toBeVisible();
    await expect(sqaPanel).toContainText(/simulation/i);
    await expect(sqaPanel).toContainText(/86%/);
    await expect(sqaPanel).toContainText(/95\.45%/);
    await expect(sqaPanel).toContainText(/2\.58/);

    await assertNoHorizontalOverflow(page, "/ (after workbench tabs)");
    monitor.assertClean();
  });

  test("ProjectShowcase filters case studies and navigates into SEPSES & MultiTenantLabSandbox with EvidenceInspector tab switching", async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.goto("/", { waitUntil: "networkidle" });

    const projectsSection = page
      .locator("section")
      .filter({
        has: page.getByRole("tablist", { name: /filter case studies/i }),
      })
      .first();
    await projectsSection.scrollIntoViewIfNeeded();
    await expect(projectsSection).toBeVisible();

    const filterTablist = projectsSection.getByRole("tablist", {
      name: /filter case studies/i,
    });
    await expect(filterTablist).toBeVisible();

    // All 5 locked projects should be linked under "All"
    for (const slug of LOCKED_PROJECT_SLUGS) {
      await expect(
        projectsSection.locator(`a[href="/projects/${slug}"]`).first()
      ).toBeVisible();
    }

    // Filter to QA & Load Testing -> MultiTenantLabSandbox & PanenMas visible, SEPSES hidden
    await filterTablist
      .getByRole("tab", { name: /qa & load testing/i })
      .click();
    await expect(
      projectsSection.locator('a[href="/projects/multitenant-lab-sandbox"]')
    ).toBeVisible();
    await expect(
      projectsSection.locator('a[href="/projects/panenmas-sqa-suite"]')
    ).toBeVisible();
    await expect(
      projectsSection.locator('a[href="/projects/sepses-cskg-validation"]')
    ).toHaveCount(0);

    // Filter to API & Validation -> SEPSES visible, MultiTenantLabSandbox hidden
    await filterTablist.getByRole("tab", { name: /api & validation/i }).click();
    await expect(
      projectsSection.locator('a[href="/projects/sepses-cskg-validation"]')
    ).toBeVisible();
    await expect(
      projectsSection.locator('a[href="/projects/multitenant-lab-sandbox"]')
    ).toHaveCount(0);

    // Reset to All
    await filterTablist.getByRole("tab", { name: /^all/i }).click();
    await expect(
      projectsSection.locator('a[href="/projects/multitenant-lab-sandbox"]')
    ).toBeVisible();

    // Navigate into SEPSES case study
    await projectsSection
      .locator('a[href="/projects/sepses-cskg-validation"]')
      .first()
      .click();
    await expect(page).toHaveURL(/\/projects\/sepses-cskg-validation\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /sepses/i
    );
    await expect(page.getByRole("main")).toContainText(/private/i);

    // Switch EvidenceInspector tabs on SEPSES case study
    const sepsesEvidenceTablist = page.getByRole("tablist", {
      name: /evidence artifacts/i,
    });
    await sepsesEvidenceTablist.scrollIntoViewIfNeeded();
    const sepsesEvidenceTabs = sepsesEvidenceTablist.getByRole("tab");
    const sepsesTabCount = await sepsesEvidenceTabs.count();
    expect(sepsesTabCount).toBeGreaterThanOrEqual(2);

    const firstSepsesPanelText = await page
      .getByRole("tabpanel")
      .first()
      .innerText();
    await sepsesEvidenceTabs.nth(1).click();
    await expect(sepsesEvidenceTabs.nth(1)).toHaveAttribute(
      "aria-selected",
      "true"
    );
    const secondSepsesPanelText = await page
      .getByRole("tabpanel")
      .first()
      .innerText();
    expect(secondSepsesPanelText).not.toEqual(firstSepsesPanelText);
    await assertNoHorizontalOverflow(page, "/projects/sepses-cskg-validation");

    // Return home and navigate into MultiTenantLabSandbox case study
    await page.goto("/", { waitUntil: "networkidle" });
    const homeProjectsSection = page
      .locator("section")
      .filter({
        has: page.getByRole("tablist", { name: /filter case studies/i }),
      })
      .first();
    await homeProjectsSection
      .locator('a[href="/projects/multitenant-lab-sandbox"]')
      .first()
      .click();
    await expect(page).toHaveURL(/\/projects\/multitenant-lab-sandbox\/?$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /multitenantlabsandbox/i
    );
    await expect(page.getByRole("main")).toContainText(/14,845/);
    await expect(page.getByRole("main")).toContainText(/0\.770s/);

    // Switch EvidenceInspector tabs on MultiTenantLabSandbox case study
    const mtleEvidenceTablist = page.getByRole("tablist", {
      name: /evidence artifacts/i,
    });
    await mtleEvidenceTablist.scrollIntoViewIfNeeded();
    const mtleEvidenceTabs = mtleEvidenceTablist.getByRole("tab");
    const mtleTabCount = await mtleEvidenceTabs.count();
    expect(mtleTabCount).toBeGreaterThanOrEqual(2);

    const firstMtlePanelText = await page
      .getByRole("tabpanel")
      .first()
      .innerText();
    await mtleEvidenceTabs.nth(1).click();
    await expect(mtleEvidenceTabs.nth(1)).toHaveAttribute(
      "aria-selected",
      "true"
    );
    const secondMtlePanelText = await page
      .getByRole("tabpanel")
      .first()
      .innerText();
    expect(secondMtlePanelText).not.toEqual(firstMtlePanelText);
    await assertNoHorizontalOverflow(page, "/projects/multitenant-lab-sandbox");

    monitor.assertClean();
  });

  test("all 5 locked project case study routes load with HTTP 200 and zero horizontal overflow", async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    for (const slug of LOCKED_PROJECT_SLUGS) {
      const route = `/projects/${slug}`;
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `Expected HTTP 200 for ${route}`).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(
        page.getByRole("tablist", { name: /evidence artifacts/i })
      ).toBeVisible();
      await assertNoHorizontalOverflow(page, route);
    }

    monitor.assertClean();
  });

  test("Ctrl+K Command Palette opens, filters commands, and closes on Escape", async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.goto("/", { waitUntil: "networkidle" });

    const dialog = page.getByRole("dialog", { name: /quick folio navigator/i });
    await expect(dialog).toHaveCount(0);

    // Open with Ctrl+K
    await page.keyboard.press("Control+k");
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByRole("combobox");
    await expect(searchInput).toBeVisible();
    await searchInput.fill("multitenant");

    await expect(
      dialog.getByRole("option", { name: /multitenantlabsandbox/i })
    ).toBeVisible();
    await expect(
      dialog.getByRole("option", { name: /dysec-backend/i })
    ).toHaveCount(0);

    // Close with Escape
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);

    monitor.assertClean();
  });

  test("responsive layout holds expected viewport dimensions with zero horizontal overflow", async ({
    page,
  }, testInfo) => {
    const monitor = attachErrorMonitor(page);
    const expectedWidth =
      testInfo.project.name === "mobile-chromium" ? 390 : 1440;
    const expectedHeight =
      testInfo.project.name === "mobile-chromium" ? 844 : 900;

    await page.goto("/", { waitUntil: "networkidle" });

    const viewport = page.viewportSize();
    expect(viewport).toEqual({
      width: expectedWidth,
      height: expectedHeight,
    });

    await assertNoHorizontalOverflow(page, `/ (${testInfo.project.name})`);

    const mainBox = await page.getByRole("main").boundingBox();
    expect(mainBox).not.toBeNull();
    expect(mainBox!.width).toBeGreaterThan(0);
    expect(mainBox!.width).toBeLessThanOrEqual(expectedWidth);

    monitor.assertClean();
  });
});
