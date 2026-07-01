"use client";

import { useMemo, useState } from "react";
import type { Tool, Category, CategoryId } from "@/lib/tools";
import { ToolCard } from "./ToolCard";

export function ToolsBrowser({ tools, categories }: { tools: Tool[]; categories: Category[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return tools.filter((t) => {
      const matchCat = cat === "all" || t.category === cat;
      const matchQ =
        term === "" ||
        t.name.toLowerCase().includes(term) ||
        t.description.toLowerCase().includes(term) ||
        t.keywords.some((k) => k.toLowerCase().includes(term));
      return matchCat && matchQ;
    });
  }, [tools, q, cat]);

  const chips: { id: CategoryId | "all"; label: string; icon?: string }[] = [
    { id: "all", label: "All" },
    ...categories.map((c) => ({ id: c.id, label: c.name, icon: c.icon })),
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-ink-300">🔍</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search 30 tools…"
            aria-label="Search tools"
            className="w-full rounded-xl border border-ink-200 py-2.5 pl-9 pr-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {chips.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={
                  "rounded-full px-3.5 py-1.5 text-sm font-medium transition " +
                  (active ? "bg-brand-600 text-white" : "border border-ink-200 bg-white text-ink-600 hover:bg-ink-50")
                }
              >
                {c.icon ? `${c.icon} ` : ""}
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-sm text-ink-400">{filtered.length} tool{filtered.length === 1 ? "" : "s"}</p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-ink-400">No tools match your search. Try a different keyword.</p>
      ) : null}
    </div>
  );
}
