"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Preview({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex min-h-32 flex-wrap items-center justify-center gap-3 rounded-xl border border-[var(--border)]",
        "bg-[var(--bg-subtle)] p-8 my-5",
        "bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ComponentPreview({
  preview,
  code,
  className,
}: {
  preview: React.ReactNode;
  code: string;
  className?: string;
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview");

  return (
    <div
      className={cn(
        "my-6 rounded-xl border border-[var(--border)] overflow-hidden",
        className,
      )}
    >
      {/* Tab bar */}
      <div
        className="flex items-center gap-1 px-3 py-2 border-b border-[var(--border)]"
        style={{ backgroundColor: "var(--bg-subtle)" }}
      >
        {(["preview", "code"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={
              tab === t
                ? {
                    backgroundColor: "var(--surface)",
                    color: "var(--text-primary)",
                    boxShadow:
                      "0 1px 3px rgba(0,0,0,0.1), 0 0 0 1px var(--border)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--text-muted)",
                  }
            }
            className="rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-all hover:text-[var(--text-secondary)]"
          >
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      {tab === "preview" ? (
        <div className="flex min-h-36 flex-wrap items-center justify-center gap-3 bg-[var(--bg-subtle)] p-8 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]">
          {preview}
        </div>
      ) : (
        <div className="bg-[#0d1117] dark:bg-[#0a0a0f] overflow-x-auto">
          <pre className="p-4 text-sm leading-relaxed">
            <code className="text-[#e6edf3] font-mono">{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
