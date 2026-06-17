"use client";
import { Badge } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  { name: "variant", type: '"default"|"primary"|"secondary"|"success"|"warning"|"danger"|"info"|"outline"', default: '"default"', description: "Visual variant exposed as data-variant." },
  { name: "size", type: '"sm"|"md"|"lg"', default: '"md"', description: "Size token exposed as data-size." },
  { name: "dot", type: "boolean", default: "false", description: "Renders a dot indicator instead of text. Always pair with aria-label." },
  { name: "aria-label", type: "string", description: "Required for dot badges — screen readers have no text to announce." },
];

const variantsCode = `<Badge variant="default">Default</Badge>
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Error</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>`;

const sizesCode = `<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>`;

const dotCode = `<Badge dot variant="success" aria-label="Online" />
<Badge dot variant="danger"  aria-label="Offline" />
<Badge dot variant="warning" aria-label="Away" />`;

const countCode = `<div style={{ position: "relative", display: "inline-flex" }}>
  <Button variant="ghost">
    Notifications
    <Badge
      variant="danger"
      size="sm"
      aria-label="3 unread notifications"
      style={{ marginLeft: 4 }}
    >
      3
    </Badge>
  </Button>
</div>`;

export default function BadgePage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Badge"
        badge="Stable"
        description="Inline label for status, count, or category. Supports dot indicators, count badges, and 8 semantic variants."
      />

      <CodeBlock code={`import { Badge } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Variants</h2>
      <ComponentPreview
        code={variantsCode}
        preview={
          <div className="flex flex-wrap gap-2">
            {(["default","primary","secondary","success","warning","danger","info","outline"] as const).map((v) => (
              <Badge key={v} variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</Badge>
            ))}
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Sizes</h2>
      <ComponentPreview
        code={sizesCode}
        preview={
          <div className="flex items-center gap-3">
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
            <Badge size="lg">Large</Badge>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Dot indicator</h2>
      <ComponentPreview
        code={dotCode}
        preview={
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Badge dot variant="success" aria-label="Online" />
              <span className="text-sm text-[var(--text-secondary)]">Online</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge dot variant="danger" aria-label="Offline" />
              <span className="text-sm text-[var(--text-secondary)]">Offline</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge dot variant="warning" aria-label="Away" />
              <span className="text-sm text-[var(--text-secondary)]">Away</span>
            </div>
          </div>
        }
      />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Props</h2>
      <PropsTable props={props} />

      <Callout variant="info" title="Dot badges need aria-label">
        Dot badges have no visible text. Always provide an aria-label that describes what
        the dot means in context — e.g. aria-label="Online" not just aria-label="dot".
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Use semantic variants — success for active, danger for errors, warning for pending." },
        { type: "do", text: "Keep badge text under 20 characters — they are labels, not sentences." },
        { type: "do", text: "Pair count badges with aria-label including context: '3 unread notifications'." },
        { type: "dont", text: "Use badges as interactive elements — they are labels, not buttons." },
        { type: "dont", text: "Rely on colour alone to convey meaning — also use text." },
        { type: "dont", text: "Use dot badges without aria-label." },
      ]} />
    </div>
  );
}
