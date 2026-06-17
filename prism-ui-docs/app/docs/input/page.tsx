"use client";

import { useState } from "react";
import { Input } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { Callout } from "@/components/docs/callout";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const props: PropDef[] = [
  {
    name: "label",
    type: "string",
    description:
      "Visible label text. Linked to the input via htmlFor / id automatically.",
  },
  {
    name: "helperText",
    type: "string",
    description: "Hint shown below the input. Connected via aria-describedby.",
  },
  {
    name: "errorText",
    type: "string",
    description:
      "Error message. Sets aria-invalid and aria-describedby. Announced via role=alert.",
  },
  {
    name: "leftAddon",
    type: "ReactNode",
    description: "Element rendered inside the input start slot.",
  },
  {
    name: "rightAddon",
    type: "ReactNode",
    description: "Element rendered inside the input end slot.",
  },
  {
    name: "isLoading",
    type: "boolean",
    default: "false",
    description: "Shows loading indicator and sets aria-busy.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    default: '"md"',
    description: "Size token exposed as data-size.",
  },
  {
    name: "required",
    type: "boolean",
    description: "Marks field required visually and via aria-required.",
  },
  { name: "disabled", type: "boolean", description: "Disables the input." },
];

const defaultCode = `<Input
  label="Email address"
  type="email"
  placeholder="you@example.com"
  helperText="We will never share your email."
/>`;

const errorCode = `const [value, setValue] = useState("");
const error = value.length > 0 && value.length < 3
  ? "Must be at least 3 characters."
  : "";

<Input
  label="Username"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  errorText={error}
  helperText={!error ? "Letters and numbers only." : undefined}
/>`;

const addonCode = `<Input label="Website" leftAddon="https://" placeholder="example.com" />
<Input label="Twitter" leftAddon="@" placeholder="username" />
<Input label="Price" leftAddon="$" rightAddon="USD" placeholder="0.00" />`;

const requiredCode = `<Input
  label="Full name"
  required
  placeholder="Jane Smith"
/>`;

export default function InputPage() {
  const [val, setVal] = useState("");
  const error =
    val.length > 0 && val.length < 3 ? "Must be at least 3 characters." : "";

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Input"
        description="Accessible form input. Label, helper, and error ARIA relationships are wired automatically. No manual id management needed."
        badge="Stable"
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Import
      </h2>
      <CodeBlock code={`import { Input } from "prism-ui";`} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Default
      </h2>
      <ComponentPreview
        preview={
          <div className="w-80">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              helperText="We will never share your email."
            />
          </div>
        }
        code={defaultCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        With validation
      </h2>
      <ComponentPreview
        preview={
          <div className="w-80">
            <Input
              label="Username"
              placeholder="johndoe"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              errorText={error}
              helperText={!error ? "Letters and numbers only." : undefined}
            />
          </div>
        }
        code={errorCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        With addons
      </h2>
      <ComponentPreview
        preview={
          <div className="flex flex-col gap-4 w-80">
            <Input
              label="Website"
              leftAddon="https://"
              placeholder="example.com"
            />
            <Input label="Twitter" leftAddon="@" placeholder="username" />
          </div>
        }
        code={addonCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Required field
      </h2>
      <ComponentPreview
        preview={
          <div className="w-80">
            <Input label="Full name" required placeholder="Jane Smith" />
          </div>
        }
        code={requiredCode}
      />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Props
      </h2>
      <PropsTable props={props} />

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Accessibility
      </h2>
      <Callout variant="info" title="Automatic ARIA wiring">
        PrismUI Input generates unique IDs and links label, helper, and error
        elements automatically via htmlFor, aria-describedby, and
        aria-labelledby. You never need to manage IDs manually.
      </Callout>
      <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Label
          linked via htmlFor/id pair
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>errorText
          uses role=alert and aria-live=polite for live announcements
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          aria-invalid set automatically when errorText is present
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>
          aria-required mirrors the required prop
        </li>
        <li className="flex gap-2">
          <span className="text-emerald-500 font-bold mt-0.5">+</span>Helper and
          error connected via aria-describedby
        </li>
      </ul>

      <h2 className="mb-4 mt-10 text-lg font-semibold text-[var(--text-primary)]">
        Guidelines
      </h2>
      <DoDont
        items={[
          {
            type: "do",
            text: "Always provide a visible label prop — never rely on placeholder as the only label.",
          },
          {
            type: "do",
            text: "Use errorText (not just a red border) to describe what went wrong.",
          },
          {
            type: "do",
            text: "Pair required with a clear error message when the field is empty on submit.",
          },
          {
            type: "dont",
            text: "Hide the label visually — use aria-label as a last resort only.",
          },
          {
            type: "dont",
            text: "Use placeholder text alone to convey formatting requirements.",
          },
          {
            type: "dont",
            text: "Show error state before the user has had a chance to interact with the field.",
          },
        ]}
      />
    </div>
  );
}
