import { PageHeader } from "@/components/docs/page-header";
import { CodeBlock } from "@/components/docs/code-block";
import { Callout } from "@/components/docs/callout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Hooks" };

const hooks = [
  {
    name: "useControllableState",
    description:
      "Bridge between controlled and uncontrolled state patterns. Pass value for controlled mode, undefined for uncontrolled.",
    signature:
      "useControllableState<T>(options: { value: T | undefined; defaultValue: T; onChange?: (value: T) => void }): [T, (next: T) => void]",
    code: `import { useControllableState } from "prism-ui";

// Uncontrolled — manages own state
const [open, setOpen] = useControllableState({
  value: undefined,
  defaultValue: false,
});

// Controlled — delegates to external state
const [open, setOpen] = useControllableState({
  value: props.open,
  defaultValue: false,
  onChange: props.onOpenChange,
});`,
  },
  {
    name: "useFocusTrap",
    description:
      "Traps keyboard focus inside a container element. On activation, moves focus to the first focusable child. On deactivation, restores focus to the previously focused element.",
    signature:
      "useFocusTrap<T extends HTMLElement>(options: { enabled: boolean; restoreFocus?: boolean }): RefObject<T>",
    code: `import { useFocusTrap } from "prism-ui";

function Dialog({ isOpen }: { isOpen: boolean }) {
  const trapRef = useFocusTrap<HTMLDivElement>({
    enabled: isOpen,
    restoreFocus: true, // returns focus on close
  });

  return (
    <div ref={trapRef} role="dialog" aria-modal="true">
      <button>First focusable</button>
      <button>Last focusable</button>
      {/* Tab cycles between these */}
    </div>
  );
}`,
  },
  {
    name: "useEscapeKey",
    description:
      "Calls a callback when the Escape key is pressed anywhere in the document. Cleans up automatically on unmount.",
    signature: "useEscapeKey(callback: () => void, enabled?: boolean): void",
    code: `import { useEscapeKey } from "prism-ui";

function Dropdown({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Only active when the dropdown is open
  useEscapeKey(onClose, isOpen);

  return isOpen ? <div>...</div> : null;
}`,
  },
  {
    name: "useOutsideClick",
    description:
      "Fires a callback when a click or touch occurs outside a referenced element. Handles both mousedown and touchstart events on the capture phase.",
    signature:
      "useOutsideClick<T extends HTMLElement>(callback: (event: MouseEvent | TouchEvent) => void, enabled?: boolean): RefObject<T>",
    code: `import { useOutsideClick } from "prism-ui";

function Popover({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const ref = useOutsideClick<HTMLDivElement>(onClose, isOpen);

  return (
    <div ref={ref}>
      {/* Clicking outside this div calls onClose */}
      <p>Popover content</p>
    </div>
  );
}`,
  },
  {
    name: "useId",
    description:
      "SSR-safe unique ID generation via React 18 useId, with an optional prefix for readability in DevTools.",
    signature: "useId(prefix?: string): string",
    code: `import { useId } from "prism-ui";

function FormField({ label }: { label: string }) {
  const inputId = useId("input");    // "prism-input-:r1:"
  const helperId = useId("helper");  // "prism-helper-:r2:"

  return (
    <div>
      <label htmlFor={inputId}>{label}</label>
      <input id={inputId} aria-describedby={helperId} />
      <p id={helperId}>Helper text</p>
    </div>
  );
}`,
  },
];

export default function HooksPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Hooks"
        description="All internal hooks that power PrismUI are exported as part of the public API. Build your own accessible components on the same primitives."
      />

      <CodeBlock
        code={`import {
  useControllableState,
  useFocusTrap,
  useEscapeKey,
  useOutsideClick,
  useId,
} from "prism-ui";`}
      />

      <Callout variant="tip" title="Composable primitives">
        These hooks are the same ones used internally by Button, Modal, Select
        etc. You can use them to build custom components that integrate
        naturally with PrismUI.
      </Callout>

      <div className="mt-10 space-y-14">
        {hooks.map((hook) => (
          <section key={hook.name}>
            <div className="mb-2 flex items-start gap-3">
              <h2 className="font-mono text-lg font-bold text-[var(--text-primary)]">
                {hook.name}
              </h2>
            </div>
            <p className="mb-3 text-sm text-[var(--text-secondary)] leading-relaxed">
              {hook.description}
            </p>
            <div className="mb-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] px-3 py-2">
              <code className="font-mono text-xs text-[var(--text-secondary)]">
                {hook.signature}
              </code>
            </div>
            <CodeBlock code={hook.code} />
          </section>
        ))}
      </div>
    </div>
  );
}
