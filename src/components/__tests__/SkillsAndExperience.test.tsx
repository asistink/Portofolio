import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SkillsAndExperience } from "../SkillsAndExperience";

describe("SkillsAndExperience", () => {
  it("renders the 3-column QA skill matrix with proof references and education folio", () => {
    render(<SkillsAndExperience />);

    expect(
      screen.getByRole("heading", { name: /QA & Testing/i })
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /Databases & APIs/i })
    ).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /Languages, Mobile & Infra/i })
    ).toBeVisible();

    expect(
      screen.getByText(/286\/286 SEPSES tests/i)
    ).toBeVisible();
    expect(
      screen.getByText(/Universitas Gadjah Mada \(UGM\)/i)
    ).toBeVisible();
  });

  it("expands and collapses experience entries using flat-opening controls", async () => {
    const user = userEvent.setup();
    render(<SkillsAndExperience />);

    const omahtiToggle = screen.getByRole("button", {
      name: /OmahTI UGM/i,
    });
    expect(omahtiToggle).toHaveAttribute("aria-expanded", "false");

    await user.click(omahtiToggle);
    expect(omahtiToggle).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(/Face Recognition Attendance System/i)
    ).toBeVisible();
  });
});
