import React, { createContext, forwardRef, useContext, useId } from "react";
import { useControllableState } from "../../hooks/useControllableState";

// ─── Context ─────────────────────────────────────────────────────────────────

type CheckboxGroupContextValue = {
  name?: string | undefined;
  value: string[];
  disabled?: boolean | undefined;
  onChange: (next: string[] | ((prev: string[]) => string[])) => void;
};

const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null);

// ─── Types ───────────────────────────────────────────────────────────────────

export type CheckboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "checked" | "defaultChecked" | "onChange"
> & {
  /** Controlled checked state. */
  checked?: boolean;
  /** Default checked for uncontrolled usage. */
  defaultChecked?: boolean;
  /** Called when checked state changes. */
  onChange?: (checked: boolean) => void;
  /** Indeterminate state — visually mixed, aria-checked="mixed". */
  indeterminate?: boolean;
  /** Label text rendered alongside the checkbox. */
  label?: string;
  /** Helper text rendered below the label. */
  helperText?: string;
  /** Error message — sets aria-invalid. */
  errorText?: string;
};

export type CheckboxGroupProps = {
  /** Controlled selected values. */
  value?: string[];
  /** Default selected values for uncontrolled usage. */
  defaultValue?: string[];
  /** Called when selection changes. */
  onChange?: (value: string[]) => void;
  /** Shared name attribute for all checkboxes in the group. */
  name?: string;
  /** Disables all checkboxes in the group. */
  disabled?: boolean;
  /** Group label rendered as a legend. */
  label?: string;
  children: React.ReactNode;
};

// ─── Checkbox ─────────────────────────────────────────────────────────────────

/**
 * Accessible checkbox primitive with indeterminate state support.
 *
 * ### Accessibility
 * - Native `<input type="checkbox">` — no ARIA role needed
 * - `aria-checked="mixed"` when `indeterminate` is true
 * - `aria-invalid` when `errorText` is present
 * - Label linked via `htmlFor` / `id` automatically
 *
 * @example
 * <Checkbox label="Accept terms" checked={accepted} onChange={setAccepted} />
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onChange,
    indeterminate = false,
    label,
    helperText,
    errorText,
    disabled,
    id: externalId,
    ...props
  },
  forwardedRef
) {
  const reactId = useId();
  const inputId = externalId ?? `prism-checkbox-${reactId}`;
  const helperId = `prism-checkbox-helper-${reactId}`;
  const errorId = `prism-checkbox-error-${reactId}`;

  const groupCtx = useContext(CheckboxGroupContext);

  const [isChecked, setIsChecked] = useControllableState({
    value: groupCtx ? groupCtx.value.includes(props.value as string) : controlledChecked,
    defaultValue: defaultChecked,
    onChange: (next) => {
      if (groupCtx && props.value) {
        const v = props.value as string;
        groupCtx.onChange(next ? [...groupCtx.value, v] : groupCtx.value.filter((x) => x !== v));
      } else {
        onChange?.(next as boolean);
      }
    },
  });

  const isDisabled = disabled ?? groupCtx?.disabled ?? false;
  const hasError = Boolean(errorText);
  const describedBy =
    [helperText ? helperId : null, hasError ? errorId : null].filter(Boolean).join(" ") ||
    undefined;

  // Sync indeterminate DOM property (can't be set via attribute)
  const ref = React.useCallback(
    (node: HTMLInputElement | null) => {
      if (node) node.indeterminate = indeterminate;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [indeterminate, forwardedRef]
  );

  return (
    <div
      data-prism="checkbox-root"
      data-disabled={isDisabled || undefined}
      data-invalid={hasError || undefined}
      data-checked={isChecked || undefined}
      data-indeterminate={indeterminate || undefined}
    >
      <label data-prism="checkbox-label-wrapper" htmlFor={inputId}>
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          checked={isChecked}
          disabled={isDisabled}
          aria-checked={indeterminate ? "mixed" : isChecked}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          data-prism="checkbox-input"
          onChange={(e) => setIsChecked(e.target.checked)}
          {...props}
        />
        {label && <span data-prism="checkbox-label">{label}</span>}
      </label>

      {helperText && !hasError && (
        <p id={helperId} data-prism="checkbox-helper">
          {helperText}
        </p>
      )}
      {hasError && (
        <p id={errorId} data-prism="checkbox-error" role="alert" aria-live="polite">
          {errorText}
        </p>
      )}
    </div>
  );
});

// ─── CheckboxGroup ────────────────────────────────────────────────────────────

/**
 * Groups multiple checkboxes under a shared fieldset with a legend.
 *
 * @example
 * <CheckboxGroup label="Interests" value={selected} onChange={setSelected}>
 *   <Checkbox value="react" label="React" />
 *   <Checkbox value="vue" label="Vue" />
 * </CheckboxGroup>
 */
export function CheckboxGroup({
  value: controlledValue,
  defaultValue = [],
  onChange,
  name,
  disabled,
  label,
  children,
}: CheckboxGroupProps) {
  const [value, setValue] = useControllableState({
    value: controlledValue,
    defaultValue,
    onChange,
  });

  return (
    <CheckboxGroupContext.Provider value={{ name, value, disabled, onChange: setValue }}>
      <fieldset data-prism="checkbox-group" disabled={disabled}>
        {label && <legend data-prism="checkbox-group-legend">{label}</legend>}
        {children}
      </fieldset>
    </CheckboxGroupContext.Provider>
  );
}
