import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { Callout } from "@/components/docs/callout";
import type { PropDef } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "createTheme" };

const props: PropDef[] = [
  {
    name: "name",
    type: "string",
    required: true,
    description: "Machine-readable identifier for the theme.",
  },
  {
    name: "displayName",
    type: "string",
    description: "Human-readable name shown in UIs. Defaults to name.",
  },
  {
    name: "light",
    type: "DeepPartial<SemanticTokens>",
    description: "Light mode token overrides. Merged with the base theme.",
  },
  {
    name: "dark",
    type: "DeepPartial<SemanticTokens>",
    description: "Dark mode token overrides. Merged with the base theme.",
  },
  {
    name: "extend",
    type: "PrismTheme",
    default: "defaultTheme",
    description:
      "The base theme to extend. Defaults to the built-in indigo theme.",
  },
];

const brandColourCode = `import { createTheme } from "prism-ui";

// Override only the primary colour — everything else inherits
const purpleTheme = createTheme({
  name: "purple",
  displayName: "Purple",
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
});`;

const radiusCode = `import { createTheme } from "prism-ui";

// Pill-shaped buttons and inputs (e.g. Stripe-style)
const pillTheme = createTheme({
  name: "pill",
  displayName: "Pill",
  light: {
    radius: {
      button:  "9999px",
      input:   "9999px",
      badge:   "9999px",
      modal:   "20px",
      tooltip: "9999px",
    },
  },
  dark: {
    radius: {
      button:  "9999px",
      input:   "9999px",
      badge:   "9999px",
      modal:   "20px",
      tooltip: "9999px",
    },
  },
});`;

const extendCode = `import { createTheme, oceanTheme } from "prism-ui";

// Extend ocean theme — keep its colours, change the radius
const roundedOcean = createTheme({
  name: "rounded-ocean",
  extend: oceanTheme,
  light: { radius: { button: "9999px", input: "9999px" } },
  dark:  { radius: { button: "9999px", input: "9999px" } },
});`;

const fullCustomCode = `import { createTheme } from "prism-ui";

// Full brand theme — colours, radius, shadows, focus
const acmeTheme = createTheme({
  name: "acme",
  displayName: "Acme Corp",
  light: {
    color: {
      primary: {
        default: "#0f766e",  // teal-700
        hover:   "#0d9488",  // teal-600
        active:  "#115e59",  // teal-800
        subtle:  "#f0fdfa",  // teal-50
        fg:      "#ffffff",
      },
      danger: {
        default: "#dc2626",
        hover:   "#b91c1c",
        subtle:  "#fef2f2",
        fg:      "#ffffff",
      },
    },
    radius: { button: "4px", input: "4px", modal: "8px" },
    focus: { ring: "2px", ringOffset: "0px", ringColor: "#0f766e" },
  },
  dark: {
    color: {
      primary: {
        default: "#2dd4bf",  // teal-400
        hover:   "#14b8a6",  // teal-500
        active:  "#0d9488",  // teal-600
        subtle:  "#042f2e",  // teal-950
        fg:      "#0a0a0f",
      },
    },
    focus: { ring: "2px", ringOffset: "0px", ringColor: "#2dd4bf" },
  },
});`;

export default function CreateThemePage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="createTheme"
        description="Factory function for building custom themes. Uses deep merge so you only specify the tokens you want to change."
      />

      <CodeBlock code={`import { createTheme } from "prism-ui";`} />

      <Callout variant="tip" title="Deep merge">
        createTheme performs a deep merge with the base theme. You only need to
        specify the tokens you want to override — all other values inherit
        automatically.
      </Callout>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Change brand colour
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        The most common use case — replace the primary colour palette for both
        light and dark mode.
      </p>
      <CodeBlock code={brandColourCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Change border radius
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Create pill-shaped or sharp-cornered variants without touching any
        component code.
      </p>
      <CodeBlock code={radiusCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Extend a built-in theme
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Use the{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          extend
        </code>{" "}
        option to start from any built-in theme instead of the default.
      </p>
      <CodeBlock code={extendCode} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Full brand theme
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        Customise colours, radius, shadows, and focus rings for a completely
        unique brand identity.
      </p>
      <CodeBlock code={fullCustomCode} />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">
        Options
      </h2>
      <PropsTable props={props} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Token reference
      </h2>
      <p className="mb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
        These are all the paths you can override in the{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          light
        </code>{" "}
        and{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          dark
        </code>{" "}
        objects:
      </p>
      <CodeBlock
        language="ts"
        code={`type SemanticTokens = {
  color: {
    primary:  { default; hover; active; subtle; fg }
    danger:   { default; hover; subtle; fg }
    success:  { default; subtle; fg }
    warning:  { default; subtle; fg }
    text:     { primary; secondary; muted; disabled; inverse }
    bg:       { canvas; subtle; muted; inverse }
    surface:  { default; raised; overlay }
    border:   { default; subtle; focus; error }
  };
  radius: {
    button; input; modal; tooltip; badge
  };
  shadow: {
    button; modal; dropdown; tooltip
  };
  focus: {
    ring; ringOffset; ringColor
  };
};`}
      />
    </div>
  );
}
