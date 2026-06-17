import React, { forwardRef, type ElementType, type ReactNode } from "react";
import type { PolymorphicProps } from "../../utils/polymorphic";

// ─── Types ───────────────────────────────────────────────────────────────────

/** Visual intent of the button — consumers map these to styles. */
export type ButtonVariant = "solid" | "outline" | "ghost" | "link" | "destructive";

/** Size token — consumers map these to padding/font-size classes. */
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

type ButtonOwnProps = {
  /** Visual treatment of the button. @default "solid" */
  variant?: ButtonVariant;
  /** Size token used to derive padding and typography. @default "md" */
  size?: ButtonSize;
  /** When true, renders a loading spinner and disables the button. */
  isLoading?: boolean;
  /** Accessible label for the loading state. @default "Loading…" */
  loadingLabel?: string;
  /** Icon rendered before the button label. */
  leftIcon?: ReactNode;
  /** Icon rendered after the button label. */
  rightIcon?: ReactNode;
  /** When true, expands the button to fill its container's width. */
  fullWidth?: boolean;
  /** Data attributes are passed through; other unknown props cause type errors. */
  [key: `data-${string}`]: string | undefined;
};

type DefaultElement = "button";

/** Props for the Button component. Extends native button (or any element via `as`). */
export type ButtonProps<E extends ElementType = DefaultElement> = PolymorphicProps<
  E,
  ButtonOwnProps
>;

// ─── Data attributes exposed on the root element ─────────────────────────────
// Consumers can target these in CSS: button[data-variant="outline"]

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * A fully accessible, headless button primitive.
 *
 * PrismUI Button ships with **zero styles** — it renders a plain `<button>`
 * (or any element via `as`) and exposes `data-variant`, `data-size`, and
 * `data-loading` attributes for CSS targeting. All native button props and
 * ARIA attributes are forwarded directly.
 *
 * ### Accessibility
 * - Role: `button` (native when `as="button"`)
 * - `aria-disabled` is set instead of `disabled` when `isLoading` is true,
 *   so the element stays focusable and announces its state to screen readers.
 * - Loading state exposes `aria-busy="true"`.
 * - `loadingLabel` is announced via `aria-label` when loading.
 *
 * @example
 * // Unstyled — apply your own classes
 * <Button onClick={save} variant="solid" size="md">
 *   Save changes
 * </Button>
 *
 * // Polymorphic — renders an anchor
 * <Button as="a" href="/about">About us</Button>
 *
 * // With icons
 * <Button leftIcon={<SaveIcon />}>Save</Button>
 *
 * // Loading state
 * <Button isLoading loadingLabel="Saving…">Save</Button>
 */
export const Button = forwardRef(function Button<E extends ElementType = DefaultElement>(
  {
    as,
    variant = "solid",
    size = "md",
    isLoading = false,
    loadingLabel = "Loading…",
    leftIcon,
    rightIcon,
    fullWidth = false,
    disabled,
    children,
    onClick,
    ...rest
  }: ButtonProps<E>,
  ref: React.ForwardedRef<HTMLButtonElement>
) {
  const Component = (as ?? "button") as ElementType;
  const isDisabled = disabled ?? isLoading;

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (isDisabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event as never);
  }

  return (
    <Component
      ref={ref}
      // Only set `disabled` on elements that support it
      {...(Component === "button" || Component === "input"
        ? { disabled: isDisabled }
        : { "aria-disabled": isDisabled || undefined })}
      aria-busy={isLoading || undefined}
      aria-label={isLoading ? loadingLabel : undefined}
      data-variant={variant}
      data-size={size}
      data-loading={isLoading || undefined}
      data-full-width={fullWidth || undefined}
      onClick={handleClick}
      {...rest}
    >
      {isLoading ? (
        <span aria-hidden="true" data-prism="button-spinner" />
      ) : (
        leftIcon && <span data-prism="button-icon-left" aria-hidden="true">{leftIcon}</span>
      )}

      <span data-prism="button-label">
        {isLoading ? loadingLabel : children}
      </span>

      {!isLoading && rightIcon && (
        <span data-prism="button-icon-right" aria-hidden="true">{rightIcon}</span>
      )}
    </Component>
  );
}) as <E extends ElementType = DefaultElement>(
  props: ButtonProps<E> & { ref?: React.ForwardedRef<HTMLElement> }
) => React.ReactElement | null;
