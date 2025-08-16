import React, { useState } from "react";
import ReactDOM from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, User, Menu, X, ChevronDown, MapPin, Phone } from "lucide-react";
import { useCart } from "./AddToCart/CartContext";
import { useWishlist } from "./AddToCart/WishlistContext";

const categories = [
  "Vegetables & Fruits",
  "Vegan Meat",
  "Seafood",
  "Dairy",
  "Bakery",
  "Beverages",
  "Weekly Discounts",
];

const Navbar = () => {
  const { cartItems, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const totalCart = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalWishlist = wishlist.length;

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/product?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setMobileMenu(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl shadow-2xl border-b border-green-100/60">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-2 sm:px-6 py-2 rounded-b-2xl shadow-md bg-gradient-to-r from-cream via-white to-green-50/80">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-green-700 font-extrabold text-2xl tracking-tight drop-shadow-sm">
          <img
            src="https://woodmart.xtemos.com/vegetables/wp-content/uploads/sites/20/2024/02/vg-logo-colored.svg"
            alt="Logo"
            className="w-12 h-12 rounded-full shadow-lg border-2 border-green-200 bg-white"
          />
          <span className="hidden sm:inline font-serif italic text-green-800">FoodStore</span>
        </Link>
        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-6">
          <Link to="/" className="nav-link font-semibold">Home</Link>
          <div className="relative group">
            <button
              className="nav-link flex items-center gap-1 font-semibold"
              onClick={() => setShowCategories((v) => !v)}
              onBlur={() => setTimeout(() => setShowCategories(false), 150)}
              aria-haspopup="true"
              aria-expanded={showCategories}
              type="button"
            >
              Shop <ChevronDown size={16} />
            </button>
            {showCategories && (
              <div className="absolute left-0 mt-2 w-56 bg-white/95 rounded-2xl shadow-2xl border border-green-100 animate-fade-in overflow-hidden z-40">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/products?category=${encodeURIComponent(cat.toLowerCase())}`}
                    className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm font-medium"
                    onClick={() => setShowCategories(false)}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/about" className="nav-link font-semibold">About</Link>
          <Link to="/contact" className="nav-link font-semibold">Contact</Link>
          <Link to="/delivery" className="nav-link font-semibold">Delivery</Link>
        </div>
        {/* Search Bar (desktop) */}
        <form onSubmit={handleSearch} className="hidden lg:flex items-center bg-white/80 rounded-full shadow px-3 py-1 ml-4 border border-green-100 focus-within:ring-2 focus-within:ring-green-200">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search..."
            className="bg-transparent outline-none px-2 py-1 text-sm w-32 xl:w-48 text-green-900 placeholder:text-green-400"
            aria-label="Search products"
          />
          <button type="submit" className="text-green-700 hover:text-green-900 px-2" aria-label="Search">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
          </button>
        </form>
        {/* Right Icons */}
        <div className="flex items-center gap-2 xl:gap-4 ml-2">
          <Link to="/wishlist" className="relative group p-2 rounded-full hover:bg-green-100 transition focus:ring-2 focus:ring-green-300" aria-label="Wishlist">
            <Heart size={24} className="text-green-700 group-hover:scale-110 transition-transform" />
            {totalWishlist > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-lg">
                {totalWishlist}
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative group p-2 rounded-full hover:bg-green-100 transition focus:ring-2 focus:ring-green-300"
            aria-label="Cart"
            type="button"
          >
            <ShoppingCart size={24} className="text-green-700 group-hover:scale-110 transition-transform" />
            {totalCart > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce shadow-lg">
                {totalCart}
              </span>
            )}
          </button>
          {/* Account Dropdown */}
          <div className="relative">
            <button
              className="p-2 rounded-full hover:bg-green-100 transition flex items-center focus:ring-2 focus:ring-green-300"
              onClick={() => setShowAccount((v) => !v)}
              onBlur={() => setTimeout(() => setShowAccount(false), 150)}
              aria-haspopup="true"
              aria-expanded={showAccount}
              type="button"
            >
              <User size={24} className="text-green-700" />
            </button>
            {showAccount && (
              <div className="absolute right-0 mt-2 w-56 bg-white/95 rounded-2xl shadow-2xl border border-green-100 animate-fade-in overflow-hidden z-40">
                <Link to="/account" className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm font-medium">My Account</Link>
                <Link to="/orders" className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm font-medium">Order History</Link>
                <Link to="/wishlist" className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm font-medium">Wishlist</Link>
                <div className="border-t my-1" />
                <a href="#" className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm flex items-center gap-2 font-medium"><MapPin size={16}/> Store Locations</a>
                <a href="tel:9562387908" className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm flex items-center gap-2 font-medium"><Phone size={16}/> (956) 238-7908</a>
                <div className="border-t my-1" />
                <a href="#" className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm font-medium">Login / Register</a>
              </div>
            )}
          </div>
        </div>
        {/* Hamburger (mobile) */}
        <button
          className="lg:hidden p-2 rounded-full hover:bg-green-100 transition ml-2 focus:ring-2 focus:ring-green-300"
          onClick={() => setMobileMenu((v) => !v)}
          aria-label="Open menu"
          type="button"
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {/* Mobile Drawer (Portal) */}
      {mobileMenu && ReactDOM.createPortal(
        <div className="fixed inset-0 z-[9999] left-0 top-0 w-full h-full bg-gradient-to-br from-green-100/80 via-white/90 to-cream/90 backdrop-blur-xl flex animate-slide-in">
          <div className="w-80 max-w-full bg-white/95 h-full shadow-2xl p-6 flex flex-col gap-4 animate-fade-in overflow-y-auto rounded-r-3xl border-r-2 border-green-100">
            <button
              className="self-end mb-2 p-2 rounded-full hover:bg-green-100 focus:ring-2 focus:ring-green-300"
              onClick={() => setMobileMenu(false)}
              aria-label="Close menu"
              type="button"
            >
              <X size={28} />
            </button>
            <form onSubmit={handleSearch} className="flex items-center bg-white/80 rounded-full shadow px-3 py-1 mb-2 border border-green-100 focus-within:ring-2 focus-within:ring-green-200">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className="bg-transparent outline-none px-2 py-1 text-sm w-full text-green-900 placeholder:text-green-400"
                aria-label="Search products"
              />
              <button type="submit" className="text-green-700 hover:text-green-900 px-2" aria-label="Search">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
              </button>
            </form>
            <Link to="/" className="nav-link-mobile font-semibold" onClick={() => setMobileMenu(false)}>Home</Link>
            <div className="relative">
              <button
                className="nav-link-mobile flex items-center gap-1 w-full justify-between font-semibold"
                onClick={() => setShowCategories((v) => !v)}
                aria-haspopup="true"
                aria-expanded={showCategories}
                type="button"
              >
                Shop <ChevronDown size={16} />
              </button>
              {showCategories && (
                <div className="ml-4 mt-1 bg-white rounded-xl shadow-xl border border-green-100 animate-fade-in overflow-hidden z-40">
                  {categories.map((cat) => (
                    <Link
                      key={cat}
                      to={`/products?category=${encodeURIComponent(cat.toLowerCase())}`}
                      className="block px-5 py-3 text-gray-700 hover:bg-green-50 hover:text-green-700 transition text-sm font-medium"
                      onClick={() => { setShowCategories(false); setMobileMenu(false); }}
                    >
                      {cat}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/about" className="nav-link-mobile font-semibold" onClick={() => setMobileMenu(false)}>About</Link>
            <Link to="/contact" className="nav-link-mobile font-semibold" onClick={() => setMobileMenu(false)}>Contact</Link>
            <Link to="/delivery" className="nav-link-mobile font-semibold" onClick={() => setMobileMenu(false)}>Delivery</Link>
            <Link to="/wishlist" className="nav-link-mobile font-semibold" onClick={() => setMobileMenu(false)}>Wishlist</Link>
            <Link to="/account" className="nav-link-mobile font-semibold" onClick={() => setMobileMenu(false)}>My Account</Link>
            <Link to="/orders" className="nav-link-mobile font-semibold" onClick={() => setMobileMenu(false)}>Order History</Link>
            <a href="#" className="nav-link-mobile flex items-center gap-2 font-semibold"><MapPin size={16}/> Store Locations</a>
            <a href="tel:9562387908" className="nav-link-mobile flex items-center gap-2 font-semibold"><Phone size={16}/> (956) 238-7908</a>
            <a href="#" className="nav-link-mobile font-semibold">Login / Register</a>
          </div>
          <div className="flex-1" onClick={() => setMobileMenu(false)} />
        </div>,
        document.body
      )}
      {/* Custom styles for nav links */}
      <style>{`
        .nav-link {
          padding: 0.5rem 1.1rem;
          border-radius: 9999px;
          font-weight: 500;
          color: #374151;
          transition: background 0.2s, color 0.2s, box-shadow 0.2s;
        }
        .nav-link:hover, .nav-link:focus {
          background: #e6f4ea;
          color: #15803d;
          box-shadow: 0 2px 8px 0 #bbf7d0;
        }
        .nav-link-mobile {
          display: block;
          padding: 0.85rem 1.1rem;
          border-radius: 0.85rem;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.25rem;
          transition: background 0.2s, color 0.2s, box-shadow 0.2s;
        }
        .nav-link-mobile:hover, .nav-link-mobile:focus {
          background: #e6f4ea;
          color: #15803d;
          box-shadow: 0 2px 8px 0 #bbf7d0;
        }
      `}</style>
    </nav>
  );
};

export default Navbar; 