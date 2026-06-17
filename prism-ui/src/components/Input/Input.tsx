import React, { forwardRef, useId } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

export type InputSize = "sm" | "md" | "lg";

export type InputVariant = "outline" | "filled" | "flushed" | "unstyled";

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & {
  /** Size token for padding and font-size mapping. @default "md" */
  size?: InputSize;
  /** Visual variant. @default "outline" */
  variant?: InputVariant;
  /** Visible label text. Rendered as a `<label>` above the input. */
  label?: string;
  /** ID of an external element that labels this input (overrides generated label). */
  "aria-labelledby"?: string;
  /** Descriptive hint shown below the input. */
  helperText?: string;
  /** Error message — also sets aria-invalid and aria-describedby. */
  errorText?: string;
  /** Element rendered inside the input's start (left) slot. */
  leftAddon?: React.ReactNode;
  /** Element rendered inside the input's end (right) slot. */
  rightAddon?: React.ReactNode;
  /** When true, renders a loading indicator inside the input. */
  isLoading?: boolean;
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Accessible, headless text input primitive.
 *
 * ### Composability
 * All label, helper text, and error relationships are wired via `aria-labelledby`
 * and `aria-describedby` automatically. Pass `label` for the common single-input
 * use case, or wire your own using the `id` and `aria-*` props.
 *
 * ### Accessibility
 * - Associates label via `htmlFor` / `id`
 * - Sets `aria-invalid` when `errorText` is present
 * - Connects helper and error text via `aria-describedby`
 * - `aria-required` forwarded from `required` prop
 *
 * ### Data attributes on the root wrapper
 * `data-size`, `data-variant`, `data-invalid`, `data-disabled`, `data-loading`
 *
 * @example
 * <Input
 *   label="Email address"
 *   type="email"
 *   placeholder="you@example.com"
 *   helperText="We'll never share your email."
 * />
 *
 * @example
 * <Input
 *   label="Username"
 *   errorText="Username is already taken."
 *   value={username}
 *   onChange={(e) => setUsername(e.target.value)}
 * />
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id: externalId,
    size = "md",
    variant = "outline",
    label,
    helperText,
    errorText,
    leftAddon,
    rightAddon,
    isLoading = false,
    disabled,
    required,
    "aria-labelledby": ariaLabelledBy,
    ...inputProps
  },
  ref
) {
  const reactId = useId();
  const inputId = externalId ?? `prism-input-${reactId}`;
  const helperId = `prism-helper-${reactId}`;
  const errorId = `prism-error-${reactId}`;
  const labelId = `prism-label-${reactId}`;

  const hasError = Boolean(errorText);
  const describedBy =
    [helperText ? helperId : null, hasError ? errorId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div
      data-prism="input-root"
      data-size={size}
      data-variant={variant}
      data-invalid={hasError || undefined}
      data-disabled={disabled || undefined}
      data-loading={isLoading || undefined}
    >
      {label && (
        <label
          id={labelId}
          htmlFor={inputId}
          data-prism="input-label"
          data-required={required || undefined}
        >
          {label}
          {required && (
            <span aria-hidden="true" data-prism="input-required-indicator">
              {" "}*
            </span>
          )}
        </label>
      )}

      <div data-prism="input-wrapper">
        {leftAddon && (
          <span data-prism="input-addon-left" aria-hidden="true">
            {leftAddon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
          aria-required={required || undefined}
          aria-busy={isLoading || undefined}
          data-prism="input-field"
          data-has-left-addon={leftAddon ? true : undefined}
          data-has-right-addon={rightAddon ? true : undefined}
          {...inputProps}
        />

        {isLoading && (
          <span data-prism="input-spinner" aria-hidden="true" />
        )}

        {rightAddon && (
          <span data-prism="input-addon-right" aria-hidden="true">
            {rightAddon}
          </span>
        )}
      </div>

      {helperText && !hasError && (
        <p id={helperId} data-prism="input-helper">
          {helperText}
        </p>
      )}

      {hasError && (
        <p id={errorId} data-prism="input-error" role="alert" aria-live="polite">
          {errorText}
        </p>
      )}
    </div>
  );
});
