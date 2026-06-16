import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products as seedProducts, type Product } from "./products";

const ADMIN_EMAIL = "admin@paharsutra.shop";
const ADMIN_PASSWORD = "admin123";

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export type OrderItem = { slug: string; name: string; price: number; qty: number };
export type Order = {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  payment: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
};
export type Customer = {
  email: string;
  name: string;
  phone: string;
  address: string;
  orders: number;
  spent: number;
  joinedAt: string;
};

type AdminCtx = {
  // auth
  authed: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  // products
  products: Product[];
  upsertProduct: (p: Product) => void;
  deleteProduct: (slug: string) => void;
  // orders
  orders: Order[];
  addOrder: (o: Omit<Order, "id" | "createdAt" | "status">) => Order;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  // customers
  customers: Customer[];
};

const Ctx = createContext<AdminCtx | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(key) : null;
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save<T>(key: string, value: T) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  // hydrate on mount
  useEffect(() => {
    setAuthed(load("paharsutra-admin-auth", false));
    setProducts(load("paharsutra-admin-products", seedProducts));
    setOrders(load("paharsutra-admin-orders", [] as Order[]));
    setCustomers(load("paharsutra-admin-customers", [] as Customer[]));
  }, []);

  useEffect(() => { save("paharsutra-admin-products", products); }, [products]);
  useEffect(() => { save("paharsutra-admin-orders", orders); }, [orders]);
  useEffect(() => { save("paharsutra-admin-customers", customers); }, [customers]);

  const value = useMemo<AdminCtx>(() => ({
    authed,
    login: (email, password) => {
      const ok = email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
      if (ok) { setAuthed(true); save("paharsutra-admin-auth", true); }
      return ok;
    },
    logout: () => { setAuthed(false); save("paharsutra-admin-auth", false); },
    products,
    upsertProduct: (p) => setProducts((prev) => {
      const i = prev.findIndex((x) => x.slug === p.slug);
      if (i >= 0) { const next = [...prev]; next[i] = p; return next; }
      return [p, ...prev];
    }),
    deleteProduct: (slug) => setProducts((prev) => prev.filter((p) => p.slug !== slug)),
    orders,
    addOrder: (o) => {
      const order: Order = {
        ...o,
        id: "PHR-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
        createdAt: new Date().toISOString(),
        status: "pending",
      };
      setOrders((prev) => [order, ...prev]);
      // upsert customer
      setCustomers((prev) => {
        const i = prev.findIndex((c) => c.email.toLowerCase() === o.email.toLowerCase());
        if (i >= 0) {
          const next = [...prev];
          next[i] = { ...next[i], name: o.customerName, phone: o.phone, address: o.address, orders: next[i].orders + 1, spent: next[i].spent + o.total };
          return next;
        }
        return [
          { email: o.email, name: o.customerName, phone: o.phone, address: o.address, orders: 1, spent: o.total, joinedAt: new Date().toISOString() },
          ...prev,
        ];
      });
      return order;
    },
    setOrderStatus: (id, status) => setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o))),
    customers,
  }), [authed, products, orders, customers]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdmin() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAdmin must be used inside AdminProvider");
  return c;
}

export const ADMIN_CREDENTIALS = { email: ADMIN_EMAIL, password: ADMIN_PASSWORD };
