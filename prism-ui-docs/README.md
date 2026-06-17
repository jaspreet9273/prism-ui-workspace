# Prism UI Docs

This package contains the documentation and demo site for **Prism UI**.

It is built to showcase, test, and document the Prism UI component library during development. The docs app consumes `prism-ui` **locally from the workspace**, without requiring the package to be published to npm.

---

## Purpose

- Provide a live playground for Prism UI components
- Document component APIs and usage patterns
- Verify accessibility and real-world integration
- Serve as the future public documentation website

---

## Tech Stack

- **Next.js** – application framework
- **React 18** – UI rendering
- **TypeScript** – type safety
- **Tailwind CSS** – styling (docs-only)
- **prism-ui** – local workspace dependency

---

## Local Development

This package is part of the **prism-ui-workspace** monorepo and relies on npm workspaces.

### Install dependencies

From the workspace root:

```
npm install
```

---

### Start the docs site

From the workspace root:

```
npm run dev
```

This will:

- Start `prism-ui` in dev/watch mode
- Start the Next.js docs app
- Reflect changes from `prism-ui` immediately in the docs

---

## Using Prism UI Locally

`prism-ui` is imported like a normal npm package:

```ts
import { Button } from "prism-ui";
```

npm workspaces automatically resolve this to the local package inside the repository.

---

## Project Structure

```
prism-ui-docs/
├── app/ or pages/        Next.js routes
├── components/           Docs-specific components
├── styles/               Tailwind / global styles
├── public/               Static assets
├── package.json
└── README.md
```

---

## Notes

- This package is marked as `private`
- It is **not published** to npm
- Styling choices here do **not** affect Prism UI itself
- Prism UI remains headless and unstyled

---

## Future Plans

- Add full component API reference
- Interactive examples and playgrounds
- Accessibility notes per component
- Deploy as public documentation site

---

## License

MIT
