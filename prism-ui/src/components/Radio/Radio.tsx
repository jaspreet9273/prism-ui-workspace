import React, { createContext, forwardRef, useContext, useId } from "react";
import { useControllableState } from "../../hooks/useControllableState";

// ─── Context ─────────────────────────────────────────────────────────────────

type RadioGroupContextValue = {
  name: string;
  value: string | undefined;
  disabled?: boolean | undefined;
  onChange: (next: string | ((prev: string | undefined) => string | undefined)) => void;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

function useRadioGroupContext(component: string) {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) throw new Error(`[PrismUI] <${component}> must be inside <RadioGroup>`);
  return ctx;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export type RadioProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> & {
  /** The value this radio represents. Required. */
  value: string;
  /** Label text rendered alongside the radio. */
  label?: string;
  /** Helper text rendered below the label. */
  helperText?: string;
};

export type RadioGroupProps = {
  /** Controlled selected value. */
  value?: string;
  /** Default value for uncontrolled usage. */
  defaultValue?: string;
  /** Called when selection changes. */
  onChange?: ((value: string) => void) | undefined;
  /** Shared name for all radio inputs. Required for keyboard nav. */
  name: string;
  /** Disables all radios. */
  disabled?: boolean | undefined;
  /** Group label rendered as a legend. */
  label?: string;
  /** Error message for the group. */
  errorText?: string;
  children: React.ReactNode;
};

// ─── Radio ────────────────────────────────────────────────────────────────────

/**
 * Individual radio button. Must be used inside a `<RadioGroup>`.
 *
 * ### Accessibility
 * - Native `<input type="radio">` with shared `name` from RadioGroup
 * - Arrow keys move between options (native browser behaviour)
 * - Label linked via `htmlFor` / `id`
 *
 * @example
 * <Radio value="react" label="React" />
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, label, helperText, disabled, id: externalId, ...props },
  ref
) {
  const reactId = useId();
  const inputId = externalId ?? `prism-radio-${reactId}`;
  const helperId = `prism-radio-helper-${reactId}`;

  const ctx = useRadioGroupContext("Radio");
  const isChecked = ctx.value === value;
  const isDisabled = disabled ?? ctx.disabled ?? false;

  return (
    <div
      data-prism="radio-root"
      data-checked={isChecked || undefined}
      data-disabled={isDisabled || undefined}
    >
      <label data-prism="radio-label-wrapper" htmlFor={inputId}>
        <input
          ref={ref}
          id={inputId}
          type="radio"
          name={ctx.name}
          value={value}
          checked={isChecked}
          disabled={isDisabled}
          aria-describedby={helperText ? helperId : undefined}
          data-prism="radio-input"
          onChange={() => ctx.onChange(value)}
          {...props}
        />
        {label && <span data-prism="radio-label">{label}</span>}
      </label>
      {helperText && (
        <p id={helperId} data-prism="radio-helper">
          {helperText}
        </p>
      )}
    </div>
  );
});

// ─── RadioGroup ───────────────────────────────────────────────────────────────

/**
 * Groups radio buttons with a shared name and value.
 *
 * ### Accessibility
 * - `role="radiogroup"` on the fieldset
 * - `aria-labelledby` pointing to the legend
 * - Arrow key navigation handled natively by the browser
 *
 * @example
 * <RadioGroup name="framework" value={val} onChange={setVal} label="Framework">
 *   <Radio value="react" label="React" />
 *   <Radio value="vue" label="Vue" />
 * </RadioGroup>
 */
export function RadioGroup({
  value: controlledValue,
  defaultValue,
  onChange,
  name,
  disabled,
  label,
  errorText,
  children,
}: RadioGroupProps) {
  const reactId = useId();
  const legendId = `prism-radiogroup-legend-${reactId}`;
  const errorId = `prism-radiogroup-error-${reactId}`;

  const [value, setValue] = useControllableState<string | undefined>({
    value: controlledValue,
    defaultValue: defaultValue,
    onChange: onChange as ((value: string | undefined) => void) | undefined,
  });

  return (
    <RadioGroupContext.Provider value={{ name, value, disabled, onChange: setValue }}>
      <fieldset
        role="radiogroup"
        aria-labelledby={label ? legendId : undefined}
        aria-describedby={errorText ? errorId : undefined}
        aria-invalid={Boolean(errorText) || undefined}
        data-prism="radio-group"
        disabled={disabled}
      >
        {label && (
          <legend id={legendId} data-prism="radio-group-legend">
            {label}
          </legend>
        )}
        {children}
        {errorText && (
          <p id={errorId} data-prism="radio-group-error" role="alert" aria-live="polite">
            {errorText}
          </p>
        )}
      </fieldset>
    </RadioGroupContext.Provider>
  );
}
