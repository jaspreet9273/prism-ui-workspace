import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "stable" | "beta" | "new" | "deprecated";

const variants: Record<BadgeVariant, string> = {
  default: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  stable:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  beta: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
  new: "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-400",
  deprecated: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
