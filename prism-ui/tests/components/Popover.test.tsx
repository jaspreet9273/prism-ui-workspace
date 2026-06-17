import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover } from "../../src/components/Popover";

function TestPopover({ closeOnEscape = true }: { closeOnEscape?: boolean }) {
  return (
    <Popover.Root closeOnEscape={closeOnEscape}>
      <Popover.Trigger>Open popover</Popover.Trigger>
      <Popover.Content container={null}>
        <p>Popover content</p>
        <Popover.Close />
      </Popover.Content>
    </Popover.Root>
  );
}

describe("Popover", () => {
  it("content is hidden by default", () => {
    render(<TestPopover />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens on trigger click", async () => {
    const user = userEvent.setup();
    render(<TestPopover />);
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("closes on trigger click again", async () => {
    const user = userEvent.setup();
    render(<TestPopover />);
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("trigger has aria-haspopup=dialog", () => {
    render(<TestPopover />);
    expect(screen.getByRole("button", { name: "Open popover" })).toHaveAttribute("aria-haspopup", "dialog");
  });

  it("trigger has aria-expanded=false when closed", () => {
    render(<TestPopover />);
    expect(screen.getByRole("button", { name: "Open popover" })).toHaveAttribute("aria-expanded", "false");
  });

  it("trigger has aria-expanded=true when open", async () => {
    const user = userEvent.setup();
    render(<TestPopover />);
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    expect(screen.getByRole("button", { name: "Open popover" })).toHaveAttribute("aria-expanded", "true");
  });

  it("dialog has role=dialog and aria-modal=false", async () => {
    const user = userEvent.setup();
    render(<TestPopover />);
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "false");
  });

  it("closes on Escape key", async () => {
    const user = userEvent.setup();
    render(<TestPopover />);
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not close on Escape when closeOnEscape=false", async () => {
    const user = userEvent.setup();
    render(<TestPopover closeOnEscape={false} />);
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("closes on close button click", async () => {
    const user = userEvent.setup();
    render(<TestPopover />);
    await user.click(screen.getByRole("button", { name: "Open popover" }));
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
