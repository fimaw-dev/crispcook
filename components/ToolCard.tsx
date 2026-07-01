import Link from "next/link";
import type { Tool } from "@/lib/tools";
import { getCategory } from "@/lib/tools";

export function ToolCard({ tool }: { tool: Tool }) {
  const cat = getCategory(tool.category);
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group card flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-2xl">{tool.icon}</span>
        <div>
          <h3 className="font-semibold leading-tight text-ink-900 group-hover:text-brand-700">{tool.name}</h3>
          <span className="text-xs text-ink-400">{cat.icon} {cat.name}</span>
        </div>
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-500">{tool.description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
        Open tool
        <span className="transition group-hover:translate-x-0.5">→</span>
      </span>
    </Link>
  );
}
