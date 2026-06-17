export type NavItem = {
  title: string;
  href: string;
  badge?: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const navigation: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Styling Guide", href: "/docs/styling" },
    ],
  },
  {
    title: "Theming",
    items: [
      { title: "Overview", href: "/docs/theming", badge: "New" },
      { title: "PrismProvider", href: "/docs/theming/provider" },
      { title: "createTheme", href: "/docs/theming/create-theme" },
      { title: "Built-in Themes", href: "/docs/theming/built-in-themes" },
      { title: "CSS Variables", href: "/docs/theming/css-variables" },
    ],
  },
  {
    title: "Components",
    items: [
      { title: "Button", href: "/docs/button", badge: "Stable" },
      { title: "Input", href: "/docs/input", badge: "Stable" },
      { title: "Modal", href: "/docs/modal", badge: "Stable" },
      { title: "Tooltip", href: "/docs/tooltip", badge: "Stable" },
      { title: "Select", href: "/docs/select", badge: "Stable" },
      { title: "Checkbox", href: "/docs/checkbox", badge: "Stable" },
      { title: "Radio", href: "/docs/radio", badge: "Stable" },
      { title: "Switch", href: "/docs/switch", badge: "Stable" },
      { title: "Tabs", href: "/docs/tabs", badge: "Stable" },
      { title: "Accordion", href: "/docs/accordion", badge: "Stable" },
      { title: "Popover", href: "/docs/popover", badge: "Stable" },
      { title: "Toast", href: "/docs/toast", badge: "Stable" },
    ],
  },
  {
    title: "Hooks",
    items: [{ title: "Hooks Overview", href: "/docs/hooks" }],
  },
];
