import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tooltip } from "../../src/components/Tooltip";

function TestTooltip({ delay = 0 }: { delay?: number }) {
  return (
    <Tooltip.Root delayMs={delay}>
      <Tooltip.Trigger>
        <button>Hover me</button>
      </Tooltip.Trigger>
      <Tooltip.Content container={null} placement="top">
        Helpful hint
      </Tooltip.Content>
    </Tooltip.Root>
  );
}

describe("Tooltip", () => {
  // ── Rendering ───────────────────────────────────────────────────────────

  it("tooltip content is present in DOM (role=tooltip)", () => {
    render(<TestTooltip />);
    // hidden=true option finds elements with HTML hidden attribute
    expect(screen.getByRole("tooltip", { hidden: true })).toBeInTheDocument();
  });

  it("is hidden by default (aria-hidden=true)", () => {
    render(<TestTooltip />);
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute("hidden");
  });

  // ── Mouse interactions ───────────────────────────────────────────────────

  it("shows tooltip on mouseenter", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TestTooltip />);
    await user.hover(screen.getByRole("button"));
    await waitFor(() => {
      expect(screen.getByRole("tooltip")).toHaveAttribute("data-visible", "true");
    });
  });

  it("hides tooltip on mouseleave", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TestTooltip />);
    await user.hover(screen.getByRole("button"));
    await waitFor(() =>
      expect(screen.getByRole("tooltip")).toHaveAttribute("data-visible", "true")
    );
    await user.unhover(screen.getByRole("button"));
    // After hide, element has hidden attribute again
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute("hidden");
  });

  // ── Keyboard / Focus interactions ────────────────────────────────────────

  it("shows tooltip on focus", async () => {
    render(<TestTooltip />);
    act(() => {
      screen.getByRole("button").focus();
    });
    await waitFor(() => {
      expect(screen.getByRole("tooltip")).toHaveAttribute("data-visible", "true");
    });
  });

  it("hides tooltip on blur", async () => {
    render(<TestTooltip />);
    act(() => {
      screen.getByRole("button").focus();
    });
    await waitFor(() =>
      expect(screen.getByRole("tooltip")).toHaveAttribute("data-visible", "true")
    );
    act(() => {
      screen.getByRole("button").blur();
    });
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute("hidden");
  });

  // ── ARIA wiring ──────────────────────────────────────────────────────────

  it("trigger gains aria-describedby pointing to tooltip when visible", async () => {
    const user = userEvent.setup({ delay: null });
    render(<TestTooltip />);
    await user.hover(screen.getByRole("button"));
    await waitFor(() => {
      const btn = screen.getByRole("button");
      const tooltipId = screen.getByRole("tooltip").id;
      expect(btn).toHaveAttribute("aria-describedby", tooltipId);
    });
  });

  it("trigger does NOT have aria-describedby when tooltip is hidden", () => {
    render(<TestTooltip />);
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-describedby");
  });

  // ── Delay behaviour ──────────────────────────────────────────────────────

  it("respects delayMs before showing", () => {
    vi.useFakeTimers();
    try {
      render(<TestTooltip delay={500} />);
      const button = screen.getByRole("button");

      // Trigger mouseenter directly — no userEvent (avoids fake timer conflicts)
      act(() => {
        fireEvent.mouseEnter(button);
      });

      // Not yet visible
      expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute("hidden");

      // Advance past the 500ms delay
      act(() => {
        vi.advanceTimersByTime(500);
      });

      // Now visible
      expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute("data-visible", "true");
    } finally {
      vi.useRealTimers();
    }
  });

  // ── Placement ────────────────────────────────────────────────────────────

  it("sets data-placement attribute on tooltip", () => {
    render(<TestTooltip />);
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute("data-placement", "top");
  });

  it("passes through custom placement", () => {
    render(
      <Tooltip.Root delayMs={0}>
        <Tooltip.Trigger>
          <button>Hover</button>
        </Tooltip.Trigger>
        <Tooltip.Content container={null} placement="bottom">
          Hint
        </Tooltip.Content>
      </Tooltip.Root>
    );
    expect(screen.getByRole("tooltip", { hidden: true })).toHaveAttribute(
      "data-placement",
      "bottom"
    );
  });
});
