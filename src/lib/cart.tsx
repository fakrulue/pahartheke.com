import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "./products";

type CartItem = { product: Product; qty: number };
type CartCtx = {
  items: CartItem[];
  add: (p: Product, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("paharsutra-cart");
      if (raw) {
        const slugs = JSON.parse(raw) as { slug: string; qty: number }[];
        import("./products").then(({ products }) => {
          const restored: CartItem[] = [];
          for (const { slug, qty } of slugs) {
            const product = products.find((p) => p.slug === slug);
            if (product) restored.push({ product, qty });
          }
          setItems(restored);
        });
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "paharsutra-cart",
        JSON.stringify(items.map((i) => ({ slug: i.product.slug, qty: i.qty }))),
      );
    } catch {}
  }, [items]);

  const value = useMemo<CartCtx>(
    () => ({
      items,
      open,
      setOpen,
      add: (p, qty = 1) =>
        setItems((prev) => {
          const i = prev.findIndex((x) => x.product.slug === p.slug);
          if (i >= 0) {
            const next = [...prev];
            next[i] = { ...next[i], qty: next[i].qty + qty };
            return next;
          }
          return [...prev, { product: p, qty }];
        }),
      remove: (slug) => setItems((prev) => prev.filter((x) => x.product.slug !== slug)),
      setQty: (slug, qty) =>
        setItems((prev) =>
          prev
            .map((x) => (x.product.slug === slug ? { ...x, qty: Math.max(1, qty) } : x))
            .filter((x) => x.qty > 0),
        ),
      clear: () => setItems([]),
      count: items.reduce((s, x) => s + x.qty, 0),
      total: items.reduce((s, x) => s + x.qty * x.product.price, 0),
    }),
    [items, open],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
