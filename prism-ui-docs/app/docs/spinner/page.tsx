"use client";
import { Spinner, Button } from "prism-ui";
import { useState } from "react";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  { name: "size", type: '"xs"|"sm"|"md"|"lg"|"xl"', default: '"md"', description: "Spinner diameter." },
  { name: "variant", type: '"default"|"primary"|"white"', default: '"default"', description: "Colour variant." },
  { name: "label", type: "string", default: '"Loading"', description: "Accessible label announced by screen readers. Also used as aria-label." },
];

const defaultCode = `<Spinner />`;
const sizesCode = `<Spinner size="xs" />
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
<Spinner size="xl" />`;
const labelCode = `<Spinner label="Fetching search results…" />`;
const inButtonCode = `const [loading, setLoading] = useState(false);

<Button
  variant="solid"
  isLoading={loading}
  onClick={() => setLoading(true)}
>
  Save changes
</Button>

// Or inline with Spinner:
<Button variant="solid" disabled={loading}>
  {loading && <Spinner size="xs" variant="white" label="Saving" />}
  {loading ? "Saving…" : "Save changes"}
</Button>`;

export default function SpinnerPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Spinner"
        badge="Stable"
        description="Animated loading indicator with role=status. Screen readers announce the label immediately on mount."
      />

      <CodeBlock code={`import { Spinner } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Default</h2>
      <ComponentPreview code={defaultCode} preview={<Spinner />} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Sizes</h2>
      <ComponentPreview
        code={sizesCode}
        preview={
          <div className="flex items-center gap-6">
            {(["xs","sm","md","lg","xl"] as const).map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <Spinner size={s} label={`Loading (${s})`} />
                <span className="text-xs text-[var(--text-muted)]">{s}</span>
              </div>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Variants</h2>
      <ComponentPreview
        code={`<Spinner variant="default" />
<Spinner variant="primary" />
<Spinner variant="white" />`}
        preview={
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <Spinner variant="default" />
              <span className="text-xs text-[var(--text-muted)]">default</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner variant="primary" />
              <span className="text-xs text-[var(--text-muted)]">primary</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-slate-800 rounded-lg p-3">
              <Spinner variant="white" />
              <span className="text-xs text-slate-400">white</span>
            </div>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">In a button</h2>
      <ComponentPreview
        code={inButtonCode}
        preview={
          <div className="flex gap-3">
            <Button
              variant="solid"
              onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}
              isLoading={loading}
              loadingLabel="Saving…"
            >
              Save changes
            </Button>
            <Button variant="outline" disabled={loading}>
              {loading && <Spinner size="xs" variant="default" label="Saving" />}
              {loading ? "Saving…" : "Cancel"}
            </Button>
          </div>
        }
      />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Props</h2>
      <PropsTable props={props} />

      <Callout variant="info" title="role=status">
        Spinner uses role=status which is a polite live region. Screen readers announce
        the label when the spinner mounts without interrupting ongoing announcements.
        For urgent loading states, override with role=alert on the wrapper.
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Always provide a meaningful label: 'Uploading file' not just 'Loading'." },
        { type: "do", text: "Use size=xs or sm inside buttons and inline with text." },
        { type: "do", text: "Use variant=white on dark or coloured backgrounds." },
        { type: "dont", text: "Show a spinner for operations under 300ms — it causes more confusion than it resolves." },
        { type: "dont", text: "Nest multiple spinners on the same view." },
      ]} />
    </div>
  );
}
