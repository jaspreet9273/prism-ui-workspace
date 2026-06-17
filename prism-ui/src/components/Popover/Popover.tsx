import React, { createContext, forwardRef, useCallback, useContext, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { useControllableState } from "../../hooks/useControllableState";
import { useEscapeKey } from "../../hooks/useEscapeKey";

// ─── Context ─────────────────────────────────────────────────────────────────

type PopoverContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  triggerId: string;
  contentId: string;
  closeOnOutsideClick: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

const PopoverContext = createContext<PopoverContextValue | null>(null);

function usePopoverContext(component: string): PopoverContextValue {
  const ctx = useContext(PopoverContext);
  if (!ctx) throw new Error(`[PrismUI] <${component}> must be inside <Popover.Root>`);
  return ctx;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export type PopoverPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-start"
  | "top-end"
  | "bottom-start"
  | "bottom-end";

export type PopoverRootProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: ((open: boolean) => void) | undefined;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  children: React.ReactNode;
};

export type PopoverTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export type PopoverContentProps = React.HTMLAttributes<HTMLDivElement> & {
  placement?: PopoverPlacement;
  container?: HTMLElement | null;
  children: React.ReactNode;
};

export type PopoverCloseProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: React.ReactNode;
};

// ─── Root ─────────────────────────────────────────────────────────────────────

function PopoverRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  closeOnOutsideClick = true,
  closeOnEscape = true,
  children,
}: PopoverRootProps) {
  const reactId = useId();
  const triggerId = `prism-popover-trigger-${reactId}`;
  const contentId = `prism-popover-content-${reactId}`;
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const [isOpen, setIsOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const open = useCallback(() => setIsOpen(true), [setIsOpen]);
  const close = useCallback(() => setIsOpen(false), [setIsOpen]);
  const toggle = useCallback(() => setIsOpen((p) => !p), [setIsOpen]);

  useEscapeKey(close, isOpen && closeOnEscape);

  return (
    <PopoverContext.Provider
      value={{ isOpen, open, close, toggle, triggerId, contentId, closeOnOutsideClick, triggerRef }}
    >
      {children}
    </PopoverContext.Provider>
  );
}

// ─── Trigger ─────────────────────────────────────────────────────────────────

const PopoverTrigger = forwardRef<HTMLButtonElement, PopoverTriggerProps>(function PopoverTrigger(
  { children, onClick, ...props },
  ref
) {
  const { isOpen, toggle, triggerId, contentId, triggerRef } = usePopoverContext("Popover.Trigger");

  // Merge forwarded ref with internal triggerRef
  const mergedRef = useCallback(
    (node: HTMLButtonElement | null) => {
      (triggerRef as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [triggerRef, ref]
  );

  return (
    <button
      ref={mergedRef}
      id={triggerId}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls={isOpen ? contentId : undefined}
      data-prism="popover-trigger"
      data-open={isOpen || undefined}
      onClick={(e) => {
        toggle();
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
});

// ─── Content ─────────────────────────────────────────────────────────────────

const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(function PopoverContent(
  { placement = "bottom", container, children, ...props },
  ref
) {
  const { isOpen, close, triggerId, contentId, closeOnOutsideClick, triggerRef } =
    usePopoverContext("Popover.Content");

  // Manual outside click — exclude trigger so toggle works correctly
  const contentRef = useRef<HTMLDivElement | null>(null);

  const mergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      contentRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref]
  );

  React.useEffect(() => {
    if (!isOpen || !closeOnOutsideClick) return;

    function handleClick(e: MouseEvent) {
      const target = e.target as Node;
      // Don't close if click is inside the content or on the trigger
      if (contentRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      close();
    }

    document.addEventListener("mousedown", handleClick, true);
    document.addEventListener("touchstart", handleClick as EventListener, true);
    return () => {
      document.removeEventListener("mousedown", handleClick, true);
      document.removeEventListener("touchstart", handleClick as EventListener, true);
    };
  }, [isOpen, closeOnOutsideClick, close, triggerRef]);

  if (!isOpen) return null;

  const content = (
    <div
      ref={mergedRef}
      id={contentId}
      role="dialog"
      aria-modal="false"
      aria-labelledby={triggerId}
      data-prism="popover-content"
      data-placement={placement}
      {...props}
    >
      {children}
    </div>
  );

  if (container === null) return content;
  const target = container ?? (typeof document !== "undefined" ? document.body : null);
  if (!target) return content;
  return createPortal(content, target);
});

// ─── Close ────────────────────────────────────────────────────────────────────

const PopoverClose = forwardRef<HTMLButtonElement, PopoverCloseProps>(function PopoverClose(
  { children, onClick, "aria-label": ariaLabel = "Close", ...props },
  ref
) {
  const { close } = usePopoverContext("Popover.Close");
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-prism="popover-close"
      onClick={(e) => {
        close();
        onClick?.(e);
      }}
      {...props}
    >
      {children ?? "×"}
    </button>
  );
});

// ─── Namespace export ─────────────────────────────────────────────────────────

export const Popover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Close: PopoverClose,
};
