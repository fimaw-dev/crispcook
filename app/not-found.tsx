import Link from "next/link";
import { featuredTools } from "@/lib/tools";

export default function NotFound() {
  const picks = featuredTools().slice(0, 4);
  return (
    <div className="container-page py-20 text-center">
      <div className="text-6xl">🍳</div>
      <h1 className="mt-4 text-3xl font-bold text-ink-900">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-500">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of our most popular tools instead.
      </p>
      <div className="mt-6 flex justify-center">
        <Link href="/tools" className="rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700">
          Browse all tools
        </Link>
      </div>
      <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
        {picks.map((t) => (
          <Link key={t.slug} href={`/tools/${t.slug}`} className="card flex items-center gap-3 p-4 text-left hover:border-brand-300">
            <span className="text-2xl">{t.icon}</span>
            <span className="font-medium text-ink-800">{t.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
