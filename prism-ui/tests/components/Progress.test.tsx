import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Progress } from "../../src/components/Progress";

describe("Progress", () => {
  it("renders with role=progressbar", () => {
    render(<Progress aria-label="Loading" />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("sets aria-label", () => {
    render(<Progress aria-label="Upload progress" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-label", "Upload progress");
  });

  it("sets aria-valuenow when value provided", () => {
    render(<Progress value={60} aria-label="Progress" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
  });

  it("sets aria-valuemin=0 and aria-valuemax=100 by default", () => {
    render(<Progress value={50} aria-label="Progress" />);
    const el = screen.getByRole("progressbar");
    expect(el).toHaveAttribute("aria-valuemin", "0");
    expect(el).toHaveAttribute("aria-valuemax", "100");
  });

  it("respects custom max", () => {
    render(<Progress value={3} max={10} aria-label="Steps" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuemax", "10");
  });

  it("is indeterminate when no value passed", () => {
    render(<Progress aria-label="Loading" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("data-indeterminate");
    expect(screen.getByRole("progressbar")).not.toHaveAttribute("aria-valuenow");
  });

  it("clamps value to max", () => {
    render(<Progress value={150} max={100} aria-label="Progress" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });

  it("clamps value to 0", () => {
    render(<Progress value={-10} aria-label="Progress" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("sets aria-valuetext", () => {
    render(<Progress value={3} max={10} aria-label="Upload" aria-valuetext="3 of 10 files" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuetext", "3 of 10 files");
  });

  it("sets data-variant", () => {
    render(<Progress value={100} variant="success" aria-label="Done" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("data-variant", "success");
  });
});
