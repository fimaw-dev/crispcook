import Link from "next/link";
import { site } from "@/lib/site";
import { categories, featuredTools } from "@/lib/tools";

const legal = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/cookie-policy", label: "Cookie Policy" },
];

export function Footer() {
  const year = 2026;
  const popular = featuredTools().slice(0, 6);

  return (
    <footer className="mt-16 border-t border-ink-100 bg-ink-50">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-bold text-ink-900">
            {site.logoUrl ? (
              <img src={site.logoUrl} alt={site.name} className="h-9 w-9 object-contain" />
            ) : (
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-lg text-white">
                {site.logoText || "🍳"}
              </span>
            )}
            <span className="text-lg">{site.name}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-500">
            {site.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink-900">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/category/${c.slug}`} className="text-ink-500 hover:text-brand-700">
                  {c.icon} {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tools" className="font-medium text-brand-700 hover:underline">
                View all tools →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink-900">Popular Tools</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {popular.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="text-ink-500 hover:text-brand-700">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink-900">Company</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ink-500 hover:text-brand-700">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-200/70">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-sm text-ink-500 sm:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="text-xs text-ink-400">
            Tools provide estimates for general information only — not medical or professional advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
