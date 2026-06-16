import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type Ctx = {
  slugs: string[];
  has: (s: string) => boolean;
  toggle: (s: string) => void;
  remove: (s: string) => void;
  count: number;
};
const C = createContext<Ctx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("paharsutra-wishlist");
      if (raw) setSlugs(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("paharsutra-wishlist", JSON.stringify(slugs)); } catch {}
  }, [slugs]);

  const value = useMemo<Ctx>(() => ({
    slugs,
    has: (s) => slugs.includes(s),
    toggle: (s) => setSlugs((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]),
    remove: (s) => setSlugs((p) => p.filter((x) => x !== s)),
    count: slugs.length,
  }), [slugs]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useWishlist() {
  const c = useContext(C);
  if (!c) throw new Error("useWishlist must be inside WishlistProvider");
  return c;
}
