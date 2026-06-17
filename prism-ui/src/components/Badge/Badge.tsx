import React, { forwardRef } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type BadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "outline";

export type BadgeSize = "sm" | "md" | "lg";

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  /**
   * Visual variant. Maps to `data-variant` for CSS targeting.
   * @default "default"
   */
  variant?: BadgeVariant;
  /**
   * Size token. Maps to `data-size`.
   * @default "md"
   */
  size?: BadgeSize;
  /**
   * When true, renders a small dot indicator instead of text content.
   * Useful for notification dots.
   */
  dot?: boolean;
  /**
   * Accessible label for dot badges — announced to screen readers
   * via `aria-label` since dots have no visible text.
   */
  "aria-label"?: string;
  children?: React.ReactNode;
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Badge — inline label for status, count, or category.
 *
 * ### Accessibility
 * - Decorative badges (labels inside table cells etc.) need no role.
 * - Status badges that convey meaning use `role="status"` via the consumer.
 * - Dot badges should always have `aria-label` so screen readers announce them.
 * - Count badges should include the full context: prefer `aria-label="3 unread messages"`
 *   over just rendering `3`.
 *
 * ### Styling
 * Target `data-variant` and `data-size` in your CSS:
 * ```css
 * [data-prism="badge"][data-variant="success"] { background: #dcfce7; color: #16a34a; }
 * ```
 *
 * @example
 * <Badge variant="success">Active</Badge>
 * <Badge variant="danger" size="sm">3</Badge>
 * <Badge dot variant="warning" aria-label="Pending review" />
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    variant = "default",
    size = "md",
    dot = false,
    children,
    "aria-label": ariaLabel,
    ...props
  },
  ref
) {
  return (
    <span
      ref={ref}
      data-prism="badge"
      data-variant={variant}
      data-size={size}
      data-dot={dot || undefined}
      aria-label={dot ? ariaLabel : undefined}
      {...props}
    >
      {dot ? null : children}
    </span>
  );
});
