import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useAdmin } from "@/lib/admin";
import { formatBDT } from "@/lib/format";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Paharsutra" }] }),
  component: Checkout,
});

function Checkout() {
  const { items, total, clear } = useCart();
  const { addOrder } = useAdmin();
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", payment: "Cash on Delivery" });
  const shipping = items.length ? 80 : 0;

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl">Order placed 🎉</h1>
        <p className="mt-2 text-muted-foreground">Thank you. Your order ID is <span className="font-mono">{done}</span>.</p>
        <Link to="/" className="mt-6 inline-block rounded-full bg-clay px-6 py-2.5 text-sm font-semibold text-primary-foreground">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!items.length) return;
          const order = addOrder({
            customerName: form.name,
            email: form.email,
            phone: form.phone,
            address: form.address,
            payment: form.payment,
            items: items.map(({ product, qty }) => ({ slug: product.slug, name: product.name, price: product.price, qty })),
            subtotal: total,
            shipping,
            total: total + shipping,
          });
          clear();
          setDone(order.id);
        }}
        className="space-y-4 lg:col-span-2"
      >
        <h1 className="font-display text-3xl font-semibold">Checkout</h1>
        <div className="grid gap-3 sm:grid-cols-2">
          <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded border bg-background px-4 py-2.5 text-sm" />
          <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded border bg-background px-4 py-2.5 text-sm" />
        </div>
        <input required placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded border bg-background px-4 py-2.5 text-sm" />
        <textarea required placeholder="Delivery address" rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full rounded border bg-background px-4 py-2.5 text-sm" />
        <div className="rounded border p-4">
          <p className="mb-3 font-semibold">Payment method</p>
          {["Cash on Delivery", "bKash", "Nagad", "Card / SSLCommerz"].map((m) => (
            <label key={m} className="flex items-center gap-2 py-1 text-sm">
              <input type="radio" name="pay" checked={form.payment === m} onChange={() => setForm({ ...form, payment: m })} /> {m}
            </label>
          ))}
        </div>
        <button disabled={!items.length} className="w-full rounded-full bg-clay py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50">
          Place Order
        </button>
      </form>

      <aside className="h-fit rounded-xl border bg-card p-6">
        <h2 className="font-semibold">Order summary</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map(({ product, qty }) => (
            <li key={product.slug} className="flex justify-between gap-2">
              <span className="line-clamp-1">{product.name} × {qty}</span>
              <span>{formatBDT(product.price * qty)}</span>
            </li>
          ))}
          {!items.length && <li className="text-muted-foreground">No items.</li>}
        </ul>
        <div className="mt-4 space-y-1 border-t pt-3 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatBDT(total)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{formatBDT(shipping)}</span></div>
          <div className="mt-2 flex justify-between border-t pt-2 text-base font-semibold"><span>Total</span><span className="text-clay">{formatBDT(total + shipping)}</span></div>
        </div>
      </aside>
    </div>
  );
}
