import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommandPalette } from "../CommandPalette";

describe("CommandPalette", () => {
  it("opens on Ctrl+K, filters commands, supports Arrow/Enter navigation, and closes on Escape", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<CommandPalette onNavigate={onNavigate} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Open with Ctrl+K
    await user.keyboard("{Control>}k{/Control}");

    const dialog = screen.getByRole("dialog", {
      name: /quick folio navigator/i,
    });
    expect(dialog).toBeVisible();

    const searchInput = screen.getByRole("combobox", {
      name: /search projects, sections, or actions/i,
    });
    expect(searchInput).toHaveFocus();

    // Filter for SEPSES
    await user.type(searchInput, "SEPSES");
    const options = screen.getAllByRole("option");
    expect(options.length).toBeGreaterThanOrEqual(1);
    expect(options[0]).toHaveTextContent(/SEPSES CSKG Validation Pipeline/i);

    // Execute via Enter
    await user.keyboard("{Enter}");
    expect(onNavigate).toHaveBeenCalledWith("/projects/sepses-cskg-validation");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // Re-open and close with Escape
    await user.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("dialog")).toBeVisible();
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("supports copying candidate email directly from the command palette", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    render(<CommandPalette showTrigger />);

    await user.click(screen.getByRole("button", { name: /quick jump/i }));
    const searchInput = screen.getByRole("combobox");
    await user.type(searchInput, "Copy Email");

    const copyOption = screen.getByRole("option", { name: /copy email/i });
    await user.click(copyOption);

    expect(writeText).toHaveBeenCalledWith("hamidardiansyah14@gmail.com");
  });

  it("offers privacy-safe Contact Me (Email) mailto action instead of public CV PDF download", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();

    render(<CommandPalette onNavigate={onNavigate} />);

    await user.keyboard("{Control>}k{/Control}");
    const searchInput = screen.getByRole("combobox");
    await user.type(searchInput, "cv");

    expect(
      screen.queryByRole("option", { name: /download cv/i })
    ).not.toBeInTheDocument();

    const contactOption = screen.getByRole("option", {
      name: /contact me \(email\)/i,
    });
    expect(contactOption).toHaveTextContent(
      /email ardi directly \(cv available upon request\)/i
    );

    await user.click(contactOption);
    expect(onNavigate).toHaveBeenCalledWith(
      "mailto:hamidardiansyah14@gmail.com?subject=Internship%20Opportunity%20%E2%80%94%20Ardi"
    );
  });
});
