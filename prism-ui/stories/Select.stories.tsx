import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Select } from "../src/components/Select";

const meta = {
  title: "Primitives/Select",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**PrismUI Select** implements the ARIA \`combobox\` + \`listbox\` pattern for
accessible custom dropdowns.

### Accessibility notes
- Trigger has \`role="combobox"\` and \`aria-haspopup="listbox"\`.
- \`aria-expanded\` reflects open state.
- Items have \`role="option"\`, \`aria-selected\`, and \`aria-disabled\`.
- Full keyboard navigation: Arrow keys, Home/End, Enter/Space, Escape.
- Label is linked to trigger via \`aria-labelledby\`.

### Keyboard interactions
| Key | Action |
|-----|--------|
| Click / Enter / Space / ↓ | Open dropdown |
| ↑ | Open dropdown, focus last option |
| ↓ | Next enabled option |
| ↑ | Previous enabled option |
| Home | First enabled option |
| End | Last enabled option |
| Enter / Space | Select focused option |
| Escape | Close without selecting |

### Do
- Always include a \`Select.Label\` for screen readers.
- Use \`disabled\` on unavailable options (don't hide them).
- Provide a descriptive \`placeholder\` that's not a real option.

### Don't
- Don't use Select for binary choices — use a checkbox or toggle.
- Don't exceed ~10 options without adding filtering/search.
        `,
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <Select.Root>
        <Select.Label>Country</Select.Label>
        <Select.Trigger placeholder="Select a country" />
        <Select.Content>
          <Select.Item value="us">United States</Select.Item>
          <Select.Item value="ca">Canada</Select.Item>
          <Select.Item value="gb">United Kingdom</Select.Item>
          <Select.Item value="au">Australia</Select.Item>
          <Select.Item value="de">Germany</Select.Item>
        </Select.Content>
      </Select.Root>
    </div>
  ),
};

export const WithDisabledOptions: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <Select.Root defaultValue="bronze">
        <Select.Label>Subscription plan</Select.Label>
        <Select.Trigger placeholder="Choose plan" />
        <Select.Content>
          <Select.Item value="free">Free</Select.Item>
          <Select.Item value="bronze">Bronze</Select.Item>
          <Select.Item value="silver" disabled>
            Silver (coming soon)
          </Select.Item>
          <Select.Item value="gold" disabled>
            Gold (coming soon)
          </Select.Item>
        </Select.Content>
      </Select.Root>
    </div>
  ),
};

export const Controlled: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [lang, setLang] = useState("en");
    return (
      <div style={{ width: 280, display: "flex", flexDirection: "column", gap: 12 }}>
        <Select.Root value={lang} onChange={setLang}>
          <Select.Label>Language</Select.Label>
          <Select.Trigger />
          <Select.Content>
            <Select.Item value="en">English</Select.Item>
            <Select.Item value="fr">Français</Select.Item>
            <Select.Item value="de">Deutsch</Select.Item>
            <Select.Item value="ja">日本語</Select.Item>
            <Select.Item value="ar">العربية</Select.Item>
          </Select.Content>
        </Select.Root>
        <p style={{ fontSize: 13, color: "#6c757d" }}>
          Selected: <code>{lang}</code>
        </p>
      </div>
    );
  },
};

export const ManyOptions: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <Select.Root>
        <Select.Label>Timezone</Select.Label>
        <Select.Trigger placeholder="Select timezone" />
        <Select.Content>
          {[
            "UTC-12:00",
            "UTC-11:00",
            "UTC-10:00",
            "UTC-09:00",
            "UTC-08:00",
            "UTC-07:00",
            "UTC-06:00",
            "UTC-05:00",
            "UTC-04:00",
            "UTC-03:00",
            "UTC-02:00",
            "UTC-01:00",
            "UTC+00:00",
            "UTC+01:00",
            "UTC+02:00",
            "UTC+03:00",
            "UTC+04:00",
            "UTC+05:00",
            "UTC+05:30",
            "UTC+06:00",
            "UTC+07:00",
            "UTC+08:00",
            "UTC+09:00",
            "UTC+10:00",
            "UTC+12:00",
          ].map((tz) => (
            <Select.Item key={tz} value={tz}>
              {tz}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </div>
  ),
};
