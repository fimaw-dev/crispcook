import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";
import { getPagesData } from "@/lib/cms";
import { parseSimpleMarkdown } from "@/lib/markdown";

const title = "About";
const description = `Learn about ${site.name} — a free collection of cooking, baking and nutrition calculators built to help home cooks and health-conscious people every day.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/about",
    images: [{ url: `${site.url}/opengraph-image` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
    images: [`${site.url}/opengraph-image`],
  },
};

export default async function AboutPage() {
  const pages = await getPagesData();
  const page = pages.about || {
    title: `About ${site.name}`,
    subtitle: "Free, accurate tools for everyone who cooks and cares about what they eat.",
    content: "Content not loaded yet."
  };

  const html = parseSimpleMarkdown(page.content);

  return (
    <ContentPage title={page.title} subtitle={page.subtitle}>
      <div 
        className="prose-tool max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </ContentPage>
  );
}
