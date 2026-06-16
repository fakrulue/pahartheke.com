import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/lib/products";

type SearchParams = { q: string; shelf: string };

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): SearchParams => ({
    q: typeof s.q === "string" ? s.q : "",
    shelf: typeof s.shelf === "string" ? s.shelf : "",
  }),
  head: () => ({ meta: [{ title: "Browse the aisles — Paharsutra" }] }),
  component: SearchPage,
});

const shelves = ["All", "Pickles", "Seasonal Fruit", "Lake & River", "Hilly Chicken", "Pantry", "Vegetables"];

function SearchPage() {
  const { q, shelf } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [input, setInput] = useState(q);

  const filtered = products.filter((p) => {
    const matchQ = !q || p.name.toLowerCase().includes(q.toLowerCase());
    const matchShelf = !shelf || shelf === "All" || p.category === shelf;
    return matchQ && matchShelf;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex items-center justify-between rounded-lg bg-clay px-5 py-4 text-primary-foreground">
        <div>
          <p className="text-xs uppercase tracking-wider opacity-80">🛒 Market Search</p>
          <h1 className="font-display text-2xl font-semibold">Browse the aisles</h1>
        </div>
        <div className="text-right">
          <p className="font-display text-3xl font-bold">{filtered.length}</p>
          <p className="text-xs opacity-80">items on the shelf</p>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); navigate({ search: (s: SearchParams) => ({ ...s, q: input }) }); }} className="mb-4 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search fresh produce, dairy, snacks, drinks…" className="w-full rounded border bg-background px-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-clay/30" />
        </div>
        <button className="rounded bg-clay px-6 text-sm font-semibold text-primary-foreground">Search</button>
      </form>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-leaf">Shelves:</span>
        {shelves.map((s) => (
          <button key={s} onClick={() => navigate({ search: (cur: SearchParams) => ({ ...cur, shelf: s === "All" ? "" : s }) })}
            className={`rounded border px-3 py-1 text-xs ${ (shelf || "All") === s ? "border-clay bg-clay text-primary-foreground" : "border-border bg-background"}`}>
            {s}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  );
}
