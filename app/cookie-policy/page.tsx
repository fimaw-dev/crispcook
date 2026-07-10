import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";
import { getPagesData } from "@/lib/cms";
import { parseSimpleMarkdown } from "@/lib/markdown";

const title = "Cookie Policy";
const description = `How ${site.name} uses cookies, including advertising cookies from Google AdSense, and how you can control them.`;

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
