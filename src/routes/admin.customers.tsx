import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Mail, Phone, MapPin } from "lucide-react";
import { useAdmin } from "@/lib/admin";
import { formatBDT } from "@/lib/format";

export const Route = createFileRoute("/admin/customers")({
  component: AdminCustomers,
});

function AdminCustomers() {
  const { customers } = useAdmin();
  const [query, setQuery] = useState("");

  const list = customers.filter(
    (c) => (c.name + c.email + c.phone).toLowerCase().includes(query.toLowerCase())
  );

  const totalSpent = customers.reduce((s, c) => s + c.spent, 0);
  const avgSpent = customers.length ? Math.round(totalSpent / customers.length) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-slate-800">Customers</h1>
        <p className="mt-1 text-sm text-slate-500">{customers.length} customers on record</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Customers</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">{customers.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Revenue</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">{formatBDT(totalSpent)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Avg. Customer Value</p>
          <p className="mt-2 text-2xl font-semibold text-slate-800">{formatBDT(avgSpent)}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          placeholder="Search by name, email or phone..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3 text-right">Orders</th>
                <th className="px-4 py-3 text-right">Total Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map((c) => (
                <tr key={c.email} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-sm font-semibold text-white">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-slate-800">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="space-y-1">
                      <p className="flex items-center gap-1.5 text-slate-700">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        {c.email}
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-500">
                        <Phone className="h-3.5 w-3.5 text-slate-400" />
                        {c.phone}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-500">{new Date(c.joinedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-4 text-right">
                    <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                      {c.orders}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-slate-800">{formatBDT(c.spent)}</td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                    No customers yet. Place a test order from the storefront.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
