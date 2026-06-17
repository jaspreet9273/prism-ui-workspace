import React, { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Radio, RadioGroup } from "../../src/components/Radio";

function TestRadioGroup({ value, onChange }: { value?: string; onChange?: (v: string) => void }) {
  return (
    <RadioGroup name="test" label="Pick one" value={value} onChange={onChange}>
      <Radio value="a" label="Option A" />
      <Radio value="b" label="Option B" />
      <Radio value="c" label="Option C" />
    </RadioGroup>
  );
}

describe("RadioGroup", () => {
  it("renders with role radiogroup", () => {
    render(<TestRadioGroup />);
    expect(screen.getByRole("radiogroup", { name: "Pick one" })).toBeInTheDocument();
  });

  it("renders radio options", () => {
    render(<TestRadioGroup />);
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  it("reflects controlled value", () => {
    render(<TestRadioGroup value="b" onChange={() => {}} />);
    expect(screen.getByRole("radio", { name: "Option B" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Option A" })).not.toBeChecked();
  });

  it("calls onChange when option clicked", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TestRadioGroup value="a" onChange={onChange} />);
    await user.click(screen.getByRole("radio", { name: "Option C" }));
    expect(onChange).toHaveBeenCalledWith("c");
  });

  it("uncontrolled — updates selection on click", async () => {
    const user = userEvent.setup();
    render(<TestRadioGroup />);
    await user.click(screen.getByRole("radio", { name: "Option B" }));
    expect(screen.getByRole("radio", { name: "Option B" })).toBeChecked();
  });

  it("shares name attribute across radios", () => {
    render(<TestRadioGroup />);
    const radios = screen.getAllByRole("radio") as HTMLInputElement[];
    expect(new Set(radios.map((r) => r.name)).size).toBe(1);
  });

  it("disables all radios when group is disabled", () => {
    render(
      <RadioGroup name="test" disabled>
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>
    );
    screen.getAllByRole("radio").forEach((r) => expect(r).toBeDisabled());
  });

  it("shows error with role=alert", () => {
    render(
      <RadioGroup name="test" errorText="Please select an option">
        <Radio value="a" label="A" />
      </RadioGroup>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Please select an option");
  });
});
