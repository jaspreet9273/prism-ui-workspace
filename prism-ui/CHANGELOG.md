# Changelog

All notable changes to PrismUI are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
PrismUI uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] — 2025-06-01

### Added — Phase 1 Component Library

#### Components
- **Button** — Polymorphic, headless button with `variant`, `size`, `isLoading`, `leftIcon`, `rightIcon`, and `fullWidth` props. Renders as any element via `as` prop.
- **Input** — Accessible form input with automatic label/helper/error ARIA wiring. Supports `leftAddon`, `rightAddon`, `isLoading`.
- **Modal** — Composable dialog system (`Modal.Root`, `Modal.Trigger`, `Modal.Backdrop`, `Modal.Content`, `Modal.Title`, `Modal.Description`, `Modal.Close`). Focus trapping, Escape handling, portal rendering.
- **Tooltip** — Hover + focus tooltip with configurable delay. Correct `role="tooltip"` and `aria-describedby` wiring.
- **Select** — Full ARIA combobox + listbox pattern. Keyboard navigation (Arrow keys, Home, End, Enter, Space, Escape). Controlled and uncontrolled.

#### Hooks (public API)
- `useControllableState` — Bridge between controlled and uncontrolled state patterns
- `useFocusTrap` — Trap keyboard focus within a container, with focus restoration
- `useEscapeKey` — Global Escape key listener with toggle support
- `useOutsideClick` — Fire callback on clicks/touches outside a ref element
- `useId` — SSR-safe unique IDs via React 18's `useId`

#### Utilities (public API)
- `mergeRefs` — Merge multiple React refs into a single callback ref
- `getFocusableElements` — Query all keyboard-focusable descendants of a container
- `trapFocus` — Tab-cycle focus within a container element
- `Keys` — Keyboard key name constants

#### Infrastructure
- TypeScript strict mode throughout
- tsup build producing ESM + CJS + type declarations
- Vitest test suite with jsdom environment
- Storybook 8 with a11y addon and autodocs
- ESLint with `@typescript-eslint/strict-type-checked` + `jsx-a11y/strict`
- Prettier formatting

---

## [Unreleased]

### Planned — Phase 2
- Checkbox / CheckboxGroup
- Radio / RadioGroup
- Switch / Toggle
- Tabs
- Accordion
- Popover
- Command / Command Palette
- Toast / Notification
- DatePicker
