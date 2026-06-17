"use client";

import { useState } from "react";
import { Tabs } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import type { PropDef } from "@/types";

const rootProps: PropDef[] = [
  {
    name: "value",
    type: "string",
    description: "Controlled active tab value.",
  },
  {
    name: "defaultValue",
    type: "string",
    description: "Default active tab for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(value: string) => void",
    description: "Called when active tab changes.",
  },
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    default: '"horizontal"',
    description: "Affects arrow key direction.",
  },
  {
    name: "activation",
    type: '"automatic" | "manual"',
    default: '"automatic"',
    description: "automatic: activates on focus. manual: requires Enter/Space.",
  },
];

const keyboardRows = [
  ["→ / ↓", "Next tab"],
  ["← / ↑", "Previous tab"],
  ["Home", "First tab"],
  ["End", "Last tab"],
  ["Enter / Space", "Activate (manual mode only)"],
];

const defaultCode = `<Tabs.Root defaultValue="preview">
  <Tabs.List>
    <Tabs.Tab value="preview">Preview</Tabs.Tab>
    <Tabs.Tab value="code">Code</Tabs.Tab>
    <Tabs.Tab value="docs">Docs</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="preview">
    <p>Live component preview here</p>
  </Tabs.Panel>
  <Tabs.Panel value="code">
    <pre>{'<Button variant="solid">Click</Button>'}</pre>
  </Tabs.Panel>
  <Tabs.Panel value="docs">
    <p>Full API documentation</p>
  </Tabs.Panel>
</Tabs.Root>`;

const controlledCode = `const [tab, setTab] = useState("account");

<Tabs.Root value={tab} onChange={setTab}>
  <Tabs.List>
    <Tabs.Tab value="account">Account</Tabs.Tab>
    <Tabs.Tab value="security">Security</Tabs.Tab>
    <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="account">Account settings</Tabs.Panel>
  <Tabs.Panel value="security">Security settings</Tabs.Panel>
  <Tabs.Panel value="notifications">Notification preferences</Tabs.Panel>
</Tabs.Root>`;

const verticalCode = `<Tabs.Root defaultValue="profile" orientation="vertical">
  <div style={{ display: "flex", gap: "24px" }}>
    <Tabs.List style={{ flexDirection: "column" }}>
      <Tabs.Tab value="profile">Profile</Tabs.Tab>
      <Tabs.Tab value="billing">Billing</Tabs.Tab>
      <Tabs.Tab value="api">API</Tabs.Tab>
    </Tabs.List>
    <div>
      <Tabs.Panel value="profile">Profile settings</Tabs.Panel>
      <Tabs.Panel value="billing">Billing settings</Tabs.Panel>
      <Tabs.Panel value="api">API settings</Tabs.Panel>
    </div>
  </div>
</Tabs.Root>`;

export default function TabsPage() {
  const [tab, setTab] = useState("account");

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Tabs"
        badge="Stable"
        description="Composable tabs following the ARIA tabs pattern. Horizontal and vertical orientation, automatic and manual activation modes."
      />

      <CodeBlock code={`import { Tabs } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Default
      </h2>
      <ComponentPreview
        code={defaultCode}
        preview={
          <div className="w-full max-w-md">
            <Tabs.Root defaultValue="preview">
              <Tabs.List>
                <Tabs.Tab value="preview">Preview</Tabs.Tab>
                <Tabs.Tab value="code">Code</Tabs.Tab>
                <Tabs.Tab value="docs">Docs</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="preview">
                <div className="pt-4 text-sm text-[var(--text-secondary)]">
                  Live component preview here.
                </div>
              </Tabs.Panel>
              <Tabs.Panel value="code">
                <pre className="pt-4 text-xs font-mono text-[var(--text-secondary)]">
                  {'<Button variant="solid">Click</Button>'}
                </pre>
              </Tabs.Panel>
              <Tabs.Panel value="docs">
                <div className="pt-4 text-sm text-[var(--text-secondary)]">
                  Full API documentation.
                </div>
              </Tabs.Panel>
            </Tabs.Root>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Controlled
      </h2>
      <ComponentPreview
        code={controlledCode}
        preview={
          <div className="w-full max-w-md">
            <Tabs.Root value={tab} onChange={setTab}>
              <Tabs.List>
                <Tabs.Tab value="account">Account</Tabs.Tab>
                <Tabs.Tab value="security">Security</Tabs.Tab>
                <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="account">
                <div className="pt-4 text-sm text-[var(--text-secondary)]">
                  Account settings panel.
                </div>
              </Tabs.Panel>
              <Tabs.Panel value="security">
                <div className="pt-4 text-sm text-[var(--text-secondary)]">
                  Security settings panel.
                </div>
              </Tabs.Panel>
              <Tabs.Panel value="notifications">
                <div className="pt-4 text-sm text-[var(--text-secondary)]">
                  Notification preferences panel.
                </div>
              </Tabs.Panel>
            </Tabs.Root>
            <p className="mt-3 text-xs text-[var(--text-muted)] font-mono">
              active: {tab}
            </p>
          </div>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Vertical orientation
      </h2>
      <ComponentPreview
        code={verticalCode}
        preview={
          <Tabs.Root defaultValue="profile" orientation="vertical">
            <div className="flex gap-6">
              <Tabs.List className="flex flex-col">
                <Tabs.Tab value="profile">Profile</Tabs.Tab>
                <Tabs.Tab value="billing">Billing</Tabs.Tab>
                <Tabs.Tab value="api">API</Tabs.Tab>
              </Tabs.List>
              <div className="flex-1">
                <Tabs.Panel value="profile">
                  <p className="text-sm text-[var(--text-secondary)]">
                    Profile settings
                  </p>
                </Tabs.Panel>
                <Tabs.Panel value="billing">
                  <p className="text-sm text-[var(--text-secondary)]">
                    Billing settings
                  </p>
                </Tabs.Panel>
                <Tabs.Panel value="api">
                  <p className="text-sm text-[var(--text-secondary)]">
                    API settings
                  </p>
                </Tabs.Panel>
              </div>
            </div>
          </Tabs.Root>
        }
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">
        Keyboard
      </h2>
      <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Key
              </th>
              <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {keyboardRows.map(([k, v]) => (
              <tr key={k} className="hover:bg-[var(--bg-subtle)]">
                <td className="px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                  {k}
                </td>
                <td className="px-4 py-2.5 text-sm text-[var(--text-secondary)]">
                  {v}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">
        Tabs.Root props
      </h2>
      <PropsTable props={rootProps} />
    </div>
  );
}
