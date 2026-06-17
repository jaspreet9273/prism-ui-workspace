import React from "react";
import type { Preview, Decorator } from "@storybook/react";

const demoStyles = `
*, *::before, *::after { box-sizing: border-box; }
:root {
  --color-bg: #ffffff; --color-surface: #f8f9fa; --color-border: #dee2e6;
  --color-text: #212529; --color-muted: #6c757d;
  --color-primary: #4f46e5; --color-primary-hover: #4338ca;
  --color-danger: #dc2626; --color-success: #16a34a;
  --radius: 6px; --radius-sm: 4px; --transition: 150ms ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 16px; line-height: 1.5; color: var(--color-text);
}

/* ── Button ── */
button[data-variant] {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 8px 16px; border: none; border-radius: var(--radius);
  cursor: pointer; font-size: 14px; font-weight: 500; font-family: inherit;
  transition: background var(--transition); text-decoration: none;
}
button[data-variant="solid"] { background: var(--color-primary); color: #fff; }
button[data-variant="solid"]:hover:not([disabled]) { background: var(--color-primary-hover); }
button[data-variant="solid"][disabled], button[data-variant="solid"][data-loading] { opacity: .55; cursor: not-allowed; }
button[data-variant="outline"] { background: transparent; color: var(--color-primary); border: 1.5px solid var(--color-primary); }
button[data-variant="outline"]:hover:not([disabled]) { background: #ede9fe; }
button[data-variant="ghost"] { background: transparent; color: var(--color-text); }
button[data-variant="ghost"]:hover { background: var(--color-surface); }
button[data-variant="destructive"] { background: var(--color-danger); color: #fff; }
button[data-variant="destructive"]:hover { background: #b91c1c; }
button[data-variant="link"] { background: transparent; color: var(--color-primary); text-decoration: underline; padding: 0; }
button[data-size="xs"] { padding: 3px 8px; font-size: 12px; }
button[data-size="sm"] { padding: 5px 12px; font-size: 13px; }
button[data-size="lg"] { padding: 12px 24px; font-size: 16px; }
button[data-size="xl"] { padding: 14px 28px; font-size: 18px; }
button:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
[data-prism="button-spinner"] {
  display: inline-block; width: 14px; height: 14px;
  border: 2px solid rgba(255,255,255,.35); border-top-color: #fff;
  border-radius: 50%; animation: spin .7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Input ── */
[data-prism="input-root"] { display: flex; flex-direction: column; gap: 4px; }
[data-prism="input-label"] { font-size: 14px; font-weight: 500; }
[data-prism="input-wrapper"] {
  display: flex; align-items: center; border: 1.5px solid var(--color-border);
  border-radius: var(--radius); background: #fff; overflow: hidden; transition: border-color var(--transition);
}
[data-prism="input-wrapper"]:focus-within { border-color: var(--color-primary); box-shadow: 0 0 0 3px #ede9fe; }
[data-invalid="true"] [data-prism="input-wrapper"] { border-color: var(--color-danger); }
[data-prism="input-field"] { flex: 1; padding: 8px 12px; border: none; outline: none; font-size: 14px; background: transparent; font-family: inherit; }
[data-prism="input-field"]::placeholder { color: var(--color-muted); }
[data-prism="input-addon-left"], [data-prism="input-addon-right"] {
  display: flex; align-items: center; padding: 0 10px; color: var(--color-muted);
  font-size: 13px; background: var(--color-surface); border-right: 1px solid var(--color-border);
}
[data-prism="input-addon-right"] { border-right: none; border-left: 1px solid var(--color-border); }
[data-prism="input-helper"] { font-size: 12px; color: var(--color-muted); margin: 0; }
[data-prism="input-error"] { font-size: 12px; color: var(--color-danger); margin: 0; }
[data-prism="input-required-indicator"] { color: var(--color-danger); }

/* ── Modal ── */
[data-prism="modal-backdrop"] {
  position: fixed; inset: 0; background: rgba(0,0,0,.5);
  display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 16px;
}
[data-prism="modal-content"] {
  background: #fff; border-radius: 10px; padding: 24px; max-width: 480px; width: 100%;
  box-shadow: 0 20px 60px rgba(0,0,0,.15); position: relative; outline: none;
}
[data-prism="modal-title"] { margin: 0 0 8px; font-size: 18px; font-weight: 600; padding-right: 28px; }
[data-prism="modal-description"] { margin: 0 0 20px; color: var(--color-muted); font-size: 14px; }
[data-prism="modal-close"] {
  position: absolute; top: 16px; right: 16px; background: none; border: none;
  cursor: pointer; font-size: 20px; color: var(--color-muted); padding: 4px;
  border-radius: var(--radius-sm); line-height: 1; transition: color var(--transition);
}
[data-prism="modal-close"]:hover { color: var(--color-text); }
[data-prism="modal-close"]:focus-visible { outline: 2px solid var(--color-primary); }

/* ── Tooltip ── */
[data-prism="tooltip-content"] {
  background: #1e293b; color: #f8fafc; padding: 6px 10px; border-radius: 4px;
  font-size: 12px; max-width: 240px; pointer-events: none;
}
[data-prism="tooltip-content"][aria-hidden="true"] { display: none; }

/* ── Select ── */
[data-prism="select-label"] { display: block; font-size: 14px; font-weight: 500; margin-bottom: 4px; }
[data-prism="select-trigger"] {
  display: inline-flex; align-items: center; justify-content: space-between; width: 100%;
  padding: 8px 12px; border: 1.5px solid var(--color-border); border-radius: var(--radius);
  background: #fff; cursor: pointer; font-size: 14px; font-family: inherit; transition: border-color var(--transition);
}
[data-prism="select-trigger"]:hover { border-color: var(--color-primary); }
[data-prism="select-trigger"]:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
[data-prism="select-trigger"][data-placeholder="true"] { color: var(--color-muted); }
[data-prism="select-trigger"][data-open="true"] { border-color: var(--color-primary); box-shadow: 0 0 0 3px #ede9fe; }
[data-prism="select-content"] {
  list-style: none; margin: 4px 0 0; padding: 4px; border: 1.5px solid var(--color-border);
  border-radius: var(--radius); background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.1);
  max-height: 240px; overflow-y: auto; outline: none;
}
[data-prism="select-item"] { padding: 8px 12px; border-radius: var(--radius-sm); font-size: 14px; cursor: pointer; transition: background var(--transition); }
[data-prism="select-item"]:hover:not([data-disabled]) { background: var(--color-surface); }
[data-prism="select-item"][data-selected="true"] { background: #ede9fe; color: var(--color-primary); font-weight: 500; }
[data-prism="select-item"][data-active="true"] { background: var(--color-surface); }
[data-prism="select-item"][data-disabled="true"] { color: var(--color-muted); cursor: not-allowed; opacity: .6; }
`;

const withDemoStyles: Decorator = (Story) => {
  if (typeof document !== "undefined") {
    const id = "prism-demo-styles";
    if (!document.getElementById(id)) {
      const style = document.createElement("style");
      style.id = id;
      style.textContent = demoStyles;
      document.head.appendChild(style);
    }
  }
  return <Story />;
};

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    a11y: {
      config: {
        rules: [{ id: "color-contrast", enabled: true }],
      },
    },
    layout: "centered",
    docs: {
      toc: true,
    },
  },
  decorators: [withDemoStyles],
};

export default preview;
