"use client";
import { Accordion } from "prism-ui";
import { PageHeader } from "@/components/docs/page-header";
import { PropsTable } from "@/components/docs/props-table";
import { CodeBlock } from "@/components/docs/code-block";
import { ComponentPreview } from "@/components/docs/preview";
import { DoDont } from "@/components/docs/do-dont";
import type { PropDef } from "@/types";

const rootProps: PropDef[] = [
  { name: "type", type: '"single" | "multiple"', default: '"single"', description: "single: one item open at a time. multiple: any number can be open." },
  { name: "value", type: "string | string[]", description: "Controlled expanded value(s)." },
  { name: "defaultValue", type: "string | string[]", description: "Default expanded value(s)." },
  { name: "onChange", type: "(value: string | string[]) => void", description: "Called when expanded state changes." },
  { name: "collapsible", type: "boolean", default: "true", description: "Allow closing the open item in single mode." },
];

const items = [
  { value: "a", title: "What is PrismUI?",        content: "PrismUI is a headless React component library with zero styling opinions. Style via data-* attributes." },
  { value: "b", title: "How do I style it?",       content: "Target data-* attributes in your CSS, Tailwind, or CSS Modules. No class names to fight." },
  { value: "c", title: "Does it support dark mode?",content: "Yes — via the PrismProvider theming system and CSS custom properties." },
];

const singleCode = `<Accordion.Root type="single" collapsible>
  <Accordion.Item value="faq-1">
    <Accordion.Trigger>What is PrismUI?</Accordion.Trigger>
    <Accordion.Content>
      PrismUI is a headless React component library with zero styling opinions.
    </Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="faq-2">
    <Accordion.Trigger>How do I style it?</Accordion.Trigger>
    <Accordion.Content>
      Target data-* attributes in your CSS.
    </Accordion.Content>
  </Accordion.Item>
</Accordion.Root>`;

const multipleCode = `<Accordion.Root type="multiple" defaultValue={["a"]}>
  <Accordion.Item value="a">
    <Accordion.Trigger>Section A</Accordion.Trigger>
    <Accordion.Content>Content A — stays open when B is opened.</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="b">
    <Accordion.Trigger>Section B</Accordion.Trigger>
    <Accordion.Content>Content B</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>`;

export default function AccordionPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Accordion"
        badge="Stable"
        description="Composable accordion with single and multiple expansion modes. Content fully unmounts when closed — accessible and test-friendly."
      />

      <CodeBlock code={`import { Accordion } from "prism-ui";`} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Single (collapsible)</h2>
      <ComponentPreview
        preview={
          <div className="w-full max-w-md">
            <Accordion.Root type="single" collapsible>
              {items.map((item) => (
                <Accordion.Item key={item.value} value={item.value}>
                  <Accordion.Trigger>{item.title}</Accordion.Trigger>
                  <Accordion.Content><p className="text-sm text-[var(--text-secondary)] py-2">{item.content}</p></Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        }
        code={singleCode}
      />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Multiple (keep open)</h2>
      <ComponentPreview
        preview={
          <div className="w-full max-w-md">
            <Accordion.Root type="multiple" defaultValue={["a"]}>
              {items.map((item) => (
                <Accordion.Item key={item.value} value={item.value}>
                  <Accordion.Trigger>{item.title}</Accordion.Trigger>
                  <Accordion.Content><p className="text-sm text-[var(--text-secondary)] py-2">{item.content}</p></Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        }
        code={multipleCode}
      />

      <h2 className="mt-10 mb-6 text-lg font-semibold text-[var(--text-primary)]">Accordion.Root props</h2>
      <PropsTable props={rootProps} />

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Accessibility</h2>
      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>Trigger is a native button — Enter/Space activate it.</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>aria-expanded on trigger reflects open state.</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>Content has role=region and aria-labelledby pointing to its trigger.</li>
        <li className="flex gap-2"><span className="text-emerald-500 font-bold">+</span>Closed content fully unmounts — removed from AT and DOM.</li>
      </ul>

      <h2 className="mt-10 mb-4 text-lg font-semibold text-[var(--text-primary)]">Guidelines</h2>
      <DoDont items={[
        { type: "do", text: "Use single mode for FAQ sections where only one answer should be visible." },
        { type: "do", text: "Use multiple mode for settings panels where users compare sections." },
        { type: "dont", text: "Nest accordions inside each other — it confuses keyboard users." },
        { type: "dont", text: "Put critical navigation inside accordion content — it may be hidden." },
      ]} />
    </div>
  );
}
