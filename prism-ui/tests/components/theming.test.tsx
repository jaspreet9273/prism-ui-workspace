import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  PrismProvider,
  usePrismTheme,
  createTheme,
  defaultTheme,
  oceanTheme,
  tokensToCss,
  tokensToCssVars,
} from "../../src/index";
import { defaultLightTokens } from "../../src/theme/defaults";

// ── Helper component ──────────────────────────────────────────────────────────

function ThemeDisplay() {
  const { theme, colorMode, resolvedMode, setColorMode, setTheme } = usePrismTheme();
  return (
    <div>
      <span data-testid="theme-name">{theme.name}</span>
      <span data-testid="color-mode">{colorMode}</span>
      <span data-testid="resolved-mode">{resolvedMode}</span>
      <button onClick={() => setColorMode("dark")}>Set dark</button>
      <button onClick={() => setColorMode("light")}>Set light</button>
      <button onClick={() => setTheme(oceanTheme)}>Set ocean</button>
    </div>
  );
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("PrismProvider", () => {
  it("provides the default theme", () => {
    render(
      <PrismProvider>
        <ThemeDisplay />
      </PrismProvider>
    );
    expect(screen.getByTestId("theme-name")).toHaveTextContent("default");
  });

  it("provides a custom theme", () => {
    render(
      <PrismProvider theme={oceanTheme}>
        <ThemeDisplay />
      </PrismProvider>
    );
    expect(screen.getByTestId("theme-name")).toHaveTextContent("ocean");
  });

  it("defaults to system color mode", () => {
    render(
      <PrismProvider>
        <ThemeDisplay />
      </PrismProvider>
    );
    expect(screen.getByTestId("color-mode")).toHaveTextContent("system");
  });

  it("allows setting color mode to dark", async () => {
    const user = userEvent.setup();
    render(
      <PrismProvider>
        <ThemeDisplay />
      </PrismProvider>
    );
    await user.click(screen.getByText("Set dark"));
    expect(screen.getByTestId("color-mode")).toHaveTextContent("dark");
    expect(screen.getByTestId("resolved-mode")).toHaveTextContent("dark");
  });

  it("allows setting color mode to light", async () => {
    const user = userEvent.setup();
    render(
      <PrismProvider defaultColorMode="dark">
        <ThemeDisplay />
      </PrismProvider>
    );
    await user.click(screen.getByText("Set light"));
    expect(screen.getByTestId("resolved-mode")).toHaveTextContent("light");
  });

  it("allows switching theme at runtime", async () => {
    const user = userEvent.setup();
    render(
      <PrismProvider>
        <ThemeDisplay />
      </PrismProvider>
    );
    expect(screen.getByTestId("theme-name")).toHaveTextContent("default");
    await user.click(screen.getByText("Set ocean"));
    expect(screen.getByTestId("theme-name")).toHaveTextContent("ocean");
  });

  it("throws when usePrismTheme is used outside provider", () => {
    const consoleError = console.error;
    console.error = () => {};
    expect(() => render(<ThemeDisplay />)).toThrow(
      "[PrismUI] usePrismTheme must be used inside <PrismProvider>."
    );
    console.error = consoleError;
  });

  it("injects CSS custom properties on documentElement", () => {
    render(
      <PrismProvider defaultColorMode="light">
        <div />
      </PrismProvider>
    );
    const style = document.documentElement.style.getPropertyValue("--prism-color-primary");
    expect(style).toBeTruthy();
  });
});

describe("createTheme", () => {
  it("creates a theme with a custom name", () => {
    const theme = createTheme({
      name: "brand",
      light: {
        color: {
          primary: {
            default: "#7c3aed",
            hover: "#6d28d9",
            active: "#5b21b6",
            subtle: "#f5f3ff",
            fg: "#ffffff",
          },
        },
      },
    });
    expect(theme.name).toBe("brand");
  });

  it("merges light tokens with base theme", () => {
    const theme = createTheme({
      name: "test",
      light: {
        color: {
          primary: {
            default: "#ff0000",
            hover: "#cc0000",
            active: "#990000",
            subtle: "#fff0f0",
            fg: "#ffffff",
          },
        },
      },
    });
    expect(theme.light.color.primary.default).toBe("#ff0000");
    // Other tokens should inherit from default
    expect(theme.light.color.danger.default).toBe(defaultTheme.light.color.danger.default);
  });

  it("merges dark tokens with base theme", () => {
    const theme = createTheme({
      name: "test",
      dark: {
        color: {
          primary: {
            default: "#ff6666",
            hover: "#ff3333",
            active: "#ff0000",
            subtle: "#3d0000",
            fg: "#ffffff",
          },
        },
      },
    });
    expect(theme.dark.color.primary.default).toBe("#ff6666");
  });

  it("extends a non-default base theme", () => {
    const theme = createTheme({
      name: "custom-ocean",
      extend: oceanTheme,
      light: { radius: { button: "9999px" } },
    });
    // Inherits ocean primary colour
    expect(theme.light.color.primary.default).toBe(oceanTheme.light.color.primary.default);
    // Overrides radius
    expect(theme.light.radius.button).toBe("9999px");
  });

  it("uses name as displayName when not provided", () => {
    const theme = createTheme({ name: "my-theme" });
    expect(theme.displayName).toBe("my-theme");
  });

  it("uses provided displayName", () => {
    const theme = createTheme({ name: "my-theme", displayName: "My Theme" });
    expect(theme.displayName).toBe("My Theme");
  });
});

describe("tokensToCss", () => {
  it("generates a CSS string with :root selector", () => {
    const css = tokensToCss(defaultLightTokens);
    expect(css).toContain(":root");
    expect(css).toContain("--prism-color-primary");
  });

  it("accepts a custom selector", () => {
    const css = tokensToCss(defaultLightTokens, ".my-scope");
    expect(css).toContain(".my-scope");
  });

  it("includes primary colour value", () => {
    const css = tokensToCss(defaultLightTokens);
    expect(css).toContain("#4f46e5");
  });
});

describe("tokensToCssVars", () => {
  it("returns a flat object of CSS var declarations", () => {
    const vars = tokensToCssVars(defaultLightTokens);
    expect(vars["--prism-color-primary"]).toBe("#4f46e5");
  });

  it("includes border, radius, shadow tokens", () => {
    const vars = tokensToCssVars(defaultLightTokens);
    expect(vars["--prism-border"]).toBeTruthy();
    expect(vars["--prism-radius-button"]).toBeTruthy();
    expect(vars["--prism-shadow-modal"]).toBeTruthy();
  });
});
