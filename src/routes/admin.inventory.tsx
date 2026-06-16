import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Package, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Circle as XCircle, CreditCard as Edit2, Save, Search, ListFilter as Filter } from "lucide-react";
import { useAdmin } from "@/lib/admin";
import { formatBDT } from "@/lib/format";
import type { Product } from "@/lib/products";

export const Route = createFileRoute("/admin/inventory")({
  component: InventoryPage,
});

type InventoryItem = Product & {
  stock: number;
  minStock: number;
  status: "in-stock" | "low-stock" | "out-of-stock";
};

// Simulate inventory data (in real app, this would come from database)
const getInitialInventory = (products: Product[]): InventoryItem[] => {
  return products.map((p) => ({
    ...p,
    stock: Math.floor(Math.random() * 100) + 5,
    minStock: 10,
    status: Math.random() > 0.8 ? "low-stock" : "in-stock",
  }));
};

function InventoryPage() {
  const { products } = useAdmin();
  const [inventory, setInventory] = useState<InventoryItem[]>(() => getInitialInventory(products));
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "in-stock" | "low-stock" | "out-of-stock">("all");
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [editStock, setEditStock] = useState<number>(0);

  const filtered = inventory.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: inventory.length,
    inStock: inventory.filter((i) => i.status === "in-stock").length,
    lowStock: inventory.filter((i) => i.status === "low-stock").length,
    outOfStock: inventory.filter((i) => i.status === "out-of-stock").length,
  };

  const handleEdit = (slug: string, currentStock: number) => {
    setEditingSlug(slug);
    setEditStock(currentStock);
  };

  const handleSave = (slug: string) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.slug === slug
          ? {
              ...item,
              stock: editStock,
              status:
                editStock === 0
                  ? "out-of-stock"
                  : editStock < item.minStock
                    ? "low-stock"
                    : "in-stock",
            }
          : item
      )
    );
    setEditingSlug(null);
  };

  const handleStatusChange = (slug: string, status: InventoryItem["status"]) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.slug === slug ? { ...item, status } : item
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-slate-800">Inventory</h1>
        <p className="mt-1 text-sm text-slate-500">Manage stock levels and track product availability</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Products", value: stats.total, icon: Package, color: "bg-slate-500" },
          { label: "In Stock", value: stats.inStock, icon: CheckCircle, color: "bg-emerald-500" },
          { label: "Low Stock", value: stats.lowStock, icon: AlertTriangle, color: "bg-amber-500" },
          { label: "Out of Stock", value: stats.outOfStock, icon: XCircle, color: "bg-red-500" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className={`grid h-10 w-10 place-items-center rounded-lg ${stat.color} text-white`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-xl font-semibold text-slate-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          {(["all", "in-stock", "low-stock", "out-of-stock"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                filter === f
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f === "all" ? "All" : f.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Min. Stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.slug} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                      )}
                      <span className="font-medium text-slate-800">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{item.category}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{formatBDT(item.price)}</td>
                  <td className="px-4 py-3">
                    {editingSlug === item.slug ? (
                      <input
                        type="number"
                        value={editStock}
                        onChange={(e) => setEditStock(Number(e.target.value))}
                        className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-sm outline-none focus:border-emerald-500"
                      />
                    ) : (
                      <span
                        className={`font-medium ${
                          item.stock < item.minStock ? "text-amber-600" : "text-slate-800"
                        }`}
                      >
                        {item.stock}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{item.minStock}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.status === "in-stock"
                          ? "bg-emerald-100 text-emerald-700"
                          : item.status === "low-stock"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status === "in-stock" && <CheckCircle className="h-3 w-3" />}
                      {item.status === "low-stock" && <AlertTriangle className="h-3 w-3" />}
                      {item.status === "out-of-stock" && <XCircle className="h-3 w-3" />}
                      {item.status.replace("-", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {editingSlug === item.slug ? (
                      <button
                        onClick={() => handleSave(item.slug)}
                        className="flex items-center gap-1 rounded-lg bg-emerald-100 px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-200"
                      >
                        <Save className="h-3 w-3" /> Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(item.slug, item.stock)}
                        className="flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-200"
                      >
                        <Edit2 className="h-3 w-3" /> Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-sm text-slate-600">
          {filtered.length} products shown
        </p>
        <div className="flex gap-2">
          <button className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200">
            Export to CSV
          </button>
          <button className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600">
            Bulk Update
          </button>
        </div>
      </div>
    </div>
  );
}
