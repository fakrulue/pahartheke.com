import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 bg-background">
      {/* Newsletter */}
      <section className="border-y bg-clay/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-8 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-clay/20 text-clay">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Stock up &amp; save</p>
              <p className="text-xs text-muted-foreground">Weekly deals, seasonal recipes and first-look at fresh arrivals — delivered to your inbox.</p>
            </div>
          </div>
          <form className="ml-auto flex w-full max-w-md gap-2" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className="flex-1 rounded-md border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-clay/30" />
            <button className="rounded-md bg-clay px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">Subscribe</button>
          </form>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-leaf"><span className="font-bold text-leaf">PS</span></div>
            <span className="font-display text-lg font-semibold text-leaf">Paharsutra</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Your neighbourhood grocery — fresh produce, pantry staples, and everyday essentials, delivered to your door.</p>
          <div className="mt-4 space-y-2 text-sm">
            <p className="flex items-center gap-2 text-clay"><Phone className="h-4 w-4" /> 01531532139</p>
            <p className="flex items-center gap-2 text-clay"><MapPin className="h-4 w-4" /> 2/5 block-f, Lalmatia, Dhaka.</p>
          </div>
        </div>

        <FooterCol title="Customer Care" links={[
          ["Contact Us", "/contact"], ["Shipping Policy", "/shipping"],
          ["Return & Refund", "/returns"], ["Privacy Policy", "/privacy"],
          ["Terms & Conditions", "/terms"],
        ]} />
        <FooterCol title="The House" links={[
          ["About Us", "/about"], ["Our Story", "/about"],
          ["Journal", "/journal"], ["FAQ", "/faq"],
        ]} />
        <FooterCol title="Account" links={[
          ["Sign In", "/account"], ["Create Account", "/account"],
          ["My Orders", "/account"], ["Track Order", "/track-order"],
        ]} />

        <div>
          <p className="mb-3 border-b-2 border-clay pb-1 text-sm font-semibold inline-block">Secure Payment</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["bKash", "Nagad", "COD", "SSLCommerz", "Card"].map((p) => (
              <span key={p} className="rounded border bg-muted/40 px-3 py-1 text-xs">{p}</span>
            ))}
          </div>
          <p className="mt-5 mb-3 border-b-2 border-clay pb-1 text-sm font-semibold inline-block">Delivery Partners</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["Pathao", "RedX", "Steadfast"].map((p) => (
              <span key={p} className="rounded border bg-muted/40 px-3 py-1 text-xs">{p}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Paharsutra. Crafted with care. All rights reserved.</p>
          <div className="flex gap-3 text-clay">
            <a href="#" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="YouTube"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="mb-3 border-b-2 border-clay pb-1 text-sm font-semibold inline-block">{title}</p>
      <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
        {links.map(([label, href]) => (
          <li key={label}><Link to={href as string} className="hover:text-clay">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
