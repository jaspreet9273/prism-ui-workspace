"use client";

import { useState } from "react";
import { Button } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview, Preview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  {
    name: "variant",
    type: '"solid" | "outline" | "ghost" | "destructive" | "link"',
    default: '"solid"',
    description: "Visual treatment. Exposed as data-variant for CSS targeting.",
  },
  {
    name: "size",
    type: '"xs" | "sm" | "md" | "lg" | "xl"',
    default: '"md"',
    description: "Size token. Exposed as data-size.",
  },
  {
    name: "isLoading",
    type: "boolean",
    default: "false",
    description:
      "Disables the button and announces aria-busy to screen readers.",
  },
  {
    name: "loadingLabel",
    type: "string",
    default: '"Loading\u2026"',
    description: "Accessible label announced while loading.",
  },
  {
    name: "leftIcon",
    type: "ReactNode",
    description: "Icon before the label. Wrapped in aria-hidden.",
  },
  {
    name: "rightIcon",
    type: "ReactNode",
    description: "Icon after the label. Wrapped in aria-hidden.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    default: "false",
    description: "Expands button to fill container width.",
  },
  {
    name: "as",
    type: "ElementType",
    default: '"button"',
    description: "Render as a different element e.g. anchor tag.",
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: "Native disabled attribute.",
  },
];

const variantsCode = `<Button variant="solid">Solid</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>`;

const sizesCode = `<Button size="xs">Extra small</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra large</Button>`;

const loadingCode = `const [loading, setLoading] = useState(false);

<Button
  variant="solid"
  isLoading={loading}
  loadingLabel="Saving changes\u2026"
  onClick={() => setLoading(true)}
>
  Save changes
</Button>`;

const iconsCode = `import { ArrowLeft, ArrowRight } from "your-icon-lib";

<Button variant="solid" leftIcon={<ArrowLeft />}>Back</Button>
<Button variant="outline" rightIcon={<ArrowRight />}>Next</Button>`;

const anchorCode = `<Button as="a" href="/docs" variant="outline">
  Read documentation \u2197
</Button>`;

const stylingCode = `button[data-variant="solid"] {
  background: #4f46e5;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
}
button[data-variant="solid"]:hover:not([disabled]) {
  background: #4338ca;
}
button[data-variant="solid"][data-loading] {
  opacity: 0.7;
  cursor: wait;
}`;

export default function ButtonPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Button"
        description="A polymorphic, headless button primitive. Zero styles — all visual states are exposed via data-variant and data-size for CSS targeting."
        badge="Stable"
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Import
      </h2>
      <CodeBlock code={`import { Button } from "prism-ui";`} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Variants
      </h2>
      <ComponentPreview
        preview={
          <div className="flex flex-wrap gap-3">
            <Button variant="solid">Solid</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        }
        code={variantsCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Sizes
      </h2>
      <ComponentPreview
        preview={
          <div className="flex flex-wrap items-center gap-3">
            {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
              <Button key={s} size={s} variant="solid">
                {s}
              </Button>
            ))}
          </div>
        }
        code={sizesCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Loading state
      </h2>
      <ComponentPreview
        preview={
          <Button
            variant="solid"
            isLoading={loading}
            loadingLabel="Saving\u2026"
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 2000);
            }}
          >
            {loading ? "Saving\u2026" : "Save changes"}
          </Button>
        }
        code={loadingCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        With icons
      </h2>
      <ComponentPreview
        preview={
          <div className="flex flex-wrap gap-3">
            <Button variant="solid" leftIcon={<span>\u2190</span>}>
              Back
            </Button>
            <Button variant="outline" rightIcon={<span>\u2192</span>}>
              Next
            </Button>
          </div>
        }
        code={iconsCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        As anchor
      </h2>
      <ComponentPreview
        preview={
          <Button as="a" href="#" variant="outline">
            Read docs \u2197
          </Button>
        }
        code={anchorCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Disabled
      </h2>
      <Preview>
        <div className="flex flex-wrap gap-3">
          <Button variant="solid" disabled>
            Solid
          </Button>
          <Button variant="outline" disabled>
            Outline
          </Button>
          <Button variant="ghost" disabled>
            Ghost
          </Button>
        </div>
      </Preview>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Props
      </h2>
      <PropsTable props={props} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Styling
      </h2>
      <CodeBlock language="css" code={stylingCode} />

      <Callout variant="info" title="data-loading vs disabled">
        When isLoading is true, PrismUI sets the native disabled attribute AND
        aria-busy=&quot;true&quot;. Screen readers will announce the button as
        both disabled and busy.
      </Callout>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Guidelines
      </h2>
      <DoDont
        items={[
          {
            type: "do",
            text: 'Use variant="destructive" for irreversible actions like deletion.',
          },
          {
            type: "do",
            text: "Always provide a visible text label, even for icon buttons (use aria-label).",
          },
          {
            type: "do",
            text: "Use loadingLabel to describe what is happening during async operations.",
          },
          {
            type: "dont",
            text: 'Use as="div" without also managing keyboard events manually.',
          },
          {
            type: "dont",
            text: "Rely on colour alone to communicate the button purpose.",
          },
          { type: "dont", text: "Nest interactive elements inside a Button." },
        ]}
      />
    </div>
  );
}
