import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import logo from "@/assets/logo.jpeg";

const Navbar = () => {
  const { totalItems, wishlist } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      navigate(`/shop?search=${search}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* MARQUEE */}
      <div className="marquee-container">
        <div className="marquee">
          <span>
            ✨ Free Shipping on Orders Above ₹499 | 💎 Anti-Tarnish Guarantee | 🎀 New Korean Collection Arrived &nbsp;&nbsp;&nbsp;
          </span>
          <span>
            ✨ Free Shipping on Orders Above ₹499 | 💎 Anti-Tarnish Guarantee | 🎀 New Korean Collection Arrived &nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-[40px] z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} className="h-10 w-10 rounded-full object-cover" />
            <span className="text-xl font-bold text-primary">She Shine</span>
          </Link>

          {/* LINKS */}
          <div className="hidden md:flex items-center gap-10">

            <Link to="/" className="nav-link">Home</Link>
            <Link to="/shop" className="nav-link">Shop</Link>

            {/* 🔥 UPDATED DROPDOWN */}
            <div className="relative group">
              <span className="nav-link cursor-pointer">Categories ▾</span>

              <div className="dropdown-menu hidden group-hover:block">

                {/* ✅ UPDATED LINKS */}
                <Link to="/shop" className="dropdown-item">All</Link>

                <Link to="/shop?category=hair-accessories" className="dropdown-item">Hair Accessories</Link>
                <Link to="/shop?category=fashion-jewelry" className="dropdown-item">Fashion Jewelry</Link>
                <Link to="/shop?category=anti-tarnish" className="dropdown-item">Anti-Tarnish</Link>
                <Link to="/shop?category=traditional" className="dropdown-item">Traditional</Link>
                <Link to="/shop?category=cosmetics" className="dropdown-item">Cosmetics</Link>
                <Link to="/shop?category=kids-collection" className="dropdown-item">Kids Collection</Link>
                <Link to="/shop?category=korean-trending" className="dropdown-item">Korean & Trending</Link>
                <Link to="/shop?category=decorative-gifts" className="dropdown-item">Decorative & Gifts</Link>
                <Link to="/shop?category=combo-budget" className="dropdown-item">Combo & Budget</Link>

              </div>
            </div>

            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/faq" className="nav-link">FAQ's</Link>

          </div>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-3">
            
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-full hover:bg-muted"
            >
              <Search size={20} />
            </button>

            <Link to="/cart" className="p-2 relative">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="p-2 relative">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* SEARCH */}
        {searchOpen && (
          <div className="border-b bg-card px-4 py-3">
            <div className="container mx-auto">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full bg-muted rounded-full px-5 py-2.5 text-sm outline-none"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* MOBILE MENU */}
        {mobileOpen && (
          <div className="md:hidden px-4 py-4 flex flex-col gap-3">

            <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/shop" onClick={() => setMobileOpen(false)}>Shop</Link>

            <div className="flex flex-col gap-2">
              <span className="font-semibold">Categories</span>

              {/* ✅ UPDATED MOBILE LINKS */}
              <Link to="/shop" onClick={() => setMobileOpen(false)}>All</Link>
              <Link to="/shop?category=hair-accessories" onClick={() => setMobileOpen(false)}>Hair Accessories</Link>
              <Link to="/shop?category=fashion-jewelry" onClick={() => setMobileOpen(false)}>Fashion Jewelry</Link>
              <Link to="/shop?category=anti-tarnish" onClick={() => setMobileOpen(false)}>Anti-Tarnish</Link>
              <Link to="/shop?category=traditional" onClick={() => setMobileOpen(false)}>Traditional</Link>
              <Link to="/shop?category=cosmetics" onClick={() => setMobileOpen(false)}>Cosmetics</Link>
              <Link to="/shop?category=kids-collection" onClick={() => setMobileOpen(false)}>Kids Collection</Link>
              <Link to="/shop?category=korean-trending" onClick={() => setMobileOpen(false)}>Korean & Trending</Link>
              <Link to="/shop?category=decorative-gifts" onClick={() => setMobileOpen(false)}>Decorative & Gifts</Link>
              <Link to="/shop?category=combo-budget" onClick={() => setMobileOpen(false)}>Combo & Budget</Link>
            </div>

            <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
            <Link to="/faq" onClick={() => setMobileOpen(false)}>FAQ's</Link>

          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;