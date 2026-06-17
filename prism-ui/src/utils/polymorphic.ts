import type {
  ComponentPropsWithRef,
  ElementType,
} from "react";

/**
 * Extracts own props from a polymorphic component definition.
 * Strips out the HTML element's own attributes so they can be merged cleanly.
 */
export type OwnProps<E extends ElementType, P> = P & {
  /** Render a different HTML element or React component. */
  as?: E;
};

/**
 * Full prop type for a polymorphic component — combines custom props with
 * the intrinsic HTML attributes of the chosen element, minus any conflicts.
 *
 * @example
 * type ButtonProps<E extends ElementType = "button"> = PolymorphicProps<E, {
 *   variant?: "solid" | "outline";
 * }>;
 */
export type PolymorphicProps<
  E extends ElementType,
  P extends object = Record<string, unknown>
> = OwnProps<E, P> & Omit<ComponentPropsWithRef<E>, keyof OwnProps<E, P>>;

/**
 * Helper to narrow an ElementType to a concrete HTML tag name.
 * Use in `forwardRef` generics to get proper ref typing.
 */
export type AsProp<E extends ElementType> = { as?: E };
