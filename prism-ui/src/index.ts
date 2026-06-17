// ─── Phase 1 Components ───────────────────────────────────────────────────────

export { Button } from "./components/Button";
export type { ButtonProps, ButtonVariant, ButtonSize } from "./components/Button";

export { Input } from "./components/Input";
export type { InputProps, InputSize, InputVariant } from "./components/Input";

export { Modal } from "./components/Modal";
export type {
  ModalRootProps,
  ModalContentProps,
  ModalTitleProps,
  ModalDescriptionProps,
  ModalCloseProps,
  ModalTriggerProps,
  ModalBackdropProps,
} from "./components/Modal";

export { Tooltip } from "./components/Tooltip";
export type {
  TooltipRootProps,
  TooltipTriggerProps,
  TooltipContentProps,
  TooltipPlacement,
} from "./components/Tooltip";

export { Select } from "./components/Select";
export type {
  SelectRootProps,
  SelectTriggerProps,
  SelectContentProps,
  SelectItemProps,
  SelectLabelProps,
  SelectOption,
} from "./components/Select";

// ─── Phase 2 Components ───────────────────────────────────────────────────────

export { Checkbox, CheckboxGroup } from "./components/Checkbox";
export type { CheckboxProps, CheckboxGroupProps } from "./components/Checkbox";

export { Radio, RadioGroup } from "./components/Radio";
export type { RadioProps, RadioGroupProps } from "./components/Radio";

export { Switch } from "./components/Switch";
export type { SwitchProps } from "./components/Switch";

export { Tabs } from "./components/Tabs";
export type { TabsRootProps, TabListProps, TabProps, TabPanelProps } from "./components/Tabs";

export { Accordion } from "./components/Accordion";
export type {
  AccordionRootProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
} from "./components/Accordion";

export { Popover } from "./components/Popover";
export type {
  PopoverRootProps,
  PopoverTriggerProps,
  PopoverContentProps,
  PopoverCloseProps,
  PopoverPlacement,
} from "./components/Popover";

export { ToastProvider, useToast } from "./components/Toast";
export type {
  ToastProviderProps,
  ToastItem,
  ToastVariant,
  ToastPosition,
} from "./components/Toast";

// ─── Theming ──────────────────────────────────────────────────────────────────

export {
  PrismProvider,
  usePrismTheme,
  createTheme,
  defaultTheme,
  oceanTheme,
  roseTheme,
  emeraldTheme,
  builtInThemes,
  tokensToCss,
  tokensToCssVars,
  CSS_VAR_MAP,
} from "./theme";

export type {
  PrismProviderProps,
  CreateThemeOptions,
  PrismTheme,
  SemanticTokens,
  PrimitiveTokens,
  ColorScale,
} from "./theme";

// ─── Hooks ────────────────────────────────────────────────────────────────────

export { useControllableState } from "./hooks/useControllableState";
export { useId } from "./hooks/useId";
export { useOutsideClick } from "./hooks/useOutsideClick";
export { useFocusTrap } from "./hooks/useFocusTrap";
export { useEscapeKey } from "./hooks/useEscapeKey";

// ─── Utilities ────────────────────────────────────────────────────────────────

export { mergeRefs } from "./utils/mergeRefs";
export { getFocusableElements, trapFocus, Keys } from "./utils/dom";
export type { PolymorphicProps } from "./utils/polymorphic";
