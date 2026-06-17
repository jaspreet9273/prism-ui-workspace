import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";
import { createPortal } from "react-dom";

// ─── Types ───────────────────────────────────────────────────────────────────

export type ToastVariant = "default" | "success" | "error" | "warning" | "info";

export type ToastItem = {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  /** Whether the toast should be announced to screen readers. @default true */
  announce?: boolean;
};

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

// ─── Reducer ─────────────────────────────────────────────────────────────────

type ToastAction =
  | { type: "ADD"; toast: ToastItem }
  | { type: "REMOVE"; id: string }
  | { type: "UPDATE"; id: string; toast: Partial<ToastItem> };

function toastReducer(state: ToastItem[], action: ToastAction): ToastItem[] {
  switch (action.type) {
    case "ADD":
      return [...state, action.toast];
    case "REMOVE":
      return state.filter((t) => t.id !== action.id);
    case "UPDATE":
      return state.map((t) => (t.id === action.id ? { ...t, ...action.toast } : t));
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

type ToastContextValue = {
  toasts: ToastItem[];
  toast: (options: Omit<ToastItem, "id">) => string;
  dismiss: (id: string) => void;
  update: (id: string, options: Partial<ToastItem>) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * Access toast functions from anywhere inside `<ToastProvider>`.
 *
 * @example
 * const { toast, dismiss } = useToast();
 * toast({ title: "Saved!", variant: "success" });
 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("[PrismUI] useToast must be used inside <ToastProvider>");
  return ctx;
}

// ─── Provider Props ───────────────────────────────────────────────────────────

export type ToastProviderProps = {
  /** Default duration in ms before auto-dismiss. @default 5000 */
  duration?: number;
  /** Where toasts appear on screen. @default "bottom-right" */
  position?: ToastPosition;
  /** Maximum number of visible toasts. @default 5 */
  maxToasts?: number;
  /** Portal target. @default document.body */
  container?: HTMLElement | null;
  children: React.ReactNode;
};

// ─── Individual Toast Props ───────────────────────────────────────────────────

export type ToastProps = ToastItem & {
  onDismiss: (id: string) => void;
  duration: number;
};

// ─── Individual Toast Component ───────────────────────────────────────────────

function ToastComponent({
  id,
  title,
  description,
  variant = "default",
  duration,
  announce = true,
  onDismiss,
}: ToastProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (duration === Infinity) return;
    timerRef.current = setTimeout(() => onDismiss(id), duration);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [id, duration, onDismiss]);

  // Pause timer on hover
  function handleMouseEnter() {
    if (timerRef.current) clearTimeout(timerRef.current);
  }
  function handleMouseLeave() {
    if (duration !== Infinity) {
      timerRef.current = setTimeout(() => onDismiss(id), duration);
    }
  }

  return (
    <div
      role={announce ? "alert" : "status"}
      aria-live={announce ? "assertive" : "polite"}
      aria-atomic="true"
      data-prism="toast"
      data-variant={variant}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div data-prism="toast-body">
        <p data-prism="toast-title">{title}</p>
        {description && <p data-prism="toast-description">{description}</p>}
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        data-prism="toast-close"
        onClick={() => onDismiss(id)}
      >
        ×
      </button>
    </div>
  );
}

// ─── Provider ─────────────────────────────────────────────────────────────────

/**
 * Provides toast state and renders the toast viewport.
 * Place once at the root of your app.
 *
 * ### Accessibility
 * - Each toast uses `role="alert"` + `aria-live="assertive"` for errors/warnings
 * - Informational toasts use `role="status"` + `aria-live="polite"`
 * - `aria-atomic="true"` ensures screen readers announce the full message
 * - Timers pause on hover so keyboard users have time to read
 *
 * @example
 * <ToastProvider position="bottom-right">
 *   <App />
 * </ToastProvider>
 *
 * // Inside any component:
 * const { toast } = useToast();
 * toast({ title: "File saved", variant: "success" });
 */
export function ToastProvider({
  duration = 5000,
  position = "bottom-right",
  maxToasts = 5,
  container,
  children,
}: ToastProviderProps) {
  const [toasts, dispatch] = useReducer(toastReducer, []);
  const counterRef = useRef(0);

  const toast = useCallback(
    (options: Omit<ToastItem, "id">): string => {
      const id = `prism-toast-${++counterRef.current}`;
      dispatch({ type: "ADD", toast: { duration, ...options, id } });
      return id;
    },
    [duration]
  );

  const dismiss = useCallback((id: string) => {
    dispatch({ type: "REMOVE", id });
  }, []);

  const update = useCallback((id: string, options: Partial<ToastItem>) => {
    dispatch({ type: "UPDATE", id, toast: options });
  }, []);

  const visibleToasts = toasts.slice(-maxToasts);

  const viewport = (
    <div data-prism="toast-viewport" data-position={position} aria-label="Notifications">
      {visibleToasts.map((t) => (
        <ToastComponent key={t.id} {...t} duration={t.duration ?? duration} onDismiss={dismiss} />
      ))}
    </div>
  );

  const target = container ?? (typeof document !== "undefined" ? document.body : null);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss, update }}>
      {children}
      {target ? createPortal(viewport, target) : viewport}
    </ToastContext.Provider>
  );
}
