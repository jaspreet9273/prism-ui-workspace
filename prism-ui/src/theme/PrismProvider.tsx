import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { PrismTheme, SemanticTokens } from "./tokens";
import { defaultTheme } from "./built-in-themes";
import { tokensToCssVars } from "./css-vars";

// ─── Context ──────────────────────────────────────────────────────────────────

type ColorMode = "light" | "dark" | "system";

type PrismContextValue = {
  /** The active theme object. */
  theme: PrismTheme;
  /** Current color mode setting. */
  colorMode: ColorMode;
  /** The resolved mode — always "light" or "dark", never "system". */
  resolvedMode: "light" | "dark";
  /** Active semantic tokens for the resolved mode. */
  tokens: SemanticTokens;
  /** Switch to a different theme. */
  setTheme: (theme: PrismTheme) => void;
  /** Change the color mode. */
  setColorMode: (mode: ColorMode) => void;
};

const PrismContext = createContext<PrismContextValue | null>(null);

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Returns the current PrismUI theme context.
 * Must be used inside a <PrismProvider>.
 *
 * @example
 * const { theme, colorMode, setColorMode } = usePrismTheme();
 */
export function usePrismTheme(): PrismContextValue {
  const ctx = useContext(PrismContext);
  if (!ctx) {
    throw new Error("[PrismUI] usePrismTheme must be used inside <PrismProvider>.");
  }
  return ctx;
}

// ─── Provider ────────────────────────────────────────────────────────────────

export type PrismProviderProps = {
  /**
   * The theme to apply. Defaults to the built-in indigo theme.
   * Pass a custom theme object to fully brand the library.
   */
  theme?: PrismTheme;
  /**
   * Color mode. "system" follows the OS preference.
   * @default "system"
   */
  defaultColorMode?: ColorMode;
  /**
   * The element to inject CSS custom properties onto.
   * Defaults to `:root` (document.documentElement).
   * Pass a ref to scope the theme to a subtree.
   */
  targetElement?: HTMLElement | null;
  children: React.ReactNode;
};

/**
 * Provides a PrismUI theme to the component tree.
 *
 * Place this at the root of your app (or around a section you want
 * to theme independently). CSS custom properties are injected onto
 * `document.documentElement` by default, or onto a custom element
 * via `targetElement`.
 *
 * @example
 * // Basic usage
 * <PrismProvider>
 *   <App />
 * </PrismProvider>
 *
 * @example
 * // Custom theme + dark mode default
 * <PrismProvider theme={oceanTheme} defaultColorMode="dark">
 *   <App />
 * </PrismProvider>
 *
 * @example
 * // Scoped theme (only applies to a subtree)
 * const ref = useRef<HTMLDivElement>(null);
 * <PrismProvider theme={roseTheme} targetElement={ref.current}>
 *   <div ref={ref}>
 *     <Button>Rose themed</Button>
 *   </div>
 * </PrismProvider>
 */
export function PrismProvider({
  theme = defaultTheme,
  defaultColorMode = "system",
  targetElement,
  children,
}: PrismProviderProps) {
  const [activeTheme, setActiveTheme] = useState<PrismTheme>(theme);
  const [colorMode, setColorMode] = useState<ColorMode>(defaultColorMode);
  const [systemMode, setSystemMode] = useState<"light" | "dark">("light");

  // Sync theme prop changes (for controlled usage)
  useEffect(() => {
    setActiveTheme(theme);
  }, [theme]);

  // Track system color scheme — guard against JSDOM / SSR
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemMode(mq.matches ? "dark" : "light");

    function handleChange(e: MediaQueryListEvent) {
      setSystemMode(e.matches ? "dark" : "light");
    }

    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const resolvedMode: "light" | "dark" = colorMode === "system" ? systemMode : colorMode;

  const tokens = resolvedMode === "dark" ? activeTheme.dark : activeTheme.light;

  // Inject CSS custom properties onto the target element
  useEffect(() => {
    const el = targetElement ?? document.documentElement;
    const cssVars = tokensToCssVars(tokens);

    // Apply vars
    Object.entries(cssVars).forEach(([prop, value]) => {
      el.style.setProperty(prop, value);
    });

    // Mark color scheme for browser UI (scrollbars, inputs, etc.)
    el.style.setProperty("color-scheme", resolvedMode);

    // Cleanup: remove vars when provider unmounts or theme changes
    return () => {
      Object.keys(cssVars).forEach((prop) => {
        el.style.removeProperty(prop);
      });
    };
  }, [tokens, resolvedMode, targetElement]);

  const handleSetTheme = useCallback((newTheme: PrismTheme) => {
    setActiveTheme(newTheme);
  }, []);

  const handleSetColorMode = useCallback((mode: ColorMode) => {
    setColorMode(mode);
  }, []);

  const value = useMemo<PrismContextValue>(
    () => ({
      theme: activeTheme,
      colorMode,
      resolvedMode,
      tokens,
      setTheme: handleSetTheme,
      setColorMode: handleSetColorMode,
    }),
    [activeTheme, colorMode, resolvedMode, tokens, handleSetTheme, handleSetColorMode]
  );

  return <PrismContext.Provider value={value}>{children}</PrismContext.Provider>;
}
