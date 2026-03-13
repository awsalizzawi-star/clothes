import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const { itemCount } = useCart();

  const links = [
    { to: "/shop?gender=Women", label: "Women" },
    { to: "/shop?gender=Men", label: "Men" },
    { to: "/how-it-works", label: "How It Works" },
    { to: "/sustainability", label: "Sustainability" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/98 backdrop-blur-sm border-b border-border">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between h-14 px-4 md:px-8">
        {/* Left: Menu */}
        <button
          className="md:hidden p-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Desktop nav left */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to + l.label}
              to={l.to}
              className="text-[13px] font-body font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Center: Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 font-display text-lg font-bold tracking-[0.15em] uppercase">
          VIVIFIA
        </Link>

        {/* Right: Search + Cart */}
        <div className="flex items-center gap-3">
          {searchOpen ? (
            <div className="hidden md:flex items-center border-b border-foreground">
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent text-sm font-body py-1 px-1 w-40 focus:outline-none"
                autoFocus
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const q = searchValue.trim();
                    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
                    setSearchOpen(false);
                  }
                }}
                onBlur={() => setSearchOpen(false)}
              />
              <Search className="w-4 h-4 text-muted-foreground" />
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="hidden md:block p-1.5">
              <Search className="w-[18px] h-[18px]" />
            </button>
          )}
          <Link to="/cart" className="relative p-1.5">
            <ShoppingBag className="w-[18px] h-[18px]" />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[9px] flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t bg-background px-6 py-5 space-y-4">
          {links.map((l) => (
            <Link
              key={l.to + l.label}
              to={l.to}
              className="block text-sm font-medium text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="pt-3 border-t space-y-3">
            <Link to="/faq" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>FAQ</Link>
            <Link to="/contact" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>Contact</Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
