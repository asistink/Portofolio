import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { projects } from "@/data/portfolio";
import { EvidenceInspector } from "../EvidenceInspector";

describe("EvidenceInspector", () => {
  const sepsesProject = projects[0];

  it("renders all artifact tabs, displays honesty badge and sourceRef, and switches snippets", async () => {
    const user = userEvent.setup();
    render(
      <EvidenceInspector
        artifacts={sepsesProject.evidenceArtifacts}
        title="SEPSES Evidence Folio"
        verificationNote={sepsesProject.verificationNote}
      />
    );

    const tablist = screen.getByRole("tablist", {
      name: /evidence artifacts/i,
    });
    const tabs = within(tablist).getAllByRole("tab");
    expect(tabs).toHaveLength(sepsesProject.evidenceArtifacts.length);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    // Default first artifact content
    expect(screen.getByText(/collected 286 items/i)).toBeVisible();
    expect(
      screen.getByText(/KGSC-Rewrite \/ tests\/ \(20 modules\)/i)
    ).toBeVisible();
    expect(screen.getByText(/Verified Artifact/i)).toBeVisible();

    // Switch to second artifact
    await user.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/ShaclValidationFacade/i)).toBeVisible();
  });

  it("copies active artifact snippet via CopyButton", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    render(<EvidenceInspector artifacts={sepsesProject.evidenceArtifacts} />);

    await user.click(screen.getByRole("button", { name: /copy snippet/i }));
    expect(writeText).toHaveBeenCalledWith(
      sepsesProject.evidenceArtifacts[0].snippet
    );
  });
});
