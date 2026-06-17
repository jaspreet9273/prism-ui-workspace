"use client";

import { Tooltip, Button } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const rootProps: PropDef[] = [
  {
    name: "delayMs",
    type: "number",
    default: "400",
    description: "Delay in milliseconds before the tooltip appears on hover.",
  },
];

const contentProps: PropDef[] = [
  {
    name: "placement",
    type: '"top" | "bottom" | "left" | "right"',
    default: '"top"',
    description: "Preferred placement relative to the trigger element.",
  },
  {
    name: "container",
    type: "HTMLElement | null",
    default: "document.body",
    description: "Portal target. Pass null to render inline (useful in tests).",
  },
];

const iconButtons = [
  { icon: "📋", label: "Copy to clipboard" },
  { icon: "✏️", label: "Edit item" },
  { icon: "🗑️", label: "Delete item" },
  { icon: "🔗", label: "Copy link" },
];

const defaultCode = `<Tooltip.Root delayMs={300}>
  <Tooltip.Trigger>
    <button>Hover or focus me</button>
  </Tooltip.Trigger>
  <Tooltip.Content placement="top">
    Saves your progress automatically
  </Tooltip.Content>
</Tooltip.Root>`;

const iconCode = `<Tooltip.Root delayMs={200}>
  <Tooltip.Trigger>
    <button aria-label="Copy to clipboard">
      <CopyIcon />
    </button>
  </Tooltip.Trigger>
  <Tooltip.Content>Copy to clipboard</Tooltip.Content>
</Tooltip.Root>`;

const placementsCode = `<Tooltip.Content placement="top">Top</Tooltip.Content>
<Tooltip.Content placement="bottom">Bottom</Tooltip.Content>
<Tooltip.Content placement="left">Left</Tooltip.Content>
<Tooltip.Content placement="right">Right</Tooltip.Content>`;

export default function TooltipPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Tooltip"
        description="Hover and keyboard-focus triggered tooltip. Complies with WCAG 1.4.13 — visible on focus, not just hover."
        badge="Stable"
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Import
      </h2>
      <CodeBlock code={`import { Tooltip } from "prism-ui";`} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Default
      </h2>
      <ComponentPreview
        preview={
          <Tooltip.Root delayMs={0}>
            <Tooltip.Trigger>
              <div className="tooltip-anchor">
                <Button variant="outline">Hover or focus me</Button>
                <Tooltip.Content container={null} placement="top">
                  Saves your progress automatically
                </Tooltip.Content>
              </div>
            </Tooltip.Trigger>
          </Tooltip.Root>
        }
        code={defaultCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        On icon buttons
      </h2>
      <ComponentPreview
        preview={
          <div className="flex gap-3">
            {iconButtons.map(({ icon, label }) => (
              <Tooltip.Root key={label} delayMs={0}>
                <Tooltip.Trigger>
                  <div className="tooltip-anchor">
                    <button
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-base transition-colors hover:bg-[var(--bg-muted)]"
                    >
                      {icon}
                    </button>
                    <Tooltip.Content container={null} placement="top">
                      {label}
                    </Tooltip.Content>
                  </div>
                </Tooltip.Trigger>
              </Tooltip.Root>
            ))}
          </div>
        }
        code={iconCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Placements
      </h2>
      <Preview>
        <div className="grid grid-cols-2 gap-4">
          {(["top", "bottom"] as const).map((p) => (
            <Tooltip.Root key={p} delayMs={0}>
              <Tooltip.Trigger>
                <div className="tooltip-anchor">
                  <Button variant="outline" size="sm">
                    Placement: {p}
                  </Button>
                  <Tooltip.Content container={null} placement={p}>
                    Tooltip {p}
                  </Tooltip.Content>
                </div>
              </Tooltip.Trigger>
            </Tooltip.Root>
          ))}
        </div>
      </Preview>
      <CodeBlock code={placementsCode} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Tooltip.Root props
      </h2>
      <PropsTable props={rootProps} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Tooltip.Content props
      </h2>
      <PropsTable props={contentProps} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Accessibility
      </h2>
      <Callout variant="info" title="WCAG 1.4.13 compliance">
        Tooltips must be visible on keyboard focus, not just pointer hover.
        PrismUI handles this automatically. The trigger gains aria-describedby
        pointing to the tooltip when it is visible.
      </Callout>
      <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          role=tooltip — correct semantic role for supplementary hints
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Visible on
          both hover AND keyboard focus
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          aria-describedby wired dynamically when tooltip is visible
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          aria-hidden=true when not visible — hidden from AT
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Not
          focusable — tooltips carry supplementary info only
        </li>
      </ul>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Guidelines
      </h2>
      <DoDont
        items={[
          {
            type: "do",
            text: "Use for icon buttons that lack visible text labels.",
          },
          {
            type: "do",
            text: "Keep tooltip text under 80 characters — it is supplementary info.",
          },
          {
            type: "do",
            text: "Use delayMs to avoid flicker when moving the mouse quickly across multiple triggers.",
          },
          {
            type: "dont",
            text: "Put interactive content (links, buttons) inside a tooltip — use a Popover instead.",
          },
          {
            type: "dont",
            text: "Use tooltips for error messages — use Input errorText instead.",
          },
          {
            type: "dont",
            text: "Rely on tooltips for essential information — they are supplementary only.",
          },
        ]}
      />
    </div>
  );
}
