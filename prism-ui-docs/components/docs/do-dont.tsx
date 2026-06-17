import { cn } from "@/lib/utils";

export function DoDont({ items }: { items: { type: "do" | "dont"; text: string }[] }) {
  const dos   = items.filter((i) => i.type === "do");
  const donts = items.filter((i) => i.type === "dont");
  return (
    <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30 p-4">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-3">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          Do
        </p>
        <ul className="space-y-2">
          {dos.map((item, i) => (
            <li key={i} className="text-sm text-emerald-800 dark:text-emerald-300 flex gap-2">
              <span className="mt-0.5 shrink-0 text-emerald-500">•</span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30 p-4">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-red-700 dark:text-red-400 mb-3">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          {`Don't`}
        </p>
        <ul className="space-y-2">
          {donts.map((item, i) => (
            <li key={i} className="text-sm text-red-800 dark:text-red-300 flex gap-2">
              <span className="mt-0.5 shrink-0 text-red-500">•</span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
