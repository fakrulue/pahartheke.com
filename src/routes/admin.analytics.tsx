import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Package, ArrowUpRight, ArrowDownRight, Calendar, ChartBar as BarChart3 } from "lucide-react";
import { useAdmin } from "@/lib/admin";
import { formatBDT } from "@/lib/format";

export const Route = createFileRoute("/admin/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const { orders, products, customers } = useAdmin();

  // Calculate metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = orders.length ? Math.round(totalRevenue / orders.length) : 0;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;

  // Revenue by category
  const revenueByCategory = products.reduce((acc, p) => {
    const sold = orders
      .flatMap((o) => o.items)
      .filter((i) => i.slug === p.slug)
      .reduce((s, i) => s + i.qty, 0);
    acc[p.category] = (acc[p.category] || 0) + sold * p.price;
    return acc;
  }, {} as Record<string, number>);

  const topCategories = Object.entries(revenueByCategory)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Top products
  const topProducts = products
    .map((p) => ({
      product: p,
      sold: orders
        .flatMap((o) => o.items)
        .filter((i) => i.slug === p.slug)
        .reduce((s, i) => s + i.qty, 0),
      revenue: orders
        .flatMap((o) => o.items)
        .filter((i) => i.slug === p.slug)
        .reduce((s, i) => s + i.price * i.qty, 0),
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  // Recent days orders
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split("T")[0];
  });

  const dailyRevenue = last7Days.map((date) => {
    const dayOrders = orders.filter((o) => o.createdAt.split("T")[0] === date);
    const revenue = dayOrders.reduce((s, o) => s + o.total, 0);
    const count = dayOrders.length;
    return { date, revenue, count };
  });

  const maxRevenue = Math.max(...dailyRevenue.map((d) => d.revenue), 1);

  const stats = [
    {
      label: "Total Revenue",
      value: formatBDT(totalRevenue),
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "from-emerald-500 to-teal-600",
    },
    {
      label: "Orders",
      value: orders.length,
      change: `${pendingOrders} pending`,
      trend: "neutral",
      icon: ShoppingBag,
      color: "from-blue-500 to-indigo-600",
    },
    {
      label: "Avg. Order Value",
      value: formatBDT(avgOrderValue),
      change: "+8.2%",
      trend: "up",
      icon: TrendingUp,
      color: "from-purple-500 to-violet-600",
    },
    {
      label: "Customers",
      value: customers.length,
      change: `+${Math.min(customers.length, 5)} this week`,
      trend: "up",
      icon: Users,
      color: "from-orange-500 to-amber-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-slate-800">Analytics</h1>
          <p className="mt-1 text-sm text-slate-500">Track your store performance and insights</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
          <Calendar className="h-4 w-4 text-slate-500" />
          <span>Last 7 days</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-800">{stat.value}</p>
                  <div className="mt-2 flex items-center gap-1 text-xs">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                    ) : stat.trend === "down" ? (
                      <ArrowDownRight className="h-3 w-3 text-red-500" />
                    ) : null}
                    <span
                      className={
                        stat.trend === "up"
                          ? "text-emerald-600"
                          : stat.trend === "down"
                            ? "text-red-600"
                            : "text-slate-500"
                      }
                    >
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div
                  className={`grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br ${stat.color} text-white shadow`}
                >
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Revenue Overview</h3>
            <BarChart3 className="h-5 w-5 text-slate-400" />
          </div>
          <div className="flex h-48 items-end gap-2">
            {dailyRevenue.map((day, i) => (
              <div key={day.date} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-emerald-500 to-teal-400"
                  style={{
                    height: `${Math.max((day.revenue / maxRevenue) * 140, 8)}px`,
                  }}
                />
                <span className="text-[10px] text-slate-400">
                  {new Date(day.date).toLocaleDateString("en", { weekday: "short" })}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
            <span>Total: {formatBDT(dailyRevenue.reduce((s, d) => s + d.revenue, 0))}</span>
            <span>
              {dailyRevenue.reduce((s, d) => s + d.count, 0)} orders
            </span>
          </div>
        </div>

        {/* Order Status */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-800">Order Status</h3>
          <div className="space-y-4">
            {[
              { label: "Pending", count: pendingOrders, color: "bg-amber-500", pct: orders.length ? (pendingOrders / orders.length) * 100 : 0 },
              { label: "Processing", count: orders.filter((o) => o.status === "processing").length, color: "bg-blue-500", pct: orders.length ? (orders.filter((o) => o.status === "processing").length / orders.length) * 100 : 0 },
              { label: "Shipped", count: orders.filter((o) => o.status === "shipped").length, color: "bg-indigo-500", pct: orders.length ? (orders.filter((o) => o.status === "shipped").length / orders.length) * 100 : 0 },
              { label: "Delivered", count: deliveredOrders, color: "bg-emerald-500", pct: orders.length ? (deliveredOrders / orders.length) * 100 : 0 },
            ].map((status) => (
              <div key={status.label}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-slate-600">{status.label}</span>
                  <span className="font-medium text-slate-800">{status.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${status.color} transition-all`}
                    style={{ width: `${status.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Categories */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-800">Revenue by Category</h3>
          <div className="space-y-3">
            {topCategories.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">No sales data yet</p>
            ) : (
              topCategories.map(([cat, revenue], i) => (
                <div key={cat} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 place-items-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-600">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-700">{cat}</p>
                  </div>
                  <span className="font-semibold text-slate-800">{formatBDT(revenue)}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-800">Top Products</h3>
          <div className="space-y-3">
            {topProducts.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-400">No products sold yet</p>
            ) : (
              topProducts.map(({ product, sold, revenue }) => (
                <div key={product.slug} className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-10 w-10 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-slate-700">{product.name}</p>
                    <p className="text-xs text-slate-500">{sold} sold</p>
                  </div>
                  <span className="font-semibold text-slate-800">{formatBDT(revenue)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
