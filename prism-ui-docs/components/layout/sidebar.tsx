"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BadgeVariant } from "@/types";

export function Sidebar() {
  const pathname = usePathname();

  function getBadgeVariant(badge: string): BadgeVariant {
    if (badge === "New") return "new";
    if (badge === "Stable") return "stable";
    if (badge === "Beta") return "beta";
    return "default";
  }

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--bg)] sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
      <div className="p-5">
        {/* Logo */}
        <Link href="/" className="mb-7 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 text-sm font-bold text-white shadow-md">
            P
          </div>
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)] leading-none">
              PrismUI
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">v1.0.0</p>
          </div>
        </Link>

        {/* Nav */}
        <nav className="space-y-5">
          {navigation.map((section) => (
            <div key={section.title}>
              <p className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-all",
                          active
                            ? "bg-brand-50 text-brand-700 font-medium dark:bg-brand-950 dark:text-brand-300"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]",
                        )}
                      >
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge variant={getBadgeVariant(item.badge)}>
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom */}
      <div className="mt-auto p-5 border-t border-[var(--border)]">
        <div className="rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] p-3">
          <p className="text-xs font-semibold text-[var(--text-primary)] mb-1">
            Phase 3 coming
          </p>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            DatePicker, Command, Combobox, Slider, Progress, Badge and more.
          </p>
        </div>
      </div>
    </aside>
  );
}
