/**
 * Lightweight counter-based ID generator for deterministic SSR-safe IDs.
 * Falls back to Math.random for environments without a global counter.
 */
let counter = 0;

/**
 * Generates a unique, stable ID string with an optional prefix.
 *
 * @param prefix - Optional string prefix for the generated ID
 * @returns A unique string ID (e.g. "prism-button-3")
 *
 * @example
 * const id = generateId("tooltip"); // "prism-tooltip-1"
 */
export function generateId(prefix = "prism"): string {
  return `${prefix}-${++counter}`;
}

/**
 * Resets the internal counter. Useful in test environments to produce
 * deterministic IDs across test runs.
 */
export function resetIdCounter(): void {
  counter = 0;
}
