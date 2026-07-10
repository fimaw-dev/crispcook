import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";
import { getPagesData } from "@/lib/cms";
import { parseSimpleMarkdown } from "@/lib/markdown";

const title = "Privacy Policy";
const description = `How ${site.name} handles data, cookies and advertising. Our calculators run in your browser and we do not store the values you enter.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/privacy-policy",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default async function PrivacyPage() {
  const pages = await getPagesData();
  const page = pages["privacy-policy"] || {
    title: "Privacy Policy",
    subtitle: `How ${site.name} handles data, cookies and advertising.`,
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
