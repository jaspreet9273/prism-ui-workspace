import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "../src/components/Tooltip";
import { Button } from "../src/components/Button";

const meta = {
  title: "Primitives/Tooltip",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**PrismUI Tooltip** surfaces supplementary hints on hover and keyboard focus.

### Accessibility notes
- \`role="tooltip"\` — the correct semantic role for non-interactive hints.
- The tooltip is linked to its trigger via \`aria-describedby\` (set dynamically when visible).
- Tooltips are visible on both pointer hover **and** keyboard focus — required for WCAG 1.4.13.
- Tooltips are not focusable — they carry supplementary information only.
- For interactive popover content, use a different pattern (e.g. PrismUI Popover, when available).

### Do
- Use tooltips for clarifying icon buttons or abbreviated labels.
- Keep tooltip text short (under 80 characters).
- Use \`delayMs\` to avoid tooltip flicker on rapid mouse movement.

### Don't
- Don't put focusable elements (links, buttons) inside a Tooltip — use a popover instead.
- Don't use tooltips to convey error messages — use \`Input.errorText\` or inline messages.
- Don't rely on tooltips for essential information — they are supplementary only.
        `,
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tooltip.Root>
      <Tooltip.Trigger>
        <Button>Hover or focus me</Button>
      </Tooltip.Trigger>
      <Tooltip.Content container={null} placement="top">
        This button saves your progress
      </Tooltip.Content>
    </Tooltip.Root>
  ),
};

export const AllPlacements: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32, padding: 32 }}>
      {(["top", "bottom", "left", "right"] as const).map((placement) => (
        <Tooltip.Root key={placement} delayMs={0}>
          <Tooltip.Trigger>
            <Button variant="outline">Placement: {placement}</Button>
          </Tooltip.Trigger>
          <Tooltip.Content container={null} placement={placement}>
            Tooltip on {placement}
          </Tooltip.Content>
        </Tooltip.Root>
      ))}
    </div>
  ),
};

export const OnIconButton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      {[
        { icon: "📋", label: "Copy to clipboard" },
        { icon: "🗑️", label: "Delete item" },
        { icon: "✏️", label: "Edit item" },
      ].map(({ icon, label }) => (
        <Tooltip.Root key={label} delayMs={300}>
          <Tooltip.Trigger>
            <button
              aria-label={label}
              style={{
                width: 36,
                height: 36,
                border: "1px solid #dee2e6",
                borderRadius: 6,
                background: "white",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
              }}
            >
              {icon}
            </button>
          </Tooltip.Trigger>
          <Tooltip.Content container={null} placement="top">
            {label}
          </Tooltip.Content>
        </Tooltip.Root>
      ))}
    </div>
  ),
};

export const SlowDelay: Story = {
  render: () => (
    <Tooltip.Root delayMs={800}>
      <Tooltip.Trigger>
        <Button variant="ghost">Hover (800ms delay)</Button>
      </Tooltip.Trigger>
      <Tooltip.Content container={null}>Appears after 800ms</Tooltip.Content>
    </Tooltip.Root>
  ),
};
