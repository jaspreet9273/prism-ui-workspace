import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Badge } from "../src/components/Badge";

const meta = {
  title: "Phase 3/Badge",
  component: Badge,
  tags: ["autodocs"],
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {(["default","primary","secondary","success","warning","danger","info","outline"] as const).map((v) => (
        <Badge key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</Badge>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  ),
};

export const Dot: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Badge dot variant="success" aria-label="Online" />
      <Badge dot variant="danger" aria-label="Offline" />
      <Badge dot variant="warning" aria-label="Away" />
      <Badge dot variant="default" aria-label="Unknown" />
    </div>
  ),
};

export const WithCount: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      <div style={{ position: "relative", display: "inline-flex" }}>
        <span>Notifications</span>
        <Badge variant="danger" size="sm" style={{ position: "absolute", top: -8, right: -12 }} aria-label="3 unread notifications">3</Badge>
      </div>
    </div>
  ),
};
