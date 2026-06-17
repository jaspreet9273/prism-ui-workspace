import type { PrimitiveTokens, SemanticTokens } from "./tokens";

// ─── Primitive palette ────────────────────────────────────────────────────────

export const defaultPrimitives: PrimitiveTokens = {
  colors: {
    slate: {
      50:  "#f8fafc", 100: "#f1f5f9", 200: "#e2e8f0", 300: "#cbd5e1",
      400: "#94a3b8", 500: "#64748b", 600: "#475569", 700: "#334155",
      800: "#1e293b", 900: "#0f172a", 950: "#020617",
    },
    indigo: {
      50:  "#eef2ff", 100: "#e0e7ff", 200: "#c7d2fe", 300: "#a5b4fc",
      400: "#818cf8", 500: "#6366f1", 600: "#4f46e5", 700: "#4338ca",
      800: "#3730a3", 900: "#312e81", 950: "#1e1b4b",
    },
    red: {
      50:  "#fef2f2", 100: "#fee2e2", 200: "#fecaca", 300: "#fca5a5",
      400: "#f87171", 500: "#ef4444", 600: "#dc2626", 700: "#b91c1c",
      800: "#991b1b", 900: "#7f1d1d", 950: "#450a0a",
    },
    green: {
      50:  "#f0fdf4", 100: "#dcfce7", 200: "#bbf7d0", 300: "#86efac",
      400: "#4ade80", 500: "#22c55e", 600: "#16a34a", 700: "#15803d",
      800: "#166534", 900: "#14532d", 950: "#052e16",
    },
    amber: {
      50:  "#fffbeb", 100: "#fef3c7", 200: "#fde68a", 300: "#fcd34d",
      400: "#fbbf24", 500: "#f59e0b", 600: "#d97706", 700: "#b45309",
      800: "#92400e", 900: "#78350f", 950: "#451a03",
    },
    white: "#ffffff",
    black: "#000000",
  },
  space: {
    0: "0px", 1: "4px", 2: "8px", 3: "12px", 4: "16px",
    5: "20px", 6: "24px", 8: "32px", 10: "40px", 12: "48px",
    16: "64px", 20: "80px", 24: "96px",
  },
  radii: {
    none: "0px", sm: "4px", md: "6px",
    lg: "8px", xl: "12px", full: "9999px",
  },
  fontSizes: {
    xs: "11px", sm: "13px", base: "14px",
    lg: "16px", xl: "18px", "2xl": "22px",
  },
  fontWeights: {
    normal: "400", medium: "500", semibold: "600", bold: "700",
  },
  shadows: {
    sm: "0 1px 2px rgba(0,0,0,0.05)",
    md: "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
    lg: "0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)",
    xl: "0 20px 40px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.08)",
  },
  durations: {
    fast: "100ms", base: "150ms", slow: "250ms",
  },
};

// ─── Light semantic tokens ────────────────────────────────────────────────────

export const defaultLightTokens: SemanticTokens = {
  color: {
    primary: {
      default: "#4f46e5",
      hover:   "#4338ca",
      active:  "#3730a3",
      subtle:  "#eef2ff",
      fg:      "#ffffff",
    },
    danger: {
      default: "#dc2626",
      hover:   "#b91c1c",
      subtle:  "#fef2f2",
      fg:      "#ffffff",
    },
    success: {
      default: "#16a34a",
      subtle:  "#f0fdf4",
      fg:      "#ffffff",
    },
    warning: {
      default: "#d97706",
      subtle:  "#fffbeb",
      fg:      "#ffffff",
    },
    text: {
      primary:   "#0f172a",
      secondary: "#475569",
      muted:     "#94a3b8",
      disabled:  "#cbd5e1",
      inverse:   "#ffffff",
    },
    bg: {
      canvas:  "#ffffff",
      subtle:  "#f8fafc",
      muted:   "#f1f5f9",
      inverse: "#0f172a",
    },
    surface: {
      default: "#ffffff",
      raised:  "#ffffff",
      overlay: "rgba(0,0,0,0.55)",
    },
    border: {
      default: "#e2e8f0",
      subtle:  "#f1f5f9",
      focus:   "#4f46e5",
      error:   "#dc2626",
    },
  },
  radius: {
    button:  "8px",
    input:   "8px",
    modal:   "14px",
    tooltip: "6px",
    badge:   "9999px",
  },
  shadow: {
    button:   "0 1px 2px rgba(79,70,229,0.2)",
    modal:    "0 25px 60px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.05)",
    dropdown: "0 8px 24px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.05)",
    tooltip:  "0 4px 12px rgba(0,0,0,0.15)",
  },
  focus: {
    ring:       "2px",
    ringOffset: "2px",
    ringColor:  "#4f46e5",
  },
};

// ─── Dark semantic tokens ─────────────────────────────────────────────────────

export const defaultDarkTokens: SemanticTokens = {
  color: {
    primary: {
      default: "#6366f1",
      hover:   "#4f46e5",
      active:  "#4338ca",
      subtle:  "#1e1b4b",
      fg:      "#ffffff",
    },
    danger: {
      default: "#ef4444",
      hover:   "#dc2626",
      subtle:  "#450a0a",
      fg:      "#ffffff",
    },
    success: {
      default: "#22c55e",
      subtle:  "#052e16",
      fg:      "#ffffff",
    },
    warning: {
      default: "#f59e0b",
      subtle:  "#451a03",
      fg:      "#ffffff",
    },
    text: {
      primary:   "#f0f6ff",
      secondary: "#94a3b8",
      muted:     "#475569",
      disabled:  "#334155",
      inverse:   "#0f172a",
    },
    bg: {
      canvas:  "#0a0a0f",
      subtle:  "#0f1117",
      muted:   "#161b27",
      inverse: "#f0f6ff",
    },
    surface: {
      default: "#111827",
      raised:  "#1e2535",
      overlay: "rgba(0,0,0,0.75)",
    },
    border: {
      default: "#1e2a3a",
      subtle:  "#151f2e",
      focus:   "#6366f1",
      error:   "#ef4444",
    },
  },
  radius: {
    button:  "8px",
    input:   "8px",
    modal:   "14px",
    tooltip: "6px",
    badge:   "9999px",
  },
  shadow: {
    button:   "0 1px 2px rgba(0,0,0,0.4)",
    modal:    "0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)",
    dropdown: "0 8px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)",
    tooltip:  "0 4px 12px rgba(0,0,0,0.4)",
  },
  focus: {
    ring:       "2px",
    ringOffset: "2px",
    ringColor:  "#6366f1",
  },
};
