import React, { forwardRef } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type ProgressProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  /**
   * Current progress value (0–max). Pass `undefined` for indeterminate state.
   */
  value?: number;
  /**
   * Maximum value. @default 100
   */
  max?: number;
  /**
   * Visual size of the progress bar. @default "md"
   */
  size?: "xs" | "sm" | "md" | "lg";
  /**
   * Visual variant. @default "default"
   */
  variant?: "default" | "success" | "warning" | "danger";
  /**
   * Accessible label. Required — describes what is being measured.
   */
  "aria-label"?: string;
  /**
   * ID of an element that labels this progress bar.
   */
  "aria-labelledby"?: string;
  /**
   * Human-readable value text announced to screen readers.
   * e.g. "3 of 10 files uploaded"
   */
  "aria-valuetext"?: string;
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Progress bar — determinate and indeterminate modes.
 *
 * ### Accessibility
 * - `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
 * - Indeterminate mode (no `value`) omits `aria-valuenow`
 * - Always provide `aria-label` or `aria-labelledby`
 * - Use `aria-valuetext` for human-readable progress ("3 of 10 files")
 *
 * @example
 * // Determinate
 * <Progress value={60} aria-label="Upload progress" />
 *
 * // Indeterminate
 * <Progress aria-label="Loading content" />
 *
 * // With custom text
 * <Progress value={3} max={10} aria-valuetext="3 of 10 files uploaded" aria-label="Upload" />
 */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  {
    value,
    max = 100,
    size = "md",
    variant = "default",
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-valuetext": ariaValueText,
    ...props
  },
  ref
) {
  const isIndeterminate = value === undefined;
  const clampedValue    = isIndeterminate ? undefined : Math.min(Math.max(value, 0), max);
  const percentage      = isIndeterminate ? undefined : (clampedValue! / max) * 100;

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuetext={ariaValueText}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      data-prism="progress-root"
      data-size={size}
      data-variant={variant}
      data-indeterminate={isIndeterminate || undefined}
      {...props}
    >
      <div
        data-prism="progress-track"
      >
        <div
          data-prism="progress-fill"
          data-indeterminate={isIndeterminate || undefined}
          style={
            isIndeterminate
              ? undefined
              : { width: `${percentage}%` }
          }
        />
      </div>
    </div>
  );
});
