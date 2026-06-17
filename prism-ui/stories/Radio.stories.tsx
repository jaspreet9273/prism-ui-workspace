import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Radio, RadioGroup } from "../src/components/Radio";

const meta = { title: "Phase 2/Radio", tags: ["autodocs"] } satisfies Meta;
export default meta;

export const Default: StoryObj = {
  render: () => (
    <RadioGroup name="demo" label="Pick a framework" defaultValue="react">
      <Radio value="react" label="React" />
      <Radio value="vue" label="Vue" />
      <Radio value="svelte" label="Svelte" />
      <Radio value="solid" label="SolidJS" disabled />
    </RadioGroup>
  ),
};

export const Controlled: StoryObj = {
  render: () => {
    const [val, setVal] = useState("vue");
    return (
      <div>
        <RadioGroup name="controlled" label="Language" value={val} onChange={setVal}>
          <Radio value="ts" label="TypeScript" />
          <Radio value="js" label="JavaScript" />
          <Radio value="rs" label="Rust" />
        </RadioGroup>
        <p style={{ marginTop: 12, fontSize: 13 }}>Selected: <code>{val}</code></p>
      </div>
    );
  },
};

export const WithError: StoryObj = {
  render: () => (
    <RadioGroup name="err" label="Plan" errorText="Please select a plan.">
      <Radio value="free" label="Free" />
      <Radio value="pro" label="Pro" />
    </RadioGroup>
  ),
};
