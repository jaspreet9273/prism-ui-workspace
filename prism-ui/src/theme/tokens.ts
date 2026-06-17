/**
 * PrismUI Design Tokens
 *
 * All visual decisions are expressed as typed token objects.
 * These map 1-to-1 to CSS custom properties when a theme is applied.
 *
 * Philosophy: tokens describe *intent* (color.primary.500), not
 * implementation (#4f46e5). Consumers swap themes by replacing the
 * mapping, not by hunting down hex values.
 */

// ─── Primitive scale ─────────────────────────────────────────────────────────

export type ColorScale = {
  50:  string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
};

export type PrimitiveTokens = {
  /** Raw color palettes — not used directly in components. */
  colors: {
    slate:  ColorScale;
    indigo: ColorScale;
    red:    ColorScale;
    green:  ColorScale;
    amber:  ColorScale;
    white:  string;
    black:  string;
  };
  /** Spacing scale in px — multiplied from a 4px base. */
  space: {
    0: string; 1: string; 2: string; 3: string; 4: string;
    5: string; 6: string; 8: string; 10: string; 12: string;
    16: string; 20: string; 24: string;
  };
  /** Border radius scale. */
  radii: {
    none: string; sm: string; md: string;
    lg: string; xl: string; full: string;
  };
  /** Font size scale. */
  fontSizes: {
    xs: string; sm: string; base: string;
    lg: string; xl: string; "2xl": string;
  };
  /** Font weight scale. */
  fontWeights: {
    normal: string; medium: string;
    semibold: string; bold: string;
  };
  /** Box shadow scale. */
  shadows: {
    sm: string; md: string; lg: string; xl: string;
  };
  /** Transition durations. */
  durations: {
    fast: string; base: string; slow: string;
  };
};

// ─── Semantic tokens ──────────────────────────────────────────────────────────

/**
 * Semantic tokens map primitive values to *purpose*.
 * Components only reference semantic tokens — never primitives.
 * This is what makes themes swappable.
 */
export type SemanticTokens = {
  /** Brand / primary action colour. */
  color: {
    /** Primary brand palette. */
    primary:    { default: string; hover: string; active: string; subtle: string; fg: string };
    /** Danger / destructive actions. */
    danger:     { default: string; hover: string; subtle: string; fg: string };
    /** Success states. */
    success:    { default: string; subtle: string; fg: string };
    /** Warning states. */
    warning:    { default: string; subtle: string; fg: string };
    /** Neutral text hierarchy. */
    text:       { primary: string; secondary: string; muted: string; disabled: string; inverse: string };
    /** Surface / background hierarchy. */
    bg:         { canvas: string; subtle: string; muted: string; inverse: string };
    /** Interactive surface (cards, panels). */
    surface:    { default: string; raised: string; overlay: string };
    /** Border hierarchy. */
    border:     { default: string; subtle: string; focus: string; error: string };
  };
  /** Component-specific radius mappings. */
  radius: {
    button: string;
    input:  string;
    modal:  string;
    tooltip: string;
    badge:  string;
  };
  /** Component-specific shadow mappings. */
  shadow: {
    button: string;
    modal:  string;
    dropdown: string;
    tooltip: string;
  };
  /** Focus ring styles. */
  focus: {
    ring: string;
    ringOffset: string;
    ringColor: string;
  };
};

// ─── Full theme shape ─────────────────────────────────────────────────────────

export type PrismTheme = {
  /** Machine-readable theme identifier. */
  name: string;
  /** Human-readable display name. */
  displayName: string;
  /** Semantic tokens for light mode. */
  light: SemanticTokens;
  /** Semantic tokens for dark mode. */
  dark: SemanticTokens;
  /** Primitive tokens (shared across modes). */
  primitives: PrimitiveTokens;
};
