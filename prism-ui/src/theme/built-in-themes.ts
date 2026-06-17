import type { PrismTheme } from "./tokens";
import { defaultPrimitives, defaultLightTokens, defaultDarkTokens } from "./defaults";

/**
 * Default theme — indigo brand, neutral surfaces.
 * This is what PrismUI ships with out of the box.
 */
export const defaultTheme: PrismTheme = {
  name: "default",
  displayName: "Default",
  primitives: defaultPrimitives,
  light: defaultLightTokens,
  dark: defaultDarkTokens,
};

/**
 * Ocean theme — teal/cyan brand palette.
 */
export const oceanTheme: PrismTheme = {
  name: "ocean",
  displayName: "Ocean",
  primitives: defaultPrimitives,
  light: {
    ...defaultLightTokens,
    color: {
      ...defaultLightTokens.color,
      primary: {
        default: "#0891b2",
        hover:   "#0e7490",
        active:  "#155e75",
        subtle:  "#ecfeff",
        fg:      "#ffffff",
      },
      border: {
        ...defaultLightTokens.color.border,
        focus: "#0891b2",
      },
    },
    focus: {
      ring:       "2px",
      ringOffset: "2px",
      ringColor:  "#0891b2",
    },
  },
  dark: {
    ...defaultDarkTokens,
    color: {
      ...defaultDarkTokens.color,
      primary: {
        default: "#22d3ee",
        hover:   "#06b6d4",
        active:  "#0891b2",
        subtle:  "#164e63",
        fg:      "#0a0a0f",
      },
      border: {
        ...defaultDarkTokens.color.border,
        focus: "#22d3ee",
      },
    },
    focus: {
      ring:       "2px",
      ringOffset: "2px",
      ringColor:  "#22d3ee",
    },
  },
};

/**
 * Rose theme — warm pink/rose brand palette.
 */
export const roseTheme: PrismTheme = {
  name: "rose",
  displayName: "Rose",
  primitives: defaultPrimitives,
  light: {
    ...defaultLightTokens,
    color: {
      ...defaultLightTokens.color,
      primary: {
        default: "#e11d48",
        hover:   "#be123c",
        active:  "#9f1239",
        subtle:  "#fff1f2",
        fg:      "#ffffff",
      },
      border: {
        ...defaultLightTokens.color.border,
        focus: "#e11d48",
      },
    },
    focus: {
      ring:       "2px",
      ringOffset: "2px",
      ringColor:  "#e11d48",
    },
  },
  dark: {
    ...defaultDarkTokens,
    color: {
      ...defaultDarkTokens.color,
      primary: {
        default: "#fb7185",
        hover:   "#f43f5e",
        active:  "#e11d48",
        subtle:  "#4c0519",
        fg:      "#ffffff",
      },
      border: {
        ...defaultDarkTokens.color.border,
        focus: "#fb7185",
      },
    },
    focus: {
      ring:       "2px",
      ringOffset: "2px",
      ringColor:  "#fb7185",
    },
  },
};

/**
 * Emerald theme — green brand palette.
 */
export const emeraldTheme: PrismTheme = {
  name: "emerald",
  displayName: "Emerald",
  primitives: defaultPrimitives,
  light: {
    ...defaultLightTokens,
    color: {
      ...defaultLightTokens.color,
      primary: {
        default: "#059669",
        hover:   "#047857",
        active:  "#065f46",
        subtle:  "#ecfdf5",
        fg:      "#ffffff",
      },
      border: {
        ...defaultLightTokens.color.border,
        focus: "#059669",
      },
    },
    focus: {
      ring:       "2px",
      ringOffset: "2px",
      ringColor:  "#059669",
    },
  },
  dark: {
    ...defaultDarkTokens,
    color: {
      ...defaultDarkTokens.color,
      primary: {
        default: "#34d399",
        hover:   "#10b981",
        active:  "#059669",
        subtle:  "#022c22",
        fg:      "#0a0a0f",
      },
      border: {
        ...defaultDarkTokens.color.border,
        focus: "#34d399",
      },
    },
    focus: {
      ring:       "2px",
      ringOffset: "2px",
      ringColor:  "#34d399",
    },
  },
};

/** All built-in themes, keyed by name for easy lookup. */
export const builtInThemes: Record<string, PrismTheme> = {
  default: defaultTheme,
  ocean:   oceanTheme,
  rose:    roseTheme,
  emerald: emeraldTheme,
};
