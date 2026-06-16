import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — Paharsutra" }] }),
  component: () => (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold">Terms &amp; Conditions</h1>
      <p className="mt-4 text-foreground/80">By placing an order on Paharsutra you agree to our shipping, return, and privacy policies. Prices and availability may change without notice.</p>
    </article>
  ),
});
