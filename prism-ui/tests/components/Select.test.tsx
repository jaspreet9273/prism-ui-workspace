import { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "../../src/components/Select";

function TestSelect({
  value,
  defaultValue,
  onChange,
  open,
  defaultOpen,
  onOpenChange,
}: {
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (o: boolean) => void;
}) {
  return (
    <Select.Root
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <Select.Label>Fruit</Select.Label>
      <Select.Trigger placeholder="Pick a fruit" />
      <Select.Content>
        <Select.Item value="apple">Apple</Select.Item>
        <Select.Item value="banana">Banana</Select.Item>
        <Select.Item value="cherry" disabled>
          Cherry (unavailable)
        </Select.Item>
        <Select.Item value="date">Date</Select.Item>
      </Select.Content>
    </Select.Root>
  );
}

describe("Select", () => {
  // ── Rendering ───────────────────────────────────────────────────────────

  it("renders trigger with combobox role", () => {
    render(<TestSelect />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("shows placeholder when no value selected", () => {
    render(<TestSelect />);
    expect(screen.getByText("Pick a fruit")).toBeInTheDocument();
  });

  it("shows selected value in trigger", () => {
    render(<TestSelect defaultValue="banana" />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Banana");
  });

  it("does not render listbox when closed", () => {
    render(<TestSelect />);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  // ── Opening / closing ────────────────────────────────────────────────────

  it("opens on trigger click", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("closes when trigger clicked again", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("aria-expanded is false when closed", () => {
    render(<TestSelect />);
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-expanded", "false");
  });

  it("aria-expanded is true when open", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-expanded", "true");
  });

  // ── ARIA roles ───────────────────────────────────────────────────────────

  it("listbox has role=listbox", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("items have role=option", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    const options = screen.getAllByRole("option");
    expect(options.length).toBe(4);
  });

  it("selected option has aria-selected=true", async () => {
    const user = userEvent.setup();
    render(<TestSelect defaultValue="apple" />);
    await user.click(screen.getByRole("combobox"));
    const apple = screen.getByRole("option", { name: "Apple" });
    expect(apple).toHaveAttribute("aria-selected", "true");
  });

  it("disabled option has aria-disabled=true", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    const cherry = screen.getByRole("option", { name: "Cherry (unavailable)" });
    expect(cherry).toHaveAttribute("aria-disabled", "true");
  });

  // ── Selecting an option ──────────────────────────────────────────────────

  it("selects an option on click", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Banana" }));
    expect(screen.getByRole("combobox")).toHaveTextContent("Banana");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("does not select disabled option", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TestSelect onChange={onChange} />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Cherry (unavailable)" }));
    expect(onChange).not.toHaveBeenCalled();
  });

  // ── Keyboard: opening ────────────────────────────────────────────────────

  it("opens on Enter key", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    screen.getByRole("combobox").focus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("opens on Space key", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    screen.getByRole("combobox").focus();
    await user.keyboard(" ");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("opens on ArrowDown key", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    screen.getByRole("combobox").focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  // ── Keyboard: Escape ─────────────────────────────────────────────────────

  it("closes on Escape key", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });

  // ── Controlled mode ──────────────────────────────────────────────────────

  it("respects controlled value", () => {
    render(<TestSelect value="date" onChange={() => {}} />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Date");
  });

  it("calls onChange with new value on selection", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TestSelect value="apple" onChange={onChange} />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Banana" }));
    expect(onChange).toHaveBeenCalledWith("banana");
  });

  // ── Uncontrolled round-trip ──────────────────────────────────────────────

  it("updates display after selection (uncontrolled)", async () => {
    const user = userEvent.setup();
    render(<TestSelect />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Apple" }));
    expect(screen.getByRole("combobox")).toHaveTextContent("Apple");
  });

  // ── Controlled round-trip ────────────────────────────────────────────────

  it("updates through controlled state", async () => {
    const user = userEvent.setup();

    function ControlledSelect() {
      const [val, setVal] = useState("apple");
      return <TestSelect value={val} onChange={setVal} />;
    }

    render(<ControlledSelect />);
    expect(screen.getByRole("combobox")).toHaveTextContent("Apple");
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Date" }));
    expect(screen.getByRole("combobox")).toHaveTextContent("Date");
  });
});
