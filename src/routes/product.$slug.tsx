import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, ArrowLeft } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { formatBDT } from "@/lib/format";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Paharsutra` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} — Paharsutra` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl">Product not found</h1>
      <Link to="/" className="mt-4 inline-block text-leaf underline">Back to shop</Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, setOpen } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-leaf">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-muted">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.2em] text-clay">{product.category}</span>
          <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{product.unit}</p>
          <p className="mt-6 text-foreground/80">{product.description}</p>
          <p className="mt-8 text-3xl font-semibold text-clay">{formatBDT(product.price)}</p>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-md border">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2 hover:bg-muted" aria-label="Decrease">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-2 hover:bg-muted" aria-label="Increase">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => { add(product, qty); setOpen(true); }}
              className="flex-1 rounded-full border border-clay py-3 text-sm font-semibold text-clay transition hover:bg-clay/10"
            >
              Add to Cart
            </button>
          </div>
          <button
            onClick={() => { add(product, qty); navigate({ to: "/checkout" }); }}
            className="mt-3 w-full rounded-full bg-clay py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Buy Now
          </button>

          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
            <li className="rounded-lg border p-3"><span className="block text-foreground font-medium">Naturally sourced</span>No additives</li>
            <li className="rounded-lg border p-3"><span className="block text-foreground font-medium">48-hour delivery</span>Across the country</li>
          </ul>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-2xl font-semibold">You may also like</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </div>
  );
}
