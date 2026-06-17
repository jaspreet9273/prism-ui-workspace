"use client";
import { ToastProvider, useToast, Button } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const providerProps: PropDef[] = [
  { name: "duration", type: "number", default: "5000", description: "Default auto-dismiss duration in ms. Pass Infinity to disable." },
  { name: "position", type: '"top-left"|"top-center"|"top-right"|"bottom-left"|"bottom-center"|"bottom-right"', default: '"bottom-right"', description: "Where toasts appear on screen." },
  { name: "maxToasts", type: "number", default: "5", description: "Maximum number of visible toasts." },
  { name: "container", type: "HTMLElement | null", description: "Portal target. Pass null to render inline." },
];

const variants = [
  { variant: "default",  label: "Default",  color: "#64748b" },
  { variant: "success",  label: "Success",  color: "#16a34a" },
  { variant: "error",    label: "Error",    color: "#dc2626" },
  { variant: "warning",  label: "Warning",  color: "#d97706" },
  { variant: "info",     label: "Info",     color: "#0891b2" },
] as const;

const setupCode = `// 1. Wrap your app root
import { ToastProvider } from "prism-ui";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ToastProvider position="bottom-right">
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}`;

const usageCode = `// 2. Use toast() anywhere inside the provider
import { useToast } from "prism-ui";

function SaveButton() {
  const { toast } = useToast();

  async function handleSave() {
    try {
      await save();
      toast({ title: "Saved!", variant: "success" });
    } catch {
      toast({
        title: "Save failed",
        description: "Please try again.",
        variant: "error",
        duration: Infinity,
      });
    }
  }

  return <Button onClick={handleSave}>Save</Button>;
}`;

const dismissCode = `const { toast, dismiss, update } = useToast();

// Show with infinite duration
const id = toast({ title: "Uploading...", duration: Infinity });

// Dismiss programmatically
dismiss(id);

// Or update it
update(id, { title: "Upload complete!", variant: "success", duration: 3000 });`;

function ToastDemo() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      {variants.map(({ variant, label }) => (
        <Button
          key={variant}
          variant="outline"
          size="sm"
          onClick={() => toast({
            title: `${label} notification`,
            description: "This is a toast message.",
            variant,
          })}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}

export default function ToastPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Toast"
        badge="Stable"
        description="Notification toasts with auto-dismiss, 6 positions, 5 variants, and programmatic control via useToast()."
      />

      <CodeBlock code={`import { ToastProvider, useToast } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Live demo</h2>
      <Preview>
        <ToastProvider position="bottom-right" container={null} duration={3000}>
          <ToastDemo />
        </ToastProvider>
      </Preview>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Setup</h2>
      <CodeBlock code={setupCode} filename="app/layout.tsx" />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Usage</h2>
      <CodeBlock code={usageCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Dismiss and update</h2>
      <CodeBlock code={dismissCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Variants and ARIA</h2>
      <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Variant</th>
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Use for</th>
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">ARIA live</th>
          </tr></thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {[
              ["default",  "General info",          "polite"],
              ["success",  "Completed actions",     "assertive"],
              ["error",    "Errors and failures",   "assertive"],
              ["warning",  "Warnings",              "assertive"],
              ["info",     "Informational messages","polite"],
            ].map(([v, use, live]) => (
              <tr key={v} className="hover:bg-[var(--bg-subtle)]">
                <td className="px-4 py-2.5 font-mono text-xs text-brand-600 dark:text-brand-400">{v}</td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">{use}</td>
                <td className="px-4 py-2.5 font-mono text-xs text-[var(--text-muted)]">{live}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Callout variant="info" title="Timer pauses on hover">
        Timers pause when the user hovers over a toast so they have time to read it.
        This is especially important for users with motor disabilities who may move slowly.
      </Callout>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">ToastProvider props</h2>
      <PropsTable props={providerProps} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Keep toast messages brief — one sentence max." },
        { type: "do", text: "Use error and warning variants for actionable issues." },
        { type: "do", text: "Always provide a dismiss button for infinite-duration toasts." },
        { type: "dont", text: "Use toasts for critical errors that require user action — use Modal." },
        { type: "dont", text: "Show more than 3 toasts at once — it overwhelms users." },
        { type: "dont", text: "Auto-dismiss error toasts — the user may not have time to read them." },
      ]} />
    </div>
  );
}
