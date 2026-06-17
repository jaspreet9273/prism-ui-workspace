import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Spinner } from "../src/components/Spinner";

const meta = {
  title: "Phase 3/Spinner",
  component: Spinner,
  tags: ["autodocs"],
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
      {(["xs","sm","md","lg","xl"] as const).map((s) => (
        <Spinner key={s} size={s} label={`Loading (${s})`} />
      ))}
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
      <Spinner variant="default" />
      <Spinner variant="primary" />
      <div style={{ background: "#1e293b", padding: 12, borderRadius: 8 }}>
        <Spinner variant="white" />
      </div>
    </div>
  ),
};

export const WithLabel: Story = {
  args: { label: "Fetching results…" },
};

export const InButton: Story = {
  render: () => (
    <button data-variant="solid" data-size="md" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Spinner size="xs" variant="white" label="Saving" />
      Saving…
    </button>
  ),
};
