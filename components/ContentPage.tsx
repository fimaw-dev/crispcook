import { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function ContentPage({
  title,
  subtitle,
  updated,
  children,
}: {
  title: string;
  subtitle?: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="container-page py-8">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: title, href: "#" }]} />
      <header className="mt-4 max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h1>
        {subtitle ? <p className="mt-3 text-lg text-ink-600">{subtitle}</p> : null}
        {updated ? <p className="mt-2 text-sm text-ink-400">Last updated: {updated}</p> : null}
      </header>
      <div className="prose-tool mt-8 max-w-3xl">{children}</div>
    </div>
  );
}
