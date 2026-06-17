import React, { forwardRef, useId } from "react";
import { useControllableState } from "../../hooks/useControllableState";

// ─── Types ───────────────────────────────────────────────────────────────────

export type SwitchProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "role" | "onChange"
> & {
  /** Controlled on/off state. */
  checked?: boolean;
  /** Default state for uncontrolled usage. @default false */
  defaultChecked?: boolean;
  /** Called when the switch is toggled. */
  onChange?: (checked: boolean) => void;
  /** Visible label rendered alongside the switch. */
  label?: string;
  /** Accessible label when no visible label is provided. */
  "aria-label"?: string;
  /** ID of an external element that labels this switch. */
  "aria-labelledby"?: string;
  /** Helper text shown below. */
  helperText?: string;
  /** Whether the switch is disabled. */
  disabled?: boolean;
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Accessible toggle switch implementing the ARIA switch role.
 *
 * Uses a `<button role="switch">` rather than a checkbox — the switch
 * pattern is for immediate-effect toggles (e.g. dark mode), not form fields.
 * Use `<Checkbox>` for form submission scenarios.
 *
 * ### Accessibility
 * - `role="switch"` with `aria-checked`
 * - Space key toggles the switch (native button behaviour)
 * - `aria-disabled` when disabled (stays focusable for AT)
 * - Label linked via `aria-labelledby`
 *
 * ### Data attributes
 * `data-checked`, `data-disabled`, `data-prism="switch-*"`
 *
 * @example
 * <Switch label="Enable notifications" checked={on} onChange={setOn} />
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onChange,
    label,
    helperText,
    disabled = false,
    id: externalId,
    onClick,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...props
  },
  ref
) {
  const reactId = useId();
  const switchId = externalId ?? `prism-switch-${reactId}`;
  const labelId = `prism-switch-label-${reactId}`;
  const helperId = `prism-switch-helper-${reactId}`;

  const [isChecked, setIsChecked] = useControllableState({
    value: controlledChecked,
    defaultValue: defaultChecked,
    onChange,
  });

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    if (!disabled) {
      setIsChecked(!isChecked);
    }
    onClick?.(e);
  }

  return (
    <div
      data-prism="switch-root"
      data-checked={isChecked || undefined}
      data-disabled={disabled || undefined}
    >
      <div data-prism="switch-row">
        {label && (
          <label id={labelId} htmlFor={switchId} data-prism="switch-label">
            {label}
          </label>
        )}

        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-disabled={disabled || undefined}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
          aria-describedby={helperText ? helperId : undefined}
          data-prism="switch-button"
          data-checked={isChecked || undefined}
          data-disabled={disabled || undefined}
          onClick={handleClick}
          {...props}
        >
          <span data-prism="switch-thumb" aria-hidden="true" />
        </button>
      </div>

      {helperText && (
        <p id={helperId} data-prism="switch-helper">
          {helperText}
        </p>
      )}
    </div>
  );
});
