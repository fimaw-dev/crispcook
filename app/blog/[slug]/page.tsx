import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogData, getPublishedPostBySlug } from "@/lib/cms";
import { parseSimpleMarkdown } from "@/lib/markdown";
import { AdSlot } from "@/components/AdSlot";
import { site } from "@/lib/site";
import { PrintButton } from "@/components/PrintButton";

export async function generateStaticParams() {
  const data = await getBlogData();
  return data.posts.filter((post) => post.published).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;

  return {
    title,
    description,
    keywords: post.seoKeywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const html = parseSimpleMarkdown(post.content);

  return (
    <article className="container-page py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/blog" className="text-sm font-medium text-brand-700 hover:underline">
          ← Back to blog
        </Link>
        <header className="mt-4 border-b border-ink-100 pb-6">
          <p className="text-sm text-ink-500">{post.category}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-ink-900">{post.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">{post.excerpt}</p>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex flex-wrap gap-3 text-sm text-ink-500">
              <span>By {post.author}</span>
              <span>Updated {post.updatedAt}</span>
            </div>
            <PrintButton />
          </div>
        </header>

        {/* Dynamic Ad Placement in single post */}
        <AdSlot slot={site.ads.toolInlineSlot} />

        <div
          className="prose-tool mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {/* Bottom Ad Slot in single post */}
        <AdSlot slot={site.ads.toolSidebarSlot} />
      </div>
    </article>
  );
}
