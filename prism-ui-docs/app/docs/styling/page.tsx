import { PageHeader } from "@/components/docs/page-header";
import { CodeBlock } from "@/components/docs/code-block";
import { Callout } from "@/components/docs/callout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Styling Guide" };

export default function StylingPage() {
  return (
    <div>
      <PageHeader
        title="Styling Guide"
        description="PrismUI ships zero CSS. Here is how to style every component and state."
      />

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3">
        Data attributes
      </h2>
      <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
        Every element rendered by PrismUI exposes{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          data-prism
        </code>{" "}
        (for structural slots) and semantic{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          data-*
        </code>{" "}
        attributes (for state and variants). Target these in any CSS system — no
        class names needed.
      </p>

      <div className="my-6 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Attribute
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Values
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Component
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {[
              [
                "data-variant",
                '"solid" | "outline" | "ghost" | "destructive"',
                "Button",
              ],
              ["data-size", '"xs" | "sm" | "md" | "lg" | "xl"', "Button"],
              ["data-loading", "present when true", "Button"],
              ["data-invalid", "present when true", "Input"],
              ["data-disabled", "present when true", "Input, Select"],
              ["data-open", "present when true", "Select"],
              ["data-selected", "present when true", "Select.Item"],
              [
                "data-placement",
                '"top" | "bottom" | "left" | "right"',
                "Tooltip.Content",
              ],
              ["data-prism", 'slot name e.g. "input-label"', "All"],
            ].map(([attr, vals, comp]) => (
              <tr
                key={attr}
                className="hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <td className="px-4 py-2.5">
                  <code className="font-mono text-xs text-brand-600 dark:text-brand-400">
                    {attr}
                  </code>
                </td>
                <td className="px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  {vals}
                </td>
                <td className="px-4 py-2.5 text-xs text-[var(--text-muted)]">
                  {comp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3 mt-8">
        Plain CSS
      </h2>
      <CodeBlock
        language="css"
        code={`/* Variant */
button[data-variant="solid"] { background: #4f46e5; color: white; }

/* State */
button[data-variant="solid"]:hover:not([disabled]) { background: #4338ca; }
button[data-variant="solid"][disabled]  { opacity: 0.5; cursor: not-allowed; }
button[data-variant="solid"][data-loading] { opacity: 0.7; cursor: wait; }

/* Structural slot */
[data-prism="input-label"] { font-size: 14px; font-weight: 600; }`}
      />

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3 mt-8">
        Tailwind CSS
      </h2>
      <CodeBlock
        language="tsx"
        code={`// Arbitrary variant syntax
<Button className="[data-variant=solid]:bg-indigo-600 [data-variant=solid]:text-white" />

// Or in your CSS layer
@layer components {
  button[data-variant="solid"] {
    @apply bg-indigo-600 text-white rounded-lg px-4 py-2 font-medium;
  }
  button[data-variant="solid"]:hover:not([disabled]) {
    @apply bg-indigo-700;
  }
}`}
      />

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3 mt-8">
        CSS Modules
      </h2>
      <CodeBlock
        language="css"
        filename="Button.module.css"
        code={`:local(.root)[data-variant="solid"] {
  background: #4f46e5;
  color: white;
}

:local(.root)[data-variant="solid"]:hover:not([disabled]) {
  background: #4338ca;
}`}
      />

      <Callout variant="tip" title="Dark mode">
        Since PrismUI uses data attributes, dark mode works the same way as any
        other style. Use a .dark class, prefers-color-scheme, or CSS custom
        properties.
      </Callout>

      <CodeBlock
        language="css"
        code={`/* CSS custom properties approach */
:root {
  --btn-bg: #4f46e5;
  --btn-bg-hover: #4338ca;
}
.dark {
  --btn-bg: #6366f1;
  --btn-bg-hover: #4f46e5;
}
button[data-variant="solid"] { background: var(--btn-bg); }
button[data-variant="solid"]:hover { background: var(--btn-bg-hover); }`}
      />
    </div>
  );
}
