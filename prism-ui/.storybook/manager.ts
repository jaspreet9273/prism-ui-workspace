import { addons } from "@storybook/manager-api";
import { themes } from "@storybook/theming";

addons.setConfig({
  theme: {
    ...themes.light,
    brandTitle: "PrismUI",
    brandUrl: "https://prism-ui.dev",
    brandTarget: "_blank",
    colorPrimary: "#4f46e5",
    colorSecondary: "#4f46e5",
    appBg: "#f8f9fa",
    appBorderColor: "#dee2e6",
    appBorderRadius: 6,
    fontBase: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontCode: '"Fira Code", "JetBrains Mono", monospace',
  },
  sidebar: {
    showRoots: true,
  },
});
