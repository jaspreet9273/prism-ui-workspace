import { useCallback, useRef, useState } from "react";

type UseControllableStateOptions<T> = {
  /** The controlled value (pass `undefined` for uncontrolled). */
  value: T | undefined;
  /** Default value used when the component is uncontrolled. */
  defaultValue: T;
  /** Called whenever the internal value would change. */
  onChange?: ((value: T) => void) | undefined;
};

/**
 * Manages state that can be either controlled (value supplied externally)
 * or uncontrolled (value managed internally).
 *
 * When `value` is defined, the component is controlled and all state changes
 * are forwarded to `onChange`. When `value` is undefined, the component
 * manages its own state, but still calls `onChange` as a side-effect.
 *
 * @returns `[currentValue, setValue]` — identical API to `useState`
 *
 * @example
 * // Uncontrolled
 * const [open, setOpen] = useControllableState({ value: undefined, defaultValue: false });
 *
 * // Controlled
 * const [open, setOpen] = useControllableState({ value: props.open, defaultValue: false, onChange: props.onOpenChange });
 */
export function useControllableState<T>({
  value: controlledValue,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, (next: T | ((prev: T) => T)) => void] {
  const isControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState<T>(defaultValue);

  // Warn in dev if component switches between controlled/uncontrolled
  const wasControlled = useRef(isControlled);
  if (wasControlled.current !== isControlled) {
    console.warn(
      `[PrismUI] A component switched from ${
        wasControlled.current ? "controlled" : "uncontrolled"
      } to ${
        isControlled ? "controlled" : "uncontrolled"
      }. This is unsupported and may cause unexpected behaviour.`
    );
  }

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const nextValue =
        typeof next === "function"
          ? (next as (prev: T) => T)(
              isControlled ? (controlledValue as T) : uncontrolledValue
            )
          : next;

      if (!isControlled) {
        setUncontrolledValue(nextValue);
      }

      onChange?.(nextValue);
    },
    [isControlled, controlledValue, uncontrolledValue, onChange]
  );

  return [isControlled ? (controlledValue as T) : uncontrolledValue, setValue];
}
