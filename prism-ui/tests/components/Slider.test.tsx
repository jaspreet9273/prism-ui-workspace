import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Slider } from "../../src/components/Slider";

describe("Slider", () => {
  it("renders a range input", () => {
    render(<Slider aria-label="Volume" />);
    expect(screen.getByRole("slider")).toBeInTheDocument();
  });

  it("sets aria-label", () => {
    render(<Slider aria-label="Volume" />);
    expect(screen.getByRole("slider")).toHaveAttribute("aria-label", "Volume");
  });

  it("sets aria-valuemin and aria-valuemax", () => {
    render(<Slider aria-label="Volume" min={0} max={100} />);
    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("aria-valuemin", "0");
    expect(slider).toHaveAttribute("aria-valuemax", "100");
  });

  it("reflects controlled value", () => {
    render(<Slider value={40} onChange={() => {}} aria-label="Volume" />);
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "40");
  });

  it("calls onChange when value changes", () => {
    const onChange = vi.fn();
    render(<Slider defaultValue={50} onChange={onChange} aria-label="Volume" />);
    const slider = screen.getByRole("slider");
    fireEvent.change(slider, { target: { value: "70" } });
    expect(onChange).toHaveBeenCalled();
  });

  it("renders two thumbs in range mode", () => {
    render(<Slider value={[20, 80]} onChange={() => {}} rangeAriaLabel={["Min", "Max"]} />);
    expect(screen.getAllByRole("slider")).toHaveLength(2);
  });

  it("sets aria-label on each range thumb", () => {
    render(<Slider value={[20, 80]} onChange={() => {}} rangeAriaLabel={["Min price", "Max price"]} />);
    const sliders = screen.getAllByRole("slider");
    expect(sliders[0]).toHaveAttribute("aria-label", "Min price");
    expect(sliders[1]).toHaveAttribute("aria-label", "Max price");
  });

  it("is disabled when disabled prop passed", () => {
    render(<Slider aria-label="Volume" disabled />);
    expect(screen.getByRole("slider")).toBeDisabled();
  });

  it("sets data-disabled when disabled", () => {
    render(<Slider aria-label="Volume" disabled />);
    expect(document.querySelector("[data-prism='slider-root']")).toHaveAttribute("data-disabled");
  });

  it("does not call onChange when disabled", () => {
    const onChange = vi.fn();
    render(<Slider aria-label="Volume" disabled onChange={onChange} />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "70" } });
    expect(onChange).not.toHaveBeenCalled();
  });
});
