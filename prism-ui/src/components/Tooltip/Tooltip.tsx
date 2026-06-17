import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

// ─── Context ─────────────────────────────────────────────────────────────────

type TooltipContextValue = {
  tooltipId: string;
  isVisible: boolean;
  open: () => void;
  close: () => void;
  delayMs: number;
};

const TooltipContext = createContext<TooltipContextValue | null>(null);

function useTooltipContext(component: string): TooltipContextValue {
  const ctx = useContext(TooltipContext);
  if (!ctx) {
    throw new Error(`[PrismUI] <${component}> must be inside <Tooltip.Root>`);
  }
  return ctx;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export type TooltipRootProps = {
  /** Show/hide delay in milliseconds. @default 400 */
  delayMs?: number;
  children: React.ReactNode;
};

export type TooltipTriggerProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
};

export type TooltipContentProps = React.HTMLAttributes<HTMLDivElement> & {
  placement?: TooltipPlacement;
  container?: HTMLElement | null;
  children: React.ReactNode;
};

// ─── Root ─────────────────────────────────────────────────────────────────────

function TooltipRoot({ delayMs = 400, children }: TooltipRootProps) {
  const reactId = useId();
  const tooltipId = `prism-tooltip-${reactId}`;
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const open = useCallback(() => {
    timerRef.current = setTimeout(() => setIsVisible(true), delayMs);
  }, [delayMs]);

  const close = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsVisible(false);
  }, []);

  return (
    <TooltipContext.Provider value={{ tooltipId, isVisible, open, close, delayMs }}>
      {children}
    </TooltipContext.Provider>
  );
}

// ─── Trigger ─────────────────────────────────────────────────────────────────

const TooltipTrigger = forwardRef<HTMLElement, TooltipTriggerProps>(function TooltipTrigger(
  { children, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props },
  forwardedRef
) {
  const { tooltipId, isVisible, open, close } = useTooltipContext("Tooltip.Trigger");

  const child = React.Children.only(children) as React.ReactElement<Record<string, unknown>>;

  return React.cloneElement(child, {
    ...props,
    ref: forwardedRef,
    "aria-describedby": isVisible ? tooltipId : undefined,
    onMouseEnter: (e: React.MouseEvent) => {
      open();
      onMouseEnter?.(e as React.MouseEvent<HTMLElement>);
      (child.props.onMouseEnter as ((e: React.MouseEvent) => void) | undefined)?.(e);
    },
    onMouseLeave: (e: React.MouseEvent) => {
      close();
      onMouseLeave?.(e as React.MouseEvent<HTMLElement>);
      (child.props.onMouseLeave as ((e: React.MouseEvent) => void) | undefined)?.(e);
    },
    onFocus: (e: React.FocusEvent) => {
      open();
      onFocus?.(e as React.FocusEvent<HTMLElement>);
      (child.props.onFocus as ((e: React.FocusEvent) => void) | undefined)?.(e);
    },
    onBlur: (e: React.FocusEvent) => {
      close();
      onBlur?.(e as React.FocusEvent<HTMLElement>);
      (child.props.onBlur as ((e: React.FocusEvent) => void) | undefined)?.(e);
    },
  });
});

// ─── Content ─────────────────────────────────────────────────────────────────

/**
 * The tooltip panel.
 *
 * When not visible we use `hidden` (removes from layout AND accessibility tree)
 * rather than `aria-hidden` (which only hides from AT but leaves it in the
 * layout). This lets tests find the element with getByRole("tooltip", { hidden: true })
 * and also prevents layout issues.
 *
 * When visible, `hidden` is removed so role="tooltip" is accessible.
 */
const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(function TooltipContent(
  { placement = "top", container, children, ...props },
  forwardedRef
) {
  const { tooltipId, isVisible } = useTooltipContext("Tooltip.Content");

  const content = (
    <div
      ref={forwardedRef}
      id={tooltipId}
      role="tooltip"
      // Use HTML hidden attribute when not visible — removes from a11y tree
      // but keeps element in DOM. Tests use { hidden: true } to find it.
      hidden={!isVisible || undefined}
      data-prism="tooltip-content"
      data-placement={placement}
      data-visible={isVisible || undefined}
      {...props}
    >
      {children}
    </div>
  );

  if (container === null) return content;

  const portalTarget = container ?? (typeof document !== "undefined" ? document.body : null);

  if (!portalTarget) return content;

  return createPortal(content, portalTarget);
});

// ─── Namespace export ────────────────────────────────────────────────────────

export const Tooltip = {
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
};
