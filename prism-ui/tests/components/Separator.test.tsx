import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Separator } from "../../src/components/Separator";

describe("Separator", () => {
  it("renders as decorative by default (role=none, aria-hidden)", () => {
    const { container } = render(<Separator />);
    const el = container.querySelector("[data-prism='separator']")!;
    expect(el).toHaveAttribute("role", "none");
    expect(el).toHaveAttribute("aria-hidden", "true");
  });

  it("renders as role=separator when decorative=false", () => {
    const { container } = render(<Separator decorative={false} />);
    const el = container.querySelector("[data-prism='separator']")!;
    expect(el).toHaveAttribute("role", "separator");
  });

  it("sets aria-orientation on semantic separator", () => {
    const { container } = render(<Separator decorative={false} orientation="vertical" />);
    const el = container.querySelector("[data-prism='separator']")!;
    expect(el).toHaveAttribute("aria-orientation", "vertical");
  });

  it("sets data-orientation", () => {
    const { container } = render(<Separator orientation="vertical" />);
    const el = container.querySelector("[data-prism='separator']")!;
    expect(el).toHaveAttribute("data-orientation", "vertical");
  });

  it("defaults to horizontal orientation", () => {
    const { container } = render(<Separator />);
    expect(container.querySelector("[data-prism='separator']")).toHaveAttribute("data-orientation", "horizontal");
  });

  it("renders labeled separator", () => {
    const { container } = render(<Separator label="or" />);
    expect(screen.getByText("or")).toBeInTheDocument();
    expect(container.querySelector("[data-prism='separator-labeled']")).toBeInTheDocument();
  });

  it("sets data-variant", () => {
    const { container } = render(<Separator variant="dashed" />);
    expect(container.querySelector("[data-prism='separator']")).toHaveAttribute("data-variant", "dashed");
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Separator ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
