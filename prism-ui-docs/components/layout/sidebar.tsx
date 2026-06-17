"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/navigation";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BadgeVariant } from "@/types";

function getBadgeVariant(badge: string): BadgeVariant {
  if (badge === "New") return "new";
  if (badge === "Stable") return "stable";
  if (badge === "Beta") return "beta";
  return "default";
}

function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-0.5">
      {navigation.map((section) => {
        if (section.isGroup) {
          return (
            <div key={section.title} className="pt-5 first:pt-1">
              <div className="flex items-center gap-2.5 px-2 pb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-primary)]">
                  {section.title}
                </span>
                <div className="flex-1 h-px bg-[var(--border)]" />
              </div>
            </div>
          );
        }

        if (section.indent) {
          return (
            <div key={section.title} className="pt-3 pl-3">
              <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-all",
                          active
                            ? "bg-brand-50 text-brand-700 font-medium dark:bg-brand-950 dark:text-brand-300"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]",
                        )}
                      >
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant={getBadgeVariant(item.badge)}
                            className="text-[9px] px-1.5 py-0"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        }

        return (
          <div key={section.title} className="pt-4 first:pt-0">
            <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-all",
                        active
                          ? "bg-brand-50 text-brand-700 font-medium dark:bg-brand-950 dark:text-brand-300"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]",
                      )}
                    >
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge
                          variant={getBadgeVariant(item.badge)}
                          className="text-[9px] px-1.5 py-0"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close on route change
  const pathname = usePathname();
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    if (mobileOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      {/* ── Desktop ─────────────────────────────────────────────────── */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--bg)] sticky top-14 h-[calc(100vh-3.5rem)]">
        {/* Scrollable nav area */}
        <div className="flex-1 overflow-y-auto px-4 py-5">
          {/* Logo */}
          <Link href="/" className="mb-7 flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 text-sm font-bold text-white shadow-sm group-hover:shadow-md transition-shadow">
              P
            </div>
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)] leading-none">
                PrismUI
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">v1.0.0</p>
            </div>
          </Link>
          <NavContent />
        </div>

        {/* Pinned bottom */}
        <div className="shrink-0 border-t border-[var(--border)] p-4">
          <div className="rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] px-3 py-2.5">
            <p className="text-xs font-semibold text-[var(--text-primary)] mb-0.5">
              Phase 4 coming
            </p>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              DatePicker, Command Palette, Combobox.
            </p>
          </div>
        </div>
      </aside>

      {/* ── Mobile trigger ──────────────────────────────────────────── */}
      <button
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation"
        aria-expanded={mobileOpen}
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center",
          "rounded-full bg-brand-600 text-white shadow-lg transition-all md:hidden",
          "hover:bg-brand-700 hover:scale-105 active:scale-95",
          mobileOpen && "opacity-0 pointer-events-none",
        )}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* ── Mobile drawer ───────────────────────────────────────────── */}
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden transition-opacity duration-200",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[var(--bg)] shadow-2xl md:hidden",
          "transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3.5">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 text-xs font-bold text-white shadow-sm">
              P
            </div>
            <span className="text-sm font-bold text-[var(--text-primary)]">
              PrismUI
            </span>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
              "text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]",
            )}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Scrollable nav */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <NavContent onNavigate={() => setMobileOpen(false)} />
        </div>
      </div>
    </>
  );
}
