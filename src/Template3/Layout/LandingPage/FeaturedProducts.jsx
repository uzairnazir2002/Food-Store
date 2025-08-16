// ✅ Improved Responsive FeaturedProducts.jsx
import React, { useState, useRef, useEffect } from "react";
import { dataForSearching } from "./dataForSearching.js";
import { useCart } from "./AddToCart/CartContext";
import { useWishlist } from "./AddToCart/WishlistContext";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { FaHeart, FaRegHeart, FaLeaf, FaCandyCane, FaFire, FaStar, FaTag } from "react-icons/fa";
import { useMediaQuery } from 'react-responsive';
import { useNavigate } from 'react-router-dom';
import ProductCard from "./ProductCard";
// Remove QuickViewModal import
// import QuickViewModal from "./QuickViewModal";

const featured = dataForSearching.products.filter(
  (p) =>
    p.hotTags &&
    (p.hotTags.includes("HOT") ||
      p.hotTags.includes("BESTSELLER") ||
      p.hotTags.includes("LIMITED"))
).slice(0, 8);

const Stars = ({ value = 4.5, count = 0 }) => {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < full ? 'text-yellow-400' : half && i === full ? 'text-yellow-300' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">({count})</span>
    </div>
  );
};

const tagIcons = {
  FRESH: <FaLeaf className="text-green-500" />,
  SWEET: <FaCandyCane className="text-pink-400" />,
  HOT: <FaFire className="text-red-500" />,
  BESTSELLER: <FaStar className="text-yellow-400" />,
  LIMITED: <FaTag className="text-blue-400" />,
};

const getDisplayPrice = (item) => {
  // Prefer newPrice, fallback to price, then oldPrice
  return item.newPrice || item.price || item.oldPrice || "N/A";
};

export default function FeaturedProducts() {
  const { addToCart, setIsCartOpen } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const [addedId, setAddedId] = useState(null);
  const [flyImage, setFlyImage] = useState(null);
  // Remove quickView state and handlers
  // const [quickView, setQuickView] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    // Simulate async fetch
    setTimeout(() => {
      setProducts(featured);
      setLoading(false);
    }, 900);
  }, []);

  useEffect(() => {
    if (!flyImage) return;
    const img = document.createElement('img');
    img.src = flyImage.src;
    img.alt = '';
    img.className = 'fixed pointer-events-none z-[9999] rounded-2xl shadow-2xl fly-to-cart-img';
    img.style.left = flyImage.start.x + 'px';
    img.style.top = flyImage.start.y + 'px';
    img.style.width = flyImage.start.w + 'px';
    img.style.height = flyImage.start.h + 'px';
    img.style.transition = 'all 0.8s cubic-bezier(.39,.575,.565,1)';
    document.body.appendChild(img);
    setTimeout(() => {
      img.style.left = flyImage.end.x + 'px';
      img.style.top = flyImage.end.y + 'px';
      img.style.width = '32px';
      img.style.height = '32px';
      img.style.opacity = '0.2';
      img.style.transform = 'rotate(-12deg) scale(0.7)';
    }, 30);
    setTimeout(() => {
      img.remove();
      setFlyImage(null);
    }, 900);
  }, [flyImage]);

  const getRect = (el) => {
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left,
      y: rect.top,
      w: rect.width,
      h: rect.height,
    };
  };

  const handleAdd = (item, e, idx) => {
    const button = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${e.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.className = "ripple";
    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();
    button.appendChild(circle);

    const card = document.getElementById(`fp-card-${idx}`);
    const imgEl = card.querySelector('img');
    const cartBtn = document.querySelector('button[aria-label="Cart"]');
    if (imgEl && cartBtn) {
      setFlyImage({
        src: imgEl.src,
        start: getRect(imgEl),
        end: getRect(cartBtn),
        key: item.id + '-' + Date.now(),
      });
    }
    addToCart(item);
    setIsCartOpen(true);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  // Quick View modal open handler
  // const handleQuickView = (item) => {
  //   setQuickView(item);
  // };
  // const closeQuickView = () => setQuickView(null);

  // Skeleton loader
  const skeletons = Array(4).fill(0);

  return (
    <section className="py-10 px-2 sm:px-6 bg-white/70 backdrop-blur-xl shadow-2xl border-t border-green-100/60 rounded-t-3xl relative">
      {/* Section dividers */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-2/3 h-2 bg-gradient-to-r from-green-200 via-yellow-100 to-green-300 rounded-full blur-md opacity-40" />
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-2/3 h-2 bg-gradient-to-r from-green-200 via-yellow-100 to-green-300 rounded-full blur-md opacity-40" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-green-700 mb-3 text-center drop-shadow-lg tracking-tight">Featured Products</h2>
        <p className="text-center text-green-800 mb-10 text-base sm:text-lg font-medium">Discover our bestsellers and limited-time offers.</p>
        <Swiper
          modules={[Navigation, Pagination, Autoplay, A11y, Keyboard]}
          spaceBetween={20}
          slidesPerView={1.2}
          grabCursor={true}
          keyboard={{ enabled: true }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 16 },
            480: { slidesPerView: 1.1, spaceBetween: 20 },
            640: { slidesPerView: 1.5, spaceBetween: 24 },
            768: { slidesPerView: 2, spaceBetween: 32 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
            1280: { slidesPerView: 4, spaceBetween: 48 },
          }}
        >
          {loading
            ? skeletons.map((_, idx) => (
                <SwiperSlide key={idx}>
                  <div className="bg-white shadow-lg rounded-3xl p-4 animate-pulse h-[350px] flex flex-col">
                    <div className="bg-gray-200 rounded-2xl h-48 mb-4 w-full" />
                    <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                    <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
                    <div className="h-4 bg-gray-100 rounded w-1/3 mb-2" />
                    <div className="flex-1" />
                    <div className="h-10 bg-gray-200 rounded-full w-full mt-4" />
                  </div>
                </SwiperSlide>
              ))
            : products.map((item, idx) => (
                <SwiperSlide key={item.id}>
                  <div
                    id={`fp-card-${idx}`}
                    className="bg-white shadow-lg rounded-3xl p-4 relative transition-transform duration-300 hover:scale-105 hover:shadow-2xl focus-within:scale-105 focus-within:shadow-2xl group border border-green-100/60"
                    tabIndex={0}
                    aria-label={`Featured product: ${item.title}`}
                  >
                    <div className="relative w-full h-48 sm:h-56 md:h-64 mb-4 overflow-hidden rounded-2xl">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110 group-focus-within:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                      {/* Wishlist button */}
                      <button
                        className="absolute top-2 right-2 text-red-500 bg-white/80 rounded-full p-2 shadow hover:bg-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
                        onClick={() => toggleWishlist(item)}
                        aria-label={wishlist.some((w) => w.id === item.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                      >
                        {wishlist.some((w) => w.id === item.id) ? <FaHeart /> : <FaRegHeart />}
                      </button>
                      {/* Eye button navigates to product detail */}
                      <button
                        className="absolute top-2 left-2 bg-white/80 rounded-full p-2 shadow hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                        onClick={() => navigate(`/product/${item.id}`)}
                        aria-label={`View details for ${item.title}`}
                      >
                        <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </button>
                      {/* Discount badge */}
                      {item.discount && (
                        <span className="absolute bottom-2 left-2 px-2 py-1 rounded-full text-xs font-bold border bg-yellow-100 text-yellow-700 border-yellow-200 shadow">
                          {item.discount}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 truncate w-full" title={item.title}>{item.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-1">{item.description}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Stars value={item.rating} count={item.ratingCount} />
                      <span className="text-xs text-gray-500">({item.ratingCount || 0})</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {(item.hotTags || []).slice(0,2).map((tag) => (
                        <span key={tag} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full flex items-center gap-1 border border-green-100">
                          {tagIcons[tag]} <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2 mt-4">
                      <span className="text-green-700 font-extrabold text-xl xs:text-2xl flex items-center gap-2">
                        {getDisplayPrice(item)}
                        {item.oldPrice && item.newPrice && (
                          <span className="text-xs text-red-500 line-through ml-2">{item.oldPrice}</span>
                        )}
                      </span>
                      <button
                        className={`relative flex-1 xs:flex-none bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-200 text-base flex items-center justify-center ${addedId === item.id ? 'opacity-60 cursor-not-allowed' : ''}`}
                        onClick={(e) => handleAdd(item, e, idx)}
                        disabled={addedId === item.id}
                        aria-label={addedId === item.id ? `Added ${item.title} to cart` : `Add ${item.title} to cart`}
                      >
                        {addedId === item.id ? (
                          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        ) : null}
                        {addedId === item.id ? "Added" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
        </Swiper>
      </div>
      {/* Quick View Modal removed */}
      <style>{`
        .ripple {
          position: absolute;
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          background-color: rgba(16, 185, 129, 0.25);
          pointer-events: none;
          z-index: 10;
        }
        @keyframes ripple {
          to {
            transform: scale(2.5);
            opacity: 0;
          }
        }
        .animate-slider-fade-in { animation: sliderFadeIn 0.7s cubic-bezier(.39,.575,.565,1) both; }
        @keyframes sliderFadeIn { 0%{opacity:0;transform:translateY(30px) scale(0.98);} 100%{opacity:1;transform:translateY(0) scale(1);} }
      `}</style>
    </section>
  );
}
