import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag, MapPin, User, Heart, Menu, Search, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

export function Header() {
  const { count, setOpen } = useCart();
  const { count: wcount } = useWishlist();
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");

  return (
    <header className="sticky top-0 z-40 bg-background shadow-sm">
      {/* Top row */}
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-3 px-4 sm:px-6">
        <button className="lg:hidden" aria-label="Menu" onClick={() => setMenu(true)}>
          <Menu className="h-6 w-6" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-leaf bg-background">
            <span className="font-display text-sm font-bold leading-none text-leaf">PS</span>
          </div>
          <span className="hidden font-display text-xl font-semibold text-leaf sm:inline">
            Pahar<span className="text-clay">sutra</span>
          </span>
        </Link>

        {/* Search */}
        <form
          action="/search"
          className="ml-2 hidden flex-1 items-center md:flex"
          onSubmit={(e) => { e.preventDefault(); window.location.href = `/search?q=${encodeURIComponent(q)}`; }}
        >
          <div className="relative w-full max-w-2xl mx-auto">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search in..."
              className="w-full rounded-full border bg-muted/40 px-5 py-3 pr-12 text-sm outline-none focus:bg-background focus:ring-2 focus:ring-leaf/30"
            />
            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-clay p-2 text-primary-foreground" aria-label="Search">
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Action icons */}
        <div className="ml-auto flex items-center gap-1 sm:gap-3">
          <Link to="/track-order" className="hidden flex-col items-center text-[11px] text-foreground/80 hover:text-clay sm:flex">
            <MapPin className="h-5 w-5 text-clay" /> Track Order
          </Link>
          <Link to="/account" className="hidden flex-col items-center text-[11px] text-foreground/80 hover:text-clay sm:flex">
            <User className="h-5 w-5 text-clay" /> My Account
          </Link>
          <Link to="/wishlist" className="relative hidden flex-col items-center text-[11px] text-foreground/80 hover:text-clay sm:flex">
            <Heart className="h-5 w-5 text-clay" /> Wishlist
            {wcount > 0 && <span className="absolute -right-1 top-0 rounded-full bg-clay px-1.5 text-[10px] text-primary-foreground">{wcount}</span>}
          </Link>
          <button onClick={() => setOpen(true)} className="relative flex flex-col items-center text-[11px] text-foreground/80 hover:text-clay">
            <ShoppingBag className="h-5 w-5 text-clay" /> Cart
            {count > 0 && <span className="absolute -right-1 top-0 rounded-full bg-clay px-1.5 text-[10px] text-primary-foreground">{count}</span>}
          </button>
        </div>
      </div>

      {/* Green nav strip */}
      <nav className="bg-leaf text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-6 py-3 text-sm font-medium">
          <Link to="/category/$slug" params={{ slug: "pickles" }} className="whitespace-nowrap hover:opacity-80">Hill Wild Pickles</Link>
          <Link to="/category/$slug" params={{ slug: "seasonal-fruit" }} className="whitespace-nowrap hover:opacity-80">Amrapali Mango</Link>
          <Link to="/category/$slug" params={{ slug: "lake-river" }} className="whitespace-nowrap hover:opacity-80">Kaptai Lake Fishes</Link>
          <Link to="/category/$slug" params={{ slug: "hilly-chicken" }} className="whitespace-nowrap hover:opacity-80">HILLY Chicken</Link>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menu && (
        <div className="fixed inset-0 z-50 bg-foreground/40 lg:hidden" onClick={() => setMenu(false)}>
          <aside className="h-full w-72 bg-background p-6" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setMenu(false)} className="mb-4"><X className="h-5 w-5" /></button>
            <nav className="flex flex-col gap-3 text-sm">
              <Link to="/" onClick={() => setMenu(false)}>Home</Link>
              <Link to="/search" onClick={() => setMenu(false)}>Shop</Link>
              <Link to="/track-order" onClick={() => setMenu(false)}>Track Order</Link>
              <Link to="/account" onClick={() => setMenu(false)}>My Account</Link>
              <Link to="/wishlist" onClick={() => setMenu(false)}>Wishlist</Link>
              <Link to="/about" onClick={() => setMenu(false)}>About</Link>
              <Link to="/contact" onClick={() => setMenu(false)}>Contact</Link>
            </nav>
          </aside>
        </div>
      )}
    </header>
  );
}
