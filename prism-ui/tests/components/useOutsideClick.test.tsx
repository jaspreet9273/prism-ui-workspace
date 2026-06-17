import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { useOutsideClick } from "../../src/hooks/useOutsideClick";

function TestComponent({
  onOutsideClick,
  enabled = true,
}: {
  onOutsideClick: () => void;
  enabled?: boolean;
}) {
  const ref = useOutsideClick<HTMLDivElement>(onOutsideClick, enabled);
  return (
    <div>
      <div ref={ref} data-testid="inside">
        Inside
      </div>
      <div data-testid="outside">Outside</div>
    </div>
  );
}

describe("useOutsideClick", () => {
  it("calls callback when clicking outside the ref element", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onOutsideClick={callback} />);
    fireEvent.mouseDown(getByTestId("outside"));
    expect(callback).toHaveBeenCalledOnce();
  });

  it("does not call callback when clicking inside the ref element", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onOutsideClick={callback} />);
    fireEvent.mouseDown(getByTestId("inside"));
    expect(callback).not.toHaveBeenCalled();
  });

  it("does not call callback when disabled", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onOutsideClick={callback} enabled={false} />);
    fireEvent.mouseDown(getByTestId("outside"));
    expect(callback).not.toHaveBeenCalled();
  });

  it("responds to touch events (touchstart)", () => {
    const callback = vi.fn();
    const { getByTestId } = render(<TestComponent onOutsideClick={callback} />);
    fireEvent.touchStart(getByTestId("outside"));
    expect(callback).toHaveBeenCalledOnce();
  });
});
