import { Link, useNavigate } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { formatBDT } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const { add, setOpen } = useCart();
  const { has, toggle } = useWishlist();
  const navigate = useNavigate();
  const discount = product.oldPrice ? Math.round(100 - (product.price / product.oldPrice) * 100) : 0;
  const wished = has(product.slug);

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition hover:shadow-md">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="relative block aspect-square overflow-hidden bg-muted">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded bg-clay px-2 py-0.5 text-[10px] font-bold text-primary-foreground">-{discount}%</span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggle(product.slug); }}
          aria-label="Wishlist"
          className="absolute right-2 top-2 rounded-full bg-background/90 p-1.5 shadow hover:scale-110 transition"
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-clay text-clay" : "text-foreground/60"}`} />
        </button>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <Link to="/product/$slug" params={{ slug: product.slug }}>
          <h3 className="line-clamp-2 text-sm font-medium leading-snug hover:text-clay">{product.name}</h3>
        </Link>
        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-clay">{formatBDT(product.price)}</span>
          {product.oldPrice && <span className="text-xs text-muted-foreground line-through">{formatBDT(product.oldPrice)}</span>}
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => { add(product); setOpen(true); }}
            className="rounded-full border border-clay px-3 py-1.5 text-xs font-semibold text-clay transition hover:bg-clay/10"
          >
            Add to Cart
          </button>
          <button
            onClick={() => { add(product); navigate({ to: "/checkout" }); }}
            className="rounded-full bg-clay px-3 py-1.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
