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
