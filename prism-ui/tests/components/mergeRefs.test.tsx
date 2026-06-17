import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { mergeRefs } from "../../src/utils/mergeRefs";

describe("mergeRefs", () => {
  it("assigns value to a ref object", () => {
    const ref = React.createRef<HTMLDivElement>();
    const merged = mergeRefs(ref);
    const el = document.createElement("div");
    merged(el);
    expect(ref.current).toBe(el);
  });

  it("calls a callback ref", () => {
    const callback = vi.fn();
    const merged = mergeRefs<HTMLDivElement>(callback);
    const el = document.createElement("div");
    merged(el);
    expect(callback).toHaveBeenCalledWith(el);
  });

  it("handles multiple refs simultaneously", () => {
    const ref1 = React.createRef<HTMLSpanElement>();
    const ref2 = React.createRef<HTMLSpanElement>();
    const cb = vi.fn();
    const merged = mergeRefs(ref1, ref2, cb);
    const el = document.createElement("span");
    merged(el);
    expect(ref1.current).toBe(el);
    expect(ref2.current).toBe(el);
    expect(cb).toHaveBeenCalledWith(el);
  });

  it("ignores null and undefined refs", () => {
    const ref = React.createRef<HTMLParagraphElement>();
    const merged = mergeRefs(ref, null, undefined);
    const el = document.createElement("p");
    expect(() => merged(el)).not.toThrow();
    expect(ref.current).toBe(el);
  });

  it("works as a React ref prop", () => {
    const ref1 = React.createRef<HTMLButtonElement>();
    const ref2 = React.createRef<HTMLButtonElement>();
    function TestComp() {
      return <button ref={mergeRefs(ref1, ref2)}>Test</button>;
    }
    render(<TestComp />);
    expect(ref1.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref2.current).toBe(ref1.current);
  });
});
