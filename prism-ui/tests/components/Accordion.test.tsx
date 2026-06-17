import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "../../src/components/Accordion";

function TestAccordion({ type = "single" as "single" | "multiple", defaultValue }: { type?: "single" | "multiple"; defaultValue?: string | string[] }) {
  return (
    <Accordion.Root type={type} defaultValue={defaultValue} collapsible>
      <Accordion.Item value="a">
        <Accordion.Trigger>Section A</Accordion.Trigger>
        <Accordion.Content>Content A</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="b">
        <Accordion.Trigger>Section B</Accordion.Trigger>
        <Accordion.Content>Content B</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="c">
        <Accordion.Trigger>Section C</Accordion.Trigger>
        <Accordion.Content>Content C</Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}

describe("Accordion", () => {
  it("renders triggers as buttons", () => {
    render(<TestAccordion />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("all panels are collapsed by default", () => {
    render(<TestAccordion />);
    expect(screen.queryByText("Content A")).not.toBeInTheDocument();
  });

  it("opens an item on trigger click", async () => {
    const user = userEvent.setup();
    render(<TestAccordion />);
    await user.click(screen.getByRole("button", { name: /Section A/ }));
    expect(screen.getByText("Content A")).toBeInTheDocument();
  });

  it("closes open item on re-click (collapsible)", async () => {
    const user = userEvent.setup();
    render(<TestAccordion defaultValue="a" />);
    expect(screen.getByText("Content A")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Section A/ }));
    expect(screen.queryByText("Content A")).not.toBeInTheDocument();
  });

  it("single type — closes previous when opening another", async () => {
    const user = userEvent.setup();
    render(<TestAccordion type="single" />);
    await user.click(screen.getByRole("button", { name: /Section A/ }));
    expect(screen.getByText("Content A")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Section B/ }));
    expect(screen.queryByText("Content A")).not.toBeInTheDocument();
    expect(screen.getByText("Content B")).toBeInTheDocument();
  });

  it("multiple type — keeps previous open", async () => {
    const user = userEvent.setup();
    render(<TestAccordion type="multiple" />);
    await user.click(screen.getByRole("button", { name: /Section A/ }));
    await user.click(screen.getByRole("button", { name: /Section B/ }));
    expect(screen.getByText("Content A")).toBeInTheDocument();
    expect(screen.getByText("Content B")).toBeInTheDocument();
  });

  it("trigger has aria-expanded=false when closed", () => {
    render(<TestAccordion />);
    expect(screen.getByRole("button", { name: /Section A/ })).toHaveAttribute("aria-expanded", "false");
  });

  it("trigger has aria-expanded=true when open", async () => {
    const user = userEvent.setup();
    render(<TestAccordion />);
    await user.click(screen.getByRole("button", { name: /Section A/ }));
    expect(screen.getByRole("button", { name: /Section A/ })).toHaveAttribute("aria-expanded", "true");
  });

  it("content has role=region", async () => {
    const user = userEvent.setup();
    render(<TestAccordion />);
    await user.click(screen.getByRole("button", { name: /Section A/ }));
    expect(screen.getByRole("region")).toBeInTheDocument();
  });
});
