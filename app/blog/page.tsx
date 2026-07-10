import Link from "next/link";
import type { Metadata } from "next";
import { getBlogData } from "@/lib/cms";
import { AdSlot } from "@/components/AdSlot";
import { site } from "@/lib/site";

const title = "CrispCook Blog";
const description = "Articles, explainers, and practical guides for cooking, kitchen workflow, and nutrition topics.";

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

export default async function BlogIndexPage() {
  const data = await getBlogData();
  const posts = data.posts.filter((post) => post.published);
  const categories = data.categories;

  return (
    <div className="container-page py-10">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-ink-900">CrispCook Blog</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-600">
          Practical articles that explain kitchen math, recipe planning, nutrition formulas, and the reasoning behind the
          tools on this site.
        </p>
      </header>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div key={category.id} className="rounded-2xl border border-ink-100 bg-ink-50 p-5">
            <h2 className="text-lg font-semibold text-ink-900">{category.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{category.description}</p>
          </div>
        ))}
      </section>

      {/* Ad slot inside the blog index */}
      <AdSlot slot={site.ads.categoryBannerSlot} />

      <section className="mt-12 grid gap-6">
        {posts.map((post) => (
          <article key={post.id} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-ink-500">{post.category}</p>
            <h2 className="mt-2 text-2xl font-bold text-ink-900">
              <Link href={`/blog/${post.slug}`} className="hover:text-brand-700">
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">{post.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-ink-500">
              <span>By {post.author}</span>
              <span>{post.updatedAt}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
