import React, { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox, CheckboxGroup } from "../../src/components/Checkbox";

describe("Checkbox", () => {
  it("renders with role checkbox", () => {
    render(<Checkbox label="Accept" />);
    expect(screen.getByRole("checkbox", { name: "Accept" })).toBeInTheDocument();
  });

  it("is unchecked by default", () => {
    render(<Checkbox label="Test" />);
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("renders defaultChecked", () => {
    render(<Checkbox label="Test" defaultChecked />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("calls onChange when clicked", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Checkbox label="Test" onChange={onChange} />);
    await user.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("controlled mode", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return <Checkbox label="Test" checked={checked} onChange={setChecked} />;
    }
    render(<Controlled />);
    expect(screen.getByRole("checkbox")).not.toBeChecked();
    await user.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("sets aria-checked=mixed when indeterminate", () => {
    render(<Checkbox label="Test" indeterminate />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
  });

  it("is disabled when disabled prop passed", () => {
    render(<Checkbox label="Test" disabled />);
    expect(screen.getByRole("checkbox")).toBeDisabled();
  });

  it("does not call onChange when disabled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Checkbox label="Test" disabled onChange={onChange} />);
    await user.click(screen.getByRole("checkbox"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("sets aria-invalid when errorText provided", () => {
    render(<Checkbox label="Test" errorText="Required" />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("shows errorText with role=alert", () => {
    render(<Checkbox label="Test" errorText="This field is required" />);
    expect(screen.getByRole("alert")).toHaveTextContent("This field is required");
  });

  it("shows helperText when no error", () => {
    render(<Checkbox label="Test" helperText="Optional note" />);
    expect(screen.getByText("Optional note")).toBeInTheDocument();
  });
});

describe("CheckboxGroup", () => {
  function TestGroup({ value, onChange }: { value?: string[]; onChange?: (v: string[]) => void }) {
    return (
      <CheckboxGroup label="Options" value={value} onChange={onChange}>
        <Checkbox value="a" label="Option A" />
        <Checkbox value="b" label="Option B" />
        <Checkbox value="c" label="Option C" />
      </CheckboxGroup>
    );
  }

  it("renders a fieldset with legend", () => {
    render(<TestGroup />);
    expect(screen.getByRole("group", { name: "Options" })).toBeInTheDocument();
  });

  it("reflects controlled values", () => {
    render(<TestGroup value={["a", "c"]} onChange={() => {}} />);
    expect(screen.getByRole("checkbox", { name: "Option A" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Option B" })).not.toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Option C" })).toBeChecked();
  });

  it("calls onChange with updated array on check", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TestGroup value={["a"]} onChange={onChange} />);
    await user.click(screen.getByRole("checkbox", { name: "Option B" }));
    expect(onChange).toHaveBeenCalledWith(["a", "b"]);
  });

  it("calls onChange with removed value on uncheck", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TestGroup value={["a", "b"]} onChange={onChange} />);
    await user.click(screen.getByRole("checkbox", { name: "Option A" }));
    expect(onChange).toHaveBeenCalledWith(["b"]);
  });
});
