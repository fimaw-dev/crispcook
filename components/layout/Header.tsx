"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";
import { categories } from "@/lib/tools";
import { useFavorites } from "@/lib/FavoritesContext";

const nav = [
  { href: "/tools", label: "All Tools" },
  ...categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { favorites, mounted } = useFavorites();
  const hasFavs = mounted && favorites.length > 0;

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink-900" onClick={() => setOpen(false)}>
          {site.logoUrl ? (
            <img src={site.logoUrl} alt={site.name} className="h-9 w-9 object-contain" />
          ) : (
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-lg text-white shadow-sm">
              {site.logoText || "🍳"}
            </span>
          )}
          <span className="text-lg tracking-tight">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  "rounded-lg px-3 py-2 text-sm font-medium transition " +
                  (active ? "text-brand-700" : "text-ink-600 hover:bg-ink-50 hover:text-ink-900")
                }
              >
                {item.label}
              </Link>
            );
          })}
          {hasFavs && (
            <div className="relative group ml-2 mt-1 md:mt-0">
              <span className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-amber-600 hover:bg-amber-50">
                ★ Favorites ({favorites.length})
              </span>
              <div className="absolute right-0 top-full hidden w-64 pt-2 group-hover:block z-50">
                <div className="rounded-xl border border-ink-100 bg-white p-2 shadow-lg">
                  {favorites.map(f => (
                    <Link key={f} href={`/tools/${f}`} className="block rounded-lg p-2 text-sm text-ink-700 hover:bg-brand-50 hover:text-brand-700 capitalize">
                      → {f.replace(/-/g, ' ')}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
          <Link
            href="/tools"
            className="ml-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            Browse Tools
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="text-ink-700">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {open ? (
        <nav className="border-t border-ink-100 bg-white md:hidden">
          <div className="container-page flex flex-col py-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
