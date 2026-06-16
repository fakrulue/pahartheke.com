import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — Paharsutra" }] }),
  component: () => (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold">Privacy Policy</h1>
      <p className="mt-4 text-foreground/80">We collect only the information needed to process your order — name, contact, address, and payment confirmation. We never sell your data.</p>
    </article>
  ),
});
