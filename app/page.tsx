import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { categories, featuredTools, toolsByCategory, tools } from "@/lib/tools";
import { ToolCard } from "@/components/ToolCard";
import { AdSlot } from "@/components/AdSlot";

const title = "Free Cooking, Kitchen & Nutrition Calculators";
const description = "Use free cooking, baking, kitchen and nutrition calculators to scale recipes, convert measurements, estimate calories, plan macros and solve everyday food-prep math faster.";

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

export default function Home() {
  const featured = featuredTools();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="container-page py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
              🍳 {tools.length} practical cooking, kitchen & nutrition tools
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Everyday cooking math, nutrition checks and kitchen conversions in one place
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">
              Use fast, browser-based calculators to scale recipes, convert measurements, estimate calories and macros, and
              handle common kitchen decisions without spreadsheets, apps or sign-ups.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/tools"
                className="w-full rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:w-auto"
              >
                Browse all tools
              </Link>
              <Link
                href="/category/nutrition"
                className="w-full rounded-xl border border-ink-200 bg-white px-6 py-3 font-semibold text-ink-700 transition hover:bg-ink-50 sm:w-auto"
              >
                Nutrition calculators
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-500">
              <span>✓ 100% free</span>
              <span>✓ No account required</span>
              <span>✓ Works on any device</span>
              <span>✓ Private — runs in your browser</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-14">
        <div className="grid gap-5 sm:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="text-4xl">{c.icon}</div>
              <h2 className="mt-3 text-xl font-bold text-ink-900 group-hover:text-brand-700">{c.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{c.description}</p>
              <span className="mt-4 text-sm font-medium text-brand-700">{toolsByCategory(c.id).length} tools →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured tools */}
      <section className="container-page py-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">Most popular tools</h2>
            <p className="mt-2 text-ink-500">The calculators home cooks reach for most.</p>
          </div>
          <Link href="/tools" className="hidden text-sm font-medium text-brand-700 hover:underline sm:block">
            View all {tools.length} →
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <ToolCard key={t.slug} tool={t} />
          ))}
        </div>
      </section>

      <div className="container-page">
        <AdSlot slot={site.ads?.homepageBannerSlot} />
      </div>

      {/* Value props */}
      <section className="bg-ink-50 py-16">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">Why home cooks love CrispCook</h2>
            <p className="mt-3 text-ink-500">Built for accuracy, speed and everyday usefulness.</p>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "🎯",
                title: "Formula-based results",
                body: "Each tool is designed around a specific kitchen or nutrition task so you can get a quick estimate without doing the math by hand.",
              },
              {
                icon: "⚡",
                title: "Instant in-browser tools",
                body: "Calculations happen immediately in your browser, which keeps the experience fast on mobile, tablet and desktop.",
              },
              {
                icon: "🔒",
                title: "Private by default",
                body: "Your inputs stay on your device. Most tools do not require an account, download or server-side submission.",
              },
              {
                icon: "📚",
                title: "Clear limitations",
                body: "Where a tool gives only an estimate — especially in nutrition and health topics — we explain that clearly so you know how to use the result responsibly.",
              },
            ].map((f) => (
              <div key={f.title} className="text-center sm:text-left">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-white text-2xl shadow-sm sm:mx-0">{f.icon}</div>
                <h3 className="mt-4 font-semibold text-ink-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16">
        <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 px-8 py-12 text-center text-white sm:px-16">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to cook smarter?</h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-50">
            Explore the full collection of free cooking, baking and nutrition tools — bookmark your favorites.
          </p>
          <Link
            href="/tools"
            className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            Explore all tools
          </Link>
        </div>
      </section>
    </>
  );
}
