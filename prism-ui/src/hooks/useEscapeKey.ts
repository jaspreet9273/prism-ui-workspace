import { useEffect } from "react";

/**
 * Calls `callback` whenever the Escape key is pressed anywhere in the document.
 *
 * Automatically handles cleanup on unmount. Does nothing when `enabled` is false,
 * making it safe to leave in place and toggle via a boolean flag.
 *
 * @param callback - The function to call on Escape keydown
 * @param enabled - Whether the listener is active (default: true)
 *
 * @example
 * useEscapeKey(() => setOpen(false), isOpen);
 */
export function useEscapeKey(callback: () => void, enabled = true): void {
  useEffect(() => {
    if (!enabled) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        callback();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [callback, enabled]);
}
