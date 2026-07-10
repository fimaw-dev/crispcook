import type { Metadata } from "next";
import { site } from "@/lib/site";
import { tools, categories } from "@/lib/tools";
import { ToolsBrowser } from "@/components/ToolsBrowser";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdSlot } from "@/components/AdSlot";

const title = "All Cooking, Kitchen & Nutrition Calculators";
const description = "Browse all 30 free CrispCook calculators and converters for cooking, baking and healthy nutrition — recipe scaling, calories, macros, measurements and more.";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const { site: s } = await import("@/lib/site");
  const t = typeof title !== 'undefined' ? title : (s.name || "CrispCook");
  const d = typeof description !== 'undefined' ? description : s.description;
  const p = typeof title !== 'undefined' ? "/" + t.toLowerCase().replace(/[^a-z0-9]+/g, '-') : "/";
  const fTitle = t === s.name ? t : (t + " | " + s.name);
  
  return {
    title: fTitle,
    description: d,
    alternates: { canonical: s.url + p },
    openGraph: { type: "website", title: fTitle, description: d, url: s.url + p },
    twitter: { card: "summary_large_image", title: fTitle, description: d },
  };
}

export default function ToolsPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "All Cooking, Kitchen & Nutrition Calculators",
    description:
      "Browse all CrispCook calculators and converters for cooking, baking, kitchen planning and nutrition.",
    itemListElement: tools.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${site.url}/tools/${tool.slug}`,
      name: tool.name,
    })),
  };

  return (
    <div className="container-page py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "All Tools", href: "/tools" }]} />
      <header className="mt-4 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">All Tools</h1>
        <p className="mt-3 text-lg text-ink-600">
          {tools.length} free, fast and accurate calculators for cooking, baking and healthy nutrition. No sign-up required.
        </p>
      </header>
      <div className="mt-8">
        <ToolsBrowser tools={tools} categories={categories} />
      </div>
      <AdSlot slot={site.ads?.toolsIndexSlot} />
    </div>
  );
}
