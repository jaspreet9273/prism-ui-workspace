import type { MutableRefObject, RefCallback } from "react";

type PossibleRef<T> = RefCallback<T> | MutableRefObject<T> | null | undefined;

/**
 * Merges multiple React refs into a single callback ref.
 * Useful when a component needs to forward a ref while also keeping
 * an internal ref for its own logic.
 *
 * @param refs - Any combination of callback refs and ref objects
 * @returns A single ref callback that assigns the value to all provided refs
 *
 * @example
 * const mergedRef = mergeRefs(forwardedRef, internalRef);
 * <div ref={mergedRef} />
 */
export function mergeRefs<T>(...refs: PossibleRef<T>[]): RefCallback<T> {
  return (value: T) => {
    for (const ref of refs) {
      if (typeof ref === "function") {
        ref(value);
      } else if (ref != null) {
        ref.current = value;
      }
    }
  };
}
