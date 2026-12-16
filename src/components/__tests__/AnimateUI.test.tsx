import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  CopyButton,
  FlatReveal,
  HighlightTabs,
  SlidingMetric,
  StitchedButton,
} from "../animate-ui";

describe("Animate UI Coptic Primitives", () => {
  it("renders StitchedButton as button and anchor variants", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(
      <div>
        <StitchedButton variant="walnut" onClick={onClick}>
          Inspect Proof
        </StitchedButton>
        <StitchedButton
          variant="paper"
          href="/cv/Abdul_Hamid_IT_QA_CV.pdf"
          download
        >
          Download CV PDF
        </StitchedButton>
      </div>
    );

    const btn = screen.getByRole("button", { name: /inspect proof/i });
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    const link = screen.getByRole("link", { name: /download cv pdf/i });
    expect(link).toHaveAttribute("href", "/cv/Abdul_Hamid_IT_QA_CV.pdf");
    expect(link).toHaveAttribute("download");
  });

  it("supports keyboard navigation and ARIA selection in HighlightTabs", async () => {
    const user = userEvent.setup();
    const items = [
      { id: "one", label: "Stage One", badge: 4 },
      { id: "two", label: "Stage Two" },
      { id: "three", label: "Stage Three" },
    ] as const;

    function ControlledTabs() {
      const [active, setActive] = React.useState<"one" | "two" | "three">("one");
      return (
        <HighlightTabs
          items={items}
          value={active}
          onChange={setActive}
          layoutId="test-tabs"
          ariaLabel="Verification Stages"
          idPrefix="test"
        />
      );
    }

    render(<ControlledTabs />);

    const tabOne = screen.getByRole("tab", { name: /stage one/i });
    const tabTwo = screen.getByRole("tab", { name: /stage two/i });
    const tabThree = screen.getByRole("tab", { name: /stage three/i });

    expect(tabOne).toHaveAttribute("aria-selected", "true");
    expect(tabTwo).toHaveAttribute("aria-selected", "false");

    tabOne.focus();
    await user.keyboard("{ArrowRight}");
    expect(tabTwo).toHaveAttribute("aria-selected", "true");
    expect(tabTwo).toHaveFocus();

    await user.keyboard("{End}");
    expect(tabThree).toHaveAttribute("aria-selected", "true");
    expect(tabThree).toHaveFocus();

    await user.keyboard("{Home}");
    expect(tabOne).toHaveAttribute("aria-selected", "true");
  });

  it("copies value and announces polite status in CopyButton", async () => {
    const user = userEvent.setup();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    render(
      <CopyButton
        value="hamidardiansyah14@gmail.com"
        label="Copy Email"
        copiedLabel="Copied"
      />
    );

    const button = screen.getByRole("button", { name: /copy email/i });
    await user.click(button);

    expect(writeText).toHaveBeenCalledWith("hamidardiansyah14@gmail.com");
    expect(screen.getByRole("status")).toHaveTextContent(
      /copy email copied to clipboard/i
    );
  });

  it("renders SlidingMetric visibly by default and updates value cleanly", () => {
    const { rerender } = render(
      <SlidingMetric
        label="Throughput"
        value="14,845 req/s"
        sublabel="p95 1.87 ms"
        tone="verified"
      />
    );

    expect(screen.getByText("14,845 req/s")).toBeVisible();
    expect(screen.getByText("p95 1.87 ms")).toBeVisible();

    rerender(
      <SlidingMetric
        label="Throughput"
        value="10,124 req/s"
        sublabel="p95 5.68 ms"
        tone="amber"
      />
    );

    expect(screen.getByText("10,124 req/s")).toBeVisible();
  });

  it("toggles collapsible FlatReveal panels cleanly", () => {
    const { rerender } = render(
      <FlatReveal isOpen={false}>
        <p>Hidden ledger details</p>
      </FlatReveal>
    );

    expect(screen.queryByText("Hidden ledger details")).not.toBeInTheDocument();

    rerender(
      <FlatReveal isOpen={true}>
        <p>Hidden ledger details</p>
      </FlatReveal>
    );

    expect(screen.getByText("Hidden ledger details")).toBeVisible();
  });
});
