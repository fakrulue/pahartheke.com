import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-hills.jpg";

const posts = [
  { slug: "harvest-season", title: "What's in season this month", excerpt: "A guide to the fruits and vegetables peaking on the hill terraces right now." },
  { slug: "wild-pickle-craft", title: "The craft of wild pickle", excerpt: "Inside the families that have been curing tamarind and boroi for generations." },
  { slug: "kaptai-lake", title: "Morning on Kaptai Lake", excerpt: "How our fishers work the clear, hill-fed water before sunrise." },
];

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [{ title: "Journal — Paharsutra" }] }),
  component: () => (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold">Journal</h1>
      <p className="mt-2 text-muted-foreground">Notes from the hills.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} to="/journal" className="group block overflow-hidden rounded-xl border bg-card transition hover:shadow-md">
            <img src={hero} alt={p.title} className="aspect-[4/3] w-full object-cover transition group-hover:scale-105" />
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold group-hover:text-clay">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  ),
});
