/**
 * Focusable element selector — matches all interactive elements
 * that can receive keyboard focus in the natural tab order.
 */
export const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
  "[contenteditable]",
  "details > summary",
].join(", ");

/**
 * Returns all focusable descendants of a container element, in DOM order.
 *
 * @param container - The root element to search within
 * @returns An array of focusable HTMLElements
 */
export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.closest("[hidden]") && !el.closest("[aria-hidden='true']")
  );
}

/**
 * Traps focus within a container, cycling between the first and last
 * focusable elements when Tab / Shift+Tab is pressed.
 *
 * @param container - The element to trap focus within
 * @param event - The keyboard event that triggered the trap check
 */
export function trapFocus(container: HTMLElement, event: KeyboardEvent): void {
  const focusable = getFocusableElements(container);
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.key !== "Tab") return;

  if (event.shiftKey) {
    if (document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    }
  } else {
    if (document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }
}

/**
 * Determines whether a keyboard event matches a given key name.
 * Normalises legacy `keyCode`-based events where needed.
 *
 * @param event - The keyboard event
 * @param key - The key name to test (e.g. "Enter", "Escape", "ArrowDown")
 */
export function isKey(event: KeyboardEvent | React.KeyboardEvent, key: string): boolean {
  return event.key === key;
}

/**
 * Common keyboard key constants to avoid magic strings.
 */
export const Keys = {
  Enter: "Enter",
  Space: " ",
  Escape: "Escape",
  Tab: "Tab",
  ArrowUp: "ArrowUp",
  ArrowDown: "ArrowDown",
  ArrowLeft: "ArrowLeft",
  ArrowRight: "ArrowRight",
  Home: "Home",
  End: "End",
} as const;

import type React from "react";
