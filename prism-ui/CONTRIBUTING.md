# Contributing to PrismUI

Thank you for your interest in contributing! This guide will get you set up quickly.

## Setup

```bash
git clone https://github.com/your-org/prism-ui
cd prism-ui
npm install
```

## Development workflow

```bash
# Storybook dev server (component explorer + docs)
npm run storybook

# Run tests in watch mode
npm run test:watch

# Run tests once
npm test

# Full validation (typecheck + lint + tests)
npm run validate

# Build the library
npm run build
```

## Project structure

```
prism-ui/
├── src/
│   ├── components/      # One folder per component
│   │   └── Button/
│   │       ├── Button.tsx   # Component implementation
│   │       └── index.ts     # Public re-export
│   ├── hooks/           # Shared internal + public hooks
│   ├── utils/           # Pure helpers (DOM, IDs, types)
│   └── index.ts         # Library root export
├── tests/
│   ├── components/      # Test files (mirror src/ structure)
│   └── setup.ts         # Vitest global setup
├── stories/             # Storybook stories (one per component)
├── demo/                # Standalone demo app
├── .storybook/          # Storybook configuration
└── dist/                # Build output (git-ignored)
```

## Adding a new component

1. Create `src/components/MyComponent/MyComponent.tsx`
2. Create `src/components/MyComponent/index.ts` (barrel export)
3. Add exports to `src/index.ts`
4. Create `tests/components/MyComponent.test.tsx`
5. Create `stories/MyComponent.stories.tsx`

### Component checklist

- [ ] Zero styles — all visual state via `data-*` attributes
- [ ] Fully typed props, no `any`
- [ ] JSDoc on all exported types and the component itself
- [ ] Supports both controlled and uncontrolled usage
- [ ] Correct ARIA role, states, and properties
- [ ] Keyboard navigation following WAI-ARIA APG pattern
- [ ] Tests cover: rendering, ARIA roles, keyboard, controlled/uncontrolled
- [ ] Storybook story with autodocs tag and a11y notes

## Code standards

- **No `any`** — use `unknown` and type guards instead
- **Strict TypeScript** — the tsconfig is strict mode, no exceptions
- **Functional components** — use `forwardRef` where ref forwarding is needed
- **Named exports only** — no default component exports (tree-shaking friendly)
- **Data attributes** — expose `data-prism="component-part"` on every meaningful element

## Testing philosophy

Every test should verify *behaviour* the user or assistive technology would observe:

```ts
// ✅ Good — tests ARIA attribute the AT reads
expect(button).toHaveAttribute("aria-expanded", "true");

// ✅ Good — tests keyboard interaction
await user.keyboard("{Escape}");
expect(dropdown).not.toBeInTheDocument();

// ❌ Avoid — tests implementation detail
expect(setIsOpen).toHaveBeenCalledWith(false);
```

## Commit format

```
feat(Button): add fullWidth prop
fix(Modal): restore focus on unmount
test(Select): add ArrowUp keyboard navigation test
docs(Tooltip): add accessibility notes to Storybook
```

## Questions?

Open a GitHub Discussion or file an issue. We're friendly!
