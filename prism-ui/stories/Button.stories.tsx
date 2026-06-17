import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../src/components/Button";

const meta = {
  title: "Primitives/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "outline", "ghost", "link", "destructive"],
      description: "Visual treatment of the button.",
      table: { defaultValue: { summary: "solid" } },
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Controls padding and font-size via `data-size`.",
      table: { defaultValue: { summary: "md" } },
    },
    isLoading: {
      control: "boolean",
      description: "Disables the button and announces a loading state.",
    },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component: `
**PrismUI Button** is a headless, polymorphic button primitive.

It ships with **zero styles** — all visual treatment is driven by \`data-variant\`, \`data-size\`,
and \`data-loading\` attributes that you target in your own CSS or Tailwind classes.

### Accessibility notes
- Native \`<button>\` role — no \`role="button"\` needed.
- \`aria-busy="true"\` and \`aria-label\` are set automatically when \`isLoading\` is true.
- Disabled state uses native \`disabled\` attribute, keeping the button visible to assistive technology.

### Do
- Use \`variant="destructive"\` for irreversible actions.
- Always provide a meaningful text label (even when using icon-only buttons — add \`aria-label\`).
- Pair loading state with an informative \`loadingLabel\`.

### Don't
- Don't use \`<Button as="div">\` unless you also manage keyboard events yourself.
- Don't rely on colour alone to communicate the button's purpose.
        `,
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  args: { children: "Save changes", variant: "solid", size: "md" },
};

export const Outline: Story = {
  args: { children: "Cancel", variant: "outline", size: "md" },
};

export const Ghost: Story = {
  args: { children: "Options", variant: "ghost", size: "md" },
};

export const Destructive: Story = {
  args: { children: "Delete account", variant: "destructive", size: "md" },
};

export const Loading: Story = {
  args: {
    children: "Publish",
    variant: "solid",
    isLoading: true,
    loadingLabel: "Publishing…",
  },
};

export const Disabled: Story = {
  args: { children: "Unavailable", variant: "solid", disabled: true },
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button leftIcon={<span>⬅</span>}>Back</Button>
      <Button rightIcon={<span>➡</span>}>Next</Button>
      <Button leftIcon={<span>💾</span>} rightIcon={<span>✓</span>}>
        Save
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Button key={size} size={size}>
          Size {size}
        </Button>
      ))}
    </div>
  ),
};

export const AsAnchor: Story = {
  render: () => (
    <Button as="a" href="https://example.com" target="_blank" variant="outline">
      Visit example.com
    </Button>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {(["solid", "outline", "ghost", "destructive"] as const).map((variant) => (
        <Button key={variant} variant={variant}>
          {variant.charAt(0).toUpperCase() + variant.slice(1)}
        </Button>
      ))}
    </div>
  ),
};
