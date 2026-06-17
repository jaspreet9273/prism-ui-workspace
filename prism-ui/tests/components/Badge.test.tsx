import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "../../src/components/Badge";

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>Active</Badge>);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("sets data-variant attribute", () => {
    render(<Badge variant="success">Done</Badge>);
    expect(screen.getByText("Done")).toHaveAttribute("data-variant", "success");
  });

  it("defaults to variant=default and size=md", () => {
    render(<Badge>Label</Badge>);
    const el = screen.getByText("Label");
    expect(el).toHaveAttribute("data-variant", "default");
    expect(el).toHaveAttribute("data-size", "md");
  });

  it("sets data-size attribute", () => {
    render(<Badge size="sm">Small</Badge>);
    expect(screen.getByText("Small")).toHaveAttribute("data-size", "sm");
  });

  it("renders dot mode with aria-label and no children", () => {
    render(<Badge dot aria-label="3 notifications" />);
    const el = document.querySelector("[data-prism='badge']")!;
    expect(el).toHaveAttribute("data-dot");
    expect(el).toHaveAttribute("aria-label", "3 notifications");
    expect(el.textContent).toBe("");
  });

  it("sets data-prism=badge", () => {
    render(<Badge>Test</Badge>);
    expect(document.querySelector("[data-prism='badge']")).toBeInTheDocument();
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Badge ref={ref}>Ref</Badge>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it("passes through HTML attributes", () => {
    render(<Badge data-testid="my-badge" className="custom">Tag</Badge>);
    expect(screen.getByTestId("my-badge")).toHaveClass("custom");
  });
});
