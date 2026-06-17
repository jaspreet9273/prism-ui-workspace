import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Accordion } from "../src/components/Accordion";

const meta = { title: "Phase 2/Accordion", tags: ["autodocs"] } satisfies Meta;
export default meta;

const items = [
  { value: "a", title: "What is PrismUI?", content: "PrismUI is a headless React component library with zero styling opinions." },
  { value: "b", title: "How do I style it?", content: "Target data-* attributes in your CSS. Every element exposes semantic data attributes." },
  { value: "c", title: "Does it support dark mode?", content: "Yes — via the PrismProvider theming system and CSS custom properties." },
];

export const Single: StoryObj = {
  render: () => (
    <Accordion.Root type="single" collapsible>
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>{item.title}</Accordion.Trigger>
          <Accordion.Content><p>{item.content}</p></Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  ),
};

export const Multiple: StoryObj = {
  render: () => (
    <Accordion.Root type="multiple">
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>{item.title}</Accordion.Trigger>
          <Accordion.Content><p>{item.content}</p></Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  ),
};

export const DefaultOpen: StoryObj = {
  render: () => (
    <Accordion.Root type="single" defaultValue="a" collapsible>
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Trigger>{item.title}</Accordion.Trigger>
          <Accordion.Content><p>{item.content}</p></Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  ),
};
