import React, { forwardRef } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";
export type SpinnerVariant = "default" | "primary" | "white";

export type SpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  /**
   * Size token. @default "md"
   */
  size?: SpinnerSize;
  /**
   * Visual variant. @default "default"
   */
  variant?: SpinnerVariant;
  /**
   * Accessible label announced to screen readers.
   * @default "Loading"
   */
  label?: string;
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Spinner — animated loading indicator.
 *
 * ### Accessibility
 * - `role="status"` so screen readers announce it as a live region
 * - `aria-label` provides the accessible name (default: "Loading")
 * - The SVG is `aria-hidden` — the label text is visually hidden but readable by AT
 *
 * @example
 * <Spinner />
 * <Spinner size="lg" label="Fetching results…" />
 * <Spinner variant="white" size="sm" />
 */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = "md", variant = "default", label = "Loading", ...props },
  ref
) {
  return (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      data-prism="spinner"
      data-size={size}
      data-variant={variant}
      {...props}
    >
      <svg
        aria-hidden="true"
        data-prism="spinner-svg"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Track */}
        <circle
          cx="12" cy="12" r="10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.25"
        />
        {/* Spinning arc */}
        <path
          d="M12 2a10 10 0 0 1 10 10"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          data-prism="spinner-arc"
        />
      </svg>
      {/* Visually hidden label for AT */}
      <span data-prism="sr-only">{label}</span>
    </span>
  );
});
