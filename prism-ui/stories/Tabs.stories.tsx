import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Tabs } from "../src/components/Tabs";

const meta = { title: "Phase 2/Tabs", tags: ["autodocs"] } satisfies Meta;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Tabs.Root defaultValue="preview">
      <Tabs.List>
        <Tabs.Tab value="preview">Preview</Tabs.Tab>
        <Tabs.Tab value="code">Code</Tabs.Tab>
        <Tabs.Tab value="docs">Docs</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="preview"><p>Live component preview</p></Tabs.Panel>
      <Tabs.Panel value="code"><pre>{"<Button variant=\"solid\">Click</Button>"}</pre></Tabs.Panel>
      <Tabs.Panel value="docs"><p>Full API documentation</p></Tabs.Panel>
    </Tabs.Root>
  ),
};

export const Manual: StoryObj = {
  render: () => (
    <Tabs.Root defaultValue="a" activation="manual">
      <Tabs.List>
        <Tabs.Tab value="a">Account</Tabs.Tab>
        <Tabs.Tab value="b">Security</Tabs.Tab>
        <Tabs.Tab value="c">Notifications</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="a"><p>Account settings (manual activation)</p></Tabs.Panel>
      <Tabs.Panel value="b"><p>Security settings</p></Tabs.Panel>
      <Tabs.Panel value="c"><p>Notification preferences</p></Tabs.Panel>
    </Tabs.Root>
  ),
};

export const Vertical: StoryObj = {
  render: () => (
    <Tabs.Root defaultValue="a" orientation="vertical">
      <div style={{ display: "flex", gap: 24 }}>
        <Tabs.List style={{ flexDirection: "column" }}>
          <Tabs.Tab value="a">Profile</Tabs.Tab>
          <Tabs.Tab value="b">Billing</Tabs.Tab>
          <Tabs.Tab value="c">API</Tabs.Tab>
        </Tabs.List>
        <div>
          <Tabs.Panel value="a"><p>Profile settings</p></Tabs.Panel>
          <Tabs.Panel value="b"><p>Billing settings</p></Tabs.Panel>
          <Tabs.Panel value="c"><p>API settings</p></Tabs.Panel>
        </div>
      </div>
    </Tabs.Root>
  ),
};
