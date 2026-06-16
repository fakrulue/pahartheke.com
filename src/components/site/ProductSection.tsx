import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export function ProductSection({ title, products, viewAllHref }: { title: string; products: Product[]; viewAllHref?: string }) {
  if (products.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-center justify-between border-b pb-2">
        <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">{title}</h2>
        {viewAllHref && (
          <Link to={viewAllHref} className="text-xs font-semibold uppercase tracking-wider text-clay hover:underline">
            View all items →
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}
