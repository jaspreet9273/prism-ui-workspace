import React, { forwardRef } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type SeparatorProps = React.HTMLAttributes<HTMLDivElement> & {
  /**
   * Orientation of the separator line.
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * When true, renders as `role="none"` — purely decorative.
   * When false, renders as `role="separator"` — announced by screen readers.
   * @default true
   */
  decorative?: boolean;
  /** Visual variant. @default "default" */
  variant?: "default" | "dashed" | "dotted";
  /**
   * Optional label centered on the separator line.
   * Common for "or" dividers in forms.
   */
  label?: React.ReactNode;
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Separator — horizontal or vertical dividing line.
 *
 * ### Accessibility
 * - Decorative separators (most cases) use `role="none"` and `aria-hidden="true"`
 * - Structural separators (e.g. between nav sections) use `role="separator"`
 *   with `aria-orientation`
 *
 * @example
 * <Separator />
 * <Separator orientation="vertical" />
 * <Separator label="or" />
 * <Separator decorative={false} aria-label="End of navigation" />
 */
export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(function Separator(
  {
    orientation = "horizontal",
    decorative = true,
    variant = "default",
    label,
    ...props
  },
  ref
) {
  const semanticProps = decorative
    ? { role: "none" as const, "aria-hidden": true as const }
    : { role: "separator" as const, "aria-orientation": orientation };

  if (label && orientation === "horizontal") {
    return (
      <div
        ref={ref}
        data-prism="separator-labeled"
        data-orientation={orientation}
        data-variant={variant}
        {...semanticProps}
        {...props}
      >
        <span data-prism="separator-line" />
        <span data-prism="separator-label">{label}</span>
        <span data-prism="separator-line" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-prism="separator"
      data-orientation={orientation}
      data-variant={variant}
      {...semanticProps}
      {...props}
    />
  );
});
