"use client";
import { useCopy } from "@/hooks/use-copy";
import { cn } from "@/lib/utils";

type CodeBlockProps = {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
};

export function CodeBlock({
  code,
  language = "tsx",
  filename,
  className,
}: CodeBlockProps) {
  const { copied, copy } = useCopy();

  return (
    <div
      className={cn(
        "group relative rounded-xl overflow-hidden border border-[var(--border)] my-5",
        className,
      )}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2">
        <div className="flex items-center gap-3">
          {/* Traffic lights */}
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400 dark:bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-400 dark:bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-400 dark:bg-green-500" />
          </div>
          <span className="text-xs text-[var(--text-muted)] font-mono">
            {filename ?? language}
          </span>
        </div>
        <button
          onClick={() => copy(code)}
          aria-label="Copy code"
          className={cn(
            "flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all",
            "border border-transparent",
            copied
              ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)] hover:border-[var(--border)]",
          )}
        >
          {copied ? (
            <>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code */}
      <div className="bg-[#0d1117] dark:bg-[#0a0a0f] overflow-x-auto">
        <pre className="p-4 text-sm leading-relaxed">
          <code className="text-[#e6edf3] font-mono">{code}</code>
        </pre>
      </div>
    </div>
  );
}
