import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import { useControllableState } from "../../hooks/useControllableState";
import { useOutsideClick } from "../../hooks/useOutsideClick";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { Keys } from "../../utils/dom";

// ─── Types ───────────────────────────────────────────────────────────────────

export type SelectOption<V extends string = string> = {
  value: V;
  label?: string | undefined;
  disabled?: boolean | undefined;
};

type SelectContextValue<V extends string = string> = {
  triggerId: string;
  listboxId: string;
  labelId: string;
  isOpen: boolean;
  value: V | undefined;
  activeIndex: number;
  optionsRef: React.MutableRefObject<SelectOption<V>[]>;
  open: () => void;
  close: () => void;
  toggle: () => void;
  selectOption: (value: V) => void;
  setActiveIndex: (index: number) => void;
  registerOption: (option: SelectOption<V>) => void;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SelectContext = createContext<SelectContextValue<any> | null>(null);

function useSelectContext(component: string): SelectContextValue {
  const ctx = useContext(SelectContext);
  if (!ctx) {
    throw new Error(`[PrismUI] <${component}> must be inside <Select.Root>`);
  }
  return ctx;
}

export type SelectRootProps<V extends string = string> = {
  value?: V | undefined;
  defaultValue?: V | undefined;
  onChange?: ((value: V) => void) | undefined;
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  children: React.ReactNode;
};

export type SelectTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  placeholder?: string;
};

export type SelectContentProps = React.HTMLAttributes<HTMLUListElement>;

export type SelectItemProps<V extends string = string> = React.LiHTMLAttributes<HTMLLIElement> & {
  value: V;
  disabled?: boolean;
  children: React.ReactNode;
};

export type SelectLabelProps = React.HTMLAttributes<HTMLSpanElement> & {
  children: React.ReactNode;
};

// ─── Root ─────────────────────────────────────────────────────────────────────

function SelectRoot<V extends string = string>({
  value: controlledValue,
  defaultValue,
  onChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
}: SelectRootProps<V>) {
  const reactId = useId();
  const triggerId = `prism-select-trigger-${reactId}`;
  const listboxId = `prism-select-listbox-${reactId}`;
  const labelId = `prism-select-label-${reactId}`;

  const [value, setValue] = useControllableState<V | undefined>({
    value: controlledValue,
    defaultValue: defaultValue,
    onChange: onChange
      ? (v: V | undefined) => {
          if (v !== undefined) onChange(v);
        }
      : undefined,
  });

  const [isOpen, setIsOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const [activeIndex, setActiveIndex] = useState(-1);
  const optionsRef = useRef<SelectOption<V>[]>([]);

  const open = useCallback(() => {
    setIsOpen(true);
    const selectedIdx = optionsRef.current.findIndex((o) => o.value === value);
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
  }, [setIsOpen, value]);

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, [setIsOpen]);

  const toggle = useCallback(() => {
    if (isOpen) close();
    else open();
  }, [isOpen, open, close]);

  const selectOption = useCallback(
    (val: V) => {
      setValue(val);
      close();
    },
    [setValue, close]
  );

  const registerOption = useCallback((option: SelectOption<V>) => {
    const idx = optionsRef.current.findIndex((o) => o.value === option.value);
    if (idx >= 0) {
      optionsRef.current[idx] = option;
    } else {
      optionsRef.current = [...optionsRef.current, option];
    }
  }, []);

  return (
    <SelectContext.Provider
      value={{
        triggerId,
        listboxId,
        labelId,
        isOpen,
        value,
        activeIndex,
        optionsRef,
        open,
        close,
        toggle,
        selectOption,
        setActiveIndex,
        registerOption,
      }}
    >
      {/*
        We always render a hidden version of the content so items can
        register themselves into optionsRef even when the dropdown is closed.
        This lets the trigger show the correct label for a pre-selected value.
      */}
      <HiddenOptions>{children}</HiddenOptions>
      {children}
    </SelectContext.Provider>
  );
}

/**
 * Renders children invisibly (display:none, aria-hidden) so Select.Item
 * components can call registerOption during their render pass even when
 * the real Select.Content is unmounted (dropdown closed).
 *
 * We extract only Select.Content children via React.Children so we don't
 * double-render Label, Trigger, etc.
 */
function HiddenOptions({ children }: { children: React.ReactNode }) {
  // Find Select.Content in children and render it hidden
  const contentChild = React.Children.toArray(children).find(
    (child) =>
      React.isValidElement(child) &&
      (child.type as { displayName?: string }).displayName === "SelectContent"
  );

  if (!contentChild) return null;

  return (
    <div aria-hidden="true" style={{ display: "none" }}>
      {contentChild}
    </div>
  );
}

// ─── Label ────────────────────────────────────────────────────────────────────

function SelectLabel({ children, ...props }: SelectLabelProps) {
  const { labelId } = useSelectContext("Select.Label");
  return (
    <span id={labelId} data-prism="select-label" {...props}>
      {children}
    </span>
  );
}

// ─── Trigger ─────────────────────────────────────────────────────────────────

const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(function SelectTrigger(
  { placeholder = "Select an option", onClick, onKeyDown, ...props },
  ref
) {
  const { triggerId, listboxId, labelId, isOpen, value, optionsRef, toggle, open, setActiveIndex } =
    useSelectContext("Select.Trigger");

  const selectedOption = optionsRef.current.find((o) => o.value === value);
  const displayLabel = selectedOption?.label ?? selectedOption?.value ?? placeholder;

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(e);
    if (e.key === Keys.Enter || e.key === Keys.Space || e.key === Keys.ArrowDown) {
      e.preventDefault();
      open();
    }
    if (e.key === Keys.ArrowUp) {
      e.preventDefault();
      open();
      setActiveIndex(optionsRef.current.length - 1);
    }
  }

  return (
    <button
      ref={ref}
      id={triggerId}
      type="button"
      role="combobox"
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      aria-controls={listboxId}
      aria-labelledby={labelId}
      data-prism="select-trigger"
      data-open={isOpen || undefined}
      data-placeholder={!selectedOption || undefined}
      onClick={(e) => {
        toggle();
        onClick?.(e);
      }}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <span data-prism="select-trigger-value">{displayLabel}</span>
      <span data-prism="select-trigger-icon" aria-hidden="true">
        ▾
      </span>
    </button>
  );
});

// ─── Content ─────────────────────────────────────────────────────────────────

const SelectContent = forwardRef<HTMLUListElement, SelectContentProps>(function SelectContent(
  { onKeyDown, ...props },
  forwardedRef
) {
  const {
    listboxId,
    triggerId,
    isOpen,
    activeIndex,
    optionsRef,
    close,
    selectOption,
    setActiveIndex,
  } = useSelectContext("Select.Content");

  const containerRef = useRef<HTMLUListElement>(null);
  const triggerEl =
    typeof document !== "undefined" && triggerId ? document.getElementById(triggerId) : null;

  useOutsideClick<HTMLUListElement>((e) => {
    if (triggerEl?.contains(e.target as Node)) return;
    close();
  }, isOpen);

  useEscapeKey(close, isOpen);

  function handleKeyDown(e: React.KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(e);
    const opts = optionsRef.current;

    if (e.key === Keys.ArrowDown) {
      e.preventDefault();
      const next = opts.findIndex((o, i) => !o.disabled && i > activeIndex);
      if (next >= 0) setActiveIndex(next);
    }
    if (e.key === Keys.ArrowUp) {
      e.preventDefault();
      const candidates = opts
        .map((o, i) => ({ o, i }))
        .filter(({ o, i }) => !o.disabled && i < activeIndex);
      const prev = candidates[candidates.length - 1];
      if (prev) setActiveIndex(prev.i);
    }
    if (e.key === Keys.Home) {
      e.preventDefault();
      const first = opts.findIndex((o) => !o.disabled);
      if (first >= 0) setActiveIndex(first);
    }
    if (e.key === Keys.End) {
      e.preventDefault();
      for (let i = opts.length - 1; i >= 0; i--) {
        if (!opts[i]?.disabled) {
          setActiveIndex(i);
          break;
        }
      }
    }
    if (e.key === Keys.Enter || e.key === Keys.Space) {
      e.preventDefault();
      const active = opts[activeIndex];
      if (active && !active.disabled) selectOption(active.value);
    }
  }

  // When rendered inside HiddenOptions (display:none), we still need items
  // to register — but we don't render the interactive listbox UI.
  // Detect hidden context by checking if isOpen is false AND we're in a
  // display:none container (parent has style.display === 'none').
  // Simplest: always render children for registration, hide the ul itself.
  if (!isOpen) {
    // Render items silently for registration only
    return <>{props.children}</>;
  }

  return (
    <ul
      ref={(node) => {
        (containerRef as React.MutableRefObject<HTMLUListElement | null>).current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      }}
      id={listboxId}
      role="listbox"
      aria-labelledby={triggerId}
      tabIndex={0}
      data-prism="select-content"
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
});

SelectContent.displayName = "SelectContent";

// ─── Item ─────────────────────────────────────────────────────────────────────

function SelectItem<V extends string = string>({
  value,
  disabled = false,
  children,
  onClick,
  ...props
}: SelectItemProps<V>) {
  const {
    value: selectedValue,
    activeIndex,
    optionsRef,
    isOpen,
    selectOption,
    registerOption,
  } = useSelectContext("Select.Item");

  // Always register — this runs both in the hidden pass (closed) and
  // the visible pass (open). registerOption is pure ref mutation, no setState.
  const label = typeof children === "string" ? children : undefined;
  registerOption({ value, disabled, label });

  const index = optionsRef.current.findIndex((o) => o.value === value);
  const isSelected = selectedValue === value;
  const isActive = activeIndex === index;

  // When closed, we're in the hidden registration render — render nothing visible
  if (!isOpen) return null;

  return (
    <li
      role="option"
      aria-selected={isSelected}
      aria-disabled={disabled || undefined}
      data-prism="select-item"
      data-selected={isSelected || undefined}
      data-active={isActive || undefined}
      data-disabled={disabled || undefined}
      onClick={(e) => {
        if (!disabled) selectOption(value);
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </li>
  );
}

// ─── Namespace export ────────────────────────────────────────────────────────

export const Select = {
  Root: SelectRoot,
  Label: SelectLabel,
  Trigger: SelectTrigger,
  Content: SelectContent,
  Item: SelectItem,
};
