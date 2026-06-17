"use client";

import { useState } from "react";
import { Modal, Button } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const rootProps: PropDef[] = [
  { name: "open", type: "boolean", description: "Controlled open state." },
  {
    name: "defaultOpen",
    type: "boolean",
    default: "false",
    description: "Initial open state for uncontrolled usage.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    description: "Called when open state changes.",
  },
  {
    name: "closeOnEscape",
    type: "boolean",
    default: "true",
    description: "Pressing Escape closes the modal.",
  },
  {
    name: "closeOnBackdropClick",
    type: "boolean",
    default: "true",
    description: "Clicking the backdrop closes the modal.",
  },
];

const subComponents = [
  {
    name: "Modal.Root",
    description: "Context provider. Manages open/close state for all children.",
  },
  {
    name: "Modal.Trigger",
    description:
      "Opens the modal. Wires aria-haspopup=dialog and aria-expanded. Use asChild to merge onto an existing button.",
  },
  {
    name: "Modal.Backdrop",
    description:
      "Semi-transparent overlay. Closes on click when closeOnBackdropClick=true.",
  },
  {
    name: "Modal.Content",
    description:
      "Dialog panel. role=dialog, aria-modal=true. Focus is trapped inside.",
  },
  {
    name: "Modal.Title",
    description: "Required heading. Linked via aria-labelledby automatically.",
  },
  {
    name: "Modal.Description",
    description:
      "Optional description. Linked via aria-describedby automatically.",
  },
  {
    name: "Modal.Close",
    description: "Closes the modal. Default aria-label is Close dialog.",
  },
];

const uncontrolledCode = `<Modal.Root>
  {/* asChild merges trigger onto Button — avoids nested <button> */}
  <Modal.Trigger asChild>
    <Button variant="solid">Open dialog</Button>
  </Modal.Trigger>
  <Modal.Backdrop>
    <Modal.Content>
      <Modal.Title>Confirm action</Modal.Title>
      <Modal.Description>This cannot be undone.</Modal.Description>
      <Modal.Close />
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <Modal.Close />
        <Button variant="solid">Confirm</Button>
      </div>
    </Modal.Content>
  </Modal.Backdrop>
</Modal.Root>`;

const controlledCode = `const [open, setOpen] = useState(false);

<>
  <Button onClick={() => setOpen(true)}>Open</Button>
  <Modal.Root open={open} onOpenChange={setOpen}>
    <Modal.Backdrop>
      <Modal.Content>
        <Modal.Title>Controlled modal</Modal.Title>
        <Modal.Description>State managed externally.</Modal.Description>
        <Modal.Close />
      </Modal.Content>
    </Modal.Backdrop>
  </Modal.Root>
</>`;

export default function ModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Modal"
        description="Composable dialog system built to the ARIA dialog pattern. Focus is trapped, Escape closes, and body scroll is locked — all handled for you."
        badge="Stable"
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Import
      </h2>
      <CodeBlock code={`import { Modal } from "prism-ui";`} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Uncontrolled
      </h2>
      <ComponentPreview
        preview={
          <Modal.Root>
            {/* asChild merges aria-haspopup/aria-expanded onto Button's <button> */}
            <Modal.Trigger asChild>
              <Button variant="solid">Open dialog</Button>
            </Modal.Trigger>
            <Modal.Backdrop>
              <Modal.Content container={null}>
                <Modal.Title>Confirm action</Modal.Title>
                <Modal.Description>
                  This dialog manages its own state. Press Escape to close.
                </Modal.Description>
                <Modal.Close />
                <div className="flex justify-end gap-2 mt-4">
                  <Modal.Close aria-label="Cancel" />
                  <Button variant="solid">Confirm</Button>
                </div>
              </Modal.Content>
            </Modal.Backdrop>
          </Modal.Root>
        }
        code={uncontrolledCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Controlled
      </h2>
      <ComponentPreview
        preview={
          <>
            <Button variant="outline" onClick={() => setOpen(true)}>
              Open controlled
            </Button>
            <Modal.Root open={open} onOpenChange={setOpen}>
              <Modal.Backdrop>
                <Modal.Content container={null}>
                  <Modal.Title>Controlled modal</Modal.Title>
                  <Modal.Description>
                    Open state is managed externally via React state.
                  </Modal.Description>
                  <Modal.Close />
                  <div className="flex justify-end mt-4">
                    <Button variant="solid" onClick={() => setOpen(false)}>
                      Done
                    </Button>
                  </div>
                </Modal.Content>
              </Modal.Backdrop>
            </Modal.Root>
          </>
        }
        code={controlledCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Modal.Root props
      </h2>
      <PropsTable props={rootProps} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Sub-components
      </h2>
      <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)] w-44">
                Component
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {subComponents.map((s) => (
              <tr
                key={s.name}
                className="hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <td className="px-4 py-2.5 font-mono text-xs text-brand-600 dark:text-brand-400 font-semibold">
                  {s.name}
                </td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">
                  {s.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Accessibility
      </h2>
      <Callout variant="info" title="Focus management">
        On open, focus moves to the first focusable element inside
        Modal.Content. On close, focus returns to whichever element triggered
        the open.
      </Callout>
      <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Focus
          trapped inside dialog (WCAG 2.1.2)
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Escape key
          closes (configurable)
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Body
          scroll locked while open
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          aria-modal=true prevents AT reading background content
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Title
          linked via aria-labelledby automatically
        </li>
      </ul>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Guidelines
      </h2>
      <DoDont
        items={[
          {
            type: "do",
            text: "Always include Modal.Title — it is the accessible name of the dialog.",
          },
          {
            type: "do",
            text: "Use asChild on Modal.Trigger when wrapping a Button to avoid nested buttons.",
          },
          {
            type: "do",
            text: "Keep modal content focused — one primary action per dialog.",
          },
          { type: "dont", text: "Nest modals inside each other." },
          {
            type: "dont",
            text: "Wrap a Button inside Modal.Trigger without asChild — this creates invalid nested buttons.",
          },
          {
            type: "dont",
            text: "Put long scrollable content in a modal — use a dedicated page instead.",
          },
        ]}
      />
    </div>
  );
}
