import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useControllableState } from "../../src/hooks/useControllableState";

describe("useControllableState", () => {
  it("returns defaultValue in uncontrolled mode", () => {
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: false })
    );
    expect(result.current[0]).toBe(false);
  });

  it("updates value in uncontrolled mode", () => {
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: false })
    );
    act(() => result.current[1](true));
    expect(result.current[0]).toBe(true);
  });

  it("returns controlled value when provided", () => {
    const { result } = renderHook(() => useControllableState({ value: "hello", defaultValue: "" }));
    expect(result.current[0]).toBe("hello");
  });

  it("calls onChange in controlled mode", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState({ value: "hello", defaultValue: "", onChange })
    );
    act(() => result.current[1]("world"));
    expect(onChange).toHaveBeenCalledWith("world");
  });

  it("calls onChange in uncontrolled mode as side-effect", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: 0, onChange })
    );
    act(() => result.current[1](5));
    expect(onChange).toHaveBeenCalledWith(5);
  });

  it("supports functional updater", () => {
    const { result } = renderHook(() =>
      useControllableState({ value: undefined, defaultValue: 10 })
    );
    act(() => result.current[1]((prev) => prev + 1));
    expect(result.current[0]).toBe(11);
  });

  it("controlled value does not change internally", () => {
    const { result } = renderHook(() => useControllableState({ value: "fixed", defaultValue: "" }));
    act(() => result.current[1]("changed"));
    // Controlled — internal state doesn't change, value stays 'fixed'
    expect(result.current[0]).toBe("fixed");
  });
});
