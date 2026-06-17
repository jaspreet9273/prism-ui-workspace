import React, { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "../../src/components/Input";

describe("Input", () => {
  // ── Rendering ───────────────────────────────────────────────────────────

  it("renders an input element", () => {
    render(<Input />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("renders label and links it to input via htmlFor", () => {
    render(<Input label="Email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toBeInTheDocument();
  });

  // ── ARIA roles and attributes ────────────────────────────────────────────

  it("does not set aria-invalid when no error", () => {
    render(<Input label="Name" />);
    expect(screen.getByRole("textbox")).not.toHaveAttribute("aria-invalid");
  });

  it("sets aria-invalid when errorText is provided", () => {
    render(<Input label="Name" errorText="Name is required" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("connects errorText to input via aria-describedby", () => {
    render(<Input label="Name" errorText="Name is required" />);
    const input = screen.getByRole("textbox");
    const errorId = input.getAttribute("aria-describedby");
    expect(errorId).toBeTruthy();
    const errorEl = document.getElementById(errorId as string);
    expect(errorEl).toHaveTextContent("Name is required");
  });

  it("connects helperText to input via aria-describedby", () => {
    render(<Input label="Email" helperText="We won't share this." />);
    const input = screen.getByRole("textbox");
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    const helperEl = document.getElementById(describedBy as string);
    expect(helperEl).toHaveTextContent("We won't share this.");
  });

  it("announces error with role=alert and aria-live=polite", () => {
    render(<Input label="Email" errorText="Invalid email" />);
    const error = screen.getByRole("alert");
    expect(error).toHaveAttribute("aria-live", "polite");
    expect(error).toHaveTextContent("Invalid email");
  });

  it("sets aria-required when required prop is passed", () => {
    render(<Input label="Name" required />);
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-required", "true");
  });

  it("sets aria-busy when loading", () => {
    render(<Input label="Search" isLoading />);
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-busy", "true");
  });

  // ── Data attributes ─────────────────────────────────────────────────────

  it("sets data-invalid on root when errorText present", () => {
    const { container } = render(<Input label="Name" errorText="Error" />);
    const root = container.querySelector("[data-prism='input-root']");
    expect(root).toHaveAttribute("data-invalid", "true");
  });

  it("sets data-disabled on root when disabled", () => {
    const { container } = render(<Input label="Name" disabled />);
    const root = container.querySelector("[data-prism='input-root']");
    expect(root).toHaveAttribute("data-disabled", "true");
  });

  // ── Controlled behaviour ─────────────────────────────────────────────────

  it("renders controlled value", () => {
    render(<Input label="Search" value="hello" onChange={() => {}} />);
    expect(screen.getByRole("textbox")).toHaveValue("hello");
  });

  it("calls onChange when user types (controlled)", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Input label="Name" value="" onChange={handleChange} />);
    await user.type(screen.getByRole("textbox"), "a");
    expect(handleChange).toHaveBeenCalled();
  });

  // ── Uncontrolled behaviour ───────────────────────────────────────────────

  it("tracks value internally when uncontrolled", async () => {
    const user = userEvent.setup();
    render(<Input label="Name" defaultValue="" />);
    const input = screen.getByRole("textbox");
    await user.type(input, "Jane");
    expect(input).toHaveValue("Jane");
  });

  // ── Full controlled round-trip ───────────────────────────────────────────

  it("updates value on user input via controlled state", async () => {
    const user = userEvent.setup();

    function ControlledInput() {
      const [val, setVal] = useState("initial");
      return <Input label="Text" value={val} onChange={(e) => setVal(e.target.value)} />;
    }

    render(<ControlledInput />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveValue("initial");
    await user.clear(input);
    await user.type(input, "updated");
    expect(input).toHaveValue("updated");
  });

  // ── Addons ───────────────────────────────────────────────────────────────

  it("renders leftAddon with aria-hidden", () => {
    render(<Input label="Email" leftAddon={<span data-testid="at-icon" />} />);
    const addon = screen.getByTestId("at-icon").parentElement;
    expect(addon).toHaveAttribute("aria-hidden", "true");
  });

  it("renders rightAddon with aria-hidden", () => {
    render(<Input label="Password" rightAddon={<span data-testid="eye-icon" />} />);
    const addon = screen.getByTestId("eye-icon").parentElement;
    expect(addon).toHaveAttribute("aria-hidden", "true");
  });

  // ── Ref forwarding ───────────────────────────────────────────────────────

  it("forwards ref to the input element", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input ref={ref} label="Ref test" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  // ── Keyboard ─────────────────────────────────────────────────────────────

  it("is focusable via Tab", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <span tabIndex={0}>Before</span>
        <Input label="Target" />
      </div>
    );
    screen.getByText("Before").focus();
    await user.tab();
    expect(screen.getByRole("textbox")).toHaveFocus();
  });
});
