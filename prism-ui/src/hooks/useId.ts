import { useId as useReactId } from "react";

/**
 * Returns a stable, unique ID string. Wraps React 18's `useId` and
 * prepends a meaningful prefix for debugging and accessibility audits.
 *
 * React 18's `useId` is SSR-safe and produces hydration-stable IDs.
 *
 * @param prefix - Optional namespace prefix (default: "prism")
 * @returns A stable ID string like "prism-button-:r3:"
 *
 * @example
 * const labelId = useId("label"); // "prism-label-:r1:"
 */
export function useId(prefix = "prism"): string {
  const id = useReactId();
  return `${prefix}-${id}`;
}
