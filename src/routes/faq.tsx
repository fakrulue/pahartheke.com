import { createFileRoute } from "@tanstack/react-router";

const faqs = [
  ["Where do you source from?", "From small hill farms, lake fishers, and forest foragers across the hill districts."],
  ["How fresh is the fish?", "Caught and packed the same morning, shipped in insulated packaging."],
  ["Do you deliver outside Dhaka?", "Yes — nationwide via Pathao, RedX, and Steadfast."],
  ["What payment methods do you accept?", "bKash, Nagad, Card / SSLCommerz, and Cash on Delivery."],
];

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — Paharsutra" }] }),
  component: () => (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold">Frequently asked</h1>
      <div className="mt-8 divide-y rounded-xl border bg-card">
        {faqs.map(([q, a]) => (
          <details key={q} className="group p-5">
            <summary className="cursor-pointer list-none font-medium marker:hidden">
              <span className="mr-2 text-clay">+</span>{q}
            </summary>
            <p className="mt-2 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </div>
  ),
});
