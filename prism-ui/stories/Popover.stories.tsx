import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Popover } from "../src/components/Popover";

const meta = { title: "Phase 2/Popover", tags: ["autodocs"] } satisfies Meta;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger>Open popover</Popover.Trigger>
      <Popover.Content container={null} placement="bottom">
        <Popover.Close />
        <p style={{ margin: 0, fontWeight: 600 }}>Settings</p>
        <p style={{ margin: "8px 0 0", fontSize: 14, color: "#64748b" }}>
          Manage your account settings and preferences.
        </p>
      </Popover.Content>
    </Popover.Root>
  ),
};

export const Controlled: StoryObj = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <div>
        <button onClick={() => setOpen(true)}>Open externally</button>
        <Popover.Root open={open} onOpenChange={setOpen}>
          <Popover.Trigger>Toggle</Popover.Trigger>
          <Popover.Content container={null}>
            <p>Controlled popover</p>
            <Popover.Close />
          </Popover.Content>
        </Popover.Root>
      </div>
    );
  },
};
