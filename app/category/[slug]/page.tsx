import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { categories, toolsByCategory, type CategoryId } from "@/lib/tools";
import { ToolCard } from "@/components/ToolCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdSlot } from "@/components/AdSlot";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  const url = `/category/${cat.slug}`;
  const title = `${cat.name} Calculators & Converters`;
  return {
    title,
    description: cat.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description: cat.description,
      url,
      images: [{ url: `${site.url}/opengraph-image` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: cat.description,
      images: [`${site.url}/opengraph-image`],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const list = toolsByCategory(cat.id as CategoryId);
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${cat.name} Calculators & Converters`,
    description: cat.description,
    itemListElement: list.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${site.url}/tools/${tool.slug}`,
      name: tool.name,
    })),
  };

  return (
    <div className="container-page py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: cat.name, href: `/category/${cat.slug}` }]} />
      <header className="mt-4 max-w-2xl">
        <div className="text-4xl">{cat.icon}</div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{cat.name}</h1>
        <p className="mt-3 text-lg text-ink-600">{cat.description}</p>
      </header>
      {cat.id === "nutrition" ? (
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
          <h2 className="text-base font-semibold text-amber-950">Important note for nutrition and health tools</h2>
          <p className="mt-2">
            Results in this category are estimates for general informational use only. They do not replace medical advice,
            diagnosis, or treatment from a qualified healthcare professional.
          </p>
        </div>
      ) : null}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <ToolCard key={t.slug} tool={t} />
        ))}
      </div>
      <AdSlot />
    </div>
  );
}
