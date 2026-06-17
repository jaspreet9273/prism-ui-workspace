import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Separator } from "../src/components/Separator";

const meta = {
  title: "Phase 3/Separator",
  component: Separator,
  tags: ["autodocs"],
} satisfies Meta<typeof Separator>;

export default meta;

export const Horizontal: StoryObj = {
  render: () => (
    <div style={{ width: 320, display: "flex", flexDirection: "column", gap: 16 }}>
      <p style={{ margin: 0, color: "#475569", fontSize: 14 }}>Section A</p>
      <Separator />
      <p style={{ margin: 0, color: "#475569", fontSize: 14 }}>Section B</p>
    </div>
  ),
};

export const Vertical: StoryObj = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, height: 32 }}>
      <span style={{ color: "#475569", fontSize: 14 }}>Home</span>
      <Separator orientation="vertical" />
      <span style={{ color: "#475569", fontSize: 14 }}>About</span>
      <Separator orientation="vertical" />
      <span style={{ color: "#475569", fontSize: 14 }}>Contact</span>
    </div>
  ),
};

export const WithLabel: StoryObj = {
  render: () => (
    <div style={{ width: 320, display: "flex", flexDirection: "column", gap: 16 }}>
      <button data-variant="solid" data-size="md" style={{ width: "100%" }}>Continue with Google</button>
      <Separator label="or" />
      <button data-variant="outline" data-size="md" style={{ width: "100%" }}>Sign in with email</button>
    </div>
  ),
};

export const Variants: StoryObj = {
  render: () => (
    <div style={{ width: 320, display: "flex", flexDirection: "column", gap: 20 }}>
      <Separator variant="default" />
      <Separator variant="dashed" />
      <Separator variant="dotted" />
    </div>
  ),
};
