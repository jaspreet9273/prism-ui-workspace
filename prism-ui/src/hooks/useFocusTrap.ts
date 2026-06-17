import { useCallback, useEffect, useRef } from "react";
import { getFocusableElements, trapFocus } from "../utils/dom";

type UseFocusTrapOptions = {
  /** Whether the trap is currently active. */
  enabled: boolean;
  /** Whether to restore focus to the previously focused element on deactivation. */
  restoreFocus?: boolean;
};

/**
 * Traps keyboard focus within a container when `enabled` is true.
 *
 * On activation, moves focus to the first focusable child. On deactivation,
 * restores focus to whichever element was focused before the trap engaged
 * (unless `restoreFocus` is false).
 *
 * Complies with WCAG 2.1 Success Criterion 2.1.2 (No Keyboard Trap) by
 * providing a clear escape mechanism — consumers should ensure Escape key
 * deactivates the trap.
 *
 * @param options - Configuration for the focus trap
 * @returns A ref to attach to the container element
 *
 * @example
 * const trapRef = useFocusTrap({ enabled: isOpen });
 * <div ref={trapRef} role="dialog">...</div>
 */
export function useFocusTrap<T extends HTMLElement = HTMLElement>(
  options: UseFocusTrapOptions
) {
  const { enabled, restoreFocus = true } = options;
  const containerRef = useRef<T>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!containerRef.current) return;
    trapFocus(containerRef.current, event);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    // Save currently focused element before engaging trap
    previouslyFocusedRef.current = document.activeElement as HTMLElement;

    // Move focus into the container
    const container = containerRef.current;
    if (container) {
      const focusable = getFocusableElements(container);
      const firstFocusable = focusable[0];
      // Small timeout allows the DOM to settle (e.g. after animations)
      const raf = requestAnimationFrame(() => {
        firstFocusable?.focus();
      });

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        cancelAnimationFrame(raf);
        document.removeEventListener("keydown", handleKeyDown);

        if (restoreFocus && previouslyFocusedRef.current) {
          previouslyFocusedRef.current.focus();
        }
      };
    }

    return undefined;
  }, [enabled, handleKeyDown, restoreFocus]);

  return containerRef;
}
