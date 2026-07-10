import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";
import { getPagesData } from "@/lib/cms";
import { parseSimpleMarkdown } from "@/lib/markdown";

const title = "Disclaimer";
const description = `${site.name} tools provide estimates for general information only and are not a substitute for professional medical, dietary or food-safety advice.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/disclaimer",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default async function DisclaimerPage() {
  const pages = await getPagesData();
  const page = pages.disclaimer || {
    title: "Disclaimer",
    subtitle: `${site.name} tools provide estimates for general information only and are not a substitute for professional medical, dietary or food-safety advice.`,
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
