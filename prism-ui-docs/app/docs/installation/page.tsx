import { PageHeader } from "@/components/docs/page-header";
import { CodeBlock } from "@/components/docs/code-block";
import { Callout } from "@/components/docs/callout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Installation" };

export default function InstallationPage() {
  return (
    <div>
      <PageHeader
        title="Installation"
        description="Add PrismUI to your React project in under a minute."
      />

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3">
        Requirements
      </h2>
      <ul className="text-sm text-[var(--text-secondary)] space-y-1 mb-6 list-disc list-inside">
        <li>React 18 or later</li>
        <li>TypeScript 5.0 or later (recommended)</li>
        <li>Node.js 18 or later</li>
      </ul>

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3">
        Install
      </h2>
      <CodeBlock code="npm install prism-ui" language="bash" />
      <CodeBlock code="pnpm add prism-ui" language="bash" />
      <CodeBlock code="yarn add prism-ui" language="bash" />

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3 mt-8">
        Import and use
      </h2>
      <CodeBlock
        language="tsx"
        filename="app/page.tsx"
        code={`import { Button, Input, Modal } from "prism-ui";

export default function Page() {
  return (
    <Button variant="solid" size="md">
      Hello PrismUI
    </Button>
  );
}`}
      />

      <Callout variant="tip" title="Tree-shakable">
        Only the components you import are included in your bundle. Import from
        the root — {"{"}
        <code>Button</code>
        {"}"} from &quot;prism-ui&quot; — and dead code elimination handles the
        rest.
      </Callout>

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3 mt-8">
        With Next.js App Router
      </h2>
      <p className="text-sm text-[var(--text-secondary)] mb-4">
        PrismUI components use React hooks so they require the{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          &quot;use client&quot;
        </code>{" "}
        directive.
      </p>
      <CodeBlock
        language="tsx"
        filename="components/my-button.tsx"
        code={`"use client";
import { Button } from "prism-ui";

export function MyButton() {
  return <Button variant="solid">Click me</Button>;
}`}
      />

      <Callout variant="info" title="Server Components">
        You can import PrismUI types from Server Components, but the component
        rendering itself must happen in a Client Component.
      </Callout>

      <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-3 mt-8">
        Add styles
      </h2>
      <p className="text-sm text-[var(--text-secondary)] mb-4">
        PrismUI ships zero CSS. Add your own styles by targeting the{" "}
        <code className="font-mono text-xs bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
          data-*
        </code>{" "}
        attributes. See the{" "}
        <a
          href="/docs/styling"
          className="text-brand-600 dark:text-brand-400 underline underline-offset-2"
        >
          Styling Guide
        </a>{" "}
        for full details.
      </p>
      <CodeBlock
        language="css"
        filename="globals.css"
        code={`button[data-variant="solid"] {
  background: #4f46e5;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}

button[data-variant="solid"]:hover:not([disabled]) {
  background: #4338ca;
}`}
      />
    </div>
  );
}
