import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, products } from "@/lib/products";
import { slugify } from "@/lib/slug";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = categories.find((c) => slugify(c) === params.slug);
    if (!category || category === "All") throw notFound();
    return { category, items: products.filter((p) => p.category === category) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.category} — Paharsutra` },
      { name: "description", content: `Shop ${loaderData.category} from the hills.` },
    ] : [],
  }),
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-display text-3xl">Category not found</h1>
      <Link to="/" className="mt-4 inline-block text-clay underline">Back to shop</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="p-12 text-center">{error.message}</div>,
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.3em] text-clay">Category</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">{category}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{items.length} products</p>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p: typeof items[number]) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}
