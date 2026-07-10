import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContentPage } from "@/components/ContentPage";
import { getPagesData } from "@/lib/cms";
import { parseSimpleMarkdown } from "@/lib/markdown";

const title = "Terms of Use";
const description = `The terms and conditions for using ${site.name} and its free cooking and nutrition tools.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    title: `${title} | ${site.name}`,
    description,
    url: "/terms",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
  },
};

export default async function TermsPage() {
  const pages = await getPagesData();
  const page = pages.terms || {
    title: "Terms of Use",
    subtitle: `The terms and conditions for using ${site.name} and its free cooking and nutrition tools.`,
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
