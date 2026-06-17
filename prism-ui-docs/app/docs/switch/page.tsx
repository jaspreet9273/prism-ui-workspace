"use client";
import { useState } from "react";
import { Switch } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  { name: "checked", type: "boolean", description: "Controlled on/off state." },
  { name: "defaultChecked", type: "boolean", default: "false", description: "Default state for uncontrolled usage." },
  { name: "onChange", type: "(checked: boolean) => void", description: "Called when toggled." },
  { name: "label", type: "string", description: "Visible label text." },
  { name: "helperText", type: "string", description: "Helper text below." },
  { name: "disabled", type: "boolean", description: "Uses aria-disabled so the switch stays focusable." },
  { name: "aria-label", type: "string", description: "Accessible label when no visible label is provided." },
];

const defaultCode = `<Switch label="Enable notifications" />`;

const statesCode = `<Switch label="Off (default)" />
<Switch label="On by default" defaultChecked />
<Switch label="Disabled off" disabled />
<Switch label="Disabled on" disabled defaultChecked />`;

const helperCode = `<Switch
  label="Auto-save"
  helperText="Saves your work every 30 seconds."
  defaultChecked
/>`;

const controlledCode = `const [darkMode, setDarkMode] = useState(false);

<Switch
  label="Dark mode"
  checked={darkMode}
  onChange={setDarkMode}
/>`;

export default function SwitchPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Switch"
        badge="Stable"
        description="Toggle switch implementing role=switch. For immediate-effect toggles like dark mode or notifications. Use Checkbox for form submission scenarios."
      />

      <CodeBlock code={`import { Switch } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Default</h2>
      <ComponentPreview
        preview={<Switch label="Enable notifications" />}
        code={defaultCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">States</h2>
      <ComponentPreview
        preview={
          <div className="flex flex-col gap-4">
            <Switch label="Off (default)" />
            <Switch label="On by default" defaultChecked />
            <Switch label="Disabled off" disabled />
            <Switch label="Disabled on" disabled defaultChecked />
          </div>
        }
        code={statesCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">With helper text</h2>
      <ComponentPreview
        preview={
          <Switch
            label="Auto-save"
            helperText="Saves your work every 30 seconds."
            defaultChecked
          />
        }
        code={helperCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Controlled</h2>
      <ComponentPreview
        preview={
          <div className="flex flex-col gap-4 items-start">
            <Switch label="Dark mode" checked={darkMode} onChange={setDarkMode} />
            <Switch label="Notifications" checked={notifications} onChange={setNotifications} />
            <p className="text-xs text-[var(--text-muted)] font-mono">
              dark: {String(darkMode)}, notifications: {String(notifications)}
            </p>
          </div>
        }
        code={controlledCode}
      />

      <Callout variant="info" title="Switch vs Checkbox">
        Switch is for toggles that take immediate effect (dark mode, airplane mode).
        Checkbox is for form fields where the value is submitted with a form.
      </Callout>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Props</h2>
      <PropsTable props={props} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Use for settings that take immediate effect." },
        { type: "do", text: "Provide a clear label describing what the switch controls." },
        { type: "do", text: "Use helperText to explain what changes when toggled." },
        { type: "dont", text: "Use Switch inside a form that needs to be submitted — use Checkbox." },
        { type: "dont", text: "Use Switch for multi-select — use CheckboxGroup." },
      ]} />
    </div>
  );
}
