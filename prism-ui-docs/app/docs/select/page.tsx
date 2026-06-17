"use client";

import { useState } from "react";
import { Select } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const rootProps: PropDef[] = [
  { name: "value", type: "string", description: "Controlled selected value." },
  {
    name: "defaultValue",
    type: "string",
    description: "Default selected value for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(value: string) => void",
    description: "Called when the selected value changes.",
  },
  {
    name: "open",
    type: "boolean",
    description: "Controlled open state of the dropdown.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    default: "false",
    description: "Default open state for uncontrolled usage.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    description: "Called when the dropdown opens or closes.",
  },
];

const keyboardRows = [
  ["Click / Enter / Space / ↓", "Open the dropdown"],
  ["↑", "Open and focus the last option"],
  ["↓ / ↑  (while open)", "Move to next / previous enabled option"],
  ["Home", "Move to first enabled option"],
  ["End", "Move to last enabled option"],
  ["Enter / Space  (while open)", "Select the focused option and close"],
  ["Escape", "Close the dropdown without selecting"],
];

const defaultCode = `<Select.Root value={value} onChange={setValue}>
  <Select.Label>Framework</Select.Label>
  <Select.Trigger placeholder="Pick a framework" />
  <Select.Content>
    <Select.Item value="react">React</Select.Item>
    <Select.Item value="vue">Vue</Select.Item>
    <Select.Item value="svelte">Svelte</Select.Item>
    <Select.Item value="solid">SolidJS</Select.Item>
  </Select.Content>
</Select.Root>`;

const disabledCode = `<Select.Item value="enterprise" disabled>
  Enterprise (contact us)
</Select.Item>`;

const uncontrolledCode = `<Select.Root defaultValue="react">
  <Select.Label>Framework</Select.Label>
  <Select.Trigger />
  <Select.Content>
    <Select.Item value="react">React</Select.Item>
    <Select.Item value="vue">Vue</Select.Item>
  </Select.Content>
</Select.Root>`;

export default function SelectPage() {
  const [val, setVal] = useState("");

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Select"
        description="ARIA combobox + listbox pattern with full keyboard navigation. Supports controlled and uncontrolled modes, disabled options, and custom triggers."
        badge="Stable"
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Import
      </h2>
      <CodeBlock code={`import { Select } from "prism-ui";`} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Default (controlled)
      </h2>
      <ComponentPreview
        preview={
          <div className="w-64">
            <Select.Root value={val} onChange={setVal}>
              <Select.Label>Framework</Select.Label>
              <Select.Trigger placeholder="Pick a framework" />
              <Select.Content>
                <Select.Item value="react">React</Select.Item>
                <Select.Item value="vue">Vue</Select.Item>
                <Select.Item value="svelte">Svelte</Select.Item>
                <Select.Item value="solid">SolidJS</Select.Item>
              </Select.Content>
            </Select.Root>
            {val && (
              <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                selected: {val}
              </p>
            )}
          </div>
        }
        code={defaultCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Uncontrolled
      </h2>
      <ComponentPreview
        preview={
          <div className="w-64">
            <Select.Root defaultValue="react">
              <Select.Label>Framework</Select.Label>
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="react">React</Select.Item>
                <Select.Item value="vue">Vue</Select.Item>
                <Select.Item value="svelte">Svelte</Select.Item>
              </Select.Content>
            </Select.Root>
          </div>
        }
        code={uncontrolledCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        With disabled options
      </h2>
      <ComponentPreview
        preview={
          <div className="w-64">
            <Select.Root defaultValue="free">
              <Select.Label>Subscription plan</Select.Label>
              <Select.Trigger />
              <Select.Content>
                <Select.Item value="free">Free</Select.Item>
                <Select.Item value="pro">Pro — $12/mo</Select.Item>
                <Select.Item value="enterprise" disabled>
                  Enterprise (contact us)
                </Select.Item>
              </Select.Content>
            </Select.Root>
          </div>
        }
        code={disabledCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Keyboard navigation
      </h2>
      <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Key
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {keyboardRows.map(([key, action], i) => (
              <tr
                key={i}
                className="hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <td className="px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  {key}
                </td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">
                  {action}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Select.Root props
      </h2>
      <PropsTable props={rootProps} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Accessibility
      </h2>
      <Callout variant="info" title="ARIA combobox pattern">
        The trigger uses role=combobox with aria-haspopup=listbox and
        aria-expanded. Options use role=option with aria-selected and
        aria-disabled. The label is linked via aria-labelledby.
      </Callout>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Guidelines
      </h2>
      <DoDont
        items={[
          {
            type: "do",
            text: "Always include Select.Label for screen reader users.",
          },
          {
            type: "do",
            text: "Use disabled on unavailable options — do not hide them.",
          },
          {
            type: "do",
            text: "Provide a meaningful placeholder that is not a real option.",
          },
          {
            type: "dont",
            text: "Use Select for binary choices — use a checkbox or toggle instead.",
          },
          {
            type: "dont",
            text: "Exceed 10–12 options without adding a search filter.",
          },
          {
            type: "dont",
            text: "Use Select for navigation — use a nav element with links instead.",
          },
        ]}
      />
    </div>
  );
}
