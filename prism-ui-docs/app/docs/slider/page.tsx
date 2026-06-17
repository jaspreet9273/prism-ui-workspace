"use client";
import { useState } from "react";
import { Slider } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  { name: "value", type: "number | [number, number]", description: "Controlled value. Tuple triggers range mode." },
  { name: "defaultValue", type: "number | [number, number]", description: "Default value for uncontrolled usage." },
  { name: "onChange", type: "(value: number | [number, number]) => void", description: "Called when value changes." },
  { name: "min", type: "number", default: "0", description: "Minimum value." },
  { name: "max", type: "number", default: "100", description: "Maximum value." },
  { name: "step", type: "number", default: "1", description: "Step increment." },
  { name: "disabled", type: "boolean", default: "false", description: "Disables the slider." },
  { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Slider orientation." },
  { name: "aria-label", type: "string | [string, string]", description: "Label for single thumb or [minLabel, maxLabel] for range." },
];

const singleCode = `const [volume, setVolume] = useState(40);

<Slider
  value={volume}
  onChange={(v) => setVolume(v as number)}
  aria-label="Volume"
/>`;

const rangeCode = `const [range, setRange] = useState<[number, number]>([20, 80]);

<Slider
  value={range}
  onChange={(v) => setRange(v as [number, number])}
  aria-label={["Minimum price", "Maximum price"]}
/>`;

const stepCode = `<Slider
  defaultValue={0}
  min={0}
  max={100}
  step={10}
  aria-label="Quantity"
/>`;

const keyboardRows = [
  ["← / ↓", "Decrease by step"],
  ["→ / ↑", "Increase by step"],
  ["Page Down", "Decrease by 10%"],
  ["Page Up", "Increase by 10%"],
  ["Home", "Jump to minimum"],
  ["End", "Jump to maximum"],
];

export default function SliderPage() {
  const [volume, setVolume] = useState(40);
  const [range, setRange] = useState<[number, number]>([20, 80]);
  const [stepped, setStepped] = useState(0);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Slider"
        badge="Stable"
        description="Single value and two-thumb range slider. Built on native input[type=range] for full browser accessibility support."
      />

      <CodeBlock code={`import { Slider } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Single</h2>
      <ComponentPreview
        code={singleCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-3">
            <Slider value={volume} onChange={(v) => setVolume(v as number)} aria-label="Volume" />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>0</span>
              <span className="font-mono font-semibold text-[var(--text-primary)]">{volume}</span>
              <span>100</span>
            </div>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Range</h2>
      <ComponentPreview
        code={rangeCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-3">
            <Slider value={range} onChange={(v) => setRange(v as [number, number])} aria-label={["Minimum price", "Maximum price"]} />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span className="font-mono font-semibold text-[var(--text-primary)]">${range[0]}</span>
              <span className="font-mono font-semibold text-[var(--text-primary)]">${range[1]}</span>
            </div>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">With step</h2>
      <ComponentPreview
        code={stepCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-3">
            <Slider value={stepped} onChange={(v) => setStepped(v as number)} min={0} max={100} step={10} aria-label="Quantity" />
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              {[0,10,20,30,40,50,60,70,80,90,100].map((v) => (
                <span key={v} className={v === stepped ? "font-bold text-brand-600" : ""}>{v}</span>
              ))}
            </div>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Disabled</h2>
      <ComponentPreview
        code={`<Slider defaultValue={40} disabled aria-label="Disabled" />`}
        preview={
          <div className="w-full max-w-sm">
            <Slider defaultValue={40} disabled aria-label="Disabled" />
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Keyboard</h2>
      <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Key</th>
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Action</th>
          </tr></thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {keyboardRows.map(([k,v]) => (
              <tr key={k} className="hover:bg-[var(--bg-subtle)]">
                <td className="px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">{k}</td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Props</h2>
      <PropsTable props={props} />

      <Callout variant="tip" title="Native range input">
        Each thumb is a native input[type=range]. This gives you full browser keyboard
        support, OS-level accessibility, and mobile touch handling for free.
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Always provide aria-label or aria-labelledby — range inputs have no implicit label." },
        { type: "do", text: "Use aria-valuetext for non-obvious values: '$40' instead of '40'." },
        { type: "do", text: "Use step to constrain values to meaningful increments." },
        { type: "dont", text: "Use a slider when an exact number input is more appropriate." },
        { type: "dont", text: "Set min === max — it creates a disabled-looking but enabled slider." },
      ]} />
    </div>
  );
}
