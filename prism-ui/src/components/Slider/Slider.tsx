import React, { forwardRef, useCallback, useRef } from "react";
import { useControllableState } from "../../hooks/useControllableState";
import { mergeRefs } from "../../utils/mergeRefs";

// ─── Types ───────────────────────────────────────────────────────────────────

export type SliderValue = number | [number, number];

export type SliderProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue"
> & {
  /** Controlled value. Single number or [min, max] tuple for range. */
  value?: SliderValue;
  /** Default value for uncontrolled usage. */
  defaultValue?: SliderValue;
  /** Called when value changes. */
  onChange?: (value: SliderValue) => void;
  /** Minimum value. @default 0 */
  min?: number;
  /** Maximum value. @default 100 */
  max?: number;
  /** Step increment. @default 1 */
  step?: number;
  /** Disables the slider. */
  disabled?: boolean;
  /** Visual orientation. @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /** Accessible label for single-thumb mode. */
  "aria-label"?: string;
  /**
   * Accessible labels for range (two-thumb) mode.
   * Pass [minLabel, maxLabel] e.g. ["Minimum price", "Maximum price"].
   */
  rangeAriaLabel?: [string, string];
  /** Accessible label ID. */
  "aria-labelledby"?: string;
  /** Human-readable value text for single-thumb, or [minText, maxText] for range. */
  "aria-valuetext"?: string | [string, string];
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function snapToStep(value: number, min: number, step: number): number {
  return Math.round((value - min) / step) * step + min;
}

function isRange(value: SliderValue): value is [number, number] {
  return Array.isArray(value);
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Slider — single value and range (two-thumb) modes.
 *
 * ### Accessibility
 * - Each thumb is a native `<input type="range">` — full browser a11y support
 * - `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow` on each thumb
 * - Keyboard: Arrow keys (±step), Page Up/Down (±10%), Home/End (min/max)
 * - Range mode: thumbs constrained so min thumb ≤ max thumb
 *
 * @example
 * // Single
 * <Slider value={volume} onChange={setVolume} aria-label="Volume" />
 *
 * // Range
 * <Slider value={[20, 80]} onChange={setRange} aria-label={["Min price", "Max price"]} />
 */
export const Slider = forwardRef<HTMLDivElement, SliderProps>(function Slider(
  {
    value: controlledValue,
    defaultValue,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    orientation = "horizontal",
    "aria-label": ariaLabel,
    rangeAriaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-valuetext": ariaValueText,
    ...props
  },
  forwardedRef
) {
  const isRangeMode = isRange(controlledValue ?? defaultValue ?? 0) || Array.isArray(defaultValue);

  const resolvedDefault: SliderValue = defaultValue ?? (isRangeMode ? [min, max] : min);

  const [value, setValue] = useControllableState<SliderValue>({
    value: controlledValue,
    defaultValue: resolvedDefault,
    onChange,
  });

  const trackRef = useRef<HTMLDivElement>(null);
  const mergedRef = mergeRefs(trackRef, forwardedRef);

  const getPercentage = useCallback((v: number) => ((v - min) / (max - min)) * 100, [min, max]);

  function handleChange(index: 0 | 1, newVal: number) {
    const snapped = clamp(snapToStep(newVal, min, step), min, max);

    if (isRange(value)) {
      const next: [number, number] = [value[0], value[1]];
      next[index] = snapped;
      // Ensure thumbs don't cross
      if (index === 0 && next[0] > next[1]) next[0] = next[1];
      if (index === 1 && next[1] < next[0]) next[1] = next[0];
      setValue(next);
    } else {
      setValue(snapped);
    }
  }

  const fillStart = isRange(value) ? getPercentage(value[0]) : 0;
  const fillEnd = isRange(value)
    ? 100 - getPercentage(value[1])
    : 100 - getPercentage(value as number);

  const thumbValues = isRange(value) ? [value[0], value[1]] : [value as number];

  return (
    <div
      ref={mergedRef}
      data-prism="slider-root"
      data-orientation={orientation}
      data-disabled={disabled || undefined}
      {...props}
    >
      <div data-prism="slider-track">
        {/* Filled range */}
        <div
          data-prism="slider-range"
          style={
            orientation === "horizontal"
              ? { left: `${fillStart}%`, right: `${fillEnd}%` }
              : { bottom: `${fillStart}%`, top: `${fillEnd}%` }
          }
        />

        {/* Thumbs */}
        {thumbValues.map((thumbVal, index) => {
          const label = rangeAriaLabel ? rangeAriaLabel[index] : ariaLabel;
          const valueText = Array.isArray(ariaValueText) ? ariaValueText[index] : ariaValueText;
          const minVal = isRange(value) && index === 1 ? (value as [number, number])[0] : min;
          const maxVal = isRange(value) && index === 0 ? (value as [number, number])[1] : max;

          return (
            <input
              key={index}
              type="range"
              role="slider"
              min={min}
              max={max}
              step={step}
              value={thumbVal}
              disabled={disabled}
              aria-label={label}
              aria-labelledby={!label ? ariaLabelledBy : undefined}
              aria-valuemin={minVal}
              aria-valuemax={maxVal}
              aria-valuenow={thumbVal}
              aria-valuetext={valueText}
              aria-orientation={orientation}
              data-prism="slider-thumb"
              data-index={index}
              style={
                orientation === "horizontal"
                  ? { left: `${getPercentage(thumbVal)}%` }
                  : { bottom: `${getPercentage(thumbVal)}%` }
              }
              onChange={(e) => {
                if (!disabled) handleChange(index as 0 | 1, e.target.valueAsNumber);
              }}
            />
          );
        })}
      </div>
    </div>
  );
});
