import { createFileRoute } from "@tanstack/react-router";

const Page = ({ title, body }: { title: string; body: string[] }) => (
  <article className="mx-auto max-w-3xl px-6 py-16">
    <h1 className="font-display text-4xl font-semibold">{title}</h1>
    {body.map((p, i) => <p key={i} className="mt-4 text-foreground/80">{p}</p>)}
  </article>
);

export const Route = createFileRoute("/shipping")({
  head: () => ({ meta: [{ title: "Shipping Policy — Paharsutra" }] }),
  component: () => <Page title="Shipping Policy" body={[
    "We deliver across Bangladesh through our partners Pathao, RedX, and Steadfast.",
    "Dhaka orders typically arrive within 24 hours. Outside Dhaka, allow 2–4 days.",
    "Fresh items (fish, chicken) are dispatched in insulated packaging on harvest day.",
    "Shipping is calculated at checkout based on weight and destination.",
  ]} />,
});
