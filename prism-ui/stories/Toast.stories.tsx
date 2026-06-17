import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { ToastProvider, useToast } from "../src/components/Toast";

const meta = { title: "Phase 2/Toast", tags: ["autodocs"] } satisfies Meta;
export default meta;

function ToastDemo() {
  const { toast } = useToast();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {(["default", "success", "error", "warning", "info"] as const).map((variant) => (
        <button
          key={variant}
          onClick={() => toast({
            title: `${variant.charAt(0).toUpperCase() + variant.slice(1)} toast`,
            description: "This is a notification message.",
            variant,
          })}
        >
          {variant}
        </button>
      ))}
    </div>
  );
}

export const Default: StoryObj = {
  render: () => (
    <ToastProvider position="bottom-right" container={null}>
      <ToastDemo />
    </ToastProvider>
  ),
};

export const TopCenter: StoryObj = {
  render: () => (
    <ToastProvider position="top-center" container={null}>
      <ToastDemo />
    </ToastProvider>
  ),
};
