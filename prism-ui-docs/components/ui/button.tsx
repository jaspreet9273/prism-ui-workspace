"use client";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type Variant = "default" | "outline" | "ghost" | "link";
type Size    = "sm" | "md" | "lg" | "icon";

const variantCls: Record<Variant, string> = {
  default: "bg-brand-600 text-white shadow-sm hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600",
  outline: "border border-[var(--border)] bg-transparent hover:bg-[var(--bg-muted)] text-[var(--text-primary)]",
  ghost:   "hover:bg-[var(--bg-muted)] text-[var(--text-secondary)]",
  link:    "underline-offset-4 hover:underline text-brand-600 dark:text-brand-400 p-0 h-auto",
};

const sizeCls: Record<Size, string> = {
  sm:   "h-8 px-3 text-xs rounded-md",
  md:   "h-9 px-4 text-sm rounded-lg",
  lg:   "h-10 px-5 text-sm rounded-lg",
  icon: "h-9 w-9 rounded-lg",
};

export function Btn({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        variantCls[variant],
        sizeCls[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
