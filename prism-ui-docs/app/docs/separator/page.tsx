"use client";
import { Separator, Button } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  { name: "orientation", type: '"horizontal"|"vertical"', default: '"horizontal"', description: "Direction of the separator line." },
  { name: "decorative", type: "boolean", default: "true", description: "true = role=none, aria-hidden. false = role=separator with aria-orientation." },
  { name: "variant", type: '"default"|"dashed"|"dotted"', default: '"default"', description: "Visual line style." },
  { name: "label", type: "ReactNode", description: "Optional centered label. Common for 'or' dividers." },
];

const horizontalCode = `<Separator />`;
const verticalCode = `<div style={{ display: "flex", alignItems: "center", gap: 12, height: 32 }}>
  <span>Home</span>
  <Separator orientation="vertical" />
  <span>About</span>
  <Separator orientation="vertical" />
  <span>Contact</span>
</div>`;
const labelCode = `<Separator label="or" />`;
const variantsCode = `<Separator variant="default" />
<Separator variant="dashed" />
<Separator variant="dotted" />`;

export default function SeparatorPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Separator"
        badge="Stable"
        description="Horizontal and vertical dividing line. Decorative by default (role=none). Accepts an optional centered label for 'or' dividers."
      />

      <CodeBlock code={`import { Separator } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Horizontal</h2>
      <ComponentPreview
        code={horizontalCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-4">
            <p className="text-sm text-[var(--text-secondary)]">Section A content</p>
            <Separator />
            <p className="text-sm text-[var(--text-secondary)]">Section B content</p>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Vertical</h2>
      <ComponentPreview
        code={verticalCode}
        preview={
          <div className="flex items-center gap-3 h-8">
            {["Home","About","Blog","Contact"].map((item, i, arr) => (
              <>
                <span key={item} className="text-sm text-[var(--text-secondary)]">{item}</span>
                {i < arr.length - 1 && <Separator key={`sep-${i}`} orientation="vertical" />}
              </>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">With label</h2>
      <ComponentPreview
        code={labelCode}
        preview={
          <div className="w-full max-w-xs flex flex-col gap-4">
            <Button variant="outline" size="lg">Continue with Google</Button>
            <Separator label="or" />
            <Button variant="outline" size="lg">Sign in with email</Button>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Variants</h2>
      <ComponentPreview
        code={variantsCode}
        preview={
          <div className="w-full max-w-sm flex flex-col gap-6">
            {(["default","dashed","dotted"] as const).map((v) => (
              <div key={v} className="flex items-center gap-3">
                <span className="text-xs text-[var(--text-muted)] w-14 shrink-0">{v}</span>
                <Separator variant={v} className="flex-1" />
              </div>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Props</h2>
      <PropsTable props={props} />

      <Callout variant="info" title="Decorative vs semantic">
        Most separators are decorative (default) — they divide content visually but carry no
        meaning for AT. Set decorative=false only when the separator marks a meaningful
        structural boundary, like between navigation regions.
      </Callout>
    </div>
  );
}
