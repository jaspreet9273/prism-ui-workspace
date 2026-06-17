import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import { useEscapeKey } from "../../src/hooks/useEscapeKey";

describe("useEscapeKey", () => {
  it("calls callback when Escape is pressed", () => {
    const callback = vi.fn();
    renderHook(() => useEscapeKey(callback, true));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(callback).toHaveBeenCalledOnce();
  });

  it("does not call callback for other keys", () => {
    const callback = vi.fn();
    renderHook(() => useEscapeKey(callback, true));
    fireEvent.keyDown(document, { key: "Enter" });
    fireEvent.keyDown(document, { key: "Tab" });
    expect(callback).not.toHaveBeenCalled();
  });

  it("does not call callback when disabled", () => {
    const callback = vi.fn();
    renderHook(() => useEscapeKey(callback, false));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(callback).not.toHaveBeenCalled();
  });

  it("removes listener on unmount", () => {
    const callback = vi.fn();
    const { unmount } = renderHook(() => useEscapeKey(callback, true));
    unmount();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(callback).not.toHaveBeenCalled();
  });

  it("can be toggled via enabled flag", () => {
    const callback = vi.fn();
    const { rerender } = renderHook(({ enabled }) => useEscapeKey(callback, enabled), {
      initialProps: { enabled: false },
    });

    fireEvent.keyDown(document, { key: "Escape" });
    expect(callback).not.toHaveBeenCalled();

    rerender({ enabled: true });
    fireEvent.keyDown(document, { key: "Escape" });
    expect(callback).toHaveBeenCalledOnce();
  });
});
