import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";
import { getPagesData } from "@/lib/cms";
import { parseSimpleMarkdown } from "@/lib/markdown";

const title = "Cookie Policy";
const description = `How ${site.name} uses cookies, including advertising cookies from Google AdSense, and how you can control them.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/cookie-policy",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default async function CookiePolicyPage() {
  const pages = await getPagesData();
  const page = pages["cookie-policy"] || {
    title: "Cookie Policy",
    subtitle: `How ${site.name} uses cookies, including advertising cookies from Google AdSense, and how you can control them.`,
    updatedAt: "2026-06-26",
    content: "Content not loaded yet."
  };

  const html = parseSimpleMarkdown(page.content);

  return (
    <ContentPage title={page.title} updated={page.updatedAt}>
      <div 
        className="prose-tool max-w-none"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </ContentPage>
  );
}
