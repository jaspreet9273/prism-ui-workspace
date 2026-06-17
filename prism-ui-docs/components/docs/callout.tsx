import { cn } from "@/lib/utils";

type CalloutVariant = "info" | "warning" | "tip" | "danger";

const styles: Record<CalloutVariant, { wrapper: string; icon: string }> = {
  info:    { wrapper: "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/50",    icon: "ℹ️" },
  tip:     { wrapper: "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/50", icon: "💡" },
  warning: { wrapper: "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/50",  icon: "⚠️" },
  danger:  { wrapper: "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/50",      icon: "🚨" },
};

export function Callout({
  variant = "info",
  title,
  children,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}) {
  const s = styles[variant];
  return (
    <div className={cn("my-5 flex gap-3 rounded-xl border p-4", s.wrapper)}>
      <span className="text-base leading-relaxed">{s.icon}</span>
      <div className="text-sm leading-relaxed text-[var(--text-secondary)]">
        {title && <p className="font-semibold text-[var(--text-primary)] mb-1">{title}</p>}
        {children}
      </div>
    </div>
  );
}
