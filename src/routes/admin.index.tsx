import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, ShoppingBag, Users, TrendingUp, ArrowUpRight, DollarSign, Clock, CircleCheck as CheckCircle2 } from "lucide-react";
import { useAdmin } from "@/lib/admin";
import { formatBDT } from "@/lib/format";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const { products, orders, customers } = useAdmin();
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "pending").length;
  const processing = orders.filter((o) => o.status === "processing").length;
  const delivered = orders.filter((o) => o.status === "delivered").length;
  const recent = orders.slice(0, 5);
  const topProducts = [...products]
    .map((p) => ({
      p,
      sold: orders.flatMap((o) => o.items).filter((i) => i.slug === p.slug).reduce((s, i) => s + i.qty, 0),
    }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  const stats = [
    {
      label: "Total Revenue",
      value: formatBDT(revenue),
      change: "+12.5%",
      icon: DollarSign,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      label: "Orders",
      value: orders.length,
      sub: `${pending} pending`,
      icon: ShoppingBag,
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      label: "Products",
      value: products.length,
      icon: Package,
      gradient: "from-purple-500 to-violet-600",
    },
    {
      label: "Customers",
      value: customers.length,
      icon: Users,
      gradient: "from-orange-500 to-amber-600",
    },
  ];

  const statusCards = [
    { label: "Pending", count: pending, icon: Clock, color: "text-amber-600 bg-amber-100" },
    { label: "Processing", count: processing, icon: TrendingUp, color: "text-blue-600 bg-blue-100" },
    { label: "Delivered", count: delivered, icon: CheckCircle2, color: "text-emerald-600 bg-emerald-100" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-slate-800">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">Overview of your store performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{s.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-800">{s.value}</p>
                  {s.sub && (
                    <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
                  )}
                  {s.change && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600">
                      <ArrowUpRight className="h-3 w-3" />
                      {s.change}
                    </div>
                  )}
                </div>
                <div
                  className={`grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br ${s.gradient} text-white shadow`}
                >
                  <s.icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Status Cards */}
      <div className="grid gap-3 sm:grid-cols-3">
        {statusCards.map((card) => (
          <div
            key={card.label}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className={`grid h-10 w-10 place-items-center rounded-lg ${card.color}`}>
              <card.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-800">{card.count}</p>
              <p className="text-xs text-slate-500">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tables */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
            <h2 className="font-semibold text-slate-800">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-medium text-emerald-600 hover:text-emerald-700">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {recent.length === 0 && (
              <li className="px-5 py-8 text-center text-sm text-slate-400">No orders yet</li>
            )}
            {recent.map((o) => (
              <li key={o.id} className="flex items-center justify-between px-5 py-3 text-sm">
                <div>
                  <p className="font-medium text-slate-800">{o.id}</p>
                  <p className="text-xs text-slate-500">{o.customerName}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">{formatBDT(o.total)}</p>
                  <p className="text-xs capitalize text-slate-500">{o.status}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Top Products */}
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
            <h2 className="font-semibold text-slate-800">Top Products</h2>
            <Link to="/admin/products" className="text-xs font-medium text-emerald-600 hover:text-emerald-700">
              Manage
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {topProducts.map(({ p, sold }) => (
              <li key={p.slug} className="flex items-center gap-3 px-5 py-3 text-sm">
                <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="truncate font-medium text-slate-800">{p.name}</p>
                  <p className="text-xs text-slate-500">{formatBDT(p.price)}</p>
                </div>
                <span className="text-xs text-slate-500">{sold} sold</span>
              </li>
            ))}
            {topProducts.length === 0 && (
              <li className="px-5 py-8 text-center text-sm text-slate-400">No products sold yet</li>
            )}
          </ul>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 font-semibold text-slate-800">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/products"
            className="rounded-lg bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-200"
          >
            + Add Product
          </Link>
          <Link
            to="/admin/orders"
            className="rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
          >
            View Orders
          </Link>
          <Link
            to="/admin/analytics"
            className="rounded-lg bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700 hover:bg-purple-200"
          >
            View Analytics
          </Link>
          <Link
            to="/"
            className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
          >
            View Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
