import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InteractiveQALab } from "../InteractiveQALab";

describe("InteractiveQALab", () => {
  it("renders all 4 QA workbench tabs with proper ARIA tablist roles and defaults to SEPSES", () => {
    render(<InteractiveQALab />);

    const tablist = screen.getByRole("tablist", {
      name: /qa verification workbenches/i,
    });
    const tabs = within(tablist).getAllByRole("tab");
    expect(tabs).toHaveLength(4);

    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("286 / 286")).toBeVisible();
    expect(screen.getByText("97.7M+")).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /Ingest & Checkpoint/i })
    ).toBeVisible();
  });

  it("allows stepping through the 4 SEPSES stages and simulating HTTP failure alerts", async () => {
    const user = userEvent.setup();
    render(<InteractiveQALab />);

    const pyshaclStageBtn = screen.getByRole("button", {
      name: /03.*PySHACL Conformance/i,
    });
    await user.click(pyshaclStageBtn);
    expect(pyshaclStageBtn).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(/BaseValidator \+ shacl_engine\.py Facade/i)
    ).toBeVisible();

    const http429Btn = screen.getByRole("button", { name: /^HTTP 429$/i });
    await user.click(http429Btn);
    expect(
      screen.getByText(/SMTP TLS Alert Triggered.*HTTP 429/i)
    ).toBeVisible();
  });

  it("switches to k6 Load & Crash RTO tab and toggles scenarios cleanly", async () => {
    const user = userEvent.setup();
    render(<InteractiveQALab />);

    await user.click(screen.getByRole("tab", { name: /k6 load & rto/i }));

    expect(screen.getByText("14,845.47 req/s")).toBeVisible();
    expect(screen.getByText("1.87 ms")).toBeVisible();
    expect(screen.getByText(/CapDrop: \[ALL\]/i)).toBeVisible();

    await user.click(
      screen.getByRole("tab", { name: /stress 50 vus/i })
    );
    expect(screen.getByText("10,124.32 req/s")).toBeVisible();
    expect(screen.getByText("5.68 ms")).toBeVisible();

    await user.click(screen.getByRole("tab", { name: /crash rto/i }));
    expect(screen.getAllByText(/0\.770s/i).length).toBeGreaterThan(0);
    expect(screen.getByText("$ docker rm -f skj-jarkom-web")).toBeVisible();
  });

  it("switches to SIAKAD 5-Role RBAC Matrix and evaluates role permissions & instant JWT revocation", async () => {
    const user = userEvent.setup();
    render(<InteractiveQALab />);

    await user.click(screen.getByRole("tab", { name: /siakad rbac/i }));

    // Select Student role
    await user.click(screen.getByRole("tab", { name: /student/i }));
    expect(screen.getAllByText(/403 FORBIDDEN/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/200 OK/i).length).toBeGreaterThan(0);

    // Toggle JWT Instant Revocation ON -> all endpoints return 401 REVOKED
    const revokeSwitch = screen.getByRole("switch", {
      name: /simulate instant jwt revocation/i,
    });
    expect(revokeSwitch).toHaveAttribute("aria-checked", "false");

    await user.click(revokeSwitch);
    expect(revokeSwitch).toHaveAttribute("aria-checked", "true");
    expect(screen.getAllByText(/401 REVOKED/i)).toHaveLength(6);
    expect(screen.queryByText(/200 OK/i)).not.toBeInTheDocument();
  });

  it("switches to PanenMas IEEE 829/730 Audit with explicit simulation disclosure and category filter", async () => {
    const user = userEvent.setup();
    render(<InteractiveQALab />);

    await user.click(screen.getByRole("tab", { name: /ieee 829\/730/i }));

    expect(
      screen.getByText(/Pre-Release SQA Simulation Audit/i)
    ).toBeVisible();
    expect(screen.getByText(/95\.45%/i)).toBeVisible();
    expect(screen.getByText(/86%/i)).toBeVisible();
    expect(screen.getByText(/2\.58\/KLOC/i)).toBeVisible();

    // Filter module defect ledger to Prediction Engine
    await user.click(
      screen.getByRole("tab", { name: /prediction engine/i })
    );
    expect(screen.getByText(/PredictionService \(Jest Unit\)/i)).toBeVisible();
    expect(
      screen.queryByText(/Farmer UAT Execution Scripts/i)
    ).not.toBeInTheDocument();
  });
});
