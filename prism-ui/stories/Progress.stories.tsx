import type { Meta, StoryObj } from "@storybook/react";
import React, { useEffect, useState } from "react";
import { Progress } from "../src/components/Progress";

const meta = {
  title: "Phase 3/Progress",
  component: Progress,
  tags: ["autodocs"],
} satisfies Meta<typeof Progress>;

export default meta;

export const Determinate: StoryObj = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 320 }}>
      <Progress value={0}   aria-label="Empty" />
      <Progress value={25}  aria-label="25%" />
      <Progress value={50}  aria-label="50%" />
      <Progress value={75}  aria-label="75%" />
      <Progress value={100} aria-label="Complete" />
    </div>
  ),
};

export const Variants: StoryObj = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 320 }}>
      <Progress value={60} variant="default" aria-label="Default" />
      <Progress value={60} variant="success" aria-label="Success" />
      <Progress value={60} variant="warning" aria-label="Warning" />
      <Progress value={60} variant="danger"  aria-label="Danger"  />
    </div>
  ),
};

export const Sizes: StoryObj = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 320 }}>
      <Progress value={60} size="xs" aria-label="XS" />
      <Progress value={60} size="sm" aria-label="SM" />
      <Progress value={60} size="md" aria-label="MD" />
      <Progress value={60} size="lg" aria-label="LG" />
    </div>
  ),
};

export const Indeterminate: StoryObj = {
  render: () => <Progress aria-label="Loading content" style={{ width: 320 }} />,
};

export const Animated: StoryObj = {
  render: () => {
    const [value, setValue] = useState(0);
    useEffect(() => {
      const t = setInterval(() => setValue((v) => v >= 100 ? 0 : v + 5), 200);
      return () => clearInterval(t);
    }, []);
    return (
      <Progress
        value={value}
        aria-label="Upload progress"
        aria-valuetext={`${value}% uploaded`}
        style={{ width: 320 }}
      />
    );
  },
};
