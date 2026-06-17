import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs } from "../../src/components/Tabs";

function TestTabs({ defaultValue = "a", onChange }: { defaultValue?: string; onChange?: (v: string) => void }) {
  return (
    <Tabs.Root defaultValue={defaultValue} onChange={onChange}>
      <Tabs.List>
        <Tabs.Tab value="a">Tab A</Tabs.Tab>
        <Tabs.Tab value="b">Tab B</Tabs.Tab>
        <Tabs.Tab value="c">Tab C</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="a">Panel A content</Tabs.Panel>
      <Tabs.Panel value="b">Panel B content</Tabs.Panel>
      <Tabs.Panel value="c">Panel C content</Tabs.Panel>
    </Tabs.Root>
  );
}

describe("Tabs", () => {
  it("renders tablist and tabs", () => {
    render(<TestTabs />);
    expect(screen.getByRole("tablist")).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(3);
  });

  it("shows the default active panel", () => {
    render(<TestTabs defaultValue="a" />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel A content");
  });

  it("active tab has aria-selected=true", () => {
    render(<TestTabs defaultValue="b" />);
    expect(screen.getByRole("tab", { name: "Tab B" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Tab A" })).toHaveAttribute("aria-selected", "false");
  });

  it("switches panel on tab click", async () => {
    const user = userEvent.setup();
    render(<TestTabs />);
    await user.click(screen.getByRole("tab", { name: "Tab B" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B content");
  });

  it("calls onChange on tab click", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<TestTabs onChange={onChange} />);
    await user.click(screen.getByRole("tab", { name: "Tab C" }));
    expect(onChange).toHaveBeenCalledWith("c");
  });

  it("tab panel has role=tabpanel", () => {
    render(<TestTabs />);
    expect(screen.getByRole("tabpanel")).toBeInTheDocument();
  });

  it("inactive panels are not rendered", () => {
    render(<TestTabs defaultValue="a" />);
    expect(screen.queryByText("Panel B content")).not.toBeInTheDocument();
  });

  it("ArrowRight moves focus to next tab", async () => {
    const user = userEvent.setup();
    render(<TestTabs />);
    screen.getByRole("tab", { name: "Tab A" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Tab B" })).toHaveFocus();
  });

  it("ArrowLeft moves focus to previous tab", async () => {
    const user = userEvent.setup();
    render(<TestTabs defaultValue="b" />);
    screen.getByRole("tab", { name: "Tab B" }).focus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Tab A" })).toHaveFocus();
  });

  it("Home key moves focus to first tab", async () => {
    const user = userEvent.setup();
    render(<TestTabs defaultValue="c" />);
    screen.getByRole("tab", { name: "Tab C" }).focus();
    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Tab A" })).toHaveFocus();
  });

  it("End key moves focus to last tab", async () => {
    const user = userEvent.setup();
    render(<TestTabs />);
    screen.getByRole("tab", { name: "Tab A" }).focus();
    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Tab C" })).toHaveFocus();
  });
});
