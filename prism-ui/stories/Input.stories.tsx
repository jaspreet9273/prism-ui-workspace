import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Input } from "../src/components/Input";

const meta = {
  title: "Primitives/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["outline", "filled", "flushed", "unstyled"] },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    isLoading: { control: "boolean" },
    label: { control: "text" },
    helperText: { control: "text" },
    errorText: { control: "text" },
    placeholder: { control: "text" },
  },
  parameters: {
    docs: {
      description: {
        component: `
**PrismUI Input** is a headless form input primitive that automatically wires all ARIA
relationships for you — labels, descriptions, error messages.

### Accessibility notes
- Label association is handled via \`htmlFor\` / \`id\` automatically.
- Error messages are announced via \`role="alert"\` and \`aria-live="polite"\`.
- \`aria-invalid\` is set when \`errorText\` is present.
- Helper and error text are linked via \`aria-describedby\`.

### Do
- Always provide a visible \`label\`.
- Use \`errorText\` (not just a red border) to describe what went wrong.
- Pair \`required\` with a visible indicator and a clear error message.

### Don't
- Don't use placeholder text as a substitute for a label.
- Don't hide the label with \`aria-label\` only — it won't be visible on form review.
        `,
      },
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
    helperText: "We'll never share your email.",
  },
};

export const WithError: Story = {
  args: {
    label: "Username",
    placeholder: "johndoe",
    defaultValue: "jo",
    errorText: "Username must be at least 3 characters.",
  },
};

export const Required: Story = {
  args: {
    label: "Full name",
    required: true,
    placeholder: "Jane Smith",
  },
};

export const Disabled: Story = {
  args: {
    label: "API key",
    value: "sk-1234567890abcdef",
    disabled: true,
  },
};

export const WithAddons: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 320 }}>
      <Input label="Website" leftAddon={<span>https://</span>} placeholder="example.com" />
      <Input label="Twitter handle" leftAddon={<span>@</span>} placeholder="username" />
      <Input label="Search" rightAddon={<span>⌘K</span>} placeholder="Search docs…" />
    </div>
  ),
};

export const Loading: Story = {
  args: {
    label: "Checking availability",
    isLoading: true,
    value: "johndoe",
  },
};

export const Controlled: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState("initial value");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Input label="Controlled input" value={value} onChange={(e) => setValue(e.target.value)} />
        <p style={{ fontSize: 13, color: "#6c757d" }}>
          Current value: <code>{value}</code>
        </p>
      </div>
    );
  },
};
