import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectShowcase } from "../ProjectShowcase";

describe("ProjectShowcase", () => {
  it("renders all 5 locked projects by default with case-study links and private-repo disclosure", () => {
    render(<ProjectShowcase />);

    expect(
      screen.getByRole("heading", { name: /SEPSES CSKG Validation Pipeline/i })
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /MultiTenantLabSandbox/i })
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /PanenMas SQA Suite/i })
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /SIAKAD RBAC & Academic Audit System/i })
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /dysec-backend & IndeksKos/i })
    ).toBeVisible();

    // Private repo honesty disclosure for SEPSES
    expect(
      screen.getByText(/Private Capstone Repository \(UGM\)/i)
    ).toBeVisible();

    // Case study links point to /projects/[slug]
    const sepsesLink = screen.getByRole("link", {
      name: /inspect case study.*sepses/i,
    });
    expect(sepsesLink).toHaveAttribute(
      "href",
      "/projects/sepses-cskg-validation"
    );
  });

  it("filters projects cleanly across all category tabs", async () => {
    const user = userEvent.setup();
    render(<ProjectShowcase />);

    const tablist = screen.getByRole("tablist", {
      name: /filter case studies by domain/i,
    });
    expect(within(tablist).getAllByRole("tab")).toHaveLength(5);

    await user.click(
      within(tablist).getByRole("tab", { name: /qa & load testing/i })
    );

    expect(
      screen.getByRole("heading", { name: /MultiTenantLabSandbox/i })
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /PanenMas SQA Suite/i })
    ).toBeVisible();
    expect(
      screen.queryByRole("heading", { name: /SEPSES CSKG Validation Pipeline/i })
    ).not.toBeInTheDocument();

    await user.click(
      within(tablist).getByRole("tab", { name: /security & rbac/i })
    );
    expect(
      screen.getByRole("heading", { name: /SIAKAD RBAC & Academic Audit System/i })
    ).toBeVisible();
    expect(
      screen.queryByRole("heading", { name: /MultiTenantLabSandbox/i })
    ).not.toBeInTheDocument();

    await user.click(within(tablist).getByRole("tab", { name: /^all/i }));
    expect(
      screen.getByRole("heading", { name: /SEPSES CSKG Validation Pipeline/i })
    ).toBeVisible();
  });
});
