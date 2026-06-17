import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { Callout } from "@/components/docs/callout";
import type { PropDef } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "PrismProvider" };

const props: PropDef[] = [
  {
    name: "theme",
    type: "PrismTheme",
    default: "defaultTheme",
    description: "The theme to apply. Pass a built-in or custom theme.",
  },
  {
    name: "defaultColorMode",
    type: '"light" | "dark" | "system"',
    default: '"system"',
    description: "Initial color mode. system follows the OS preference.",
  },
  {
    name: "targetElement",
    type: "HTMLElement | null",
    description:
      "Scope CSS vars to a specific element instead of :root. Useful for section-level theming.",
  },
  {
    name: "children",
    type: "ReactNode",
    required: true,
    description: "Your component tree.",
  },
];

const basicCode = `import { PrismProvider } from "prism-ui";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <PrismProvider>
          {children}
        </PrismProvider>
      </body>
    </html>
  );
}`;

const withThemeCode = `import { PrismProvider, oceanTheme } from "prism-ui";

<PrismProvider theme={oceanTheme} defaultColorMode="dark">
  <App />
</PrismProvider>`;

const hookCode = `"use client";
import { usePrismTheme } from "prism-ui";

function ThemeSwitcher() {
  const { theme, colorMode, resolvedMode, setTheme, setColorMode } = usePrismTheme();

  return (
    <div>
      <p>Active theme: {theme.displayName}</p>
      <p>Color mode: {colorMode} (resolved: {resolvedMode})</p>

      <button onClick={() => setColorMode("dark")}>Dark</button>
      <button onClick={() => setColorMode("light")}>Light</button>
      <button onClick={() => setColorMode("system")}>System</button>
    </div>
  );
}`;

const scopedCode = `"use client";
import { useRef, useEffect, useState } from "react";
import { PrismProvider, roseTheme } from "prism-ui";

function SectionWithRoseTheme() {
  const [el, setEl] = useState<HTMLElement | null>(null);

  return (
    <PrismProvider theme={roseTheme} targetElement={el}>
      <div ref={(node) => setEl(node)}>
        {/* Only these components use the rose theme */}
        <Button variant="solid">Rose button</Button>
      </div>
    </PrismProvider>
  );
}`;

export default function ProviderPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="PrismProvider"
        description="Context provider that injects CSS custom properties and makes theme + color mode available throughout the component tree."
      />

      <CodeBlock
        code={`import { PrismProvider, usePrismTheme } from "prism-ui";`}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Basic usage
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Place{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          PrismProvider
        </code>{" "}
        at the root of your app, above any PrismUI components. In Next.js, put
        it in your root layout.
      </p>
      <CodeBlock code={basicCode} filename="app/layout.tsx" />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        With a custom theme
      </h2>
      <CodeBlock code={withThemeCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        usePrismTheme hook
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Access the theme context anywhere inside the provider tree.
      </p>
      <CodeBlock code={hookCode} />

      <div className="my-6 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Property
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Type
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {[
              ["theme", "PrismTheme", "The active theme object."],
              [
                "colorMode",
                '"light" | "dark" | "system"',
                "The current color mode setting.",
              ],
              [
                "resolvedMode",
                '"light" | "dark"',
                "The resolved mode — never system.",
              ],
              [
                "tokens",
                "SemanticTokens",
                "Active semantic tokens for the resolved mode.",
              ],
              [
                "setTheme",
                "(theme: PrismTheme) => void",
                "Switch to a different theme at runtime.",
              ],
              [
                "setColorMode",
                "(mode: ColorMode) => void",
                "Change the color mode.",
              ],
            ].map(([prop, type, desc]) => (
              <tr
                key={prop}
                className="hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <td className="px-4 py-2.5 font-mono text-xs text-brand-600 dark:text-brand-400 font-semibold">
                  {prop}
                </td>
                <td className="px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] bg-[var(--bg-muted)]">
                  {type}
                </td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">
                  {desc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Scoped theming
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Use{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          targetElement
        </code>{" "}
        to scope a theme to a specific part of the DOM instead of the entire
        page.
      </p>
      <CodeBlock code={scopedCode} />

      <Callout variant="info" title="Multiple providers">
        You can nest multiple PrismProviders for section-level theming. Inner
        providers override the CSS vars on their targetElement, leaving the rest
        of the page untouched.
      </Callout>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">
        Props
      </h2>
      <PropsTable props={props} />
    </div>
  );
}
