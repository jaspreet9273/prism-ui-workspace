"use client";
import { useState, useEffect } from "react";
import { Progress } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  { name: "value", type: "number", description: "Current value (0–max). Omit for indeterminate mode." },
  { name: "max", type: "number", default: "100", description: "Maximum value." },
  { name: "size", type: '"xs"|"sm"|"md"|"lg"', default: '"md"', description: "Height of the track." },
  { name: "variant", type: '"default"|"success"|"warning"|"danger"', default: '"default"', description: "Visual colour variant." },
  { name: "aria-label", type: "string", description: "Required accessible label describing what is being measured." },
  { name: "aria-valuetext", type: "string", description: "Human-readable progress e.g. '3 of 10 files uploaded'." },
];

const determinateCode = `<Progress value={60} aria-label="Upload progress" />`;
const indeterminateCode = `<Progress aria-label="Loading content" />`;
const variantsCode = `<Progress value={60} variant="default" aria-label="Default" />
<Progress value={60} variant="success" aria-label="Success" />
<Progress value={60} variant="warning" aria-label="Warning" />
<Progress value={60} variant="danger"  aria-label="Danger"  />`;
const sizesCode = `<Progress value={60} size="xs" aria-label="XS" />
<Progress value={60} size="sm" aria-label="SM" />
<Progress value={60} size="md" aria-label="MD" />
<Progress value={60} size="lg" aria-label="LG" />`;
const customCode = `<Progress
  value={3}
  max={10}
  aria-label="File upload"
  aria-valuetext="3 of 10 files uploaded"
/>`;

export default function ProgressPage() {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setAnimated((v) => v >= 100 ? 0 : v + 2), 80);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Progress"
        badge="Stable"
        description="Progress bar with determinate and indeterminate modes. Full ARIA progressbar pattern — valuenow, valuemin, valuemax, valuetext."
      />

      <CodeBlock code={`import { Progress } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Determinate</h2>
      <ComponentPreview
        code={determinateCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-3">
            {[0, 25, 50, 75, 100].map((v) => (
              <div key={v} className="flex items-center gap-3">
                <Progress value={v} aria-label={`${v}%`} className="flex-1" />
                <span className="text-xs text-[var(--text-muted)] w-8 text-right">{v}%</span>
              </div>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Indeterminate</h2>
      <ComponentPreview
        code={indeterminateCode}
        preview={<Progress aria-label="Loading content" className="w-full max-w-sm" />}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Animated (live)</h2>
      <Preview>
        <div className="w-full max-w-sm flex flex-col gap-2">
          <Progress value={animated} aria-label="Upload progress" aria-valuetext={`${animated}% uploaded`} />
          <p className="text-xs text-[var(--text-muted)] text-right">{animated}%</p>
        </div>
      </Preview>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Variants</h2>
      <ComponentPreview
        code={variantsCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-3">
            {(["default","success","warning","danger"] as const).map((v) => (
              <div key={v} className="flex items-center gap-3">
                <Progress value={60} variant={v} aria-label={v} className="flex-1" />
                <span className="text-xs text-[var(--text-muted)] w-16">{v}</span>
              </div>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Sizes</h2>
      <ComponentPreview
        code={sizesCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-3">
            {(["xs","sm","md","lg"] as const).map((s) => (
              <div key={s} className="flex items-center gap-3">
                <Progress value={60} size={s} aria-label={s} className="flex-1" />
                <span className="text-xs text-[var(--text-muted)] w-6">{s}</span>
              </div>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Props</h2>
      <PropsTable props={props} />

      <Callout variant="info" title="Always provide aria-label">
        Progress bars have no visible label by default. Always pass aria-label or aria-labelledby
        so screen readers can announce what is being measured.
      </Callout>
    </div>
  );
}
