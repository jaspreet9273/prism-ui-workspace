import { describe, it, expect, afterEach } from "vitest";
import { getFocusableElements, trapFocus, isKey, Keys } from "../../src/utils/dom";

describe("getFocusableElements", () => {
  function createContainer(html: string): HTMLElement {
    const div = document.createElement("div");
    div.innerHTML = html;
    document.body.appendChild(div);
    return div;
  }

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("finds buttons, inputs, links, and tabindex elements", () => {
    const container = createContainer(`
      <button>Click</button>
      <input type="text" />
      <a href="#">Link</a>
      <div tabindex="0">Div</div>
      <div tabindex="-1">Not focusable</div>
    `);
    const els = getFocusableElements(container);
    expect(els).toHaveLength(4);
  });

  it("excludes disabled inputs", () => {
    const container = createContainer(`
      <input type="text" />
      <input type="text" disabled />
    `);
    const els = getFocusableElements(container);
    expect(els).toHaveLength(1);
  });

  it("excludes elements inside hidden containers", () => {
    const container = createContainer(`
      <button>Visible</button>
      <div hidden><button>Hidden</button></div>
    `);
    const els = getFocusableElements(container);
    expect(els).toHaveLength(1);
  });

  it("excludes elements inside aria-hidden containers", () => {
    const container = createContainer(`
      <button>Visible</button>
      <div aria-hidden="true"><button>Hidden</button></div>
    `);
    const els = getFocusableElements(container);
    expect(els).toHaveLength(1);
  });
});

describe("trapFocus", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("moves focus to last element on Shift+Tab from first", () => {
    const container = document.createElement("div");
    container.innerHTML = `
      <button id="first">First</button>
      <button id="second">Second</button>
      <button id="last">Last</button>
    `;
    document.body.appendChild(container);

    const first = container.querySelector<HTMLElement>("#first")!;
    const last = container.querySelector<HTMLElement>("#last")!;
    first.focus();

    const event = new KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      bubbles: true,
    });
    // Mock preventDefault
    let prevented = false;
    Object.defineProperty(event, "preventDefault", {
      value: () => {
        prevented = true;
      },
    });

    trapFocus(container, event);
    expect(prevented).toBe(true);
  });

  it("does nothing for non-Tab keys", () => {
    const container = document.createElement("div");
    container.innerHTML = `<button>Only</button>`;
    document.body.appendChild(container);

    const event = new KeyboardEvent("keydown", { key: "Enter", bubbles: true });
    let prevented = false;
    Object.defineProperty(event, "preventDefault", {
      value: () => {
        prevented = true;
      },
    });

    trapFocus(container, event);
    expect(prevented).toBe(false);
  });
});

describe("isKey", () => {
  it("returns true when key matches", () => {
    const event = new KeyboardEvent("keydown", { key: "Escape" });
    expect(isKey(event, "Escape")).toBe(true);
  });

  it("returns false when key does not match", () => {
    const event = new KeyboardEvent("keydown", { key: "Enter" });
    expect(isKey(event, "Escape")).toBe(false);
  });
});

describe("Keys constants", () => {
  it("exposes expected key names", () => {
    expect(Keys.Enter).toBe("Enter");
    expect(Keys.Escape).toBe("Escape");
    expect(Keys.Tab).toBe("Tab");
    expect(Keys.ArrowDown).toBe("ArrowDown");
    expect(Keys.ArrowUp).toBe("ArrowUp");
    expect(Keys.Space).toBe(" ");
  });
});
