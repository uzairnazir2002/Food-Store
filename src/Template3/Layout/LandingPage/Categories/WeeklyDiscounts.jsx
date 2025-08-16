// WeeklyDiscounts.jsx
import React, { useRef, useState, useEffect } from "react";
import { discounts } from "../data";
import { Heart } from "lucide-react";
import { useCart } from "../AddToCart/CartContext";
import { useWishlist } from "../AddToCart/WishlistContext";
import { useNavigate } from "react-router-dom";

const skeletons = Array(4).fill(0);

const Confetti = ({ show }) => (
  <div className={`pointer-events-none absolute inset-0 z-30 flex items-center justify-center ${show ? '' : 'hidden'}`} aria-hidden="true">
    <div className="confetti">
      {[...Array(12)].map((_, i) => (
        <span key={i} className={`confetti-piece confetti-${i}`} />
      ))}
    </div>
    <style>{`
      .confetti-piece {
        position: absolute;
        width: 8px;
        height: 16px;
        border-radius: 2px;
        opacity: 0.8;
        background: linear-gradient(135deg, #34d399 60%, #fde68a 100%);
        animation: confetti-fall 1s cubic-bezier(.6,1.5,.7,1) forwards;
      }
      ${[...Array(12)].map((_,i)=>`.confetti-${i}{left:${8*i+10}%;animation-delay:${i*0.05}s;transform:rotate(${i*30}deg);}`).join('')}
      @keyframes confetti-fall {
        0% { top: 50%; opacity: 1; }
        80% { opacity: 1; }
        100% { top: 100%; opacity: 0; }
      }
    `}</style>
  </div>
);

const WeeklyDiscounts = () => {
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const [addedId, setAddedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [confettiId, setConfettiId] = useState(null);
  const sliderRef = useRef();
  const [scrollPos, setScrollPos] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const navigate = useNavigate();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 900);
    
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const el = sliderRef.current;
    if (el) {
      setMaxScroll(el.scrollWidth - el.clientWidth);
    }
  }, [loading, windowWidth]);

  const handleAdd = (item) => {
    addToCart(item);
    setAddedId(item.id);
    setConfettiId(item.id);
    setTimeout(() => setAddedId(null), 1500);
    setTimeout(() => setConfettiId(null), 1200);
  };

  // Slider navigation
  const scrollBy = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.querySelector(".discount-card");
    if (!card) return;
    const cardWidth = card.offsetWidth + (windowWidth >= 640 ? 24 : 16); // gap-6 or gap-4
    el.scrollBy({ left: dir * cardWidth * (windowWidth >= 768 ? 1.2 : 1), behavior: "smooth" });
  };

  // Show/hide arrows
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    const onScroll = () => setScrollPos(el.scrollLeft);
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll logic
  useEffect(() => {
    if (isPaused || loading) return;
    const el = sliderRef.current;
    if (!el) return;
    const card = el.querySelector(".discount-card");
    if (!card) return;
    const cardWidth = card.offsetWidth + (windowWidth >= 640 ? 24 : 16);
    const scroll = () => {
      if (!el) return;
      if (el.scrollLeft + el.offsetWidth >= el.scrollWidth - cardWidth) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: cardWidth * (windowWidth >= 768 ? 1.2 : 1), behavior: "smooth" });
      }
    };
    const interval = setInterval(scroll, 3000);
    return () => clearInterval(interval);
  }, [isPaused, loading, windowWidth]);

  // Pause auto-scroll on hover/focus, resume on leave/blur
  const handlePause = () => setIsPaused(true);
  const handleResume = () => setIsPaused(false);

  // Keyboard navigation for slider and cards
  const handleSliderKeyDown = (e) => {
    if (e.key === 'ArrowRight') scrollBy(1);
    if (e.key === 'ArrowLeft') scrollBy(-1);
  };

  // Card click handler: navigate to product detail
  const handleCardClick = (e, item) => {
    if (
      e.target.closest('.wishlist-btn') ||
      e.target.closest('.add-to-cart-btn')
    ) {
      return;
    }
    navigate(`/product/${item.id}`);
  };

  // Wishlist click handler
  const handleWishlistClick = (e, item) => {
    e.stopPropagation();
    toggleWishlist(item);
  };

  // Helper to get display price with currency
  const ensureCurrency = (price) => {
    if (!price) return '';
    if (/^[£$€]/.test(price.trim())) return price;
    return `£${price}`;
  };
  
  const getDisplayPrice = (item) => {
    if (item.newPrice && item.oldPrice) {
      return {
        main: ensureCurrency(item.newPrice),
        old: ensureCurrency(item.oldPrice),
      };
    } else if (item.newPrice) {
      return {
        main: ensureCurrency(item.newPrice),
        old: null,
      };
    } else if (item.oldPrice) {
      return {
        main: ensureCurrency(item.oldPrice),
        old: null,
      };
    } else {
      return {
        main: 'N/A',
        old: null,
      };
    }
  };

  return (
    <section className="w-full py-6 sm:py-10 px-2 sm:px-4 lg:px-6 bg-gradient-to-r from-cream via-white to-cream rounded-xl sm:rounded-2xl xl:rounded-3xl shadow-lg sm:shadow-xl xl:shadow-2xl border border-green-100/60 my-6 sm:my-8 lg:my-10 relative overflow-hidden">
      {/* Decorative blurred shapes */}
      <div className="absolute -top-10 -left-10 w-40 h-40 sm:w-60 sm:h-60 bg-gradient-to-br from-green-200 via-cream to-yellow-100 rounded-full opacity-30 blur-xl sm:blur-2xl pointer-events-none z-0" />
      <div className="absolute -bottom-10 sm:-bottom-16 right-0 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-tr from-yellow-100 via-cream to-green-100 rounded-full opacity-20 blur-xl sm:blur-2xl pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto relative z-10 px-2 sm:px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3">
          <div className="flex flex-col items-start">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-green-800 drop-shadow-md sm:drop-shadow-lg tracking-tight flex items-center gap-2 sm:gap-3 bg-white/80 px-4 sm:px-6 py-1 sm:py-2 rounded-xl sm:rounded-2xl shadow border border-green-100/60 relative">
              <span className="text-xl sm:text-2xl">💸</span> Weekly Discounts
              <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 sm:-bottom-2 w-24 sm:w-32 h-0.5 sm:h-1 bg-gradient-to-r from-green-300 via-yellow-200 to-green-200 rounded-full animate-gradient-bar" />
            </h2>
          </div>
          <a href="#" className="text-sm sm:text-base text-green-700 font-bold hover:underline bg-green-50 px-3 sm:px-4 py-1 sm:py-2 rounded-full shadow border border-green-100/60 transition-all duration-200 relative group" tabIndex={0} aria-label="View all discounted products">
            All Products
            <span className="absolute left-1/2 -translate-x-1/2 top-10 z-20 bg-white/90 text-green-800 text-xs font-semibold px-2 sm:px-3 py-1 rounded shadow border border-green-100 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              View all discounted products
            </span>
          </a>
        </div>
        
        {/* Slider */}
        <div className="relative">
          {/* Left arrow - only show if not at start */}
          <button
            className={`hidden sm:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-green-100 border border-green-200 shadow-lg rounded-full w-10 h-10 sm:w-12 sm:h-12 transition-all duration-200 ${scrollPos <= 10 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            tabIndex={0}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          
          {/* Right arrow - only show if not at end */}
          <button
            className={`hidden sm:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-green-100 border border-green-200 shadow-lg rounded-full w-10 h-10 sm:w-12 sm:h-12 transition-all duration-200 ${scrollPos >= maxScroll - 10 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            tabIndex={0}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
          
          <div
            ref={sliderRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-1 sm:px-4 pb-2 sm:pb-4 hide-scrollbar"
            style={{ scrollBehavior: "smooth" }}
            onMouseEnter={handlePause}
            onMouseLeave={handleResume}
            onFocus={handlePause}
            onBlur={handleResume}
            tabIndex={0}
            onKeyDown={handleSliderKeyDown}
          >
            {loading
              ? skeletons.map((_, idx) => (
                  <div key={idx} className="discount-card min-w-[180px] xs:min-w-[200px] sm:min-w-[240px] md:min-w-[260px] h-[360px] sm:h-[400px] bg-gradient-to-br from-green-100 via-yellow-50 to-cream/90 rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg p-3 sm:p-4 animate-pulse snap-center" />
                ))
              : discounts.map((item, i) => (
                  <div
                    key={item.id}
                    className="discount-card group relative min-w-[180px] xs:min-w-[200px] sm:min-w-[240px] md:min-w-[260px] h-[360px] sm:h-[400px] bg-white/70 backdrop-blur-sm sm:backdrop-blur-md border border-green-100/60 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl overflow-hidden flex-shrink-0 animate-fancy-in-up transition-transform duration-300 hover:scale-[1.02] sm:hover:scale-105 hover:shadow-xl sm:hover:shadow-2xl focus-within:scale-[1.02] sm:focus-within:scale-105 focus-within:shadow-xl sm:focus-within:shadow-2xl snap-center card-gradient-border cursor-pointer"
                    style={{ 
                      animationDelay: `${0.1 + i * 0.13}s`, 
                      animationFillMode: "both",
                      '--tw-scale-x': windowWidth < 640 ? 1.02 : 1.05,
                      '--tw-scale-y': windowWidth < 640 ? 1.02 : 1.05
                    }}
                    tabIndex={0}
                    aria-label={`Discounted product: ${item.title}`}
                    onClick={e => handleCardClick(e, item)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') handleCardClick(e, item);
                    }}
                  >
                    <Confetti show={confettiId === item.id} />
                    <div className="relative w-full h-[60%] sm:h-2/3 group-hover:glass-tilt group-focus-within:glass-tilt transition-transform duration-300">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover rounded-t-xl sm:rounded-t-2xl group-hover:scale-105 sm:group-hover:scale-110 transition-transform duration-300 blur-up"
                        style={{ filter: 'blur(0px)' }}
                      />
                      {/* Glass reflection overlay */}
                      <div className="absolute inset-0 pointer-events-none rounded-t-xl sm:rounded-t-2xl" style={{background: 'linear-gradient(120deg,rgba(255,255,255,0.18) 30%,rgba(255,255,255,0.05) 70%)'}} />
                      <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                        {item.discount && (
                          <div className="bg-gradient-to-br from-green-200 via-green-100 to-yellow-50 text-green-800 text-[10px] xs:text-xs px-1.5 xs:px-2 py-0.5 rounded-full font-bold shadow border border-green-200 flex items-center gap-1 animate-badge-in" title="Discount">
                            <span className="text-[10px] xs:text-xs">💸</span> {item.discount}
                          </div>
                        )}
                        {item.hotTags &&
                          item.hotTags.map((tag, index) => (
                            <div
                              key={index}
                              className="bg-red-500/90 text-white text-[10px] xs:text-xs px-1.5 xs:px-2 py-0.5 rounded-full font-semibold shadow animate-badge-in"
                              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                              title={tag}
                            >
                              {tag}
                            </div>
                          ))}
                      </div>
                      <button
                        className={`wishlist-btn absolute top-2 right-2 z-10 bg-white/80 hover:bg-green-100 border border-green-200 rounded-full p-1.5 sm:p-2 shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-200 ${wishlist.some(w => w.id === item.id) ? 'text-red-500 animate-heart-pulse' : 'text-gray-500'}`}
                        aria-label={wishlist.some(w => w.id === item.id) ? "Remove from wishlist" : "Add to wishlist"}
                        onClick={e => handleWishlistClick(e, item)}
                        tabIndex={0}
                      >
                        <Heart size={16} className="sm:size-5" fill={wishlist.some(w => w.id === item.id) ? '#ef4444' : 'none'} />
                        <span className="absolute left-1/2 -translate-x-1/2 top-10 z-20 bg-white/90 text-green-800 text-xs font-semibold px-2 sm:px-3 py-1 rounded shadow border border-green-100 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                          {wishlist.some(w => w.id === item.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                        </span>
                      </button>
                    </div>
                    {/* Content Box - always visible */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm sm:backdrop-blur-md p-3 sm:p-4 rounded-t-xl sm:rounded-t-2xl translate-y-0 transition-transform duration-300 z-20 shadow-lg">
                      <div className="space-y-1">
                        <h3 className="text-sm sm:text-base font-bold truncate text-green-900 drop-shadow-md sm:drop-shadow-lg" title={item.title}>
                          {item.title}
                        </h3>
                        <p className="text-[11px] xs:text-xs text-green-700 truncate font-semibold" title={item.category}>
                          {item.category}
                        </p>
                        <div className="text-xs sm:text-sm flex items-center gap-2">
                          {(() => {
                            const price = getDisplayPrice(item);
                            return <>
                              <span className="text-green-700 font-extrabold text-base sm:text-lg animate-fade-in">{price.main}</span>
                              {price.old && <span className="text-gray-400 line-through ml-1 sm:ml-2 text-[10px] sm:text-xs animate-fade-out">{price.old}</span>}
                            </>;
                          })()}
                        </div>
                        {item.rating && (
                          <div className="flex items-center gap-1 text-yellow-500 text-xs sm:text-sm font-bold animate-fade-in">
                            {Array.from({ length: Math.floor(item.rating) }).map((_, idx) => (
                              <span key={idx}>★</span>
                            ))}
                            {item.rating % 1 ? <span>☆</span> : null}
                            <span className="ml-1 text-yellow-700 font-semibold">{item.rating}</span>
                          </div>
                        )}
                      </div>
                      {/* Add to Cart Button */}
                      <div className="mt-3 sm:mt-4">
                        <button
                          onClick={e => { e.stopPropagation(); handleAdd(item); }}
                          className={`add-to-cart-btn w-full text-white text-xs sm:text-sm py-1.5 sm:py-2 rounded-md sm:rounded-lg shadow-md transition-all duration-300 focus:outline-none focus-visible:ring-2 sm:focus-visible:ring-4 focus-visible:ring-green-300 font-bold relative overflow-hidden ${
                            addedId === item.id
                              ? "bg-gray-400"
                              : "bg-green-600 hover:bg-green-700"
                          }`}
                          disabled={addedId === item.id}
                          aria-label={addedId === item.id ? "Added to cart" : "Add to cart"}
                          tabIndex={0}
                        >
                          {addedId === item.id ? (
                            <span className="flex items-center justify-center gap-1 sm:gap-2 animate-bounce-in">✔ Added</span>
                          ) : (
                            <span>Add to Cart</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
      
      {/* Decorative divider */}
      <div className="w-full h-6 sm:h-8 mt-6 sm:mt-8 bg-gradient-to-r from-green-100 via-yellow-50 to-cream rounded-b-xl sm:rounded-b-2xl blur-[1px] sm:blur-[2px] opacity-60" />
      
      <style>{`
        @keyframes fancyInUp {
          0% { opacity: 0; transform: translateY(30px) scale(0.95); }
          60% { opacity: 1; transform: translateY(-8px) scale(1.03); }
          80% { transform: translateY(4px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fancy-in-up {
          animation: fancyInUp 0.7s cubic-bezier(.22,1.15,.47,1.13);
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.5s both; }
        @keyframes fadeOut {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        .animate-fade-out { animation: fadeOut 0.5s both; }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.8); }
          60% { opacity: 1; transform: scale(1.1); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-bounce-in { animation: bounceIn 0.5s both; }
        @keyframes badgeIn {
          0% { opacity: 0; transform: translateY(-8px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-badge-in { animation: badgeIn 0.4s both; }
        @keyframes heartPulse {
          0% { transform: scale(1); }
          30% { transform: scale(1.2); }
          60% { transform: scale(0.95); }
          100% { transform: scale(1); }
        }
        .animate-heart-pulse { animation: heartPulse 0.4s; }
        @keyframes gradientBar {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .animate-gradient-bar {
          background-size: 200% 200%;
          animation: gradientBar 2s linear infinite alternate;
        }
        .card-gradient-border {
          border-width: 1px;
          border-image: linear-gradient(120deg, #6ee7b7 0%, #fde68a 100%) 1;
        }
        @media (min-width: 640px) {
          .card-gradient-border {
            border-width: 2px;
          }
        }
        .glass-tilt {
          transform: perspective(600px) rotateY(6deg) scale(1.04);
        }
        .add-to-cart-btn:active {
          transform: scale(0.97);
        }
        .blur-up {
          filter: blur(8px);
          transition: filter 0.5s;
        }
        .blur-up[src] {
          filter: blur(0px);
        }
        .snap-x { scroll-snap-type: x mandatory; }
        .snap-mandatory > * { scroll-snap-align: center; }
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default WeeklyDiscounts;