import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Paharsutra" }] }),
  component: () => (
    <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl font-semibold">Get in touch</h1>
        <p className="mt-3 text-muted-foreground">Questions, bulk orders, or partnerships — we'd love to hear from you.</p>
        <ul className="mt-6 space-y-3 text-sm">
          <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-clay" /> 01531532139</li>
          <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-clay" /> hello@paharsutra.shop</li>
          <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-clay" /> 2/5 block-f, Lalmatia, Dhaka</li>
        </ul>
      </div>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-3 rounded-xl border bg-card p-6">
        <input placeholder="Your name" className="w-full rounded border bg-background px-4 py-2.5 text-sm" />
        <input placeholder="Email" type="email" className="w-full rounded border bg-background px-4 py-2.5 text-sm" />
        <textarea placeholder="Message" rows={5} className="w-full rounded border bg-background px-4 py-2.5 text-sm" />
        <button className="w-full rounded-full bg-clay py-2.5 text-sm font-semibold text-primary-foreground">Send Message</button>
      </form>
    </div>
  ),
});
