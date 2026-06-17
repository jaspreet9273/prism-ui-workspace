import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/docs/code-block";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Introduction" };

const features = [
  {
    icon: "🎨",
    title: "Zero styles",
    description:
      "Ships with no CSS. Style via data-* attributes using Tailwind, CSS Modules, vanilla CSS — whatever you already use.",
  },
  {
    icon: "♿",
    title: "Fully accessible",
    description:
      "Every component follows WAI-ARIA Authoring Practices. Keyboard nav, focus management, and ARIA attributes built in.",
  },
  {
    icon: "🎭",
    title: "First-class theming",
    description:
      "Swap brand colours, radius, shadows, and dark mode tokens via CSS custom properties. Four built-in themes included.",
  },
  {
    icon: "🔧",
    title: "Composable",
    description:
      "Named sub-components give full control of DOM structure. No render props, no slot hell, no prop drilling.",
  },
  {
    icon: "🔒",
    title: "Type-safe",
    description:
      "Strict TypeScript throughout. No any, no escape hatches. Your IDE autocompletes everything.",
  },
  {
    icon: "⚡",
    title: "Tree-shakable",
    description:
      "Pure ESM build. Only the components you import end up in your bundle.",
  },
];

const components = [
  {
    name: "Button",
    href: "/docs/button",
    desc: "Polymorphic accessible button",
    badge: "Stable" as const,
  },
  {
    name: "Input",
    href: "/docs/input",
    desc: "Form input with ARIA wiring",
    badge: "Stable" as const,
  },
  {
    name: "Modal",
    href: "/docs/modal",
    desc: "Focus-trapped accessible dialog",
    badge: "Stable" as const,
  },
  {
    name: "Tooltip",
    href: "/docs/tooltip",
    desc: "Hover + focus tooltip",
    badge: "Stable" as const,
  },
  {
    name: "Select",
    href: "/docs/select",
    desc: "ARIA combobox + listbox dropdown",
    badge: "Stable" as const,
  },
];

const themingItems = [
  {
    name: "Overview",
    href: "/docs/theming",
    desc: "How the token system works",
  },
  {
    name: "PrismProvider",
    href: "/docs/theming/provider",
    desc: "Context provider + hook API",
  },
  {
    name: "createTheme",
    href: "/docs/theming/create-theme",
    desc: "Build your own theme",
  },
  {
    name: "Built-in Themes",
    href: "/docs/theming/built-in-themes",
    desc: "Default, Ocean, Rose, Emerald",
  },
  {
    name: "CSS Variables",
    href: "/docs/theming/css-variables",
    desc: "Full --prism-* reference",
  },
];

const installCode = `npm install prism-ui`;

const usageCode = `import { PrismProvider, Button, oceanTheme } from "prism-ui";

<PrismProvider theme={oceanTheme} defaultColorMode="system">
  <Button variant="solid">Hello PrismUI</Button>
</PrismProvider>`;

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="mb-14">
        <Badge variant="new" className="mb-5">
          v1.0.0 — Theming system added
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] mb-4 leading-tight">
          Headless React primitives.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-purple-500">
            Accessible by design.
          </span>
        </h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">
          PrismUI gives you the logic, keyboard behaviour, and ARIA wiring of
          production-grade UI components — with zero styling opinions and a
          powerful theming system built on CSS custom properties.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/docs/button"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 hover:-translate-y-0.5 hover:shadow-md"
          >
            Browse components
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/docs/theming"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all hover:bg-[var(--bg-muted)]"
          >
            Theming guide
          </Link>
        </div>
      </div>

      {/* Install */}
      <div className="mb-10">
        <CodeBlock code={installCode} language="bash" />
        <CodeBlock code={usageCode} />
      </div>

      {/* Features */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-5 tracking-tight">
          Why PrismUI?
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all hover:border-brand-200 hover:shadow-md dark:hover:border-brand-800"
            >
              <div className="mb-3 text-2xl">{f.icon}</div>
              <h3 className="mb-1 text-sm font-semibold text-[var(--text-primary)]">
                {f.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Theming section */}
      <section className="mb-14">
        <div className="flex items-center gap-3 mb-5">
          <h2 className="text-xl font-bold text-[var(--text-primary)] tracking-tight">
            Theming
          </h2>
          <Badge variant="new">New</Badge>
        </div>
        <p className="text-sm text-[var(--text-secondary)] mb-5 leading-relaxed max-w-xl">
          Four built-in themes, a token system built on CSS custom properties,
          and a
          <code className="font-mono text-xs bg-[var(--bg-muted)] px-1 py-0.5 rounded mx-1">
            createTheme()
          </code>
          factory for deep-merge custom themes.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {themingItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all hover:border-brand-300 hover:bg-brand-50/50 dark:hover:border-brand-700 dark:hover:bg-brand-950/20"
            >
              <div>
                <p className="font-semibold text-[var(--text-primary)] group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors text-sm">
                  {item.name}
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
      </section>

      {/* Components */}
      <section className="mb-14">
        <h2 className="text-xl font-bold text-[var(--text-primary)] mb-5 tracking-tight">
          Components
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {components.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all hover:border-brand-300 hover:bg-brand-50/50 dark:hover:border-brand-700 dark:hover:bg-brand-950/20"
            >
              <div>
                <p className="font-semibold text-[var(--text-primary)] group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors">
                  {c.name}
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {c.desc}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="stable">{c.badge}</Badge>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-[var(--text-muted)] group-hover:text-brand-500 transition-colors"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How styling works */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6">
        <h2 className="text-sm font-bold text-[var(--text-primary)] mb-1">
          How styling works
        </h2>
        <p className="text-sm text-[var(--text-secondary)] mb-4">
          Every element exposes{" "}
          <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
            data-*
          </code>{" "}
          attributes. Target them from any styling system.
        </p>
        <CodeBlock
          language="css"
          code={`/* Plain CSS */
button[data-variant="solid"] { background: var(--prism-color-primary); color: white; }
button[data-variant="solid"]:hover { background: var(--prism-color-primary-hover); }

/* Tailwind arbitrary variants */
/* <Button className="[data-variant=solid]:bg-indigo-600" /> */`}
        />
      </section>
    </div>
  );
}
