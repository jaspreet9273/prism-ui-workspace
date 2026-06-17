import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Checkbox, CheckboxGroup } from "../src/components/Checkbox";

const meta = {
  title: "Phase 2/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: "Accept terms and conditions" } };

export const Checked: Story = { args: { label: "Checked by default", defaultChecked: true } };

export const Indeterminate: Story = {
  args: { label: "Select all (indeterminate)", indeterminate: true },
};

export const WithHelperText: Story = {
  args: { label: "Subscribe to newsletter", helperText: "We send one email per week." },
};

export const WithError: Story = {
  args: { label: "Accept terms", errorText: "You must accept the terms to continue." },
};

export const Disabled: Story = { args: { label: "Disabled option", disabled: true } };

export const Group: StoryObj = {
  render: () => {
    const [val, setVal] = useState(["react"]);
    return (
      <CheckboxGroup label="Frameworks" value={val} onChange={setVal}>
        <Checkbox value="react" label="React" />
        <Checkbox value="vue" label="Vue" />
        <Checkbox value="svelte" label="Svelte" />
        <Checkbox value="solid" label="SolidJS" disabled />
      </CheckboxGroup>
    );
  },
};
