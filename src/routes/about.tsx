import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Paharsutra" }, { name: "description", content: "Our story — hill villages, family farms, and a respect for natural food." }] }),
  component: () => (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.3em] text-clay">Our story</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">From hill villages to your kitchen</h1>
      <p className="mt-6 text-foreground/80">Paharsutra works with small family farms, lake fishers, and forest foragers across the hill districts. Every order supports their craft — and brings you food the way it has been made for generations.</p>
      <p className="mt-4 text-foreground/80">We pack the day we harvest. Nothing sits in cold storage for weeks. What you taste is the season, not a shelf.</p>
      <div className="mt-10 grid grid-cols-3 gap-4 text-center">
        {[["120+", "Hill farmers"], ["48h", "Farm to door"], ["100%", "Natural"]].map(([n, l]) => (
          <div key={l} className="rounded-xl border bg-background p-5">
            <p className="font-display text-2xl font-semibold text-leaf">{n}</p>
            <p className="mt-1 text-xs text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
    </article>
  ),
});
