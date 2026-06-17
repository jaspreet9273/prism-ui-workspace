import type { PrismTheme, SemanticTokens } from "./tokens";
import { defaultTheme } from "./built-in-themes";
import { defaultPrimitives } from "./defaults";

type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

function deepMerge<T extends object>(base: T, override: DeepPartial<T>): T {
  const result = { ...base };
  for (const key in override) {
    const val = override[key];
    if (
      typeof val === "object" &&
      val !== null &&
      !Array.isArray(val) &&
      key in base &&
      typeof base[key] === "object"
    ) {
      (result as Record<string, unknown>)[key] = deepMerge(
        base[key] as object,
        val as DeepPartial<object>,
      );
    } else if (val !== undefined) {
      (result as Record<string, unknown>)[key] = val;
    }
  }
  return result;
}

export type CreateThemeOptions = {
  /** Machine-readable identifier for the theme. */
  name: string;
  /** Human-readable display name. */
  displayName?: string;
  /** Override specific light mode tokens. Merges with the base theme. */
  light?: DeepPartial<SemanticTokens>;
  /** Override specific dark mode tokens. Merges with the base theme. */
  dark?: DeepPartial<SemanticTokens>;
  /** Base theme to extend. Defaults to the built-in default theme. */
  extend?: PrismTheme;
};

/**
 * Creates a custom PrismUI theme by merging overrides with a base theme.
 *
 * Only specify the tokens you want to change — everything else inherits
 * from the base theme (default: the built-in indigo theme).
 *
 * @example
 * // Change only the brand colour
 * const myTheme = createTheme({
 *   name: "brand",
 *   displayName: "My Brand",
 *   light: {
 *     color: {
 *       primary: {
 *         default: "#7c3aed",
 *         hover:   "#6d28d9",
 *         active:  "#5b21b6",
 *         subtle:  "#f5f3ff",
 *         fg:      "#ffffff",
 *       },
 *     },
 *   },
 *   dark: {
 *     color: {
 *       primary: {
 *         default: "#a78bfa",
 *         hover:   "#8b5cf6",
 *         active:  "#7c3aed",
 *         subtle:  "#2e1065",
 *         fg:      "#ffffff",
 *       },
 *     },
 *   },
 * });
 *
 * @example
 * // Extend the ocean theme with custom radius
 * const myTheme = createTheme({
 *   name: "rounded-ocean",
 *   extend: oceanTheme,
 *   light: {
 *     radius: { button: "9999px", input: "9999px" },
 *   },
 * });
 */
export function createTheme({
  name,
  displayName,
  light = {},
  dark = {},
  extend = defaultTheme,
}: CreateThemeOptions): PrismTheme {
  return {
    name,
    displayName: displayName ?? name,
    primitives: defaultPrimitives,
    light: deepMerge(extend.light, light),
    dark:  deepMerge(extend.dark, dark),
  };
}
