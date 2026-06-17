import type { PropDef } from "@/types";
import { cn } from "@/lib/utils";

export function PropsTable({ props }: { props: PropDef[] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)]">
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)] w-36">Prop</th>
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Type</th>
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)] w-28">Default</th>
            <th className="px-4 py-3 text-left font-semibold text-[var(--text-primary)]">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-subtle)]">
          {props.map((prop) => (
            <tr key={prop.name} className="transition-colors hover:bg-[var(--bg-subtle)]">
              <td className="px-4 py-3 align-top">
                <code className="font-mono text-brand-600 dark:text-brand-400 text-xs font-semibold">
                  {prop.name}
                  {prop.required && <span className="ml-0.5 text-red-500">*</span>}
                </code>
              </td>
              <td className="px-4 py-3 align-top">
                <code className="font-mono text-xs text-[var(--text-secondary)] bg-[var(--bg-muted)] px-1.5 py-0.5 rounded">
                  {prop.type}
                </code>
              </td>
              <td className="px-4 py-3 align-top font-mono text-xs text-[var(--text-muted)]">
                {prop.default ?? "—"}
              </td>
              <td className="px-4 py-3 align-top text-[var(--text-secondary)] leading-relaxed">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
