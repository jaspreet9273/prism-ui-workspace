"use client";
import { useState } from "react";
import {
  PrismProvider,
  defaultTheme,
  oceanTheme,
  roseTheme,
  emeraldTheme,
} from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { CodeBlock } from "@/components/docs/code-block";
import { cn } from "@/lib/utils";
import type { PrismTheme } from "prism-ui";

const themes = [
  {
    theme: defaultTheme,
    label: "Default",
    description: "Indigo brand. Clean and professional.",
    primary: "#4f46e5",
    import: "defaultTheme",
  },
  {
    theme: oceanTheme,
    label: "Ocean",
    description: "Cyan/teal palette. Calm and focused.",
    primary: "#0891b2",
    import: "oceanTheme",
  },
  {
    theme: roseTheme,
    label: "Rose",
    description: "Pink/rose palette. Warm and expressive.",
    primary: "#e11d48",
    import: "roseTheme",
  },
  {
    theme: emeraldTheme,
    label: "Emerald",
    description: "Green palette. Natural and trustworthy.",
    primary: "#059669",
    import: "emeraldTheme",
  },
];

const importCode = `import {
  defaultTheme,
  oceanTheme,
  roseTheme,
  emeraldTheme,
} from "prism-ui";`;

const usageCode = `import { PrismProvider, oceanTheme } from "prism-ui";

<PrismProvider theme={oceanTheme}>
  <App />
</PrismProvider>`;

// Mini component demo that renders inside a scoped PrismProvider
function ThemePreview({
  theme,
  mode,
}: {
  theme: PrismTheme;
  mode: "light" | "dark";
}) {
  return (
    <PrismProvider
      theme={theme}
      defaultColorMode={mode}
      targetElement={undefined}
    >
      <div className="flex flex-wrap items-center gap-3 p-4">
        {/* Solid button */}
        <button
          data-variant="solid"
          style={{
            background:
              mode === "dark"
                ? theme.dark.color.primary.default
                : theme.light.color.primary.default,
            color: "#fff",
            padding: "7px 14px",
            borderRadius:
              mode === "dark"
                ? theme.dark.radius.button
                : theme.light.radius.button,
            border: "none",
            fontSize: "13px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Primary
        </button>
        {/* Outline button */}
        <button
          style={{
            background: "transparent",
            color:
              mode === "dark"
                ? theme.dark.color.primary.default
                : theme.light.color.primary.default,
            padding: "6px 14px",
            borderRadius:
              mode === "dark"
                ? theme.dark.radius.button
                : theme.light.radius.button,
            border: `1.5px solid ${mode === "dark" ? theme.dark.color.primary.default : theme.light.color.primary.default}`,
            fontSize: "13px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Outline
        </button>
        {/* Badge */}
        <span
          style={{
            background:
              mode === "dark"
                ? theme.dark.color.primary.subtle
                : theme.light.color.primary.subtle,
            color:
              mode === "dark"
                ? theme.dark.color.primary.default
                : theme.light.color.primary.default,
            padding: "3px 10px",
            borderRadius: "9999px",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          Badge
        </span>
        {/* Input */}
        <input
          placeholder="Input field"
          readOnly
          style={{
            border: `1.5px solid ${mode === "dark" ? theme.dark.color.border.default : theme.light.color.border.default}`,
            borderRadius:
              mode === "dark"
                ? theme.dark.radius.input
                : theme.light.radius.input,
            padding: "6px 10px",
            fontSize: "13px",
            background:
              mode === "dark"
                ? theme.dark.color.surface.default
                : theme.light.color.surface.default,
            color:
              mode === "dark"
                ? theme.dark.color.text.primary
                : theme.light.color.text.primary,
            outline: "none",
            width: 110,
          }}
        />
      </div>
    </PrismProvider>
  );
}

export default function BuiltInThemesPage() {
  const [activeMode, setActiveMode] = useState<"light" | "dark">("light");

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Built-in Themes"
        description="PrismUI ships with four production-ready themes. Use them as-is or as a starting point for createTheme()."
      />

      <CodeBlock code={importCode} />

      {/* Mode toggle */}
      <div className="flex items-center gap-1 mb-6 p-1 bg-[var(--bg-subtle)] border border-[var(--border)] rounded-lg w-fit">
        {(["light", "dark"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setActiveMode(m)}
            className={cn(
              "px-4 py-1.5 rounded-md text-xs font-medium capitalize transition-all",
              activeMode === m
                ? "bg-[var(--surface)] text-[var(--text-primary)] shadow-sm"
                : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]",
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5">
        {themes.map(({ theme, label, description, primary, import: imp }) => (
          <div
            key={theme.name}
            className="rounded-xl border border-[var(--border)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <div className="flex items-center gap-3">
                <span
                  className="h-4 w-4 rounded-full shadow-sm ring-2 ring-white dark:ring-slate-800"
                  style={{ background: primary }}
                />
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {label}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {description}
                  </p>
                </div>
              </div>
              <code className="text-xs font-mono text-brand-600 dark:text-brand-400 bg-[var(--bg-muted)] px-2 py-1 rounded">
                {imp}
              </code>
            </div>

            {/* Live preview */}
            <div
              style={{
                background:
                  activeMode === "dark"
                    ? theme.dark.color.bg.canvas
                    : theme.light.color.bg.canvas,
              }}
            >
              <ThemePreview theme={theme} mode={activeMode} />
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Usage
      </h2>
      <CodeBlock code={usageCode} />
    </div>
  );
}
