# Prism UI Workspace

This repository is a monorepo workspace for developing **Prism UI**, a reusable and accessible React UI component library, along with its documentation site.

The setup allows local development of the UI library and consumption inside the docs app without publishing the package to npm.

---

## Repository Structure

```
prism-ui-workspace/
├── prism-ui/            # UI component library (local npm package)
├── prism-ui-docs/       # Documentation site (uses prism-ui locally)
├── node_modules/
├── package.json         # Root workspace configuration
└── README.md
```

---

## Packages

### prism-ui

- Headless, accessible React component primitives
- No styling opinions
- Fully composable and ARIA-compliant
- Built and consumed locally inside the workspace
- Includes Storybook, tests, and build tooling

### prism-ui-docs

- Documentation and demo site
- Built with Next.js
- Imports `prism-ui` directly from the workspace
- Used for development, testing, and showcasing components

---

## Workspace Setup

This repository uses **npm workspaces** to manage multiple packages in a single repository.

The root `package.json` defines the workspace structure and shared scripts.

---

## Getting Started

### Install dependencies

From the root of the repository, run:

```
npm install
```

This will:

- Install dependencies for both `prism-ui` and `prism-ui-docs`
- Create a shared `node_modules` directory
- Link `prism-ui` locally so it can be imported by the docs app

---

### Start development

Run both the UI library and the docs app together:

```
npm run dev
```

- `prism-ui` runs in watch or dev mode
- `prism-ui-docs` runs the Next.js development server
- Changes in `prism-ui` are reflected in the docs site

---

## Available Root Scripts

```
npm run dev
npm run build
npm run lint
npm run typecheck
npm run test
npm run storybook
npm run storybook:build
npm run clean
```

---

## Local Package Usage

The `prism-ui` package is **not published**.

Inside `prism-ui-docs`, it is imported like a normal npm package:

```ts
import { Button } from "prism-ui";
```

npm workspaces automatically resolve this import to the local `prism-ui` package.

---

## Ignored Files

```
node_modules
dist
build
.storybook-static
.env
.DS_Store
coverage
.next
```

---

## Future Plans

- Publish `prism-ui` to npm
- Add versioning and changelogs
- Set up CI/CD pipelines
- Deploy the documentation site

---

## Author

Jaspreet Singh

---

## License

MIT
