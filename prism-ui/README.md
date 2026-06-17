# PrismUI

> Headless, accessible React component primitives. No styling opinions, infinite composability.

[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18%2B-61dafb.svg)](https://react.dev/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

---

## Philosophy

Most UI libraries solve the wrong problem. They give you styled components — which look great in demos but become a maintenance burden the moment your design diverges from their opinions.

**PrismUI solves a different problem:** it gives you the *logic and accessibility* of UI components, fully decoupled from how they look.

Every component ships with:
- Zero CSS — no stylesheet to import, no class names, no CSS-in-JS
- Full ARIA compliance — roles, states, relationships wired automatically
- Keyboard navigation — every interaction modelled on WAI-ARIA Authoring Practices
- Controlled **and** uncontrolled modes — works with or without your state management
- Composable sub-components — mix, match, and extend without fighting the API
- TypeScript strict — fully typed, no `any`, no escape hatches

Styling is applied via `data-*` attributes on every rendered element. Target them with plain CSS, Tailwind, CSS Modules, styled-components — whatever you already use.

```css
/* Your CSS — PrismUI doesn't touch this */
button[data-variant="solid"] {
  background: #4f46e5;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
}
button[data-variant="solid"]:hover {
  background: #4338ca;
}
```

---

## Installation

```bash
npm install prism-ui
# or
pnpm add prism-ui
# or
yarn add prism-ui
```

**Peer dependencies** (install separately):

```bash
npm install react react-dom
```

---

## Quick Start

```tsx
import { Button, Input, Modal, Tooltip, Select } from "prism-ui";

function App() {
  return (
    <Modal.Root>
      <Modal.Trigger>
        <Button variant="solid">Open settings</Button>
      </Modal.Trigger>
      <Modal.Backdrop>
        <Modal.Content>
          <Modal.Title>Settings</Modal.Title>
          <Modal.Close />
          <Input label="Display name" placeholder="Jane Smith" />
          <Button variant="solid">Save</Button>
        </Modal.Content>
      </Modal.Backdrop>
    </Modal.Root>
  );
}
```

---

## Components

### Button

Polymorphic button primitive with loading, icon, and size support.

```tsx
import { Button } from "prism-ui";

// Basic
<Button variant="solid" size="md" onClick={handleSave}>
  Save changes
</Button>

// Loading
<Button isLoading loadingLabel="Saving…">Save</Button>

// With icons
<Button leftIcon={<SaveIcon />}>Save</Button>

// Polymorphic — renders as <a>
<Button as="a" href="/docs">Documentation</Button>
```

**Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `solid \| outline \| ghost \| link \| destructive` | `solid` | Visual intent |
| `size` | `xs \| sm \| md \| lg \| xl` | `md` | Size token |
| `isLoading` | `boolean` | `false` | Loading state; disables button |
| `loadingLabel` | `string` | `"Loading…"` | Screen-reader label while loading |
| `leftIcon` | `ReactNode` | — | Icon before label |
| `rightIcon` | `ReactNode` | — | Icon after label |
| `fullWidth` | `boolean` | `false` | Fill container width |
| `as` | `ElementType` | `button` | Render as a different element |

**Data attributes** (for CSS targeting):
`data-variant`, `data-size`, `data-loading`, `data-full-width`

---

### Input

Form input with automatic label, helper, and error wiring.

```tsx
import { Input } from "prism-ui";

<Input
  label="Email address"
  type="email"
  placeholder="you@example.com"
  helperText="We'll never share your email."
  required
/>

// With error
<Input
  label="Username"
  errorText="Username is already taken."
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>

// With addons
<Input label="Website" leftAddon="https://" placeholder="example.com" />
```

**Props** (extends native `<input>`)

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Visible label text |
| `helperText` | `string` | Hint below the input |
| `errorText` | `string` | Error message; sets `aria-invalid` |
| `leftAddon` | `ReactNode` | Element inside input start |
| `rightAddon` | `ReactNode` | Element inside input end |
| `isLoading` | `boolean` | Loading spinner inside input |
| `size` | `sm \| md \| lg` | Size token |
| `variant` | `outline \| filled \| flushed \| unstyled` | Visual variant |

---

### Modal

Composable dialog with focus trapping, Escape handling, and proper ARIA.

```tsx
import { Modal } from "prism-ui";

// Uncontrolled
<Modal.Root>
  <Modal.Trigger><button>Open</button></Modal.Trigger>
  <Modal.Backdrop>
    <Modal.Content>
      <Modal.Title>Confirm deletion</Modal.Title>
      <Modal.Description>This cannot be undone.</Modal.Description>
      <Modal.Close />
    </Modal.Content>
  </Modal.Backdrop>
</Modal.Root>

// Controlled
<Modal.Root open={isOpen} onOpenChange={setIsOpen}>
  <Modal.Backdrop>
    <Modal.Content>
      <Modal.Title>Controlled</Modal.Title>
      <Modal.Close />
    </Modal.Content>
  </Modal.Backdrop>
</Modal.Root>
```

**Modal.Root props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Controlled open state |
| `defaultOpen` | `boolean` | `false` | Uncontrolled default |
| `onOpenChange` | `(open: boolean) => void` | — | Change handler |
| `closeOnEscape` | `boolean` | `true` | Escape key closes |
| `closeOnBackdropClick` | `boolean` | `true` | Backdrop click closes |

**Sub-components:** `Modal.Root`, `Modal.Trigger`, `Modal.Backdrop`, `Modal.Content`, `Modal.Title`, `Modal.Description`, `Modal.Close`

---

### Tooltip

Hover + focus tooltip with configurable delay.

```tsx
import { Tooltip } from "prism-ui";

<Tooltip.Root delayMs={300}>
  <Tooltip.Trigger>
    <button aria-label="Copy">📋</button>
  </Tooltip.Trigger>
  <Tooltip.Content placement="top">
    Copy to clipboard
  </Tooltip.Content>
</Tooltip.Root>
```

**Tooltip.Root props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `delayMs` | `number` | `400` | Show delay in milliseconds |

**Tooltip.Content props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placement` | `top \| bottom \| left \| right` | `top` | Preferred placement |
| `container` | `HTMLElement \| null` | `document.body` | Portal target |

---

### Select

Accessible dropdown with full keyboard navigation.

```tsx
import { Select } from "prism-ui";

<Select.Root value={country} onChange={setCountry}>
  <Select.Label>Country</Select.Label>
  <Select.Trigger placeholder="Select a country" />
  <Select.Content>
    <Select.Item value="us">United States</Select.Item>
    <Select.Item value="ca">Canada</Select.Item>
    <Select.Item value="de" disabled>Germany (unavailable)</Select.Item>
  </Select.Content>
</Select.Root>
```

**Keyboard interactions**

| Key | Action |
|-----|--------|
| Click / Enter / Space / ↓ | Open dropdown |
| ↑ | Open, focus last option |
| ↓ / ↑ | Navigate options |
| Home / End | First / last option |
| Enter / Space | Select focused option |
| Escape | Close without selecting |

---

## Public Hooks

PrismUI exports all internal hooks for building your own components:

```tsx
import {
  useControllableState,  // Controlled/uncontrolled state bridge
  useFocusTrap,          // Trap keyboard focus in a container
  useEscapeKey,          // Listen for Escape key globally
  useOutsideClick,       // Detect clicks outside a ref
  useId,                 // SSR-safe unique IDs
} from "prism-ui";
```

---

## Utilities

```tsx
import {
  mergeRefs,             // Merge multiple React refs into one
  getFocusableElements,  // Get all focusable children of a container
  trapFocus,             // Tab-trap implementation
  Keys,                  // Keyboard key name constants
} from "prism-ui";
```

---

## Development

```bash
# Install dependencies
npm install

# Start Storybook dev server
npm run storybook

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Type-check
npm run typecheck

# Build the library
npm run build
```

---

## Building & Publishing

### Build

```bash
npm run build
```

Output in `dist/`:
- `dist/index.js` — ESM bundle
- `dist/index.cjs` — CommonJS bundle
- `dist/index.d.ts` — TypeScript declarations

### Publish to npm

```bash
# Bump version
npm version patch   # or minor / major

# Publish
npm publish --access public
```

### Deploy Storybook

```bash
npm run build-storybook
```

The static site is output to `storybook-static/`. Deploy it to:
- **Vercel**: `vercel --prod storybook-static`
- **Netlify**: drag-and-drop the folder in the Netlify UI
- **GitHub Pages**: push `storybook-static` to the `gh-pages` branch

---

## Design Decisions

### Why `data-*` attributes instead of class names?

Class names create coupling between the library and the consumer's styling system. `data-*` attributes are:
- Stable across CSS resets and Tailwind purging
- Selectable from any CSS methodology
- Self-documenting — `data-variant="destructive"` is clearer than a class name
- Easy to use in Tailwind with arbitrary variants: `[data-variant=solid]:bg-indigo-600`

### Why composable sub-components?

`<Modal.Content>` instead of `<Modal content={<p>...</p>}>` gives consumers:
- Full control over DOM structure
- Ability to slot in custom markup without prop gymnastics
- Clean ref forwarding to exactly the element they need
- Simpler types — no union hell trying to type `content` as `string | ReactNode | ComponentType`

### Why export hooks?

The hooks that power PrismUI are genuinely useful on their own. `useFocusTrap`, `useControllableState`, and `useOutsideClick` solve problems that appear in every application. Exporting them means consumers can build custom components that feel native to PrismUI.

---

## Accessibility Commitment

Every component in PrismUI is built against the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/). We test with:
- NVDA + Firefox (Windows)
- VoiceOver + Safari (macOS / iOS)
- axe-core via Storybook a11y addon
- Manual keyboard-only navigation

---

## License

MIT © PrismUI Contributors
