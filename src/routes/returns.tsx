import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/returns")({
  head: () => ({ meta: [{ title: "Return & Refund — Paharsutra" }] }),
  component: () => (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold">Return &amp; Refund</h1>
      <p className="mt-4 text-foreground/80">If anything arrives damaged or not as described, contact us within 24 hours of delivery with a photo. We'll arrange a replacement or full refund.</p>
      <p className="mt-4 text-foreground/80">Fresh perishable items cannot be returned once opened.</p>
    </article>
  ),
});
