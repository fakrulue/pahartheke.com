import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Store,
  Mail,
  Phone,
  MapPin,
  Bell,
  CreditCard,
  Truck,
  Shield,
  Save,
  Globe,
  Clock,
  DollarSign,
  Percent,
} from "lucide-react";

export const Route = createFileRoute("/admin/settings")({
  component: SettingsPage,
});

type SettingsData = {
  store: {
    name: string;
    email: string;
    phone: string;
    address: string;
    logo: string;
    currency: string;
    timezone: string;
  };
  notifications: {
    newOrders: boolean;
    lowStock: boolean;
    customerSignups: boolean;
    emailAlerts: boolean;
  };
  shipping: {
    freeShippingThreshold: number;
    standardShippingRate: number;
    expressShippingRate: number;
    deliveryPartners: string[];
  };
  payment: {
    codEnabled: boolean;
    bkashEnabled: boolean;
    nagadEnabled: boolean;
    cardEnabled: boolean;
    sslCommerzEnabled: boolean;
  };
};

const defaultSettings: SettingsData = {
  store: {
    name: "Paharsutra",
    email: "hello@paharsutra.shop",
    phone: "01531532139",
    address: "2/5 block-f, Lalmatia, Dhaka",
    logo: "",
    currency: "BDT",
    timezone: "Asia/Dhaka",
  },
  notifications: {
    newOrders: true,
    lowStock: true,
    customerSignups: false,
    emailAlerts: true,
  },
  shipping: {
    freeShippingThreshold: 2000,
    standardShippingRate: 80,
    expressShippingRate: 150,
    deliveryPartners: ["Pathao", "RedX", "Steadfast"],
  },
  payment: {
    codEnabled: true,
    bkashEnabled: true,
    nagadEnabled: true,
    cardEnabled: true,
    sslCommerzEnabled: true,
  },
};

function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>(defaultSettings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In real app, this would save to database/API
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateStore = <K extends keyof SettingsData["store"]>(
    key: K,
    value: SettingsData["store"][K]
  ) => {
    setSettings((s) => ({ ...s, store: { ...s.store, [key]: value } }));
  };

  const updateNotifications = <K extends keyof SettingsData["notifications"]>(
    key: K,
    value: SettingsData["notifications"][K]
  ) => {
    setSettings((s) => ({ ...s, notifications: { ...s.notifications, [key]: value } }));
  };

  const updateShipping = <K extends keyof SettingsData["shipping"]>(
    key: K,
    value: SettingsData["shipping"][K]
  ) => {
    setSettings((s) => ({ ...s, shipping: { ...s.shipping, [key]: value } }));
  };

  const updatePayment = <K extends keyof SettingsData["payment"]>(
    key: K,
    value: SettingsData["payment"][K]
  ) => {
    setSettings((s) => ({ ...s, payment: { ...s.payment, [key]: value } }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-slate-800">Settings</h1>
          <p className="mt-1 text-sm text-slate-500">Manage your store configuration and preferences</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-emerald-600"
        >
          <Save className="h-4 w-4" />
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Store Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* General */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-100">
                <Store className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Store Information</h3>
                <p className="text-xs text-slate-500">Basic store details</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Store Name</label>
                <input
                  type="text"
                  value={settings.store.name}
                  onChange={(e) => updateStore("name", e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Contact Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={settings.store.email}
                    onChange={(e) => updateStore("email", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={settings.store.phone}
                    onChange={(e) => updateStore("phone", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Currency</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <select
                    value={settings.store.currency}
                    onChange={(e) => updateStore("currency", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  >
                    <option value="BDT">BDT - Bangladeshi Taka</option>
                    <option value="USD">USD - US Dollar</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <textarea
                    value={settings.store.address}
                    onChange={(e) => updateStore("address", e.target.value)}
                    rows={2}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Timezone</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <select
                    value={settings.store.timezone}
                    onChange={(e) => updateStore("timezone", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  >
                    <option value="Asia/Dhaka">Asia/Dhaka (GMT+6)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-100">
                <Truck className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Shipping Settings</h3>
                <p className="text-xs text-slate-500">Configure delivery rates</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Free Shipping Over</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="number"
                    value={settings.shipping.freeShippingThreshold}
                    onChange={(e) => updateShipping("freeShippingThreshold", Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Standard Rate</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="number"
                    value={settings.shipping.standardShippingRate}
                    onChange={(e) => updateShipping("standardShippingRate", Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Express Rate</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="number"
                    value={settings.shipping.expressShippingRate}
                    onChange={(e) => updateShipping("expressShippingRate", Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-sm font-medium text-slate-700">Delivery Partners</label>
              <div className="flex flex-wrap gap-2">
                {settings.shipping.deliveryPartners.map((partner) => (
                  <span
                    key={partner}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-600"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-purple-100">
                <CreditCard className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Payment Methods</h3>
                <p className="text-xs text-slate-500">Enable or disable payment options</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { key: "codEnabled", label: "Cash on Delivery", desc: "Pay when you receive" },
                { key: "bkashEnabled", label: "bKash", desc: "Mobile wallet" },
                { key: "nagadEnabled", label: "Nagad", desc: "Mobile wallet" },
                { key: "cardEnabled", label: "Card Payment", desc: "Credit/Debit cards" },
                { key: "sslCommerzEnabled", label: "SSLCommerz", desc: "Online payment gateway" },
              ].map((method) => (
                <label
                  key={method.key}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 p-3 hover:bg-slate-50"
                >
                  <div>
                    <p className="font-medium text-slate-800">{method.label}</p>
                    <p className="text-xs text-slate-500">{method.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.payment[method.key as keyof SettingsData["payment"]]}
                    onChange={(e) =>
                      updatePayment(method.key as keyof SettingsData["payment"], e.target.checked)
                    }
                    className="h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-amber-100">
                <Bell className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Notifications</h3>
                <p className="text-xs text-slate-500">Alert preferences</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { key: "newOrders", label: "New Orders", desc: "Get notified for new orders" },
                { key: "lowStock", label: "Low Stock Alert", desc: "When inventory is low" },
                { key: "customerSignups", label: "New Customers", desc: "Customer registration alerts" },
                { key: "emailAlerts", label: "Email Alerts", desc: "Send email notifications" },
              ].map((notif) => (
                <label
                  key={notif.key}
                  className="flex cursor-pointer items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-700">{notif.label}</p>
                    <p className="text-xs text-slate-500">{notif.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifications[notif.key as keyof SettingsData["notifications"]]}
                    onChange={(e) =>
                      updateNotifications(notif.key as keyof SettingsData["notifications"], e.target.checked)
                    }
                    className="h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-red-100">
                <Shield className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">Security</h3>
                <p className="text-xs text-slate-500">Account protection</p>
              </div>
            </div>
            <div className="space-y-3">
              <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                Change Password
              </button>
              <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                Two-Factor Auth
              </button>
              <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                Login History
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="rounded-xl border border-red-200 bg-red-50 p-5">
            <h3 className="font-semibold text-red-800">Danger Zone</h3>
            <p className="mt-1 text-xs text-red-600">Irreversible actions</p>
            <div className="mt-4 space-y-2">
              <button className="w-full rounded-lg border border-red-300 bg-white py-2 text-sm font-medium text-red-600 hover:bg-red-100">
                Clear All Data
              </button>
              <button className="w-full rounded-lg border border-red-300 bg-white py-2 text-sm font-medium text-red-600 hover:bg-red-100">
                Delete Store
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
