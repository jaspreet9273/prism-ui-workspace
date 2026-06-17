"use client";
import { useState } from "react";
import { Radio, RadioGroup } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const groupProps: PropDef[] = [
  { name: "name", type: "string", required: true, description: "Shared name for all radio inputs. Required for keyboard navigation." },
  { name: "value", type: "string", description: "Controlled selected value." },
  { name: "defaultValue", type: "string", description: "Default value for uncontrolled usage." },
  { name: "onChange", type: "(value: string) => void", description: "Called when selection changes." },
  { name: "disabled", type: "boolean", description: "Disables all radios in the group." },
  { name: "label", type: "string", description: "Group label rendered as a legend." },
  { name: "errorText", type: "string", description: "Error message for the group." },
];

const radioProps: PropDef[] = [
  { name: "value", type: "string", required: true, description: "The value this radio represents." },
  { name: "label", type: "string", description: "Visible label text." },
  { name: "helperText", type: "string", description: "Helper text below the radio." },
  { name: "disabled", type: "boolean", description: "Disables this individual radio." },
];

const defaultCode = `<RadioGroup name="plan" label="Billing plan" defaultValue="pro">
  <Radio value="free" label="Free" helperText="Up to 3 projects." />
  <Radio value="pro" label="Pro" helperText="Unlimited projects." />
  <Radio value="enterprise" label="Enterprise" helperText="Custom pricing." />
</RadioGroup>`;

const controlledCode = `const [plan, setPlan] = useState("pro");

<RadioGroup name="plan" label="Billing plan" value={plan} onChange={setPlan}>
  <Radio value="free" label="Free" />
  <Radio value="pro" label="Pro" />
  <Radio value="enterprise" label="Enterprise" />
</RadioGroup>`;

const disabledCode = `<RadioGroup name="tier" label="Account tier" defaultValue="starter">
  <Radio value="starter" label="Starter" />
  <Radio value="growth" label="Growth" />
  <Radio value="enterprise" label="Enterprise" disabled />
</RadioGroup>`;

const errorCode = `<RadioGroup
  name="size"
  label="T-shirt size"
  errorText="Please select a size to continue."
>
  <Radio value="sm" label="Small" />
  <Radio value="md" label="Medium" />
  <Radio value="lg" label="Large" />
</RadioGroup>`;

export default function RadioPage() {
  const [plan, setPlan] = useState("pro");

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Radio"
        badge="Stable"
        description="Accessible radio button group. Arrow key navigation is handled natively by the browser via the shared name attribute."
      />

      <CodeBlock code={`import { Radio, RadioGroup } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Default</h2>
      <ComponentPreview
        preview={
          <RadioGroup name="plan-demo" label="Billing plan" defaultValue="pro">
            <Radio value="free" label="Free" helperText="Up to 3 projects." />
            <Radio value="pro" label="Pro" helperText="Unlimited projects." />
            <Radio value="enterprise" label="Enterprise" helperText="Custom pricing." />
          </RadioGroup>
        }
        code={defaultCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Controlled</h2>
      <ComponentPreview
        preview={
          <div className="flex flex-col gap-3 items-start">
            <RadioGroup name="plan-ctrl" label="Billing plan" value={plan} onChange={setPlan}>
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
              <Radio value="enterprise" label="Enterprise" />
            </RadioGroup>
            <p className="text-xs text-[var(--text-muted)] font-mono">selected: {plan}</p>
          </div>
        }
        code={controlledCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">With disabled option</h2>
      <ComponentPreview
        preview={
          <RadioGroup name="tier-demo" label="Account tier" defaultValue="starter">
            <Radio value="starter" label="Starter" />
            <Radio value="growth" label="Growth" />
            <Radio value="enterprise" label="Enterprise" disabled />
          </RadioGroup>
        }
        code={disabledCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">With error</h2>
      <ComponentPreview
        preview={
          <RadioGroup name="size-demo" label="T-shirt size" errorText="Please select a size to continue.">
            <Radio value="sm" label="Small" />
            <Radio value="md" label="Medium" />
            <Radio value="lg" label="Large" />
          </RadioGroup>
        }
        code={errorCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Keyboard</h2>
      <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Key</th>
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Action</th>
          </tr></thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {[["↑ / ←","Previous option"],["↓ / →","Next option"],["Space","Select focused option"]].map(([k,v])=>(
              <tr key={k} className="hover:bg-[var(--bg-subtle)]">
                <td className="px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">{k}</td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">RadioGroup props</h2>
      <PropsTable props={groupProps} />
      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Radio props</h2>
      <PropsTable props={radioProps} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Always use RadioGroup — never use Radio standalone." },
        { type: "do", text: "Use disabled on unavailable options — do not hide them." },
        { type: "do", text: "Provide a group label — it is announced before the options." },
        { type: "dont", text: "Use Radio for multi-select — use Checkbox instead." },
        { type: "dont", text: "Pre-select an option unless a sensible default exists." },
      ]} />
    </div>
  );
}
