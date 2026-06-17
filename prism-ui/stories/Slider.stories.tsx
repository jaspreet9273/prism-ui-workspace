import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Slider } from "../src/components/Slider";

const meta = {
  title: "Phase 3/Slider",
  component: Slider,
  tags: ["autodocs"],
} satisfies Meta<typeof Slider>;

export default meta;

export const Single: StoryObj = {
  render: () => {
    const [v, setV] = useState(40);
    return (
      <div style={{ padding: "16px 0", width: 300 }}>
        <Slider value={v} onChange={(val) => setV(val as number)} aria-label="Volume" />
        <p style={{ marginTop: 8, fontSize: 13, color: "#64748b" }}>Value: {v}</p>
      </div>
    );
  },
};

export const Range: StoryObj = {
  render: () => {
    const [v, setV] = useState<[number, number]>([20, 80]);
    return (
      <div style={{ padding: "16px 0", width: 300 }}>
        <Slider value={v} onChange={(val) => setV(val as [number, number])} aria-label={["Min", "Max"]} />
        <p style={{ marginTop: 8, fontSize: 13, color: "#64748b" }}>Range: {v[0]} – {v[1]}</p>
      </div>
    );
  },
};

export const WithStep: StoryObj = {
  render: () => {
    const [v, setV] = useState(0);
    return (
      <div style={{ padding: "16px 0", width: 300 }}>
        <Slider value={v} onChange={(val) => setV(val as number)} min={0} max={100} step={10} aria-label="Quantity" />
        <p style={{ marginTop: 8, fontSize: 13, color: "#64748b" }}>Value: {v}</p>
      </div>
    );
  },
};

export const Disabled: StoryObj = {
  render: () => (
    <div style={{ padding: "16px 0", width: 300 }}>
      <Slider defaultValue={40} disabled aria-label="Disabled" />
    </div>
  ),
};
