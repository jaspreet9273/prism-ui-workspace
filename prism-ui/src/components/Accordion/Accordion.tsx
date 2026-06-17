import React, { createContext, forwardRef, useCallback, useContext, useId } from "react";
import { useControllableState } from "../../hooks/useControllableState";
import { Keys } from "../../utils/dom";

// ─── Context ─────────────────────────────────────────────────────────────────

type AccordionContextValue = {
  expandedItems: string[];
  toggle: (value: string) => void;
  type: "single" | "multiple";
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext(component: string): AccordionContextValue {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error(`[PrismUI] <${component}> must be inside <Accordion.Root>`);
  return ctx;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export type AccordionRootProps = {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  collapsible?: boolean;
  children: React.ReactNode;
};

export type AccordionItemProps = React.HTMLAttributes<HTMLDivElement> & {
  value: string;
  disabled?: boolean;
  children: React.ReactNode;
};

export type AccordionTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export type AccordionContentProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
};

// ─── Item context ─────────────────────────────────────────────────────────────

type AccordionItemContextValue = {
  value: string;
  isExpanded: boolean;
  isDisabled: boolean;
  triggerId: string;
  contentId: string;
};

const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

function useAccordionItemContext(component: string): AccordionItemContextValue {
  const ctx = useContext(AccordionItemContext);
  if (!ctx) throw new Error(`[PrismUI] <${component}> must be inside <Accordion.Item>`);
  return ctx;
}

// ─── Root ─────────────────────────────────────────────────────────────────────

function AccordionRoot({
  type = "single",
  value: controlledValue,
  defaultValue,
  onChange,
  collapsible = true,
  children,
}: AccordionRootProps) {
  const toArray = (v: string | string[] | undefined): string[] => {
    if (!v) return [];
    return Array.isArray(v) ? v : [v];
  };

  const [expandedItems, setExpandedItems] = useControllableState<string[]>({
    value: controlledValue !== undefined ? toArray(controlledValue) : undefined,
    defaultValue: toArray(defaultValue),
    onChange: (val) => {
      onChange?.(type === "single" ? (val[0] ?? "") : val);
    },
  });

  const toggle = useCallback(
    (value: string) => {
      setExpandedItems((prev) => {
        const isOpen = prev.includes(value);
        if (type === "single") {
          if (isOpen && !collapsible) return prev;
          return isOpen ? [] : [value];
        }
        return isOpen ? prev.filter((v) => v !== value) : [...prev, value];
      });
    },
    [type, collapsible, setExpandedItems]
  );

  return (
    <AccordionContext.Provider value={{ expandedItems, toggle, type }}>
      <div data-prism="accordion-root" data-type={type}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

// ─── Item ─────────────────────────────────────────────────────────────────────

function AccordionItem({ value, disabled = false, children, ...props }: AccordionItemProps) {
  const reactId = useId();
  const triggerId = `prism-accordion-trigger-${reactId}`;
  const contentId = `prism-accordion-content-${reactId}`;

  const { expandedItems } = useAccordionContext("Accordion.Item");
  const isExpanded = expandedItems.includes(value);

  return (
    <AccordionItemContext.Provider
      value={{ value, isExpanded, isDisabled: disabled, triggerId, contentId }}
    >
      <div
        data-prism="accordion-item"
        data-expanded={isExpanded || undefined}
        data-disabled={disabled || undefined}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

// ─── Trigger ─────────────────────────────────────────────────────────────────

const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  function AccordionTrigger({ children, onClick, onKeyDown, ...props }, ref) {
    const { value, isExpanded, isDisabled, triggerId, contentId } =
      useAccordionItemContext("Accordion.Trigger");
    const { toggle } = useAccordionContext("Accordion.Trigger");

    return (
      <button
        ref={ref}
        id={triggerId}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        aria-disabled={isDisabled || undefined}
        data-prism="accordion-trigger"
        data-expanded={isExpanded || undefined}
        onClick={(e) => {
          if (!isDisabled) toggle(value);
          onClick?.(e);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key === Keys.Enter || e.key === Keys.Space) {
            e.preventDefault();
            if (!isDisabled) toggle(value);
          }
        }}
        {...props}
      >
        <span data-prism="accordion-trigger-text">{children}</span>
        <span data-prism="accordion-trigger-icon" aria-hidden="true">
          ▾
        </span>
      </button>
    );
  }
);

// ─── Content ─────────────────────────────────────────────────────────────────

/**
 * Unmounts when closed so queryByText / getByText work correctly in tests
 * and closed content is fully removed from the accessibility tree.
 */
const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  function AccordionContent({ children, ...props }, ref) {
    const { isExpanded, triggerId, contentId } = useAccordionItemContext("Accordion.Content");

    // Fully unmount when closed — keeps DOM clean and tests reliable
    if (!isExpanded) return null;

    return (
      <div
        ref={ref}
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        data-prism="accordion-content"
        data-expanded={true}
        {...props}
      >
        <div data-prism="accordion-content-inner">{children}</div>
      </div>
    );
  }
);

// ─── Namespace export ─────────────────────────────────────────────────────────

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
};
