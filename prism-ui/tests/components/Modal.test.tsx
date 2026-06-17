import React, { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "../../src/components/Modal";

// Helper: disable portalling in tests (JSDOM doesn't support document.body portal well)
function TestModal({
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  closeOnEscape = true,
  closeOnBackdropClick = true,
  children,
}: {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (o: boolean) => void;
  closeOnEscape?: boolean;
  closeOnBackdropClick?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <Modal.Root
      defaultOpen={defaultOpen}
      open={controlledOpen}
      onOpenChange={onOpenChange}
      closeOnEscape={closeOnEscape}
      closeOnBackdropClick={closeOnBackdropClick}
    >
      <Modal.Trigger>Open Modal</Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Content container={null}>
          <Modal.Title>Test Dialog</Modal.Title>
          <Modal.Description>This is a test modal.</Modal.Description>
          <Modal.Close />
          {children}
        </Modal.Content>
      </Modal.Backdrop>
    </Modal.Root>
  );
}

describe("Modal", () => {
  // ── Rendering ───────────────────────────────────────────────────────────

  it("does not render content when closed", () => {
    render(<TestModal />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders dialog content when opened", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  // ── ARIA roles and attributes ────────────────────────────────────────────

  it("dialog has role=dialog and aria-modal=true", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
  });

  it("dialog is labelled by Modal.Title", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    const dialog = screen.getByRole("dialog");
    const labelledById = dialog.getAttribute("aria-labelledby");
    expect(labelledById).toBeTruthy();
    const title = document.getElementById(labelledById as string);
    expect(title).toHaveTextContent("Test Dialog");
  });

  it("dialog is described by Modal.Description", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    const dialog = screen.getByRole("dialog");
    const describedById = dialog.getAttribute("aria-describedby");
    expect(describedById).toBeTruthy();
    const desc = document.getElementById(describedById as string);
    expect(desc).toHaveTextContent("This is a test modal.");
  });

  it("trigger has aria-haspopup=dialog", () => {
    render(<TestModal />);
    const trigger = screen.getByRole("button", { name: "Open Modal" });
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
  });

  it("trigger has aria-expanded=false when closed", () => {
    render(<TestModal />);
    expect(screen.getByRole("button", { name: "Open Modal" })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });

  it("trigger has aria-expanded=true when open", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    expect(screen.getByRole("button", { name: "Open Modal" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });

  // ── Close button ─────────────────────────────────────────────────────────

  it("close button has accessible label", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    expect(screen.getByRole("button", { name: "Close dialog" })).toBeInTheDocument();
  });

  it("closes when close button is clicked", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  // ── Escape key ───────────────────────────────────────────────────────────

  it("closes on Escape key press", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not close on Escape when closeOnEscape=false", async () => {
    const user = userEvent.setup();
    render(<TestModal closeOnEscape={false} />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  // ── Controlled mode ──────────────────────────────────────────────────────

  it("respects controlled open state", () => {
    render(<TestModal open={true} onOpenChange={() => {}} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("calls onOpenChange(false) when close is triggered", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<TestModal open={true} onOpenChange={onOpenChange} />);
    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  // ── Focus management ─────────────────────────────────────────────────────

  it("renders dialog content after open click", async () => {
    const user = userEvent.setup();
    render(<TestModal />);
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  // ── defaultOpen ──────────────────────────────────────────────────────────

  it("is open by default when defaultOpen=true", () => {
    render(<TestModal defaultOpen={true} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  // ── Controlled round-trip ────────────────────────────────────────────────

  it("fully controlled open/close cycle works", async () => {
    const user = userEvent.setup();

    function ControlledModal() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Open</button>
          <Modal.Root open={open} onOpenChange={setOpen}>
            <Modal.Backdrop>
              <Modal.Content container={null}>
                <Modal.Title>Controlled</Modal.Title>
                <Modal.Close />
              </Modal.Content>
            </Modal.Backdrop>
          </Modal.Root>
        </>
      );
    }

    render(<ControlledModal />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
