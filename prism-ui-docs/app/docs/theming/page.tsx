import Link from "next/link";
import { PageHeader } from "@/components/docs/page-header";
import { CodeBlock } from "@/components/docs/code-block";
import { Callout } from "@/components/docs/callout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Theming" };

const quickstartCode = `import { PrismProvider } from "prism-ui";

export default function App() {
  return (
    <PrismProvider>
      {/* All PrismUI components are now themed */}
      <YourApp />
    </PrismProvider>
  );
}`;

const customThemeCode = `import { PrismProvider, createTheme } from "prism-ui";

const brandTheme = createTheme({
  name: "brand",
  light: {
    color: {
      primary: {
        default: "#7c3aed",
        hover:   "#6d28d9",
        active:  "#5b21b6",
        subtle:  "#f5f3ff",
        fg:      "#ffffff",
      },
    },
  },
  dark: {
    color: {
      primary: {
        default: "#a78bfa",
        hover:   "#8b5cf6",
        active:  "#7c3aed",
        subtle:  "#2e1065",
        fg:      "#ffffff",
      },
    },
  },
});

<PrismProvider theme={brandTheme} defaultColorMode="system">
  <App />
</PrismProvider>`;

const tokenArchCode = `PrismTheme
├── light: SemanticTokens   ← token values for light mode
├── dark:  SemanticTokens   ← token values for dark mode
└── primitives: PrimitiveTokens  ← raw palette (not used by components)

SemanticTokens
├── color.primary.*    → --prism-color-primary, --prism-color-primary-hover …
├── color.danger.*     → --prism-color-danger …
├── color.text.*       → --prism-text-primary, --prism-text-secondary …
├── color.bg.*         → --prism-bg-canvas, --prism-bg-subtle …
├── color.border.*     → --prism-border, --prism-border-focus …
├── radius.*           → --prism-radius-button, --prism-radius-modal …
├── shadow.*           → --prism-shadow-button, --prism-shadow-modal …
└── focus.*            → --prism-focus-ring-color …`;

export default function ThemingOverviewPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Theming"
        badge="New"
        description="PrismUI has a first-class theming system built on CSS custom properties. Swap brand colours, radius, shadows, and dark mode tokens with zero runtime overhead."
      />

      <Callout variant="tip" title="Zero runtime overhead">
        Themes are applied by injecting CSS custom properties onto the document
        root. No JavaScript runs at render time — just CSS variables resolved by
        the browser.
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Quickstart
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Wrap your app with{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          PrismProvider
        </code>
        . That is all you need to get the default indigo theme with system dark
        mode.
      </p>
      <CodeBlock code={quickstartCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Custom theme
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Use{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          createTheme()
        </code>{" "}
        to override only the tokens you care about. Everything else inherits
        from the base theme.
      </p>
      <CodeBlock code={customThemeCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        How it works
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Tokens follow a two-layer architecture.{" "}
        <strong className="text-[var(--text-primary)]">Semantic tokens</strong>{" "}
        describe intent (primary colour, danger state) and map to{" "}
        <strong className="text-[var(--text-primary)]">
          CSS custom properties
        </strong>
        . Components reference only CSS vars — never raw values.
      </p>
      <CodeBlock code={tokenArchCode} language="text" />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">
        Explore
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          {
            title: "PrismProvider",
            href: "/docs/theming/provider",
            desc: "API reference for the theme context provider.",
          },
          {
            title: "createTheme",
            href: "/docs/theming/create-theme",
            desc: "Factory for building custom themes with deep merge.",
          },
          {
            title: "Built-in Themes",
            href: "/docs/theming/built-in-themes",
            desc: "Default, Ocean, Rose, and Emerald themes.",
          },
          {
            title: "CSS Variables",
            href: "/docs/theming/css-variables",
            desc: "Full reference of every --prism-* custom property.",
          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all hover:border-brand-300 hover:bg-brand-50/50 dark:hover:border-brand-700 dark:hover:bg-brand-950/20"
          >
            <div>
              <p className="font-semibold text-[var(--text-primary)] group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors text-sm">
                {item.title}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {item.desc}
              </p>
            </div>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[var(--text-muted)] group-hover:text-brand-500 transition-colors shrink-0 ml-3"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
