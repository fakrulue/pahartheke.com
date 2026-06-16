import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, X } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";
import { products } from "@/lib/products";
import { formatBDT } from "@/lib/format";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — Paharsutra" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const { slugs, remove } = useWishlist();
  const { add, setOpen } = useCart();
  const items = products.filter((p) => slugs.includes(p.slug));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">My Wishlist</h1>
      {items.length === 0 ? (
        <div className="mt-12 rounded-xl border border-dashed p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-clay" />
          <p className="mt-4 text-muted-foreground">Your wishlist is empty.</p>
          <Link to="/" className="mt-6 inline-block rounded-full bg-clay px-6 py-2 text-sm font-semibold text-primary-foreground">Shop now</Link>
        </div>
      ) : (
        <ul className="mt-6 divide-y rounded-xl border bg-card">
          {items.map((p) => (
            <li key={p.slug} className="flex items-center gap-4 p-4">
              <img src={p.image} alt={p.name} className="h-20 w-20 rounded object-cover" />
              <div className="flex-1">
                <Link to="/product/$slug" params={{ slug: p.slug }} className="font-medium hover:text-clay">{p.name}</Link>
                <p className="text-sm text-clay">{formatBDT(p.price)}</p>
              </div>
              <button onClick={() => { add(p); setOpen(true); }} className="rounded-full bg-clay px-4 py-1.5 text-xs font-semibold text-primary-foreground">Add to Cart</button>
              <button onClick={() => remove(p.slug)} aria-label="Remove" className="text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
