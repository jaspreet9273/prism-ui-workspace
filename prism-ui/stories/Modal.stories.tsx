import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "../src/components/Modal";
import { Button } from "../src/components/Button";
import { Input } from "../src/components/Input";

const meta = {
  title: "Primitives/Modal",
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
**PrismUI Modal** is a composable dialog system built to the ARIA \`dialog\` pattern.

### Accessibility notes
- Focus is trapped inside the dialog while it is open (WCAG 2.1.2).
- Focus returns to the triggering element on close.
- Escape key closes the modal by default (configurable).
- \`role="dialog"\` + \`aria-modal="true"\` prevents background content from being reachable.
- Title and description are automatically linked via \`aria-labelledby\` and \`aria-describedby\`.

### Do
- Always include a \`Modal.Title\` — it is the accessible name of the dialog.
- Always provide a clear close affordance (\`Modal.Close\` or a cancel button).
- Keep modal content focused — one primary action per dialog.

### Don't
- Don't nest modals.
- Don't scroll the page content behind an open modal.
- Don't remove \`Modal.Title\` for "visual design" reasons — use \`aria-label\` on \`Modal.Content\` as a last resort.
        `,
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Uncontrolled: Story = {
  render: () => (
    <Modal.Root>
      <Modal.Trigger>
        <Button>Open dialog</Button>
      </Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Content container={null}>
          <Modal.Title>Welcome back</Modal.Title>
          <Modal.Description>
            Your session was restored. Pick up where you left off.
          </Modal.Description>
          <Modal.Close />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <Modal.Close aria-label="Dismiss">
              <Button variant="ghost">Dismiss</Button>
            </Modal.Close>
            <Button variant="solid">Continue</Button>
          </div>
        </Modal.Content>
      </Modal.Backdrop>
    </Modal.Root>
  ),
};

export const Controlled: Story = {
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open controlled</Button>
        <Modal.Root open={open} onOpenChange={setOpen}>
          <Modal.Backdrop>
            <Modal.Content container={null}>
              <Modal.Title>Controlled modal</Modal.Title>
              <Modal.Description>
                This modal is controlled externally by React state.
              </Modal.Description>
              <Modal.Close />
            </Modal.Content>
          </Modal.Backdrop>
        </Modal.Root>
        <p style={{ marginTop: 12, fontSize: 13, color: "#6c757d" }}>
          State: {open ? "open" : "closed"}
        </p>
      </div>
    );
  },
};

export const WithForm: Story = {
  render: () => (
    <Modal.Root>
      <Modal.Trigger>
        <Button>Create account</Button>
      </Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Content container={null}>
          <Modal.Title>Create your account</Modal.Title>
          <Modal.Close />
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 8 }}>
            <Input label="Full name" placeholder="Jane Smith" required />
            <Input label="Email" type="email" placeholder="jane@example.com" required />
            <Input label="Password" type="password" placeholder="At least 8 characters" required />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <Modal.Close aria-label="Cancel">
                <Button variant="outline">Cancel</Button>
              </Modal.Close>
              <Button variant="solid">Create account</Button>
            </div>
          </div>
        </Modal.Content>
      </Modal.Backdrop>
    </Modal.Root>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Modal.Root>
      <Modal.Trigger>
        <Button variant="destructive">Delete account</Button>
      </Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Content container={null}>
          <Modal.Title>Delete your account?</Modal.Title>
          <Modal.Description>
            This will permanently delete your account and all associated data. This action cannot be
            undone.
          </Modal.Description>
          <Modal.Close />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 8 }}>
            <Modal.Close aria-label="Cancel">
              <Button variant="outline">Cancel</Button>
            </Modal.Close>
            <Button variant="destructive">Yes, delete my account</Button>
          </div>
        </Modal.Content>
      </Modal.Backdrop>
    </Modal.Root>
  ),
};
