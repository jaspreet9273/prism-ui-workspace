import { PageHeader } from "@/components/docs/page-header";
import { CodeBlock } from "@/components/docs/code-block";
import { Callout } from "@/components/docs/callout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "CSS Variables" };

const allVars = [
  {
    group: "Primary colour",
    vars: [
      { name: "--prism-color-primary", desc: "Primary brand colour" },
      { name: "--prism-color-primary-hover", desc: "Primary hover state" },
      {
        name: "--prism-color-primary-active",
        desc: "Primary active/pressed state",
      },
      { name: "--prism-color-primary-subtle", desc: "Primary tint background" },
      {
        name: "--prism-color-primary-fg",
        desc: "Foreground on primary (usually white)",
      },
    ],
  },
  {
    group: "Danger",
    vars: [
      { name: "--prism-color-danger", desc: "Danger / destructive colour" },
      { name: "--prism-color-danger-hover", desc: "Danger hover state" },
      { name: "--prism-color-danger-subtle", desc: "Danger tint background" },
      { name: "--prism-color-danger-fg", desc: "Foreground on danger" },
    ],
  },
  {
    group: "Success",
    vars: [
      { name: "--prism-color-success", desc: "Success colour" },
      { name: "--prism-color-success-subtle", desc: "Success tint background" },
      { name: "--prism-color-success-fg", desc: "Foreground on success" },
    ],
  },
  {
    group: "Warning",
    vars: [
      { name: "--prism-color-warning", desc: "Warning colour" },
      { name: "--prism-color-warning-subtle", desc: "Warning tint background" },
      { name: "--prism-color-warning-fg", desc: "Foreground on warning" },
    ],
  },
  {
    group: "Text",
    vars: [
      { name: "--prism-text-primary", desc: "High-emphasis text" },
      { name: "--prism-text-secondary", desc: "Medium-emphasis text" },
      { name: "--prism-text-muted", desc: "Low-emphasis / placeholder text" },
      { name: "--prism-text-disabled", desc: "Disabled text" },
      { name: "--prism-text-inverse", desc: "Text on dark/inverse surfaces" },
    ],
  },
  {
    group: "Backgrounds",
    vars: [
      { name: "--prism-bg-canvas", desc: "Page/canvas background" },
      { name: "--prism-bg-subtle", desc: "Subtle section background" },
      { name: "--prism-bg-muted", desc: "Muted / hover background" },
      { name: "--prism-bg-inverse", desc: "Inverse background" },
    ],
  },
  {
    group: "Surfaces",
    vars: [
      { name: "--prism-surface", desc: "Default card/panel surface" },
      {
        name: "--prism-surface-raised",
        desc: "Elevated surface (dropdowns, popovers)",
      },
      { name: "--prism-surface-overlay", desc: "Modal backdrop colour" },
    ],
  },
  {
    group: "Borders",
    vars: [
      { name: "--prism-border", desc: "Default border colour" },
      { name: "--prism-border-subtle", desc: "Subtle/divider border" },
      { name: "--prism-border-focus", desc: "Focus ring border colour" },
      { name: "--prism-border-error", desc: "Error state border colour" },
    ],
  },
  {
    group: "Radius",
    vars: [
      { name: "--prism-radius-button", desc: "Button border radius" },
      { name: "--prism-radius-input", desc: "Input border radius" },
      { name: "--prism-radius-modal", desc: "Modal border radius" },
      { name: "--prism-radius-tooltip", desc: "Tooltip border radius" },
      { name: "--prism-radius-badge", desc: "Badge border radius" },
    ],
  },
  {
    group: "Shadows",
    vars: [
      { name: "--prism-shadow-button", desc: "Button box shadow" },
      { name: "--prism-shadow-modal", desc: "Modal box shadow" },
      { name: "--prism-shadow-dropdown", desc: "Dropdown box shadow" },
      { name: "--prism-shadow-tooltip", desc: "Tooltip box shadow" },
    ],
  },
  {
    group: "Focus",
    vars: [
      { name: "--prism-focus-ring", desc: "Focus ring width" },
      { name: "--prism-focus-ring-offset", desc: "Focus ring offset" },
      { name: "--prism-focus-ring-color", desc: "Focus ring colour" },
    ],
  },
];

const ssrCode = `import { tokensToCss, defaultTheme } from "prism-ui";

// Generate CSS string for SSR / static injection
const lightCss = tokensToCss(defaultTheme.light);
const darkCss  = tokensToCss(defaultTheme.dark, ".dark");

// lightCss:
// :root {
//   --prism-color-primary: #4f46e5;
//   --prism-color-primary-hover: #4338ca;
//   ...
// }`;

const inlineCode = `import { tokensToCssVars, defaultTheme } from "prism-ui";

// Apply as inline styles — useful for SSR or scoped theming
const cssVars = tokensToCssVars(defaultTheme.light);

<div style={cssVars}>
  {/* PrismUI components here will use these vars */}
</div>`;

const overrideCode = `/* Override individual vars in your own CSS */
:root {
  --prism-color-primary: #7c3aed;
  --prism-color-primary-hover: #6d28d9;
  --prism-radius-button: 9999px;
}`;

export default function CssVariablesPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="CSS Variables"
        description="Every design decision in PrismUI is a CSS custom property under the --prism-* namespace. Reference or override them directly in your stylesheet."
      />

      <Callout variant="info" title="Namespaced under --prism-*">
        All PrismUI CSS variables are prefixed with --prism- to avoid collisions
        with your own CSS variables or third-party libraries.
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Override without a provider
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        You can override individual variables directly in CSS without using
        PrismProvider at all. Useful for quick one-off overrides or if you
        prefer pure CSS theming.
      </p>
      <CodeBlock language="css" code={overrideCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Server-side rendering
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Generate the CSS string at build time and inject it into your HTML head
        for zero flash on load.
      </p>
      <CodeBlock code={ssrCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Inline styles
      </h2>
      <CodeBlock code={inlineCode} />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">
        Full variable reference
      </h2>

      <div className="space-y-8">
        {allVars.map((group) => (
          <div key={group.group}>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">
              {group.group}
            </h3>
            <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
                    <th className="px-4 py-2.5 text-left font-semibold text-[var(--text-primary)]">
                      Variable
                    </th>
                    <th className="px-4 py-2.5 text-left font-semibold text-[var(--text-primary)]">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {group.vars.map((v) => (
                    <tr
                      key={v.name}
                      className="hover:bg-[var(--bg-subtle)] transition-colors"
                    >
                      <td className="px-4 py-2.5">
                        <code className="font-mono text-xs text-brand-600 dark:text-brand-400">
                          {v.name}
                        </code>
                      </td>
                      <td className="px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                        {v.desc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
