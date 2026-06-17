import React, { createContext, forwardRef, useCallback, useContext, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useControllableState } from "../../hooks/useControllableState";
import { mergeRefs } from "../../utils/mergeRefs";

// ─── Context ─────────────────────────────────────────────────────────────────

type ModalContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  titleId: string;
  descriptionId: string;
  closeOnBackdropClick: boolean;
};

const ModalContext = createContext<ModalContextValue | null>(null);

function useModalContext(component: string): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error(`[PrismUI] <${component}> must be rendered inside <Modal.Root>`);
  }
  return ctx;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export type ModalRootProps = {
  /** Controlled open state. Leave undefined for uncontrolled usage. */
  open?: boolean;
  /** Initial open state for uncontrolled usage. @default false */
  defaultOpen?: boolean;
  /** Called whenever the open state changes. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Whether pressing Escape closes the modal. @default true */
  closeOnEscape?: boolean;
  /** Whether clicking the backdrop closes the modal. @default true */
  closeOnBackdropClick?: boolean;
  children: React.ReactNode;
};

export type ModalBackdropProps = React.HTMLAttributes<HTMLDivElement> & {
  children?: React.ReactNode;
};

export type ModalContentProps = React.HTMLAttributes<HTMLDivElement> & {
  /**
   * Where to portal the modal. Defaults to `document.body`.
   * Pass `null` to disable portalling (useful in tests).
   */
  container?: HTMLElement | null;
  children: React.ReactNode;
};

export type ModalTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  /** Heading level. @default "h2" */
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: React.ReactNode;
};

export type ModalDescriptionProps = React.HTMLAttributes<HTMLParagraphElement> & {
  children: React.ReactNode;
};

export type ModalCloseProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Accessible label for the close button. @default "Close dialog" */
  "aria-label"?: string;
  children?: React.ReactNode;
};

export type ModalTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

// ─── Root ─────────────────────────────────────────────────────────────────────

function ModalRoot({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  closeOnEscape = true,
  closeOnBackdropClick = true,
  children,
}: ModalRootProps) {
  const reactId = useId();
  const titleId = `prism-modal-title-${reactId}`;
  const descriptionId = `prism-modal-desc-${reactId}`;

  const [isOpen, setIsOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const open = useCallback(() => {
    setIsOpen(true);
  }, [setIsOpen]);
  const close = useCallback(() => {
    setIsOpen(false);
  }, [setIsOpen]);

  useEscapeKey(close, isOpen && closeOnEscape);

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  return (
    <ModalContext.Provider
      value={{ isOpen, open, close, titleId, descriptionId, closeOnBackdropClick }}
    >
      {children}
    </ModalContext.Provider>
  );
}

// ─── Trigger ─────────────────────────────────────────────────────────────────

function ModalTrigger({
  children,
  onClick,
  asChild = false,
  ...props
}: ModalTriggerProps & { asChild?: boolean }) {
  const { isOpen, open } = useModalContext("Modal.Trigger");

  // asChild merges trigger behaviour onto the child element directly.
  // Use this when the child is already a button/anchor to avoid
  // invalid nested <button><button> HTML.
  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<Record<string, unknown>>;
    return React.cloneElement(child, {
      "aria-haspopup": "dialog",
      "aria-expanded": isOpen,
      "data-prism": "modal-trigger",
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        open();
        (child.props.onClick as ((e: React.MouseEvent) => void) | undefined)?.(e);
        onClick?.(e);
      },
    });
  }

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      data-prism="modal-trigger"
      onClick={(e) => {
        open();
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

// ─── Backdrop ────────────────────────────────────────────────────────────────

function ModalBackdrop({ children, onClick, ...props }: ModalBackdropProps) {
  const { isOpen, close, closeOnBackdropClick } = useModalContext("Modal.Backdrop");

  if (!isOpen) return null;

  return (
    <div
      data-prism="modal-backdrop"
      onClick={(e) => {
        if (closeOnBackdropClick && e.target === e.currentTarget) {
          close();
        }
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </div>
  );
}

// ─── Content ─────────────────────────────────────────────────────────────────

const ModalContent = forwardRef<HTMLDivElement, ModalContentProps>(function ModalContent(
  { container, children, ...props },
  forwardedRef
) {
  const { isOpen, titleId, descriptionId } = useModalContext("Modal.Content");

  const trapRef = useFocusTrap<HTMLDivElement>({
    enabled: isOpen,
    restoreFocus: true,
  });

  const mergedRef = mergeRefs(trapRef, forwardedRef);

  if (!isOpen) return null;

  const content = (
    <div
      ref={mergedRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      tabIndex={-1}
      data-prism="modal-content"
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

// ─── Title ───────────────────────────────────────────────────────────────────

function ModalTitle({ as: Tag = "h2", children, ...props }: ModalTitleProps) {
  const { titleId } = useModalContext("Modal.Title");
  return (
    <Tag id={titleId} data-prism="modal-title" {...props}>
      {children}
    </Tag>
  );
}

// ─── Description ─────────────────────────────────────────────────────────────

function ModalDescription({ children, ...props }: ModalDescriptionProps) {
  const { descriptionId } = useModalContext("Modal.Description");
  return (
    <p id={descriptionId} data-prism="modal-description" {...props}>
      {children}
    </p>
  );
}

// ─── Close ───────────────────────────────────────────────────────────────────

const ModalClose = forwardRef<HTMLButtonElement, ModalCloseProps>(function ModalClose(
  { "aria-label": ariaLabel = "Close dialog", children, onClick, ...props },
  ref
) {
  const { close } = useModalContext("Modal.Close");
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      data-prism="modal-close"
      onClick={(e) => {
        close();
        onClick?.(e);
      }}
      {...props}
    >
      {children ?? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      )}
    </button>
  );
});

// ─── Namespace export ────────────────────────────────────────────────────────

export const Modal = {
  Root: ModalRoot,
  Trigger: ModalTrigger,
  Backdrop: ModalBackdrop,
  Content: ModalContent,
  Title: ModalTitle,
  Description: ModalDescription,
  Close: ModalClose,
};
