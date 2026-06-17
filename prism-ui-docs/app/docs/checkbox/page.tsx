"use client";

import { useState } from "react";
import { Checkbox, CheckboxGroup } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const checkboxProps: PropDef[] = [
  {
    name: "checked",
    type: "boolean",
    description: "Controlled checked state.",
  },
  {
    name: "defaultChecked",
    type: "boolean",
    default: "false",
    description: "Default state for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(checked: boolean) => void",
    description: "Called when checked state changes.",
  },
  {
    name: "indeterminate",
    type: "boolean",
    default: "false",
    description: "Sets aria-checked=mixed and the indeterminate DOM property.",
  },
  { name: "label", type: "string", description: "Visible label text." },
  {
    name: "helperText",
    type: "string",
    description: "Helper text shown below.",
  },
  {
    name: "errorText",
    type: "string",
    description: "Error message. Sets aria-invalid.",
  },
  { name: "disabled", type: "boolean", description: "Disables the checkbox." },
];

const groupProps: PropDef[] = [
  {
    name: "value",
    type: "string[]",
    description: "Controlled selected values.",
  },
  {
    name: "defaultValue",
    type: "string[]",
    default: "[]",
    description: "Default selected values for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(value: string[]) => void",
    description: "Called when selection changes.",
  },
  {
    name: "name",
    type: "string",
    description: "Shared name attribute for all checkboxes.",
  },
  {
    name: "disabled",
    type: "boolean",
    description: "Disables all checkboxes in the group.",
  },
  {
    name: "label",
    type: "string",
    description: "Group label rendered as a legend.",
  },
];

const defaultCode = `<Checkbox label="Accept terms and conditions" />`;

const statesCode = `<Checkbox label="Unchecked" />
<Checkbox label="Checked" defaultChecked />
<Checkbox label="Indeterminate" indeterminate />
<Checkbox label="Disabled" disabled />
<Checkbox label="Disabled checked" disabled defaultChecked />`;

const helperCode = `<Checkbox
  label="Subscribe to newsletter"
  helperText="We send one email per week, no spam."
/>`;

const errorCode = `<Checkbox
  label="Accept terms and conditions"
  errorText="You must accept the terms to continue."
/>`;

const controlledCode = `const [checked, setChecked] = useState(false);

<Checkbox
  label="Enable dark mode"
  checked={checked}
  onChange={setChecked}
/>`;

const groupCode = `const [selected, setSelected] = useState(["react"]);

<CheckboxGroup label="Frameworks" value={selected} onChange={setSelected}>
  <Checkbox value="react" label="React" />
  <Checkbox value="vue" label="Vue" />
  <Checkbox value="svelte" label="Svelte" />
  <Checkbox value="solid" label="SolidJS" disabled />
</CheckboxGroup>`;

export default function CheckboxPage() {
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState(["react"]);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Checkbox"
        badge="Stable"
        description="Accessible checkbox with indeterminate state, helper text, error messages, and multi-checkbox group support. Native input — no custom ARIA role needed."
      />

      <CodeBlock code={`import { Checkbox, CheckboxGroup } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Default
      </h2>
      <ComponentPreview
        preview={<Checkbox label="Accept terms and conditions" />}
        code={defaultCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        States
      </h2>
      <ComponentPreview
        preview={
          <div className="flex flex-col gap-3">
            <Checkbox label="Unchecked" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="Indeterminate" indeterminate />
            <Checkbox label="Disabled" disabled />
            <Checkbox label="Disabled checked" disabled defaultChecked />
          </div>
        }
        code={statesCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        With helper text
      </h2>
      <ComponentPreview
        preview={
          <Checkbox
            label="Subscribe to newsletter"
            helperText="We send one email per week, no spam."
          />
        }
        code={helperCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        With error
      </h2>
      <ComponentPreview
        preview={
          <Checkbox
            label="Accept terms and conditions"
            errorText="You must accept the terms to continue."
          />
        }
        code={errorCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Controlled
      </h2>
      <ComponentPreview
        preview={
          <div className="flex flex-col gap-3 items-start">
            <Checkbox
              label="Enable dark mode"
              checked={checked}
              onChange={setChecked}
            />
            <p className="text-xs text-[var(--text-muted)] font-mono">
              checked: {String(checked)}
            </p>
          </div>
        }
        code={controlledCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        CheckboxGroup
      </h2>
      <ComponentPreview
        preview={
          <div className="flex flex-col gap-3 items-start">
            <CheckboxGroup
              label="Frameworks"
              value={selected}
              onChange={setSelected}
            >
              <Checkbox value="react" label="React" />
              <Checkbox value="vue" label="Vue" />
              <Checkbox value="svelte" label="Svelte" />
              <Checkbox value="solid" label="SolidJS" disabled />
            </CheckboxGroup>
            <p className="text-xs text-[var(--text-muted)] font-mono">
              selected: [{selected.join(", ")}]
            </p>
          </div>
        }
        code={groupCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Sub-components
      </h2>
      <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Component
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {[
              [
                "Checkbox",
                "Individual checkbox with label, helper text, and error message.",
              ],
              [
                "CheckboxGroup",
                "Groups checkboxes in a fieldset with shared value state.",
              ],
            ].map(([name, desc]) => (
              <tr
                key={name}
                className="hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <td className="px-4 py-2.5 font-mono text-xs text-brand-600 dark:text-brand-400 font-semibold">
                  {name}
                </td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">
                  {desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">
        Checkbox props
      </h2>
      <PropsTable props={checkboxProps} />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">
        CheckboxGroup props
      </h2>
      <PropsTable props={groupProps} />

      <Callout variant="info" title="Checkbox vs Switch">
        Use Checkbox for form submission scenarios where the value is saved on
        submit. Use Switch for immediate-effect toggles like enabling dark mode
        or notifications.
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Accessibility
      </h2>
      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Native
          input type=checkbox — no ARIA role needed.
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          aria-checked=mixed when indeterminate is true.
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Label
          linked via htmlFor / id automatically.
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          aria-invalid set when errorText is present.
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>errorText
          uses role=alert and aria-live=polite.
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          CheckboxGroup wraps in a fieldset with legend for AT grouping.
        </li>
      </ul>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Guidelines
      </h2>
      <DoDont
        items={[
          {
            type: "do",
            text: "Always provide a visible label — never rely on placeholder or title alone.",
          },
          {
            type: "do",
            text: "Use CheckboxGroup when checkboxes are logically related.",
          },
          {
            type: "do",
            text: "Use errorText (not just a red border) to describe what went wrong.",
          },
          {
            type: "dont",
            text: "Use Checkbox for immediate-effect toggles — use Switch instead.",
          },
          { type: "dont", text: "Nest CheckboxGroups inside each other." },
          {
            type: "dont",
            text: "Use disabled without explaining why the option is unavailable.",
          },
        ]}
      />
    </div>
  );
}
