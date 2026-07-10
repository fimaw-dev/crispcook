### Task 4: LocalStorage Favorites Context

**Files:**
- Create: `lib/FavoritesContext.tsx`
- Modify: `app/layout.tsx`
- Modify: `components/layout/Header.tsx`
- Create: `components/FavoriteButton.tsx`
- Modify: `app/tools/[slug]/page.tsx`

- [x] **Step 1: Create `FavoritesContext.tsx`**
```tsx
"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface FavoritesCtx {
  favorites: string[];
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
  mounted: boolean;
}

const FavoritesContext = createContext<FavoritesCtx | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("crispcook-favorites");
      if (stored) setFavorites(JSON.parse(stored));
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      window.localStorage.setItem("crispcook-favorites", JSON.stringify(favorites));
    }
  }, [favorites, mounted]);

  function toggleFavorite(slug: string) {
    setFavorites(prev => 
      prev.includes(slug) ? prev.filter(f => f !== slug) : [...prev, slug]
    );
  }

  function isFavorite(slug: string) {
    return favorites.includes(slug);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, mounted }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
```

- [x] **Step 2: Wrap RootLayout**
In `app/layout.tsx`, wrap everything inside `<main id="main">` with `<FavoritesProvider>`. Actually, wait! Wrap the Header and the main content!
```tsx
import { FavoritesProvider } from "@/lib/FavoritesContext";
// ...
      <body className="min-h-full flex flex-col bg-white">
        <FavoritesProvider>
          <a href="#main" className="...">Skip to content</a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </FavoritesProvider>
      </body>
```

- [x] **Step 3: Add `FavoriteButton` Component**
Create `components/FavoriteButton.tsx`:
```tsx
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
```

- [x] **Step 4: Add Dropdown to Header**
In `components/layout/Header.tsx`, add the useFavorites hook. For example, next to "Browse Tools" link.
Make sure you import useFavorites.
```tsx
import { useFavorites } from "@/lib/FavoritesContext";
// ...
export function Header() {
// ...
  const { favorites, mounted } = useFavorites();
  const hasFavs = mounted && favorites.length > 0;
// ...
          {hasFavs && (
            <div className="relative group ml-2 mt-1 md:mt-0">
              <span className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-amber-600 hover:bg-amber-50">
                ★ Favorites ({favorites.length})
              </span>
              <div className="absolute right-0 top-full hidden w-64 pt-2 group-hover:block z-50">
                <div className="rounded-xl border border-ink-100 bg-white p-2 shadow-lg">
                  {favorites.map(f => (
                    <Link key={f} href={`/tools/${f}`} className="block rounded-lg p-2 text-sm text-ink-700 hover:bg-brand-50 hover:text-brand-700 capitalize">
                      → {f.replace(/-/g, ' ')}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
          <Link
            href="/tools"
            className="ml-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
```

- [x] **Step 5: Apply to Tool Page**
In `app/tools/[slug]/page.tsx`, directly near the `h1` element:
```tsx
import { FavoriteButton } from "@/components/FavoriteButton";
// ...
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{tool.name}</h1>
          <FavoriteButton slug={tool.slug} />
        </div>
        <p className="mt-3 text-lg leading-relaxed text-ink-600">{tool.intro}</p>
```
