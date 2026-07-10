import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { tools, getTool, getCategory, relatedTools, seoTitle } from "@/lib/tools";
import { ToolRenderer } from "@/components/tools/registry";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { AdSlot } from "@/components/AdSlot";
import { PrintButton } from "@/components/PrintButton";
import { FavoriteButton } from "@/components/FavoriteButton";

interface Props {
  params: Promise<{ slug: string }>;
}

// Build every tool page at compile time (Static Site Generation).
export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  const url = `/tools/${tool.slug}`;
  const title = seoTitle(tool);
  return {
    title,
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: tool.description,
      url,
      images: [{ url: tool.ogImage ? `${site.url}${tool.ogImage}` : `${site.url}/opengraph-image` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: tool.description,
      images: [tool.ogImage ? `${site.url}${tool.ogImage}` : `${site.url}/opengraph-image`],
    },
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const category = getCategory(tool.category);
  const related = relatedTools(tool);

  // Structured data: SoftwareApplication (the tool) + FAQPage (the Q&A).
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    url: `${site.url}/tools/${tool.slug}`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article className="container-page py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: category.name, href: `/category/${category.slug}` },
          { name: tool.name, href: `/tools/${tool.slug}` },
        ]}
      />

      <header className="mt-4 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-3xl">{tool.icon}</span>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            {category.icon} {category.name}
          </span>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{tool.name}</h1>
          <FavoriteButton slug={tool.slug} />
        </div>
        <p className="mt-3 text-lg leading-relaxed text-ink-600">{tool.intro}</p>
        <PrintButton />
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {/* The interactive calculator */}
          <section className="card p-5 sm:p-6" aria-label={`${tool.name} tool`}>
            <ToolRenderer slug={tool.slug} />
          </section>

          <AdSlot slot={site.ads?.toolInlineSlot} className="lg:hidden" />

          {/* Editorial content for depth + SEO + AdSense content requirements */}
          <div className="prose-tool mt-8 max-w-none">
            {tool.category === "nutrition" ? (
              <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900 not-prose">
                <h2 className="text-base font-semibold text-amber-950">Important note for nutrition and health calculators</h2>
                <p className="mt-2">
                  These results are estimates for general informational use only. They are not a diagnosis and do not replace
                  medical, nutrition, or treatment advice from a qualified professional.
                </p>
              </section>
            ) : null}
            {tool.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </section>
            ))}

            <h2>Frequently asked questions</h2>
          </div>
          <Faq items={tool.faqs} />

          <AdSlot slot={site.ads?.toolSidebarSlot} />
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-ink-900">Related tools</h2>
            <ul className="mt-3 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/tools/${r.slug}`} className="flex items-center gap-3 text-sm text-ink-600 hover:text-brand-700">
                    <span className="text-lg">{r.icon}</span>
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <AdSlot slot={site.ads?.toolSidebarSlot} className="hidden lg:block" format="vertical" />
        </aside>
      </div>
    </article>
  );
}
