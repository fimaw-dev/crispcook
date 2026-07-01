import Link from "next/link";
import { site } from "@/lib/site";

export interface Crumb {
  name: string;
  href: string;
}

/**
 * Renders a breadcrumb trail and emits matching BreadcrumbList JSON-LD, which
 * lets Google show the breadcrumb path in search results.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 ? <span className="text-ink-300">/</span> : null}
            {i === items.length - 1 ? (
              <span className="text-ink-600">{c.name}</span>
            ) : (
              <Link href={c.href} className="hover:text-brand-700">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
