"use client";

import { useFavorites } from "@/lib/FavoritesContext";

export function FavoriteButton({ slug }: { slug: string }) {
  const { isFavorite, toggleFavorite, mounted } = useFavorites();

  if (!mounted) return null;

  const active = isFavorite(slug);

  return (
    <button
      onClick={() => toggleFavorite(slug)}
      className={`no-print flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${
        active ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100" : "border-ink-200 bg-white text-ink-600 hover:bg-ink-50"
      }`}
    >
      {active ? "★ Pinned" : "☆ Pin"}
    </button>
  );
}
