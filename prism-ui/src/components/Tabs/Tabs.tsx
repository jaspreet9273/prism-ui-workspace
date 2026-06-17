import React, { createContext, forwardRef, useContext, useId, useRef } from "react";
import { useControllableState } from "../../hooks/useControllableState";
import { Keys } from "../../utils/dom";

// ─── Context ─────────────────────────────────────────────────────────────────

type TabsContextValue = {
  activeTab: string;
  setActiveTab: (id: string) => void;
  tabIds: Map<string, string>;
  panelIds: Map<string, string>;
  registerTab: (value: string, tabId: string, panelId: string) => void;
  orientation: "horizontal" | "vertical";
  activation: "automatic" | "manual";
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error(`[PrismUI] <${component}> must be inside <Tabs.Root>`);
  return ctx;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export type TabsRootProps = {
  /** Controlled active tab value. */
  value?: string;
  /** Default active tab for uncontrolled usage. */
  defaultValue?: string;
  /** Called when active tab changes. */
  onChange?: (value: string) => void;
  /** Tab orientation. @default "horizontal" */
  orientation?: "horizontal" | "vertical";
  /**
   * "automatic" — tab activates on arrow key focus.
   * "manual"    — tab activates only on Enter/Space.
   * @default "automatic"
   */
  activation?: "automatic" | "manual";
  children: React.ReactNode;
};

export type TabListProps = React.HTMLAttributes<HTMLDivElement>;

export type TabProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Unique value identifying this tab. */
  value: string;
  /** Disables this individual tab. */
  disabled?: boolean;
  children: React.ReactNode;
};

export type TabPanelProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Must match the value of the corresponding Tab. */
  value: string;
  children: React.ReactNode;
};

// ─── Root ─────────────────────────────────────────────────────────────────────

function TabsRoot({
  value: controlledValue,
  defaultValue = "",
  onChange,
  orientation = "horizontal",
  activation = "automatic",
  children,
}: TabsRootProps) {
  const tabIds = useRef(new Map<string, string>());
  const panelIds = useRef(new Map<string, string>());

  const [activeTab, setActiveTab] = useControllableState({
    value: controlledValue,
    defaultValue,
    onChange,
  });

  function registerTab(value: string, tabId: string, panelId: string) {
    tabIds.current.set(value, tabId);
    panelIds.current.set(value, panelId);
  }

  return (
    <TabsContext.Provider
      value={{
        activeTab,
        setActiveTab,
        tabIds: tabIds.current,
        panelIds: panelIds.current,
        registerTab,
        orientation,
        activation,
      }}
    >
      <div data-prism="tabs-root" data-orientation={orientation}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

// ─── TabList ──────────────────────────────────────────────────────────────────

/**
 * Container for Tab buttons. Handles arrow key navigation.
 *
 * ### Keyboard
 * - `ArrowRight` / `ArrowDown` — next tab
 * - `ArrowLeft`  / `ArrowUp`   — previous tab
 * - `Home` — first tab
 * - `End`  — last tab
 */
const TabList = forwardRef<HTMLDivElement, TabListProps>(function TabList(
  { children, onKeyDown, ...props },
  ref
) {
  const { orientation, activation, setActiveTab } = useTabsContext("Tabs.List");

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(e);

    const tabs = Array.from(
      (e.currentTarget as HTMLDivElement).querySelectorAll<HTMLButtonElement>(
        "[data-prism='tab']:not([disabled])"
      )
    );
    const currentIdx = tabs.findIndex((t) => t === document.activeElement);
    if (currentIdx === -1) return;

    const isHorizontal = orientation === "horizontal";
    const nextKey = isHorizontal ? Keys.ArrowRight : Keys.ArrowDown;
    const prevKey = isHorizontal ? Keys.ArrowLeft : Keys.ArrowUp;

    let targetIdx = currentIdx;

    if (e.key === nextKey) targetIdx = (currentIdx + 1) % tabs.length;
    else if (e.key === prevKey) targetIdx = (currentIdx - 1 + tabs.length) % tabs.length;
    else if (e.key === Keys.Home) targetIdx = 0;
    else if (e.key === Keys.End) targetIdx = tabs.length - 1;
    else return;

    e.preventDefault();
    tabs[targetIdx]?.focus();

    if (activation === "automatic") {
      const value = tabs[targetIdx]?.getAttribute("data-value");
      if (value) setActiveTab(value);
    }
  }

  return (
    <div
      ref={ref}
      role="tablist"
      aria-orientation={orientation}
      data-prism="tabs-list"
      data-orientation={orientation}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </div>
  );
});

// ─── Tab ─────────────────────────────────────────────────────────────────────

/**
 * Individual tab trigger button.
 *
 * ### Accessibility
 * - `role="tab"`
 * - `aria-selected` reflects active state
 * - `aria-controls` points to the panel
 * - Focusable via roving tabindex
 */
const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { value, disabled = false, children, onClick, ...props },
  ref
) {
  const reactId = useId();
  const tabId = `prism-tab-${reactId}`;
  const panelId = `prism-panel-${reactId}`;

  const { activeTab, setActiveTab, registerTab } = useTabsContext("Tabs.Tab");

  React.useLayoutEffect(() => {
    registerTab(value, tabId, panelId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const isActive = activeTab === value;

  return (
    <button
      ref={ref}
      id={tabId}
      role="tab"
      type="button"
      aria-selected={isActive}
      aria-controls={panelId}
      aria-disabled={disabled || undefined}
      tabIndex={isActive ? 0 : -1}
      data-prism="tab"
      data-value={value}
      data-active={isActive || undefined}
      data-disabled={disabled || undefined}
      onClick={(e) => {
        if (!disabled) setActiveTab(value);
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </button>
  );
});

// ─── TabPanel ─────────────────────────────────────────────────────────────────

/**
 * Content panel associated with a Tab.
 * Hidden when its tab is not active.
 */
const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(function TabPanel(
  { value, children, ...props },
  ref
) {
  const reactId = useId();
  const panelId = `prism-panel-${reactId}`;

  const { activeTab, tabIds } = useTabsContext("Tabs.Panel");
  const isActive = activeTab === value;
  const tabId = tabIds.get(value);

  if (!isActive) return null;

  return (
    <div
      ref={ref}
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      data-prism="tab-panel"
      data-value={value}
      {...props}
    >
      {children}
    </div>
  );
});

// ─── Namespace export ─────────────────────────────────────────────────────────

/**
 * Composable Tabs system.
 *
 * ```tsx
 * <Tabs.Root defaultValue="preview">
 *   <Tabs.List>
 *     <Tabs.Tab value="preview">Preview</Tabs.Tab>
 *     <Tabs.Tab value="code">Code</Tabs.Tab>
 *   </Tabs.List>
 *   <Tabs.Panel value="preview">...</Tabs.Panel>
 *   <Tabs.Panel value="code">...</Tabs.Panel>
 * </Tabs.Root>
 * ```
 */
export const Tabs = {
  Root: TabsRoot,
  List: TabList,
  Tab: Tab,
  Panel: TabPanel,
};
