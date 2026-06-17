// ─── Phase 1 ──────────────────────────────────────────────────────────────────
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

// ─── Phase 2 ──────────────────────────────────────────────────────────────────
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

// ─── Phase 3 ──────────────────────────────────────────────────────────────────
export { Badge } from "./components/Badge";
export type { BadgeProps, BadgeVariant, BadgeSize } from "./components/Badge";
export { Progress } from "./components/Progress";
export type { ProgressProps } from "./components/Progress";
export { Slider } from "./components/Slider";
export type { SliderProps, SliderValue } from "./components/Slider";
export { Spinner } from "./components/Spinner";
export type { SpinnerProps, SpinnerSize, SpinnerVariant } from "./components/Spinner";
export { Avatar, AvatarGroup } from "./components/Avatar";
export type { AvatarProps, AvatarGroupProps, AvatarSize, AvatarShape } from "./components/Avatar";
export { Separator } from "./components/Separator";
export type { SeparatorProps } from "./components/Separator";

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
