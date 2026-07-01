import type { Faq as FaqItem } from "@/lib/tools";

/** Accessible FAQ accordion using native <details> — zero JS, SEO-friendly. */
export function Faq({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="card group p-0">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-medium text-ink-900">
            {f.q}
            <span className="text-ink-400 transition group-open:rotate-45">+</span>
          </summary>
          <div className="px-4 pb-4 text-sm leading-relaxed text-ink-600">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
