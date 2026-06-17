import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useFocusTrap } from "../../src/hooks/useFocusTrap";

function FocusTrapComponent({ enabled, onClose }: { enabled: boolean; onClose?: () => void }) {
  const ref = useFocusTrap<HTMLDivElement>({ enabled, restoreFocus: true });
  return (
    <div>
      <button data-testid="outside">Outside button</button>
      <div ref={ref} data-testid="trap">
        <button data-testid="first">First</button>
        <input data-testid="middle" />
        <button data-testid="last" onClick={onClose}>
          Last / Close
        </button>
      </div>
    </div>
  );
}

describe("useFocusTrap", () => {
  it("returns a ref that can be attached to an element", () => {
    const { getByTestId } = render(<FocusTrapComponent enabled={false} />);
    expect(getByTestId("trap")).toBeInTheDocument();
  });

  it("does not move focus when disabled", () => {
    const { getByTestId } = render(<FocusTrapComponent enabled={false} />);
    getByTestId("outside").focus();
    expect(getByTestId("outside")).toHaveFocus();
  });

  it("moves focus into container when enabled", async () => {
    const { getByTestId } = render(<FocusTrapComponent enabled={true} />);
    // requestAnimationFrame is mocked to call immediately in setup.ts
    await act(async () => {});
    expect(getByTestId("first")).toHaveFocus();
  });

  it("attaches keydown listener to document when enabled", () => {
    const addSpy = vi.spyOn(document, "addEventListener");
    render(<FocusTrapComponent enabled={true} />);
    expect(addSpy).toHaveBeenCalledWith("keydown", expect.any(Function));
    addSpy.mockRestore();
  });

  it("removes keydown listener on unmount", () => {
    const removeSpy = vi.spyOn(document, "removeEventListener");
    const { unmount } = render(<FocusTrapComponent enabled={true} />);
    unmount();
    expect(removeSpy).toHaveBeenCalledWith("keydown", expect.any(Function));
    removeSpy.mockRestore();
  });

  it("Tab key cycles through focusable elements inside trap", async () => {
    const user = userEvent.setup();
    const { getByTestId } = render(<FocusTrapComponent enabled={true} />);
    await act(async () => {});

    // First is focused — tab forward
    getByTestId("first").focus();
    await user.tab();
    expect(getByTestId("middle")).toHaveFocus();

    await user.tab();
    expect(getByTestId("last")).toHaveFocus();

    // Tab from last wraps to first
    await user.tab();
    expect(getByTestId("first")).toHaveFocus();
  });

  it("Shift+Tab from first element wraps to last", async () => {
    const user = userEvent.setup();
    const { getByTestId } = render(<FocusTrapComponent enabled={true} />);
    await act(async () => {});

    getByTestId("first").focus();
    await user.tab({ shift: true });
    expect(getByTestId("last")).toHaveFocus();
  });
});
