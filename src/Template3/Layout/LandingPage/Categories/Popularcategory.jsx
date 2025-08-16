import React, { useState, useRef, useEffect } from "react";
import { categories } from "../data";
import { useNavigate } from "react-router-dom";

const InfoIcon = () => (
  <svg className="w-4 h-4 text-green-400 inline-block ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-4m0-4h.01"/>
  </svg>
);

const getCategoryIcon = (title) => {
  if (/fruit|veg/i.test(title)) return "🥦";
  if (/seafood|fish/i.test(title)) return "🐟";
  if (/meat/i.test(title)) return "🥩";
  if (/dairy|milk|cheese|egg/i.test(title)) return "🥛";
  if (/bakery|bread/i.test(title)) return "🍞";
  return "🛒";
};

const CategoryCard = ({ title, items, image, onClick, productCount, featured, onItemClick, animationDelay, isActive, onFocus, onBlur, cardClass }) => {
  const cardRef = useRef();
  
  const handleRipple = (e) => {
    const card = cardRef.current;
    if (!card) return;
    
    const circle = document.createElement("span");
    const diameter = Math.max(card.clientWidth, card.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - card.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${e.clientY - card.getBoundingClientRect().top - radius}px`;
    circle.className = "ripple";
    
    const ripple = card.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();
    
    card.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  };

  return (
    <div
      ref={cardRef}
      className={`flex flex-shrink-0 flex-col justify-between items-center bg-gradient-to-br from-green-50 via-yellow-50 to-cream/90 backdrop-blur-sm rounded-2xl shadow-md p-3 sm:p-4 md:p-5 border border-green-100/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg group relative cursor-pointer hover:ring-2 hover:ring-green-200 focus:outline-none focus:ring-2 focus:ring-green-300 animate-fancy-in-up ${
        isActive ? 'ring-2 ring-green-400 scale-[1.02] shadow-lg' : ''
      } ${cardClass || ''}`}
      tabIndex={0}
      aria-label={`Popular category: ${title}`}
      onClick={(e) => {
        handleRipple(e);
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      onFocus={onFocus}
      onBlur={onBlur}
      style={{ animationDelay, animationFillMode: "both" }}
    >
      <div className="relative w-full h-20 sm:h-24 md:h-28 lg:h-32 mb-2 sm:mb-3 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all duration-300">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="object-cover w-full h-full rounded-xl group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-green-50/60 via-transparent to-transparent" />
        {featured && (
          <div className="absolute bottom-2 right-2 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full border-2 border-white shadow flex items-center justify-center bg-white/80">
            <span className="text-xs sm:text-sm">⭐</span>
          </div>
        )}
      </div>
      
      <h3 className="font-bold text-green-800 mb-1 text-sm sm:text-base md:text-lg text-center line-clamp-2 w-full flex items-center justify-center" title={title}>
        <span className="mr-1 text-lg sm:text-xl">{getCategoryIcon(title)}</span>
        {title}
        <span className="relative group/info ml-1">
          <InfoIcon />
          <span className="absolute left-1/2 -translate-x-1/2 top-7 z-20 bg-white/90 text-green-800 text-xs font-semibold px-3 py-1 rounded shadow border border-green-100 opacity-0 group-hover/info:opacity-100 group-focus-within/info:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
            {title}
          </span>
        </span>
      </h3>
      
      <div className="flex items-center justify-center gap-1 mb-1">
        {productCount !== undefined && (
          <span className="text-xs bg-green-100/80 text-green-700 px-2 py-0.5 rounded-full font-medium border border-green-200/80">
            {productCount} {productCount === 1 ? 'product' : 'products'}
          </span>
        )}
      </div>
      
      <ul className="text-xs sm:text-sm font-medium text-center w-full space-y-0.5">
        {items.slice(0, 3).map((item, index) => (
          <li 
            key={index} 
            className="text-gray-600 truncate relative group/item cursor-pointer" 
            tabIndex={0} 
            onClick={(e) => {
              e.stopPropagation();
              onItemClick(item);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                onItemClick(item);
              }
            }}
            title={item}
          >
            {item}
            <span className="absolute left-1/2 -translate-x-1/2 top-5 z-20 bg-white/90 text-green-800 text-xs font-semibold px-2 py-1 rounded shadow border border-green-100 opacity-0 group-hover/item:opacity-100 group-focus-within/item:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              {item}
            </span>
          </li>
        ))}
        {items.length > 3 && (
          <li className="text-green-600 text-xs font-medium">+{items.length - 3} more</li>
        )}
      </ul>
      
      <style>{`
        .ripple {
          position: absolute;
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s linear;
          background-color: rgba(16, 185, 129, 0.2);
          pointer-events: none;
          z-index: 10;
        }
        @keyframes ripple {
          to {
            transform: scale(2.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const skeletons = Array(4).fill(0);

const PopularCategories = () => {
  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeIdx, setActiveIdx] = useState(-1);
  const navigate = useNavigate();
  const sliderRef = useRef();
  const [scrollPos, setScrollPos] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Toast for item click
  const [toast, setToast] = useState("");
  const showToast = (msg) => {
    setToast(msg);
    const timer = setTimeout(() => setToast(""), 1500);
    return () => clearTimeout(timer);
  };

  // Keyboard navigation
  const handleCardFocus = (idx) => setActiveIdx(idx);
  const handleCardBlur = () => setActiveIdx(-1);

  // Slider navigation
  const scrollBy = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    
    const card = el.querySelector(".slider-card");
    if (!card) return;
    
    const cardWidth = card.offsetWidth + parseInt(
      window.getComputedStyle(el).getPropertyValue('gap')
    );
    
    el.scrollBy({
      left: dir * cardWidth * (window.innerWidth < 768 ? 1 : 1.5),
      behavior: "smooth"
    });
  };

  // Show/hide arrows and check scroll position
  const updateScrollState = () => {
    const el = sliderRef.current;
    if (!el) return;
    
    setScrollPos(el.scrollLeft);
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(
      el.scrollLeft + el.offsetWidth < el.scrollWidth - 10
    );
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    
    const onScroll = updateScrollState;
    el.addEventListener("scroll", onScroll);
    
    // Initial check
    updateScrollState();
    
    // Resize observer
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);
    
    return () => {
      el.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();
    };
  }, [loading]);

  // Auto-scroll logic
  useEffect(() => {
    if (isPaused || loading || !canScrollRight) return;
    
    const el = sliderRef.current;
    if (!el) return;
    
    const card = el.querySelector(".slider-card");
    if (!card) return;
    
    const cardWidth = card.offsetWidth + parseInt(
      window.getComputedStyle(el).getPropertyValue('gap')
    );
    
    const scroll = () => {
      if (!el || isPaused) return;
      
      // If at (or near) end, scroll to start
      if (el.scrollLeft + el.offsetWidth >= el.scrollWidth - cardWidth) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({
          left: cardWidth * (window.innerWidth < 768 ? 0.8 : 1.2),
          behavior: "smooth"
        });
      }
    };
    
    const interval = setInterval(scroll, 3000);
    return () => clearInterval(interval);
  }, [isPaused, loading, canScrollRight]);

  // Pause auto-scroll on hover/focus, resume on leave/blur
  const handlePause = () => setIsPaused(true);
  const handleResume = () => setIsPaused(false);

  // Accessibility - keyboard navigation for slider
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!sliderRef.current) return;
      
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollBy(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollBy(1);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className="w-full py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cream/30 via-white to-cream/30 rounded-3xl shadow-sm border border-green-100/40 my-8 md:my-12 relative overflow-hidden">
      {/* Decorative blurred shapes */}
      <div className="absolute -top-10 -left-10 w-60 h-60 bg-gradient-to-br from-green-100/40 via-cream/30 to-yellow-100/30 rounded-full opacity-40 blur-xl pointer-events-none z-0" />
      <div className="absolute -bottom-16 right-0 w-72 h-72 bg-gradient-to-tr from-yellow-100/30 via-cream/30 to-green-100/30 rounded-full opacity-30 blur-xl pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-green-800 tracking-tight text-center mb-6 sm:mb-8">
          <span className="inline-block bg-white/80 px-4 sm:px-6 py-2 rounded-2xl shadow-sm border border-green-100/40">
            Popular Categories
          </span>
        </h2>
        
        {/* Slider */}
        <div className="relative">
          {/* Left arrow */}
          <button
            className={`hidden sm:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-green-50 border border-green-200 shadow-md rounded-full w-10 h-10 transition-all duration-200 ${
              !canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            tabIndex={canScrollLeft ? 0 : -1}
          >
            <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Right arrow */}
          <button
            className={`hidden sm:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-green-50 border border-green-200 shadow-md rounded-full w-10 h-10 transition-all duration-200 ${
              !canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            tabIndex={canScrollRight ? 0 : -1}
          >
            <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
          {/* Mobile scroll indicators */}
          <div className="sm:hidden absolute inset-x-0 bottom-0 flex justify-center gap-1 pb-1 z-10">
            {categories.map((_, idx) => (
              <div 
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  scrollPos > idx * 150 ? 'bg-green-400' : 'bg-green-200'
                }`}
              />
            ))}
          </div>
          
          <div
            ref={sliderRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-1 sm:px-4 pb-4 sm:pb-6 hide-scrollbar"
            style={{ scrollBehavior: "smooth" }}
            onMouseEnter={handlePause}
            onMouseLeave={handleResume}
            onFocus={handlePause}
            onBlur={handleResume}
            aria-label="Popular categories carousel"
          >
            {loading ? (
              skeletons.map((_, idx) => (
                <div 
                  key={idx} 
                  className="slider-card min-w-[160px] sm:min-w-[180px] md:min-w-[220px] h-[200px] sm:h-[220px] bg-gradient-to-br from-green-50 via-yellow-50 to-cream/90 rounded-2xl shadow-sm p-3 animate-pulse snap-center flex-shrink-0" 
                />
              ))
            ) : (
              categories.map((category, index) => (
                <CategoryCard
                  key={index}
                  title={category.title}
                  items={category.items}
                  image={category.image}
                  productCount={category.items.length}
                  featured={category.featured}
                  onClick={() => setModal(category)}
                  onItemClick={showToast}
                  animationDelay={`${0.1 + index * 0.1}s`}
                  isActive={activeIdx === index}
                  onFocus={() => handleCardFocus(index)}
                  onBlur={handleCardBlur}
                  cardClass="slider-card min-w-[160px] sm:min-w-[180px] md:min-w-[220px] lg:min-w-[240px] snap-center"
                />
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* Modal for category details */}
      {modal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog" 
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div 
            className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 max-w-xs sm:max-w-md w-full flex flex-col items-center relative animate-slider-fade-in border border-green-100 focus:outline-none" 
            tabIndex={0}
          >
            <button
              className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-full p-1 sm:p-2 text-gray-600 transition-colors duration-200"
              onClick={() => setModal(null)}
              aria-label="Close"
              autoFocus
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <img
              src={modal.image}
              alt={modal.title}
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-cover rounded-xl shadow mb-3 sm:mb-4"
            />
            
            <h3 className="text-xl sm:text-2xl font-bold text-green-800 mb-2 text-center">
              {modal.title}
            </h3>
            
            <ul className="text-sm sm:text-base text-gray-700 text-center mb-4 space-y-1 max-h-[200px] overflow-y-auto w-full px-2">
              {modal.items.map((item, idx) => (
                <li key={idx} className="py-1 border-b border-green-50 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-full shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-300 text-sm sm:text-base"
                onClick={() => {
                  setModal(null);
                  navigate(`/category/${slugify(modal.title)}`);
                }}
              >
                View All Products
              </button>
              
              <button
                className="flex-1 bg-white border border-green-200 text-green-700 font-medium py-2 px-4 rounded-full shadow-sm hover:bg-green-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-200 text-sm sm:text-base"
                onClick={() => setModal(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Toast for item click */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-5 py-2 rounded-full shadow-lg animate-slider-fade-in text-sm font-medium whitespace-nowrap">
          {toast} selected
        </div>
      )}
      
      {/* Decorative divider */}
      <div className="w-full h-6 mt-6 bg-gradient-to-r from-green-100/40 via-yellow-50/30 to-cream/30 rounded-b-3xl blur-[1px] opacity-50" />
      
      <style>{`
        @keyframes fancyInUp {
          0% { opacity: 0; transform: translateY(20px) scale(0.98); }
          60% { opacity: 1; transform: translateY(-5px) scale(1.02); }
          80% { transform: translateY(2px) scale(1); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fancy-in-up {
          animation: fancyInUp 0.6s cubic-bezier(.22,1.15,.47,1.13) both;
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
        @keyframes sliderFadeIn { 
          0% { opacity: 0; transform: translateY(20px) scale(0.98); } 
          100% { opacity: 1; transform: translateY(0) scale(1); } 
        }
        .animate-slider-fade-in { 
          animation: sliderFadeIn 0.4s cubic-bezier(.39,.575,.565,1) both; 
        }
      `}</style>
    </section>
  );
};

export default PopularCategories;