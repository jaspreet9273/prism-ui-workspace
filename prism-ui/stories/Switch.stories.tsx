import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Switch } from "../src/components/Switch";

const meta = {
  title: "Phase 2/Switch",
  component: Switch,
  tags: ["autodocs"],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: "Enable notifications" } };
export const Checked: Story  = { args: { label: "Dark mode", defaultChecked: true } };
export const Disabled: Story = { args: { label: "Unavailable feature", disabled: true, defaultChecked: true } };

export const WithHelper: Story = {
  args: { label: "Auto-save", helperText: "Saves your work every 30 seconds." },
};

export const Controlled: StoryObj = {
  render: () => {
    const [on, setOn] = useState(false);
    return (
      <div>
        <Switch label="Airplane mode" checked={on} onChange={setOn} />
        <p style={{ marginTop: 12, fontSize: 13 }}>State: <code>{on ? "on" : "off"}</code></p>
      </div>
    );
  },
};
