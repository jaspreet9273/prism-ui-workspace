"use client";
import { useState } from "react";
import { Popover, Button } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const rootProps: PropDef[] = [
  { name: "open", type: "boolean", description: "Controlled open state." },
  { name: "defaultOpen", type: "boolean", default: "false", description: "Default open state." },
  { name: "onOpenChange", type: "(open: boolean) => void", description: "Called when open state changes." },
  { name: "closeOnOutsideClick", type: "boolean", default: "true", description: "Close when clicking outside the popover content." },
  { name: "closeOnEscape", type: "boolean", default: "true", description: "Close on Escape key." },
];

const basicCode = `<Popover.Root>
  <Popover.Trigger>
    <Button variant="outline">More options</Button>
  </Popover.Trigger>
  <Popover.Content placement="bottom-start">
    <Popover.Close />
    <p style={{ fontWeight: 600, margin: "0 0 8px" }}>Settings</p>
    <p style={{ fontSize: 14, color: "#64748b", margin: 0 }}>
      Manage your preferences here.
    </p>
  </Popover.Content>
</Popover.Root>`;

const controlledCode = `const [open, setOpen] = useState(false);

<>
  <Button onClick={() => setOpen(true)}>Open externally</Button>
  <Popover.Root open={open} onOpenChange={setOpen}>
    <Popover.Trigger>
      <Button variant="outline">Toggle</Button>
    </Popover.Trigger>
    <Popover.Content>
      <Popover.Close />
      <p>Controlled popover content</p>
    </Popover.Content>
  </Popover.Root>
</>`;

const positioningCode = `// PrismUI handles ARIA + keyboard.
// Pair with Floating UI for precise positioning:
import { useFloating, offset, flip, shift } from "@floating-ui/react";

function MyPopover() {
  const { refs, floatingStyles } = useFloating({
    middleware: [offset(8), flip(), shift()],
  });

  return (
    <Popover.Root>
      <Popover.Trigger ref={refs.setReference}>Open</Popover.Trigger>
      <Popover.Content
        ref={refs.setFloating}
        style={floatingStyles}
        container={null}
      >
        Precisely positioned
      </Popover.Content>
    </Popover.Root>
  );
}`;

export default function PopoverPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Popover"
        badge="Stable"
        description="Non-modal overlay for contextual content. Unlike Modal, background remains interactive. Escape and outside-click close by default."
      />

      <CodeBlock code={`import { Popover } from "prism-ui";`} />

      <Callout variant="info" title="Modal vs Popover">
        Use Popover for menus, pickers, and contextual actions where the background stays accessible.
        Use Modal when you need to block the background and focus attention on a single task.
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Default</h2>
      <ComponentPreview
        preview={
          <Popover.Root>
            <Popover.Trigger>
              <Button variant="outline">More options</Button>
            </Popover.Trigger>
            <Popover.Content container={null} placement="bottom">
              <Popover.Close />
              <p className="font-semibold text-sm text-[var(--text-primary)] mb-2">Settings</p>
              <p className="text-sm text-[var(--text-secondary)]">Manage your preferences here.</p>
            </Popover.Content>
          </Popover.Root>
        }
        code={basicCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Controlled</h2>
      <ComponentPreview
        preview={
          <div className="flex items-center gap-3">
            <Button variant="solid" size="sm" onClick={() => setOpen(true)}>Open externally</Button>
            <Popover.Root open={open} onOpenChange={setOpen}>
              <Popover.Trigger>
                <Button variant="outline" size="sm">Toggle</Button>
              </Popover.Trigger>
              <Popover.Content container={null}>
                <Popover.Close />
                <p className="text-sm text-[var(--text-secondary)]">Controlled popover.</p>
              </Popover.Content>
            </Popover.Root>
            <span className="text-xs font-mono text-[var(--text-muted)]">{open ? "open" : "closed"}</span>
          </div>
        }
        code={controlledCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Precise positioning with Floating UI</h2>
      <CodeBlock code={positioningCode} />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Popover.Root props</h2>
      <PropsTable props={rootProps} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Accessibility</h2>
      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>Trigger has aria-haspopup=dialog and aria-expanded.</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>Content has role=dialog and aria-modal=false (background stays accessible).</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>Escape closes and returns focus to trigger.</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>Outside click closes (trigger excluded — toggle works correctly).</li>
      </ul>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Always include a Popover.Close button for keyboard users." },
        { type: "do", text: "Use Floating UI for pixel-perfect anchor positioning." },
        { type: "dont", text: "Put long forms inside a Popover — use a Modal instead." },
        { type: "dont", text: "Nest Popovers inside each other." },
      ]} />
    </div>
  );
}
