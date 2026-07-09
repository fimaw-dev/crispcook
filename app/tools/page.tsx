import type { Metadata } from "next";
import { site } from "@/lib/site";
import { tools, categories } from "@/lib/tools";
import { ToolsBrowser } from "@/components/ToolsBrowser";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "All Cooking, Kitchen & Nutrition Calculators",
  description:
    "Browse all 30 free CrispCook calculators and converters for cooking, baking and healthy nutrition — recipe scaling, calories, macros, measurements and more.",
  alternates: { canonical: "/tools" },
  openGraph: {
    type: "website",
    title: "All Cooking, Kitchen & Nutrition Calculators",
    description:
      "Browse all 30 free CrispCook calculators and converters for cooking, baking and healthy nutrition — recipe scaling, calories, macros, measurements and more.",
    url: "/tools",
    images: [{ url: `${site.url}/opengraph-image` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "All Cooking, Kitchen & Nutrition Calculators",
    description:
      "Browse all 30 free CrispCook calculators and converters for cooking, baking and healthy nutrition — recipe scaling, calories, macros, measurements and more.",
    images: [`${site.url}/opengraph-image`],
  },
};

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
      <AdSlot />
    </div>
  );
}
