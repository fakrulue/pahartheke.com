import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Package, Truck, CheckCircle2, Clock } from "lucide-react";

export const Route = createFileRoute("/track-order")({
  head: () => ({ meta: [{ title: "Order Tracking — Paharsutra" }] }),
  component: TrackPage,
});

function TrackPage() {
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<null | { id: string; status: string }>(null);

  return (
    <div className="bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl font-semibold">Order Tracking</h1>
            <p className="mt-1 text-sm text-muted-foreground">Track your order progress and view details</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (code.trim()) setOrder({ id: code, status: "in-transit" }); }} className="flex w-full max-w-md gap-2">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter Order Number" className="flex-1 rounded border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-leaf/30" />
            <button className="rounded bg-leaf px-6 text-sm font-semibold text-primary-foreground">Track</button>
          </form>
        </div>

        <div className="mt-10 rounded-xl bg-background p-8 shadow-sm">
          {!order ? (
            <div className="py-12 text-center">
              <h2 className="font-display text-2xl font-semibold">Enter your order code</h2>
              <p className="mt-2 text-sm text-muted-foreground">Paste the tracking code or order number from your confirmation email.</p>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-xl">Order #{order.id}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-4">
                {[
                  { Icon: CheckCircle2, label: "Confirmed", done: true },
                  { Icon: Package, label: "Packed", done: true },
                  { Icon: Truck, label: "In Transit", done: true },
                  { Icon: Clock, label: "Delivered", done: false },
                ].map(({ Icon, label, done }) => (
                  <div key={label} className={`rounded-lg border p-4 text-center ${done ? "border-leaf bg-leaf/5 text-leaf" : "text-muted-foreground"}`}>
                    <Icon className="mx-auto h-6 w-6" />
                    <p className="mt-2 text-sm font-medium">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
