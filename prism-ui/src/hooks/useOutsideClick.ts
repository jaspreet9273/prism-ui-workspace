import { useEffect, useRef } from "react";

/**
 * Fires `callback` whenever a pointer event or focus event occurs outside
 * the element referenced by the returned ref.
 *
 * Handles both mouse and touch events for broad device support. The listener
 * is registered on the capture phase so it fires before any element's own
 * click handlers.
 *
 * @param callback - Function to call when an outside interaction is detected
 * @param enabled - Whether the listener is active (default: true)
 * @returns A ref to attach to the "inside" element
 *
 * @example
 * const ref = useOutsideClick(() => setOpen(false));
 * <div ref={ref}>...</div>
 */
export function useOutsideClick<T extends HTMLElement = HTMLElement>(
  callback: (event: MouseEvent | TouchEvent) => void,
  enabled = true
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!enabled) return;

    function handleEvent(event: MouseEvent | TouchEvent) {
      const target = event.target as Node;
      if (ref.current && !ref.current.contains(target)) {
        callback(event);
      }
    }

    document.addEventListener("mousedown", handleEvent, true);
    document.addEventListener("touchstart", handleEvent, true);

    return () => {
      document.removeEventListener("mousedown", handleEvent, true);
      document.removeEventListener("touchstart", handleEvent, true);
    };
  }, [callback, enabled]);

  return ref;
}
