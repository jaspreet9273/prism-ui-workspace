import type { SemanticTokens } from "./tokens";

/**
 * Maps semantic token paths to CSS custom property names.
 *
 * Convention: --prism-{category}-{subcategory}-{variant}
 * All PrismUI CSS vars are namespaced under --prism- to avoid
 * collisions with consumer styles.
 */
export const CSS_VAR_MAP: Record<string, string> = {
  // Primary
  "color.primary.default": "--prism-color-primary",
  "color.primary.hover":   "--prism-color-primary-hover",
  "color.primary.active":  "--prism-color-primary-active",
  "color.primary.subtle":  "--prism-color-primary-subtle",
  "color.primary.fg":      "--prism-color-primary-fg",

  // Danger
  "color.danger.default":  "--prism-color-danger",
  "color.danger.hover":    "--prism-color-danger-hover",
  "color.danger.subtle":   "--prism-color-danger-subtle",
  "color.danger.fg":       "--prism-color-danger-fg",

  // Success
  "color.success.default": "--prism-color-success",
  "color.success.subtle":  "--prism-color-success-subtle",
  "color.success.fg":      "--prism-color-success-fg",

  // Warning
  "color.warning.default": "--prism-color-warning",
  "color.warning.subtle":  "--prism-color-warning-subtle",
  "color.warning.fg":      "--prism-color-warning-fg",

  // Text
  "color.text.primary":    "--prism-text-primary",
  "color.text.secondary":  "--prism-text-secondary",
  "color.text.muted":      "--prism-text-muted",
  "color.text.disabled":   "--prism-text-disabled",
  "color.text.inverse":    "--prism-text-inverse",

  // Background
  "color.bg.canvas":       "--prism-bg-canvas",
  "color.bg.subtle":       "--prism-bg-subtle",
  "color.bg.muted":        "--prism-bg-muted",
  "color.bg.inverse":      "--prism-bg-inverse",

  // Surface
  "color.surface.default": "--prism-surface",
  "color.surface.raised":  "--prism-surface-raised",
  "color.surface.overlay": "--prism-surface-overlay",

  // Border
  "color.border.default":  "--prism-border",
  "color.border.subtle":   "--prism-border-subtle",
  "color.border.focus":    "--prism-border-focus",
  "color.border.error":    "--prism-border-error",

  // Radius
  "radius.button":         "--prism-radius-button",
  "radius.input":          "--prism-radius-input",
  "radius.modal":          "--prism-radius-modal",
  "radius.tooltip":        "--prism-radius-tooltip",
  "radius.badge":          "--prism-radius-badge",

  // Shadow
  "shadow.button":         "--prism-shadow-button",
  "shadow.modal":          "--prism-shadow-modal",
  "shadow.dropdown":       "--prism-shadow-dropdown",
  "shadow.tooltip":        "--prism-shadow-tooltip",

  // Focus
  "focus.ring":            "--prism-focus-ring",
  "focus.ringOffset":      "--prism-focus-ring-offset",
  "focus.ringColor":       "--prism-focus-ring-color",
};

/**
 * Flattens a SemanticTokens object into a flat key → value map.
 * e.g. { color: { primary: { default: "#4f46e5" } } }
 *   →  { "color.primary.default": "#4f46e5" }
 */
function flattenTokens(
  obj: Record<string, unknown>,
  prefix = "",
): Record<string, string> {
  return Object.entries(obj).reduce<Record<string, string>>((acc, [key, val]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof val === "string") {
      acc[path] = val;
    } else if (typeof val === "object" && val !== null) {
      Object.assign(acc, flattenTokens(val as Record<string, unknown>, path));
    }
    return acc;
  }, {});
}

/**
 * Converts a SemanticTokens object into a CSS string of custom properties.
 *
 * @param tokens - Semantic tokens for one color mode
 * @param selector - The CSS selector to scope the vars to (default ":root")
 * @returns A CSS string ready to inject into a <style> tag or stylesheet
 *
 * @example
 * const css = tokensToCss(defaultLightTokens);
 * // ":root { --prism-color-primary: #4f46e5; ... }"
 */
export function tokensToCss(tokens: SemanticTokens, selector = ":root"): string {
  const flat = flattenTokens(tokens as unknown as Record<string, unknown>);
  const declarations = Object.entries(flat)
    .map(([path, value]) => {
      const cssVar = CSS_VAR_MAP[path];
      if (!cssVar) return null;
      return `  ${cssVar}: ${value};`;
    })
    .filter(Boolean)
    .join("\n");

  return `${selector} {\n${declarations}\n}`;
}

/**
 * Converts a SemanticTokens object into a plain object of CSS var declarations.
 * Useful for injecting as React inline styles or for SSR.
 *
 * @example
 * <div style={tokensToCssVars(lightTokens)}>...</div>
 */
export function tokensToCssVars(
  tokens: SemanticTokens,
): Record<string, string> {
  const flat = flattenTokens(tokens as unknown as Record<string, unknown>);
  return Object.entries(flat).reduce<Record<string, string>>((acc, [path, value]) => {
    const cssVar = CSS_VAR_MAP[path];
    if (cssVar) acc[cssVar] = value;
    return acc;
  }, {});
}
