import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Avatar, AvatarGroup } from "../src/components/Avatar";

const meta = {
  title: "Phase 3/Avatar",
  component: Avatar,
  tags: ["autodocs"],
} satisfies Meta<typeof Avatar>;

export default meta;

export const Sizes: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {(["xs","sm","md","lg","xl","2xl"] as const).map((s) => (
        <Avatar key={s} initials="JD" alt="Jane Doe" size={s} />
      ))}
    </div>
  ),
};

export const Shapes: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Avatar initials="JD" alt="Jane Doe" shape="circle" size="lg" />
      <Avatar initials="JD" alt="Jane Doe" shape="square" size="lg" />
    </div>
  ),
};

export const WithStatus: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Avatar initials="AL" alt="Alice" size="lg" status="online" statusLabel="Alice is online" />
      <Avatar initials="BO" alt="Bob"   size="lg" status="busy"   statusLabel="Bob is busy" />
      <Avatar initials="CA" alt="Carol" size="lg" status="away"   statusLabel="Carol is away" />
      <Avatar initials="DX" alt="Dave"  size="lg" status="offline" statusLabel="Dave is offline" />
    </div>
  ),
};

export const Fallbacks: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Avatar src="https://i.pravatar.cc/150?u=jane" alt="Jane Smith" size="lg" />
      <Avatar initials="JD" alt="Jane Doe" size="lg" />
      <Avatar alt="" size="lg" />
    </div>
  ),
};

export const Group: StoryObj = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <AvatarGroup max={4}>
        {["Alice","Bob","Carol","Dave","Eve","Frank"].map((name) => (
          <Avatar key={name} initials={name.slice(0,2).toUpperCase()} alt={name} size="md" />
        ))}
      </AvatarGroup>
    </div>
  ),
};
