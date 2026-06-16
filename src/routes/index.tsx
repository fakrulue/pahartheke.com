import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-hills.jpg";
import chickenImg from "@/assets/product-chicken.jpg";
import { ProductSection } from "@/components/site/ProductSection";
import { byCategory, byTag, categoryTiles, products } from "@/lib/products";
import { slugify } from "@/lib/slug";
import { Phone, Globe, Truck, Leaf, Droplet, ShieldCheck, FlaskConical } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paharsutra — Pure goods from the hills" },
      { name: "description", content: "Hill-grown produce, wild pickles, lake fish and free-range hilly chicken delivered fresh." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div>
      {/* Hero promo banner */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl">
          <img src={heroImg} alt="Hill terraces" className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[460px]" />
          <div className="absolute inset-0 bg-gradient-to-r from-leaf/90 via-leaf/70 to-leaf/20" />
          <div className="absolute inset-0 grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-2">
            <div className="text-primary-foreground">
              <p className="text-sm opacity-90">Live in clean hill air —</p>
              <h1 className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Free Range<br/><span className="text-accent">Hilly Chicken</span>
              </h1>
              <p className="mt-3 text-sm opacity-90">Live · Dressed · Ready to Cook · Ready to Eat</p>
              <div className="mt-6 flex flex-wrap gap-3 text-[11px] uppercase tracking-wide">
                {[[Leaf, "Hill grown"], [Droplet, "Pure feed"], [ShieldCheck, "Antibiotic free"], [FlaskConical, "No hormones"]].map(([I, l], idx) => (
                  <span key={idx} className="flex items-center gap-1 rounded-full bg-background/15 px-3 py-1.5 backdrop-blur">
                    {/* @ts-ignore */}
                    <I className="h-3.5 w-3.5" /> {l as string}
                  </span>
                ))}
              </div>
            </div>
            <div className="hidden grid-cols-2 gap-3 lg:grid">
              <img src={chickenImg} alt="Live hilly chicken" className="aspect-[4/3] rounded-lg object-cover" />
              <img src={chickenImg} alt="Dressed chicken" className="aspect-[4/3] rounded-lg object-cover" />
            </div>
          </div>
        </div>

        {/* Info strip */}
        <div className="mt-3 grid grid-cols-1 gap-3 rounded-xl bg-leaf p-3 text-primary-foreground sm:grid-cols-3">
          <p className="flex items-center justify-center gap-2 text-sm"><Phone className="h-4 w-4" /> 01531532139</p>
          <p className="flex items-center justify-center gap-2 text-sm"><Globe className="h-4 w-4" /> paharsutra.shop</p>
          <p className="flex items-center justify-center gap-2 text-sm"><Truck className="h-4 w-4" /> Home delivery nationwide</p>
        </div>
      </section>

      {/* Shop by Category */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Browse</p>
        <h2 className="mt-2 font-display text-3xl font-semibold">Shop by Category</h2>
        <p className="mt-2 text-sm italic text-muted-foreground">Curated houses for every taste — find your signature blend.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {categoryTiles.map((t) => (
            <Link key={t.name} to="/category/$slug" params={{ slug: slugify(t.category) }} className="group flex w-32 flex-col items-center gap-2">
              <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-leaf/30 transition group-hover:border-leaf">
                <img src={t.image} alt={t.name} className="h-full w-full object-cover transition group-hover:scale-110" />
              </div>
              <p className="text-xs font-medium leading-tight">{t.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <ProductSection title="Top Selling Products" products={byTag("top-selling")} viewAllHref="/search" />
      <ProductSection title="Hill Wild Pickles" products={byCategory("Pickles")} viewAllHref="/category/pickles" />
      <ProductSection title="Kaptai Lake Fishes" products={byCategory("Lake & River")} viewAllHref="/category/lake-and-river" />
      <ProductSection title="Hilly Chicken" products={byCategory("Hilly Chicken")} viewAllHref="/category/hilly-chicken" />
      <ProductSection title="Just For You" products={[...byTag("just-for-you"), ...products].slice(0, 8)} viewAllHref="/search" />

      <div className="my-10 flex justify-center">
        <Link to="/search" className="rounded-full border-2 border-clay px-8 py-2.5 text-sm font-semibold text-clay hover:bg-clay hover:text-primary-foreground">
          LOAD MORE
        </Link>
      </div>
    </div>
  );
}
