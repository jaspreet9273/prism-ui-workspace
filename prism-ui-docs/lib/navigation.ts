export type NavItem = {
  title: string;
  href: string;
  badge?: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
  /** When true this section is a top-level group header, not a leaf section */
  isGroup?: boolean;
  /** Indent items — used for sub-sections under a group */
  indent?: boolean;
};

export const navigation: NavSection[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction",  href: "/" },
      { title: "Installation",  href: "/docs/installation" },
      { title: "Styling Guide", href: "/docs/styling" },
    ],
  },
  {
    title: "Components",
    items: [],
    isGroup: true,
  },
  {
    title: "General",
    indent: true,
    items: [
      { title: "Avatar",    href: "/docs/avatar",    badge: "Stable" },
      { title: "Badge",     href: "/docs/badge",     badge: "Stable" },
      { title: "Separator", href: "/docs/separator", badge: "Stable" },
      { title: "Spinner",   href: "/docs/spinner",   badge: "Stable" },
    ],
  },
  {
    title: "Data Entry",
    indent: true,
    items: [
      { title: "Button",   href: "/docs/button",   badge: "Stable" },
      { title: "Checkbox", href: "/docs/checkbox", badge: "Stable" },
      { title: "Input",    href: "/docs/input",    badge: "Stable" },
      { title: "Radio",    href: "/docs/radio",    badge: "Stable" },
      { title: "Select",   href: "/docs/select",   badge: "Stable" },
      { title: "Slider",   href: "/docs/slider",   badge: "Stable" },
      { title: "Switch",   href: "/docs/switch",   badge: "Stable" },
    ],
  },
  {
    title: "Data Display",
    indent: true,
    items: [
      { title: "Accordion", href: "/docs/accordion", badge: "Stable" },
      { title: "Progress",  href: "/docs/progress",  badge: "Stable" },
      { title: "Tabs",      href: "/docs/tabs",      badge: "Stable" },
    ],
  },
  {
    title: "Feedback",
    indent: true,
    items: [
      { title: "Modal",   href: "/docs/modal",   badge: "Stable" },
      { title: "Popover", href: "/docs/popover", badge: "Stable" },
      { title: "Toast",   href: "/docs/toast",   badge: "Stable" },
      { title: "Tooltip", href: "/docs/tooltip", badge: "Stable" },
    ],
  },
  {
    title: "Hooks",
    items: [
      { title: "Hooks Overview", href: "/docs/hooks" },
    ],
  },
];
